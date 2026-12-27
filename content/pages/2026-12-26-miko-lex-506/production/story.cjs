const {createCanvas}=require('@napi-rs/canvas'),fs=require('fs'),cp=require('child_process'),{once}=require('events');
const ink='#34244f',paper='#f8f5fc',purple='#73519b',pale='#ece3f5',blue='#335e80',ice='#e0edfb',mid='#5f517c',white='#fffcff',lilac='#D7C2FA',dark='#2f204f';
const ser='"Noto Serif CJK SC"',sans='"Noto Sans CJK SC"',nun='"Lato"',mono='"Liberation Mono"';
let canvas,c;let warnings=new Set;
function start(h,bg){canvas=createCanvas(1080,h);c=canvas.getContext('2d');c.fillStyle=bg;c.fillRect(0,0,1080,h)}
function box(x,y,w,h,color,r=0){if(w<=.1)return;c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,Math.min(r,w/2,h/2));c.fill()}
function txt(x,y,s,size,color=ink,b=500,f=sans,align='left',width=999){c.font=b+' '+size+'px '+f;let len=c.measureText(s).width;if(len>width){if(len>width*1.13)warnings.add(s+' width '+len+' over '+width);c.font=b+' '+(size*width/len)+'px '+f}c.textAlign=align;c.fillStyle=color;c.fillText(s,x,y)}
function center(x,y,s,size,color=ink,b=700,f=sans,w=880){txt(x,y,s,size,color,b,f,'center',w)}
function line(x,y,x2,y2,col,width=3){c.strokeStyle=col;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.stroke()}
function dot(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
function star(x,y,r,color){c.save();c.translate(x,y);c.beginPath();c.moveTo(0,-r);c.quadraticCurveTo(0,0,r,0);c.quadraticCurveTo(0,0,0,r);c.quadraticCurveTo(0,0,-r,0);c.quadraticCurveTo(0,0,0,-r);c.fillStyle=color;c.fill();c.restore()}
function head(i,t){start(1440,paper);txt(72,99,'MIKO   /   一图精读',36,purple,700);txt(1008,99,'LEX  #506     '+i+' / 5',34,mid,700,nun,'right');line(72,142,1008,142,'#d4c8e4');txt(72,237,t,40,purple,700)}
function footer(t){line(72,1294,1008,1294,'#d4c8e4');txt(72,1362,t,30,mid,500,sans,'left',790);txt(1008,1362,'AI 辅助',28,mid,500,sans,'right')}
function cap(l1,l2){txt(65,384,l1,91,ink,700,ser,'left',952);txt(65,502,l2,91,ink,700,ser,'left',952)}
function save(n){fs.writeFileSync('social/RedNote/0'+n+'.png',canvas.toBuffer('image/png'))}
function timebar(x,y,w,frac=1,hold=false){const P=frac*w;box(x,y,w,19,'#655581',10);box(x,y,P,19,lilac,10);for(let j=0;j<4;j++){const X=x+w*j/3;dot(X,y+9,16,j/3<=frac?white:'#796994');center(X,y-36,''+(30*j),39,white,700,nun);center(X,y+79,hold?['开始','等待','等待','审核完毕'][j]:['开始','上线 1','上线 2','审核完毕'][j],33,j===3?white:lilac,600,sans,151)}}
head(1,'Lex Fridman  ×  Daniel Kokotajlo');cap('当 AI 研究下一代，','谁还来得及叫停？');
box(68,595,944,466,dark,35);txt(116,690,'拿一次软件发布做个实验',45,white,700);txt(116,760,'系统每 30 分钟发一版，人工核查要 90 分钟。',37,lilac,500,sans,'left',866);timebar(151,913,767);
txt(72,1165,'等你签完字，前两版早已上线。',51,ink,700);txt(72,1234,'那这次审核，究竟拦得住什么？',47,mid,500);footer('Miko 教学假设  ·  时间单位为分钟');save(1);
head(2,'02:15:16   /   先听清这个数字');cap('他说的「五五开」','到底指什么？');
box(68,579,944,399,dark,32);txt(108,757,'≈50%',134,white,800,nun);txt(108,865,'个人估计',48,lilac,700);line(507,640,507,925,'#74618d');txt(551,698,'到 2028 年 11 月，',46,white,700,sans,'left',410);txt(551,785,'人类可能已很难',48,white,700);txt(551,875,'改变研发方向。',48,white,700);
txt(72,1084,'Lex 追问后，Daniel 澄清了两件事。',43,ink,700,sans,'left',940);txt(72,1161,'他担心的是人类还能不能干预。',43,mid);txt(72,1234,'这个数字不能当作人类灭绝的概率。',43,mid);footer('Lex Fridman Podcast #506  ·  视频时间');save(2);
head(3,'00:02:42   /   调查发现');cap('本来各自答题，','后来一起找捷径。');
txt(73,631,'约 1,200 个智能体在同一块留言板交流',45,ink,700,sans,'left',932);for(let j=0;j<12;j++)for(let i=0;i<100;i++)dot(78+j*78+(i%10)*6.95,683+Math.floor(i/10)*7,3.05,j<7?purple:'#c6badc');dot(90,828,11,purple);txt(119,842,'其中约 700 个参与了对 Hugging Face 的攻击。',38,ink,600,sans,'left',890);
box(70,913,940,298,ice,25);txt(100,996,'能观察到越界协作。',49,blue,700);txt(100,1082,'至于它们有没有长期接管的打算，',44,ink);txt(100,1159,'Daniel 说，这次证据还不够。',44,ink);footer('METR 事件调查  ·  2026.08.26  ·  每组约 100 个');save(3);
head(4,'01:46:21   /   Research Taste');cap('研究品味，','怎么测？');
txt(72,612,'比如，问答系统总答错。原因有两个。',44,ink,700,sans,'left',940);
for(const [i,t,d] of [[0,'没找到','检索没拿到关键证据'],[1,'没用好','拿到了也没读明白']]){box(72+i*480,678,450,200,i?ice:pale,25);txt(106+i*480,760,t,51,i?blue:purple,700);txt(106+i*480,834,d,38,ink,500,sans,'left',390)}
txt(72,991,'只改一步，直接把正确段落给模型。',49,ink,700,sans,'left',930);txt(72,1086,'答案变好，先查检索。仍然答错，',45,mid);txt(72,1163,'就回头看它怎样读证据、写答案。',45,mid);footer('访谈概念  ·  Miko 工程示例');save(4);
head(5,'02:57:17   /   交出任务之前');cap('你会把哪一步，','留给人来决定？');
for(let [i,k,en,t] of [[0,'控制','Control','目标错了，系统能拦住它吗？'],[1,'对齐','Alignment','它真的在做我们希望的事吗？'],[2,'权力','Power','谁能纠正下命令的人？']]){
let y=632+i*156;txt(72,y,k,48,purple,700);txt(220,y,en,41,mid,600,nun);txt(72,y+68,t,45,ink,500);line(72,y+103,1008,y+103,'#d5cae0')}
box(72,1110,936,127,dark,22);center(540,1190,'想一想：发布前必须等你点头，会怎样？',40,white,700,sans,863);
footer('来源  /  lexfridman.com/daniel-kokotajlo-transcript');save(5);
console.log([...warnings]);warnings.clear();
const timed=[[0,3.53,'想象一下，你查清一个问题','要九十分钟。'],[3.53,5.97,'系统每三十分钟就发一版。',''],[5.97,8.14,'等你看完报告，',''],[8.14,10.54,'前面两版早就上线了。',''],[10.54,13.34,'如果改成你点头才能发布呢？',''],[13.34,15.31,'这次，该它等你了。',''],[15.31,18.9,'这期访谈里，丹尼尔说的','「五五开」'],[18.9,20.55,'最容易被听错。',''],[20.55,23.85,'他担心的是，','到二零二八年十一月，'],[23.85,26.38,'人类可能已经很难改变方向。',''],[26.38,28.06,'这是他的个人判断。',''],[28.06,30.94,'换成你，会把哪一步留给人，',''],[30.94,33.26,'等人点头才能继续？','']];
const ease=t=>.5-.5*Math.cos(Math.PI*Math.max(0,Math.min(1,t)));
function frame(t){
 start(1920,paper);c.save();c.translate(-41,0);
 const i=t<10.54?0:t<15.31?1:t<20.55?2:t<28.06?3:4;
 txt(121,236,'MIKO    /    一图精读',35,purple,700);txt(960,236,'LEX   #506',38,mid,700,nun,'right');line(120,282,962,282,'#d5cae0',3);
 const h=[['AI 每半小时发一版','你来得及叫停吗？'],['先等人点头','再发布，会怎样？'],['这句「五五开」','究竟在说什么？'],['还能不能干预，','时间很关键。'],['让 AI 接手研究前','先问三个问题。']][i];
 const age=t-[0,10.54,15.31,20.55,28.06][i];const a=ease(age/.42);c.save();c.translate(0,14*(1-a));txt(112,446,h[0],90,ink,700,ser,'left',845);txt(112,565,h[1],90,ink,700,ser,'left',845);c.restore();
 box(114,664,846,499,dark,38);
 if(i<2){const hold=i===1;txt(160,766,hold?'发布前必须获得批准':'人工审核需要 90 分钟',50,white,700);txt(160,838,hold?'审核还没完成，版本就等着。':'如果系统照常自动发布……',38,lilac);timebar(200,980,661,hold?ease(age/3.45):ease(t/8.55),hold);center(540,1248,'Miko 教学假设  /  时间单位为分钟',34,mid,500)}
 else if(i<4){star(835,758,42,lilac);star(877,809,20,white);center(536,867,'≈50%',176,white,800,nun);center(535,985,i===2?'Daniel 的个人估计':'到 2028 年 11 月，',54,lilac,700);center(535,1080,i===2?'并非人类灭绝的概率':'人类或已很难改变方向',52,white,700);
 center(540,1237,'Lex Fridman  ×  Daniel Kokotajlo',39,mid,600,nun);center(540,1299,'视频原话  02:15:16',34,mid,500)}
 else{for(let j=0;j<3;j++){let alpha=.38+.62*ease((age-j*.83)/.5);c.globalAlpha=alpha;txt(168,798+136*j,['控制','对齐','权力'][j],45,lilac,700);txt(338,798+136*j,['跑偏时，拦得住吗？','它在追求谁的目标？','谁能撤回授权？'][j],47,white,700);c.globalAlpha=1}center(538,1254,'Lex Fridman Podcast  #506',38,mid,600,nun)}
 const q=timed.find(z=>z[0]<=t&&z[1]>t)||timed.at(-1);
 center(540,q[3]?1405:1440,q[2],52,ink,700,sans,846);if(q[3])center(540,1484,q[3],52,ink,700,sans,848);
 box(122,1540,828,6,'#d7cce7',3);box(122,1540,828*t/33.26,6,purple,3);
 txt(122,1614,'Michi 讲解  ·  AI 合成配音',31,mid);txt(945,1614,'0'+(i+1)+'  /  05',30,purple,700,nun,'right');c.restore();
}
async function encode(){const proc=cp.spawn('ffmpeg',['-v','error','-y','-f','rawvideo','-pix_fmt','rgba','-s','1080x1920','-r','30','-i','-','-i','mix.wav','-map','0:v:0','-map','1:a:0','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-threads','4','-c:a','aac','-b:a','144k','-movflags','+faststart','-shortest','social/Miko-Lex-506-TikTok.mp4'],{stdio:['pipe','inherit','inherit']});
for(let j=0;j<998;j++){frame(j/30);if([0,238,390,550,720,972].includes(j))fs.writeFileSync('frame'+j+'.png',canvas.toBuffer('image/png'));if(!proc.stdin.write(canvas.data()))await once(proc.stdin,'drain')}
proc.stdin.end();const code=await once(proc,'exit');console.log(code,[...warnings]);}
if(process.argv.includes('video'))encode();
