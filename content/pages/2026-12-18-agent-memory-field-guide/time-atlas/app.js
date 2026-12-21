(function(){
 'use strict';
 const E=globalThis.TimelineEngine, data=JSON.parse(document.getElementById('timeline-data').textContent), rows=data.events;
 const $=id=>document.getElementById(id), frame=$('frame'), cam=$('camera'), map=$('map'), select=$('filter');
 document.documentElement.classList.add('interactive');
 let theme='space', selected=0, filter='all', zoom=1, dx=0,dy=0, tilt=0,timer=0, playing=false, flight=null, raf=0, follow=true, suppressUntil=0, pointers=new Map();
 const themeButtons=[...document.querySelectorAll('[data-theme]')].filter(x=>x.matches('button'));
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 function allowed(e){return filter==='all'||e.kind===filter||e.tags.includes(filter)}
 function paint(){
  cam.style.transform=`translate(${dx}px,${dy}px) scale(${zoom})`;
  map.style.transform=theme==='archive'&&tilt?`perspective(900px) rotateX(${Math.abs(tilt)*.55}deg) rotateY(${tilt}deg)`:'none';
  $('camera-note').textContent='点节点开解说。可拖动、双指捏合，或用按钮控制。当前 '+Math.round(zoom*100)+'%'+(theme==='archive'?' · 立体倾角 '+tilt+'°':' · 旋转仅在档案馆启用');
 }
 function draw(focusId){
  const a=rows[selected];
  map.innerHTML=E.map(theme,rows,{selected:a.id,filter});
  if(focusId)map.querySelector('[data-node="'+focusId+'"]')?.focus({preventScroll:true});
  $('d-date').textContent=a.date+' · '+a.credit;
  $('d-title').textContent=a.title;
  $('d-body').textContent=a.detail;
  $('d-tags').textContent='连接概念：'+a.tags.map(t=>data.glossary.find(z=>z[0]===t)[2]).join('、');
  $('d-source').href=a.url;
  $('filter-result').textContent=(selected+1)+'/'+rows.length+' · '+rows.filter(allowed).length+' 个高亮节点 · '+E.themes[theme].name;
  paint();
 }
 function setTheme(k){
  if(!E.themes[k])return;
  theme=k;tilt=0;document.body.dataset.theme=k;
  $('theme-en').textContent=E.themes[k].en;
  $('theme-sub').textContent=E.themes[k].sub;
  $('rotate').disabled=k!=='archive';
  themeButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.theme===k)));
  draw();
 }
 function capPan(){let limX=frame.clientWidth*(zoom+.3),limY=frame.clientHeight*(zoom+.3);dx=E.c(dx,-limX,limX);dy=E.c(dy,-limY,limY)}
 function scale(mult,x=frame.clientWidth/2,y=frame.clientHeight/2){const v=E.c(zoom*mult,1,4);const r=v/zoom;dx=x-(x-dx)*r;dy=y-(y-dy)*r;zoom=v;capPan();paint()}
 const navName={space:'星舰导航',scroll:'墨线引路',archive:'档案升降台'};
 const hull={
  space:'<path d="M-22 0 -40 -9 -34 0 -40 9 Z" fill="#9cfaf5"/><path d="M27 0 2 -10 -21 -16 -13 0 -21 16 2 10Z" fill="#f7fbff" stroke="#327287" stroke-width="2"/><path d="M-5 4 12 0 -5 -4Z" fill="#348bad"/>',
  scroll:'<path d="M-13 0 Q-7 -9 0 0 Q-7 9 -13 0 M0 0 Q-9 -7 0 -13 Q9 -7 0 0 M0 0 Q9 -7 13 0 Q9 7 0 0 M0 0 Q9 7 0 13 Q-9 7 0 0" fill="#fce0e7" stroke="#884865" stroke-width="2"/><circle r="3" fill="#884865"/>',
  archive:'<path d="m0 15 31 -11v9L0 25-31 13V4Z" fill="#a274d4"/><path d="M0 -8 31 4 0 15 -31 4Z" fill="#fff0fe" stroke="#a274d4" stroke-width="2"/><rect x="-9" y="-22" width="18" height="23" rx="3" fill="#fff3fb" stroke="#a274d4" stroke-width="2"/><path d="M-5 -15H5 M-5 -9H3" stroke="#47326d" stroke-width="2"/>'
 };
 const world=E.layout, ease=t=>t*t*(3-2*t), lerp=(a,b,t)=>a+(b-a)*t;
 function cancelFlight(){
  cancelAnimationFrame(raf);raf=0;flight?.layer.remove();flight=null;$('journey').hidden=true;
 }
 function reflectPlayback(){
  $('play').setAttribute('aria-pressed',String(playing));
  $('play').textContent=playing?'暂停旅程':flight?.pausedAt?'继续旅程':'播放旅程';
 }
 function stop(){
  clearTimeout(timer);timer=0;playing=false;cancelFlight();reflectPlayback();
 }
 function neighbor(delta){
  for(let i=selected+delta;i>=0&&i<rows.length;i+=delta)if(allowed(rows[i]))return i;
  return -1;
 }
 function go(i,{keepFocus=false}={}){
  cancelFlight();
  if(i<0||i===selected)return advanceLater();
  const old=selected, a=rows[old], b=rows[i];
  const arrive=()=>{selected=i;draw(keepFocus?b.id:null);advanceLater()};
  if(reduced.matches){arrive();return}
  const pos=world(theme,rows.length), dir=Math.sign(i-old);
  const indexes=filter==='all'?Array.from({length:Math.abs(i-old)+1},(_,j)=>old+j*dir):[old,i];
  const d=indexes.slice(1).map((k,j)=>E.path(pos[indexes[j]],pos[k],theme)).map((p,j)=>j===0?p:p.replace(/^M[^C]+/,'')).join(' ');
  const type=theme, svg=map.querySelector('svg'), c=E.themes[type];
  const layer=document.createElementNS('http://www.w3.org/2000/svg','g');
  layer.setAttribute('class','travel-layer');layer.setAttribute('aria-hidden','true');
  layer.innerHTML=`<path class="travel-guide" d="${d}" fill="none" stroke="${c.a}" stroke-opacity=".40" stroke-width="4" stroke-dasharray="5 10"/><path class="travel-glow" d="${d}" fill="none" stroke="${c.b}" opacity=".32" stroke-linecap="round" stroke-width="${type==='archive'?24:16}"/><path class="travel-ink" d="${d}" fill="none" stroke="${c.a}" stroke-linecap="round" stroke-width="${type==='scroll'?7:5}"/><circle class="travel-ring" fill="none" stroke="${c.a}" stroke-width="4"/><g class="travel-marker">${hull[type]}</g>`;
  svg.append(layer);
  const path=layer.querySelector('.travel-ink'), glow=layer.querySelector('.travel-glow'), ring=layer.querySelector('.travel-ring'), marker=layer.querySelector('.travel-marker'), length=path.getTotalLength();
  for(const p of [path,glow])p.setAttribute('stroke-dasharray',length+' '+length);
  const hud=$('journey'), progress=$('journey-progress');
  $('journey-kind').textContent=navName[type]+(Math.abs(i-old)>1&&filter!=='all'?' · 筛选路线':' · 时间连线');
  $('journey-route').textContent=a.date+' → '+b.date;hud.hidden=false;
  const total=Math.min(2800,Math.max(1000,850+length*.47));
  const baseline={dx,dy,zoom}; let start=performance.now();
  const targetZoom=matchMedia('(max-width: 600px)').matches?2.1:1.5;
  const end=path.getPointAtLength(length);ring.setAttribute('cx',end.x);ring.setAttribute('cy',end.y);
  flight={layer,pausedAt:0,resume(){start+=performance.now()-this.pausedAt;this.pausedAt=0;raf=requestAnimationFrame(tick)}};
  function tick(now){
   const u=E.c((now-start)/total,0,1), t=ease(E.c(u/.88,0,1)), at=length*t, p=path.getPointAtLength(at), q=path.getPointAtLength(Math.min(length,at+5)), r=path.getPointAtLength(Math.max(0,at-5));
   const angle=Math.atan2(q.y-r.y,q.x-r.x)*180/Math.PI;
   for(const line of [path,glow])line.setAttribute('stroke-dashoffset',length-at);
   const lift=type==='archive'? -18*Math.sin(Math.PI*t):0;
   const turn=type==='space'?angle:type==='scroll'?360*t:0;
   marker.setAttribute('transform',`translate(${p.x} ${p.y+lift}) rotate(${turn}) scale(${1+.24*Math.sin(Math.PI*t)})`);
   const land=E.c((u-.78)/.22,0,1);ring.setAttribute('r',14+land*68);ring.setAttribute('opacity',land?(1-land)*.95:0);
   progress.style.transform='scaleX('+u+')';
   if(follow){
    const fw=frame.clientWidth,fh=frame.clientHeight,ratio=fw/E.W;
    const takeoff=ease(E.c(u*4.7,0,1));
    zoom=lerp(baseline.zoom,targetZoom,takeoff);
    dx=lerp(baseline.dx,E.c(fw*.5-p.x*ratio*zoom,fw*(1-zoom),0),takeoff);
    dy=lerp(baseline.dy,E.c(fh*.48-(p.y+lift)*ratio*zoom,fh*(1-zoom),0),takeoff);
    cam.style.transform=`translate(${dx}px,${dy}px) scale(${zoom})`;
   }
   if(u<1){raf=requestAnimationFrame(tick);return}
   cancelFlight();arrive();
  }
  raf=requestAnimationFrame(tick);
 }
 function advanceLater(){
  if(!playing)return;
  const n=neighbor(1);
  if(n<0){stop();return}
  timer=setTimeout(()=>go(n),reduced.matches?2300:1340);
 }
 function step(delta,keepFocus=false){go(neighbor(delta),{keepFocus})}
 function setFilter(x){filter=x;const idx=rows.findIndex(allowed);if(!allowed(rows[selected])&&idx>=0)selected=idx;draw()}
 function overview(){zoom=1;dx=dy=tilt=0;paint()}
 themeButtons.forEach(b=>b.addEventListener('click',()=>{stop();setTheme(b.dataset.theme);overview();history.replaceState(null,'','#'+theme)}));
 select.addEventListener('change',()=>{stop();setFilter(select.value);overview()});
 $('prev').onclick=()=>{stop();step(-1)};
 $('next').onclick=()=>{stop();step(1)};
 $('plus').onclick=()=>{stop();scale(1.38)};
 $('minus').onclick=()=>{stop();scale(1/1.38)};
 $('home').onclick=()=>{stop();overview()};
 $('rotate').onclick=()=>{stop();tilt=tilt>=26?-26:tilt+13;paint()};
 $('follow').onclick=()=>{stop();follow=!follow;$('follow').setAttribute('aria-pressed',String(follow));if(!follow)overview()};
 $('play').onclick=()=>{
  if(playing){
   clearTimeout(timer);timer=0;playing=false;
   if(flight){cancelAnimationFrame(raf);raf=0;flight.pausedAt=performance.now()}
   reflectPlayback();return;
  }
  if(flight?.pausedAt){playing=true;flight.resume();reflectPlayback();return}
  cancelFlight();playing=true;reflectPlayback();
  if(neighbor(1)<0){const first=rows.findIndex(allowed);if(first>=0){selected=first;overview();draw()}advanceLater();return}
  step(1);
 };
 reduced.addEventListener('change',stop);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 document.querySelectorAll('[data-concept]').forEach(b=>b.addEventListener('click',()=>{stop();select.value=b.dataset.concept;setFilter(select.value);overview();$('explore').scrollIntoView({block:'start'});select.focus({preventScroll:true})}));
 map.addEventListener('click',e=>{const a=e.target.closest('[data-node]');if(a&&performance.now()>suppressUntil){stop();go(rows.findIndex(r=>r.id===a.dataset.node))}});
 map.addEventListener('keydown',e=>{const a=e.target.closest('[data-node]');if(!a)return;if(e.key==='Enter'||e.key===' '){e.preventDefault();stop();go(rows.findIndex(r=>r.id===a.dataset.node),{keepFocus:true})}if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();stop();step(e.key==='ArrowLeft'?-1:1,true)}});
 frame.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();stop();let box=frame.getBoundingClientRect();scale(e.deltaY<0?1.12:1/1.12,e.clientX-box.left,e.clientY-box.top)},{passive:false});
 let pinched=false,moved=false;
 const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 frame.addEventListener('pointerdown',e=>{
  if(e.button>0)return;
  if(!pointers.size)moved=false;
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pointers.size===2){stop();pinched=true;for(const id of pointers.keys())if(!frame.hasPointerCapture(id))try{frame.setPointerCapture(id)}catch(_){}}
 });
 frame.addEventListener('pointermove',e=>{
  if(!pointers.has(e.pointerId))return;
  const before=pointers.get(e.pointerId), now={x:e.clientX,y:e.clientY}, bx=now.x-before.x,by=now.y-before.y;
  if(pointers.size>=2){const other=[...pointers.entries()].find(x=>x[0]!==e.pointerId)[1],box=frame.getBoundingClientRect(), bd=dist(before,other);if(bd>4)scale(dist(now,other)/bd,(now.x+other.x)/2-box.left,(now.y+other.y)/2-box.top);}
  else if((moved||Math.abs(bx)+Math.abs(by)>5)&&!pinched){if(!moved)stop();moved=true;if(!frame.hasPointerCapture(e.pointerId))try{frame.setPointerCapture(e.pointerId)}catch(_){}dx+=bx;dy+=by;capPan();paint();}
  if(moved||pinched)suppressUntil=performance.now()+240;
  pointers.set(e.pointerId,now);
 });
 const release=e=>{pointers.delete(e.pointerId);if(!pointers.size)pinched=false};
 frame.addEventListener('pointerup',release);frame.addEventListener('pointercancel',release);
 frame.addEventListener('pointerleave',e=>{if(!frame.hasPointerCapture(e.pointerId))release(e)});
 const initial=location.hash.slice(1);
 setTheme(initial==='scroll'||initial==='archive'?initial:'space');
})();
