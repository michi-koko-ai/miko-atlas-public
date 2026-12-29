(function classroom(){
  'use strict';
  const $=id=>document.getElementById(id);
  const icon=id=>`<svg aria-hidden="true"><use href="icons.svg#${id}"></use></svg>`;
  const stations={
    anime:{
      name:'动漫放映厅',category:'动漫',topic:'贪心解码',en:'Greedy decoding',
      source:['Hugging Face · Generation strategies','https://huggingface.co/docs/transformers/en/generation_strategies'],
      ask:'下一格，Koko 会说什么？',
      story:'Michi 给动画加字幕。每次只选眼下概率最高的一个文字片段，空格里会落下哪个字？',
      rounds:[
        ['夏天，我最爱吃西', ['瓜','米','餐'],[70,20,10]],
        ['今天，我最爱吃西', ['瓜','米','餐'],[20,25,55]]
      ],
      hint:'看看哪一条最长。这里每次只比较这一步的三个候选。',
      explain:'模型把文字拆成小片段，叫 token。贪心解码每次挑眼下概率最高的那一个，接上去再算下一步。眼下最可能的选择，不保证整句最好。',
      extra:'这里假设每个候选字恰好是一个 token。概率是演示数据，换了前文，排名也可以变。'
    },
    culture:{
      name:'夏祭神社',category:'文化',topic:'检索增强生成',en:'RAG',
      source:['Lewis 等 · Retrieval-Augmented Generation','https://arxiv.org/abs/2005.11401'],
      ask:'夏祭到底几点亮灯？',
      story:'Koko 找到了两张公告。她想告诉大家今年的亮灯时间，该把哪一张交给 AI 参考？',
      rounds:[
        ['去年 · 猫岛夏祭','18:30','今年 · 猫岛夏祭','19:00',1],
        ['今晚 · 更正公告','19:30','今晚 · 原定时间','19:00',0]
      ],
      hint:'两张公告都提到了夏祭。再看看日期，有没有更新的消息？',
      explain:'先从外面的资料里找证据，再让模型参考证据写回答，这叫检索增强生成。资料找旧了，回答也可能跟着错。',
      extra:'这里的猫岛和时间都是虚构的。真要出发，还要核对主办方和公告原文。'
    },
    food:{
      name:'拉面食堂',category:'美食',topic:'批处理',en:'Batching',
      source:['Ray Serve · Dynamic request batching','https://docs.ray.io/en/latest/serve/advanced-guides/dyn-req-batch.html'],
      ask:'五碗拉面，要煮几锅？',
      story:'五位客人同时点了相同的面。一锅能煮几碗，就先装几碗。Koko 最少要煮几锅？',
      rounds:[2,3],
      hint:'先把能装满的锅算完，剩下的面也得下锅。',
      explain:'把几份请求放在一起算，叫批处理。如果机器有余力，同一段时间里就可能多做几份。可是为了凑一批，先来的请求也可能多等。',
      extra:'这里数的是锅次。真实模型处理的长短不同，少一锅不一定按比例省时间。'
    },
    travel:{
      name:'海风电车',category:'旅行',topic:'工具调用',en:'Tool calling',
      source:['OpenAI · Function calling','https://developers.openai.com/api/docs/guides/function-calling'],
      ask:'下一班车，赶得上吗？',
      story:'Koko 走到车站要 5 分钟。她只让 AI 查下一班车，不买票。先做哪一步？',
      rounds:[
        [3,['直接买一张票','查实时发车牌'],1],
        [8,['查实时发车牌','沿用上次车次'],0]
      ],
      hint:'到站前先弄清还剩几分钟。选一个能拿到新消息、又不会扣钱的动作。',
      explain:'模型可以提出调用工具的请求，应用执行允许的查询，再把结果交给模型回答。查车次和买票是两个不同的动作。',
      extra:'这是猫岛模拟时刻表。只比较到站和发车时间，忽略进站排队，全程没有连接购票服务。'
    }
  };
  const order=Object.keys(stations);
  const storageKey='miko-atlas:classroom:stamps:v1';
  let persistent=true;
  function collected(){
    try{
      const data=JSON.parse(localStorage.getItem(storageKey)||'[]');
      return new Set(order.filter(id=>Array.isArray(data)&&data.includes(id)));
    }catch{persistent=false;return new Set()}
  }
  let stamps=collected();
  const modal=$('window'),body=$('window-body');
  let current='',round=0,episodes=[],dataReady=false,lastTrigger;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  function save(id){
    for(const other of collected())stamps.add(other);
    stamps.add(id);
    try{localStorage.setItem(storageKey,JSON.stringify([...stamps]))}catch{persistent=false}
    showProgress();
  }
  function showProgress(){
    $('total').textContent=stamps.size+'/4';
    document.querySelector('.passport').classList.toggle('complete',stamps.size===4);
    $('mini-stamps').innerHTML=order.map(id=>`<span aria-hidden="true" class="${id} ${stamps.has(id)?'earned':''}">${icon(id)}</span>`).join('');
    document.querySelectorAll('[data-station]').forEach(node=>{
      const id=node.dataset.station,has=stamps.has(id);
      node.classList.toggle('earned',has);
      const stat=node.querySelector('.done');
      if(stat)stat.innerHTML=icon(has?'tick':'arrow')+(has?'<span class="visually-hidden">已盖章</span>':'');
      else node.setAttribute('aria-label',`${stations[id].category} · ${stations[id].name}，${stations[id].topic}${has?'，已盖章':''}`);
    });
  }
  addEventListener('storage',e=>{
    if(e.key===storageKey){stamps=collected();showProgress();if(current==='passport')passport()}
  });
  function remaining(after){
    const start=order.indexOf(after);
    const route=order.slice(start+1).concat(order.slice(0,start+1));
    return route.find(id=>!stamps.has(id));
  }
  // Only public, canonical destinations may leave the island. Never use a URL as markup.
  const platforms={
    youtube:['YouTube',/^https:\/\/www\.youtube\.com\/(?:watch\?v=|shorts\/)[A-Za-z0-9_-]{11}$/],
    xiaohongshu:['小红书',/^https:\/\/www\.xiaohongshu\.com\/explore\/[0-9a-f]{24}$/],
    tiktok:['TikTok',/^https:\/\/www\.tiktok\.com\/@[A-Za-z0-9._]{1,32}\/video\/[0-9]{10,25}$/]
  };
  function validate(rows){
    if(!Array.isArray(rows))throw Error('bad directory');
    const ids=new Set(),urls=new Set();
    for(const e of rows){
      if(!e||!order.includes(e.station)||typeof e.id!=='string'||!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e.id)||ids.has(e.id)||
         ![e.title,e.summary].every(x=>typeof x==='string'&&x.trim())||!/^\d{4}-\d{2}-\d{2}$/.test(e.published)||
         !e.links||!Object.keys(e.links).length)throw Error('bad entry');
      ids.add(e.id);
      for(const [p,links] of Object.entries(e.links)){
        if(!Object.hasOwn(platforms,p)||!Array.isArray(links)||!links.length)throw Error('bad platform');
        for(const u of links){
          if(typeof u!=='string'||u.trim()!==u||!platforms[p][1].test(u)||urls.has(u))throw Error('bad link');
          urls.add(u);
        }
      }
    }
    return rows.sort((a,b)=>b.published.localeCompare(a.published));
  }
  function linkButtons(entry){
    const group=document.createElement('div');
    group.className='watch';
    for(const key of Object.keys(platforms)){
      const links=entry.links[key]||[];
      links.forEach((url,i)=>{
        const a=document.createElement('a');
        const text=platforms[key][0]+(links.length>1?' '+(i+1)+'/'+links.length:'');
        a.href=url;a.rel='noopener noreferrer';a.target='_blank';a.className=key;
        a.setAttribute('aria-label',entry.title+' · '+text+'（新窗口）');
        a.innerHTML=icon('play');a.append(text);
        a.addEventListener('click',()=>{
          a.classList.add('playing');
          setTimeout(()=>a.classList.remove('playing'),580);
        });
        group.append(a);
      });
    }
    return group;
  }
  function card(entry,compact=false){
    const article=document.createElement('article'),station=stations[entry.station];
    article.className='episode '+entry.station;
    if(!compact)article.id='episode-'+entry.id;
    article.innerHTML='<div class="episode-head"><small></small><time></time></div><h4></h4><p></p>';
    const tag=article.querySelector('small');
    tag.innerHTML=icon(entry.station);
    tag.append(station.category+' · '+station.name);
    article.querySelector('time').textContent=entry.published;
    article.querySelector('h4').textContent=entry.title;
    article.querySelector('p').textContent=entry.summary;
    article.append(linkButtons(entry));
    return article;
  }
  let filter='all';
  function directory(){
    const q=$('search').value.trim().toLowerCase().split(/\s+/);
    function match(id,...words){
      const s=stations[id];
      const corpus=[s.name,s.category,s.topic,s.en,...words].join(' ').toLowerCase();
      return (filter==='all'||filter===id)&&q.every(word=>corpus.includes(word));
    }
    for(const button of document.querySelectorAll('[data-filter]'))button.setAttribute('aria-pressed',String(filter===button.dataset.filter));
    const list=episodes.filter(e=>match(e.station,e.title,e.summary));
    $('episodes').replaceChildren(...list.map(e=>card(e)));
    $('videos').hidden=!list.length;
    $('video-count').textContent=list.length+' 集';
    let count=0;
    for(const a of document.querySelectorAll('.lesson')){
      const id=a.dataset.station;
      a.hidden=!match(id,stations[id].ask);
      if(!a.hidden)count++;
    }
    $('exercises').hidden=!count;
    $('exercise-count').textContent=count+' 站';
    $('filterbar').hidden=false;
    $('screening-note').hidden=!dataReady||episodes.length>0||!count;
    if(!dataReady)return;
    $('notice').replaceChildren();
    if(!list.length&&!count){
      $('notice').append('没找到这道题。');
      const reset=document.createElement('button');
      reset.textContent='看全部课程';
      reset.onclick=()=>{filter='all';$('search').value='';directory();$('search').focus()};
      $('notice').append(reset);
    }
  }
  $('categories').onclick=e=>{
    const btn=e.target.closest('[data-filter]');
    if(btn){filter=btn.dataset.filter;directory()}
  };
  $('search').addEventListener('input',directory);
  async function fetchVideos(){
    try{
      const result=await fetch('./episodes.json',{cache:'no-cache',credentials:'omit'});
      if(!result.ok)throw Error('unavailable');
      episodes=validate(await result.json());dataReady=true;directory();
      if(order.includes(current))localVideos(current);
      if(location.hash.startsWith('#episode-'))$(location.hash.slice(1))?.scrollIntoView();
    }catch{
      $('notice').textContent='视频目录暂时没载入，岛上的四道互动题仍然可以玩。';
      const retry=document.createElement('button');retry.textContent='重新载入';
      retry.onclick=fetchVideos;$('notice').append(' ',retry);
    }
  }
  function localVideos(id){
    const node=$('local-videos');
    if(!node)return;
    const list=episodes.filter(e=>e.station===id);
    node.replaceChildren();
    if(!list.length)return;
    const heading=document.createElement('h3');heading.textContent='本站动画 · '+list.length+' 集';
    node.append(heading,card(list[0],true));
    if(list.length>1){
      const view=document.createElement('button');view.className='link';view.textContent='查看本站全部动画 →';
      view.onclick=()=>{
        $('search').value='';filter=id;directory();
        history.replaceState(null,'','#courses');modal.close();$('courses').focus();$('courses').scrollIntoView();
      };
      node.append(view);
    }
  }
  // The choices and stage illustrations below are authored examples, independent of the video index.
  function puzzle(id,r){
    const item=stations[id].rounds[r];
    if(id==='anime'){
      const [phrase,words,scores]=item;
      const right=scores.indexOf(Math.max(...scores));
      return {
        stage:`<p class="line">「${phrase}<b id="blank">？</b>」</p>
          <div class="odds">${words.map((word,i)=>`<span>${word}</span><meter min="0" max="100" value="${scores[i]}" aria-label="${word}的示例概率"></meter><b>${scores[i]}%</b>`).join('')}</div>`,
        choices:words,right,answer:`这一格填「${words[right]}」，它的示例概率是 ${scores[right]}%。`,
        reveal:()=>{$('blank').textContent=words[right]}
      };
    }
    if(id==='culture'){
      const [left,t1,right,t2,idx]=item;
      return {
        stage:`<div class="posters"><div>${left}<b>${t1}</b></div><div>${right}<b>${t2}</b></div></div>`,
        choices:['左边这张','右边这张'],right:idx,
        answer:idx?'今年是 19:00 点灯。去年的公告已经过期了。':'改到 19:30 了。更正公告覆盖了同一天的旧安排。',
        reveal:()=>body.querySelector('.posters').children[idx].classList.add('picked')
      };
    }
    if(id==='food'){
      const bowls=n=>Array.from({length:n},()=>icon('food')).join('');
      const parts=[];for(let i=0;i<5;i+=item)parts.push(Math.min(5-i,item));
      return {
        stage:`<p>一锅最多 <b>${item}</b> 碗</p><div class="bowls">${bowls(5)}</div>`,
        choices:['2 锅','3 锅','5 锅'],right:item===2?1:0,
        answer:`${parts.join(' ＋ ')} ＝ 5。一共煮 ${parts.length} 锅，每碗面都有着落。`,
        reveal:()=>{body.querySelector('.bowls').innerHTML=parts.map(n=>`<span>${bowls(n)}</span>`).join('')}
      };
    }
    const [wait,choices,right]=item;
    return {
      stage:`<div class="rail"><small>猫岛站　→　灯塔站</small><b>现在 14:00</b><span id="depart">下班车　--:--</span></div>`,
      choices,right,answer:wait<5?'14:03 就发车，Koko 要到 14:05 才能到。别跑啦，等下一班！':'14:08 发车。Koko 14:05 到，还剩 3 分钟！',
      reveal:()=>{$('depart').textContent='下班车　14:0'+wait}
    };
  }
  function play(id,r=0){
    round=r;
    const s=stations[id],q=puzzle(id,r);
    modal.className=id;
    body.innerHTML=`
      <section class="lab">
        <div class="ticket"><span class="seal">${icon(id)}</span><span>${s.category} · ${s.name}</span></div>
        <h2 id="window-title">${s.ask}</h2>
        <p class="story">${s.story}</p>
        <div class="stage">${q.stage}</div>
        <div class="choices" role="group" aria-label="选择答案">${q.choices.map((word,i)=>`<button data-choice="${i}">${word}</button>`).join('')}</div>
        <div id="answer" aria-live="polite" aria-atomic="true"></div>
        <div class="result-foot">
          <a class="source" href="${s.source[1]}" target="_blank" rel="noopener noreferrer">原理出处 · ${s.source[0]} ↗</a>
          <button class="link change">换个条件 ↻</button>
        </div>
        <div id="local-videos"></div>
      </section>`;
    localVideos(id);
    const buttons=[...body.querySelectorAll('[data-choice]')];
    let solved=false;
    buttons.forEach((btn,i)=>btn.onclick=()=>{
      if(solved)return;
      if(i!==q.right){
        buttons.forEach(b=>b.classList.toggle('miss',b===btn));
        $('answer').innerHTML=`<p class="hint">Koko 想再试一次。${s.hint}</p>`;
        return;
      }
      solved=true;
      const fresh=!stamps.has(id);
      save(id);q.reveal();
      buttons.forEach(b=>{b.classList.remove('miss');b.setAttribute('aria-disabled','true')});
      btn.classList.add('correct');btn.insertAdjacentHTML('afterbegin',icon('tick'));
      const next=remaining(id);
      $('answer').innerHTML=`
        <div class="explain">
          <div class="imprint"><span class="round-stamp">${icon(id)}</span>${fresh?'盖章成功':'答对啦'}　${stamps.size}/4</div>
          <b>${q.answer}</b>
          <h3>${s.topic} <span>${s.en}</span></h3>
          <p>${s.explain}</p>
          <p class="faint">${s.extra}</p>
        </div>
        <div class="actions">
          <button class="link" data-open="passport">我的集章册</button>
          <button class="action" data-open="${next||'postcard'}">${next?'去'+stations[next].name:'拆开明信片'}${icon('arrow')}</button>
        </div>`;
      requestAnimationFrame(()=>{
        if(!modal.open||!$('answer'))return;
        if($('answer').getBoundingClientRect().bottom>modal.getBoundingClientRect().bottom-18){
          modal.scrollTo({top:Math.max(0,$('answer').offsetTop-90),behavior:reduced.matches?'instant':'smooth'});
        }
      });
    });
    body.querySelector('.change').onclick=()=>{
      play(id,1-round);
      modal.scrollTop=0;
      body.querySelector('[data-choice]').focus({preventScroll:true});
    };
  }
  function passport(){
    modal.className='book';
    const done=stamps.size===4;
    body.innerHTML=`
      <section class="lab">
        <span class="upper">${icon('passport')} MIKO ISLAND</span>
        <h2 id="window-title">猫岛集章册 <small>${stamps.size} / 4</small></h2>
        <p class="story">${done?'四站都到过了。Michi 和 Koko 在海边等你！':'挑一个站点，答对一道题，就能盖上当地的印章。'}</p>
        <div class="stamps">${order.map(id=>{
          const have=stamps.has(id);
          return `<button class="${id} ${have?'earned':''}" data-open="${id}">
            <span class="round-stamp">${icon(id)}</span><b>${stations[id].name}</b>
            <span>${have?'已盖章 · 再玩':'去盖章 →'}</span></button>`;
        }).join('')}</div>
        ${done?`<button class="action full" data-open="postcard">拆开花火夜明信片 ${icon('arrow')}</button>`:`<p class="gift">再集 ${4-stamps.size} 枚章，就能拆开双猫的明信片。</p>`}
        <p class="privacy">${persistent?'印章只存在当前浏览器里，清除网站数据后会消失。':'浏览器未开放本地存储，此次印章只保留到页面关闭或刷新。'}</p>
      </section>`;
  }
  function postcard(){
    modal.className='postcard';
    body.innerHTML=`
      <figure><img src="hanabi.webp" width="1536" height="1024" alt="夜色里的小岛上，Michi 和 Koko 守着盖满章的小册子，海湾上空盛放着金色的烟花。">
      <figcaption><span class="upper">${icon('paw')} MIKO ISLAND　·　4 / 4</span>
        <h2 id="window-title">给一起走过猫岛的你</h2>
        <p>「猜下一句，找新公告，分锅煮面，再查一班车……」</p>
        <p>「嘘，Michi，最后一朵花火开了！」</p>
        <div class="actions"><button class="link" data-open="passport">翻看印章</button>
          <a class="action" href="hanabi.webp" download="Miko-Island-Hanabi.webp">收藏明信片 ↓</a>
        </div></figcaption></figure>`;
  }
  const isPanel=key=>order.includes(key)||key==='passport'||key==='postcard';
  function renderRoute(){
    let key=location.hash.slice(1);
    if(!isPanel(key)){
      current='';
      if(modal.open)modal.close();
      return;
    }
    if(key==='postcard'&&stamps.size<4){
      key='passport';history.replaceState(history.state,'','#passport');
    }
    current=key;
    if(key==='passport')passport();
    else if(key==='postcard')postcard();
    else play(key);
    if(!modal.open)modal.showModal();
    modal.scrollTop=0;
    modal.querySelector('.close').focus({preventScroll:true});
  }
  function open(key,trigger){
    if(!isPanel(key))return;
    if(!modal.open){
      lastTrigger=trigger;
      history.pushState({classroom:true},'','#'+key);
    }else history.replaceState(history.state,'','#'+key);
    renderRoute();
  }
  document.addEventListener('click',event=>{
    if(event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
    const link=event.target.closest('[data-open]');
    if(link){event.preventDefault();open(link.dataset.open,link)}
  });
  modal.addEventListener('click',event=>{
    if(event.target!==modal)return;
    const bounds=modal.getBoundingClientRect();
    if(event.clientX<bounds.left||event.clientY<bounds.top||event.clientX>bounds.right||event.clientY>bounds.bottom)modal.close();
  });
  modal.addEventListener('close',()=>{
    if(modal.open)return;
    current='';
    if(isPanel(location.hash.slice(1))){
      if(history.state?.classroom)history.back();
      else history.replaceState(null,'',location.pathname+location.search);
    }
    if(lastTrigger?.isConnected)lastTrigger.focus({preventScroll:true});
    lastTrigger=null;
  });
  $('random').onclick=()=>{
    if($('random').classList.contains('rolling'))return;
    const unseen=order.filter(k=>!stamps.has(k));
    const pool=unseen.length?unseen:order;
    const id=pool[Math.floor(Math.random()*pool.length)];
    $('random').classList.add('rolling');
    setTimeout(()=>{
      $('random').classList.remove('rolling');
      if(!modal.open)open(id,$('random'));
    },reduced.matches?0:330);
  };
  addEventListener('hashchange',renderRoute);
  showProgress();directory();renderRoute();fetchVideos();
})();
