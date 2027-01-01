"""Rebuild both 2026 editions from public records. Standard library only."""
from collections import Counter, defaultdict
import csv
from datetime import date
import json
from pathlib import Path
import re
from urllib.parse import parse_qs, unquote, urlsplit, urljoin

OUT = Path(__file__).resolve().parent
ROOT = OUT.parent
SITE = 'https://michi-koko-ai.github.io/miko-atlas-public/'
TICKET = 'content/pages/2026-12-30-miko-reading-list/'
NAMES = dict(agents='AI 智能体', eval='评测与安全', memory='记忆与上下文',
             inference='模型推理', ai='AI 与训练', hci='人机交互')
TYPES = dict(x='X 帖', blog='博客', paper='论文', note='笔记', repo='项目', podcast='播客',
             essay='文章', talk='演讲', course='课程', link='资料', video='视频', book='书籍')


def read(path):
    return json.loads((ROOT / path).read_text(encoding='utf8'))


def source_key(url):
    p = urlsplit(url)
    if p.hostname in ('x.com', 'twitter.com') and (m := re.search(r'/status/(\d+)',p.path)):
        return 'post:' + m[1]
    if p.hostname == 'arxiv.org' and (m := re.search(r'/(?:abs|pdf|html)/(\d+\.\d+)',p.path)):
        return 'arxiv:' + m[1]
    if p.hostname == 'youtu.be':
        return 'video:' + p.path[1:]
    if p.hostname == 'www.youtube.com' and 'v' in parse_qs(p.query):
        return 'video:' + parse_qs(p.query)['v'][0]
    # Query strings distinguish the short notes in explore/read.html?id=...
    return p._replace(path=p.path.rstrip('/'), fragment='').geturl()


def kind(entry):
    url = entry['url']
    if source_key(url).startswith('post:'):
        return 'X 帖'
    if source_key(url).startswith('arxiv:') or url.endswith('1966-good.pdf'):
        return '论文'
    if url.startswith('https://michi-koko-ai.github.io/'):
        return 'Miko 原创'
    if entry['id'] == '2026-12-30-how-llms-work-jonathan-huang':
        return '文章'
    return TYPES[entry['type']]


def note_link(e, destinations):
    base = SITE+'content/pages/'+e['id']+'/'
    if e['id'] in destinations:
        return urljoin(base, destinations[e['id']])
    return e.get('onepage') or e.get('doc') or SITE+'explore/read.html?id='+e['id']


def check_url(url, ids):
    parts = urlsplit(url)
    if parts.scheme != 'https' or not parts.hostname or parts.username:
        raise ValueError(url)
    if url.startswith(SITE):
        path = ROOT / unquote(parts.path.removeprefix('/miko-atlas-public/'))
        dest = path/'index.html' if path.is_dir() else path
        if not dest.is_file():
            raise FileNotFoundError(dest)
        if path == ROOT/'explore/read.html' and parse_qs(parts.query)['id'][0] not in ids:
            raise ValueError(url)


def original_index():
    # This companion retains the editorial selections, prompts and 2026-12-30 snapshot.
    text = (ROOT/TICKET/'index.html').read_text(encoding='utf8')
    return json.loads(text.split('<script id="records" type="application/json">')[1].split('</script>')[0])


def groups_from_entries():
    entries = {}
    for path in sorted((ROOT/'content/entries').glob('*/*/*.json')):
        e = read(path)
        if e['id'] != path.stem or e['id'] in entries:
            raise ValueError(path)
        if date.fromisoformat(e['sharedAt']).year in (2025, 2026):
            entries[e['id']] = e
    dist = read('dist/entries.json')
    ids = {e['id'] for e in dist['entries'] if e['sharedAt'][:4] in ('2025','2026')}
    search = {d['id'][6:] for d in read('dist/search-index.json')['docs']
              if d['kind']=='entry' and d['date'][:4] in ('2025','2026')}
    if ids != entries.keys() or ids != search:
        raise ValueError('Rebuild the public indexes with build.py before the annual index')
    intros = read('2026/introductions.json')
    old = original_index()
    prior = {g['id']:g for g in old}
    covered = {n['id']:n for g in old for n in g['notes']}
    unknown = covered.keys() - ids
    if unknown:
        raise ValueError(f'Unmatched historical notes: {unknown}')
    destinations = read('content/atlas.json')['destinations']
    research = read('research/catalog.json')
    tags = {t['id']:t.get('zh',t['id']) for t in dist['tags']}
    records = defaultdict(list)
    # A new version updates its group without losing the previous edition's permalink.
    for e in entries.values():
        records[e['sharedAt'][:4],source_key(e['url'])].append(e)
    groups = []
    for items in records.values():
        items.sort(key=lambda e:(e['sharedAt'],e['id']), reverse=True)
        main = next((e for e in items if e['id'] in prior), items[0])
        k = main['id']
        archive = prior.get(k,{})
        notes, words, links, works = [], [], list(archive.get('extra',[])), []
        for e in items:
            slug = e['id']
            link = note_link(e, destinations)
            detail = dict(id=slug, title=e['title'], date=e['sharedAt'], link=link,
                          type=TYPES[e['type']], area=e['section'], added=slug not in covered)
            prev = covered.get(slug,{}).get('link')
            if prev and prev != link:
                detail['previous'] = prev
            if slug in research['works']:
                subject, role = research['works'][slug]
                works.append(research['topics'][subject]+' · '+role)
            if e.get('onepage'):
                path = ROOT / link.split(SITE)[-1]
                for file in ['img/one-pager.webp','img/one-pager.svg','overview.svg']:
                    if (path/file).is_file():
                        detail['poster'] = link + file
                        break
            notes.append(detail)
            words.extend([e['source'], e.get('topic',''), *e.get('keywords',[]), *e['tags'],
                          *(tags.get(t,t) for t in e['tags'])])
            links.extend(e.get('links',[]))
        url = main['url']
        if url == SITE+'2026/':
            url = SITE+TICKET
        seen = {url, *(n['link'] for n in notes)}
        more = []
        for label,href in links:
            if href not in seen:
                seen.add(href)
                more.append([label,href])
        for href in seen:
            check_url(href,ids)
        group = dict(id=k, title=main['title'], date=notes[0]['date'], area=main['section'],
                     type=kind(main), url=url, who=main['source'], intro=intros.get(k) or archive.get('intro') or main['summary'],
                     keywords=list(dict.fromkeys(w for w in [*words, *archive.get('keywords',[]),archive.get('tag')] if w)),
                     notes=notes, research=works, extra=more, bucket=archive.get('bucket','本次补录'))
        for key in ['pair','monthLink','why','limit','en']:
            if archive.get(key):
                group[key]=archive[key]
        groups.append(group)
    groups.sort(key=lambda g:(g['date'],g['id']),reverse=True)
    if len(groups) != len({g['id'] for g in groups}) or len(ids) != sum(len(g['notes']) for g in groups):
        raise ValueError('Unexpected duplicate or missing note')
    return groups


def export_csv(filename,rows):
    with (OUT/filename).open('w',encoding='utf-8-sig',newline='') as dst:
        writer = csv.writer(dst,lineterminator='\n')
        writer.writerow(['归档日','主题','来源体裁','笔记标题','来源或作者','原文或作品','读记','研究专题','收录情况',
                         '来源组 ID','笔记 ID','仓库类型','原始主题','目录直达','图解','摘要'])
        for g,n in rows:
            status = '已收录' if not n['added'] else '同源补版' if len(g['notes'])>1 else '补录'
            row = [n['date'],NAMES[g['area']],g['type'],n['title'],g['who'],g['url'],n['link'],
                   '、'.join(g['research']),status,g['id'],n['id'],n['type'],NAMES[n['area']],
                   SITE+'2026/#r-'+n['id'],n.get('poster',''),g['intro']]
            writer.writerow(["'"+x if x.lstrip().startswith(('=','+','-','@')) else x for x in row])


def export_markdown(groups,rows,added):
    current=[g for g in groups if g['date'].startswith('2026')]
    count=Counter(g['type'] for g in current)
    areas=Counter(g['area'] for g in current)
    before=original_index()
    included=sum(len(g['notes']) for g in before if g['date'].startswith('2026'))
    total=sum(n['date'].startswith('2026') for g,n in rows)
    extra=sum(all(n['added'] for n in g['notes']) for g in current)
    changed=sum('previous' in n for g,n in rows)
    allworks=sum(bool(g['research']) for g in current)
    summary=f'2026 年归档 {total} 篇笔记，按主来源合并为 {len(current)} 组。另列 2025 年的 {len(groups)-len(current)} 组。'
    heading=['# Miko Atlas 2026 阅读目录','',summary,'',
             '[日本纪行版](./index.html) · [动漫版](./anime.html) · [全部笔记 CSV](catalog.csv) · [补录清单](missing.csv) · [核对方法](audit.md)','']
    for area,name in [*NAMES.items(),('early','2025 年归档')]:
        records=[g for g in groups if (g['area'] if g['date'][:4]=='2026' else 'early')==area]
        heading.append(f'## {name} · {len(records)} 组\n')
        for g in records:
            links=['[原文或作品]('+g['url']+')']+[f"[读记 {n['date'][5:]}]({n['link']})" for n in g['notes'] if n['link']!=g['url']]
            title = g['title'].replace('[',r'\[').replace(']',r'\]')
            heading.append(f"- {g['date']}　{g['type']}　[{title}](./index.html#r-{g['id']})　"+' · '.join(links))
        heading.append('')
    (OUT/'catalog.md').write_text('\n'.join(heading),encoding='utf8')
    audit=['# 2026 年度读单核对记录','',summary,'',
           f'原年度页的 {len(before)} 组里有 {included} 篇 2026 年笔记。原页将其中一部分放在补档、参考帖延伸、作者选读等栏目。新版按归档年汇总，保留这些条目的原分组。','',
           f'逐条比对组内的笔记 ID，补入 {len(added)} 篇，增加 {extra} 个来源组。另有 {changed} 个旧入口更新为当前读记链接。','',
           '## 按主来源统计','', '、'.join(f'{typ} {num} 组' for typ,num in count.most_common())+'。','',
           f'研究目录中有 {allworks} 组，包括配套精读。这些来源已计入相应体裁。','',
           '、'.join(f'{NAMES[key]} {areas[key]} 组' for key in NAMES)+'。','',
           '## 口径','',
           '- 以公开仓库 content/entries 中的 sharedAt 为准，交叉检查 dist/entries.json、dist/search-index.json 和 research/catalog.json。归档日不代表发表日或实际阅读日。',
           '- 对照 12 月 30 日的[年度页快照](../'+TICKET+'index.html#all)，按 notes 数组核对每个版本。正文参考文献、课程大纲、课堂视频和日周报不另计为独立阅读记录。',
           '- 同一年内按主链接分组。X 按帖文编号、arXiv 按论文编号、YouTube 按视频编号合并。保留查询参数中的读记 ID，保留每一版笔记。多版沿用已有主条目的主题，按最近归档日排序。',
           '- 体裁按主来源判断。以 X 帖或论文为主来源的研究笔记可同时出现在研究筛选中。CSV 保留仓库类型与原始主题。','',
           '## 本次补录','', '[补录 CSV](missing.csv) · [全部笔记 CSV](catalog.csv)','']
    for g,n in added:
        audit.append(f"- {n['date']}　{g['type']}　[{n['title']}]({n['link']})"+('（同源新版）' if len(g['notes'])>1 else ''))
    audit.extend(['','## 一个来源有多个版本',''])
    for g in groups:
        if len(g['notes'])>1:
            audit.append('- '+' · '.join(f"[{n['title']}]({n['link']})" for n in g['notes']))
    (OUT/'audit.md').write_text('\n'.join(audit)+'\n',encoding='utf8')
    for path in ['year/index.html','picks/index.html']:
        dest=OUT/path
        text=dest.read_text(encoding='utf8')
        text=re.sub(r'(看 |看年度 |全部 |合并为 )\d+ 组',lambda m:m[1]+str(len(current))+' 组',text)
        text=re.sub(r'年度目录的 \d+ 条笔记', f'年度目录的 {total} 条笔记', text)
        for what in ['X 帖','博客','论文','播客']:
            label = '组 X 帖' if what=='X 帖' else '组'+what
            text=re.sub(r'\d+ '+label, str(count[what])+' '+label,text)
        text=text.replace('截至 2026 年 12 月 30 日','截至 2026 年 12 月 31 日')
        text=text.replace('href="'+SITE+'2026/', 'href="../')
        text=text.replace('href="../">','href="../#first">')
        dest.write_text(text,encoding='utf8')
    print(summary, dict(count),dict(areas),'added',len(added),'updated',changed)


def build():
    groups=groups_from_entries()
    rows=[(g,n) for g in groups for n in g['notes']]
    rows.sort(key=lambda row:(row[1]['date'],row[1]['id']),reverse=True)
    added=[(g,n) for g,n in rows if n['added']]
    export_csv('catalog.csv',rows)
    export_csv('missing.csv',added)
    export_markdown(groups,rows,added)
    data=json.dumps(dict(areas=NAMES,motion=read('2026/motion.json'),groups=groups),ensure_ascii=False,separators=(',',':'))
    (OUT/'catalog.js').write_text('window.MikoYear = '+data+';\n',encoding='utf8')


if __name__=='__main__':
    build()
