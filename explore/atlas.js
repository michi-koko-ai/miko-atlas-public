/* A shared catalogue for all five exhibits. No account, cookies or local state. */
(()=>{
  const base = new URL(".",document.currentScript.src);
  const kinds = {x:"X 帖",blog:"文章",paper:"论文",note:"笔记",repo:"开源项目",podcast:"播客",essay:"随笔",talk:"演讲",course:"课程",link:"资料",video:"视频",book:"书籍"};
  const escape = v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const mode = location.pathname.split('/').pop().replace('.html','');
  const modes = {stars:"星图观测台",train:"知识环线",library:"记忆图书馆",isles:"浮空群岛",manga:"漫画编辑部",podcasts:"播客书架"};
  const from = mode==='read'?new URLSearchParams(location.search).get('from'):location.pathname.endsWith('/podcasts/')?'podcasts':mode;
  const back = Object.hasOwn(modes,from)?(from==='podcasts'?'../podcasts/':'./'+from+'.html'):'./';
  // Keep each scene addressable. Switching never needs to return to the gallery.
  const themes = [
    ['stars','星图','#a6dcff'], ['train','环线','#ffb19a'],
    ['library','图书馆','#ffe3a5'], ['isles','群岛','#92efe0'], ['manga','漫画','#ffaaba']
  ];
  function addThemeNav() {
    const active=themes.findIndex(([id])=>id===from);
    const next=themes[(active+1)%themes.length][0];
    const target=id=>new URL(id+'.html',base).href;
    const nav=document.createElement('nav');
    nav.id='theme-nav';
    nav.setAttribute('aria-label','切换阅读主题');
    nav.dataset.view=active<0?'reading':from;
    const choices=themes.map(([id,short,color],i)=>
      `<a href="${target(id)}" data-theme="${id}" aria-label="${modes[id]}" title="${modes[id]}"${i===active?' aria-current="page"':''}>
         <span class="tn-star" style="--star:${color}" aria-hidden="true">✦</span>
         <span class="tn-long">${modes[id]}</span><span class="tn-short">${short}</span>
       </a>`).join('');
    nav.innerHTML=`<div class="tn-wrap">
      <a href="${base.href}" class="tn-gallery" aria-label="回到 Miko Atlas 首页">
        <span class="tn-grid" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
        <span class="tn-long">Miko Atlas</span><span class="tn-short">首页</span>
      </a>
      <div class="tn-choices">${choices}</div>
      <a class="tn-next" href="${target(next)}" title="${modes[next]}" aria-label="下一个主题，${modes[next]}">
        <span>下一个<span class="tn-dest"> · ${modes[next]}</span></span><i aria-hidden="true">→</i>
      </a>
    </div>`;
    document.body.prepend(nav);
  }
  if(document.querySelector('link[data-theme-switcher]')) addThemeNav();
  const href = e=>new URL('read.html?id='+encodeURIComponent(e.id)+(Object.hasOwn(modes,from)?'&from='+from:''),base).href;
  const kind = e=>kinds[e.type]||"资料";
  const routes = [
    ["代码写完，谁来验收？",["lex-507-agent-harness","unhobbling-harnesses","google-harbor-sandbox-evals","anthropic-aligning-claude"],["从播客里的交付难题，追到工具如何影响编程。","改了工具，怎样在沙箱里验证效果？","从一次任务的结果，再看长期的行为是否可靠。"]],
    ["谁能按下暂停键？",["miko-lex-506","openai-eim1-goal-drift","anthropic-aligning-claude"],["从嘉宾的未来推演，回到实验里能观察的目标偏移。","发现偏移后，看看训练和评测能做什么。"]],
    ["记住以后，怎么想起？",["agent-memory-deep-research","memorax-w1-memory-writer","hatchery-retrieval-at-test-time","proactive-agent-ticket-watch"],["先把记忆拆成写入与检索，看看写入器学到了什么。","写进去了，换个问题还找得到吗？","检索到旧偏好后，什么时候值得打断你？"]],
    ["队友越多，完成得越快吗？",["noam-brown-agents-zh","anthropic-multi-agent-research","mast","google-harbor-sandbox-evals"],["从并行的条件，走进一个真的并行搜索系统。","分工以后，再看任务会在哪一步失手。","怎样复现实验，检验分工是否真的有效？"]],
    ["一句话要花多少钱？",["attention-3blue1brown","heman10x-speculative-decoding","claude-auto-model-router","baseten-inference-final-market"],["读懂一次注意力运算，再看如何少等几个解码步骤。","单个模型提速之外，还可以为请求挑模型。","从一次路由选择，算到整个平台的成本。"]],
    ["什么时候该打扰我？",["shijie-minimax-bunny","proactive-agent-ticket-watch","hatchery-retrieval-at-test-time"],["把对注意力的考量放进一个具体的抢票任务。","判断通知是否有用，还需要找回之前的条件。"]]
  ];
  function start(data){
    const {entries,sections,tags}=data;
    const label=id=>tags.find(t=>t.id===id||t.aliases?.includes(id))?.zh||id;
    const section=e=>sections.find(s=>s.id===e.section)?.name||"其他";
    const curated=new Map();
    const journeys=routes.map(([title,slugs,notes])=>{
      let items=slugs.map(s=>entries.find(e=>e.id.slice(11)===s));
      for(let i=1;i<items.length;i++)if(items[i-1]&&items[i])curated.set(items[i-1].id+'>'+items[i].id,notes[i-1]);
      return {title,items:items.filter(Boolean),notes};
    });
    const freq=new Map(tags.map(t=>[t.id,entries.filter(e=>e.tags.includes(t.id)).length]));
    const shared=(a,b)=>a.tags.filter(t=>b.tags.includes(t)).sort((x,y)=>freq.get(x)-freq.get(y));
    const path=(a,b)=>curated.get(a.id+'>'+b.id);
    const why=(a,b)=>path(a,b)|| (shared(a,b).length?'共同线索 · '+shared(a,b).slice(0,2).map(label).join(' / '):a.section===b.section?'同一主题 · '+section(a):'延伸阅读 · '+section(b));
    function related(a,limit=4){
      return entries.filter(b=>a.id!==b.id&&a.url!==b.url).map(b=>{
        const common=shared(a,b);
        const score=(path(a,b)?100:0)+common.reduce((s,k)=>s+2+6/Math.sqrt(freq.get(k)||1),0)+(a.section===b.section?1:0)+(a.section!==b.section&&common.length?1.4:0);
        return {b,score};
      }).sort((x,y)=>y.score-x.score||y.b.sharedAt.localeCompare(x.b.sharedAt)).slice(0,limit).map(x=>x.b);
    }
    const match=(e,q)=>q.trim().toLowerCase().split(/\s+/).every(word=>[e.title,e.source,e.summary,kind(e),section(e),e.sharedAt,...e.tags,...e.tags.map(label),...e.keywords||[]].join(" ").toLowerCase().includes(word));
    window.Atlas={...data,related,href,open:e=>location.assign(href(e)),kind,section,label,why,shared,escape,match,journeys,back,from,modes};
    // Relative references in the catalogue resolve from the parent article.
    const ed=data.edition;
    if(ed){
      const byId=new Map(entries.map(e=>[e.id,e]));
      const folder=e=>new URL('../content/pages/'+e.id+'/',base);
      const target=(e,path)=>new URL(path,folder(e)).href;
      const resolve=e=>ed.destinations[e.id]?target(e,ed.destinations[e.id]):
        e.doc||e.onepage?folder(e).href:href(e);
      const insights=Object.entries(data.insights).flatMap(([area,rows])=>
        rows.filter(x=>x.status!=='退役').map(x=>({...x,area}))).sort((a,b)=>b.date.localeCompare(a.date));
      Object.assign(window.Atlas,{byId,target,resolve,points:insights});
    }
    document.dispatchEvent(new Event('atlas:ready'));
  }
  // Cached catalogue data may arrive before the other deferred scripts run.
  // Wait for their listeners as well as the data before announcing readiness.
  const viewsReady = new Promise(resolve=>document.addEventListener('DOMContentLoaded',resolve,{once:true}));
  const catalogue = fetch(new URL('../dist/entries.json?v=atlas4',base),{cache:'no-cache'}).then(r=>{
    if(!r.ok)throw new Error(r.status);
    return r.json();
  });
  Promise.all([catalogue,viewsReady]).then(([data])=>start(data)).catch(()=>{
    const p=document.createElement("p");p.style="position:fixed;inset:15% 8% auto;background:#fffbe9;color:#193051;z-index:999;padding:24px;border-radius:12px";
    p.innerHTML='目录加载中断了。 <a href="">重新加载</a>　<a href="../dist/sea.html">打开完整目录 →</a>';document.body.prepend(p);
  });
})();
