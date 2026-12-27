document.addEventListener("atlas:ready", function(){
 const {entries,href,section,sections,label,related,why,escape:h,kind,back,modes,from}=Atlas;
 const item=(p,line,lead=false)=>'<a class="item" style="--color:'+sections.find(s=>s.id===p.section).color+'" href="'+href(p)+'"><small>'+h(line)+'</small><b>'+h(p.title)+' ↗</b>'+(lead?'<p>'+h(p.summary)+'</p>':'')+'<span class="meta">'+h(section(p))+'　·　'+kind(p)+'　·　'+h(p.sharedAt)+'</span></a>';
 if(document.getElementById('podcasts')){
   document.querySelector('.list').innerHTML=entries.filter(p=>p.type==='podcast').sort((a,b)=>b.sharedAt.localeCompare(a.sharedAt)).map(p=>item(p,p.source,true)).join('');return;
 }
 const root=document.getElementById("reading"),e=entries.find(p=>p.id===new URLSearchParams(location.search).get("id"));
 if(!e){root.innerHTML='<h1>没有找到这篇读记</h1><a href="./">回到导览，换一篇看看 →</a>';return}
 const a=document.getElementById('back');a.href=back;a.textContent='← '+(Object.hasOwn(modes,from)?modes[from]:'Miko Atlas');
 document.title=e.title+' · Miko';
 const filters=new URLSearchParams(),params=new URLSearchParams(location.search);
 for(const k of ['area','q','type','list','s','topic'])if(params.has(k))filters.set(k,params.get(k));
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
 const poster=Atlas.edition.meta[e.id].poster;
 const img=poster?folder+poster:null;
 const link=(url,t)=>'<a href="'+h(url)+'">'+h(t)+'</a>';
 const own=e.url.startsWith('https://michi-koko-ai.github.io/miko-atlas-public/');
 const {edition,points,target,resolve,byId}=Atlas;
 const m=edition.meta[e.id];
 const opening=edition.destinations[e.id]||e.doc||e.onepage;
 const action=m.channel==='writing'?'读文章 →':m.channel==='research'?'打开'+m.label+' →':img?'打开一图精读 →':'打开阅读页 →';
 const actions=[opening?link(resolve(e),action):'',own||resolve(e)===e.url?'':link(e.url,e.type==='podcast'?'节目原址 ↗':'查看来源 ↗'),
   ...(e.links||[]).filter(([,url])=>url.startsWith('https://')).map(([t,url])=>link(url,t+' ↗'))].join('');
 const topicLinks=m.subjects.map(k=>link('./?topic='+k,edition.topics[k].title+' →')).join('');
 const group=(title,items)=>items.length?'<h2>'+title+'</h2><div class="list">'+items.join('')+'</div>':'';
 const objects=edition.artifacts.filter(o=>o.parent===e.id&&o.target!==poster).map(o=>'<a class="item" href="'+h(target(e,o.target))+'"><small>'+h(o.format)+'</small><b>'+h(o.title)+' ↗</b></a>');
 const citedBy=entries.filter(row=>row.evidence?.includes(e.id)).map(row=>item(row,'延伸文章'));
 const background=(e.evidence||[]).map(id=>item(byId.get(id),'引用资料'));
 const ideas=points.filter(p=>p.evidence.includes(e.id)).map(p=>'<div class="item"><small>'+h(p.date)+' · '+h(p.confidence)+' · '+h(p.status)+'</small><p>'+h(p.text)+'</p></div>');
 const extra=group('相关作品',objects)+group('引用与延伸',[...citedBy,...background])+group('从这里形成的观点',ideas);
 root.innerHTML='<article class="'+(img?'':'only')+'"><section><div class="stamp">'+h(edition.channels[m.channel])+'　/　'+h(m.label)+'　·　'+h(e.sharedAt)+'</div><h1>'+h(e.title)+'</h1><p class="meta">'+h(e.source)+'</p><nav class="actions">'+actions+'</nav><p class="lead">'+h(e.summary)+'</p><h2>'+(m.channel==='reading'?'再想一步':'要点与问题')+'</h2><ol>'+e.insights.map(i=>'<li>'+h(i)+'</li>').join('')+'</ol><div>'+e.tags.map(t=>'<span class="tag">'+h(label(t))+'</span>').join('')+'</div><nav class="actions">'+topicLinks+'</nav></section>'+(img?'<a class="art" href="'+img+'"><img class="poster" src="'+img+'" alt="'+h(e.title)+' · 一图精读"><span>打开完整长图 ↗</span></a>':'')+'</article>'+continuePath+extra+'<h2>顺着这条线索读下去</h2><div class="list">'+related(e).map(p=>item(p,why(e,p))).join('')+'</div>';
});
