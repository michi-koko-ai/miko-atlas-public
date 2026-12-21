(function(g){
 const W=1500,H=1050;
 const themes={
 space:{name:'星舰航线',en:'ORBITAL CHRONICLE',sub:'沿着 26 个信标，追踪记忆如何从回忆变成经验。', bg:'#101431',back:'#171e40',ink:'#f4f1ff',muted:'#d5d5f5',a:'#82e3f1',b:'#b7a1ff',line:'#627aae',border:'#7692b6',panel:'#202a53',shape:'orbit'},
 scroll:{name:'樱雾卷轴',en:'SAKURA FIELD SCROLL',sub:'像翻一本旅行笔记，从心理学术语读到今天的工程实践。',bg:'#fff8ee',back:'#f3e9df',ink:'#342a3b',muted:'#5f5061',a:'#37685e',b:'#884865',line:'#b38192',border:'#a68991',panel:'#fffdf9',shape:'vertical'},
 archive:{name:'立体记忆档案馆',en:'ISOMETRIC MEMORY ARCHIVE',sub:'把时间放进不同层架，侧一点看：上下文、事实与经验从来不是一层。',bg:'#211331',back:'#382651',ink:'#fff4fb',muted:'#efcced',a:'#ffc0b8',b:'#bfb3ff',line:'#b681d0',border:'#b98bc0',panel:'#392958',shape:'shelves'}
 };
 const labels={concept:'历史参照',paper:'论文初版',product:'产品公告',anthropic:'Anthropic',eval:'研究／基准'};
 const tagOrder=['session','short','long','episodic','semantic','procedural','working'];
 const h=s=>String(s).replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c]));
 const c=(n,a,b)=>Math.max(a,Math.min(b,n));
 function layout(theme,n){
  return Array.from({length:n},(_,i)=>{
   if(theme==='scroll'){
    const col=Math.floor(i/7), k=i%7, r=col%2?6-k:k;
    return {x:32+col*371,y:42+r*141,w:325,h:117};
   }
   const row=Math.floor(i/5), k=i%5, col=row%2?4-k:k;
   return theme==='archive'
    ?{x:65+col*280+(row%2?0:26),y:45+row*166+col*11,w:244,h:112}
    :{x:30+col*293,y:34+row*166+(col%2)*20,w:266,h:124};
  });
 }
 function split(t,limit){
  const tokens=t.match(/[\x20-\x7e]+|[^\x20-\x7e]/g)||[], lines=[]; let line='';
  function size(s){return Array.from(s).reduce((a,z)=>a+(/[\x20-\x7e]/.test(z)?.55:1),0)}
  for(const tok of tokens){
   const parts=size(tok)>limit?tok.split(/(?<=\s)/):[tok];
   for(const part of parts){if(line&&size(line)+size(part)>limit){lines.push(line.trim());line=''}line+=part}
  }
  if(line.trim())lines.push(line.trim());
  return lines;
 }
 function text(x,y,s,sz,color,more=''){return `<text x="${x}" y="${y}" fill="${color}" font-size="${sz}" ${more}>${h(s)}</text>`}
 function pat(k,p){
  if(k==='space'){
   let t='';for(let j=0;j<150;j++){const x=(j*331+47)%W,y=(j*j*41+17*j)%H;t+=`<circle cx="${x}" cy="${y}" r="${1+(j%4===0)}" fill="${p.a}" opacity="${.08+(j%5)*.045}"/>`}
   return t+`<g fill="none" stroke="${p.b}" opacity=".17"><ellipse cx="740" cy="540" rx="710" ry="465"/><ellipse cx="740" cy="540" rx="710" ry="340" transform="rotate(-19 740 540)"/></g>`;
  }
  if(k==='scroll')return `<path d="M60 40 C250 200 170 510 340 1010 M1460 145 Q1190 235 1350 1010" stroke="${p.line}" fill="none" stroke-width="38" opacity=".12"/><g fill="none" stroke="${p.line}" opacity=".17"><rect x="10" y="10" width="1480" height="1030" rx="23"/><rect x="18" y="18" width="1464" height="1014" rx="18"/></g>`;
  let s='';for(let j=0;j<6;j++){let y=153+j*166;s+=`<path d="M22 ${y} L1410 ${y+37} L1488 ${y+8} L100 ${y-29} Z" fill="${p.b}" fill-opacity=".15" stroke="${p.line}" stroke-opacity=".54"/><path d="M22 ${y} L1410 ${y+37} L1488 ${y+8} V${y+18} L1410 ${y+50} L22 ${y+13} Z" fill="${p.a}" fill-opacity=".23"/>`}return s;
 }
 function path(a,b,k){
  const ax=a.x+a.w/2, ay=a.y+a.h/2, bx=b.x+b.w/2, by=b.y+b.h/2;
  if(k==='scroll')return `M${ax} ${ay} C${ax} ${(ay+by)/2} ${bx} ${(ay+by)/2} ${bx} ${by}`;
  return `M${ax} ${ay} C${(ax+bx)/2} ${ay} ${(ax+bx)/2} ${by} ${bx} ${by}`;
 }
 function map(k,events,{selected='',filter='all',poster=false}={}){
  const p=themes[k], pos=layout(k,events.length);
  let out=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="${poster?'img':'group'}" aria-label="${h(p.name)}，按时间排列的 Agent Memory 发展图" font-family="PingFang SC, Noto Sans CJK SC, sans-serif"><rect width="${W}" height="${H}" rx="26" fill="${p.bg}"/>`+pat(k,p);
  for(let i=1;i<pos.length;i++){
   let d=path(pos[i-1],pos[i],k);
   out+=`<path d="${d}" fill="none" stroke="${p.a}" stroke-width="${k==='space'?10:6}" opacity=".19"/><path d="${d}" fill="none" stroke="${p.line}" stroke-width="3" stroke-dasharray="${k==='space'?'7 8':'None'}"/>`;
  }
  events.forEach((e,i)=>{
   let {x,y,w,h:hh}=pos[i], hit=selected===e.id, lit=filter==='all'||e.tags.includes(filter)||e.kind===filter, color=e.kind==='anthropic'?p.a:p.b;
   let title=split(e.title,w/23-1), top=y+51;
   out+=`<g ${poster?'':`role="button" tabindex="${lit?'0':'-1'}" data-node="${e.id}" aria-pressed="${hit}" aria-label="${h(e.date+' '+e.title+' '+e.short)}"`} opacity="${lit?1:.34}">`;
   if(k==='archive')out+=`<path d="M${x+w} ${y+12} l12 -7 v${hh-15} l-12 9z" fill="${p.line}"/>`;
   out+=`<rect class="tile" x="${x}" y="${y}" width="${w}" height="${hh}" rx="${k==='scroll'?9:17}" fill="${p.panel}" stroke="${hit?p.a:e.kind==='anthropic'?p.a:p.border}" stroke-width="${hit?5:e.kind==='anthropic'?2.8:1.5}"/><circle cx="${x+w-24}" cy="${y+24}" r="13" fill="${color}" opacity=".2"/>`;
   out+=text(x+15,y+30,e.date,19,color,'font-weight="700"');
   out+=text(x+w-24,y+29,String(i+1).padStart(2,'0'),12,p.ink,'text-anchor="middle"');
   title.slice(0,2).forEach((line,j)=>out+=text(x+15,top+15+j*23,line,22,p.ink,'font-weight="700"'));
   if(title.length<=1)out+=text(x+15,y+94,e.short,17,p.muted);
   else out+=text(x+15,y+108,e.short,15,p.muted);
   out+='</g>';
  });
  return out+'</svg>';
 }
 const api={themes,labels,tagOrder,layout,map,path,split,h,c,W,H};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;
 else g.TimelineEngine=api;
})(globalThis);
