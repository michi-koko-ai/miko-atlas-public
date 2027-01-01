"""Check the staged public catalogue, generated files and interactive guides before publishing."""
import csv
import html
from datetime import date
import json
from pathlib import Path
import re
import runpy
from subprocess import check_output
from urllib.parse import unquote, urlsplit

root = Path(__file__).resolve().parent

def git(*args):
    return check_output(["git", "-C", str(root), *args])

def check_annual_index():
    """Both annual views and CSV downloads must continue to cover the same notes."""
    year = root / "2026"
    build = runpy.run_path(str(year / "build_catalog.py"))
    source = build["groups_from_entries"]()
    js = (year / "catalog.js").read_text(encoding="utf-8").strip()
    data = json.loads(js.removeprefix("window.MikoYear = ").removesuffix(";"))
    if data != {"groups": source, "areas": build["NAMES"], "motion": build["read"]("2026/motion.json")}:
        raise ValueError("Annual index out of date. Run build.py")
    for path, only_added in (("catalog.csv", False), ("missing.csv", True)):
        expected = sorted((n["id"], g["id"], n["date"], n["link"]) for g in source
                          for n in g["notes"] if not only_added or n["added"])
        with (year / path).open(encoding="utf-8-sig", newline="") as stream:
            actual = sorted((row["笔记 ID"], row["来源组 ID"], row["归档日"], row["读记"])
                            for row in csv.DictReader(stream))
        if actual != expected:
            raise ValueError("Annual CSV out of date: " + path)
    for page, edition in (("index.html", "japan"), ("anime.html", "anime")):
        markup = (year / page).read_text(encoding="utf-8")
        url = build["SITE"] + "2026/" + ("" if page == "index.html" else page)
        if f'<body class="{edition}"' not in markup or f'rel="canonical" href="{url}"' not in markup:
            raise ValueError(f"Expected the {edition} edition at {url}")
        for asset in ("annual.css", "catalog.js", "annual.js"):
            if f'"{asset}"' not in markup or not (year / asset).is_file():
                raise ValueError(f"Missing {asset} on {page}")

def check_reading_editions():
    # Regression fixtures for two public companions and one author-language source.
    fixtures = {
        "2026-12-10-new-problems-for-engineers": "https://x.com/katelyn_lesse/status/2114542280535318557",
        "2026-12-24-digiii-1000x-2027": "https://x.com/digiii/status/2135354696713773264",
    }
    for slug, original in fixtures.items():
        page = (root / "content/pages" / slug / "index.html").read_text(encoding="utf-8")
        assert f'href="{original}"' in page, slug
        assert "本页是 Miko 中文精读和自制图解，不是全文译本。" in page, slug
        assert "原文配图请从上方的原文链接查看" in page, slug
        assert not any(label in page for label in ("全文翻译", "中文全译", "全文中文翻译")), slug
    pce = (root / "content/pages/2026-12-27-proactive-context-engineering/index.html").read_text(encoding="utf-8")
    assert 'href="https://chael-chael.github.io/blog/proactive-context-engineering/"' in pce
    assert "原文（含作者中文版）" in pce
    slug, original = next(iter(fixtures.items()))
    legacy = (root / "read" / f"{slug}.html").read_text(encoding="utf-8")
    assert f'href="../content/pages/{slug}/"' in legacy and f'href="{original}"' in legacy
    assert "不是之前的完整译文页面" in legacy

def check_classroom():
    """Only public post permalinks go in the video directory."""
    for page in ("index.html", "dist/index.html", "explore/index.html"):
        if 'href="../classroom/"' not in (root / page).read_text(encoding="utf-8"):
            raise ValueError(f"Missing classroom entrance in {page}")
    for asset in ("index.html", "classroom.css", "classroom.js", "wordmark.svg",
                  "icons.svg", "island.webp", "island-portrait.webp", "hanabi.webp"):
        if not (root / "classroom" / asset).is_file():
            raise ValueError(f"Missing island asset: {asset}")
    patterns = {
        "youtube": r"https://www\.youtube\.com/(?:watch\?v=|shorts/)([A-Za-z0-9_-]{11})",
        "xiaohongshu": r"https://www\.xiaohongshu\.com/explore/([0-9a-f]{24})",
        "tiktok": r"https://www\.tiktok\.com/@[A-Za-z0-9._]{1,32}/video/([0-9]{10,25})",
    }
    catalog = json.loads((root / "classroom/episodes.json").read_text(encoding="utf-8"))
    if not isinstance(catalog, list):
        raise ValueError("Video directory must be an array")
    guide = (root / "classroom/README.md").read_text(encoding="utf-8")
    ids, posts = set(), set()
    for item in catalog:
        if not isinstance(item, dict) or set(item) != {"id","title","summary","station","published","links"}:
            raise ValueError("Unexpected fields on a classroom entry")
        key = item["id"]
        if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", key) or key in ids:
            raise ValueError("Invalid or duplicate classroom id")
        ids.add(key)
        if item["station"] not in ("anime", "culture", "food", "travel"):
            raise ValueError(f"Unknown station on {key}")
        if date.fromisoformat(item["published"]).isoformat() != item["published"]:
            raise ValueError(f"Invalid date on {key}")
        for field in ("title", "summary"):
            value = item[field]
            if (not isinstance(value,str) or not value.strip() or
                    re.search(r"[\x00-\x1f<>]|://|@|\[待填\]",value)):
                raise ValueError(f"Expected public plain text on {key}")
        links = item["links"]
        if not isinstance(links,dict) or not links or not links.keys() <= patterns.keys():
            raise ValueError(f"Expected at least one public platform on {key}")
        for platform, urls in links.items():
            if not isinstance(urls,list) or not urls:
                raise ValueError(f"Missing public URL on {key}")
            for url in urls:
                match = re.fullmatch(patterns[platform],url)
                if not match or (platform,match[1]) in posts:
                    raise ValueError(f"Invalid or duplicate public link on {key}")
                if guide.count(f"]({url})") != 1:
                    raise ValueError(f"Rebuild the classroom guide for {key}")
                posts.add((platform,match[1]))
    if guide.count("/classroom/#episode-") != len(catalog):
        raise ValueError("Public classroom guide is out of date")
    return len(catalog)

def main():
    staged = git("diff", "--cached", "--name-only", "-z").decode().split("\0")[:-1]
    targets = {p for p in staged if p}
    targets |= {str(f.relative_to(root)) for area in ("content/entries", "dist", "explore", "podcasts", "read", "classroom", "2026")
                for f in (root / area).rglob("*") if f.is_file()}
    forbidden = re.compile(
        r"claude\.ai/(?:artifact|chat|project)|chatgpt\.com/|[\w.-]+\.chatgpt\.site|"
        r"github\.com/michi-koko-ai/miko-atlas(?!-public)|(?:notion\.so|drive\.google\.com|docs\.google\.com)/|"
        r"localhost[:/]|127\.0\.0\.1:|libfile_\w+|sandbox[:]/|/mnt[/]data/|/Users[/]|"
        r"\b(?:github_pat_|gh[pousr]_|sk-proj-)[\w-]{12,}|-----BEGIN [A-Z ]*PRIVATE KEY-----|"
        r"[a-z0-9._+-]+@[a-z0-9.-]+\.[a-z]{2,}", re.I)
    query_secrets = re.compile(r"(?i)(?:[?&])(?:access_token|token|signature|api_key|key|auth|code|password)=")
    # Keep the legacy reading-room entrance distinct from article migrations.
    bridge = (root / "read/index.html").read_text(encoding="utf-8")
    if 'href="../explore/?s=reading"' not in bridge or not (root / "explore/index.html").is_file():
        raise ValueError("Legacy /read/ must link to the current Explore reading view")
    check_annual_index()
    check_reading_editions()
    nclassroom = check_classroom()
    ntext = 0
    for path in sorted(targets):
        f = root / path
        if not f.is_file() or f.is_symlink():
            raise ValueError("Unexpected non-file " + path)
        if f.suffix.lower() in (".png", ".webp", ".jpg", ".jpeg", ".gif", ".woff", ".woff2", ".ttf", ".pdf"):
            continue
        value = unquote(html.unescape(f.read_text(encoding="utf-8"))).replace(r"\/", "/")
        if forbidden.search(value) or query_secrets.search(value):
            raise ValueError(f"Check private destination or sensitive content in {path}")
        ntext += 1
    data = json.loads((root / "dist/entries.json").read_text())
    entries = data["entries"]
    assert len({e["id"] for e in entries}) == len(entries)
    sources = {p.stem: json.loads(p.read_text()) for p in (root / "content/entries").rglob("*.json")}
    assert {e["id"] for e in entries} == set(sources)
    for e in entries:
        if sources[e["id"]]["url"] != e["url"]:
            raise ValueError("Source and index disagree " + e["id"])
        if e.get("doc") or e.get("onepage"):
            assert (root / "content/pages" / e["id"] / "index.html").is_file(), e["id"]
        for url in [e["url"], *(v for _, v in e.get("links", []))]:
            dest = urlsplit(url)
            assert dest.scheme == "https" and dest.hostname and not dest.username
            if dest.hostname == "michi-koko-ai.github.io" and dest.path.startswith("/miko-atlas-public/"):
                subpath = dest.path.removeprefix("/miko-atlas-public/")
                assert (root / subpath).exists() and subpath != dest.path, e["id"]
    if git("diff", "--name-only"):
        raise ValueError("Unstaged changes detected, recheck the staged version")
    print(f"Verified {len(entries)} public records, {nclassroom} classroom videos, {ntext} text files, {len(staged)} staged paths")
    print("Staged tree", git("write-tree").decode().strip())

if __name__ == "__main__":
    main()
