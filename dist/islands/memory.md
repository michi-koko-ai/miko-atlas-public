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
智能体记忆（14）、上下文工程（7）、自我改进（3）、学习路线与综述（3）、上下文压缩（2）、提示缓存（2）、KV 缓存（1）、编程智能体（1）

## 条目（15）
- [Agent Memory 精读：智能体该先整理记忆，还是等问题来了再查？](https://hatchery.build/blog/generating-retrieval-algorithms-at-test-time) — 从一次跨项目的 API 发布出发，比较原始日志、休眠期整理和递归检索。用五组交互图表拆解实验结论，并计算预处理成本何时回本。（笔记 · 2026-12-23）
  - 收获：保留获准留存的原始证据，可以在新任务到来时重新解释旧记录。；FrontierMemory 两组都有摘要和索引，新增的是编程环境、持久状态和子模型调用。；检索到规则以后，还要检查适用范围，并验证实际交付物。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-23-agent-memory-bitter-lesson/
- [Agent 记忆深度解读：从对话缓冲到“做梦”](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-19-agent-memory-deep-research/writeup.html) — 自己做的一次深度调研：agent 记忆从把聊天记录塞回提示词，演进到“文件夹 + 日志 + 夜里整理它们的进程”。覆盖发展史、各家实验室和开源方案、记忆类型、dreaming（离线整理），以及对 2027 年的看法。（笔记 · 2026-12-19）
  - 收获：记忆形态跟着模型能力走：4K 时代靠缓冲和摘要，函数调用后模型自己分页（MemGPT），推理变强后退回到朴素的文件夹 + grep；2025–2026 年的共同转向是写入时少做、离线多做：多家推出了名为 dreaming 的后台整理进程；独立评测里纯文件系统和 BM25 常常不输专门的记忆产品，厂商自报分数难复现；检索结构不是胜负手；剩下的难题是信任：事实来源、过时信息、权限、删除、记忆投毒、多 agent 并发写；情景记忆是唯一的原始事实，语义和程序记忆都从它推导
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-19-agent-memory-deep-research/
  - 发展史图解：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-19-agent-memory-deep-research/history.html
  - 组件图解：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-19-agent-memory-deep-research/components.html
  - 完整研究：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-19-agent-memory-deep-research/writeup.html
- [Agent Memory：从记住，到学会](https://www.anthropic.com/research/components-of-agent-memory) — 从记忆网络到 Dreaming，比较 10 类架构路线。用两张长图区分语义、情景、程序性、工作记忆和底座，附实验与 2027 可证伪判断。（笔记 · 2026-12-18）
  - 收获：答对不等于库里记对，需要分别核验写入、检索和行动。；强模型可能简化找与写，不能替代权限、撤回、时效和真实回执。；从原始证据与可审计事件开始，只有验证确实受益才加 Dream 或图谱。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-18-agent-memory-field-guide/
- [ok,这是我关于上下文压缩所知道的一切](https://x.com/chengyongru/status/2133118826011357482) — nanobot 维护者讲上下文压缩：关键不是怎么删，而是怎么在不破坏 KV cache 的前提下删。快到上限时在原对话末尾追加一句“总结成不超过 N 字”，蹭前缀缓存价格，再清空上下文、带着摘要继续。（X 帖子 · 2026-12-16）
  - 收获：滑动窗口和分块滑窗都会让前缀缓存从错位点起全部失效；工具定义放在最前面，一变命中率就归零。；要提前估算 token、留出生成摘要的空间；已发前缀的 token 数直接复用 provider 的返回值。；空闲时、缓存快过期前主动压缩，摘要还能沉淀为 agent 记忆。；压缩只影响发给 API 的部分，完整历史留在库里，再给模型一个搜索历史的工具。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-16-context-compaction/
- [Agent 记忆 5 篇好文清单](https://x.com/chasen_liao/status/2133098030828323197) — Chasen 把 5 篇讲 agent 记忆的文章按“怎么记、怎么查、写进去之后怎么管”串起来：Anthropic、Hatchery、Databricks MemCurrent、Marmelab、AWS AgentCore。共同线索是难的不是记住，而是记什么、何时作废、何时去查。（X 帖子 · 2026-12-16）
  - 收获：Hatchery：让 agent 直接用 SQL + 全文检索查原始日志，在自家基准上追平或超过专门的记忆系统；dreaming wiki 主要帮弱模型。；Databricks：原始会话和提炼文件两层都要；用户明确要求走工具立刻写，其余交给后台 dreaming（内部评测，数字为厂商自报）。；Marmelab：项目记忆放进 Git 里的 Markdown，像代码一样走 PR 评审，难点是撤掉已经不成立的旧决定。；AWS：记忆会变垃圾场，关键在写入前过滤（能实时查到的就不记）和按类型触发检索。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-16-agent-memory-reading-list.html
- [讲透 Agent Memory：从怎么记，到为什么需要“做梦”](https://x.com/chasen_liao/status/2132405033723379929) — 对 Anthropic《The components of agent memory》的中文精读：记忆是对未来需求的预测，在线边干边记不够，还要离线“做梦”回看原始日志、纠错并整理笔记。（X 帖子 · 2026-12-14）
  - 收获：强模型学会只记不记就会丢的东西：宝可梦里 Fable 5 用 9 份文件拿 4 枚徽章，Sonnet 3.7 写了 413 份只拿 1 枚；别给强模型写死该记什么，讲清记忆的用途更有效；硬性规则只对较弱的模型有帮助；做梦能对照原始日志纠正记错的事实、把海量日志编成互相链接的 Wiki，Wiki 加搜索答题率从 54% 到 61%；顶层注入要克制，细节下沉到子文件；多 agent 共写一张表会互相覆盖，改成各写各的页面后关键事实保留率到 100%
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-14-agent-memory-dreaming.html
- [Agent Context Engineering](https://x.com/xiangnong111/status/2131323608366764503) — 用 DeepSeek 做实验，把 agent 的上下文管理拆成缓存边界、工具结果清理、锚点压缩加文件记忆、异步压缩和子智能体几块，每一步都有数据。（X 帖子 · 2026-12-11）
  - 收获：提示缓存是严格前缀匹配，改前缀就失效；工具结果要原地替换成 [cleared]，阈值调高、少而大地清，缓存命中率能从 12.9% 回到 97.7%；只做压缩会丢信息（召回 9/16），配上外部文件记忆才回到 16/16，两轮总成本降一半：压缩和记忆要一起用；异步压缩靠水位线和单飞保护，把切换停顿从 14 秒降到几乎为零；三维蓝图：时间靠主窗口，存储靠 /memories，空间靠子智能体隔离嘈杂的只读探索
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-11-agent-context-engineering.html
- [Sleep-time Compute: Beyond Inference Scaling at Test-time](https://arxiv.org/abs/2504.13171) — 在用户提问之前，利用空闲时间预先整理上下文与记忆，减少提问时的推理开销。（论文 · 2026-12-10） [示例]
  - 收获：同等准确率下，测试时计算量约减少 5 倍；离线整合记忆是主动式智能体的重要基础；与 Letta 的后台记忆智能体思路一致
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-10-sleep-time-compute.html
- [只搜旧轨迹，算学会了吗？](https://x.com/Letta_AI/status/2128933257479930298) — 检索能找到上次的答案。要让下一次任务少走弯路，还要把适用条件和失败教训放在决策发生之前。（笔记 · 2026-12-04）
  - 收获：离线提炼有固定成本，重复任务越多，越容易回收这笔成本。过期规则则会把一次错误带到更多任务。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-04-letta-trajectory.html
- [先保留证据，再决定记什么](https://hatchery.build/blog/the-bitter-lesson-for-agent-memory) — 写入阶段未必知道将来要问什么。原始记录保留了重新解释的可能，索引和摘要可以随问题变化而重建。（笔记 · 2026-12-02）
  - 收获：保留细节有隐私与成本边界。索引命中也不等于结论可靠，还要核对时间、上下文和当前访问权限。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-02-memory-bitter-lesson-one.html
- [记得住，为什么还不能接着做？](https://x.com/Tao100086/status/2127671985564160370) — 上下文支持当前决策，记忆保留可复用信息，检查点让执行恢复。三者需要分别定义失效和更新规则。（笔记 · 2026-12-02）
  - 收获：上一次计划可以保存在笔记里，外部动作是否完成要靠记录核对。摘要不能独立决定哪些操作可以安全重做。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-02-memory-and-resumption.html
- [Dynamic context discovery](https://cursor.com/blog/dynamic-context-discovery) — Cursor 讲他们怎么让智能体按需去找上下文，而不是一开始就把所有东西塞进提示词。我把它整理成了一张信息图。（博客 · 2026-01-07）
  - 收获：上下文少而准，比多而全更好；让智能体在需要时自己去取资料
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/read/2026-01-07-cursor-dynamic-context.html
- [Memory in the Age of AI Agents: A Survey](https://arxiv.org/pdf/2512.13564) — 一篇大型综述，从记忆的形式、功能和动态变化三个角度，给智能体记忆研究搭了一个统一的框架。（论文 · 2025-12-28）
  - 收获：形式、功能、动态三维分类，能把零散的记忆方法放到同一张图上；47 位作者，引用 200 多篇论文，适合当索引用
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/read/2025-12-28-memory-survey.html
- [ReasoningBank: Scaling Agent Self-Evolving with Reasoning Memory](https://arxiv.org/abs/2509.25140) — 让智能体从成功和失败的经历里都提炼出可复用的推理策略，存进记忆，下次遇到相似任务时取出来用。（论文 · 2025-10-13）
  - 收获：失败经验和成功经验一样有价值；由模型自己判断一次尝试是否成功，再决定记下什么；提出与记忆结合的测试时扩展（MaTTS），多试几次能产出更好的记忆
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/read/2025-10-13-reasoningbank.html
- [Agentic Context Engineering (ACE)](https://arxiv.org/pdf/2510.04618) — 把上下文当成一本会不断演化的「作战手册」：由生成、反思、整理三个角色分工，用增量更新代替整段重写，避免上下文越改越短、越改越差。（论文 · 2025-10-12）
  - 收获：点出两个常见病：过度追求简短，以及反复重写导致的上下文坍缩；坍缩的例子：约 1.8 万 token、准确率 66.7% 的上下文被改写成 122 token 后，准确率掉到 57.1%；生成器 / 反思器 / 整理器分工，只做小块增量修改
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/read/2025-10-12-ace.html
