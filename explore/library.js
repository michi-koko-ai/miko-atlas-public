'use strict'
function startLibrary() {
  const { entries, sections, href, related, kind, label:tagLabel, why } = window.Atlas
  const byId = id => document.getElementById(id)
  const books = {
    ai: ['AI 基础', '#355c58', 'I'],
    inference: ['推理系统', '#92462b', 'II'],
    agents: ['智能体', '#25486a', 'III'],
    memory: ['记忆与上下文', '#67435f', 'IV'],
    eval: ['评测与安全', '#386046', 'V'],
    hci: ['人机交互', '#8d3933', 'VI']
  }
  const label = id => books[id]?.[0] || sections.find(s => s.id === id)?.name || id
  const escape = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
  const mobile = matchMedia('(max-width: 740px)')
  const booksFor = section => entries.filter(e => e.section === section).length
  const types = [...new Map(entries.map(e => [e.type,kind(e)])).entries()]
  const words = [...entries].sort((a, b) => b.id.localeCompare(a.id)).map(e => ({
    e, text:[e.title, e.source, e.summary, e.topic, kind(e), label(e.section), e.id,
      ...(e.insights || []), ...(e.tags || []), ...(e.tags || []).map(tagLabel), ...(e.keywords || [])].join(' ').toLowerCase()
  }))
  const query = byId('query'), topic = byId('topic'), type = byId('type')
  const leaf = byId('leaf'), titles = byId('titles')
  const route = (params = {}) => {
    const search = new URLSearchParams(Object.entries(params).filter(([,v]) => v))
    return '#catalog' + (search.toString() ? '?' + search : '')
  }
  const readFilters = () => ({ topic:topic.value, type:type.value, q:query.value })
  const arrow = '<svg aria-hidden="true"><use href="#arrow"/></svg>'
  byId('intro').textContent = `${entries.length} 份 AI 精读与笔记，装订成${sections.length === 6 ? '六' : sections.length}册。`
  byId('podcasts').textContent = `播客 · ${entries.filter(e=>e.type==='podcast').length}`
  byId('shelf').innerHTML = sections.map((s, i) => {
    const [name, color, numeral] = books[s.id] || [s.name,'#5e402a',i+1]
    topic.add(new Option(name,s.id))
    return `<a class="volume" href="${route({topic:s.id})}" style="--cover:${color};--n:${i}">
      <div class="foil">
        <span class="volNo">VOL. ${numeral}</span>
        <img alt="" src="../dist/img/ph-${escape(s.id)}.webp">
        <strong>${escape(name)}</strong><span class="qty">${booksFor(s.id)} 篇</span>
      </div>
    </a>`
  }).join('')
  types.sort((a,b)=>a[1].localeCompare(b[1],'zh')).forEach(([id,name])=>type.add(new Option(name,id)))
  document.querySelector('.motes').innerHTML = Array.from({length:22},(_,i) =>
    `<i style="left:${i*37%100}%;top:${i*54%85+9}%;animation-delay:-${i*2.7}s"></i>`).join('')
  byId('find').onsubmit = event => {
    event.preventDefault()
    location.hash = route({q:event.currentTarget.elements.q.value.trim()})
  }
  const random = byId('random')
  random.disabled = false
  random.onclick = () => { location.hash = route({book:entries[Math.floor(Math.random()*entries.length)].id}) }

  function showPage(e, results, filters) {
    if (!e) {
      leaf.innerHTML = '<div class="endpage"><svg><use href="#book"/></svg><p>还没找到这本书。</p><a href="#catalog">浏览全部馆藏 →</a></div>'
      return
    }
    const i = results.indexOf(e)
    const turn = (target,text) => results[target] ? `<a href="${route({...filters,book:results[target].id})}">${text}</a>` : '<span></span>'
    const next = related(e, 2).map(other => {
      const trail = why(e, other)
      return `<a class="also" href="${route({book:other.id})}"><small>${escape(trail)}</small><span>${escape(other.title)}</span>${arrow}</a>`
    }).join('')
    leaf.innerHTML = `<div class="paper">
      <a class="back" href="${route(filters)}">← 返回目录</a>
      <div class="rubric">${escape(label(e.section))}　/　${escape(kind(e))}</div>
      <h2>${escape(e.title)}</h2>
      <p class="byline">${escape(e.source)} · ${escape(e.sharedAt || e.id.slice(0,10))}</p>
      <p class="summary">${escape(e.summary)}</p>
      <a class="read" href="${escape(href(e))}">打开阅读 ${arrow}</a>
      ${next ? '<h3>沿着线索读下去</h3>' + next : ''}
      <div class="turn">${turn(i-1,'← 上一篇')} <em>${i+1} / ${results.length}</em> ${turn(i+1,'下一篇 →')}</div>
    </div>`
    leaf.scrollTop=0
  }
  function render() {
    const catalog = location.hash.startsWith('#catalog')
    byId('hall').hidden = catalog
    byId('catalogue').hidden = !catalog
    document.body.classList.toggle('browsing', catalog)
    if (!catalog) return
    const params = new URLSearchParams(location.hash.split('?')[1])
    if (query.value !== (params.get('q') || '')) query.value = params.get('q') || ''
    type.value = params.get('type') || ''
    topic.value = params.get('topic') || ''
    if (type.selectedIndex < 0) type.selectedIndex = 0
    if (topic.selectedIndex < 0) topic.selectedIndex = 0
    const filters = readFilters()
    const tokens = filters.q.toLowerCase().split(/\s+/).filter(Boolean)
    const results = words.filter(({e,text}) => (!filters.topic || e.section===filters.topic) &&
      (!filters.type || e.type===filters.type) && tokens.every(t=>text.includes(t))).map(x=>x.e)
    const selection = results.find(e=>e.id === params.get('book'))
    const picked = selection || results[0]
    byId('count').textContent = `共 ${results.length} 篇`
    byId('catalogue').classList.toggle('selected',!!selection)
    titles.innerHTML = results.map((e,i) =>
      `<a href="${route({...filters,book:e.id})}" ${e === picked ? 'aria-current="true"' : ''}>
        <span>${String(i+1).padStart(2,'0')}</span>
        <div><small>${escape(label(e.section))} · ${escape(kind(e))}</small><strong>${escape(e.title)}</strong></div></a>`
    ).join('') || '<p class="empty">没有匹配的内容。换个关键词，或清空筛选。</p>'
    const active = titles.querySelector('[aria-current]')
    if (active && !mobile.matches) {
      if (active.offsetTop < titles.scrollTop || active.offsetTop + active.offsetHeight > titles.scrollTop + titles.clientHeight) {
        titles.scrollTop = active.offsetTop - titles.clientHeight*.35
      }
    }
    showPage(picked,results,filters)
  }
  const refresh = () => {
    history.replaceState(null,'',route(readFilters()))
    render()
  }
  query.addEventListener('input',refresh)
  topic.onchange = type.onchange = refresh
  byId('clear').onclick = () => {
    topic.value=type.value=query.value=''
    refresh()
    query.focus()
  }
  addEventListener('hashchange',() => {render();scrollTo(0,0)})
  render()
}
if (window.Atlas) startLibrary()
else document.addEventListener('atlas:ready',startLibrary,{once:true})
