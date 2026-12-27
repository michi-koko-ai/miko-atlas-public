document.addEventListener('atlas:ready',()=>{
 const {entries,sections,href,section,kind,escape:h,match,journeys,related,why}=Atlas;
 const $=id=>document.getElementById(id);
 const interviews=[
 ['我写完程序只用了十分钟，可是谁敢按下发布键？','如果换一套工具，同一个模型会做得更好吗？','程序说自己通过了。你能在干净的环境里再跑一遍吗？','通过今天的测试，明天换个任务还可信吗？'],
 ['如果它能设计下一代自己，人类还来得及叫停吗？','先别猜未来。已经出现的偏差，我们能测出来吗？','如果测试都过了，怎样知道它在乎的和我们一样？'],
 ['我记得你说过不喜欢被叫醒。可你又让我盯着车票。','一句话里有两个愿望。该把哪一个写进记忆？','记住了几千件事，到底该翻哪一页？','最后一张票出现了。现在叫醒你吗？'],
 ['十只猫一起查资料，真的能快十倍吗？','先拆题。那谁来核对队员们的答案？','是分工出错了，还是最后没人检查？','我们把同一道题放进沙箱再跑一遍。'],
 ['一句话发出去，模型先看哪个词？','要是我猜到下一个词，能让回答快一点吗？','所有问题都要用最贵的模型吗？','一次请求便宜了，一整年的账单也会变小吗？'],
 ['手机响了二十次，哪一条真的需要你？','每分钟查一次票，和每分钟提醒一次，差别在哪？','它怎样从过去的聊天里找回你的条件？']
 ];
 const chapter=(i,j=0)=>'?issue='+(i+1)+'&page='+(j+1);
 const param=new URLSearchParams(location.search);
 let i=Number(param.get('issue'))-1,j=Number(param.get('page'))-1;
 if(!journeys[i])i=0;
 const trip=journeys[i];if(!trip.items[j])j=0;
 const e=trip.items[j],next=trip.items[j+1],side=related(e,6).find(b=>!trip.items.includes(b.id)&&b.section!==e.section)||related(e,5).find(b=>!trip.items.includes(b.id));
 $('lead').innerHTML='<div class="cap"><span>特辑 0'+(i+1)+'　/　第 '+(j+1)+' 格 · 共 '+trip.items.length+' 格</span>'+(j?'<a href="'+chapter(i,j-1)+'">← 上一格</a>':'<a href="#topics">换选题 ↓</a>')+'</div><h2>'+h(trip.title)+'</h2><p class="bubble"><b>'+(j%2?'Koko':'Michi')+'　</b>'+h(interviews[i][j])+'</p><div class="note">'+kind(e)+'　·　'+h(e.source)+'<a href="'+href(e)+'">'+h(e.title)+' ↗</a></div>'+(next?'<a class="next" href="'+chapter(i,j+1)+'"><small>追问下一格 →</small>'+h(trip.notes[j])+'</a>':'<a class="next" href="'+chapter((i+1)%journeys.length)+'"><small>本篇完 · 下一期 →</small>'+h(journeys[(i+1)%journeys.length].title)+'</a>')+(side?'<a class="other" href="'+href(side)+'"><small>换条线索 · '+h(why(e,side))+'</small>'+h(side.title)+' ↗</a>':'');
 $('topics').innerHTML=journeys.map((r,k)=>'<a class="'+(i===k?'active':'')+'" href="'+chapter(k)+'"><em>0'+(k+1)+'</em>'+h(r.title)+'</a>').join('');
 $('cat').innerHTML='<option value="">全部主题</option>'+sections.map(s=>'<option value="'+s.id+'">'+h(s.name)+'</option>').join('');
 $('format').innerHTML='<option value="">全部媒介</option>'+Array.from(new Set(entries.map(kind))).map(n=>'<option>'+n+'</option>').join('');
 function list(){
  const results=entries.filter(v=>(!$('cat').value||$('cat').value===v.section)&&(!$('format').value||$('format').value===kind(v))&&match(v,$('q').value)).reverse();
  $('n').textContent=results.length;
  $('shelf').innerHTML=results.map(v=>'<a href="'+href(v)+'"><b>'+h(section(v))+' · '+kind(v)+'　'+h(v.sharedAt)+'</b>'+h(v.title)+' ↗<span>'+h(v.source)+'</span></a>').join('')||'<p>换个关键词再查一次。</p>';
 }
 $('q').oninput=$('format').onchange=$('cat').onchange=list;list();
});
