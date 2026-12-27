document.addEventListener('atlas:ready',()=>{
 const {entries,sections,section,kind,match,escape:h,href,label,shared}=Atlas;
 const $=id=>document.getElementById(id);
 const ports={ai:[20,40,"AI 基础"],agents:[50,43,"智能体"],memory:[83,40,"记忆与上下文"],inference:[20,75,"AI 推理"],hci:[52,85,"人机交互"],eval:[85,81,"评测与安全"]};
 const q=new URLSearchParams(location.search);
 const id=q.get("island"),s=sections.find(s=>s.id===id);
 if(s||id==='all'){
  const all=entries.filter(e=>!s||e.section===id).reverse();
  const [x,y,name]=ports[id]||[50,50,'全部资料'];
  document.title=name+' · 浮空群岛';
  $('map').innerHTML='<div class="islandTitle" style="--x:'+x+'%;--y:'+y+'%"><a href="isles.html">← 返回群岛全图</a><h1>'+name+'　'+all.length+'</h1><p>'+h(s?.blurb||'搜索文章、论文、播客、讲座和开源项目。')+'</p></div><div class="line">'+[{id:'all',name:'全部'},...sections].map(a=>'<a href="?island='+a.id+'" class="tag '+(a.id===id?'on':'')+'">'+h(a.name)+'</a>').join('')+'</div><div class="search"><input id="find" type="search" aria-label="查找资料" placeholder="搜索标题、作者、关键词"><select id="kind" aria-label="筛选类型"><option value="">全部类型</option>'+Array.from(new Set(all.map(kind))).map(k=>'<option>'+k+'</option>').join('')+'</select><span id="count"></span></div><div class="list" id="results"></div>';
  function draw(){
   const matches=all.filter(e=>match(e,$('find').value)&&(!$('kind').value||kind(e)===$('kind').value));
   $('count').textContent=matches.length+' 条';
   $('results').innerHTML=matches.map(e=>'<a class="item" href="'+href(e)+'"><small>'+h(section(e))+' · '+kind(e)+'　'+h(e.sharedAt)+'</small><b>'+h(e.title)+' →</b><p>'+h(e.summary)+'</p><div class="meta">'+h(e.source)+'</div></a>').join('')||'<p>没找到匹配的资料。试试其他关键词。</p>';
  }
  $('find').oninput=$('kind').onchange=draw;draw();return;
 }
 $('summary').textContent=entries.length+' 条阅读记录 · 点一座岛，看看这里读过什么。';
 $('ports').innerHTML=Object.entries(ports).map(([key,[x,y,name]])=>'<a style="--x:'+x+'%;--mx:'+(x<30?17:x>70?83:50)+'%;--y:'+y+'%" href="?island='+key+'">'+name+'<b>'+entries.filter(e=>e.section===key).length+'</b></a>').join('');
 for(const id of ['s1','s2'])$(id).innerHTML=sections.map(s=>'<option value="'+s.id+'">'+h(s.name)+'</option>').join('');
 $('s1').value='agents';$('s2').value='eval';
 function plan(ev){
   ev?.preventDefault();
   const first=$('s1').value,last=$('s2').value;
   if(first===last){$('route').innerHTML='<a class="bridge" href="?island='+first+'">同一座岛，直接进入主题书单 →</a>';return}
   const pool=entries.slice().reverse(),start=pool.filter(e=>e.section===first),seen=new Set(),queue=(start.filter(e=>e.type==='podcast').length?start.filter(e=>e.type==='podcast'):start).map(e=>[e]);
   for(const [p] of queue)seen.add(p.id);
   for(const path of queue){
     const a=path[path.length-1];
     if(a.section===last){
       $('route').innerHTML=path.map((e,i)=>(i?'<small>↓　共同线索 · '+h(shared(path[i-1],e).map(label).join(' / '))+'</small>':'')+'<a class="bridge" href="'+href(e)+'"><small>0'+(i+1)+'　/　'+h(section(e))+'　·　'+kind(e)+'</small><b>'+h(e.title)+' ↗</b></a>').join('');return;
     }
     for(const b of pool)if(!seen.has(b.id)&&shared(a,b).length){seen.add(b.id);queue.push([...path,b]);}
   }
   $('route').textContent='这两个主题暂时没有连通的标签。换一个出发主题试试。';
 }
 $('trip').onsubmit=plan;plan();
});
