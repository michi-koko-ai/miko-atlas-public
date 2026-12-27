document.addEventListener("atlas:ready", function(){
 const {entries,href,section,sections,label,related,why,escape:h,kind,back,modes,from}=Atlas;
 const item=(p,line,lead=false)=>'<a class="item" style="--color:'+sections.find(s=>s.id===p.section).color+'" href="'+href(p)+'"><small>'+h(line)+'</small><b>'+h(p.title)+' ↗</b>'+(lead?'<p>'+h(p.summary)+'</p>':'')+'<span class="meta">'+h(section(p))+'　·　'+kind(p)+'　·　'+h(p.sharedAt)+'</span></a>';
 if(document.getElementById('podcasts')){
   document.querySelector('.list').innerHTML=entries.filter(p=>p.type==='podcast').sort((a,b)=>b.sharedAt.localeCompare(a.sharedAt)).map(p=>item(p,p.source,true)).join('');return;
 }
 const root=document.getElementById("reading"),e=entries.find(p=>p.id===new URLSearchParams(location.search).get("id"));
 if(!e){root.innerHTML='<h1>没有找到这篇读记</h1><a href="./">回到导览，换一篇看看 →</a>';return}
 const a=document.getElementById('back');a.href=back;a.textContent='← '+(Object.hasOwn(modes,from)?modes[from]:'阅读图鉴');
 document.title=e.title+' · Miko';
 const filters=new URLSearchParams(),params=new URLSearchParams(location.search);
 for(const k of ['area','q','type','list'])if(params.has(k))filters.set(k,params.get(k));
 if(filters.size){a.href='./?'+filters.toString();a.textContent='← 返回筛选结果'}
 const trail=Number(new URLSearchParams(location.search).get('trail'));
 const journey=Atlas.journeys[trail-1];
 const pos=journey?.items.findIndex(p=>p.id===e.id)??-1;
 let continuePath='';
 if(pos>=0){
   const pathBack='./?trail='+trail;
   a.href=pathBack;
   a.textContent='← 阅读路线';
   const step=journey.items[pos+1];
   const end=step?href(step)+'&trail='+trail:pathBack;
   continuePath='<a class="trail-next" href="'+h(end)+'"><small>'+h(journey.title)+'　'+(pos+1)+' / '+journey.items.length+'</small><b>'+
     (step?'下一篇 · '+h(step.title):'已读到路线终点，换一个问题')+' →</b>'+(step?'<p>'+h(journey.notes[pos])+'</p>':'')+'</a>';
 }
 const folder='../content/pages/'+encodeURIComponent(e.id)+'/';
 const alternate={"2026-12-18-agent-memory-field-guide": null, "2026-12-20-eim1-goal-drift": "overview.svg", "2026-12-20-lain-engineering-judgment": "overview.svg", "2026-12-21-harbor-agent-evaluation": "overview.svg", "2026-12-21-rsi-infrastructure-yang": "overview.svg", "2026-12-21-stanford-cs329z": "overview.svg", "2026-12-24-miko-proactive-architecture-v2": null, "2026-12-26-miko-proactive-implementation-plan": null};
 const img=e.onepage?(Object.hasOwn(alternate,e.id)?alternate[e.id]&&folder+alternate[e.id]:folder+'img/one-pager.webp'):null;
 const link=(url,t)=>'<a href="'+h(url)+'">'+h(t)+'</a>';
 const own=e.url.startsWith('https://michi-koko-ai.github.io/miko-atlas-public/');
 const actions=[e.onepage?link(folder,img?'打开一图精读 →':'打开专题页面 →'):e.doc?link(folder,'读笔记，做练习 →'):'',own?'':link(e.url,e.type==='podcast'?'节目原址 ↗':'查看来源 ↗'),...(e.links||[]).filter(([,url])=>url.startsWith('https://')).map(([t,url])=>link(url,t+' ↗'))].join('');
 root.innerHTML='<article class="'+(img?'':'only')+'"><section><div class="stamp">'+h(section(e))+'　/　'+kind(e)+'　·　'+h(e.sharedAt)+'</div><h1>'+h(e.title)+'</h1><p class="meta">'+h(e.source)+'</p><nav class="actions">'+actions+'</nav><p class="lead">'+h(e.summary)+'</p><h2>'+(e.doc?'读后练习':'再想一步')+'</h2><ol>'+e.insights.map(i=>'<li>'+h(i)+'</li>').join('')+'</ol><div>'+e.tags.map(t=>'<span class="tag">'+h(label(t))+'</span>').join('')+'</div></section>'+(img?'<a class="art" href="'+img+'"><img class="poster" src="'+img+'" alt="'+h(e.title)+' · 一图精读"><span>打开完整长图 ↗</span></a>':'')+'</article>'+continuePath+'<h2>顺着这条线索读下去</h2><div class="list">'+related(e).map(p=>item(p,why(e,p))).join('')+'</div>';
});
