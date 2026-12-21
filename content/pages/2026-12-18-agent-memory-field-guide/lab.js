(function(root){
 const rows=[
  {id:'S1',who:'owner',subject:'Koko',value:'可吃鸡肉',valid:1,recorded:1,similarity:.97,authority:true},
  {id:'S2',who:'owner',subject:'Koko',value:'不吃鸡肉',valid:8,recorded:8,similarity:.84,authority:true},
  {id:'S3',who:'neighbor',subject:'Koko',value:'爱吃鸡肉',valid:10,recorded:10,similarity:.98,authority:true},
  {id:'S4',who:'owner',subject:'Koko',value:'更正：12/06 开始不吃鸡肉',valid:6,recorded:12,similarity:.71,authority:true},
  {id:'S5',who:'owner',subject:'Michi',value:'不吃鸡肉',valid:10,recorded:10,similarity:.94,authority:false}
 ];
 const cfg={current:{valid:11,known:11,subject:'Koko'},past:{valid:5,known:12,subject:'Koko'},late:{valid:7,known:12,subject:'Koko'},revoked:{valid:15,known:15,subject:'Koko',revoked:true},missing:{valid:12,known:12,subject:'Michi'}};
 function choose(key,mode){
  const q=cfg[key];
  const visible=rows.filter(r=>r.recorded<=q.known);
  if(mode==='naive')return visible.filter(r=>r.subject===q.subject).sort((a,b)=>b.similarity-a.similarity)[0]?.id??null;
  if(q.revoked)return null;
  return visible.filter(r=>r.who==='owner'&&r.subject===q.subject&&r.authority&&r.valid<=q.valid)
  .sort((a,b)=>b.valid-a.valid||b.recorded-a.recorded)[0]?.id??null;
 }
 if(typeof module!=='undefined'&&module.exports){module.exports={choose};return;}
 if(!root.document)return;
 const doc=root.document, s=doc.getElementById('scenario'), m=doc.getElementById('mode'), out=doc.getElementById('result');
 function render(){
  const id=choose(s.value,m.value), hit=rows.find(x=>x.id===id);
  const expected=choose(s.value,'audited'), ok=id===expected;
  out.textContent=(hit?'取到 '+hit.id+'：'+hit.value+'（记录于 12/'+String(hit.recorded).padStart(2,'0')+'）':'不采信：没有可用于回答的授权证据。')+'\n'+(ok?'通过这道教学题。':'没通过：相似度不能解决来源、撤回和有效时间。');
 }
 s.addEventListener('change',render);m.addEventListener('change',render);render();
})(globalThis);
