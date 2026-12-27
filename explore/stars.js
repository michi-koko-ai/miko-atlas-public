document.addEventListener('atlas:ready', () => {
  'use strict';
  const {entries, tags, related, href, kind, shared, why, escape:html} = window.Atlas;
  const get = id => document.getElementById(id);
  const chart = get('chart'), query = get('query'), format = get('format'), focus = get('focus'), tip = get('tip');
  const sky = {
    ai:        ['模型基础','#ffda8c', .16,.20, .21,.14],
    agents:    ['智能体','#90e5ff', .42,.45, .29,.47],
    memory:    ['记忆与上下文','#e4bbff', .64,.16, .72,.16],
    eval:      ['评测与安全','#ffa7b4', .82,.52, .76,.51],
    hci:       ['人机交互','#89ffdb', .74,.81, .74,.74],
    inference: ['AI 推理','#b9baff', .14,.64, .22,.84]
  };
  const label = e => sky[e.section][0];
  const color = e => sky[e.section][1];
  const labels = Object.fromEntries(tags.map(t => [t.id, t.zh]));
  const rows = [...entries].sort((a,b) => (b.sharedAt || b.id).localeCompare(a.sharedAt || a.id));
  const details = rows.map(e => [e.title, e.source, e.summary, (e.tags || []).map(t => t + ' ' + labels[t]).join(' '), (e.keywords || []).join(' '), e.topic, label(e), kind(e)].join(' ').toLowerCase());
  const index = new Map(rows.map((e,i) => [e.id,i]));
  const types = new Set(rows.map(e => kind(e)));
  for (const name of types) format.add(new Option(name + ' · ' + rows.filter(e => kind(e) === name).length, name));
  const params = new URLSearchParams(location.search);
  query.value = params.get('q') || '';
  if (types.has(params.get('type'))) format.value = params.get('type');
  let group = Object.hasOwn(sky,params.get('group')) ? params.get('group') : '';
  let current = rows[index.get(params.get('star') || '2026-12-26-miko-lex-506')];
  let filtered = [], matches = new Set(), neighbors = [], positions = [], links = [];
  const safeSource = e => /^https?:\/\//i.test(e.url || '') ? '<a href="'+html(e.url)+'">看原始来源 ↗</a>' : '';
  const meta = e => [label(e),kind(e),e.sharedAt || e.id.slice(0,10)].filter(Boolean).join('　·　');
  const updateURL = () => {
    const url = new URL(location.href);
    for (const [key,val] of Object.entries({star:current?.id,group,q:query.value.trim(),type:format.value})) {
      if (val) url.searchParams.set(key,val); else url.searchParams.delete(key);
    }
    history.replaceState(null,'',url);
  };
  function updateFocus() {
    if (!current) {
      neighbors=[];
      focus.innerHTML = '<h2>没有匹配的星星</h2><p class="summary">换个关键词，或回到完整星图。</p><div class="actions"><button class="primary" data-clear>查看全部精读</button></div>';
    } else {
      const e = current;
      neighbors = related(e,3);
      focus.style.setProperty('--t',color(e));
      focus.innerHTML = '<div class="marker">STAR '+String(index.get(e.id)+1).padStart(3,'0')+'</div>'+
        '<div class="meta">'+html(meta(e))+'</div><h2><a href="'+html(href(e))+'">'+html(e.title)+'</a></h2>'+
        '<p class="source">'+html(e.source)+'</p><p class="summary">'+html(e.summary)+'</p>'+
        '<div class="actions"><a class="primary" href="'+html(href(e))+'">进入精读 <span>→</span></a>'+safeSource(e)+'</div>'+
        (neighbors.length ? '<h3>沿着连线读下去</h3>' : '')+
        neighbors.map(b => '<button class="near" style="--t:'+color(b)+'" data-i="'+index.get(b.id)+'"><small>✧ '+html(why(e,b))+'</small><strong>'+html(b.title)+'</strong></button>').join('');
    }
    draw(); updateURL();
  }
  function filter() {
    const words = query.value.trim().toLowerCase().split(/\s+/);
    const visible = rows.filter((e,i) => (!format.value || kind(e) === format.value) && words.every(w => details[i].includes(w)));
    for (const id in sky) {
      const b=get('label-'+id);
      const n=visible.filter(e => e.section === id).length;
      b.querySelector('span').textContent = n;
      b.setAttribute('aria-pressed',group === id);
      b.classList.toggle('off',!n || !!group && group !== id);
      b.disabled = !n && group !== id;
    }
    filtered = visible.filter(e => !group || e.section === group);
    matches = new Set(filtered);
    if (!matches.has(current)) current = filtered[0];
    const n = filtered.length;
    const all = n === rows.length;
    get('count').textContent = all ? rows.length+' 篇精读，六个星群。每颗星都是一次阅读。' :
      (group ? sky[group][0]+' · ' : '')+'找到 '+n+' 篇精读，共 '+rows.length+' 篇';
    get('jump').textContent = all ? '全部精读 ↓' : n+' 篇目录 ↓';
    get('heading').textContent = '精读目录 · '+n;
    get('random').disabled = n < 2;
    get('random').hidden = n < 2;
    get('resetTop').hidden = all;
    get('reset').hidden = !query.value && !group && !format.value;
    get('shelf').innerHTML = filtered.map(e => '<article class="item" style="--t:'+color(e)+'"><span class="meta">'+html(meta(e))+'</span><a href="'+html(href(e))+'">'+html(e.title)+'</a><span class="source">'+html(e.source)+'</span><button data-i="'+index.get(e.id)+'">✧ 在星图中定位</button></article>').join('') || '<p>没有匹配的内容，试试清空筛选。</p>';
    updateFocus();
  }
  function show(e, scroll = false) {
    current = e;
    tip.hidden = true;
    if (!matches.has(e)) clearFilters(); else updateFocus();
    if (scroll) {
      if (matchMedia('(max-width: 900px)').matches) focus.scrollIntoView({block:'nearest'});
      else get('map').scrollIntoView({block:'center'});
    }
  }
  function clearFilters() {
    group='';query.value='';format.value='';filter();
  }

  // Pack stars into weighted regions. Fixed positions keep the map stable during filtering.
  function layout(){
    const w=chart.clientWidth, h=chart.clientHeight;
    const desktop=matchMedia('(min-width:901px)').matches;
    const m=desktop ? 2 : 4;
    if (!w || !h) return;
    const groups = Object.entries(sky).map(([id,s])=>{
      const x=s[m]*w, y=s[m+1]*h, button=get('label-'+id);
      button.style.left=x+'px';button.style.top=y+'px';
      const items=rows.filter(e => e.section === id);
      return {x,y,items,rx:button.offsetWidth/2+9,ry:button.offsetHeight/2+9,weight:Math.pow(items.length,.34),pool:[]};
    });
    let seed=274;
    const rand=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
    for (let i=0;i<7500;i++){
      const x=11+rand()*(w-22),y=13+rand()*(h-26);
      if (desktop && x/w < Math.min(.67,Math.max(.48,.49*h/w+.19)) && y/h > .63 + .13*x/w) continue;
      if (!desktop && x/w>.40 && y/h>.83) continue;
      if (groups.some(g=>Math.abs(g.x-x)<g.rx && Math.abs(g.y-y)<g.ry)) continue;
      let winner, score=Infinity;
      for (const g of groups) {
        const d=Math.hypot((x-g.x)/w,(y-g.y)/h)/g.weight;
        if (d<score){score=d;winner=g}
      }
      // Fall off toward each cluster's edge, so the sky has open space around each group.
      const density=1/(1+Math.pow(score*12,3));
      const priority=(.48+.52*rand())*density;
      winner.pool.push({x:Math.round(x),y:Math.round(y),d:1e6,priority});
    }
    positions=[];links=[];
    const dist=(a,b)=>(a.x-b.x)**2+(a.y-b.y)**2;
    const stars=[];
    for (const g of groups) {
      const local=[];
      for (const e of g.items){
        if (!g.pool.length) break;
        const outer=local.length<2 ? g.pool.filter(v=>Math.abs(v.x-g.x)>g.rx+17 || Math.abs(v.y-g.y)>g.ry+17) : g.pool;
        const p=(outer.length ? outer : g.pool).reduce((a,b)=>a.d*a.priority>b.d*b.priority?a:b);
        const i=index.get(e.id);
        p.e=e;p.i=i;
        positions[i]=p;
        stars.push(p);
        for (const c of g.pool) c.d=Math.min(c.d,dist(p,c));
        local.push(p);
      }
      // Draw true shared-tag edges, prioritising short edges to reduce clutter.
      const seen = new Set();
      for (const a of local) {
        const closest = local.filter(b=>a!==b && shared(a.e,b.e).length).sort((b,c)=>dist(a,b)-dist(a,c));
        for (const b of closest.slice(0,2)){
          if (dist(a,b)>w*h*.038 || seen.has(b.i+'/'+a.i)) continue;
          seen.add(a.i+'/'+b.i);links.push([a,b]);
        }
      }
    }
    // Separate points across region boundaries.
    for (let pass=0;pass<4;pass++) for (const a of stars) for (const b of stars) {
      if (a.i<=b.i) continue;
      const d=Math.sqrt(dist(a,b)), gap=Math.min(13,Math.sqrt(w*h/rows.length)/2);
      if (d>=gap) continue;
      const dx=(a.x-b.x)/(d||1)*(gap-d)/2,dy=(a.y-b.y)/(d||1)*(gap-d)/2;
      a.x+=dx;a.y+=dy;b.x-=dx;b.y-=dy;
    }
    draw();
  }
  function draw(){
    if (!positions.length) return;
    const active = positions[index.get(current?.id)];
    const near = new Set(neighbors.map(e=>index.get(e.id)));
    const glow = Object.entries(sky).map(([id,s])=>'<radialGradient id="glow-'+id+'"><stop stop-color="'+s[1]+'" stop-opacity=".96"/><stop offset=".25" stop-color="'+s[1]+'" stop-opacity=".55"/><stop offset="1" stop-color="'+s[1]+'" stop-opacity="0"/></radialGradient>').join('');
    let body='<defs>'+glow+'</defs>';
    const width=chart.clientWidth, height=chart.clientHeight;
    for (let i=0;i<3;i++){
      const tilt=8+i*11;
      body+='<ellipse cx="'+width/2+'" cy="'+height/2+'" rx="'+width*(.49-i*.055)+'" ry="'+height*(.22+.085*i)+'" transform="rotate('+(-tilt)+' '+width/2+' '+height/2+')" stroke="#b9d3ff" stroke-width=".8" stroke-opacity=".19" stroke-dasharray="'+(i===1?'1 5':'4 3')+'"/>';
    }
    for (const [a,b] of links) {
      if (matches.has(a.e) && matches.has(b.e)) body+='<path d="M'+a.x+' '+a.y+'L'+b.x+' '+b.y+'" stroke="'+color(a.e)+'" stroke-opacity=".37" stroke-width=".9"/>';
    }
    if (active) for (const i of near) {
      const b=positions[i]; if (!b) continue;
      const dx=b.x-active.x,dy=b.y-active.y;
      const path='M'+active.x+' '+active.y+'Q'+(active.x+.5*dx+.12*dy)+' '+(active.y+.5*dy-.12*dx)+' '+b.x+' '+b.y;
      body+='<path d="'+path+'" stroke="#08203c" stroke-width="3" opacity=".34"/><path d="'+path+'" class="trace" stroke-width="1.7" stroke="#ffe5ae"/>';
    }
    const small=chart.clientWidth<530;
    for (const p of positions){
      if (!p) continue;
      const {x,y,i,e}=p, selected=p===active, linked=near.has(i);
      const visible=matches.has(e) || linked, big=selected || linked;
      const size=(big?5.6:i%6===0?3.7:2.0+i%4*.36)*(small ? .73 : 1);
      const s=size*2.6;
      body+='<g transform="translate('+x+' '+y+')" stroke="none" fill="white" opacity="'+(visible?1:.16)+'">';
      if (visible){
        body+='<circle fill="url(#glow-'+e.section+')" r="'+size*4.4+'"/>';
        if (big || i%6===0) body+='<path d="M0 -'+s+'Q1 -1 '+s+' 0Q1 1 0 '+s+'Q-1 1 -'+s+' 0Q-1 -1 0 -'+s+'Z"/>';
        if (big) body+='<circle class="halo" fill="none" stroke="#ffdf94" stroke-width="1.2" r="'+(selected?s+4:s)+'"/>';
        if (selected) body+='<circle fill="none" stroke="#ffe4ab" stroke-dasharray="1 4" stroke-width="2" r="'+(s+9)+'"/>';
      }
      body+='<circle r="'+size+'" fill="'+(big?'#fff':color(e))+'"/><circle r="'+size*.66+'"/></g>';
    }
    chart.innerHTML=body;
  }
  function nearest(ev){
    const box=chart.getBoundingClientRect();
    let best=null,d=ev.pointerType==='touch'?25:18;
    for (const p of positions){
      if (!p || (!matches.has(p.e) && !neighbors.some(n=>n.id===p.e.id))) continue;
      const len=Math.hypot(ev.clientX-box.left-p.x,ev.clientY-box.top-p.y);
      if (len<d){d=len;best=p}
    }
    return best;
  }
  chart.addEventListener('pointermove', ev=>{
    if (ev.pointerType==='touch') return;
    const p=nearest(ev);
    chart.style.cursor=p?'pointer':'crosshair';
    if (!p) {tip.hidden=true;return}
    tip.textContent=p.e.title;tip.hidden=false;
    tip.style.left=Math.min(chart.clientWidth-tip.offsetWidth,Math.max(0,p.x-tip.offsetWidth/2))+'px';
    tip.style.top=(p.y>tip.offsetHeight+20?p.y-tip.offsetHeight-14:p.y+14)+'px';
  });
  chart.addEventListener('pointerleave',()=>tip.hidden=true);
  chart.addEventListener('click',ev=>{const p=nearest(ev);if(p)show(p.e,true)});
  for (const [id,s] of Object.entries(sky)){
    const b=document.createElement('button');
    b.id='label-'+id;b.className='cluster';b.style.setProperty('--t',s[1]);
    b.innerHTML=s[0]+'<span></span>';
    b.onclick=()=>{group=group===id?'':id;filter();layout()};
    get('labels').append(b);
  }
  get('random').onclick=()=>{
    const pool=filtered.filter(e=>e!==current);
    if (pool.length) show(pool[Math.floor(Math.random()*pool.length)],true);
  };
  document.addEventListener('click',ev=>{
    const b=ev.target.closest('[data-i]');
    if (b) show(rows[Number(b.dataset.i)],true);
    if (ev.target.closest('[data-clear]')) clearFilters();
  });
  query.addEventListener('input',filter);
  format.onchange=filter;
  get('reset').onclick=clearFilters;
  get('resetTop').onclick=clearFilters;
  filter();layout();
  new ResizeObserver(layout).observe(get('map'));
});
