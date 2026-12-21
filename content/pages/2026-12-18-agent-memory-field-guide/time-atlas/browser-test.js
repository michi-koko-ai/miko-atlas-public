document.addEventListener('DOMContentLoaded',()=>{
 const get=x=>document.getElementById(x);
 const d=document, checks=[];
 const ok=(msg,x)=>{if(!x)throw Error(msg);checks.push(msg)};
 const btn=x=>get(x).click();
 try {
  ok('26 selectable nodes',d.querySelectorAll('[data-node]').length===26);
  ok('space default',d.body.dataset.theme==='space');
  d.querySelector('button[data-theme=scroll]').click();
  ok('scroll swaps layout',d.body.dataset.theme==='scroll'&&get('theme-en').textContent.includes('SCROLL'));
  d.querySelector('button[data-theme=archive]').click();
  btn('rotate');
  ok('archive rotates',d.body.dataset.theme==='archive'&&get('map').style.transform.includes('rotateY(13deg)'));
  btn('plus');
  ok('zoom responsive',get('camera').style.transform.includes('scale(1.38)'));
  btn('home');
  ok('camera reset',get('camera').style.transform.includes('scale(1)')&&get('map').style.transform==='none');
  get('filter').value='anthropic';
  get('filter').dispatchEvent(new Event('change'));
  ok('four Anthropic focus points',get('filter-result').textContent.includes('4 个高亮'));
  ok('Anthropic selection',get('d-title').textContent==='Building Effective Agents');
  btn('next');
  ok('filtered next works',get('d-title').textContent==='Effective Context Engineering');
  d.querySelector('button[data-concept=episodic]').click();
  ok('glossary cross-filter',get('filter').value==='episodic'&&get('d-title').textContent==='事件与事实分开');
  d.querySelector('[data-node=m09]').dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}));
  ok('keyboard opens source',get('d-source').href==='https://arxiv.org/abs/2304.03442');
  ok('all source rows gracefully degrade',d.querySelectorAll('.fallback li a').length===26);
  ok('no horizontal page overflow',d.documentElement.scrollWidth===d.documentElement.clientWidth);
  d.body.dataset.qa='PASS '+checks.length;
 }catch(e){d.body.dataset.qa='FAIL '+e.message;console.error(e)}
});
