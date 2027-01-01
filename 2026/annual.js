/* Shared index and navigation. Each edition is statically addressable on GitHub Pages. */
(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const japan = document.body.classList.contains('japan');
  const site = 'https://michi-koko-ai.github.io/miko-atlas-public/';
  const ticket = '../content/pages/2026-12-30-miko-reading-list/';
  const legacy = /^(?:first|map|start|q[1-6]|p\d\d|test|end|more|s[1-6]|memory|case-[1-6]|authors|rachel|image-[\w-]+)$/;
  const presets = {x:'X 帖', blogs:'博客', papers:'论文', podcasts:'播客'};
  if (legacy.test(location.hash.slice(1))) {
    location.replace(ticket+location.hash);
    return;
  }
  if (!window.MikoYear) {
    $('#all').innerHTML = '目录暂时没有加载完成。<a href="catalog.csv">下载 CSV 读单</a>';
    return;
  }
  const {groups,areas,motion} = window.MikoYear;
  const annual = groups.filter(g => g.date.startsWith('2026'));
  const articles = ['博客','文章'];
  const allNotes = groups.flatMap(g=>g.notes);
  const byId = new Map(groups.flatMap(g=>g.notes.map(n=>[n.id,g])));
  const safe = s => String(s??'').replace(/[&<>"']/g, ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const local = url => url.startsWith(site) ? '../'+url.slice(site.length) : url;
  const iconPaths = {
    book:'M12 6C9 4 5 4 2 4.5V19q5-1.2 10 1 5-2.2 10-1V4.5Q17 3.4 12 6V20',
    panels:'M3 4h18v16H3zM10 4 7 20M17 4l-3 16',
    train:'M5 16V6q0-3 7-3t7 3v10q0 2-2 2H7q-2 0-2-2ZM5 11h14M12 5v6M8 14.5h.1m7.8 0h.1M9 18l-3 3m9-3 3 3',
    route:'M8 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0H17a3.5 3.5 0 0 1 0 7H7a3.5 3.5 0 0 0 0 7h9m6 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
    search:'M17.5 10.5a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM16 16l5 5',
    bookmark:'M6 3.5h12a.5.5 0 0 1 .5.5v17l-6.5-4-6.5 4V4a.5.5 0 0 1 .5-.5Z',
    arrow:'M3.5 12h17M14 5.5l6.5 6.5-6.5 6.5',
    back:'M20 12H4M10 6l-6 6 6 6', up:'M12 21V3M5 10l7-7 7 7',
    out:'M5 19 19 5M6 5h13v13',
    down:'M6 9l6 6 6-6', close:'M5 5l14 14M19 5 5 19',
    shuffle:'M3 6h2c5 0 8 12 13 12h3m-3-3 3 3-3 3M3 18h2c2 0 3.3-1.5 5-3.5M14 9c1.5-2 2.5-3 4-3h3l-3-3m3 3-3 3',
    focus:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6m12-3a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
    list:'M9 6h12M9 12h12M9 18h12M3 6h1m-1 6h1m-1 6h1',
    link:'M10 13a4.8 4.8 0 0 0 7.2.5l3-3a4.8 4.8 0 0 0-6.7-6.8l-2 2M14 11a4.8 4.8 0 0 0-7.2-.5l-3 3a4.8 4.8 0 0 0 6.7 6.8l2-2',
    download:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
    done:'M4 13l5 5L20 6',
    sort:'M8 20V4L4 8m12-4v16l4-4',
    compass:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM16 8l-2.5 5.5L8 16l2.5-5.5Z'
  };
  const icon = name => `<svg class="icon i-${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${iconPaths[name]}"/></svg>`;
  const anime = [
    ['agents','咒术回战','五条悟','Gojo Satoru 五条 悟','一位老师带着学生分头行动。换成 AI，任务该交给一个助手，还是分给一队？','2026-12-31-cs329z-lecture8-multi-agent'],
    ['eval','鬼灭之刃','灶门炭治郎','Kamado Tanjiro','炭治郎能嗅出破绽。想找出 AI 偶尔才犯的错，同一件事要试几次？','2026-12-30-tau-bench'],
    ['memory','葬送的芙莉莲','芙莉莲','Frieren','芙莉莲会记得百年前的约定。对 AI 来说，怎样分清长期偏好和一次例外？','2026-12-26-memory-exceptions'],
    ['inference','名侦探柯南','江户川柯南','Edogawa Conan','先提一个猜想，再查证据。让小模型起草，大模型核对，答案会变吗？','2026-12-30-leviathan-speculative-decoding'],
    ['ai','火影忍者','漩涡鸣人','Uzumaki Naruto','鸣人靠反复修炼掌握新招。模型每试一次，靠什么知道自己做得更好了？','2026-12-29-chengxilics-rl-one-trajectory'],
    ['hci','间谍过家家','阿尼亚','Anya Forger SPY FAMILY 安妮亚','阿尼亚会读心，助手只能猜。猜到你可能需要帮忙，它该不该马上开口？','2026-12-10-horvitz-mixed-initiative']
  ];
  const stops = [
    ['eval','铫子','犬吠埼灯塔',4,'灯塔要在雾里也看得见。一个模型通过一次测试，换个环境还能过吗？','2026-12-30-tau-bench'],
    ['agents','镰仓','江之电',0,'到站、换车、赶上下一班。把长任务交给几个助手，谁来安排顺序，谁来交接？','2026-12-29-thedelost-harness-loops-graphs'],
    ['inference','箱根','寄木细工',3,'开寄木机关盒，每一步都要等上一块木片移开。生成一句话，哪些等待可以省掉？','2026-12-30-leviathan-speculative-decoding'],
    ['hci','宇治','抹茶与茶礼',5,'客人刚放下茶碗，就要续茶吗？助手开口前也要判断，什么时候打扰才值得。','2026-12-26-when-silence-costs'],
    ['memory','姬路','白鹭城',2,'修复古城要分清不同时代的图纸。两份记忆互相冲突，哪份在今天还有效？','2026-12-30-zep-fact-time'],
    ['ai','博多','豚骨拉面',1,'试过几碗面才知道哪种配方好。让模型从试错中学习，怎样给每一步打分？','2026-12-31-rl-agent-rl-learning-map']
  ];
  const trail = japan ? stops : anime;
  const slot = n=> `--x:${n%3*50}%;--y:${n<3?0:100}%`;
  function cover(area,mark,name,i) {
    const count=annual.filter(g=>g.area===area).length;
    const pic=`<span class="picture" style="${slot(japan?stops[i][3]:i)}" aria-hidden="true"></span>`;
    const caption=`<span class="caption"><small>${mark}</small><b>${name}</b></span>`;
    const topic=`<span class="subject">${areas[area]} <small>${count}</small></span>`;
    const inner=japan?`${pic}<span class="track" data-stop="${i+1}"></span>${caption}${topic}`:`<span class="portrait">${pic}${caption}</span>${topic}`;
    return `<a href="?area=${area}#all" data-topic="${area}" class="topic">${inner}</a>`;
  }
  const storage='miko-atlas-2026-stars';
  function getSaved(){
    try {return new Set(JSON.parse(localStorage.getItem(storage)||'[]').filter(k=>byId.has(k)));} catch {return new Set();}
  }
  let saved=getSaved();
  $('#nav').innerHTML=`<div class="wrap">
    <a class="brand" href="../explore/" aria-label="Miko Atlas 主站"><img src="../dist/img/michi-face.webp" alt="" width="48" height="37">Miko Atlas</a>
    <nav class="menu" aria-label="读单导航">
      <a href="#top" class="current">年度首页</a>
      <a href="#all" data-list>全部读单</a>
      <a href="#guides">精选导读</a>
      <a href="?view=saved#all" data-view="saved" aria-label="我的收藏">${icon('bookmark')}<span>我的收藏</span><sup></sup></a>
    </nav>
    <div class="tools">
      <a href="#all" aria-label="搜索读单" title="搜索读单 (/)" id="find">${icon('search')}</a>
      <nav class="editions" aria-label="切换版本">
        <a href="./" ${japan?'aria-current="page"':''}>${icon('train')}日本篇</a>
        <a href="anime.html" ${!japan?'aria-current="page"':''}>${icon('panels')}动漫篇</a>
      </nav>
    </div></div>`;
  $$('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon));
  $('[data-total]').textContent=annual.length;
  $('[data-notes]').textContent=annual.flatMap(g=>g.notes).length;
  $('#trail').innerHTML=trail.map(([key,mark,name],i)=>cover(key,mark,name,i)).join('');
  const options = rows => rows.map(([v,name])=>`<option value="${safe(v)}">${safe(name)}</option>`).join('');
  const kinds=[['','全部体裁'],['article','文章与博客'],['X 帖','X 帖'],['论文','论文'],['Miko 原创','Miko 原创'],
               ...['博客','文章','课程','播客','视频','项目','演讲','书籍','资料','笔记'].map(x=>[x,x])];
  const flagItems=[['','全部'],['article','文章'],['X 帖','X 帖'],['论文','论文'],['research','研究专题'],['added','本次补录']];
  const collections=[['','全部来源'],['research','研究专题'],['added','本次补录'],['picks','年度精选'],['saved','我的收藏'],
                     ...['补档','参考帖延伸','作者选读','旧文补读','延伸阅读'].map(x=>[x,x])];
  const areaOptions=[['','全部主题'],...Object.entries(areas)];
  $('#all').innerHTML=`<div id="context" hidden></div>
    <div class="heading">
      <h2>${icon('book')}<span id="groupTitle"></span><small id="count" role="status"></small></h2>
      <div class="searchbox">${icon('search')}<input id="query" type="search" autocomplete="off" aria-label="搜索标题、作者或关键词" placeholder="搜索文章、作者或关键词"><kbd>/</kbd></div>
    </div>
    <div class="filters">
      <div class="shortcuts" role="group" aria-label="快速筛选">${flagItems.map(([key,name])=>`<button data-quick="${key}">${name}</button>`).join('')}</div>
      <div class="selects">
        <label><select id="area" aria-label="选择主题">${options(areaOptions)}</select>${icon('down')}</label>
        <label><select id="type" aria-label="选择体裁">${options(kinds)}</select>${icon('down')}</label>
        <label><select id="period" aria-label="选择归档年月"></select>${icon('down')}</label>
        <button id="more" aria-label="更多筛选与排序" aria-expanded="false">${icon('sort')}<span>更多</span></button>
      </div>
    </div>
    <div class="extras" hidden>
      <label>收录范围<select id="view">${options(collections)}</select></label>
      <label>排列顺序<select id="sort"><option value="">最新归档</option><option value="old">最早归档</option><option value="alpha">标题顺序</option></select></label>
      <a href="catalog.csv" download>${icon('download')}全部 CSV</a>
    </div>
    <div class="applied" hidden><span></span><button data-reset>清空筛选 ${icon('close')}</button></div>
    <div class="undo" role="status" hidden><span>已从收藏移除</span><button data-undo>撤销</button></div>
    <div id="matches"></div>
    <div id="empty" hidden><p></p><button data-reset class="primary">查看全部读单</button></div>
    <div class="pagination"><button id="load"></button><a href="#top">回到顶部${icon('up')}</a></div>`;
  const guides=[
    [ticket+'#first','../content/pages/2026-12-30-miko-reading-list/img/cover.webp','假如让 AI 抢最后一张车票','12 篇选读，从半夜要不要叫醒你，到两张票是否占了同一个座位。'],
    ['year/','year/months.webp','六个月，六个问题','从一月的长文档读到十二月的验收测试。每个有记录的月份，挑一篇。'],
    ['picks/','picks/form-1.webp','按体裁选读 30 份','从 10 条帖子、13 篇博客、4 篇论文、2 期播客和 1 个开源项目里挑。']
  ];
  $('#guides').innerHTML=`<div class="heading"><h2>${icon('compass')}精选导读</h2><a class="soft" href="#topics">${icon('up')}${japan?'回到路线':'回到书架'}</a></div>
    <div class="guides">${guides.map(([link,img,title,desc])=>`<a href="${link}"><img loading="lazy" src="${img}" alt=""><div><h3>${title}${icon('arrow')}</h3><p>${desc}</p></div></a>`).join('')}</div>
    <div class="older"><a href="${ticket}#more">六组跨领域对读</a><a href="${ticket}#memory">从旧文补读</a><a href="${ticket}#authors">三位作者选读</a><a href="${ticket}#rachel">Rachel 的十个出处</a><a href="../research/">Miko 的研究</a></div>`;
  $('footer').innerHTML=`<div class="wrap">
    <div><a class="brand" href="../explore/">Miko Atlas</a><p>按公开笔记的归档日期收录，同一来源保留各版读记。<br>原作归各位作者。Miko 整理，AI 辅助研究与绘图。${japan?'':'角色插画为非官方创作。'}</p></div>
    <div class="downloads"><a href="catalog.csv" download>${icon('download')}全部读记</a><a href="missing.csv" download>补录清单</a><a href="audit.md" download>核对记录</a><a href="catalog.md" download>文字目录</a><a href="#top">回到顶部${icon('up')}</a></div></div>`;

  const fold = s=>String(s).normalize('NFKC').toLowerCase().replace(/[-_/·,，.。！？?]/g,' ');
  const searchIndex = new Map(groups.map(g=>[g.id,fold([
    g.title,g.date,g.type,g.who,g.intro,g.en,g.why,g.limit,g.url,g.bucket,areas[g.area],
    ...g.research,...g.keywords,...g.notes.flatMap(n=>[n.title,n.date,n.id]),
    ...anime.find(t=>t[0]===g.area).slice(1,4),...stops.find(t=>t[0]===g.area).slice(1,3)
  ].join(' '))]));
  const countNotes = gs=>gs.reduce((sum,g)=>sum+g.notes.filter(n=>state.view!=='added'||n.added).length,0);
  const isPick = g=>g.pair || g.monthLink;
  const months = [...new Set(allNotes.map(n=>n.date.slice(0,7)))].sort();
  const periods = [['2026','2026 全年'], ...months.filter(m=>m.startsWith('2026')).map(m=>[m,+m.slice(5)+' 月']),
                   ['2025','2025 往年'],['both','所有年份']];
  $('#period').innerHTML=options(periods);
  const pageSize=18;
  const defaults={area:'',type:'',period:'2026',view:'',sort:'',q:''};
  const controls={area:$('#area'),type:$('#type'),period:$('#period'),view:$('#view'),sort:$('#sort'),q:$('#query')};
  let state, matches=[], limit=pageSize;
  function readState(){
    const p=new URLSearchParams(location.search), next={...defaults};
    for(const [k,ctrl] of Object.entries(controls)){
      const val=p.get(k);
      if(val && (k==='q'||[...ctrl.options].some(o=>o.value===val))) next[k]=val;
    }
    if(Object.hasOwn(presets,location.hash.slice(1))) next.type=presets[location.hash.slice(1)];
    return next;
  }
  function currentURL(hash){
    const p=new URLSearchParams();
    for(const [key,value] of Object.entries(state)) if(value!==defaults[key]) p.set(key,value);
    return (p.size?'?'+p:'')+hash;
  }
  function setLinks(){
    const suffix=currentURL(location.hash || '#top');
    for(const a of $$('.editions a')) a.href=a.pathname+suffix;
  }
  function updateAddress(hash,replace=false) {
    const next=location.pathname+currentURL(hash);
    if(next!==location.pathname+location.search+location.hash){
      history[replace?'replaceState':'pushState'](null,'', next);
    }
    setLinks();
  }
  const views={
    research:g=>g.research.length>0,
    added:g=>g.notes.some(n=>n.added),
    picks:isPick, saved:g=>saved.has(g.id)
  };
  function selected(g,words) {
    const {area,type,view,period}=state;
    return (!area||g.area===area) &&
      (!type || (type==='article'?articles.includes(g.type):g.type===type)) &&
      (period==='both'||g.notes.some(n=>n.date.startsWith(period))) &&
      (!view || (Object.hasOwn(views,view)?views[view](g):g.bucket===view)) &&
      words.every(w=>typeof w==='string' ? searchIndex.get(g.id).includes(w) : w.test(searchIndex.get(g.id)));
  }
  function detail(g) {
    const note=g.notes[0];
    const poster=g.notes.find(n=>n.poster)?.poster;
    const intro=`<p>${safe(g.intro)}</p>${g.why?`<p>${safe(g.why)}</p>`:''}${g.limit?`<p>${safe(g.limit)}</p>`:''}`;
    const read=g.notes.map(n=>`<a class="read" href="${safe(local(n.link))}">${icon('book')}${g.notes.length===1?'读笔记':safe(n.date.slice(5)+'　'+n.title)}${icon('arrow')}</a>`).join('');
    let other=[];
    if(!g.notes.some(n=>n.link===g.url) && g.url!==site+'2026/') other.push([g.url.includes('miko-atlas-public/content/pages/')?'打开作品':'读原文',g.url]);
    if(g.pair) other.push(['年度图解',ticket+'#'+g.pair]);
    if(g.monthLink)other.push(['按月导读',g.monthLink]);
    other.push(...g.extra);
    const links=other.map(([name,url])=>`<a href="${safe(local(url))}">${safe(name)}${icon('out')}</a>`).join('');
    return `<div class="detail">
      ${poster?`<a class="poster" href="${safe(local(poster))}"><img src="${safe(local(poster))}" loading="lazy" alt="${safe(g.title)}"><span>查看长图 ${icon('out')}</span></a>`:''}
      <div class="prose">
        <div class="author">${safe(g.who)}${g.research.length?'　/　'+safe(g.research.join('、')):''}</div>
        ${g.en?`<p lang="en">${safe(g.en)}</p>`:''}${intro}
        <div class="links">${read}${links}<button data-copy="${g.id}">${icon('link')}复制链接</button></div>
      </div></div>`;
  }
  function row(g) {
    const day=g.date.split('-');
    const stored=saved.has(g.id);
    const title=state.view==='added'?g.notes.find(n=>n.added).title:g.title;
    const format=`<span class="format">${g.type}</span>`;
    const date=`<time datetime="${g.date}">${state.period==='both'?day[0]+'.':''}${day[1]}.${day[2]}</time>`;
    const labels=`<span class="meta">${format}<span>${areas[g.area]}</span>${g.notes.length>1?`<span>${g.notes.length} 版</span>`:''}${!japan?date:''}</span>`;
    return `<article class="row" id="r-${g.id}" style="--pair:${2*Math.floor(matches.indexOf(g)/2)}">
      <div class="line">
        <button class="open" data-open="${g.id}" aria-expanded="false" aria-controls="d-${g.id}">
          ${japan?date:''}<span class="summary">${labels}<span class="name">${safe(title)}</span></span>${icon('down')}
        </button>
        <button class="save" data-save="${g.id}" aria-pressed="${stored}" aria-label="收藏《${safe(g.title)}》" title="${stored?'取消收藏':'收藏到本机'}">${icon('bookmark')}${icon('bookmark').replace('class="icon','class="fill icon')}</button>
      </div>
      <div class="drawer" hidden id="d-${g.id}"></div>
    </article>`;
  }
  function openRecord(id,open) {
    const item=document.getElementById('r-'+id), detailbox=document.getElementById('d-'+id);
    item.querySelector('.open').setAttribute('aria-expanded',open);
    if(open && !detailbox.childElementCount) detailbox.innerHTML=detail(byId.get(id));
    detailbox.hidden=!open;
    item.classList.toggle('expanded',open);
  }
  function recommendation(area){
    const i=trail.findIndex(t=>t[0]===area), [,label,name,,question,key]=trail[i];
    const next=trail[(i+1)%trail.length];
    return `<span class="picture" style="${slot(japan?stops[i][3]:i)}"></span>
      <div><h3>${label}　${name}</h3><p>${question}</p>
      <a href="#r-${key}" data-jump="${key}">先读这篇 ${icon('arrow')}</a></div>
      <a href="?area=${next[0]}#all" data-topic="${next[0]}" class="next">${japan?'下一站　'+next[1]:'下一位　'+next[2]} ${icon('arrow')}</a>`;
  }
  function setCounts(){
    $('.menu sup').textContent=saved.size||'';
    $('.menu [data-view]').classList.toggle('on',state.view==='saved');
    const list=$('#load');
    list.hidden=limit>=matches.length;
    list.innerHTML=`再看 ${Math.max(0,Math.min(pageSize,matches.length-limit))} 组 ${icon('down')}`;
  }
  function paint(reset=true) {
    if(reset) limit=pageSize;
    $('.undo').hidden=true;
    for (const [key,ctrl] of Object.entries(controls)) if(ctrl.value!==state[key]) ctrl.value=state[key];
    const words=fold(state.q).trim().split(/\s+/).filter(Boolean)
      .map(w=>/^\d+$/.test(w)?new RegExp('(^|[^0-9])'+w+'([^0-9]|$)'):w);
    matches=groups.filter(g=>selected(g,words));
    if(state.sort==='old') matches.reverse();
    if(state.sort==='alpha') matches.sort((a,b)=>a.title.localeCompare(b.title,'zh'));
    const featured=state.area && state.period==='2026' && !state.view && !state.q && !state.type;
    $('#context').hidden=!featured;
    $('#context').innerHTML=featured?recommendation(state.area):'';
    $$('.topic').forEach(a=>a.setAttribute('aria-current',a.dataset.topic===state.area));
    const quick=['research','added'].includes(state.view)?state.view:state.type;
    $$('.shortcuts button').forEach(b=>b.setAttribute('aria-pressed',quick===b.dataset.quick));
    $('#groupTitle').textContent=state.view==='saved'?'我的收藏':areas[state.area]||'全部读单';
    $('#count').textContent=`${matches.length} 组`+(countNotes(matches)!==matches.length?` / ${countNotes(matches)} 篇`:'');
    const active=Object.keys(controls).filter(k=>state[k]!==defaults[k] && k!=='q');
    $('.applied').hidden=!active.length && !state.q;
    const filters=active.filter(k=>k!=='area' && (k!=='view'||state.view!=='saved')).map(k=>controls[k].selectedOptions[0].text);
    if(state.view==='saved') filters.push('保存在此浏览器');
    if(state.q) filters.push(`“${state.q}”`);
    const back=`<a href="#topics">${icon('up')}${japan?'返回路线':'返回书架'}</a>`;
    $('.applied span').innerHTML=[state.area?back:'',...filters.map(safe)].filter(Boolean).join('　/　');
    $('#matches').innerHTML=matches.slice(0,limit).map(row).join('');
    $('#empty').hidden=matches.length!==0;
    $('#empty p').textContent=state.view==='saved'&&!saved.size?'还没有收藏。点标题右侧的书签，把想再读的文章留在这里。':'没有符合这些条件的读记。';
    setCounts();
    syncMenu();
  }
  function scrollToEl(el,focus=false) {
    if(!el) return;
    if(focus) el.focus({preventScroll:true});
    el.scrollIntoView({block:'start'});
  }
  function change(values,scroll=true,replace=false){
    state={...state,...values};
    updateAddress('#all',replace);paint();
    if(scroll) scrollToEl($('#all'),true);
  }
  function jump(id,write=true){
    const g=byId.get(id);
    if(!g)return;
    if(!matches.includes(g)){
      state={...defaults,period:g.date.slice(0,4)};
      paint();
    }
    const pos=matches.indexOf(g);
    if(pos>=limit){limit=pos+1;paint(false);}
    if(write) updateAddress('#r-'+id);
    openRecord(g.id,true);
    const dest=document.getElementById('r-'+g.id);
    dest.querySelector('.open').focus({preventScroll:true});
    scrollToEl(dest.querySelector(".line"));
  }
  function route() {
    state=readState();
    const hash=location.hash.slice(1);
    if(legacy.test(hash)){location.replace(ticket+location.hash);return;}
    paint(); setLinks();
    if(hash.startsWith('r-')) jump(hash.slice(2),false);
    else if(Object.hasOwn(presets,hash)) scrollToEl($('#all'));
    else if(hash) scrollToEl(document.getElementById(hash));
  }
  async function copy(btn){
    const url=new URL('#r-'+btn.dataset.copy,location.href);
    url.search='';
    try {
      await navigator.clipboard.writeText(url.href);
      btn.innerHTML=icon('done')+'已复制';
      btn.onblur=()=>btn.innerHTML=icon('link')+'复制链接';
    } catch {
      const field=document.createElement('input');
      field.value=url.href;field.readOnly=true;field.setAttribute('aria-label','选中后复制读记链接');
      btn.replaceWith(field);field.select();
    }
  }
  function toggle(btn){
    const key=btn.dataset.save, pressed=!saved.has(key);
    if(pressed)saved.add(key);else saved.delete(key);
    try {localStorage.setItem(storage,JSON.stringify([...saved]));} catch {
      $('.applied').hidden=false;
      $('.applied span').textContent='此浏览器无法写入收藏，当前页面仍可查看。';
    }
    const fill=btn.querySelector('.fill');
    const from=Number(getComputedStyle(fill).opacity);
    fill.getAnimations().forEach(a=>a.cancel());
    btn.setAttribute('aria-pressed',pressed);
    // Only the ink inside the bookmark changes. Its slot never moves.
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
      const {lead,fill:duration}=motion.bookmark;
      const effect=fill.animate([{opacity:from},{opacity:Number(pressed)}],{delay:lead,duration,fill:'backwards'});
      const clock=new URLSearchParams(location.search).get('t');
      if(clock!==null && Number.isFinite(+clock)){
        effect.pause();
        effect.currentTime=Math.max(0,+clock);
      }
    }
    btn.title=pressed?'取消收藏':'收藏到本机';
    if(state.view==='saved') {
      const y=btn.getBoundingClientRect().top;
      updateAddress('#all',true);
      paint(false);
      const bar=$('.undo'), undo=bar.querySelector('button');
      undo.dataset.undo=key;
      bar.hidden=false;
      undo.focus({preventScroll:true});
      if(y>innerHeight/2 || bar.getBoundingClientRect().top<80) scrollToEl(bar);
    } else setCounts();
  }
  function find(){
    updateAddress('#all');scrollToEl($('#all'));
    $('#query').focus({preventScroll:true});
  }
  document.addEventListener('click',ev=>{
    const el=ev.target.closest('a,button');
    if(!el||ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey)return;
    const d=el.dataset;
    if(el.id==='find'){ev.preventDefault();find();}
    else if('topic' in d){ev.preventDefault();change({...defaults,area:d.topic});}
    else if('view' in d){ev.preventDefault();change({...defaults,view:d.view,period:'both'});}
    else if('reset' in d||'list' in d){ev.preventDefault();change(defaults);}
    else if('jump' in d){ev.preventDefault();jump(d.jump);}
    else if('random' in d){
      const pool=matches.length?matches:annual;
      const pick=crypto.getRandomValues(new Uint32Array(1))[0] % pool.length;
      jump(pool[pick].id);
    }
    else if('quick' in d){
      const flag=['research','added'].includes(d.quick);
      change({type:flag?'':d.quick,view:flag?d.quick:''},false);
    }
    else if('open' in d){
      const opening=el.getAttribute('aria-expanded')==='false';
      openRecord(d.open,opening);
      updateAddress(opening?'#r-'+d.open:'#all',true);
    }
    else if('save' in d)toggle(el);
    else if('undo' in d){
      saved.add(d.undo);
      try{localStorage.setItem(storage,JSON.stringify([...saved]));}catch{}
      paint(false);
      document.getElementById('r-'+d.undo)?.querySelector('.save').focus();
    }
    else if('copy' in d)copy(el);
    else if(el.id==='more'){
      const extras=$('.extras');
      extras.hidden=!extras.hidden;
      el.setAttribute('aria-expanded',!extras.hidden);
    }
    else if(el.id==='load'){
      $('#matches').insertAdjacentHTML('beforeend',matches.slice(limit,limit+pageSize).map(row).join(''));
      const first=$$('#matches .open')[limit];
      limit+=pageSize;setCounts();
      first?.focus({preventScroll:true});
    }
  });
  for(const [k,c] of Object.entries(controls)){
    c.addEventListener(k==='q'?'input':'change',()=>change({[k]:c.value},false,k==='q'));
  }
  document.addEventListener('keydown',e=>{
    if(e.key==='/' && !e.ctrlKey && !e.metaKey && !/input|select|textarea/i.test(e.target.tagName)){
      e.preventDefault();find();
    }
  });
  function syncMenu(){
    const atEnd=scrollY+innerHeight>=document.documentElement.scrollHeight-3;
    const guides=$('#guides').getBoundingClientRect().top<=110 || atEnd;
    const list=$('#all').getBoundingClientRect().top<=110;
    const target=guides?'#guides':!list?'#top':state.view==='saved'?'saved':'#all';
    for(const a of $$('.menu a')){
      const active=(a.dataset.view||a.getAttribute('href'))===target;
      if(active!==a.classList.contains('current')) a.classList.toggle('current',active);
      if(active && !a.hasAttribute('aria-current')) a.setAttribute('aria-current','location');
      else if(!active && a.hasAttribute('aria-current')) a.removeAttribute('aria-current');
    }
  }
  addEventListener('scroll',syncMenu,{passive:true});
  addEventListener('popstate',route);
  addEventListener('pageshow',e=>{if(e.persisted){saved=getSaved();route();}});
  addEventListener('storage',e=>{if(e.key===storage){saved=getSaved();route();}});
  route();
})();
