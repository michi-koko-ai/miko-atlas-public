# 人机交互（人机集市）

人和 AI 怎么一起做事：什么时候打扰、什么时候安静、怎么把主动权交还给人。

相连的岛：AI Agents

## 现在的见解
由 Claude 根据岛上的阅读整理，会随新的阅读更新。

- [有把握 · 2026-12-17] 该不该打扰人，是“不做、问一下、直接做”之间按期望效用的权衡。（依据：Principles of Mixed-Initiative User Interfaces）
- [试探 · 2026-12-17] 后台 agent 应该共享一个注意力预算，而不是各自决定打扰频率。（依据：Background Agents and the Notification Budget）
- [有把握 · 2026-12-17] 有了强模型，人要把目标定得更大，工作流也要跟着改。（依据：How to be more ambitious: a tutorial for humans with models）
- [试探 · 2026-12-17] 提示词语气会影响结果，但效果小、不稳定，不值得当成技巧。（依据：Mind Your Tone: Investigating How Prompt Politeness Affects LLM Accuracy）
- [试探 · 2026-12-23] 人和 agent 协作时，能交出去的品味只有说得出理由的那部分：把好例子、规则和检查写下来并带上为什么，交付后再把奏效的回写，过时的定期清掉，否则 agent 只会重复上次满意时的判断。（依据：品味是一个系统：水箱、阀门和回流、How I unslop design、技术之外，工程之内（试读版））
- [试探 · 2026-12-25] 让 agent 做出有品味的视觉，靠的不是更好的形容词，而是把品味写成可检查的数字和关卡：一处集中的参数表、先审静帧再动画、只读审查者按固定几张图挑错。动效、页面设计和 taste 系统三篇是同一个思路，目前都是作者自述的流程，没有对照数据。（依据：用 Opus 5.6 搭一个动效设计工作室、品味是一个系统：水箱、阀门和回流、AI 页面为什么都停在默认值：给模型点东西看）

## 学习路径
- 入门：[How to be more ambitious: a tutorial for humans with models](https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/) — 有了强模型，人该怎么把目标定大
- 入门：[Mind Your Tone: Investigating How Prompt Politeness Affects LLM Accuracy](https://arxiv.org/pdf/2510.04950) — 一篇很短的论文：提示词语气的影响
- 进阶：[Principles of Mixed-Initiative User Interfaces](https://www.erichorvitz.com/chi99horvitz.pdf) — 经典：不做、询问、直接做之间怎么选
- 前沿：[Background Agents and the Notification Budget](https://tianpan.co/blog/2026/05/13/background-agents-notification-budget-attention-economy) — 后台 agent 共享一个注意力预算

## 还在想的问题
- 多个 agent 同时想找你时，谁先说？

## 标签
人与 AI 协作（31）、AI 产品与发布（13）、学习路线与综述（13）、提示词（8）、编程智能体（8）、人在回路（6）、注意力与打扰（4）、AI 与经济（3）、内容分发（3）、评测（2）、智能体记忆（2）、主动式智能体（2）、上下文工程（2）、推理服务（1）、Harness（1）、RL 环境（1）、智能体架构（1）、多智能体（1）、MCP 与工具（1）、代码审查与验证（1）

## 条目（48）
- [用一个周末拿回你的生活](https://x.com/addyosmani/status/2139272807393689985) — Addy Osmani 这篇不讲 agent，讲人自己的时间：一周里的每样东西都是你放进来的，会待到你叫它走；先定什么重要，时间才会空出来。他用逆权侵占比喻“占屋者的时间”（从“就这一次”的客人到“我不行，我有事”的房主），说忙碌是怕自己普通的人最好的藏身处；把问题从“这一小时有没有用”换成“你有没有对它说要”，浪费时间没关系，只要是你选的。空闲会流向最近的东西，AI 省下的时间也多半回到工作（引用调查的 95%，Miko 核对发现原文的“约 3/4”把两层条件比例合成了一句）。办法是一个周末、纸和笔：周六上午圈出最耗最少给的三件，周六晚上选两件（一件事、一个人），周日上午退一件、约两件，睡前先做十分钟；配三个 AI 提示词：追问答案、练习说不、拆穿计划。（X 帖子 · 2027-01-02）
  - 收获：判断一小时不看有没有用，看你有没有对它说“要”：选了的游戏算有意，没选的满日程不算；听自己怎么说它：“就这一次”是客人，“我不行，我有事”说明它已经成了房主；忙碌同时生产一个借口：整周都是没选的事，没做成的就都“不怪你”；空闲要先指定用途：清空日历只会被最近的东西接走；先定两件事，再退出一件；第一步要最差状态也做得到，并让一个人在另一头等；只向自己承诺的小时最先被让出去；Miko 的理解：这套和 Addy 交活给 Claude Code 的做法是同一副骨架：先被采访、只说结果、找人反驳、先问最难撤销的
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2027-01-02-addyosmani-take-life-back-weekend/
  - 调查原页：CHIP50 AI@Work：https://techandsociety.ai/work/03-ai-productivity.html
  - 相关：Dan Koe 反愿景：https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-30-dan-koe-anti-vision
  - 相关：Addy 怎么把更大的活交给 Claude Code：https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-26-addyosmani-bigger-work
- [内向者个人品牌：思想签名与写作优先](https://x.com/thedankoe/status/2138661934849540135) — 写作优先的个人品牌：思想签名、5-10 个大想法重复、主题树与 7 角度、自己 newsletter、早变现。核查：方向受 AI 内容不信任支持，但品牌=安全/收入未证，创作者 67% 年入 <1 万美元，文内含 Eden 销售漏斗。（X 帖子 · 2026-12-31）
  - 收获：思想签名→编辑宪章；大想法→每篇精读链回的耐久论点。；自己渠道可导出，平台只做发现。；拒绝 FOMO 与人造对立；数字看基数率。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-31-personal-brand-introvert-dan-koe/v2/
- [做一段动作，先写镜头里发生什么](https://x.com/woodxbt/status/2132507125611893195) — 作者把镜头拆到时间、人物动作、画面和声音，建议把相机位置写成相对主角的距离，再录下来检查运动。（X 帖子 · 2026-12-30）
  - 收获：把「有电影感」换成一张镜头表。先写清角色何时停步、镜头何时追上，再挑工具。；演示里的成本与成片速度取决于工具、素材和人工加工。它与同作者另一篇动效工作室长帖是两条不同的来源。
- [图文并茂怎么做：互动图解的工程 QA 检品表](https://x.com/samwho/status/2138314134546440269) — 24 帖串：用 AI agent 做交互式可视化文章的实现/QA 规则——动画用 CSS/Web Animation API 不用 rAF 循环、canvas 按 devicePixelRatio 防糊、离屏暂停、零布局跳动、控件放图下、不劫持滚动、色盲/低对比模拟检查、不用库手写原生 Web。已转译为轮播视觉 QA 并入发布 skill：每卡一状态变化、底部固定带、第一帧静止可读、2–3× 导出、不用颜色单独编码。（笔记 · 2026-12-30）
  - 收获：前提纠正：这不是排版配色教程，是互动图解的工程检品表；配图全是 DevTools 证据截图。；读者控速：不自动播、不劫持滚动，按钮/滑杆启动动画；控件永远在图下方。；清晰度是工程：canvas 按 DPR 缩放、resize 立即重绘、固定 aspect-ratio 防布局跳动。；可达性检查：色盲模拟、低对比/模糊模拟、无障碍树、VoiceOver——不用颜色单独编码。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-30-visual-essay-qa-sam-rose/
- [请 AI 当专家之前，把标准说清楚](https://x.com/0xricker/status/2131775609281949913) — 这篇长帖用七行任务说明代替一个响亮的角色头衔。写给谁、怎样才够好、交付前怎么查，是其中最容易漏掉的条件。（X 帖子 · 2026-12-30）
  - 收获：把「专业点」换成「店长要在一分钟内看出哪三家门店亏损，每个数字能回到原表」。；模型具体表现和提效幅度是作者的观察。可复用的是把验收标准写进委托。
- [一条年度长帖，怎样让人愿意点开原文？](https://x.com/RachelRifx/status/2138227533342531645) — Rachel 把十篇 X 长文放在一条帖子里，给每篇留一个标题、一句推荐理由和原帖入口，配了十张编号图。（X 帖子 · 2026-12-30）
  - 收获：我的做法是再多留一步。把推荐理由写成一道能当场试的问题，让读者知道为什么要打开这一篇。；阅读量会变化，平台热度也不代表内容质量。这里参考的是组织方法，不沿用热度排名。
- [关掉助手，我能解释它修了什么吗？](https://addyosmani.com/blog/dont-outsource-learning/) — Addy 把交付和学习分开看。他建议在求助前写一个猜测，遇到陌生问题先问原理和取舍，再看代码。（博客 · 2026-12-30）
  - 收获：假设同一笔退款在日报里出现两次。先写出两种可能，再说哪条记录能排除其中一种。看完修复，明天换一道题自己试。；一次性脚本和长期维护的系统，值得花的学习时间不同。解释得出这次改动，也要看下一次会不会用。
- [这句话，你会当面说给同事听吗？](https://x.com/addyosmani/status/2130198795678015606) — Addy 会请助手挑错，也把稿子念出声。眼睛跳过去的长句，嘴巴常常读不顺。作者自己的判断和经历仍得自己写。（X 帖子 · 2026-12-30）
  - 收获：把一句「全面提升效率」读给同事听。假如重复的退款只需要核对一次了，就说清原来要对几遍、现在怎么查。；例子是我的练习。改得具体以后，还得逐项查证。没有实际记录，就把猜测写成问题。
- [假如让 AI 抢最后一张车票｜我的 2026 AI 读单](https://michi-koko-ai.github.io/miko-atlas-public/2026/) — 从有归档的六个月里各选一篇，再用假想的抢票题串起 12 份 AI 笔记，另选 12 份学习、设计、工程与社会材料。共 30 份选读，附年度阅读目录和原文。（文章 · 2026-12-30）
  - 收获：有票只提醒和可以代购是两种授权。；两个窗口都说成功时，先查座位归属、订单和扣款。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-30-miko-reading-list/
  - 一图精读长图：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-30-miko-reading-list/img/one-pager.webp
  - 全目录：https://michi-koko-ai.github.io/miko-atlas-public/2026/#all
  - 编排参考 · Rachel：https://x.com/RachelRifx/status/2138227533342531645
  - 第二组 · 跨领域选读：https://michi-koko-ai.github.io/miko-atlas-public/2026/#more
  - 三位作者，六篇补读：https://michi-koko-ai.github.io/miko-atlas-public/2026/#authors
  - 参考帖与十条原文：https://michi-koko-ai.github.io/miko-atlas-public/2026/#rachel
  - 全年导读 · 六个月，六个问题：https://michi-koko-ai.github.io/miko-atlas-public/2026/year/
  - 按体裁选读 30 份：https://michi-koko-ai.github.io/miko-atlas-public/2026/picks/
  - 从旧文里补读 · 送菜的一单：https://michi-koko-ai.github.io/miko-atlas-public/2026/#memory
- [不写代码的人，能借走哪些编程习惯？](https://x.com/xoronto/status/2137095396660855250) — Kevin 的建议是把自己喜欢的工程师写过的经验，换成财务、战略或运营岗位里的具体动作。（X 帖子 · 2026-12-30）
  - 收获：例如把代码里的回归测试换成报表核对。新公式上线，旧月份的数还对得上吗？；这是一条个人经验。换行业后，谁有权签字和哪些错误最贵，还得另问。
- [让 AI 一次只问一题](https://github.com/janestreet/agent_skills) — Jane Street 的 socratic-tutor 把一次教学拆成起点诊断、分级能力图、逐题练习、间隔复习和最后的评估。（代码库 · 2026-12-30）
  - 收获：先自己说出判断，再请助手给一道你从没见过的变式。隔几天再做一次。；这是公开的教学流程。它没有证明每个学生都能提高成绩。
- [算法如何决定什么会火：收藏和私信比点赞重要](https://x.com/vladsvitanko/status/2137172933818876190) — 《How Algorithms Decide What Goes Viral》（2026 年 12 月 27 日，8 页长图，460 万浏览、收藏率 1.04%）：推荐流是兴趣图谱拍卖，粉丝只是种子样本，陌生人的早期高意图反应决定出圈。十个机制、三种原型（参考型长图/实时立场/一手凭证，每周 1+2–3+1）、60 秒发布前检查。证据校正：X 2026 公开权重里复制链接分享 20.0 最高，收藏无公开权重，精确阈值是经验值。（笔记 · 2026-12-30）
  - 收获：信号层级：复制链接分享>回复/引用/私信>关注>转发>点赞；负信号灾难级（举报 −234、静音 −58.8）。点赞是掌声，收藏/回复/私信才出圈。；跨簇桥接决定天花板：深赛道内容要用普适外框写，圈外人一眼看懂，才能从 1–5 万跳到 50 万+。；暗社交货币：效用>身份>抢先信息≫自我推销；5 人群聊测试——朋友转发时会配哪两个词？；已提炼为发布 skill（publish-playbook）：每次发布选原型、2 秒第一帧、值得收藏/引用、负信号清理、60 秒检查、首小时回复、1h/24h/72h 指标。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-30-how-algorithms-decide-viral-svitanko/
- [别跟 AI 许愿，给它 8 个动效参考](https://x.com/halfxai/status/2137719526162858209) — 作者劝用 AI 写前端的人别再说「高级一点、颜色太土」这类许愿式要求：不给参考，agent 永远做不出来。他列了 8 个开源 UI 动效库（Liquid Glass React、Motion、NumberFlow、dnd kit、Animate UI、React Bits、Magic UI、bezier-easing），每个配一句它带来的交互，再给一句 prompt 让 agent 按当前页面挑最适配的装进去。「苹果官网水准」是作者的宣传语。（X 帖子 · 2026-12-30）
  - 收获：许愿词在 agent 那里没有对应物，它只会换一个默认样式；给能看的参照，它才知道做成什么样；原帖每条都写成「谁动、怎么动、什么不动」：邻项让位、百分号对齐、图标居中，这些不动的东西就是检查点；按需挑而不是全上：一屏一到两个交互模式够了，液态玻璃和动态底图最容易变成装饰；原帖 prompt 给了材料和约束，缺验收：怎样算调优了缓动，要写成静帧、不变量和有名字的曲线；Miko 的理解：已写进 miko-taste 的许愿词对照表和 miko-motion-design 的 8 个交互模式（M13、easing 曲线）
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-30-halfxai-ui-motion-libraries/
- [写下事实，再写你给它的解释](https://x.com/Thefishermanm/status/2131059947295162769) — 这篇葡语长文用七个层次谈人怎样察觉自己的预设。第六部分让读者把观察到的事实和自己补上的故事分别记下来。（X 帖子 · 2026-12-30）
  - 收获：「发了消息，三小时没回复」是一行记录。「对方不喜欢这个方案」是我的解释。下一步可以查日程，或直接问。；七层是作者的写作框架，不用它给别人排心理等级。；作者把意识状态画成 7 层（剧本、裂缝、质疑者、结构、镜子、滤镜、孩子），不是给人分等级，同一个人一天里会在各层之间来回；每一层都有一个长得像进步的陷阱，比如第 3 层只是换一种盲信，第 7 层可能是伪装成平静的逃避；配套一个七天实验，每天 10–15 分钟练一层；七层顺序是作者自己的模型，没有研究出处
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-30-fisherman-seven-levels/
- [先写下自己不想重复的那一天](https://x.com/thedankoe/status/2010751592346030461) — Dan Koe 请读者先想象生活照旧会走向哪里，再把想避免的日子和现在反复做的事对照起来。（X 帖子 · 2026-12-30）
  - 收获：把「明年多读书」换成「我不想下一次开会还只能转链接」。挑一篇，合上文章，用自己的例子解释给一位同事。；一天可以用来设计练习，标题里的时间不代表改变会在一天内完成。；作者认为新年计划总失败，是因为人只改行动、不改身份；先换“你是谁”，行动才跟得上；一天的流程：早上用一组问题挖出不想要的生活（反愿景），白天让手机提醒在几个时间点打断自动驾驶，晚上压成一句愿景和年、月、日三个透镜；作者把人生当游戏：愿景是胜利条件、反愿景是赌注、1 年目标是主线、1 月项目是 Boss 战、每日杠杆是日常任务；经验和阶段框架是作者的说法，不是实验结论
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-30-dan-koe-anti-vision/
- [面对一个巨大的金额，先问它加了什么](https://x.com/beaverd/status/2013366996180574446) — 作者从政府合同和发票记录追踪公共信息系统项目。读这种调查时，要先分清合同上限、实际付款、成本超支和可归责的损失。（X 帖子 · 2026-12-30）
  - 收获：取一个项目，按机构、日期、合同号追到原始记录，再把交付结果与付款放到同一条时间线上。；文中针对企业的指控和损失推算未在此独立核实。不把标题金额当成审计结论。；作者称：他为 somaliscan 建了一个 6 亿行的发票数据库，德勤这个名字在州福利系统项目里反复出现；指控和数字都是作者的说法，Miko 未核实；740 亿是作者把约 400 亿合同额和约 340 亿估算损失加在一起；合同是花出去的钱，损失是事后的代价，两种钱要拆开看；作者描述的旋转门：官员离职加入供应商、供应商的人去机构管 IT、再以顾问身份参与招标；作者也写明这些做法不违法；Miko 的理解：这是一份方法样本，可以让 agent 做采集、实体对齐、关联和出数，再找反例，最后由人审核发布
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-30-beaver-public-contracts/
- [你每天其实在练习什么？](https://x.com/alexeixbt/status/2086051211271196886) — 作者借神经可塑性谈反复行为如何影响习惯。对日常最有用的一问是，自己一遇到困难，实际反复做的动作是什么。（X 帖子 · 2026-12-30）
  - 收获：下一次碰到读不懂的段落，先写一句具体的问题，再开新标签页。一周后看留下了几个能回答的问题。；这是自我练习的提议。个人成长长文不能证明特定训练能改变大脑或带来某种人生结果。；作者说你和更好的自己之间差的是大脑里的物理连接，连接会随重复改变，好的坏的都一样：常用变强、不用变弱；作者的方案是先做几分钟高强度运动，马上学或练，当晚睡好；运动后几小时窗口的具体做法是作者转述，不是研究结论；脑扫描证据（出租车司机海马体、弦乐手左手区）多是相关研究，个案说明上限而不是常态；这是科普长文，不是医学建议
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-30-alexei-repetition/
- [你的 2027 目标定太低了：四次扩张操作系统](https://x.com/larsencc/status/2138363665397199235) — SpaceX 超级智能部门 Grok Bot 工程师 Larsen Cundric 长文：70 人村庄到湾区。AI 让一人做团队规模工作、互联网给全球分发，所以 2027 目标应大幅调高。四次扩张：野心（3 个参照人）、能力（20 固定任务测 agent/5 真实用户）、可见度（发 demo/基准/复盘）、运气面（每周外联=52 次/年）；1 月 1–7 日行动条。100 倍为修辞无指标；作者厂商员工立场与幸存者偏差已标注。（笔记 · 2026-12-30）
  - 收获：环境封顶野心：先写下 2027 年 12 月的胜利画面，再找 3 个参照人拆他们的早期决策。；信心落后于行动：挑一个现在解不了的问题，用 20 个固定任务或 5 个用户把进步量出来。；可见度是复利：问题/试了什么/发生了什么/证据，100 次浏览也行，一年十二个项目。；运气是面积：每周一次具体外联=52 次尝试；最坏结果只是被拒绝时，让对方决定。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-30-aiming-too-low-2027-larsen-cundric/
- [谁能过上 AI 的黄金时代？](https://x.com/satyanadella/status/2137211713187713495) — 借文艺复兴反问：后人眼中的技术黄金时代，是否也改善了当事人的生活？五道关口及退款 Agent 推演。（X 帖子 · 2026-12-27）
  - 收获：按工作流的真实结果验收，计入返工和申诉。；模型能给建议，不代表它有权代表人执行。；复盘要更新测试，跨组织响应要提前安排。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-27-satya-golden-age/
- [余票还是零，也该叫醒你吗？](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-26-when-silence-costs/) — 提醒能不能帮上忙，取决于收到它的人还有什么选择。（文章 · 2026-12-26）
  - 收获：这条规则很快就会碰到反例。零张变成一张，你们两人必须同行，仍然走不了。换个情形，余票始终是零，可你交代过「六点还凑不齐两张就提醒我，得赶在六点半前订大巴」。到了六点，页面纹丝不动，你却有了一个必须做的决定。；如果你只说了「有票叫我」，助手应在接单时就追问备选方案，还是等到有必要时再问？
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-26-when-silence-costs/
- [用 Opus 5.6 搭一个动效设计工作室](https://x.com/woodxbt/status/2135151437453631831) — 作者把做一条 3D 动效拆给 7 个各管一件事的 agent（导演、动画、美术、摄影灯光、声音、剪辑、审片），模型不生成视频，而是写代码逐帧画：先用七行简报说清动作，所有数字集中在一个 motion.json，动画前先审关键静帧，渲染后交给只读的审片 agent 按五张图挑错。文中跑分和成本是作者引用的，没有核实。（X 帖子 · 2026-12-25）
  - 收获：先静帧后动画：每拍一张关键静帧先审，构图和比例定了再动，返工最便宜；一个时钟、一个数字表：timing.json 管时间，motion.json 管弹簧阻尼、帧数、镜头焦距，画面和声音都从这里读，改一处全片一致；「顺滑」不是指令，阻尼才是：果冻 0.3、吉祥物 0.5、道具 0.6、logo 0.7、文字 1.0，轻重用蹲、空、挤的帧数来区分；审片 agent 只读不改，按样张表、重影、接触、接缝、眯眼五张图挑错；没有审片就不算完成；Miko 的理解：这套做法已整理成 miko-motion-design skill（简报、motion.json、关键静帧、样张审查、写回日志）
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-25-woodxbt-opus-motion-studio/
- [有票才叫醒我，什么变化才值得通知？](https://claude.ai/duet) — 页面上的时钟更新了，余票仍然为零。主动助手要记住用户在等什么，识别事件是否真正改变了决定，再选择提醒方式。（笔记 · 2026-12-25）
  - 收获：只更新时钟、余票首次出现和连续重复推送，分别观察助手的反应。；在提醒和购买之间保留清楚的授权界限。
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-25-proactive-agent-ticket-watch/
- [2027，用 AI 做一件你还想再玩一次的事](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-25-miko-2027/) — 一句“还没定”差点变成三十条鱼的订单。Michi 和 Koko 从这张小票出发，研究人们为什么愿意第二次打开一款 AI 应用。（笔记 · 2026-12-25）
  - 收获：区分询问和确认，再让工具下单。；用一周试验记录重复使用和纠错的成本。
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-25-miko-2027/
- [2027 翻 1000 倍？三句心法 + 一个周循环](https://x.com/digiii/status/2135354696713773264) — 一篇跨年励志长文：多找点乐子、把 2026 的包袱留下只管自己能控制的、对 2027 妄想式乐观再用自律证明，并给了每周日回看的清单和跨年前 9 天计划。文中读者数和赚赔都是作者自述；作者做交易，简介写在加密平台 Rollbit。（X 帖子 · 2026-12-24）
  - 收获：关键对句是后半句：妄想到相信它，自律到证明它；只有前半句就是空想；多找乐子是降低启动成本：不把每件事当考试，才敢更快开始、更多尝试；只管六样可控的事（反应、感受、说、做、注意力、专注），其余随他们去，就是控制二分法的口语版；Miko 的读法：一个大目标 → 一条赛道 → 每天第一个专注小时 → 上午小胜利 → 只看可控项 → 周日三问（有效、浪费、下一步）再校准
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-24-digiii-1000x-2027/
- [AI 页面为什么都停在默认值：给模型点东西看](https://x.com/tobiadonadon_/status/2124269680122638822) — Tobi 认为 AI 做的页面不是丑，而是每个选择都停在默认值：没有参照，模型就取最保险的字体、布局和颜色。办法是给它手做的参照和一份能读的做法，再用三条方法自检。文章是作者在推自家付费设计库 Construct Design（通过 MCP 接进 Claude 等工具），223 份设计等数字没有核实。（X 帖子 · 2026-12-23）
  - 收获：slop 的来路：没有参照，模型就取最保险的默认，人人同一页，结果不丑但平均；方法 1 认出四种默认长相：衬线加斜体的纸刊版、黑底紫光的发布页、四张 KPI 卡的仪表盘、黑底代码味的开发工具页；共享 3 个特征就算命中；方法 2 要一个招牌动作：一个别人会讲给朋友听的交互，滚动进入、悬停上浮不算；方法 3 换 logo 测试：把对手的 logo 放上来毫无违和，说明想法没上页面；Miko 的理解：这其实是 agent 基建，按描述检索设计像 Registry 发现，读做法生成像只注入需要的上下文，三道自检像评测守门
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-23-tobiadonadon-construct-design/
- [品味是一个系统：水箱、阀门和回流](https://x.com/kazdenc/status/2135403074046878065) — Kazden 把品味画成一个水箱：曝光、练习、信念经过注意力、次数、诚实三个阀门注水，选择和制作把它用出去，漂移是唯一的漏，交付后的反馈再流回来。同一张图套到 agent 上：agent 只能用到你写得出「为什么好」的那部分品味。（X 帖子 · 2026-12-23）
  - 收获：工具让谁都能做，稀缺的是知道什么是好的；水箱的水位决定做决定有多快，而且品味是局部的，换领域要重新装水；三个输入各有一个阀门：曝光要靠注意力留下，练习要靠次数，信念要靠诚实；看得多做得少、做得多看得少、作品像所有人，各对应一个卡住的阀门；唯一的漏是漂移：品味不用就硬化成习惯，还在做上次满意时的判断；交付后的世界回应是校准品味最好的回流；给 agent 装品味：参考例子要写为什么好，规则带理由和日期，检查器先于生成，交付后回写奏效的规则，定期清理过时规则
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-23-kazdenc-taste-is-a-system/
- [Pi Roam、ChatGPT、Codex 和 Claude Code 怎么选？](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-22-ai-tools-comparison/) — 跟着一次发布，比较四种工具在哪里运行命令、谁能看到结果，以及电脑断线后工作能否继续。含英文对照表与试用方案。（笔记 · 2026-12-22）
  - 收获：共享页面和共享执行环境的权限边界不同。；先确定谁需要接手，再决定结果保存在什么地方。
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-22-ai-tools-comparison/
- [Software Singularity：造软件比计划软件还快](https://borischerny.com/ai/2026/12/21/software-singularity.html) — Boris Cherny 认为编程每换一个时代，摩擦就降一个数量级：机器码、高级语言，到现在用提示。Anthropic 几乎全部代码由 Claude 写，瓶颈变成把要做什么说清楚；他说的软件奇点是造软件比计划软件还快，不需要超人智能。文中数字多来自 Anthropic 自己，作者是 Claude Code 负责人。（博客 · 2026-12-21）
  - 收获：摩擦逐级下降：会写软件的人从 1955 年约 1,200 人到 2025 年约 4,700 万，提示让潜在人数变成几十亿（作者的估算）；瓶颈一路上移：写代码基本交给模型以后，审查、发布、跨团队协调和“把问题说清楚”成了最慢的一环；规划周期跟着变短：Claude Code 团队的路线图从 4–6 个月一份缩到 1 个月，最后改成迭代式流程；教训是失败要变成用例：一次 bug 漏过人工和自动检查，修完后把它变成测试，新模型再跑一遍
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-21-bcherny-software-singularity/
- [重读《思考，快与慢》时，我把答案盖住了](https://read.douban.com/ebook/537213/) — 一幅流畅的解释图很容易带来熟悉感。想知道自己是否理解，可以先合上书，预测一个陌生案例，再回头看看自己忽略了什么。（书 · 2026-12-20）
  - 收获：把对一段经历的事后评分和当时连续记录的体验分开，两个问题的答案可能不同。；对书里的实验逐项看复现证据。一项结果受到质疑，不能替代对其他研究的判断。
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-20-miko-reading-fast-and-slow/
- [没人认识你时，怎么在 X 上长起来](https://x.com/MaximLevoshin/status/2134111191274328459) — 作者自述 9 周发了 1,722 条帖子，粉丝从约 100 涨到 136,749。他的结论是：增长来自给陌生人写、发得够多去撞上少数爆款、爆了当天就发更好的第二版；文中数字都是作者自己的说法。（X 帖子 · 2026-12-20）
  - 收获：命中是概率不是手艺：作者估算发 10 条至少一条破 10 万的机会约 29%，30 条约 64%，所以先求量再求形；同样的话换时机能差百倍（作者的四行自我介绍：1,868 对 176,602 次浏览）；爆了就当天发 V2，再把同一形状换到新话题；作者说 X 给小号约两小时窗口；他转述的权重里一次“复制链接”约等于 28 个赞，“不感兴趣”和举报是重罚；把“关于我”改写成“关于你”：同一件事，从读者的角度起头才会被陌生人转发
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-20-maximlevoshin-grow-on-x/
- [技术之外，工程之内（试读版）](https://x.com/Lain_Ego0/status/2134536735375990963) — 作者通过电源工程师、风扇降噪和 AI 辅助测量案例，讨论工程专业化、个人可迁移能力、问题定义、独立验证及职业主体性。原文为个人访谈反思，不是统计研究。（X 帖子 · 2026-12-20）
  - 收获：判断力不仅来自工具熟练，还来自识别前提、选择实验和理解真实约束。；AI 实现速度提高时，应区分可验证的任务产出与学习过程；将失败和验证方法固化为可迁移的经验。；成熟工程师降低个人瓶颈，使系统更易交接；不要把不可替代性当作安全感的唯一来源。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-20-lain-engineering-judgment/
  - 作者原文：https://x.com/i/article/2134532396355911681
- [How I unslop design](https://x.com/hewarsaber/status/2133864530132214094) — AI 做的界面一眼能认出来，作者叫它 slop：一类是 AI 多加的东西（眉标、Emoji、发光、滚动动画），一类是默认选错（紫色渐变、Lucide 图标、差不多的间距、理想化的假数据）。办法是第一轮先删，再用七项检查把品味写成 DESIGN.md 里的规则。（X 帖子 · 2026-12-18）
  - 收获：第一轮永远是删：缩短文字、删整块说明、禁用箭头和中间点这类符号；命名要具体，按钮悬停色叫 hover，不叫 quiet；一种字体三个字号，层级也可以靠把次要信息调浅；间距只用刻度里的值，嵌套圆角用 外 r = 内 r + padding；颜色要有含义、强调色要少、中性色分级；只用一套图标；让 agent 读后端限制和数据库 schema，用真实数据设计；发现一种 slop 就写进 DESIGN.md 或设计 skill，下一轮几十个 agent 起草时从一开始就不会犯（这是作者的工作方式，不是测出来的结论）
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-18-hewarsaber-unslop-design/
- [How the Claude Code team uses Artifacts](https://claude.com/resources/articles/how-the-claude-code-team-uses-artifacts) — 做一个 artifact 之前先问它会有用多久：短期型用完就扔，好用的版式存成 skill；长期型要有人负责，靠固定链接、连接器、存储数据和云端定时任务保持最新。（博客 · 2026-12-17）
  - 收获：同一天做的会议简报再没人打开，项目追踪器却一直在更新，区别在有没有人维护；长期型保持最新的四个手段：一个固定链接、打开时拉连接器数据、跨访问存储数据、云端定时任务；连接器默认用查看者自己的身份，不是发布者的；短期 artifact 扔掉前先把好用的格式存成 skill
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-17-claude-code-team-artifacts/
- [从第一性原理出发，先拆掉哪条假设？](https://x.com/BookNoteApp/status/2132830542512943392) — 把问题写成目标、约束和暂时接受的假设。先找一条成本低、能被反例推翻的假设，再决定是否需要重做整个方案。（X 帖子 · 2026-12-16）
  - 收获：例如任务要求当天送达，沿用现有审批流程可能只是习惯。；分别标出客观限制、制度要求和历史选择，再检验替代方案。
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-16-booknote-first-principles/
- [Tech Credit：把活留给下一代模型](https://x.com/bcherny/status/2133385146942529738) — Boris Cherny 观察到，模型变强以后，团队里有人会把功能推迟一两个月，等更强的模型来做得更快更好。他把这叫 Tech Credit，和技术债正好相反；后来又说也可以叫 tech deflation。（X 帖子 · 2026-12-16）
  - 收获：原因是进步在加速、人的时间机会成本变高：一小时用来发布东西，常常比一小时慢慢啃一个未来模型很快就能解决的问题更值。；他也写了不那么好听的解读：工程师变懒了，越来越不想做模型没法比较自主完成的活。；这是一条个人观察，没有给数据。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-16-bcherny-tech-credit/
- [Background Agents and the Notification Budget](https://tianpan.co/blog/2026/05/13/background-agents-notification-budget-attention-economy) — 主张为所有后台智能体设一个共享的注意力预算，而不是让每个智能体各自决定打扰频率。（博客 · 2026-12-10） [示例]
  - 收获：建议每天主动通知上限约 3 到 5 条，跨所有智能体合计；把"已执行、已忽略、已关闭"作为不同信号分别追踪；这是作者观点，不是实测结论
- [Principles of Mixed-Initiative User Interfaces](https://www.erichorvitz.com/chi99horvitz.pdf) — 经典论文：在不确定用户目标时，用期望效用在"不做、询问、直接做"之间选择。（论文 · 2026-12-10） [示例]
  - 收获：两个概率阈值：低于第一个保持安静，两者之间先询问，高于第二个直接行动；专注程度会抬高打扰的代价，从而抬高行动门槛；二十多年后仍是主动式智能体决策最清晰的框架
- [让 AI 边做边教，怎样知道自己学会了？](https://x.com/suoha_ai/status/2129810628533440681) — 把一次改动当成练习。先预测它会改变什么，再请助手指出验证位置，最后离开提示独立处理一个新例子。（X 帖子 · 2026-12-08）
  - 收获：复述解释只能证明能跟上推理。；把输入换成边界条件，让学习者先写出预期结果。
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-08-suoha-lauren-prompt-field-guide/
- [把知识点变成玩家必须用到的规则](https://github.com/HKUDS/Game-Anything/blob/main/README.md) — 如果玩家能靠记住按钮位置赢得关卡，通关就很难说明理解。让概念直接决定行动后果，才有机会观察学习迁移。（代码库 · 2026-12-07）
  - 收获：换一套场景和物品，保留相同的底层关系。；让玩家在行动前预测结果，失败后指出哪条判断需要修正。
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-07-game-anything-learning-lab/
- [AI 创作里的审美从哪里来？](https://x.com/ElevenCreative/status/2129269239810814156) — 同一模型可以给出迥异的作品。生成前选择了什么参考、构图服务于什么情绪、最后舍弃哪些镜头，都会改变成片。（X 帖子 · 2026-12-06）
  - 收获：先为一个镜头写出观众应该注意到的动作。；比较两个版本时只改一个视觉决定，观察注意力落点有没有变化。
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-06-elevencreative-taste-notes/
- [让 AI 当编辑，保留自己的判断](https://felixrieseberg.com/the-slop-machine-is-a-great-editor/) — 先把自己真正想说的话写下来，再请模型站在读者一边指出跳步、含糊和缺少例证的地方。作者负责决定哪些批评值得采纳。（博客 · 2026-12-04）
  - 收获：先问读者可能在哪里失去线索。；修改后请另一位读者复述论点，看他保留的是主张还是修辞。
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-04-felix-ai-as-editor/
- [把目标放大，把验证做实](https://x.com/addyosmani/status/2128026328871952420) — 模型让尝试更多方案变得便宜。团队最终交付的量还取决于能审清多少方案、能否及时做决定，以及谁为后续维护负责。（X 帖子 · 2026-12-02）
  - 收获：为每次尝试指定可观察的成功条件。；同时跟踪进入评审、通过验收和上线后返工的数量。
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-02-addy-ambition-verified-throughput/
- [别把熟悉当学会](https://x.com/mscIzzz/status/2127138717294883261) — 跟着答案读完一遍容易产生掌握感。换一个例子后能独立找出错误、解释原因，才说明练习产生了迁移。（X 帖子 · 2026-12-01）
  - 收获：先写自己的答案，再对照反馈。；隔一天把关键条件换掉，检查是否还会犯同一种错。
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-01-learn-by-correction-notes/
- [好开头之后，故事怎样留住观众？](https://x.com/tuanle/status/2127094045239566601) — 这份读记依据公开二手材料梳理叙事方法。吸引一次停留、引导观众看完和让人事后记住，是三个不同目标。（X 帖子 · 2026-11-30）
  - 收获：用同一段故事测试两个开场，保持后续剪辑相同。；分别观察开头留存、完成率和事后复述，不把一个指标当作全部效果。
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-11-30-storytelling-five-beats/
- [从 Instagram 到 Sora，怎样把原型做成产品？](https://www.developing.dev/p/e077-thomas-dimson) — 技术原型最容易展示新奇的一刻，产品还要回答用户为何愿意回来。读这场访谈时，可以分别观察创意、迭代速度和真实使用行为。（播客 · 2026-11-30）
  - 收获：为原型提出一个能被用户行为推翻的假设。；把第一次试用与一周后主动回访分开衡量。
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-11-30-dimson-engineering-notes/
  - 节目视频：https://www.youtube.com/watch?v=zpWpkD8PCSs
- [Agent 做事，人怎么把关？](https://x.com/addyosmani/status/2117512471930167377) — 执行变快之后，人仍需要审视目标、寻找能推翻结论的证据，并对上线决定负责。先明确哪些结果会改变自己的决定，再请助手收集材料。（X 帖子 · 2026-11-30）
  - 收获：把已观察的事实与模型的推断分栏记录。；找一个结论可能失效的场景，让独立评审复查。
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-11-30-critical-thinking-agents-notes/
- [How to be more ambitious: a tutorial for humans with models](https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/) — 讲有了强大的模型之后，人应该怎样把目标定得更大、做法改得更大胆。我据此整理了收获，并对照检查了自己的工作流。（博客 · 2026-10-26）
  - 收获：瓶颈常常不在模型，而在人敢不敢把任务交出去；值得定期回看自己的工作流，找出还在手工做的部分
- [Mind Your Tone: Investigating How Prompt Politeness Affects LLM Accuracy](https://arxiv.org/pdf/2510.04950) — 一篇很短的论文：在 GPT-4o 上，语气越粗鲁的提示词，选择题准确率反而略高。（论文 · 2025-10-11）
  - 收获：语气是会影响结果的变量，不只是礼貌问题；结论来自单一模型和小规模测试，换了新模型很可能不同
