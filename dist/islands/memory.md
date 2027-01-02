# 记忆与上下文（记忆书林）

智能体怎么记住事情：对话存储、上下文的选择、压缩和传递。

相连的岛：AI Agents、AI

## 现在的见解
由 Claude 根据岛上的阅读整理，会随新的阅读更新。

- [有把握 · 2026-12-17] 难的不是记住，而是记什么、什么时候作废、什么时候去查。（依据：Agent 记忆 5 篇好文清单、Memory in the Age of AI Agents: A Survey）
- [有把握 · 2026-12-17] 边干边记不够，还要离线回看原始日志、纠错并整理笔记，也就是“做梦”。（依据：讲透 Agent Memory：从怎么记，到为什么需要“做梦”、Sleep-time Compute: Beyond Inference Scaling at Test-time、Agent 记忆 5 篇好文清单）
- [有把握 · 2026-12-17] 上下文要按需发现，不要一开始全塞进去：工具、文件、子任务都可以延迟展开。（依据：Dynamic context discovery、Tool search tool、Agent Context Engineering）
- [有把握 · 2026-12-17] 压缩上下文要顺着 KV 缓存来：在原对话末尾追加总结请求，用上前缀缓存，再带着摘要继续。（依据：ok,这是我关于上下文压缩所知道的一切、Agent Context Engineering）
- [试探 · 2026-12-17] 把经验提炼成可复用的策略或手册，增量更新，而不是整段重写。（依据：Agentic Context Engineering (ACE)、ReasoningBank: Scaling Agent Self-Evolving with Reasoning Memory）
- [有把握 · 2026-12-20] 离线整理（dreaming）正在变成常驻 agent 的标配：白天只随手记，夜里把笔记合并进长期记忆，能改行为的改动（如技能改进）先写成提案等人审。（依据：Patterns for building persistent agents、Agent 记忆深度解读：从对话缓冲到“做梦”、讲透 Agent Memory：从怎么记，到为什么需要“做梦”）
- [试探 · 2026-12-23] 记忆系统里「写」可以单独拆出来训练和评测：固定检索和答题，只比较写入器，就能看清写得多全和写得多短之间的取舍；MemoraX 报告压短一半只掉约 3 分，数字来自作者自测。（依据：MemoraX W1：在 9B 模型上专门训练记忆写入器、Agent 记忆深度解读：从对话缓冲到“做梦”）
- [试探 · 2026-12-24] 长对话的质量不取决于压得多晚，而取决于压完能不能查回原话：提前到 0.6 窗口在后台换段几乎不掉分还更省，关掉原文检索才明显掉分；跨段必须保住的纠正和约束放进窗口外的账本，不放进摘要。数字来自 MiniMax 技术报告自测。（依据：面向人类注意力的 Harness 工程：拆解 MiniMax Bunny 的核心机制、ok,这是我关于上下文压缩所知道的一切）
- [试探 · 2026-12-30] 多 Agent 交接后的上下文会过期：交接时的快照不知道之后的更正，接手方也不会回头看。可行的做法是把读取记成带版本的读集，来源变化时只推差异、交付前再核对；作者实验里更正全部送达但采纳率没有因此提高，送达和采纳要分开看。（依据：交接写对了，为什么 Agent 还是会用旧决定？）
- [试探 · 2027-01-01] 个人记忆的价值在可携带：对一个人的理解应跟着人走、一生复利，推断出来的部分要能看、能改、能删。（依据：2027，个人模型之年：AI 懂世界，还不懂你、记住了「这周改到周四」，下周怎么办？）

## 学习路径
- 入门：[讲透 Agent Memory：从怎么记，到为什么需要“做梦”](https://x.com/chasen_liao/status/2132405033723379929) — 中文精读，讲透记忆为什么要“做梦”
- 入门：[Dynamic context discovery](https://cursor.com/blog/dynamic-context-discovery) — 按需找上下文，而不是全塞进去
- 进阶：[Agent Context Engineering](https://x.com/xiangnong111/status/2131323608366764503) — 上下文管理的每一步都有实验数据
- 进阶：[ok,这是我关于上下文压缩所知道的一切](https://x.com/chengyongru/status/2133118826011357482) — 怎么压缩上下文才不破坏 KV 缓存
- 进阶：[Agentic Context Engineering (ACE)](https://arxiv.org/pdf/2510.04618) — 把上下文当成会演化的手册
- 前沿：[ReasoningBank: Scaling Agent Self-Evolving with Reasoning Memory](https://arxiv.org/abs/2509.25140) — 从成功和失败里提炼可复用的策略
- 前沿：[Sleep-time Compute: Beyond Inference Scaling at Test-time](https://arxiv.org/abs/2504.13171) — 利用空闲时间预先整理记忆
- 前沿：[Agent 记忆 5 篇好文清单](https://x.com/chasen_liao/status/2133098030828323197) — 5 篇记忆好文，按怎么记、怎么查、怎么管串起来

## 还在想的问题
- 记忆什么时候该作废？谁来决定？
- 多个 agent 共享记忆时怎么避免互相污染？

## 标签
智能体记忆（30）、上下文工程（19）、评测（7）、智能体架构（5）、上下文压缩（5）、自我改进（5）、学习路线与综述（3）、AI 产品与发布（2）、提示缓存（2）、AI 预测与未来（1）、安全与权限（1）、RL 环境（1）、KV 缓存（1）、可观测性（1）、编程智能体（1）

## 条目（35）
- [2027，个人模型之年：AI 懂世界，还不懂你](https://x.com/davieball/status/2138154465538761023) — hey.me 创始人 David Ball 的 X 长文，也是他的产品 ME✦ 的发布帖：2025 人人有助手、2026 有 agent、2027 会有自己的模型。今天的 AI 懂世界，但回答“我该怎么选”最缺关于你的信息；你在各家 AI 对话里已说过很多关于自己的事（听从和忽略的建议、说的和做的差距），却散在不同公司、换产品就丢；所以应有一个可携带、由你掌控、一生复利的个人模型，接到购物、旅行、日程、健身等 agent。原文没有技术细节，评论区有人指出靠记忆就能个性化、不必改权重。预测和产品说法为作者所给，Miko 未试用。（X 帖子 · 2027-01-01）
  - 收获：懂选项和懂你是两种知识：“我该怎么选”主要卡在关于你的信息；对话里最有用的信号是行为证据：你听从或忽略的建议、嘴上说重要的事和实际花时间的事；全文最站得住的是可携带：对自己的理解不该锁在某一家 AI 里；“个人模型”更像模型外的一层个人记忆（画像或检索图谱），作者说它随底座变强而更有用，这与改权重不符（Miko 推断）；Miko 的理解：作者最看重“你没说过的事”，推断出来的部分要能看、能改、能删，敏感推断默认不存；这是产品发布帖，留意立场
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2027-01-01-davieball-own-personal-model/
- [存记忆不够：MemOrch 三态分拣与前置过滤](https://x.com/sermakarevich/status/2138576323664859315) — DeepMind MemOrch 记忆利用编排：Active/Shadow/Unused 三态、优先级安全>查询规则>个性化、前置过滤；论文过度个性化 -19.6pp、安全 -24.5pp。作者开源 governor 给编码智能体，但 1-call 快速版无评测，论文数字不能搬。（X 帖子 · 2026-12-31）
  - 收获：三态+前置过滤采用；后置审计只用于高风险。；Shadow 仍注入、裁判看全部记忆——隐私要故障关闭。；实现版改造后试用，先自建评测。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-31-memorch-memory-utilization/
  - 论文：https://arxiv.org/abs/2612.45291
  - 仓库：https://github.com/sermakarevich/memorch
- [今天才记下，今天还有效吗？](https://arxiv.org/abs/2501.13956v1) — Zep 把两件事分开记。一件是系统在什么时候写下或撤销一条记录，另一件是这条事实在什么时候成立。（论文 · 2026-12-30）
  - 收获：周五补录一张周三送到 B 店的单据。问「周三送去哪儿」和「周五应该送去哪儿」，能用同一张单据回答吗？；单据能证明那次送到哪里。要回答默认地址，还得找到原先的约定。
- [上周在 B 店，这周还在那里吗？](https://openai.com/index/chatgpt-memory-dreaming/) — OpenAI 用旅行举例。出发前的「要去新加坡」，行程结束后应当变成「去过新加坡」。后台整理记忆时，时间也会改变一句话的意思。（博客 · 2026-12-30）
  - 收获：把「这周三我在 B 店值班」放到下周一再读。助手能说清是哪一周，又能保留平时送到 A 店的约定吗？；这是产品团队对记忆更新的说明。具体哪一条被正确更新，还要实际核对。
- [存下来的，眼前就能看到吗？](https://arxiv.org/abs/2310.08560v2) — MemGPT 把模型当下能读到的内容和外部存储分开。要用旧记录，得先把它调回来。（论文 · 2026-12-30）
  - 收获：先让助手找出「平时送到 A 店」这条约定。只看见最近那句「周三在 B 店」，够不够填地址？；图 3 描述了一种记忆架构。别的助手可能用不同的方法找回旧记录。
- [别存、忘掉、这次别用，有什么区别？](https://arxiv.org/abs/2612.16892v1) — MemCtrl 把记忆控制拆成三件事。新信息不要写入，旧信息彻底移除，或暂时停用、以后还能用。作者同时检查助手能否继续使用获准保留的信息。（论文 · 2026-12-30）
  - 收获：只用虚构数据。门禁码从一开始就不存。旧联系电话要删除。A 店地址这单先不用，下周还要找得到。；检查回答能发现有没有用错信息。要确认后台是否真的清除，还需存储侧证据。
- [删掉一页上下文，还能回到原记录吗？](https://rlancemartin.github.io/2026/01/09/agent_design/) — Lance 梳理了几种长任务中的信息管理办法。有的助手把工具返回的长内容另存为文件，需要时再读回来，给当前工作留出空间。（博客 · 2026-12-30）
  - 收获：把两次退款的长日志换成一行摘要和两个记录编号。找一个没看过日志的人，试试能否靠编号找出原始时间。；文件会过期，接手的人也可能没有权限。保留入口以后，要实际试一次回查。
- [长期记忆测什么？旧答案变了怎么办？](https://arxiv.org/abs/2410.10813) — LongMemEval 用 500 道问题评估五类能力，包括跨会话推理、时间推理、知识更新，以及信息不足时拒绝编造。（论文 · 2026-12-30）
  - 收获：放入「以前住上海，后来搬到广州」。分别问去年、现在和从未提过的门牌号，三种回答的依据不同。；单独记下一条事实和沿时间线选对事实，不能用同一道测试代替。
- [把问答存回笔记，下次还能找到证据吗？](https://x.com/karpathy/status/2039805659525644595) — Karpathy 把原始材料和模型整理的笔记分开保存，用反向链接连起来。有价值的问答会回到笔记库，他也让模型寻找其中的冲突。（X 帖子 · 2026-12-30）
  - 收获：给一句「退款已经到账」加一条原始凭据。隔天只打开笔记，看看能否找到那笔流水，并分清申请时间和到账时间。；这是作者的个人工作流。重复引用同一条回答，不会多出一份独立证据。
- [搜到「改送 B 店」，少了哪几个字？](https://www.anthropic.com/research/contextual-retrieval) — Anthropic 把能说明来龙去脉的短句加到文档片段前面，再做检索。在文中选用的配置下，前 20 段的检索失败率从 5.7% 降到 2.9%。（博客 · 2026-12-30）
  - 收获：比较「只在本周三送到 B 店」和「以后都送到 B 店」。只搜到「送到 B 店」，能替我决定下周的地址吗？；原文比较的是检索结果，指标为 1 − recall@20。2.9% 是同时使用带上下文的向量检索和 BM25 的结果，不能当成订单出错率。
- [长任务里，哪些东西值得一直放在眼前？](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) — 团队介绍了按需获取上下文、压缩对话、结构化记笔记和把部分探索交给子助手等做法。（博客 · 2026-12-30）
  - 收获：准备一份简短交接单，只保留目标、不能触碰的限制、已确认事实和回到原始材料的入口。换一个助手接着做。；压缩可能丢掉后来才重要的细节。用接班人能否找回依据来检查。
- [Agent 记忆趋势地图：从「记不记得住」到「什么时候压缩」](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-30-agent-memory-trends-map/) — 自己做的一篇 agent 记忆综述：从 Hatchery 的《The bitter lesson for agent memory》出发，把 miko-atlas 里四十来篇记忆相关精读和 12 月的反驳、基准、论文串成一张地图。讲信息在写入、整理、读取三个时刻被压缩，六个正在发生的转向，五场还没吵完的争论，八个值得做的研究方向，论文和生产的差距，以及把记忆当成带账本的缓存来设计。作者自报、二手数字、共识和 Miko 观点分开标注。（笔记 · 2026-12-30）
  - 收获：已有共识：原始事件日志是唯一事实来源，派生出来的记忆只是加速层，互相反驳的几家也都认同。；最大的争论是直接查原始日志还是写入时就提炼好；谁更省，要看同一段历史会被读多少次、问题能不能提前猜到。；评测在从一问一答转向「从经验里学会做事」；带记忆的结果波动很大，省 token 比提升成功率更靠得住。；产品基本都上线了离线整理，论文里却很少研究；删除传播、租户隔离、写入来源几乎没人测。；八个值得做的方向里包括算力放在哪个时刻的成本模型、没有查询时的召回、经验的验证与退役、防投毒、多 agent 共享记忆的一致性。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-30-agent-memory-trends-map/
  - Agent Memory 趋势：苦涩的教训与下一步（同题另一篇）：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-30-agent-memory-trends/
  - Agent 记忆深度解读：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-19-agent-memory-deep-research/writeup.html
- [Agent Memory 趋势：苦涩的教训与下一步](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-30-agent-memory-trends/) — 2026 年末 agent memory 重心从选存储转到压缩计算何时付、谁决定、如何证明记忆改变行为而不泄漏/中毒/删不掉。Hatchery 苦涩教训与 Hindsight 反方收敛：不可变原始日志为真相 + 带溯源派生视图（图/索引/缓存）+ 智能搜索兜底。八流派、基准演进召回→行动→迁移→伤害、十项研究方向与八项工业张力。（笔记 · 2026-12-30）
  - 收获：图谱降级为派生视图：记忆本身是事件日志，图优化信息气味、失效、权限、删除。；争论本质是摊销点：交互/深查/后台工作负载决定缓存、巩固还是现搜。；基准从召回走向伤害：跨域泄漏中位 53%、谄媚 97%，遗忘成功率仅 2–15%。；先量重复犯错率：用自己的轨迹做迁移优先评估，比追 LoCoMo 分数有用。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-30-agent-memory-trends/
  - Hatchery 原文：https://hatchery.build/blog/the-bitter-lesson-for-agent-memory
  - Hindsight 反方：https://hindsight.ai/oss/blog/2026/12/07/bitter-lesson-of-the-bitter-lesson
- [记住了「这周改到周四」，下周怎么办？](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-26-memory-exceptions/) — 给同一段对话换两个提问日期，就能看出智能体有没有把一次例外当成长期习惯。（文章 · 2026-12-26）
  - 收获：这类错误有个麻烦之处。要是只在改约当天提问，几乎看不出来。把家庭聚餐直接改写成「每周四」的系统，和完整保留前因后果的系统，当天都能答对。过了这个星期，两者才会分出高下。；如果群里只说了「老时间见」，助手要找到哪些证据，才有把握替你在日历上圈出那一天？
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-26-memory-exceptions/
- [MemoraX W1：在 9B 模型上专门训练记忆写入器](https://arxiv.org/abs/2612.37536) — 作者认为记忆系统里「写什么、怎么写、写多长」是一项要专门训练的能力：在 Qwen3.5-9B 上先 SFT、再两段 RL（先求写好、再求写短），把检索、答题和评分全部冻结，只评写入器。作者报告 Efficient 版比 Quality 版少用 52.1% 的记忆 token，离线 QA 只降 3.13 分，私有基准总分 75.54 领先 EverMemOS 等；数字都是作者自测，私有基准由开发者自己出题。（论文 · 2026-12-23）
  - 收获：一条记忆五个字段：类别、主体、关系、自足的事实句、指回原文的证据 id；只增不改，只写当前回合里的新信息，状态变了就追加一条，没东西值得记就输出空；两阶段 RL：Quality Writer 先把 QA 分推到最高、写得长，Efficient Writer 再加长度惩罚压短；是两套独立权重，不是一个模型的两种模式；奖励回路：同一片段采样多份记忆，冻结的答题模型只看记忆答题，评委按 rubric 打 0–1 分，加长度惩罚后用 GRPO 组内比较；把「写」单独拆出来当一个可训练、可单评的模型，下游全部冻结，才看得清写入质量和存储长度之间的取舍
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-23-memorax-w1-memory-writer/
- [记忆系统能否在遇到问题时再决定怎么查？](https://hatchery.build/blog/generating-retrieval-algorithms-at-test-time) — 一条跨项目约定可能只在旧评审的结尾出现。先把每场对话压成摘要会丢失线索。保留有出处的事件，让检索在具体任务到来时再选择查询方式，提供了另一种取舍。（博客 · 2026-12-23）
  - 收获：查到相似文本之后，还要回读上下文，确认约定的适用范围和有效期。；把固定检索与按任务生成查询放在同一批问题上，记录召回、误用、延迟和总成本。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-23-hatchery-retrieval-at-test-time/
  - 上篇：https://hatchery.build/blog/the-bitter-lesson-for-agent-memory
- [Agent 记忆深度解读：从对话缓冲到“做梦”](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-19-agent-memory-deep-research) — 自己做的一次深度调研：agent 记忆从把聊天记录塞回提示词，演进到“文件夹 + 日志 + 夜里整理它们的进程”。覆盖发展史、各家实验室和开源方案、记忆类型、dreaming（离线整理），以及对 2027 年的看法。（笔记 · 2026-12-19）
  - 收获：记忆形态跟着模型能力走：4K 时代靠缓冲和摘要，函数调用后模型自己分页（MemGPT），推理变强后退回到朴素的文件夹 + grep；2025–2026 年的共同转向是写入时少做、离线多做：多家推出了名为 dreaming 的后台整理进程；独立评测里纯文件系统和 BM25 常常不输专门的记忆产品，厂商自报分数难复现；检索结构不是胜负手；剩下的难题是信任：事实来源、过时信息、权限、删除、记忆投毒、多 agent 并发写；情景记忆是唯一的原始事实，语义和程序记忆都从它推导
- [Agent Memory：从记住，到学会](https://www.anthropic.com/research/components-of-agent-memory) — 从记忆网络到 Dreaming，比较 10 类架构路线。用两张长图区分语义、情景、程序性、工作记忆和底座，附实验与 2027 可证伪判断。（笔记 · 2026-12-18）
  - 收获：答对不等于库里记对，需要分别核验写入、检索和行动。；强模型可能简化找与写，不能替代权限、撤回、时效和真实回执。；从原始证据与可审计事件开始，只有验证确实受益才加 Dream 或图谱。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-18-agent-memory-field-guide/
- [ok,这是我关于上下文压缩所知道的一切](https://x.com/chengyongru/status/2133118826011357482) — nanobot 维护者讲上下文压缩：关键不是怎么删，而是怎么在不破坏 KV cache 的前提下删。快到上限时在原对话末尾追加一句“总结成不超过 N 字”，蹭前缀缓存价格，再清空上下文、带着摘要继续。（X 帖子 · 2026-12-16）
  - 收获：滑动窗口和分块滑窗都会让前缀缓存从错位点起全部失效；工具定义放在最前面，一变命中率就归零。；要提前估算 token、留出生成摘要的空间；已发前缀的 token 数直接复用 provider 的返回值。；空闲时、缓存快过期前主动压缩，摘要还能沉淀为 agent 记忆。；压缩只影响发给 API 的部分，完整历史留在库里，再给模型一个搜索历史的工具。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-16-context-compaction/
- [Agent 记忆 5 篇好文清单](https://x.com/chasen_liao/status/2133098030828323197) — Chasen 把 5 篇讲 agent 记忆的文章按“怎么记、怎么查、写进去之后怎么管”串起来：Anthropic、Hatchery、Databricks MemCurrent、Marmelab、AWS AgentCore。共同线索是难的不是记住，而是记什么、何时作废、何时去查。（X 帖子 · 2026-12-16）
  - 收获：Hatchery：让 agent 直接用 SQL + 全文检索查原始日志，在自家基准上追平或超过专门的记忆系统；dreaming wiki 主要帮弱模型。；Databricks：原始会话和提炼文件两层都要；用户明确要求走工具立刻写，其余交给后台 dreaming（内部评测，数字为厂商自报）。；Marmelab：项目记忆放进 Git 里的 Markdown，像代码一样走 PR 评审，难点是撤掉已经不成立的旧决定。；AWS：记忆会变垃圾场，关键在写入前过滤（能实时查到的就不记）和按类型触发检索。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-16-agent-memory-reading-list/
- [讲透 Agent Memory：从怎么记，到为什么需要“做梦”](https://x.com/chasen_liao/status/2132405033723379929) — 对 Anthropic《The components of agent memory》的中文精读：记忆是对未来需求的预测，在线边干边记不够，还要离线“做梦”回看原始日志、纠错并整理笔记。（X 帖子 · 2026-12-14）
  - 收获：强模型学会只记不记就会丢的东西：宝可梦里 Fable 5 用 9 份文件拿 4 枚徽章，Sonnet 3.7 写了 413 份只拿 1 枚；别给强模型写死该记什么，讲清记忆的用途更有效；硬性规则只对较弱的模型有帮助；做梦能对照原始日志纠正记错的事实、把海量日志编成互相链接的 Wiki，Wiki 加搜索答题率从 54% 到 61%；顶层注入要克制，细节下沉到子文件；多 agent 共写一张表会互相覆盖，改成各写各的页面后关键事实保留率到 100%
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-14-agent-memory-dreaming/
- [Agent Context Engineering](https://x.com/xiangnong111/status/2131323608366764503) — 用 DeepSeek 做实验，把 agent 的上下文管理拆成缓存边界、工具结果清理、锚点压缩加文件记忆、异步压缩和子智能体几块，每一步都有数据。（X 帖子 · 2026-12-11）
  - 收获：提示缓存是严格前缀匹配，改前缀就失效；工具结果要原地替换成 [cleared]，阈值调高、少而大地清，缓存命中率能从 12.9% 回到 97.7%；只做压缩会丢信息（召回 9/16），配上外部文件记忆才回到 16/16，两轮总成本降一半：压缩和记忆要一起用；异步压缩靠水位线和单飞保护，把切换停顿从 14 秒降到几乎为零；三维蓝图：时间靠主窗口，存储靠 /memories，空间靠子智能体隔离嘈杂的只读探索
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-11-agent-context-engineering/
- [Sleep-time Compute: Beyond Inference Scaling at Test-time](https://arxiv.org/abs/2504.13171) — 在用户提问之前，利用空闲时间预先整理上下文与记忆，减少提问时的推理开销。（论文 · 2026-12-10） [示例]
  - 收获：同等准确率下，测试时计算量约减少 5 倍；离线整合记忆是主动式智能体的重要基础；与 Letta 的后台记忆智能体思路一致
- [怎样记住可复用的方法？](https://www.databricks.com/blog/memcurrent-designing-persistent-memory-production-agents) — 上一次分析找到的表、筛选口径和验证方法，通常比查出的数字更值得复用。让系统能回溯和纠正这些方法，才能减少重复探索。（博客 · 2026-12-10）
  - 收获：保留结论对应的来源、时间和适用范围。；换一版表结构再测试，检查旧经验失效时能否重新查证。
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-10-databricks-memcurrent-notes/
- [Agent 只搜旧轨迹够吗？](https://www.letta.com/blog/is-search-all-you-need/) — 搜索可以找回原始证据，后台提炼则可能把多次经历变成下次能直接使用的方法。两者引入的成本和错误不同。（博客 · 2026-12-04）
  - 收获：对比只查轨迹、预先提炼和混合方案。；加入规则刚被纠正的案例，记录旧结论被误用的次数。
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-04-letta-trajectory-search-dreaming/
- [旧对话里，什么才是值得留存的证据？](https://hatchery.build/blog/the-bitter-lesson-for-agent-memory) — 未来的问题很难在写摘要时预测。让检索结果能指回原始记录，才能区分确实说过的话和系统后来推断的偏好。（博客 · 2026-12-02）
  - 收获：选一条被后来消息修订过的约定做回放。；分别记录找到旧证据、找到修正和最终正确使用的比例。
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-02-hatchery-agent-memory-notes/
- [Agent 怎样记得住，又能接着做？](https://x.com/Tao100086/status/2127671985564160370) — 上下文负责这一步需要知道什么，长期记忆保存未来可能复用的经验，任务状态记录现在做到了哪里。把三者混在一份摘要里会让恢复变得含糊。（X 帖子 · 2026-12-02）
  - 收获：对每条经验保留可复查的来源。；恢复任务时从操作回执判断进度，避免凭聊天记录猜测。
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-02-agent-context-memory-field-guide/
- [哪一次记忆写入改变了后续答案？](https://arxiv.org/abs/2611.36706v1) — 让记忆系统改进自己，需要知道后续任务的好坏与先前哪一次写入有关。把新增内容、检索命中和最终使用拆开看，有助于追踪贡献。（论文 · 2026-11-30）
  - 收获：移除一条候选记忆再重跑，观察答案是否变化。；用未参与改进的任务检查收益能否迁移。
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-11-30-memrsi-reading/
- [让模型自己管理上下文，会丢掉什么？](https://arxiv.org/abs/2611.34147) — 压缩上下文可以减少后续输入，但保留的信息是否足以支持未来决策，需要在更长的任务链中检验。（论文 · 2026-11-26）
  - 收获：把关键约束放在早期步骤，延迟到后续才使用。；记录节省的词元、额外工具调用和遗漏约束造成的错误。
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-11-26-context-research-notes/
- [The Agent Lake 怎样把轨迹连到结果？](https://www.langchain.com/blog/the-agent-lake) — 一次执行的日志能说明走过哪些步骤。把它和最终反馈、版本、实际交付结果连在一起，才有条件判断下一次改动是否有效。（博客 · 2026-11-26）
  - 收获：为同一任务的多次尝试保留共同标识。；从失败轨迹中抽取可回放案例，在新版本上复查。
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-11-26-agent-lake-reading/
- [怎样把一次纠错变成可复用的知识？](https://www.langchain.com/blog/knowledge-factory) — 一次任务纠错只有在后续任务中能被找到、确认适用并用于行动，才会减少重复劳动。经验也需要维护者和失效条件。（博客 · 2026-11-23）
  - 收获：把修正记录与原始案例放在一起。；用一个相似任务和一个例外任务，分别测试该用和不该用时的行为。
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-11-23-knowledge-factory-reading/
- [Dynamic context discovery](https://cursor.com/blog/dynamic-context-discovery) — Cursor 讲他们怎么让智能体按需去找上下文，而不是一开始就把所有东西塞进提示词。我把它整理成了一张信息图。（博客 · 2026-01-07）
  - 收获：上下文少而准，比多而全更好；让智能体在需要时自己去取资料
- [Memory in the Age of AI Agents: A Survey](https://arxiv.org/pdf/2512.13564) — 一篇大型综述，从记忆的形式、功能和动态变化三个角度，给智能体记忆研究搭了一个统一的框架。（论文 · 2025-12-28）
  - 收获：形式、功能、动态三维分类，能把零散的记忆方法放到同一张图上；47 位作者，引用 200 多篇论文，适合当索引用
- [ReasoningBank: Scaling Agent Self-Evolving with Reasoning Memory](https://arxiv.org/abs/2509.25140) — 让智能体从成功和失败的经历里都提炼出可复用的推理策略，存进记忆，下次遇到相似任务时取出来用。（论文 · 2025-10-13）
  - 收获：失败经验和成功经验一样有价值；由模型自己判断一次尝试是否成功，再决定记下什么；提出与记忆结合的测试时扩展（MaTTS），多试几次能产出更好的记忆
- [Agentic Context Engineering (ACE)](https://arxiv.org/pdf/2510.04618) — 把上下文当成一本会不断演化的「作战手册」：由生成、反思、整理三个角色分工，用增量更新代替整段重写，避免上下文越改越短、越改越差。（论文 · 2025-10-12）
  - 收获：点出两个常见病：过度追求简短，以及反复重写导致的上下文坍缩；坍缩的例子：约 1.8 万 token、准确率 66.7% 的上下文被改写成 122 token 后，准确率掉到 57.1%；生成器 / 反思器 / 整理器分工，只做小块增量修改
