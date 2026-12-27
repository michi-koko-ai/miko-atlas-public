"""Check the staged public catalogue, generated files and interactive guides before publishing."""
import html
import json
from pathlib import Path
import re
from subprocess import check_output
from urllib.parse import unquote, urlsplit

root = Path(__file__).resolve().parent

def git(*args):
    return check_output(["git", "-C", str(root), *args])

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

def main():
    staged = git("diff", "--cached", "--name-only", "-z").decode().split("\0")[:-1]
    targets = {p for p in staged if p}
    targets |= {str(f.relative_to(root)) for area in ("content/entries", "dist", "explore", "podcasts", "read")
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
    check_reading_editions()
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
    print(f"Verified {len(entries)} public records, {ntext} text files, {len(staged)} staged paths")
    print("Staged tree", git("write-tree").decode().strip())

if __name__ == "__main__":
    main()
