#!/usr/bin/env python3
"""Build the Miko homepage from the content files + template.html.

Sources (all JSON, one thing per file):
  content/atlas.json                     channels, topic guides, discussions and linked artifacts
  classroom/episodes.json                public video links for the interactive map and GitHub guide
  site.json                              public branding, acts, themes
  content/islands/<id>/island.json       one knowledge island (+ overview: learning path, open questions)
  content/islands/<id>/insights.json     dated insight log for that island
  content/entries/YYYY/MM/<id>.json      one entry per file
  content/paths/start-here.json          10-minute tour + questions
  content/digests/{daily,weekly,monthly}/<id>.json   own summaries
  content/pages/<id>/                    一图读懂 page sources (not read by the build; entry.onepage links the live page)
  taxonomy/tags.json                     canonical tags (zh names, aliases)
Writes the Explore homepages and dist/sea.html, entries.json, llms.txt, search-index.json, islands/<id>.md.
Usage: python3 -I build.py   (run from any directory)
"""
import glob, html, json, os, random, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
DIST = os.path.join(HERE, "dist")
def J(*p): return json.load(open(os.path.join(HERE, *p), encoding="utf-8"))
def files(pat): return sorted(glob.glob(os.path.join(HERE, pat), recursive=True))
errors = []
data = J("site.json")
islands = [json.load(open(f, encoding="utf-8")) for f in files("content/islands/*/island.json")]
islands.sort(key=lambda s: (s.get("order", 99), s["id"]))
insights = {}
for s in islands:
    p = os.path.join(HERE, "content", "islands", s["id"], "insights.json")
    insights[s["id"]] = json.load(open(p, encoding="utf-8")) if os.path.exists(p) else []
data["sections"] = islands
data["entries"] = []
for f in files("content/entries/**/*.json"):
    e = json.load(open(f, encoding="utf-8"))
    if os.path.basename(f) != e.get("id", "") + ".json": errors.append(f"{f}: file name must be <id>.json")
    data["entries"].append(e)
# Research is a cross-island collection. Keep each work in its original section.
collection = J("research", "catalog.json")
research = collection["works"]
missing = research.keys() - {e["id"] for e in data["entries"]}
if missing: errors.append("Unknown research IDs: " + ", ".join(sorted(missing)))
for e in data["entries"]:
    if e["id"] in research:
        topic, kind = research[e["id"]]
        e["research"] = {"topic": collection["topics"][topic], "kind": kind}
        e["keywords"] = list(dict.fromkeys(e.get("keywords", []) + ["Miko 的研究", "Miko Research", kind, collection["topics"][topic]]))
taxo = J("taxonomy", "tags.json")["tags"]
tag_by = {t["id"]: t for t in taxo}
alias = {a: t["id"] for t in taxo for a in [t["id"]] + t.get("aliases", [])}
for e in data["entries"]:   # old spellings become the canonical tag; unknown tags are refused
    out = []
    for t in e.get("tags", []):
        if t not in alias: errors.append(f"{e.get('id')}: unknown tag {t} (add it to taxonomy/tags.json, or put it in keywords)")
        elif alias[t] not in out: out.append(alias[t])
    e["tags"] = out
paths = J("content", "paths", "start-here.json") if os.path.exists(os.path.join(HERE, "content", "paths", "start-here.json")) else {"tour": [], "questions": []}
DKIND = {"daily": "日报", "weekly": "周报", "monthly": "月报", "quarterly": "季报", "annual": "年报"}
digests = []
for k in DKIND:
    for f in files(f"content/digests/{k}/*.json"):
        dg = json.load(open(f, encoding="utf-8")); dg["kind"] = k; digests.append(dg)
digests.sort(key=lambda d: (d.get("date", ""), d.get("id", "")), reverse=True)
data["tags"], data["insights"], data["paths"], data["digests"] = taxo, insights, paths, digests
tpl = open(os.path.join(HERE, "template.html"), encoding="utf-8").read()

E = lambda s: html.escape(str(s), quote=True)
TYPES = {"paper": "论文", "blog": "博客", "x": "X 帖子", "talk": "演讲", "book": "书", "video": "视频",
         "podcast": "播客", "essay": "文章", "note": "笔记", "course": "课程", "repo": "代码库", "link": "链接"}
ARTS = {"reading", "learning", "writing", "tech", "agents", "share"}   # island drawings in template.html (#i-<art>)
VIEWBOX = {"agents": (-140, -150, 280, 300)}
# free map spots for islands that have no position in themes.sea.layout yet: x, y, scale
SLOTS = [(760, 520, .62), (240, 600, .7), (1030, 470, .6), (420, 690, .62), (1110, 700, .6), (70, 520, .6),
         (300, 270, .6), (930, 250, .6), (150, 330, .55), (1080, 330, .55)]

site, secs, themes = data["site"], data["sections"], data["themes"]
acts = {a["id"]: a["name"] for a in data.get("acts", [])}
sea = next((t for t in themes if t["id"] == "sea"), {})
layout = dict(sea.get("layout", {}))
sec_by = {s["id"]: s for s in secs}

# ---- validate ------------------------------------------------------------
seen = set()
for e in data["entries"]:
    for k in ("id", "section", "type", "title", "url", "summary", "sharedAt"):
        if not e.get(k): errors.append(f"{e.get('id','?')}: missing {k}")
    if e.get("id") in seen: errors.append(f"duplicate id {e['id']}")
    seen.add(e.get("id"))
    if not re.fullmatch(r"[a-z0-9-]+", e.get("id", "")): errors.append(f"{e.get('id')}: id must be a-z 0-9 -")
    if e.get("section") not in sec_by: errors.append(f"{e['id']}: unknown section {e.get('section')}")
    # Public exports must not expose private workspaces, even via generated search metadata.
    if re.search(r'https?://(?:claude\.ai/artifact|[^/]+\.chatgpt\.site|chatgpt\.com/|github\.com/michi-koko-ai/miko-atlas(?:/|$))', json.dumps(e)):
        errors.append(f"{e['id']}: replace private references with a public reading page")
    if not str(e.get("url", "")).startswith("https://"): errors.append(f"{e['id']}: url must be https")
    if e.get("doc") and not str(e["doc"]).startswith("https://"): errors.append(f"{e['id']}: doc must be https")
    if e.get("onepage") and not str(e["onepage"]).startswith("https://"): errors.append(f"{e['id']}: onepage must be https")
    for l in e.get("links", []):
        if not (isinstance(l, list) and len(l) == 2 and str(l[1]).startswith("https://")): errors.append(f"{e['id']}: links must be [label, https url] pairs")
    if e.get("type") not in TYPES: errors.append(f"{e['id']}: unknown type {e.get('type')} (use {', '.join(TYPES)})")
    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", e.get("sharedAt", "")): errors.append(f"{e['id']}: sharedAt must be YYYY-MM-DD")
    if e.get("act") and e["act"] not in acts: errors.append(f"{e['id']}: unknown act {e['act']} (use {', '.join(acts)})")
for s in secs:
    if not re.fullmatch(r"[a-z0-9-]+", s["id"]): errors.append(f"island id {s['id']} must be a-z 0-9 -")
    if s.get("art", "learning") not in ARTS: errors.append(f"island {s['id']}: art must be one of {', '.join(sorted(ARTS))}")
    for l in s.get("links", []):
        if l not in sec_by or l == s["id"]: errors.append(f"island {s['id']}: bad link {l}")
for t in taxo:
    if t.get("island") not in sec_by: errors.append(f"tag {t['id']}: unknown island {t.get('island')}")
CONF, STATUS = {"试探", "有把握", "已被修正"}, {"新提出", "被加强", "被修正", "退役"}
for sid, log_ in insights.items():
    for n, i in enumerate(log_):
        if i.get("confidence") not in CONF: errors.append(f"insight {sid}#{n}: confidence must be one of {', '.join(CONF)}")
        if i.get("status") not in STATUS: errors.append(f"insight {sid}#{n}: status must be one of {', '.join(STATUS)}")
        if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", i.get("date", "")): errors.append(f"insight {sid}#{n}: date must be YYYY-MM-DD")
        for x in i.get("evidence", []):
            if x not in seen: errors.append(f"insight {sid}#{n}: unknown entry {x}")
for s in secs:
    for lvl, lst in s.get("overview", {}).get("path", {}).items():
        for p in lst:
            if p["id"] not in seen: errors.append(f"island {s['id']} path {lvl}: unknown entry {p['id']}")
for p in paths.get("tour", []):
    if p["id"] not in seen: errors.append(f"start-here tour: unknown entry {p['id']}")
for qq in paths.get("questions", []):
    for x in qq["entries"]:
        if x not in seen: errors.append(f"start-here question {qq['q']}: unknown entry {x}")
for dg in digests:
    for x in dg.get("entries", []):
        if x not in seen: errors.append(f"digest {dg.get('id')}: unknown entry {x}")
# Channels describe authorship, topics describe subject matter. Keep the original
# reading records intact so that older sea, island and exhibit URLs still work.
edition = J("content", "atlas.json")
topics, channels = edition["topics"], edition["channels"]
meta = edition["meta"] = {}
for key in ("destinations", "labels", "classify"):
    for unknown in edition[key].keys() - seen:
        errors.append(f"atlas.{key}: unknown record {unknown}")

for code, t in topics.items():
    if not re.fullmatch("[a-z0-9-]+", code) or code not in collection["topics"]:
        errors.append("Unknown research topic " + code)
    if len(t["sides"]) != 2 or not t["evidence"]:
        errors.append(f"{code}: expected two perspectives and evidence")
    for ref in [t["lead"], *t["include"], *t["evidence"]]:
        if ref not in seen: errors.append(f"{code}: unknown entry {ref}")
    for tag in t["tags"]:
        if tag not in tag_by: errors.append(f"{code}: unknown tag {tag}")

def public_target(parent, target):
    if parent not in seen:
        errors.append(f"Unknown parent {parent}")
        return
    if target.startswith("https://michi-koko-ai.github.io/"):
        return
    path = target.split("#")[0]
    if not re.fullmatch(r"[a-zA-Z0-9_./-]*",path) or path.startswith("/") or ".." in path:
        errors.append(f"{parent}: invalid publication path")
        return
    local = os.path.join(HERE, "content", "pages", parent, path)
    if not path or path.endswith("/"): local = os.path.join(local, "index.html")
    if not os.path.isfile(local): errors.append(f"{parent}: missing target {target}")
    elif "#" in target:
        with open(local, encoding="utf-8") as f:
            if not re.search(r"""\bid=["']""" + re.escape(target.split("#")[1]) + r"""["']""", f.read()):
                errors.append(f"{parent}: missing anchor {target}")

for ref,target in edition["destinations"].items(): public_target(ref, target)
for artifact in edition["artifacts"]:
    public_target(artifact["parent"], artifact["target"])
if len({a["id"] for a in edition["artifacts"]}) != len(edition["artifacts"]):
    errors.append("Duplicate artifact id")
for e in data["entries"]:
    key = e["id"]
    topic,kind = research.get(key, (None,None))
    channel = "research" if topic and kind!="配套精读" else "writing" if e.get("act")=="write" else "reading"
    channel = e.get("channel",edition["classify"].get(key,channel))
    if channel not in channels: errors.append(f"{key}: unknown channel {channel}")
    for ref in e.get("evidence",[]):
        if ref not in seen: errors.append(f"{key}: unknown evidence {ref}")
    if topic and topic not in topics: errors.append(f"{key}: no topic page for {topic}")
    subjects = list(e.get("topics",[]))
    # An explicit editorial assignment wins over broad tag matches.
    if not subjects:
        subjects = ([topic] if topic else []) + [k for k,t in topics.items() if k!=topic and key in t["include"]]
    if not subjects:
        subjects = [k for k,t in topics.items() if set(t["tags"]).intersection(e["tags"])]
    if set(subjects)-topics.keys(): errors.append(f"{key}: unknown topics {subjects}")
    meta[key] = {"channel":channel,"subjects":subjects,"label":edition["labels"].get(key,kind or TYPES.get(e["type"]))}

# Link existing posters as assets. A research page can have several diagrams
# and no single poster, so these are selected by actual files, not by type.
for e in reversed(data["entries"]):
    if not e.get("onepage"): continue
    key = e["id"]
    for image in ("img/one-pager.webp","img/one-pager.svg","overview.svg"):
        if os.path.exists(os.path.join(HERE,"content","pages",key,image)):
            meta[key]["poster"] = image
            edition["artifacts"].append({"id": "poster-"+key, "format":"一图精读",
                "title": e["title"], "parent":key, "target":image})
            break
if errors:
    sys.exit("content problems:\n  " + "\n  ".join(errors))

entries = sorted(data["entries"], key=lambda e: (e["sharedAt"], e["id"]), reverse=True)
by_sec = {s["id"]: [e for e in entries if e["section"] == s["id"]] for s in secs}
total = len(entries)
has_starter = any(e.get("starter") for e in entries)

def md(d):  # 2026-12-10 -> 12 月 10 日
    y, m, dd = d.split("-"); return f"{int(m)} 月 {int(dd)} 日"

def textw(t):
    return sum(17 if ord(c) > 0x2e80 else 9.5 for c in t)

# ---- pieces --------------------------------------------------------------
nav = "".join([
    '<a href="#/start">导览</a>', '<a href="#sections">知识岛</a>', '<a href="#/tags">标签</a>', '<a href="#/digests">总结</a>',
    '<a href="#log">日志</a>', '<a href="#projects">研究专题</a>', '<a href="#for-agents">给 Agent</a>'])
default_skin = themes[0]["id"]
skin_buttons = "".join(f'<button type="button" data-skin-btn="{E(t["id"])}" aria-pressed="{str(t["id"]==default_skin).lower()}" title="{E(t["note"])}">{E(t["name"])}</button>' for t in themes)
# knowledge graph: links are undirected
edges = sorted({tuple(sorted((x["id"], l))) for x in secs for l in x.get("links", [])})
nbrs = {x["id"]: [] for x in secs}
for u, v in edges: nbrs[u].append(v); nbrs[v].append(u)
stats = f'<li><b>{len(secs)}</b>座知识岛</li><li><b>{len(edges)}</b>条航线</li><li><b>{total}</b>条记录</li><li>更新于 {E(site["updated"])}</li>'
def isle_link(i): return f'<a href="#sec-{i}">{E(sec_by[i]["name"])}</a>'
toc = "".join(
    f'<tr><td><a href="#sec-{x["id"]}">{E(x["name"])}</a></td><td class="num">{len(by_sec[x["id"]])}</td>'
    f'<td class="lk">{"、".join(isle_link(i) for i in nbrs[x["id"]]) or "—"}</td></tr>' for x in secs)

# island positions: fixed ones from themes.sea.layout, new islands take the free spot nearest their linked islands
used = [(v["x"], v["y"]) for k, v in layout.items() if k != "harbor"]
for x in secs:
    if x["id"] in layout: continue
    free = [sl for sl in SLOTS if all((sl[0]-ux)**2 + (sl[1]-uy)**2 > 150**2 for ux, uy in used)]
    if not free: sys.exit(f"no free map spot for island {x['id']}: add it to themes.sea.layout in site.json")
    pts = [(layout[n]["x"], layout[n]["y"]) for n in nbrs[x["id"]] if n in layout] or [(600, 560)]
    mx, my = sum(p[0] for p in pts)/len(pts), sum(p[1] for p in pts)/len(pts)
    sx, sy, sc = min(free, key=lambda sl: (sl[0]-mx)**2 + (sl[1]-my)**2)
    layout[x["id"]] = {"x": sx, "y": sy, "s": sc, "dock": [sx + 110*sc + 34, sy + 12]}
    used.append((sx, sy))
harbor = tuple(layout.get("harbor", [790, 690]))
def pos(i): v = layout[i]; return v["x"], v["y"], v["s"]
def dock(i): return tuple(layout[i]["dock"])
def tag_y(i):
    x, y, sc = pos(i); return y + (183 if sec_by[i].get("art") == "agents" else 58) * sc

# voyage: entries in the order they were shared; each new day+island is one stop
order = sorted(enumerate(data["entries"]), key=lambda t: (t[1]["sharedAt"], t[0]))
stops = []
for _, e in order:
    st = stops[-1] if stops else None
    if st and st["island"] == e["section"] and st["date"] == e["sharedAt"]: st["items"].append(e); continue
    if any(o["island"] == e["section"] and o["date"] == e["sharedAt"] for o in stops):
        next(o for o in stops if o["island"] == e["section"] and o["date"] == e["sharedAt"])["items"].append(e); continue
    stops.append({"island": e["section"], "date": e["sharedAt"], "items": [e]})
visited = {o["island"] for o in stops}
start = sea.get("start", {"name": "出发港", "log": ""})

map_desc = ("知识图：" + "；".join(f'{sec_by[u]["name"]} 连着 {sec_by[v]["name"]}' for u, v in edges) + "。"
            + "岛屿：" + "；".join(f'{x["world"]}（{x["name"]}，{len(by_sec[x["id"]])} 条{"" if x["id"] in visited else "，还没登陆"}）' for x in secs)
            + f"。Michi 和 Koko 乘着纸船，船已经走了 {len(stops)} 站。")

rnd = random.Random(7)
stars = "".join(f'<circle cx="{rnd.randint(10,1190)}" cy="{rnd.randint(10,380)}" r="{rnd.choice([1,1.2,1.5,2])}" fill="#fff" opacity="{rnd.choice([.5,.7,.9])}"/>' for _ in range(70))
bank_sh, bank_lt = [], []
x = -30
while x < 1240:
    r = rnd.randint(28, 62); cy = 430 - r * .3
    bank_sh.append(f'<circle cx="{x}" cy="{cy:.0f}" r="{r}"/>')
    bank_lt.append(f'<circle cx="{x-6}" cy="{cy-8:.0f}" r="{r*.88:.0f}"/>')
    x += rnd.randint(46, 78)
bank = f'<g style="fill:var(--cloud-sh)">{"".join(bank_sh)}</g><g style="fill:var(--cloud)">{"".join(bank_lt)}</g>'
sparks = '<g fill="#fff" opacity=".5">' + "".join(
    f'<rect x="{rnd.randint(0,1180)}" y="{rnd.randint(445,712)}" width="{rnd.randint(10,34)}" height="3" rx="1.5"/>' for _ in range(46)) + "</g>"

def curve(p, q, bend=.18):
    (x1, y1), (x2, y2) = p, q
    mx, my = (x1+x2)/2, (y1+y2)/2; dx, dy = x2-x1, y2-y1
    return f"M{x1:.0f} {y1:.0f}Q{mx - dy*bend:.0f} {my + dx*bend:.0f} {x2:.0f} {y2:.0f}"
links_svg = "".join(
    f'<path class="lane" d="{curve(pos(u)[:2], pos(v)[:2])}"><title>{E(sec_by[u]["name"])} — {E(sec_by[v]["name"])}</title></path>' for u, v in edges)

isles = []
for x in secs:
    cx, cy, sc = pos(x["id"]); ly = tag_y(x["id"]); art = x.get("art", "learning")
    vx, vy, vw, vh = VIEWBOX.get(art, (-140, -170, 280, 210))
    n = len(by_sec[x["id"]]); fog = x["id"] not in visited
    label = x["name"]
    w = textw(label) + 34 + 28
    inner = f'<use href="#i-{art}" x="{vx}" y="{vy}" width="{vw}" height="{vh}"/>'
    if art == "agents": inner = f'<g class="float">{inner}</g>'
    isles.append(
        f'<a href="#sec-{x["id"]}" class="isle{" fog" if fog else ""}" aria-label="{E(x["name"])}（{E(x["world"])}），{n} 条{"，还没登陆" if fog else ""}">'
        f'<g class="lift"><g transform="translate({cx} {cy}) scale({sc})">{inner}</g></g>'
        f'<g class="tag" transform="translate({cx} {ly:.0f})"><rect x="{-w/2:.1f}" y="-18" width="{w:.1f}" height="36" rx="18"/>'
        f'<text x="{-w/2+16:.1f}" y="6">{E(label)}</text>'
        f'<circle cx="{w/2-19:.1f}" r="13" fill="{E(x["color"])}"/><text class="n" x="{w/2-19:.1f}" y="5" text-anchor="middle" style="font-size:14px">{"?" if fog else n}</text></g></a>')

# boat trail: harbor -> each stop's dock
pts = [harbor] + [dock(o["island"]) for o in stops]
legs = "".join(f'<path class="leg" data-leg="{i}" d="{curve(pts[i], pts[i+1], .22)}"/>' for i in range(len(pts)-1))
waypts = "".join(
    f'<g class="wp" data-step="{i}" data-x="{p[0]:.0f}" data-y="{p[1]:.0f}" transform="translate({p[0]:.0f} {p[1]+34:.0f})"><circle r="13"/><text y="5" text-anchor="middle">{i if i else "港"}</text></g>'
    for i, p in enumerate(pts))
bx, by = pts[-1]
flip = len(pts) > 1 and pts[-1][0] < pts[-2][0]
boat_t = f"translate({bx:.0f} {by:.0f})"
boat_flip = "scale(-.62 .62)" if flip else "scale(.62)"
cur = stops[-1] if stops else None
logbook = (f'第 {len(stops)} 站 · {sec_by[cur["island"]]["name"]}' if cur else start["name"])

chips = "".join(f'<li><a href="#sec-{x["id"]}" style="--c:{E(x["color"])}"><i></i>{E(x["name"])}<em>{len(by_sec[x["id"]])}</em></a></li>' for x in secs)

photos, palt = sea.get("photos", {}), sea.get("photoAlt", {})
def photo(k):
    return (f'<img class="ph" src="{E(photos[k])}" width="540" height="360" alt="{E(palt.get(k, ""))}" loading="lazy">' if k in photos else "")

def stop_card(i, o):
    x = sec_by[o["island"]]
    its = "".join(f'<li><a href="#entry-{E(e["id"])}">{E(e["title"])}</a></li>' for e in o["items"][:3])
    more = f'<li class="more">还有 {len(o["items"])-3} 条</li>' if len(o["items"]) > 3 else ""
    return (f'<li class="stop" data-step="{i}" style="--c:{E(x["color"])}">{photo(o["island"])}<div class="sn"><b>第 {i} 站</b><time datetime="{E(o["date"])}">{md(o["date"])}</time></div>'
            f'<h3><a href="#sec-{x["id"]}">{E(x["name"])}</a><small>{E(x["world"])}</small></h3><p>{E(x.get("log", ""))}</p>'
            f'<p class="got">带回 {len(o["items"])} 条：</p><ul>{its}{more}</ul>'
            f'<button type="button" class="go" data-go="{i}">开船去这里</button></li>')
voyage = (f'<li class="stop" data-step="0" style="--c:#8a6a4a">{photo("harbor")}<div class="sn"><b>出发</b></div><h3>{E(start["name"])}</h3><p>{E(start["log"])}</p>'
          f'<button type="button" class="go" data-go="0">回到港口</button></li>'
          + "".join(stop_card(i, o) for i, o in enumerate(stops, 1)))
unseen = [x for x in secs if x["id"] not in visited]
nextisles = ('<p class="nextup">还没登陆的岛：' + "、".join(isle_link(x["id"]) for x in unseen) + "。分享一条相关的东西，船就会开过去。</p>") if unseen else ""

latest = entries[:8]
log = "".join(
    f'<li><time datetime="{E(e["sharedAt"])}">{E(e["sharedAt"][5:].replace("-", "."))}</time>'
    f'<a class="pill" href="#sec-{e["section"]}" style="--c:{E(sec_by[e["section"]]["color"])}"><i></i>{E(sec_by[e["section"]]["name"])}</a>'
    f'<a class="t" href="#entry-{E(e["id"])}">{E(e["title"])}</a><span class="ty">{acts.get(e.get("act"), "") + " · " if e.get("act") else ""}{TYPES[e["type"]]}{" · 示例" if e.get("starter") else ""}</span></li>'
    for e in latest) or '<li><span class="t">还没有记录。第一条分享会出现在这里。</span></li>'
lognote = ('<p class="note">标有「示例」的条目是用来展示版式的样例，来自一份关于主动式智能体的研究简报。</p>' if has_starter else "")

projects = "".join(
    f'<li id="project-{E(code)}"><h3><a href="../explore/?topic={E(code)}">{E(topic["title"])} →</a></h3>'
    f'<small>{E(topic["en"])}</small><p>{E(topic["question"])}</p></li>' for code,topic in topics.items())


def card(e, s):
    meta = ([f'<span class="act">{E(acts[e["act"]])}</span>'] if e.get("act") else []) + [f'<span class="ty">{TYPES[e["type"]]}</span>']
    if e.get("topic"): meta.append(f'<span>{E(e["topic"])}</span>')
    if e.get("source"): meta.append(f'<span>{E(e["source"])}</span>')
    meta.append(f'<time datetime="{E(e["sharedAt"])}">分享于 {md(e["sharedAt"])}</time>')
    if e.get("starter"): meta.append('<span class="demo">示例</span>')
    ins = "".join(f"<li>{E(i)}</li>" for i in e.get("insights", []))
    take = f'<blockquote class="take">{E(e["take"])}</blockquote>' if e.get("take") else ""
    links = ([f'<a href="{E(e["onepage"])}" rel="noopener">一图读懂 →</a>'] if e.get("onepage") else []) + ([f'<a href="{E(e["doc"])}" rel="noopener">我的精读笔记 →</a>'] if e.get("doc") and e.get("doc") != e.get("onepage") else []) + [f'<a href="{E(u)}" rel="noopener">{E(l)} →</a>' for l, u in e.get("links", [])]
    take += f'<p class="doc">{" · ".join(links)}</p>' if links else ""
    tags = "".join(f'<a href="#/tag/{E(t)}">#{E(tag_by[t]["zh"])}</a>' for t in e.get("tags", []))
    return (f'<article class="entry" id="entry-{E(e["id"])}" data-section="{s["id"]}" data-type="{E(e["type"])}" style="--c:{E(s["color"])}">'
            f'<div class="meta">{"".join(meta)}</div><h4><a href="{E(e["url"])}" rel="noopener">{E(e["title"])}</a></h4>'
            f'<p>{E(e["summary"])}</p>' + (f'<ul class="ins" aria-label="收获">{ins}</ul>' if ins else "") + take +
            (f'<p class="tags">{tags}</p>' if tags else "") + "</article>")

# ---- overviews, insights, tags, start-here, digests --------------------------
from collections import Counter
eby = {e["id"]: e for e in entries}
LVL = [("intro", "入门"), ("advanced", "进阶"), ("frontier", "前沿")]
tag_count = Counter(t for e in entries for t in e.get("tags", []))
def elink(i): return f'<a href="#entry-{E(i)}">{E(eby[i]["title"])}</a>'
def tagchip(t, n=None): return f'<a class="chipl" href="#/tag/{E(t)}">#{E(tag_by[t]["zh"])}' + (f' <small>{n}</small>' if n else "") + '</a>'
def isl_tags(sid): return Counter(t for e in by_sec[sid] for t in e.get("tags", [])).most_common()
def live(sid): return [i for i in insights[sid] if i["status"] != "退役"]
def overview_html(x):
    ov, ins, parts = x.get("overview", {}), live(x["id"]), []
    if ins:
        li = "".join(f'<li><span class="cf" data-cf="{E(i["confidence"])}">{E(i["confidence"])}</span>{E(i["text"])}'
                     f'<small>依据：{"、".join(elink(v) for v in i["evidence"])} · {md(i["date"])}</small></li>' for i in ins)
        parts.append(f'<div class="ovi"><h4>现在的见解</h4><ol class="insl">{li}</ol>'
                     '<p class="note">这些见解由 Claude 根据岛上的阅读整理，会随新的阅读加强、修正或退役。</p></div>')
    pth = ov.get("path", {})
    if pth:
        rows = "".join(f'<li><b>{name}</b><ul>' + "".join(f'<li>{elink(q["id"])}<span>{E(q["why"])}</span></li>' for q in pth[k]) + '</ul></li>'
                       for k, name in LVL if pth.get(k))
        parts.append(f'<div><h4>学习路径</h4><ol class="path">{rows}</ol></div>')
    side = ""
    if ov.get("questions"): side += '<h4>还在想的问题</h4><ul class="qs">' + "".join(f"<li>{E(q)}</li>" for q in ov["questions"]) + '</ul>'
    tg = isl_tags(x["id"])
    if tg: side += '<h4 style="margin-top:16px">这座岛的标签</h4><p class="chips2">' + "".join(tagchip(t, n) for t, n in tg) + '</p>'
    if side: parts.append(f'<div>{side}</div>')
    if not parts: return ""
    return f'<details class="ov" id="ov-{x["id"]}"><summary>概括 · 见解 · 学习路径</summary><div class="ovb">{"".join(parts)}</div></details>'

def isl_badge(sid): x = sec_by[sid]; return f'<a class="isl" style="--c:{E(x["color"])}" href="#/island/{sid}">{E(x["name"])}</a>'
doors = (f'<div class="doors">'
         f'<a class="door" href="#/start"><b>10 分钟导览</b><span>第一次来，先读这 {len(paths.get("tour", []))} 篇</span></a>'
         f'<a class="door" href="#sections"><b>按岛屿逛</b><span>{len(secs)} 座知识岛，每座有概括、见解和学习路径</span></a>'
         f'<a class="door" href="#/questions"><b>按问题找</b><span>{len(paths.get("questions", []))} 个常见问题，各配几篇答案</span></a></div>'
         '<p class="quick">常用标签：' + "".join(tagchip(t) for t, _ in tag_count.most_common(8)) + ' <a class="chipl" href="#/tags">全部标签 →</a></p>')
tour = "".join(f'<li>{isl_badge(eby[p["id"]]["section"])}<h3>{elink(p["id"])}</h3><p>{E(p["why"])}</p></li>' for p in paths.get("tour", []))
qcards = "".join(f'<div class="qcard"><h3>{E(qq["q"])}</h3><ul>' + "".join(
    f'<li>{elink(i)} {isl_badge(eby[i]["section"])}</li>' for i in qq["entries"]) + '</ul></div>' for qq in paths.get("questions", []))
start_html = (f'<h2>10 分钟导览</h2><p class="muted" style="margin-top:6px">第一次来，按顺序读这几篇。点标题看要点卡片，卡片里有原文链接。</p>'
              f'<ol class="tour">{tour}</ol>'
              f'<h2 id="questions" style="margin-top:clamp(32px,5vw,56px)">按问题找</h2><p class="muted" style="margin-top:6px">带着一个问题来，从这些开始读。</p>'
              f'<div class="qgrid">{qcards}</div>')
tags_html = '<h2>全部标签</h2><p class="muted" style="margin-top:6px">按岛屿分组，数字是条目数。点一个标签，看所有带它的记录。</p>' + "".join(
    f'<div class="tagisl"><h3>{isl_badge(x["id"])}</h3><p class="chips2">' + "".join(tagchip(t["id"], tag_count[t["id"]]) for t in sorted(
        (t for t in taxo if t["island"] == x["id"] and tag_count[t["id"]]), key=lambda t: -tag_count[t["id"]])) + '</p></div>' for x in secs)
def digest_html(dg):
    paras = "".join(f"<p>{E(t)}</p>" for t in dg.get("summary", []))
    ents = ('<ul class="dgl">' + "".join(f'<li>{elink(i)} {isl_badge(eby[i]["section"])}</li>' for i in dg.get("entries", [])) + '</ul>') if dg.get("entries") else ""
    ins = ('<h4>这段时间的见解</h4><ul class="qs">' + "".join(f'<li>{isl_badge(i["island"]) + " " if i.get("island") in sec_by else ""}{E(i["text"])}</li>' for i in dg.get("insights", [])) + '</ul>') if dg.get("insights") else ""
    mine = f'<h4>我的见解</h4><blockquote class="take">{E(dg["mine"])}</blockquote>' if dg.get("mine") else ""
    return (f'<article class="digest" id="digest-{E(dg["id"])}"><p class="meta"><span class="ty">{DKIND[dg["kind"]]}</span><span>{E(dg.get("period", dg.get("date", "")))}</span></p>'
            f'<h3>{E(dg["title"])}</h3>{paras}<h4>这段时间的资料</h4>{ents}{ins}{mine}'
            + (f'<p class="note">{"Claude 整理" if dg.get("by") == "claude" else ""}{" · " if dg.get("by") == "claude" and dg.get("note") else ""}{E(dg.get("note", ""))}</p>' if dg.get("by") == "claude" or dg.get("note") else "")
            + '</article>')
digests_html = ('<h2>日报 · 周报 · 月报 · 季报 · 年报</h2><p class="muted" style="margin-top:6px">每段时间读了什么、想法有什么变化。</p>' +
                ("".join(digest_html(dg) for dg in digests) if digests else
                 '<p class="empty" style="margin-top:20px"><b>还没有总结</b>写好的日报、周报和月报会出现在这里。</p>'))

sections = []
for x in secs:
    art = x.get("art", "learning")
    vx, vy, vw, vh = VIEWBOX.get(art, (-140, -170, 280, 210))
    items = by_sec[x["id"]]
    body = "".join(card(e, x) for e in items) if items else (
        f'<p class="empty"><b><span class="sea-only">这座岛还没有人登陆</span><span class="mini-only">还没有内容</span></b>'
        f'分享一条和{E(x["name"])}有关的东西，它就会出现在这里。</p>')
    lk = (f'<p class="links">' + (f'相连：{"、".join(isle_link(i) for i in nbrs[x["id"]])} · ' if nbrs[x["id"]] else "")
          + f'<a class="solo" href="#/island/{x["id"]}">单独看这座岛 →</a></p>')
    sections.append(
        f'<section class="sec" id="sec-{x["id"]}" aria-labelledby="h-{x["id"]}" style="--c:{E(x["color"])}"><header class="sh">'
        f'<svg class="emb sea-only" viewBox="{vx} {vy} {vw} {vh}" aria-hidden="true"><use href="#i-{art}" x="{vx}" y="{vy}" width="{vw}" height="{vh}"/></svg>'
        f'<div><h3 id="h-{x["id"]}"><span class="nm">{E(x["name"])}</span><span class="sea-only wd">{E(x["world"])}</span></h3><p>{E(x["blurb"])}</p>{lk}</div>'
        f'<span class="cnt">{len(items)} 条</span></header>{overview_html(x)}<div class="cards">{body}</div></section>')

# ---- llms.txt --------------------------------------------------------------
L = [f"# {site['name']}", "", f"> {site['tagline']}", "",
     f"作者：{site['owner']}", f"更新于：{site['updated']}", f"条目总数：{total}", "",
     "## 如何读取",
     "- 全部数据（JSON）：同目录 entries.json，或页面内 <script type=\"application/json\" id=\"miko-data\">",
     "- 页面 <head> 有 schema.org JSON-LD（WebSite、Person、ItemList）",
     "- 岛屿（栏目）锚点 #sec-<id>，条目锚点 #entry-<id>，id 发布后不变",
     "- 每座岛一份 Markdown：islands/<id>.md（概括、见解、学习路径、条目）",
     "- 搜索用的扁平文档：search-index.json（条目、岛屿、见解、总结）",
     "- 页面视图（需要脚本）：#/start 导览，#/questions 按问题，#/island/<id> 单岛，#/tags 全部标签，#/tag/<id> 单个标签，#/search?q=<词> 搜索，#/digests 总结",
     "- 标签是规范 id（taxonomy/tags.json），每个有中文名；条目的 keywords 是更细的词",
     "- 标 [示例] 的条目是展示版式的样例，不是作者本人的分享",
     "- 主题（" + "、".join(t["name"] for t in themes) + "）只改变外观，数据相同", "",
     "## 研究专题"] + [f"- [{t['title']}](../explore/?topic={code}) · {t['question']}" for code,t in topics.items()] + [""] + [
     "## 从这里开始（10 分钟导览）"] + [f"{n}. {eby[t['id']]['title']} — {t['why']} #entry-{t['id']}" for n, t in enumerate(paths.get("tour", []), 1)] + [
     "", "## 按问题找"] + sum(([f"- {qq['q']}"] + [f"  - {eby[i]['title']} #entry-{i}" for i in qq["entries"]] for qq in paths.get("questions", [])), []) + [
     "", "## 标签", "、".join(f"{t['zh']}（{t['id']}，{tag_count[t['id']]}）" for t in taxo if tag_count[t["id"]])] + [
     "", "## 总结"] + ([f"- {DKIND[d['kind']]} {d.get('period', d.get('date'))}：{d['title']}" for d in digests] or ["- （还没有）"]) + [
     "", "## 知识图", "每座岛是一类知识，相连的岛表示两类知识相关（无向边）："] + [f"- {sec_by[u]['name']} — {sec_by[v]['name']}" for u, v in edges] + [
     "", "## 航海日志（按分享时间，每天每座岛一站）"] + [
     f"{i}. {o['date']} {sec_by[o['island']]['name']}：" + "；".join(e["title"] for e in o["items"]) for i, o in enumerate(stops, 1)] + [
     "", "## 岛屿与条目"]
for x in secs:
    L += ["", f"### {x['name']}（{x['world']}）#sec-{x['id']}", x["blurb"]]
    if nbrs[x["id"]]: L.append("相连：" + "、".join(sec_by[i]["name"] for i in nbrs[x["id"]]))
    for i in live(x["id"]): L.append(f"- 见解（{i['confidence']}，{i['date']}）：{i['text']}")
    items = by_sec[x["id"]]
    if not items: L.append("- （暂无）")
    for e in items:
        L.append(f"- [{e['title']}]({e['url']}) — {e['summary']}（{(acts[e['act']] + ' · ') if e.get('act') else ''}{TYPES[e['type']]}"
                 + (f" · {e['source']}" if e.get("source") else "") + f" · 分享于 {e['sharedAt']}）"
                 + (" [示例]" if e.get("starter") else "") + f" #entry-{e['id']}")
        if e.get("insights"): L.append("  - 收获：" + "；".join(e["insights"]))
        if e.get("take"): L.append("  - 作者评语：" + e["take"])
        if e.get("onepage"): L.append(f"  - 一图读懂：{e['onepage']}")
        if e.get("doc") and e.get("doc") != e.get("onepage"): L.append(f"  - 精读笔记：{e['doc']}")
        for l, u in e.get("links", []): L.append(f"  - {l}：{u}")
llms = "\n".join(L) + "\n"

# ---- islands/<id>.md and search-index.json (for agents) --------------------
def island_md(x):
    ov, M = x.get("overview", {}), [f"# {x['name']}（{x['world']}）", "", x["blurb"], ""]
    if nbrs[x["id"]]: M += ["相连的岛：" + "、".join(sec_by[i]["name"] for i in nbrs[x["id"]]), ""]
    if live(x["id"]):
        M += ["## 现在的见解", "由 Claude 根据岛上的阅读整理，会随新的阅读更新。", ""]
        M += [f"- [{i['confidence']} · {i['date']}] {i['text']}（依据：" + "、".join(eby[v]["title"] for v in i["evidence"]) + "）" for i in live(x["id"])] + [""]
    if ov.get("path"):
        M += ["## 学习路径"]
        for k, name in LVL:
            for q in ov["path"].get(k, []): M.append(f"- {name}：[{eby[q['id']]['title']}]({eby[q['id']]['url']}) — {q['why']}")
        M.append("")
    if ov.get("questions"): M += ["## 还在想的问题"] + [f"- {q}" for q in ov["questions"]] + [""]
    M += ["## 标签", "、".join(f"{tag_by[t]['zh']}（{n}）" for t, n in isl_tags(x["id"])), "", f"## 条目（{len(by_sec[x['id']])}）"]
    for e in by_sec[x["id"]]:
        M.append(f"- [{e['title']}]({e['url']}) — {e['summary']}（{TYPES[e['type']]} · {e['sharedAt']}）" + (" [示例]" if e.get("starter") else ""))
        if e.get("insights"): M.append("  - 收获：" + "；".join(e["insights"]))
        if e.get("onepage"): M.append(f"  - 一图读懂：{e['onepage']}")
        if e.get("doc") and e.get("doc") != e.get("onepage"): M.append(f"  - 精读笔记：{e['doc']}")
        for l, u in e.get("links", []): M.append(f"  - {l}：{u}")
    return "\n".join(M) + "\n"
sdocs = []
for e in entries:
    sdocs.append({"id": f"entry:{e['id']}", "kind": "entry", "anchor": f"#entry-{e['id']}", "island": e["section"], "date": e["sharedAt"],
                  "title": e["title"], "url": e["url"], "summary": e["summary"], "insights": e.get("insights", []),
                  "tags": [tag_by[t]["zh"] for t in e.get("tags", [])] + e.get("tags", []), "keywords": e.get("keywords", [])})
for x in secs:
    sdocs.append({"id": f"island:{x['id']}", "kind": "island", "anchor": f"#sec-{x['id']}", "island": x["id"], "title": x["name"],
                  "summary": x["blurb"], "questions": x.get("overview", {}).get("questions", [])})
    for n, i in enumerate(live(x["id"])):
        sdocs.append({"id": f"insight:{x['id']}:{n}", "kind": "insight", "anchor": f"#sec-{x['id']}", "island": x["id"], "date": i["date"],
                      "title": f"{x['name']} · 见解", "summary": i["text"], "confidence": i["confidence"], "evidence": i["evidence"]})
for d in digests:
    sdocs.append({"id": f"digest:{d['id']}", "kind": "digest", "anchor": f"#digest-{d['id']}", "date": d.get("date"),
                  "title": d["title"], "summary": " ".join(d.get("summary", []))})

# ---- JSON-LD ---------------------------------------------------------------
LDTYPE = {"paper": "ScholarlyArticle", "blog": "BlogPosting", "x": "SocialMediaPosting", "talk": "Event", "book": "Book",
          "video": "VideoObject", "podcast": "PodcastEpisode", "essay": "Article", "note": "CreativeWork", "course": "Course",
          "repo": "SoftwareSourceCode", "link": "WebPage"}
person = {"@type": "Person", "@id": "#owner", "name": site["owner"]}
items_ld = []
for i, e in enumerate(entries, 1):
    it = {"@type": LDTYPE[e["type"]], "@id": f"#entry-{e['id']}", "name": e["title"], "url": e["url"],
          "description": e["summary"], "keywords": ", ".join(e.get("tags", [])),
          "about": sec_by[e["section"]]["name"], "inLanguage": "en" if re.match(r"[A-Za-z]", e["title"]) else "zh-CN"}
    if e.get("source"): it["publisher"] = {"@type": "Organization", "name": e["source"]}
    items_ld.append({"@type": "ListItem", "position": i, "item": it})
ld = {"@context": "https://schema.org", "@graph": [
    {"@type": "WebSite", "name": site["name"], "description": site["tagline"], "inLanguage": "zh-CN", "author": {"@id": "#owner"},
     "dateModified": site["updated"]},
    person,
    {"@type": "ItemList", "name": "Miko 全部条目", "numberOfItems": total, "itemListOrder": "https://schema.org/ItemListOrderDescending",
     "itemListElement": items_ld}]}

# ---- direction A (user, Dec 23: "两个都用 A"): a chart that grows contour rings, latest leg only, weekly colour band ----
import math, datetime as _dt
ISL_COL = {"agents": "#7fb7b0", "eval": "#e2a48f", "memory": "#9cc59a", "hci": "#e7b3c3", "ai": "#a9b6e6", "inference": "#e9c784"}
ISL_POS = {"agents": (470, 205), "eval": (805, 345), "memory": (205, 360), "hci": (455, 455), "ai": (150, 150), "inference": (735, 120)}
A_SLOTS = [(905, 150), (640, 470), (110, 480), (320, 110), (900, 470)]
RING_EVERY = 5
def icol(i): return ISL_COL.get(i, "#b9c8c6")
apos = {}
for x in secs:
    if x["id"] in ISL_POS: apos[x["id"]] = ISL_POS[x["id"]]
for x in secs:
    if x["id"] in apos: continue
    free = [sl for sl in A_SLOTS if all((sl[0]-a)**2 + (sl[1]-b)**2 > 170**2 for a, b in apos.values())]
    if not free: sys.exit(f"no free chart spot for island {x['id']}: add it to ISL_POS in build.py")
    apos[x["id"]] = free[0]
def arad(i): return 26 + 9 * math.sqrt(max(1, len(by_sec[i])))
def blob(cx, cy, r, seed):
    pts = []
    for j in range(15):
        a = j / 14 * 2 * math.pi
        w = r * (1 + .08 * math.sin(a * 3 + seed) + .05 * math.cos(a * 5 + seed * 2))
        pts.append(f"{cx + math.cos(a) * w:.1f} {cy + math.sin(a) * w * .62:.1f}")
    return "M" + "L".join(pts) + "Z"
newest = stops[-1]["items"][-1] if stops else None  # the read the boat just brought back (same order as the voyage)
a_isles = []
for k, x in enumerate(secs):
    i = x["id"]; cx, cy = apos[i]; r = arad(i); n = len(by_sec[i]); rings = max(1, math.ceil(n / RING_EVERY))
    g = [f'<ellipse cx="{cx}" cy="{cy + 9}" rx="{r * 1.12:.0f}" ry="{r * .7:.0f}" class="shoal"/>',
         f'<path class="coast" d="{blob(cx, cy, r, k)}"/>']
    for j in range(1, rings + 1):
        rr = r * (1 - j / (rings + 1.6)); last = (j == rings and newest and newest["section"] == i and n % RING_EVERY == 1)
        g.append(f'<path class="ring{" grow" if last else ""}" d="{blob(cx, cy - j * 1.6, rr, k + j * .3)}" style="fill:{icol(i)};fill-opacity:{.35 + .5 * j / rings:.2f}"/>')
    ly = cy + r * .62 + 26
    g.append(f'<text class="iname" x="{cx}" y="{ly:.0f}" text-anchor="middle">{E(x["name"])}</text>')
    g.append(f'<text class="icount" x="{cx}" y="{ly + 20:.0f}" text-anchor="middle">{n} 篇 · {rings} 圈</text>')
    a_isles.append(f'<a class="isle" id="isl-{i}" href="#/island/{i}" aria-label="{E(x["name"])}（{E(x["world"])}），{n} 篇，{rings} 圈等高线">{"".join(g)}</a>')
def dockA(i):
    cx, cy = apos[i]; r = arad(i); return (cx + r * .95, cy + r * .28)
def legA(p, q):
    (x1, y1), (x2, y2) = p, q
    return f"M{x1:.0f} {y1:.0f}Q{(x1 + x2) / 2:.0f} {min(y1, y2) - 70:.0f} {x2:.0f} {y2:.0f}"
recent = [o["island"] for o in stops][-5:]
hops = [(a, b) for a, b in zip(recent, recent[1:]) if a != b]
trail = ""
for n_, (a, b) in enumerate(hops[:-1][-3:]):
    op = (.18, .28, .4)[3 - len(hops[:-1][-3:]) + n_]
    trail += f'<path class="wake" d="{legA(dockA(a), dockA(b))}" style="opacity:{op}"/>'
if hops: trail += f'<path class="lastleg" d="{legA(dockA(hops[-1][0]), dockA(hops[-1][1]))}"/>'
bx, by = dockA(stops[-1]["island"]) if stops else (500, 280)
boatA = (f'<g class="boat" transform="translate({bx + 30:.0f} {by - 6:.0f}) scale(.36)">'
         '<ellipse cx="0" cy="30" rx="150" ry="14" fill="#fff" opacity=".45"/>'
         '<path d="M58-16V-150" stroke="#8a5a3a" stroke-width="5"/><path d="M62-146V-26L130-26Z" fill="#fffdf5"/><path d="M62-146L130-26H96Z" fill="#e6e1d4"/>'
         '<image href="img/michi-sticker.webp" x="-124" y="-116" width="104" height="113"/>'
         '<image href="img/koko-sticker.webp" x="-30" y="-80" width="114" height="72.5"/>'
         '<path d="M-130-14H140L104 26H-96Z" fill="#fffdf5" stroke="#223C50" stroke-width="3" stroke-linejoin="round"/><path d="M-118 2H128L104 26H-96Z" fill="#e6e1d4"/></g>')
flag = ""
if newest:
    t = f'新的一篇 · {md(newest["sharedAt"])}'; w = textw(t) * .82 + 26
    fx = min(bx + 20, 1000 - w - 8); fy = min(by + 58, 520)  # under the boat, clear of the island to the upper right
    flag = (f'<a class="newflag" href="#entry-{E(newest["id"])}" aria-label="新的一篇：{E(newest["title"])}">'
            f'<rect x="{fx:.0f}" y="{fy - 20:.0f}" width="{w:.0f}" height="30" rx="10"/><text x="{fx + 13:.0f}" y="{fy:.0f}">{E(t)}</text></a>')
waves = "".join(f'<path d="M0 {y} Q 250 {y - 6} 500 {y} T 1000 {y}"/>' for y in range(40, 560, 36))
mapA = (f'<svg class="chart" viewBox="0 0 1000 560" role="group" aria-labelledby="map-t" aria-describedby="map-d">'
        f'<title id="map-t">知识之海海图</title><desc id="map-d">{E(map_desc)} 每读 {RING_EVERY} 篇，岛就多长一圈等高线；船只画最近一程，前三程是越来越淡的尾迹。</desc>'
        f'<rect width="1000" height="560" class="sky"/><g class="waves">{waves}</g>{trail}{"".join(a_isles)}{boatA}{flag}'
        f'<text class="legend" x="24" y="540">实线是最近一程，点线是前三程的尾迹，越早越淡；每读 {RING_EVERY} 篇多长一圈</text></svg>')

def wk_start(d): d = _dt.date.fromisoformat(d); return d - _dt.timedelta(days=d.weekday())
weeks = {}
for e in sorted(entries, key=lambda e: (e["sharedAt"], e["id"])):
    weeks.setdefault(wk_start(e["sharedAt"]), []).append(e)
keys = sorted(weeks, reverse=True)
rows, older = [], {}
for i, k in enumerate(keys):
    if i < 8: rows.append((k, weeks[k]))
    else: older.setdefault((k.year, k.month), []).extend(weeks[k])
def sq(e):
    x = sec_by[e["section"]]
    return f'<a href="#entry-{E(e["id"])}" style="background:{icol(e["section"])}" title="{E(x["name"])} · {E(e["title"])}" aria-label="{E(x["name"])}：{E(e["title"])}"></a>'
def wlabel(k):
    end = k + _dt.timedelta(days=6)
    return f'{k.month} 月 {k.day}–{end.day} 日' if end.month == k.month else f'{k.month} 月 {k.day} 日–{end.month} 月 {end.day} 日'
band = "".join(f'<li><span class="wl">{wlabel(k)}</span><span class="sqs">{"".join(sq(e) for e in es)}</span><b>{len(es)}</b></li>' for k, es in rows)
band += "".join(f'<li class="old"><span class="wl">{y} 年 {m} 月</span><span class="sqs">{"".join(sq(e) for e in es)}</span><b>{len(es)}</b></li>' for (y, m), es in sorted(older.items(), reverse=True))
key = "".join(f'<span><i style="background:{icol(x["id"])}"></i>{E(x["name"])} {len(by_sec[x["id"]])}</span>' for x in sorted(secs, key=lambda x: -len(by_sec[x["id"]])))
weeksA = f'<ol class="weeks" aria-label="按周的阅读，一格是一篇，颜色是它所在的岛">{band}</ol><p class="wkey">{key}</p>'

def js(o): return json.dumps(o, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")

rep = {
    "DEFAULT_SKIN": default_skin, "SKIN_IDS": js([t["id"] for t in themes]), "DESC": E(site["tagline"]), "OWNER": E(site["owner"]),
    "JSONLD": js(ld), "NAV": nav, "SKIN_BUTTONS": skin_buttons, "TAGLINE": E(site["tagline"]),
    "STATS": stats, "TOC": toc, "MAP_DESC": E(map_desc), "STARS": stars, "BANK": bank, "SPARKS": sparks, "ISLES": "".join(isles),
    "CHIPS": chips, "LANES": links_svg, "LEGS": legs, "WAYPTS": waypts, "BOAT_T": boat_t, "BOAT_FLIP": boat_flip, "LOGBOOK": E(logbook), "NSTOPS": str(len(stops)), "VOYAGE": voyage, "MAPA": mapA, "WEEKS": weeksA, "NEXTISLES": nextisles, "LOGN": str(len(latest)), "LOG": log, "LOGNOTE": lognote, "PROJECTS": projects, "SECTIONS": "".join(sections), "LLMS": E(llms), "TOTAL": str(total), "UPDATED": E(site["updated"]),
    "DATA": js({k:data[k] for k in ("sections","entries","tags","insights","paths","digests","acts")}), "DOORS": doors, "START": start_html, "TAGSPAGE": tags_html, "DIGESTS": digests_html,
    "MINISEARCH": open(os.path.join(HERE, "vendor", "minisearch.js"), encoding="utf-8").read(),
}
out = re.sub(r"\{\{([A-Z_]+)\}\}", lambda m: rep[m.group(1)], tpl)
os.makedirs(DIST, exist_ok=True)
open(os.path.join(DIST, "sea.html"), "w", encoding="utf-8").write(out)
open(os.path.join(DIST, "llms.txt"), "w", encoding="utf-8").write(llms)
# The public catalogue only needs publications and their indexes.
catalogue = {k:data[k] for k in ("sections","entries","tags","insights","paths","acts")}
json.dump(dict(catalogue, edition=edition), open(os.path.join(DIST, "entries.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
json.dump({"note": "Miko 的扁平搜索文档：条目、岛屿、见解、总结。anchor 是 index.html 里的锚点。", "docs": sdocs},
          open(os.path.join(DIST, "search-index.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
os.makedirs(os.path.join(DIST, "islands"), exist_ok=True)
for x in secs: open(os.path.join(DIST, "islands", f"{x['id']}.md"), "w", encoding="utf-8").write(island_md(x))

# README overview map: rewritten on every build between the MAP markers, so it stays in step with content/.
PAGES = os.environ.get("MIKO_PAGES_URL", "https://michi-koko-ai.github.io/miko-atlas-public")
def readme_map():
    ROOT = HERE
    epath = {os.path.splitext(os.path.basename(f))[0]: os.path.relpath(f, ROOT) for f in files("content/entries/**/*.json")}
    def rel(*p):
        q = os.path.join(*p); return q if os.path.exists(os.path.join(ROOT, q)) else None
    L = ["<!-- MAP:START -->", "## 总览图", "",
         f"{total} 条记录，{len(secs)} 座岛，更新于 {site['updated']}。点岛名进入那座岛的清单；每条记录后面是这个仓库里的文件：",
         "**一图** 是一图读懂长图，**页面** 是精读页面，**记录** 是条目数据。标题链接到原文。", "",
         "> [打开 Miko Atlas](" + PAGES + "/) · 页面为公开版，源文件为本仓库中的对应文档。原始文章请查阅各条目的来源链接。", "",
         "```mermaid", "flowchart LR"]
    for x in secs:
        L.append(f'  {x["id"]}["{x["name"]}<br/>{x["world"]} · {len(by_sec[x["id"]])} 条"]')
    seen = set()
    for x in secs:
        for y in x.get("links", []):
            k = tuple(sorted((x["id"], y)))
            if y in sec_by and k not in seen: seen.add(k); L.append(f"  {x['id']} --- {y}")
    L += ["```", "", "岛屿：" + " · ".join(f"[{x['name']}](#{x['id']}-岛)" for x in secs), ""]
    for x in secs:
        es = sorted(by_sec[x["id"]], key=lambda e: (e["sharedAt"], e["id"]), reverse=True)
        L += [f'<a id="{x["id"]}-岛"></a>', f"### {x['name']} · {x['world']}（{len(es)} 条）", "", x.get("blurb", ""), ""]
        for e in es:
            parts = []
            poster = meta[e["id"]].get("poster")
            img = rel("content", "pages", e["id"], poster) if poster else None
            page = rel("content", "pages", e["id"], "index.html")
            if img: parts.append(f"[一图]({img})")
            if not page and e["id"] in edition["destinations"]:
                parts.append(f"[页面]({PAGES}/content/pages/{e['id']}/{edition['destinations'][e['id']]})")
            if page: parts.append(f"[页面]({PAGES}/content/pages/{e['id']}/) · [源文件]({page})")
            if e["id"] in epath: parts.append(f"[记录]({epath[e['id']]})")
            title = e["title"].replace("[", "［").replace("]", "］")
            L.append(f"- {e['sharedAt'][5:]} [{title}]({e['url']})" + (" · " + " · ".join(parts) if parts else ""))
        L.append("")
    L.append("<!-- MAP:END -->")
    return "\n".join(L)
rp = os.path.join(HERE, "README.md")
if os.path.exists(rp):
    rd = open(rp, encoding="utf-8").read()
    if "<!-- MAP:START -->" in rd and "<!-- MAP:END -->" in rd:
        a = rd.index("<!-- MAP:START -->"); b = rd.index("<!-- MAP:END -->") + len("<!-- MAP:END -->")
        open(rp, "w", encoding="utf-8").write(rd[:a] + readme_map() + rd[b:])
print(f"ok: {total} entries, {len(secs)} islands, {sum(1 for t in taxo if tag_count[t['id']])} tags, {sum(len(live(x['id'])) for x in secs)} insights, {len(digests)} digests, {len(edges)} links, {len(stops)} stops, sea.html {len(out)//1024} KB")

# The same gallery is served at the root, dist/index.html and explore/.
# Keep existing #entry- and #/island/... bookmarks on the old map working.
with open(os.path.join(HERE, "explore", "index.html"), encoding="utf-8") as source:
    gallery = source.read()
for directory, prefix in ((HERE, "./explore/"), (DIST, "../explore/")):
    base_tag = f'<base href="{prefix}">'
    home = gallery.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n  ' + base_tag, 1)
    with open(os.path.join(directory, "index.html"), "w", encoding="utf-8") as dest:
        dest.write(home)

# Ship the cross-island listing with its page so a cached, older version of
# entries.json cannot leave the collection empty after a Pages deployment.
research_page = os.path.join(HERE, "research", "index.html")
with open(research_page, encoding="utf-8") as f:
    gallery_html = f.read()
marker = '<script type="application/json" id="research-data">'
start = gallery_html.index(marker) + len(marker)
end = gallery_html.index("</script>", start)
subset = {"entries": [dict(e, **meta[e["id"]]) for e in data["entries"] if e.get("research")],
          "destinations": edition["destinations"], "topics": collection["topics"]}
with open(research_page, "w", encoding="utf-8") as f:
    f.write(gallery_html[:start] + js(subset) + gallery_html[end:])

# The island and the GitHub directory share one public list of video links.
def classroom_guide(items):
    base = PAGES.rstrip("/") + "/classroom/"
    stops = {
        "anime": ("动漫放映厅", "下一格，Koko 会说什么？", "贪心解码"),
        "culture": ("夏祭神社", "夏祭到底几点亮灯？", "检索增强生成"),
        "food": ("拉面食堂", "五碗拉面，要煮几锅？", "批处理"),
        "travel": ("海风电车", "下一班车，赶得上吗？", "工具调用"),
    }
    channels = {"youtube": "YouTube", "xiaohongshu": "小红书", "tiktok": "TikTok"}
    lines = ["<!-- Generated from classroom/episodes.json by build.py -->",
             f"# [Miko AI Classroom · 猫岛小课堂]({base})", "",
             f"[![与 Michi、Koko 一起去猫岛](island.webp)]({base})", "",
             "点一座地标，替两只猫做个决定。四站都盖了章，就能收到一张花火夜明信片。", "",
             "| 选一站 | 先猜猜看 | 学到什么 |", "|---|---|---|"]
    for slug, (name, question, concept) in stops.items():
        lines.append(f"| [{name}]({base}#{slug}) | {question} | {concept} |")
    lines.extend(["", f"## [动画放映室]({base}#courses)", ""])
    if not items:
        lines.append("第一集上线后，这里会收录 YouTube、小红书和 TikTok 上的观看链接。")
    def clean(value):
        return re.sub(r"([\\\[\]*_!|])", r"\\\1", html.escape(value, quote=False))
    for entry in sorted(items, key=lambda x: x["published"], reverse=True):
        name = stops[entry["station"]][0]
        lines.extend([f'### [{clean(entry["title"])}]({base}#episode-{entry["id"]})', "",
                      f'{entry["published"]} · {name}　{clean(entry["summary"])}', ""])
        watch = []
        for platform, label in channels.items():
            urls = entry["links"].get(platform, [])
            for num, url in enumerate(urls, 1):
                suffix = f" {num}/{len(urls)}" if len(urls) > 1 else ""
                watch.append(f"[{label}{suffix}]({url})")
        lines.extend([" · ".join(watch), ""])
    return "\n".join(lines).rstrip() + "\n"

with open(os.path.join(HERE, "classroom", "README.md"), "w", encoding="utf-8") as guide:
    guide.write(classroom_guide(J("classroom", "episodes.json")))

# Refresh both annual reading views and their downloadable indexes after dist.
import runpy
runpy.run_path(os.path.join(HERE, "2026", "build_catalog.py"))["build"]()
