'use strict';
document.addEventListener('atlas:ready', () => {
  const { entries, href, kind, match, related, why:connect } = window.Atlas;
  const $ = id => document.getElementById(id);
  const escape = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  const places = {
    ai: ['AI 基础', 70, 80, 'FOUNDATIONS'],
    inference: ['模型推理', 260, 80, 'INFERENCE'],
    agents: ['智能体', 450, 80, 'AGENTS'],
    memory: ['记忆与上下文', 450, 186, 'MEMORY'],
    eval: ['评测与安全', 260, 186, 'EVALUATION'],
    hci: ['人机交互', 70, 186, 'INTERACTION']
  };
  const routes = {
    A: {
      name: '海岸环线', color: '#c04b25', question:'AI 怎么做事？',
      rail:'M70 80 H450 Q493 80 493 123 V143 Q493 186 450 186 H70 Q27 186 27 143 V123 Q27 80 70 80 Z',
      stops: [
        ['ai','2026-12-07-swe-pretrain-field-notes','把一个修复任务交给 AI，先来看它是怎么学会改代码的。学完之后，收到你的请求时又会发生什么？'],
        ['inference','2026-12-08-vineer-inference-six-cards','模型读入问题、逐个生成词元。要把一段答案变成一次真正的代码修改，还得让它动手操作工具。'],
        ['agents','2026-12-24-lex-507-agent-harness','代码写出来了，测试没过，智能体就得再试一次。上一次为什么失败，它还记得吗？'],
        ['memory','2025-10-13-reasoningbank','把过去的失败写成下次能用的策略，能少走多少弯路？给它一组可以反复测试的任务，才好判断。'],
        ['eval','2026-12-21-google-harbor-sandbox-evals','让智能体在隔离环境里跑任务，检查它实际改了什么。自动测试没覆盖的地方，哪些需要人来判断？'],
        ['hci','2026-12-20-lain-engineering-judgment','当工具替你完成更多步骤，人的判断会移向哪里？带着这个问题回到起点，看看训练样本里藏着谁的选择。']
      ]
    },
    B: {
      name:'潮汐线', color:'#007b73', question:'何时该开口？',
      rail:'M450 186 V80 L408 122 Q397 133 381 133 H139 Q123 133 112 144 L70 186',
      stops:[
        ['memory','2026-12-02-hatchery-agent-memory-notes','你曾说过“有票再叫我”。一个月后，这句话还算数吗？先从旧对话里找出能支持这份委托的证据。'],
        ['agents','2026-12-22-123dghas-resident-agent','接到委托后，后台得替你留意变化。能持续运行是一回事，什么时候值得打断你，又是另一回事。'],
        ['hci','2026-12-25-proactive-agent-ticket-watch','一张票从缺货变成有货，再变成只剩一张。哪次变化值得叫醒你？试着给自己的提醒写一条规则。']
      ]
    },
    C: {
      name:'灯塔线', color:'#7554a8', question:'谁来踩刹车？',
      rail:'M70 80 V186 L114 161 H224 Q236 161 242 169 L260 186',
      stops:[
        ['ai','2026-12-26-miko-lex-506','如果 AI 也能研究下一代 AI，谁有能力让它停下？从这场播客里的推演出发，辨认哪些决定仍由人做。'],
        ['hci','2026-12-10-horvitz-mixed-initiative','不行动、先问人、直接做。把一次决策拆成三个选项，再想想，谁来规定系统必须停下来等回复？'],
        ['eval','2026-12-22-anthropic-speed-limit','如果把“等一下”变成明确的等待期，审查者会多出什么机会？对照起点的播客，判断它能拦住哪一步。']
      ]
    }
  };
  const codes = Object.keys(routes);
  const sorted = [...entries].sort((a,b) => (b.sharedAt || '').localeCompare(a.sharedAt || ''));
  const byStation = Object.fromEntries(Object.keys(places).map(key => [key, sorted.filter(e => e.section === key)]));
  const idx = (k,stop) => routes[k].stops.findIndex(s => s[0] === stop);
  const number = n => String(n).padStart(2,'0');
  const off = matchMedia('(prefers-reduced-motion: reduce)');
  let line, current;
  const tokens = [...new Set(sorted.map(kind))];
  $('stats').textContent = entries.length + ' 篇阅读笔记　·　6 座车站　·　3 条线路';
  for (const [id,[title]] of Object.entries(places)) $('section').add(new Option(title,id));
  for (const t of tokens) $('type').add(new Option(t,t));
  function choose(k, stop, focusMap = false) {
    line = k;
    current = stop;
    $('section').value = stop;
    $('type').value = '';
    $('query').value = '';
    const {color, stops, name} = routes[k];
    const pos = idx(k,stop);
    const [,selected,why] = stops[pos];
    const pick = entries.find(e => e.id === selected && e.section === stop) || byStation[stop][0];
    $('tour').style.setProperty('--accent',color);
    $('routes').innerHTML = codes.map(c => {
      const {name,color,question} = routes[c];
      return '<button class="route" data-line="'+c+'" aria-pressed="'+(k === c)+'" style="--rail:'+color+'"><span class="tag">'+c+'</span><span>'+name+'<small>'+question+'</small></span></button>';
    }).join('');
    $('tracks').innerHTML = [...codes.filter(c => c !== k),k].map(c => {
      const {rail,color} = routes[c];
      return '<g data-line="'+c+'" opacity="'+(c === k ? 1 : .53)+'"><path d="'+rail+'" stroke="#fffdf3" stroke-width="12"/><path class="track" d="'+rail+'" stroke="'+color+'"/>'+(c === k ? '<path class="dots" stroke="#fff" stroke-dasharray="2 18" stroke-width="2.5" d="'+rail+'"/>' : '')+'</g>';
    }).join('');
    if (!off.matches) {
      $('tracks').insertAdjacentHTML('beforeend',
        '<g pointer-events="none" aria-hidden="true"><animateMotion path="'+routes[k].rail+'" dur="'+(k==='A'?16:10)+'s" repeatCount="indefinite"/>'+
        '<g stroke="#173d4c" stroke-width="1.6"><circle cx="-8" r="2.7" fill="#173d4c"/><circle cx="8" r="2.7" fill="#173d4c"/>'+
        '<path d="M0-17l-4-4 4-4 4 4Z" fill="#fff9d9"/><rect x="-15" y="-17" width="30" height="16" rx="4" fill="'+color+'"/>'+
        '<path fill="#ffefc3" stroke="none" d="M-12-14h6v6h-6ZM-3-14h6v6h-6ZM6-14h6v6H6Z"/><path d="M-14-5H14" stroke="#fff0ca" stroke-width="1"/></g></g>');
    }
    $('stops').innerHTML = Object.entries(places).map(([id,[title,x,y]]) => {
      const n=idx(k,id), card=n < 0 ? 'A'+number(idx('A',id)+1) : k+number(n+1);
      const count=byStation[id].length + ' 篇';
      const top = y < 100;
      return '<g role="button" tabindex="0" class="station" text-anchor="middle" data-place="'+id+'" aria-pressed="'+(id===stop)+'" aria-label="'+title+'，'+count+'，'+(n<0?'换乘海岸环线':name)+card+'" transform="translate('+x+' '+y+')">'+
        '<rect x="-64" y="'+(top?-79:-24)+'" width="128" height="103" fill="transparent"/><circle class="halo" r="26"/><circle class="disc" r="19"/><text class="code" y="5">'+card+'</text>'+
        '<text y="'+(top?-54:46)+'">'+title+'</text><text class="count" y="'+(top?-32:68)+'">'+count+'</text></g>';
    }).join('');
    const others = codes.filter(c => c !== k && idx(c,stop) !== -1);
    const extra = related(pick,10).find(e=>e.section!==stop);
    const companion = extra ? '<a class="bridge" href="'+escape(href(extra))+'"><small>跨站联读 · '+places[extra.section][0]+'　/　'+escape(connect(pick,extra))+'</small><b>'+escape(extra.title)+' →</b></a>' : '';
    const transfers = others.length ? '换乘 '+others.map(c => '<button data-line="'+c+'" data-transfer style="--rail:'+routes[c].color+'"><span class="tag">'+c+'</span>'+routes[c].name+'</button>').join('') : '本线专属站';
    const previous = stops[(pos + stops.length - 1) % stops.length][0];
    const next = stops[(pos + 1) % stops.length][0];
    const origin = k !== 'A' && pos === 0;
    const terminal = k !== 'A' && pos === stops.length-1;
    const first = origin ? '<button data-line="A" data-transfer><small>换乘</small>← 海岸环线</button>' : '<button data-place="'+previous+'"><small>上一站</small>← '+places[previous][0]+'</button>';
    $('ticket').innerHTML =
      '<div class="stamp"><span class="station-id">'+k+number(pos+1)+'</span><h2>'+places[stop][0]+'<small>'+places[stop][3]+'</small></h2><span class="serial">'+name+' · '+(pos+1)+'/'+stops.length+'</span></div>'+
      '<div class="ride-copy"><p>'+why+'</p><a class="pick" href="'+escape(href(pick))+'"><span class="meta">本站选读　/　'+escape(kind(pick))+'</span><b>'+escape(pick.title)+'</b></a>'+
      '<div class="transfer">'+transfers+'<a href="#library" id="here">本站全部 '+byStation[stop].length+' 篇 ↓</a></div>'+companion+'</div>'+
      '<div class="ride">'+first+'<button data-place="'+next+'"><small>'+(terminal?'回到起点':'下一站')+'</small>'+places[next][0]+' →</button></div>';
    renderList();
    if(focusMap) document.querySelector('[data-place="'+stop+'"]').focus({preventScroll:true});
  }
  function renderList() {
    const query = $('query').value.trim();
    const section = $('section').value;
    const type = $('type').value;
    const list = sorted.filter(e => {
      if ((section && section !== e.section) || (type && type !== kind(e))) return false;
      return !query || match(e,query) || e.topic?.toLowerCase().includes(query.toLowerCase());
    });
    $('heading').textContent = (section ? places[section][0] : '沿线读物') + ' · ' + list.length;
    $('shelf').innerHTML = list.map((e,i) => '<a class="row" href="'+escape(href(e))+'"><span class="number">'+String(i+1).padStart(3,'0')+'</span><span class="item"><small>'+escape([places[e.section]?.[0] || e.section,kind(e),e.source,e.sharedAt].filter(Boolean).join('　·　'))+'</small><b>'+escape(e.title)+'</b></span><span class="arrow">→</span></a>').join('') || '<div class="empty">没找到符合条件的读物。<button id="reset">查看全部 '+entries.length+' 篇</button></div>';
    $('reset')?.addEventListener('click',reset);
    try { history.replaceState({line,current,q:$('query').value, section, type},''); } catch {}
  }
  function reset(){
    $('query').value = $('type').value = $('section').value = '';
    renderList();
  }
  $('all').onclick = () => { reset(); $('query').focus({preventScroll:true}); };
  $('query').addEventListener('input', renderList);
  for (const id of ['section','type']) $(id).addEventListener('change',renderList);
  $('tour').addEventListener('click', e => {
    if (e.target.closest('#here')) {
      $('section').value = current;
      $('query').value = $('type').value = '';
      renderList();
      return;
    }
    const hit = e.target.closest('[data-place],[data-line]');
    if (!hit) return;
    const {place,line:k} = hit.dataset;
    const focusMap = e.detail === 0 && hit.classList.contains('station');
    if (k) choose(k,hit.hasAttribute('data-transfer') ? current : routes[k].stops[0][0]);
    else choose(idx(line,place)<0?'A':line,place,focusMap);
    if (!focusMap && e.detail === 0) {
      const elem = hit.matches('.route') ? document.querySelector('.route[aria-pressed="true"]') : document.querySelector('.pick');
      elem.focus({preventScroll:true});
    }
    if (matchMedia('(max-width:800px)').matches && $('ticket').getBoundingClientRect().bottom > innerHeight) {
      $('ticket').scrollIntoView({behavior:off.matches?'instant':'smooth',block:'nearest'});
    }
  });
  $('stops').addEventListener('keydown',e=>{
    if (e.key==='Enter'||e.key===' ') {
      e.preventDefault();
      e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}));
    }
  });
  const state = history.state;
  if (state && codes.includes(state.line) && idx(state.line,state.current) >= 0) {
    choose(state.line,state.current);
    $('query').value = state.q || '';
    $('section').value = state.section || '';
    $('type').value = state.type || '';
    renderList();
  } else choose('A','ai');
});
