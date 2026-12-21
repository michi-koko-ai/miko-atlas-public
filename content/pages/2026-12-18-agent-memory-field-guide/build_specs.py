from pathlib import Path
from html import escape
import json
base=''
def statement(id,n,title,body,chips):return dict(type='statement',id=id,n=n,title=title,body=body,chips=chips)
def step(title,sub,style='white'):return dict(title=title,sub=sub,style=style)
def flow(id,n,title,steps,note=''):return dict(type='flow',id=id,n=n,title=title,steps=steps,per_row=3,note=note)
def band(id,title,cols):return dict(type='band',id=id,title=title,cols=cols)
def ladder(id,n,title,items,note,highlight=[]):return dict(type='ladder',id=id,n=n,title=title,items=items,note=note,highlight=highlight)
def pair(a,na,ta,ia,b,nb,tb,ib):return dict(type='pair',left=dict(type='cards',id=a,n=na,title=ta,items=ia),right=dict(type='cards',id=b,n=nb,title=tb,items=ib))
def detail(id,n,title,p,anchor):return dict(id=id,n=n,title=title,toc=f'{n} {title}',html=f'<p>{escape(p)}</p><p><a href="{base}#{anchor}">继续读正文章节与一手资料</a></p>')
def make(name,title,tagline,blocks,details):
 meta=dict(page_title='一图读懂｜'+title,h1=title,search=tagline,kicker='MIKO RESEARCH · 一图读懂',title_lines=title.split('｜'),byline='Miko Research · 2026-12-18 PT · 跨来源研究',links=[['← 回研究全文',base],['另一张图',base+('architecture/' if name=='timeline' else 'timeline/')]],alt=tagline,footer=['Miko Research 原创综合图 · 不是官方原图','事实、作者实验和 2027 判断分开'],page_footer=f'原文链接与研究证据见 <a href="{base}#references">Miko Research 来源表</a>。')
 Path(f'{name}.json').write_text(json.dumps(dict(palette='wisteria-atlas' if name=='timeline' else 'editorial',meta=meta,blocks=blocks,details=details),ensure_ascii=False,indent=2)+'\n')
make('timeline','Agent Memory｜从记住，到学会','演进长图：从认知工作区、RAG、Reflexion、MemGPT 到 Dreaming 和持续学习，最后是 Miko 的 2027 可证伪判断。',[
statement('thesis',1,'瓶颈一直在移动','先装得下，再找得到，然后能纠错、能迁移、能撤回。',[['容量','上下文装不下'],['相关性','证据找不准'],['迁移','经验不改变行动'],['治理','不知道怎么安全地忘记']]),
flow('roots',2,'第一站：记忆从模型中拆出',[step('ACT-R','工作区、事实与技能','pale'),step('2014 神经记忆','模型学会读写外部槽'),step('2020 RAG','用索引访问外部知识','soft')],'可检索文档还不是个人经验，写入、纠错与隔离没有自动解决。'),
flow('agents',3,'第二站：过去进入行动',[step('2023 记忆流','经历 → 反思 → 计划','pale'),step('2023 Reflexion','失败反馈 → 下次策略'),step('2023 MemGPT','有限工作区 → 分层调入','soft')],'三条路线：经验表示、行动改善、上下文分页。它们同时存在，不是相互替代。'),
pair('product',4,'产品化：跨聊天',[['2024','显式保存用户笔记','pale'],['2025','后台从多会话合成','white']],'systems',5,'存储开始分工',[['Mem0 / Graphiti','原子事实 vs 时间关系','soft'],['Manus / LangGraph','外部文件 vs 线程状态','white']]),
flow('dream',6,'第三站：把计算搬到后台',[step('在线取证','写事实和来源','pale'),step('离线整理','纠错、归档、建 Wiki','soft'),step('下次使用','少量注入＋按需回查','dark')],'Claude / ChatGPT / Letta 各自的 Dreaming 不是同一 API；Mastra 优先长对话压缩。'),
statement('bench',7,'评测从回忆转向迁移','「找到一句话」不等于「在新任务里用对了」。',[['LoCoMo','对话事件和问答'],['LongMemEval','更新、时间、拒答'],['FrontierMemory','持久经验改变终局'],['底座对照','同模型比较不同场景']]),
band('forecast','2027：编排变薄，治理更重要',[['模型更可能接管','找线索、读历史、写提案'],['系统仍要负责','权限、撤回、时间与回执'],['未来可检验','同模型、同资料、同验收']])
],[
detail('thesis',1,'容量只是开端','事件被记录不表示它正确、能读到或有权使用。区分记住、学会和可信执行。','start'),
detail('roots',2,'历史前身','ACT-R、Memory Networks 与 Neural Turing Machines 是不同范式。RAG 把非参数知识可检索化；不是个人经验的治理层。','history'),
detail('agents',3,'2023 的三类代理','Generative Agents 优先相关性、近期性和重要性，Reflexion 保存反馈，MemGPT 优先管理有限窗口。CoALA 给出统一视角。','history'),
detail('product',4,'跨聊天产品化','OpenAI 的公开历史：2024 保存记忆、2025 Dreaming V0 辅助跨聊天、2026 Dreaming V3。产品记忆与 Codex/API 分开。','systems'),
detail('systems',5,'新旧底座并用','关系和时间确实复杂时图谱才划算；事实简单时可用 SQL；文件、向量、图凭证据互补。','systems'),
detail('dream',6,'后台巩固而非再训练','读真实轨迹、纠错、去重、形成释义和索引；若来源稀少或环境已变，应回查外部状态，而不是让模型硬猜。','dreaming'),
detail('bench',7,'用对评测','不要混比基准百分点。固定 actor 和数据、拆写入/读出成本，看迁移表现和负向副作用。','evidence'),
detail('forecast',8,'Miko 的 2027 判断','文件和混合检索、巩固和直接搜索都应能在同设置对照，治理则要有独立 gate。三项预测可被推翻。','prediction')
])
make('architecture','Agent Memory｜八步记忆工作台','组件长图：类型、存储、写入治理、混合检索、目录注入、Dreaming、时间与撤回，以及可迁移的实验。',[
statement('claim',1,'记忆不是向量数据库','它是一条把经历变成可回查、可复用、可撤回证据的流水线。',[['原件','轨迹和回执'],['派生','笔记和索引'],['读视图','装入当前上下文']]),
ladder('layers',2,'四层存储：越往上越少',[['常驻 Index','短、稳定、有指针'],['整理 Wiki / Procedures','跨任务的归纳和流程'],['事实 / Episodic 笔记','有来源、时间和状态'],['原始 Event Log','原轨迹、工具结果、外部回执']],'TTL、访问域、来源级权限横跨四层；派生副本不拥有高于原件的权限。',[0,3]),
pair('types',3,'用途不是介质',[['Working','当前任务卡','pale'],['Episodic','曾发生的事件','white'],['Semantic','现在有效的事实','soft'],['Procedural','可验证的做法','white']],'write',4,'写入不靠自信',[['Capture','记录用户／工具来源','pale'],['Scope','限制用户和项目','white'],['Version','标新旧有效时间','soft'],['Commit','可靠规则才生效','white']]),
flow('read',5,'读：先筛后搜再验证',[step('ACL + 时间','排除无权和过期','pale'),step('匹配 + 重排','关键词／向量／图','soft'),step('回到原件','冲突或缺证据就停','dark')],'Embedding 是索引，不判断时间和否定；上下文里有一条笔记也不是执行授权。'),
flow('offline',6,'离线：有证据才改记忆',[step('重看轨迹','比较事实与笔记','pale'),step('生成差异','更正、合并或降级','soft'),step('审查与发布','可回退；不复活已删','dark')],'新模型更会归纳，但共享写入、来源冲突和删除传播仍要机械处理。'),
statement('example',7,'猫粮例子：三问三种答案','同一匹配词，不同权限和时间，会得到不同结论。',[['现在？','读最新有效更正'],['当时？','按生效日期重放'],['忘记以后？','不可重新注入旧副本']]),
band('build','从最小系统开始',[['先建原件账本','JSONL / SQLite + FTS'],['再做消融','原轨迹、混合、Dream、混合＋Dream'],['最后升配','证明收益，再加图谱或后台任务']])
],[
detail('claim',1,'边界比技巧重要','记忆既不是上下文窗口，也不是 KV 缓存或模型长期知识。一个系统应回答来源、范围和可撤回性。','start'),
detail('layers',2,'为什么有四层','活跃参考越短越不抢上下文。Wiki 能聚合常用知识，却不应阻断对原证据的访问。','components'),
detail('types',3,'四种用途及补充概念','工作、情景、语义、程序性看用途；前瞻记忆看未来触发；短期／长期看范围与持续性。','components'),
detail('write',4,'记录时间与有效时间','迟报的修订何时被系统知道，与它何时发生是两件事；用事件写前检查和版本/撤回覆盖。','walkthrough'),
detail('read',5,'检索不是授权','关键词/向量/图提供不同候选；先只在可见范围内搜，再核对时间、来源、否定和权威。','components'),
detail('offline',6,'Dream 从证据产出提案','只给低风险、可回滚的更新自动通行；一旦遇到合并冲突或敏感跨域，让审查处理。','dreaming'),
detail('example',7,'在工作台演习','相似度最高的笔记可能来自别的用户；玩五种情况，比较纯相似度和有治理的读法。','lab'),
detail('build',8,'升级要有证据','四臂对照至少区分成本、最终交付、准确性、负向安全任务及评审人花的时间。','plan')
])
