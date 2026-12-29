/* Root, dist/ and explore/ share the same document and URL-based filters. */
(()=>{
  const base=new URL('.',document.currentScript.src);
  const $=id=>document.getElementById(id);
  function bookmark(){
    if(!location.hash||location.hash==='#'||location.hash.startsWith('#:~:text='))return;
    const old=new URL('../dist/sea.html',base);
    old.hash=location.hash;
    location.replace(old);
  }
  bookmark();
  addEventListener('hashchange',bookmark);
  document.addEventListener('atlas:ready',()=>{
    const {entries,sections,journeys,kind,href,section,escape:h,label,byId,resolve,target,points,edition:ed}=Atlas;
    if(!ed){
      $('picks').innerHTML='<a href="../research/">打开研究目录 →</a>';
      return;
    }
    const {topics,channels,meta}=ed;
    const q=$('query'),fmt=$('format'),subject=$('subject');
    const current=()=>new URLSearchParams(location.search);
    const queryString=obj=>new URLSearchParams(Object.entries(obj).filter(([,val])=>val)).toString();
    const path=obj=>'./?'+h(queryString(obj));
    const number=i=>String(i).padStart(2,'0');
    const short={ai:'AI 基础',inference:'AI 推理',agents:'智能体',memory:'记忆与上下文',hci:'人机交互',eval:'评测与安全'};
    const art=ed.artifacts.map(a=>({...a,parent:byId.get(a.parent)}));
    const ordered=[...entries].sort((a,b)=>b.sharedAt.localeCompare(a.sharedAt)||b.id.localeCompare(a.id));
    const topicList=Object.entries(topics);
    const subjects=e=>meta[e.id].subjects;
    const names=e=>subjects(e).map(k=>topics[k].title+' '+topics[k].en).join(' ');
    const formats=new Map(ordered.map(e=>[e.type,kind(e)]));
    const options=(list,title)=>`<option value="">${title}</option>`+list.map(([k,t])=>`<option value="${h(k)}">${h(t)}</option>`).join('');
    const matches=(word,...items)=>{
      const norm=s=>s.toLowerCase().replace(/[-_/&·]/g,' ').trim();
      const raw=norm(items.flat().join(' '));
      return norm(word).split(/\s+/).every(w=>raw.includes(w));
    };
    const corpus=e=>[e.title,e.source,e.summary,e.topic,section(e),kind(e),e.sharedAt,e.id,e.url,
      ...e.tags,...e.tags.map(label),...e.keywords||[],...e.insights||[],names(e),meta[e.id].label,channels[meta[e.id].channel]];
    const index=new Map(entries.map(e=>[e.id,corpus(e).join(' ')]));
    const navigation=Object.entries(channels);
    const classroom=$('menu').querySelector('.classroom-link');
    $('menu').innerHTML=navigation.map(([id,name])=>`<a data-section="${id}" href="${path({s:id})}">${h(name)}</a>`).join('');
    if(classroom)$('menu').append(classroom);
    $('count').textContent=entries.length+' 篇资料　·　'+points.length+' 则观点';
    subject.innerHTML=options(topicList.map(([id,t])=>[id,t.title]),'全部专题');
    $('fields').innerHTML=sections.map(s=>`<button type="button" data-area="${h(s.id)}" style="--tone:${h(s.color)}" aria-pressed="false">${h(short[s.id]||s.name)} <span></span></button>`).join('');
    const filters=['s','area','q','topic','type','list'];
    function read(e,keep=true){
      const m=meta[e.id];
      if(m.channel!=='reading'&&(e.doc||e.onepage||ed.destinations[e.id]))return resolve(e);
      const u=new URL(href(e));
      if(keep)for(const key of filters)if(current().has(key))u.searchParams.set(key,current().get(key));
      return u.href;
    }
    function card(e,keep=true){
      const m=meta[e.id];
      return `<a class="entry" href="${h(read(e,keep))}"><small>${h(channels[m.channel])}　/　${h(m.label)}　·　${h(e.sharedAt)}</small><b>${h(e.title)} ↗</b>
      <p>${h(e.summary)}</p><em>${h(m.channel==='reading'?e.source:subjects(e).map(k=>topics[k].title).join(' · '))}</em></a>`;
    }
    function artifact(a){
      const e=a.parent;
      const image=a.target===meta[e.id].poster?'<img width="84" height="110" loading="lazy" alt="" src="'+h(target(e,a.target))+'">':'';
      return `<div class="object"><a class="object-open" href="${h(target(e,a.target))}">${image}<small>${h(a.format)}　/　${h(topics[subjects(e)[0]]?.title||section(e))}</small><b>${h(a.title)} ↗</b></a>
        <a class="parent" href="${h(href(e))}">出处 · ${h(e.title)} →</a></div>`;
    }
    const evidence=ids=>ids.map(id=>`<a href="${h(href(byId.get(id)))}">${h(byId.get(id).title)} ↗</a>`).join('');
    function point(p){
      return `<article class="point"><small>${h(short[p.area])}　·　${h(p.date)}　/　${h(p.confidence)}　·　${h(p.status)}</small><p>${h(p.text)}</p>
        <details><summary>查看 ${p.evidence.length} 条依据</summary>${evidence(p.evidence)}</details></article>`;
    }
    function discussion([id,t]){
      return `<article class="debate"><a class="eyebrow" href="${path({topic:id})}">${h(t.title)}　↗</a><h3>${h(t.question)}</h3>
        <div class="sides">${t.sides.map((side,i)=>`<p><b>${i?'B':'A'}</b>${h(side)}</p>`).join('')}</div>
        <details ${subject.value?'open':''}><summary>怎样检验这两种判断？</summary><p>${h(t.check)}</p>${evidence(t.evidence)}</details></article>`;
    }
    const subtitle=(title,more='',label='查看全部')=>`<div class="label-row"><h2>${h(title)}</h2><i></i>${more?`<a href="${more}">${label} →</a>`:''}</div>`;
    const grid=(html,cls='result-cards')=>`<div class="${cls}">${html}</div>`;
    const cards=arr=>grid(arr.map(e=>card(e)).join(''),arr.length<3?'result-cards compact':'result-cards');
    const features=[
      ['rsi','sky','Agent RSI','当 AI 开始改进<br>下一代 AI','新模型写代码更快，下一轮研究就会更快吗？','读研究报告'],
      ['memory','library','Agent Memory','想起那句话时，<br>它还算数吗？','从写入到检索，看看智能体如何处理过期的约定。','打开记忆研究'],
      ['ambient','train','Proactive Agent','一张车票，<br>什么时候该提醒？','让四种常驻助手接手同一件事，比较谁能在恰当的时候开口。','进入观察站']
    ];
    $('choose').innerHTML=features.map(([id],i)=>`<button type="button" data-i="${i}">${number(i+1)}　${['自我改进','记忆','常驻助手'][i]}</button>`).join('');
    function spotlight(i){
      const [id,img,tag,title,deck,action]=features[i];
      $('feature-tag').textContent=tag.toUpperCase();
      $('headline').innerHTML=`<h1>${title}</h1><p>${deck}</p><a class="start" href="${h(resolve(byId.get(topics[id].lead)))}">${action} →</a><a class="more" href="${path({topic:id})}">进入专题 ↗</a>`;
      $('choose').querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
      document.querySelector('.hero').dataset.scene=img;
    }
    spotlight(0);
    $('choose').onclick=ev=>{const btn=ev.target.closest('button');if(btn)spotlight(Number(btn.dataset.i))};
    $('stats').innerHTML=Object.entries(channels).map(([id,name])=>{
      const n=id==='artifacts'?art.length:id==='discuss'?topicList.length:entries.filter(e=>meta[e.id].channel===id).length;
      const value=({writing:n+' 篇文章 · '+points.length+' 则观点',research:n+' 项研究',reading:n+' 条阅读记录',artifacts:n+' 件作品',discuss:n+' 个讨论题'})[id]||name+' · '+n;
      return '<a href="'+path({s:id})+'">'+h(value)+'</a>';
    }).join('');
    const pick=(a,b,c)=>`<a href="${h(c)}"><span><small>${h(a)}</small><b>${h(b)}</b></span><i>↗</i></a>`;
    const selection=[
      ['阅读 · 论文','记忆写得更短，会漏掉什么？','2026-12-23-memorax-w1-memory-writer'],
      ['研究札记','余票还是零，也该叫醒你吗？','2026-12-26-when-silence-costs'],
      ['研究 · 系统','机器下线后，Agent 的工作还在吗？','2026-12-26-agent-file-system']
    ];
    $('picks').innerHTML=selection.map(([a,b,id])=>pick(a,b,read(byId.get(id),false))).join('')+
      pick('互动展 · Agent Memory','走过智能体记忆的 26 个证据节点',target(byId.get('2026-12-18-agent-memory-field-guide'),'time-atlas/'));
    $('subjects').innerHTML=topicList.map(([id,t],i)=>`<a href="${path({topic:id})}"><span>${number(i+1)}</span><b>${h(t.title)}</b><small>${h(t.en)}</small></a>`).join('');
    $('question').innerHTML=journeys.map((j,i)=>`<option value="${i}">${h(j.title)}</option>`).join('');
    function trail(i){
      const route=journeys[i];
      $('question').value=String(i);
      $('trail').style.setProperty('--steps',route.items.length);
      $('trail').innerHTML=route.items.map((e,k)=>`<a href="${h(href(e))}&amp;trail=${i+1}"><span class="stop">${number(k+1)}</span><small>${kind(e)}　·　${h(section(e))}</small><b>${h(e.title)} ↗</b><p>${h(route.notes[k]||'')}</p></a>`).join('');
    }
    $('latest').innerHTML=ordered.slice(0,6).map(e=>card(e,false)).join('');
    function sync(){
      const params=current(),valid=(key,set)=>Object.hasOwn(set,params.get(key))?params.get(key):'';
      const s=valid('s',channels),topic=valid('topic',topics),area=sections.find(f=>f.id===params.get('area'))?.id||'';
      const word=params.get('q')||'',type=params.get('type')||'';
      q.placeholder=s?'在'+channels[s]+'中搜索':topic?'在该专题中搜索':'搜研究、作者或关键词';
      const listing=!!(s||topic||area||type||word.trim()||params.has('list'));
      $('results').hidden=!listing;$('discover').hidden=listing;
      if(q.value!==word)q.value=word;
      $('menu').querySelectorAll('a').forEach(a=>{if(s===a.dataset.section)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
      if(!listing){
        document.title='Miko Atlas · 阅读、研究与写作';
        const j=Number(params.get('trail'))-1;
        trail(journeys[j]?j:0);
        if(params.has('trail')&&!history.state?.browsed)requestAnimationFrame(()=>$('route-title').scrollIntoView({block:'start'}));
        return;
      }
      const title=topic?topics[topic].title:s?channels[s]:word?'搜索结果':'全部资料';
      document.title=title+' · Miko Atlas';
      $('page-title').textContent=title;
      $('context').innerHTML=topic&&s==='discuss'?'':topic?`<a href="${path({topic,s:'discuss'})}">${h(topics[topic].question)} →</a>`:
        s==='research'?'<a href="../research/">研究特刊与配套精读 →</a>':s==='reading'?'<a href="../podcasts/">播客书架 ↗</a>　<a href="../dist/sea.html">知识海图 ↗</a>':
        s==='discuss'?'每道问题有两种看法，展开看看怎样检验。':s==='writing'?'从研究写成的文章，以及有出处的简短判断。':'';
      subject.value=topic;
      const opts=s==='artifacts'?[...new Set(art.map(a=>a.format))].map(k=>[k,k]):
        s==='writing'?[['articles','文章'],['points','观点']]:
        s==='research'?[...new Set(ordered.filter(e=>meta[e.id].channel==='research').map(e=>meta[e.id].label))].map(k=>[k,k]):
        [...formats,...(!s?[['research','研究专题资料']]:[])];
      fmt.innerHTML=options(opts,'全部形式');fmt.value=opts.some(([k])=>k===type)?type:'';
      fmt.hidden=s==='discuss';
      const medium=fmt.hidden?'':fmt.value;
      const included=e=>!topic||subjects(e).includes(topic);
      const inArea=e=>!area||e.section===area;
      const tab=s==='writing';
      const showExtras=!medium||tab||s==='artifacts';
      const found=ordered.filter(e=>included(e)&&(!s||meta[e.id].channel===s)&&
        (!medium||(tab?medium==='articles':s==='research'?meta[e.id].label===medium:medium==='research'?e.research:e.type===medium))&&matches(word,index.get(e.id)));
      const docs=found.filter(inArea);
      const objects=showExtras&&(!s||s==='artifacts')?art.filter(a=>included(a.parent)&&inArea(a.parent)&&(!medium||a.format===medium)&&matches(word,a.title,a.format,a.parent.title,names(a.parent),a.parent.source)):[];
      const notes=showExtras&&(!s||tab)&&medium!=='articles'?points.filter(p=>(!area||p.area===area)&&
        (!topic||p.evidence.some(id=>included(byId.get(id))))&&matches(word,p.text,p.date,p.confidence,p.status,short[p.area],p.evidence.map(id=>byId.get(id).title))):[];
      const debates=!medium&&(!s||s==='discuss')?topicList.filter(([id,t])=>(!topic||id===topic)&&
        (!area||t.evidence.some(k=>inArea(byId.get(k))))&&matches(word,t.title,t.en,t.question,t.sides,t.check)):[];
      const hub=topic&&!s&&!word&&!medium&&!area;
      $('fields').hidden=!!topic||s==='artifacts'||s==='discuss'||s==='research'&&!area||tab;
      $('fields').querySelectorAll('button').forEach(b=>{
        b.setAttribute('aria-pressed',String(b.dataset.area===area));
        b.querySelector('span').textContent=found.filter(e=>e.section===b.dataset.area).length;
      });
      const scope=$('scope');
      scope.hidden=false;
      scope.className='';
      if(topic||word.trim()){
        const scopes=[['',topic?'专题全览':'全部结果'],...navigation];
        const shortName={reading:'阅读',research:'研究',writing:'观点与文章',artifacts:'作品',discuss:'讨论'};
        scope.innerHTML=scopes.map(([key,name])=>`<a href="${path({s:key,topic,q:word,list:!key&&!topic?'1':''})}" ${key===s?'aria-current="page"':''}>${h(shortName[key]||name)}</a>`).join('');
      }else if(s==='research'){
        scope.className='topic-cards';
        scope.innerHTML=$('subjects').innerHTML;
      }else{
        scope.hidden=true;
        scope.innerHTML='';
      }
      const classroomHit=word.trim()&&(!s||s==='artifacts')&&!topic&&!area&&!medium&&
        matches(word,'Miko AI Classroom Mico 猫岛小课堂 AI课堂 AI 课堂 动漫 美食 文化 旅行 动画 互动 集章 贪心解码 检索增强生成 批处理 工具调用');
      const total=docs.length+notes.length+objects.length+debates.length+Number(!!classroomHit);
      $('result-count').textContent=total+' 项';
      const take=(arr,n=3)=>hub?arr.slice(0,n):arr;
      let html='';
      const group=(title,key,arr,render,n=3)=>{
        if(!arr.length)return;
        html+=subtitle(title+' · '+arr.length,hub&&arr.length>n?path({s:key,topic}):'', '查看全部')+render(take(arr,n));
      };
      if(hub){
        const lead=byId.get(topics[topic].lead);
        html+=`<div class="topic-lead"><div><small>${h(topics[topic].en)}</small><h2>${h(lead.title)}</h2><p>${h(lead.summary)}</p></div><a href="${h(resolve(lead))}">从这里开始 →</a></div>`;
        for(const id of ['research','writing','artifacts','discuss','reading',...Object.keys(channels).filter(k=>!['research','writing','artifacts','discuss','reading'].includes(k))]){
          if(id==='artifacts')group('作品集',id,objects,arr=>grid(arr.map(artifact).join('')),6);
          else if(id==='discuss')group('讨论',id,debates,arr=>arr.map(discussion).join(''));
          else group(id==='research'?'延伸研究':channels[id],id,docs.filter(e=>e.id!==lead.id&&meta[e.id].channel===id),cards);
          if(id==='writing')group('观点',id,notes,arr=>grid(arr.map(point).join(''),'opinions'),2);
        }
      }else{
        if(docs.length)html+=(tab?subtitle('文章 · '+docs.length):'')+cards(docs);
        if(s==='artifacts'&&objects.length)html+=grid(objects.map(artifact).join(''));
        else group('作品集','artifacts',objects,arr=>grid(arr.map(artifact).join('')));
        group('观点','writing',notes,arr=>grid(arr.map(point).join(''),'opinions'));
        if(debates.length)html+=(!s?subtitle('讨论 · '+debates.length):'')+debates.map(discussion).join('');
      }
      if(classroomHit)html='<a class="classroom-result" href="../classroom/"><b>Miko AI Classroom · 猫岛小课堂 ↗</b><span>跟着 Michi 和 Koko 逛四站，学 AI、答题、集章。</span></a>'+html;
      $('matches').innerHTML=html||'<p class="no-results">没有符合条件的内容。试试别的关键词，或清除筛选。</p>';
    }
    function set(changes,replace=false){
      const u=new URL(location.href);
      for(const [k,v] of Object.entries(changes))v?u.searchParams.set(k,v):u.searchParams.delete(k);
      history[replace?'replaceState':'pushState']({browsed:true},'',u);sync();
    }
    function search(){set({q:q.value,trail:null},current().has('q'))}
    q.addEventListener('input',search);
    $('lookup').onsubmit=ev=>{ev.preventDefault();set({q:q.value.trim(),list:1,trail:null},true);q.blur()};
    $('fields').onclick=ev=>{
      const btn=ev.target.closest('button');
      if(btn)set({area:btn.getAttribute('aria-pressed')==='true'?'':btn.dataset.area,list:1});
    };
    fmt.onchange=()=>set({type:fmt.value,list:1});
    subject.onchange=()=>set({topic:subject.value,list:1});
    $('reset').onclick=()=>set({q:null,type:null,topic:null,area:null,list:1});
    $('question').onchange=()=>set({trail:Number($('question').value)+1},true);
    $('another').onclick=()=>set({trail:(Number($('question').value)+1)%journeys.length+1},true);
    addEventListener('popstate',sync);sync();
  });
})();
