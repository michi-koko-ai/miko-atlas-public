/* All three homepage addresses share this view of the catalogue. */
(()=>{
  const directory = new URL(".", document.currentScript.src);
  const $ = id => document.getElementById(id);
  function legacyBookmark(){
    if(!location.hash || location.hash==='#'||location.hash.startsWith('#:~:text='))return;
    const old = new URL('../dist/sea.html',directory);
    old.hash=location.hash;
    location.replace(old.href);
  }
  legacyBookmark();
  addEventListener('hashchange',legacyBookmark);

  document.addEventListener("atlas:ready",()=>{
    const {entries,sections,journeys,kind,href,section,match,escape:h}=Atlas;
    const ordered=[...entries].sort((a,b)=>b.sharedAt.localeCompare(a.sharedAt)||b.id.localeCompare(a.id));
    const fields=sections.map(s=>({...s,short:({ai:'AI 基础',inference:'AI 推理',agents:'智能体',memory:'记忆与上下文',hci:'人机交互',eval:'评测与安全'})[s.id]||s.name,
      count:entries.filter(e=>e.section===s.id).length}));
    const kinds=[['research','Miko 的研究'],...new Map(ordered.map(e=>[e.type,kind(e)]))];
    const linkTo=e=>{
      if(e.research && e.source.startsWith('Miko Research · ') && e.doc===e.url) return h(new URL('../content/pages/'+e.id+'/',directory).href);
      const url=new URL(href(e)),params=new URLSearchParams(location.search);
      for(const k of ['area','q','type','list'])if(params.has(k))url.searchParams.set(k,params.get(k));
      return h(url.href);
    };
    const card=e=>`<a href="${linkTo(e)}"><small>${h(section(e))}　·　${e.research?h(e.research.kind):kind(e)}　·　${h(e.sharedAt)}</small>
      <b>${h(e.title)} ↗</b><p>${h(e.summary)}</p><em>${h(e.source)}</em></a>`;
    const allSearch = ['list','area','type','q'];
    const readParams=()=>new URLSearchParams(location.search);
    const digits=i=>String(i).padStart(2,'0');
    const query=$('query'), format=$('format');
    const categories=$('fields');
    $('count').textContent=entries.length+' 条阅读记录　·　'+fields.length+' 个知识领域　·　'+entries.filter(e=>e.type==='podcast').length+' 期播客';
    categories.innerHTML=fields.map(s=>`<button type="button" data-area="${h(s.id)}" style="--tone:${h(s.color)}" aria-pressed="false">${h(s.short)} <span>${s.count}</span></button>`).join('');
    format.innerHTML='<option value="">全部类型</option>'+kinds.map(([code,name])=>`<option value="${h(code)}">${h(name)}</option>`).join('');
    $('latest').innerHTML=ordered.slice(0,6).map(card).join('');
    $('question').innerHTML=journeys.map((j,i)=>`<option value="${i}">${h(j.title)}</option>`).join('');

    function drawJourney(index){
      const route=journeys[index];
      $('question').value=String(index);
      const items=route.items;
      $('trail').style.setProperty('--steps',items.length);
      $('trail').innerHTML=items.map((e,k)=>{
        const loc=new URL(href(e));
        loc.searchParams.set('trail',index+1);
        return `<a href="${loc.href}"><span class="stop">${digits(k+1)}</span><small>${kind(e)}　·　${h(section(e))}</small><b>${h(e.title)} ↗</b><p>${h(route.notes[k]||'')}</p></a>`;
      }).join('');
    }
    function sync(){
      const params=readParams();
      const area=fields.find(s=>s.id===params.get('area'));
      const word=params.get('q')||'';
      const medium=kinds.find(([v])=>v===params.get('type'))?.[0]||'';
      const isList=Boolean(area||medium||word.trim()||params.has('list'));
      $('results').hidden=!isList;
      $('discover').hidden=isList;
      if(query.value!==word)query.value=word;
      format.value=medium;
      categories.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.area===area?.id)));
      if(!isList){
        const idx=Number(params.get('trail'))-1;
        drawJourney(journeys[idx]?idx:0);
        if(params.has('trail')&&!history.state?.browsed)requestAnimationFrame(()=>$('route-title').scrollIntoView({block:'start'}));
        return;
      }
      const matches=ordered.filter(e=>(!area||area.id===e.section)&&(!medium||medium===e.type||(medium==='research'&&e.research))&&
        (!word.trim()||match(e,word)||[e.url,e.topic,...(e.insights||[])].join(' ').toLowerCase().includes(word.trim().toLowerCase())));
      $('result-count').textContent=matches.length+' 条资料';
      $('matches').innerHTML=matches.map(card).join('')||'<p>没有找到相关记录。试试其他关键词，或清除筛选。</p>';
    }
    function set(changes,replace=false){
      const u=new URL(location.href);
      for(const [key,value] of Object.entries(changes)){
        if(value)u.searchParams.set(key,String(value));
        else u.searchParams.delete(key);
      }
      history[replace?'replaceState':'pushState']({browsed:true},'',u);
      sync();
    }
    function search(){
      const params=readParams();
      set({q:query.value||null,trail:null},params.has('q')||params.has('list'));
    }
    query.addEventListener('input',search);
    $('lookup').addEventListener('submit',e=>{
      e.preventDefault();
      if(!query.value.trim())set({list:1});
      $('results').scrollIntoView({block:'nearest'});
      query.blur();
    });
    categories.addEventListener('click',ev=>{
      const b=ev.target.closest('button[data-area]');
      if(b)set({area:b.getAttribute('aria-pressed')==='true'?null:b.dataset.area,trail:null});
    });
    format.onchange=()=>set({type:format.value,list:1});
    $('browse').onclick=e=>{
      if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      e.preventDefault();set({list:1,area:null,type:null,q:null,trail:null});
    };
    $('reset').onclick=()=>set(Object.fromEntries(allSearch.map(k=>[k,null])));
    $('question').onchange=()=>set({trail:Number($('question').value)+1},true);
    $('another').onclick=()=>set({trail:(Number($('question').value)+1)%journeys.length+1},true);
    addEventListener('popstate',sync);
    sync();
  });
})();
