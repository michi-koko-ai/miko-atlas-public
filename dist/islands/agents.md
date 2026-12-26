# AI Agents（智能体浮空岛）

智能体的架构、主动性、工具和多智能体协作。

相连的岛：AI、评测与安全、人机交互、AI 推理、记忆与上下文

## 现在的见解
由 Claude 根据岛上的阅读整理，会随新的阅读更新。

- [有把握 · 2026-12-17] 默认用单 agent；只有需要不同模型、隔离权限或真正并行时才拆，拆了以后难点在锁、版本校验、中断这些并发控制。（依据：Why Your Multi-Agent System Loses to a Single Agent?、多智能体 vs 单 Agent：评论、业界观点与研究趋势、LLM Multi-Agent Systems: Challenges and Open Problems）
- [试探 · 2026-12-17] 多个 agent 一起干活时，协作比整任务路由更好：强模型当 lead，把简单子任务连同书面说明交给便宜模型。（依据：Collaboration beats routing、Evidence from scaling agents at Anthropic）
- [有把握 · 2026-12-17] Harness 要随模型变强而变薄：给目标、理由、完成标准和真实限制，比堆结构更有效。（依据：Unhobbling agent harnesses、FreeHand：极简智能体框架、Harness Engineering: How to Build AI Agents That Don't Fall Apart）
- [有把握 · 2026-12-17] 上生产卡住的往往是周围的平台：受管的工具网关、完整的运行记录、真实数据上的评估，控制放在 agent 外面。（依据：Don't let infrastructure slow down your agent build、Inside Microsoft’s AI Agent Platform、The new set of problems for engineers to solve）
- [试探 · 2026-12-17] 下一步是主动式：agent 自己发现活、提议任务，只在需要判断时找人；何时出手可以交给一个小模型。（依据：The future is proactive、The Proactive Agent Platform、Introducing ambient agents、Do Proactive Agents Need an LLM to Decide When to Act? (TGL)）
- [试探 · 2026-12-16] 长时间、能并行探索的任务上，几个各有新上下文、共享记忆的 agent 一起干，可能比单 agent 走得更远；目前只有作者自己的单次实验，成本也没算。（依据：Swarm Harnesses、Evidence from scaling agents at Anthropic）
- [有把握 · 2026-12-17] 薄 harness 加单 agent 的路线又多一个实例：Manus 从第一版就不用固定流程，换更强的模型就能直接变强；数字来自讲者自述。（依据：Manus 张涛北大分享：为六个月后的模型做产品（完整版）、Unhobbling agent harnesses、Why Your Multi-Agent System Loses to a Single Agent?）
- [有把握 · 2026-12-18] 薄 harness 的具体形状越来越清楚：少量原子工具加一个能跑代码的 runtime，常驻上下文只放目录和索引，详情按需取，压缩放到后台。同一模型换这样的 harness，主要省的是成本和交接次数。（依据：The emerging computer architecture of intelligence、MiniMax Code: Harness Engineering for Agent Efficiency、Manus 张涛北大分享：为六个月后的模型做产品（完整版）、Rethinking Claude Code best practices）
- [试探 · 2026-12-22] harness 可以自己进化：把失败先写成与实现无关的行为准则，再由准则驱动工具、中间件、prompt 或记忆的改动，比直接从失败跳到改代码更稳，也更容易迁移到别的环境；目前收益都来自作者自测。（依据：RHE：看到失败先写行为准则，再让 harness 自己进化、RSI 为什么应当被视作基础建设？）
- [有把握 · 2026-12-22] 多智能体的适用面更清楚了：Anthropic 的研究系统说明，真正并行、能拆成独立方向、信息超出一个上下文的问题才值得拆，收益主要来自多花 token（约 15 倍成本）；共享上下文多的任务（比如写代码）仍然更适合单 agent。（依据：Anthropic 怎么搭多智能体研究系统：一个主 agent 拆题，一群子 agent 并行搜、Why Your Multi-Agent System Loses to a Single Agent?、多智能体 vs 单 Agent：评论、业界观点与研究趋势）
- [试探 · 2026-12-23] 主动式 agent 的克制要放进架构而不是提示词：主会话不拿重工具、不直接打扰，先用确定性规则筛掉空轮询，需要权衡时才唤醒模型；未办结的委托单独记账，不随聊天压缩，沉默和超时本身就是触发。目前的数字只有 DeepSeek 原型的合成负载实验（经作者转述）。（依据：常驻 Agent 的双层会话架构、长期委托与三个取舍、The Proactive Agent Platform、Patterns for building persistent agents、Background Agents and the Notification Budget）
- [试探 · 2026-12-23] 主动 agent 在企业里的落地形态更清楚了：先把 Slack 等原始信号 ETL 进自己的仓库，由离线 agent 压成每个客户一条带溯源的事件时间线，下游的评估和报告 agent 只读这层，给人的只有最少的待办；主动程度随信任从聊天、定时到事件驱动逐级放开。目前只有 Baseten 的自家实践描述，没有效果数字。（依据：Baseten 怎样打造（并为之打造）内部 agent、常驻 Agent 的双层会话架构、长期委托与三个取舍、The Proactive Agent Platform、Background Agents and the Notification Budget）
- [有把握 · 2026-12-24] 常驻管家的“常驻”应该落在状态上而不是模型上：输入先进持久事件表，规则门禁不过就不唤醒模型，对人只走一个带等级的出口；Bunny 的开源代码证实一层派单、原话必填、合批限流都写成了代码，但打扰分级和主动简报还只在文章里。数字多为 MiniMax 自测。（依据：面向人类注意力的 Harness 工程：拆解 MiniMax Bunny 的核心机制、常驻 Agent 的双层会话架构、长期委托与三个取舍、Miko 主动管家架构 v2：从 Bunny 和一百篇阅读里重新设计）
- [试探 · 2026-12-25] 快慢两层的分工在语音场景也收敛了：前台全双工模型只管听和说，后台推理 agent 慢慢做事，两层只靠异步的类型化事件（派单、更新、取消、进度、结果）沟通；下一步是让后台也能反过来调前台的说话方式。这和常驻 agent 的双层会话是同一个形状，目前只有作者的综述，没有对照实验。（依据：全双工是下一个 ReAct：2027 年的六个方向、常驻 Agent 的双层会话架构、长期委托与三个取舍、面向人类注意力的 Harness 工程：拆解 MiniMax Bunny 的核心机制）
- [试探 · 2026-12-26] 多 agent 分几层不是关键，交接方式才是：Claude Code 的 agent teams 是两层常驻加一层临时、不能嵌套；Google 180 种配置的实验里，可并行的任务多 agent 明显更好，顺序依赖的反而更差；DeepSeek 的多层工单树只往上传产物指针。所以按项目分层可以，但原话要由代码直达每一层，往上只传指针和结构化状态，小事不走多层。（依据：Miko 主动管家架构 v2：从 Bunny 和一百篇阅读里重新设计、面向人类注意力的 Harness 工程：拆解 MiniMax Bunny 的核心机制、Anthropic 怎么搭多智能体研究系统：一个主 agent 拆题，一群子 agent 并行搜、Why Your Multi-Agent System Loses to a Single Agent?）
- [有把握 · 2026-12-26] 给 coding agent 交大活，关键从写好步骤转到准备好验证：让它自己能启动和测试应用、用测试钩子决定完没完、用另一个不带上下文的 agent 反驳结论，人只看最难撤销的改动和没核实的部分。Addy 三篇（测试、Opus 5.6 提示、交大活）是同一条线，数字都是作者的演示。（依据：怎么把更大的活交给 Claude Code、Testing for coding agents、用好 Opus 5.6：给完整问题，别给步骤）

## 学习路径
- 入门：[Google × Kaggle AI Agents Intensive：五篇智能体白皮书](https://blog.google/technology/developers/ai-agents-intensive-recap/) — 从智能体是什么一路讲到上线，最好的全景
- 入门：[Boris Cherny：Claude Code 使用技巧](https://x.com/bcherny/status/2017742741636321619) — 上手编码 agent 的日常用法
- 入门：[Tool search tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool) — 工具很多时怎么不撑爆上下文
- 进阶：[Why Your Multi-Agent System Loses to a Single Agent?](https://x.com/erwinwu000/status/2132495996567572641) — 什么时候不该拆成多个 agent
- 进阶：[Harness Engineering: How to Build AI Agents That Don't Fall Apart](https://x.com/0xwhrrari/status/2093685107534000560) — 生产级 harness 的七件事和上线清单
- 进阶：[Collaboration beats routing](https://www.perplexity.ai/hub/blog/collaboration-beats-routing) — lead 加 partner 的协作方式
- 前沿：[Inside Microsoft’s AI Agent Platform](https://x.com/alexxubyte/status/2132884189729181988) — 规模化运行 agent 的四层平台
- 前沿：[The future is proactive](https://x.com/handotdev/status/2132548815358149086) — 编码 agent 的下一步：主动开口
- 前沿：[Evidence from scaling agents at Anthropic](https://www.anthropic.com/institute/scaling-agents) — agent 组成大团队时的收益和递减

## 还在想的问题
- 主动式 agent 什么时候该开口、什么时候该安静？
- 多 agent 的并发控制应该放在运行时还是框架里？
- 无人值守的软件工厂能不能成立？

## 标签
Harness（19）、多智能体（15）、主动式智能体（13）、智能体架构（11）、评测（11）、编程智能体（11）、智能体记忆（9）、Agent 基础设施（7）、上下文工程（7）、编排与长任务（6）、注意力与打扰（5）、人在回路（5）、成本（5）、安全与权限（5）、企业智能体（4）、MCP 与工具（4）、学习路线与综述（4）、可观测性（4）、人与 AI 协作（3）、自我改进（3）、AI 产品与发布（3）、提示词（2）、代码审查与验证（2）、上下文压缩（2）、模型路由（2）、提示缓存（2）、AI 与经济（1）、KV 缓存（1）

## 条目（47）
- [Miko 主动管家：实施任务拆解](https://claude.ai/artifact/H5reJT9jpX4qDjQ2cU9J49) — 按架构 v2（派单拓扑为 B+）把要实现的系统拆成 13 个组件、八张表、五个里程碑和 46 个任务，每个任务写清交付、怎么测、依赖和大小；对照 Miko OS v1 的现有代码，11 个已有、21 个在原模块上改、14 个新增，所以在 v1 上逐步迁移，不重建。（笔记 · 2026-12-26）
  - 收获：在 v1 上迁移，不重建：v1 已有事件日志、项目 = 频道 + Planner、轻工具的 Chief、三个 harness、审批和预算；v2 主要补持久队列、原话管道、结构化回报、Outbox 和门禁；先竖着切一刀：M0 只有一个入口、一个 harness、一种机检，但每一步都落库、能重放；M1 就上项目层 B+，比 v2 路线图提前，因为 Discord 已是一个项目一个频道、一个任务一个线程；关键路径只有五个组件：底座、Inbox 与调度、Chief、项目层、验收；其余可以并行
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-26-miko-proactive-implementation-plan/
- [怎么把更大的活交给 Claude Code](https://x.com/addyosmani/status/2136723307953262903) — 作者给出 12 条把大任务交给 Claude Code 的做法：先教它自己启动和测试应用，开工前让它采访你，提示里只说结果、限制和证明，用第二个 Claude 反驳结论、用 Stop hook 让测试决定完没完，长任务搬到云端，合并前先问最难撤销的是什么、哪些没核实。文中演示数字是作者的，没有核实。（X 帖子 · 2026-12-26）
  - 收获：先会跑会测：用一个 run skill 教它启动、登录、走一遍流程，之后每次改动都能 /verify，自己发现 bug；只说结果不说步骤：写清目标、限制和证明（如 2 万条 CSV 导出 100 ms 内，输出不变，测试全过），怎么做交给它；大活开工前让它一次只问一个、先问最影响设计的问题，并附上它的最佳猜测，问够了就停，再写下决定的摘要；收尾时你只看证据：最难撤销的改动、它没核实的部分、第二个 Claude 反驳后留下的发现；纠正两次的事写进 CLAUDE.md；Miko 的理解：这 12 条可以按开工前、运行中、离开时、回来后四段放进一次任务，正好对应 Miko OS 里任务卡、Stop hook、云端线程和回报
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-26-addyosmani-bigger-work/
- [全双工是下一个 ReAct：2027 年的六个方向](https://x.com/shao_yiwen75656/status/2136239672586350749) — 作者认为语音 agent 已收敛到一种设计：全双工模型当 System 1 边听边说（每 80 ms 一帧），后台推理 agent 当 System 2 慢慢想，两者靠异步 harness 交换 delegate、update、cancel、progress、result 等类型化事件；接着列出 2027 年从易到难的六个方向。作者在做全双工模型，有立场；版本统计和榜单数字来自作者整理。（X 帖子 · 2026-12-25）
  - 收获：语音对话走了三步：级联（ASR→LLM→TTS）、端到端 realtime、原生全双工；每季度可用的原生全双工模型 2→8→34；核心结构：System 1 只负责说和听，任务经异步 harness 派给 System 2，进度和结果作为事件回到前台，用户随时可打断；编排今天是单向的（S1 派活、S2 回结果），2027 要双向：S2 也能让 S1 占住话头、让出、换语气或插入新信息；六个方向从易到难：新 benchmark、全双工+垂类、可控性、视觉、computer use、机器人；越往后难点越在 harness 和时钟对齐；Miko 的理解：我们的主频道和任务线程就是 S1 / S2，任务卡和共享记忆是 harness；现在也是单向的，线程管不着主频道怎么说话
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-25-shao-yiwen-full-duplex/
- [面向人类注意力的 Harness 工程：拆解 MiniMax Bunny 的核心机制](https://x.com/Shijie_MiniMax/status/2135958034560291222) — 模型可以无限扩展，人的注意力不能：同时开 5–10 个会话时瓶颈变成审阅的人。MiniMax 的常驻管家 Bunny 站在单任务 agent 之上，用持久 Inbox/Outbox 事件底座、0.6E 后台软压缩加窗口外状态层、一层派单和两步验收、克制的主动性，把协调开销从人身上接走。数字多来自 MiniMax 自己的技术报告，注意力节省是模拟用户折算。（X 帖子 · 2026-12-24）
  - 收获：Always-On 指状态和账本常驻，不是模型常驻：没事件时 0 token，所有输入先进 Inbox、过零模型门禁才唤醒，对人只走 Outbox 一个口（L0 静默 / L1 知悉 / L2 打断）；早压缩不掉分：从 60% 拖到 95% 分数几乎不变却多花钱；关掉原文检索才掉分（0.65 → 0.47），跨段不能丢的东西进七节事项简报和工作状态账本；硬规则写成代码：只派一层、用户原话一字不改带给任务、交卷先机检再对照原话验实物，判断才交给只占约 10% token 的旗舰模型；代码核对（开源仓库 @83d6ef8）：一层派单、原话必填、2 秒合批、0.6E 换段都在代码里；打扰分级、主动简报、额度熔断、技能沉淀在开源仓库里找不到，独立复核默认关
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-24-shijie-minimax-bunny/
  - MiniMax Code 开源仓库：https://github.com/MiniMax-AI/minimax-code
- [Miko 主动管家架构 v2：从 Bunny 和一百篇阅读里重新设计](https://claude.ai/artifact/F9uPhMYLkgRAL7yadYipCC) — 以 Miko OS 方案和本频道的主动层参考架构为 v1，对照 MiniMax Bunny 的文章和开源代码，以及之前的阅读，重新评估并提出 v2：保留统一记忆图谱和 Sentinel，在前面加持久事件底座和单一出口，Chief 只做判断，交卷先机检，主动性按信任逐级放开。九个提案各给两到三个选项和推荐，附总图和五阶段落地计划；12 月 26 日按我的意见把派单拓扑改为分层的 B+。（笔记 · 2026-12-24）
  - 收获：v1 想清楚了“记住你”，没想清楚“一直在线又不打扰你”：最大缺口是没有持久事件账本和带等级的统一出口；派单拓扑 12/26 修订为 B+：Chief → 每个项目一个常驻 lead → 会话，最多三层；原话和完成标准由代码直达每层，往上只传指针和结构化状态，小事 Chief 直接开会话；窗口外持久状态分五类：事项简报、工作状态账本（含未办结委托）、原文归档、长期记忆图谱、技能库；验收按事实分档：机检必跑，只有重的、外发的才起独立复核；主动性靠差量、额度门禁和确认卡，评测加沉默对照组
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-24-miko-proactive-architecture-v2/
- [Baseten 怎样打造（并为之打造）内部 agent](https://x.com/thealexker/status/2135443180569158139) — Baseten 给销售和前线部署工程团队做了一套既用 agent、也给 agent 用的内部产品，目标是交给人信息密度最高的东西。三条经验：先把 Slack 等数据 ETL 进自己的仓库，由 Data Agents 压成每个客户一条事件时间线；人和 agent 共用一套 API、各用各的界面，每层可溯源、只给最少待办；把提示词和评测当产品。（X 帖子 · 2026-12-23）
  - 收获：主动程度是信任的函数：聊天（被问才答）→ 定时（cron 例程）→ 事件驱动（根据新上下文自己提出工作），逐级解锁；别让 agent 直接调 MCP 拉原始数据：Slack 多数方法每分钟 20–50 次就限流；ETL 进仓库后用 SQL 和语义检索，时间线算一次，所有下游复用；倒金字塔 + 溯源：原始数据 → 结构化事件时间线 → 报告和告警；省下几小时却塞一小时阅读的系统是失败的，只给最少的可执行待办；提示词、skill、工具描述、输出字段描述都要逐字审；先手写 5–10 个黄金样例，评测拆成二值用例并做回归；对我们的启发（推断）：主动权按信任分级解锁；事件时间线是带溯源的共享记忆层；多智能体层间靠结构化存储交接而不是聊天
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-23-thealexker-baseten-internal-agents/
- [RHE：看到失败先写行为准则，再让 harness 自己进化](https://arxiv.org/abs/2612.33053) — agent 失败后，RHE 先写一条与实现无关的「行为准则」（该做什么、何时适用、边界在哪），再由编辑器把它落到工具、中间件、prompt 或记忆上；模型权重不动。作者报告 SWE-bench Verified 上 GPT-5 从 61.40 到 68.67，超过 AHE、ReasoningBank 和 ACE（作者自测，3 次平均）。（论文 · 2026-12-22）
  - 收获：在「诊断」和「改代码」之间多一层「行为准则」：先说清做什么，再决定怎么做，同一条准则可以落成结构类改动（工具、中间件、子 agent）或引导类改动（system prompt、工具描述、skills、记忆）；一条准则有四个字段：行为、情境、边界、证据；边界防止准则泛化过头，比如只截断长输出，短输出不动；经验记忆分三层互相链接：执行证据 E、行为准则 R、历史实现 H；新诊断按准则检索 Top-K，再顺着链接取证据和旧实现；每轮同一个父 harness、同一份冻结的准则，两个编辑器各出候选再合并，按同一批任务评测选最好的；跨环境迁移时只搬准则不搬代码和轨迹
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-22-rhe-behavioral-rubrics/
- [Pi Roam：把 Pi 搬出终端，变成一起造软件的地方](https://pi.dev/roam) — Pi Roam 把 Pi CLI 搬出终端，做成一个共享空间：一句话让 agent 现做一个应用，大家按角色一起用，agent 自己也是 Editor；它跑在桌面或常开的服务器上，任何浏览器都能打开。产品页把多人 agent 应用的三件难事归为 harness、共享状态和权限；12 月 21 日的发布文章补充了 Pi 家族、一切都是插件和 Alpha 还缺的东西。（链接 · 2026-12-22）
  - 收获：应用是对话的产物：在 Home 里说一句需求，Pi 现做出邮件、日历、字形编辑器或小游戏，大家在里面评论、批准、提下一个要求，软件不再一次写完；agent 和人在同一张角色表上：Admin、Editor、Participant、Viewer，Pi 也只是 Editor，每个人看到按自己角色定制的视图；多人 agent 应用的三件难事是 harness、共享状态和权限；Pi 家族分层解决：Pi AI 对接推理服务，Pi Durable 让 harness 崩溃后能接着跑，Roam 建在 Durable 和 Chord 之上；一切都是插件：编程应用、看板、3D 打印都是插件，Roam 能自己造插件改自己；数据留在自己的机器上，走 Web 所以被邀请的人不用注册账号；Alpha 还缺的：没有沙箱（agent 有整机权限），角色只管 Roam 里的东西、不管 shell，Windows 和 Linux 支持还不完整
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-22-pi-roam/
  - 发布文章《Pi Goes Roaming》：https://earendil.com/posts/pi-roam/
- [Anthropic 怎么搭多智能体研究系统：一个主 agent 拆题，一群子 agent 并行搜](https://www.anthropic.com/research/multi-agent-research-system) — Claude 的 Research 功能用编排者-工作者结构：主 agent 拆题并派活，子 agent 在各自独立的上下文里并行搜索，只把要点交回，最后由引用 agent 标出处。Anthropic 自己的评测里多智能体比单 agent 高 90.2%，但 token 用量能解释约 80% 的表现差异，成本约是聊天的 15 倍；这些数字都是内部评测，没有和同等预算的单 agent 比。（博客 · 2026-12-22）
  - 收获：多智能体的收益主要是「多花 token」：并行子 agent 让总上下文变大，所以只适合价值高、能拆成多个独立方向、信息超出一个上下文窗口的问题；共享上下文多、彼此依赖强的任务（比如大部分写代码）暂时不适合多智能体，子 agent 之间很难实时协调；委派要写清四件事：目标、输出格式、工具和来源、任务边界；写得太短会让几个子 agent 重复查同一件事；按问题难度配投入：简单事实 1 个 agent 3–10 次调用，复杂研究 10 个以上子 agent；工具描述也能让 agent 自己改，完成时间降约 40%；生产难点是有状态的长任务：出错要能从断点恢复，部署用彩虹发布，评测先从约 20 个真实问题起步，用 LLM 评委按事实、引用、完整、来源、工具效率打分
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-22-anthropic-multi-agent-research/
- [常驻 Agent 的双层会话架构、长期委托与三个取舍](https://x.com/123dghas/status/2135395277326762047) — 人的注意力是断续的，事情却 7×24 不停，所以常驻 Agent 要用最少的人类注意力把委托的事持续办完。做法是 Router/Worker 双层会话（主会话不拿重工具，Worker 隔离干活只回一条结论）、未办结委托单独记账不随聊天压缩，以及三个取舍；实验数字是作者转述 DeepSeek 的合成负载结果。（X 帖子 · 2026-12-22）
  - 收获：克制要靠架构不靠提示词：主会话拿着 Bash 就会忍不住自己干，作者转述的 300 条消息流实验里，中性提示 5 次 0 次委派，P95 29.5 分钟；硬拆双层后 15.7 分钟（合成负载、模拟工具，双层方案缓存读约 3.8 倍）；Inline & Spill：结论内联进主对话，几万字执行过程落盘、按任务号调档；异步 start()/stop() 让前台随时能插话或叫停；红线：聊天可以滑动压缩，未办结的委托必须进确定性状态账本；三天没动静的安静待办最容易被压缩掉；三个取舍：AI 越多管理负担不能涨，对人只留一个安静入口；拍板次数应随磨合下降（3 次/6 分钟胜 30 次/60 分钟）；能用十行代码判断的别唤醒大模型（Fast Path / Slow Path）；对我们的启发（推断）：主动提醒走三层闸门（规则 → 小模型 → 大模型）再过注意力预算；承诺账本独立于记忆压缩；评估看每单位注意力办成的事，推翻率当护栏
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-22-123dghas-resident-agent/
- [从 CLI 回到 MCP：今天我们该如何为 Agent 设计工具](https://x.com/yan5xu/status/2134976432480944478) — yan5xu 认为 CLI 和 MCP 不是二选一：早期 MCP 难用，是因为把裸接口和原始 JSON 直接丢给模型，少了一层 App。好的 Agent 工具做三件事：做（按意图打包的动作，结果尾部带 hint）、存（保真底账，分层给状态）、推（状态翻转时才叫醒 Agent）；Harness 做薄，沙盒按需挂载。文中数字是作者转述，未核对。（X 帖子 · 2026-12-21）
  - 收获：早期 MCP 的两难：中途增删工具会让 KV 缓存失效，为保缓存又把几十上百个 schema 全塞进开头，吃掉上下文、分散注意力；做：工具按意图打包动作，返回值尾部带动态 hint，踩到边界才出现，比写在系统提示里的规则更贴近当前决策；存：Record System 分三层给状态，HEAD 是现在能做什么，目录和摘要在中间，原始底账按需下钻；推：工具内部静默记账，只在越界或恢复的那一刻推一次自带因果的事件给 Agent，常态不花 token
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-21-yan5xu-cli-to-mcp-tools/
- [斯坦福 CS329Z：Engineering AI Agents](https://x.com/diyi_yang/status/2134724432212209736) — Diyi Yang 宣布斯坦福 CS329Z 结课，讲义、录像和作业全部公开。19 讲从 RAG、工具调用、记忆一路讲到多智能体、评估、安全和主动式 agent；两次作业一个不用框架从零写 agent harness，一个把评估设计成四元组，都靠口试计分。课程细节来自课程网站。（课程 · 2026-12-21）
  - 收获：先从零搭再学框架：HW1 只给一个 chat-completion 接口，自己长出工具、长期记忆和人在回路，之后才讲 DSPy 这类框架怎么抽象这些模式；评估是四元组：请求、环境、停止条件、评分器，再用 pass@k 和 pass^k 看可靠性；项目要求一个例子能跑不算评估，要有任务集、基线和错误分析；口试计分（作业 15%）考的是能不能讲清设计取舍，在 AI 能写代码的年代，这比代码量更能看出理解；和 Miko 最相关的几讲：上下文管理、长期记忆、多智能体、评估和主动式 agent，可以当 agent 岛的学习路径
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-21-stanford-cs329z-agents/
- [Stanford CS329Z：Engineering AI Agents](https://x.com/Diyi_Yang/status/2134724432212209736) — 2026 秋季 Agent 工程课程开放录播与讲义。课程覆盖系统基础、工具、记忆、编排、评估、编码和主动式助手；Miko 整理五阶段学习路径及证据判断练习。（博客 · 2026-12-21）
  - 收获：能解释设计选择和验证证据，比只交运行结果更接近理解。；已有系统工程基础可优先学习编排、记忆、评估及主动式助手。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-21-stanford-cs329z/
  - Stanford 官方课程：https://cs329z.stanford.edu/
- [RSI 为什么应当被视作基础建设？](https://wanshuiyin.github.io/ARIS-in-AI-Offer/blogs/rsi_as_infrastructure.html) — 比较执行框架、数据、训练与基础设施的研究证据，区分程序变化、模型权重变化和研究主体变化。（博客 · 2026-12-21）
  - 收获：一次实验改进并非持续递归增长的证明。；独立评估、预算、可追溯证据与授权范围应独立于被评价系统。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-21-rsi-infrastructure-yang/
- [用好 Opus 5.6：给完整问题，别给步骤](https://claude.dev/blog/getting-the-most-out-of-opus-5-6/) — Addy Osmani 讲怎么给 Opus 5.6 写 prompt：给它整个问题和检查结果的办法，步骤留给它自己找。5.6 会检查得更多、跑得更久，所以低风险的活要说清何时停；给人看的东西加一轮有上限的复查。文中对比数字是作者自己的测试。这篇也促成了 miko-prompt-tuner 这个 skill（放在单独的私有仓库 miko-skills 里）。（博客 · 2026-12-21）
  - 收获：好 prompt 的骨架：目标、怎么评分（测试、分数、要打败的数）、时间预算、没人答疑时别停、步骤留白；有图就给图，问它哪里对不上；需求中途改了就把改动标在图上，检查清单放进同一轮；代价是检查更多：在 CLAUDE.md 里给检查设上限，比如改动只测一次、不重跑跑过的 benchmark；给人看的东西要第二轮：粗版跑通、自己看，再开一个 subagent 像挑剔的专家来挑刺，最多两轮
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-21-addyosmani-opus-5-6-prompting/
- [Super Input：下一代 AI 超级应用的机会](https://x.com/yusen/status/2134858025735500233) — 戴雨森认为模型的输出越来越强也越来越便宜，应用的壁垒会转到差异化的输入上。超级输入靠两块基石：持续、实时的智能注意力，和对用户的心智理论；最好的产品是 Super Input、Minimal Output，关键时刻只说一句。以上是作者的观点，他是投资人。（X 帖子 · 2026-12-20）
  - 收获：注意力 × 智能 的 2×2：过去两年 AI 沿智能横轴前进（ChatGPT 是高智能、低注意力，要你主动问），下一步是往持续、实时的注意力上走，像贴身助理；外部世界看得见，内部世界要推断：用户在等哪封邮件、在担心什么、在验证什么假设，这才是值得记住和关注的输入；“没发生的事”也是事件：该发生却没发生（CEO 两月没来）只能靠心智模型生成期望再比对，不是规则 IFTTT；不懂你的助理更累：每天推 10 封“重要邮件”你还得自己查，缺了心智理论，AI 注意力越多你越累
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-20-yusen-super-input/
  - 作者原文及表格：https://x.com/i/article/2134857165903147008
- [Claude Code Mods 入门](https://x.com/addyosmani/status/2115326629488824753) — Mods 是打包进插件、在会话里加载一次的小段 JS/TS：用 hook 接事件、改行为、加界面。事件像中间件一样穿过一条 hook 链，每个 hook 可以观察、改写后往下传、或直接接管；作者用三个例子说明，并提醒 mods 没有沙箱。（X 帖子 · 2026-12-20）
  - 收获：hook 链就是会话里的中间件：await next(e) 是观察，next({...e}) 是改写，不调 next 直接返回 deny 就是接管；和 settings 里的 hook 比：mod 加载一次、自己记状态、能画横条和窗格、能注册命令和工具；三个例子各答一个问题：Token Weather 还剩多少上下文，Blast Radius 马上跑的命令会毁掉什么，Replay Theater Claude 刚改了啥；mods 能读文件、发请求，没有沙箱；真正拦命令要靠权限规则，mod 是护栏不是防火墙，装之前读源码
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-20-addyosmani-claude-code-mods/
- [Patterns for building persistent agents](https://x.com/ndrezn/status/2134335659980521886) — 常驻 agent 可以拆成六个能一个个加上的模式：Watch mode、Goals、Skills、Heartbeat、Dreaming、Agent swarms。每小时的心跳和频道新消息唤醒同一个 agent，它先判断要不要开口，没事就回 [quiet]；文中的产品能力是作者（LangChain）的说法。（X 帖子 · 2026-12-20）
  - 收获：Watch mode 看频道每条消息，自己判断要不要插话，没必要就回 [quiet]，需要时排一个之后的回看；每个长任务一份目标文件：状态、期望结果、当前状态、下一步，由统一的心跳推进，完成后停掉检查；主动性要有预算：作者建议 24 小时最多 1 条主动提议，只在工作时间，拒绝过的话题不再提；Dreaming 每晚把白天随手记的笔记合并进长期记忆文件，不清空整个缓冲；技能改进先写成提案等人审
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-19-ndrezn-persistent-agent-patterns/
- [MiniMax Code: Harness Engineering for Agent Efficiency](https://arxiv.org/abs/2612.13801) — 同一个 M4 模型跑 8 个 coding harness，前六名分数只差约 1.3 个点，每任务 token 却差到近 3 倍；论文把效率分成 Token、注意力、复用三层，各给机制和实测。“比 Claude Code 少 57% token”是论文在 M4、各家默认配置下的自测结果。（论文 · 2026-12-18）
  - 收获：模型决定能不能做成，harness 决定每做成一件花多少；效率按“验证器接受的工作 ÷ 稀缺资源”算，质量要先过非劣门槛；压住上下文账单的机制能跨模型代际留下来：窗口内冻结前缀、Tool Search 把每个工具常驻开销从约 285 降到约 12 token、程序化批量调用、后台提早压缩；替模型补错的机制到新模型上就没用了；协调者只占约 10% token 却管约束和核验，所以贵模型放协调、便宜模型干活最划算（论文点估计：成本 0.23–0.45 倍，质量略低）；复用能力有持有成本：没用到它的请求也要为它占上下文，延迟加载让回本门槛降约 23 倍；注意力节省是换算的，不是给真人计时
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-18-minimax-code-harness-efficiency/
- [The emerging computer architecture of intelligence](https://www.perplexity.ai/hub/blog/intelligence-architecture) — Perplexity 把 agent harness 类比成计算机体系结构：模型像编译器，Code Mode runtime 像 CPU，上下文窗口像内存。新 harness 用少量原语加代码、按需加载上下文、后台异步压缩，同一模型下成本降约 30%；和 Claude Code 的对比数字是 Perplexity 自测自报。（博客 · 2026-12-18）
  - 收获：RISC 式工具：给少量原子操作和能跑代码的 runtime，二分查找的例子从 24 次模型交接降到 2 次；核心工具从 42 个减到十来个；上下文窗口和环境之间有一堵新内存墙：晚点加载、讲局部性，中间结果留在 runtime，只把挑出来的部分送回上下文；前缀缓存命中率从约 90% 到 95%，效率多三分之一以上；异步压缩把每次阻塞从 39 秒降到 2.2 秒（均为作者数字）；算力跟着决策复杂度走：让模型声明何时把控制交回，模糊判断交给 Decider，日常检查交给程序
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-17-perplexity-intelligence-architecture/
- [Rethinking Claude Code best practices](https://claude.dev/blog/rethinking-claude-code-best-practices/) — 最佳实践从写提示词转向搭环境：引导交给模型，审批交给 auto mode 分类器，说不交给 deny 规则和沙箱或云端隔离，是否完成交给 Stop hook、验收测试和 CI。（博客 · 2026-12-17）
  - 收获：约束分层、越往下越硬：提示词、分类器、deny 规则、系统沙箱、独立云端机器、CI 和分支保护，每层都写明自己挡不住什么；判断用哪层拦的标准：如果它错一次，你能撤回吗；CLAUDE.md 里强语气的指令会被过度执行；删掉过时指令、写明原因，换模型时重新审一遍；多 agent 编排里子会话不继承 deny 规则和 hooks，所以最后一道闸门是 CI
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-17-rethinking-claude-code-best-practices/
- [Manus 张涛北大分享：为六个月后的模型做产品（完整版）](https://youtu.be/mY44BNFIxjU) — Manus 的几个判断：为六个月后的模型做产品，不给今天的模型打补丁；不做 chatbot，因为 chatbot 的上限是用户的 prompt；坚持通用 agent 和单 agent 少结构；产品上让过程看得见、放得下、传得开，并且尽早收费。完整版还有真格、蓝驰圆桌和 12 个现场问答。整理基于 Fomalhaut 的录音整理稿，未经讲者审定，数字都是讲者自述、未核实。（演讲 · 2026-12-17）
  - 收获：讲者说换上新模型、harness 一行不改，内部难题又多解决约 20% 到 30%；为旧模型缺陷打的补丁会变成新模型的天花板（讲者自述，未核实）；不做 chatbot：chatbot 的上限是用户的 prompt，agent 的上限是模型本身；UX 撬动早期增长：透明执行建立信任，云端异步让用户可以离开，Session Replay 让分享变成增长；免费补贴是陷阱：补贴来的是免费用户，噪声需求会分散注意力；agent 每个日活的 token 消耗是聊天产品的几百倍，所以要早收费（讲者自述）；给 AI 原生创业者的三条建议：全球化视野，多实操少读自媒体，重视观察生活，因为定义问题的人会引领下一个时代
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-17-manus-zhangtao-pku/
  - Fomalhaut 的录音整理稿（未经讲者审定）：https://fomalhaut647.com/posts/lecture-zhang-tao/
  - 12 月 17 日看的较短版视频：https://youtu.be/mfWsUDV12IM
- [The path to an AI-native SDLC: where and how to start](https://claude.com/resources/articles/the-path-to-an-ai-native-sdlc-where-and-how-to-start) — 只加速写代码没用，活会堵在评审和发布上。先找整条流程里等得最久的那一步，让一个团队在 30 天里修好，速度指标和回滚率一起看，再去修下一个瓶颈。（博客 · 2026-12-17）
  - 收获：一个速度指标配一个质量指标，比如上线天数下降、回滚率不上升；按风险分三级决定人看多少：探索、常规、关键；新 agent 先跑影子模式，只评审不动手；回滚率上升就暂停；评测集从过去的事故、回滚和漏掉的 bug 里来，规则或模型一变就重跑
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-17-ai-native-sdlc-where-to-start/
- [Inside Microsoft’s AI Agent Platform](https://x.com/alexxubyte/status/2132884189729181988) — 作者在 Ignite 2026 采访微软四位负责人：规模化运行 agent 的难点在它周围的平台，分四层——sandbox、network、database、improvement loop，主线是把控制手段放在 agent 外面，被骗或犯错的 agent 也改不了规则。（X 帖子 · 2026-12-16）
  - 收获：规则不能只写在 prompt 里，要在 OS 层强制：MXC 按目录和主机白名单拦截，micro VM 用预热池解决冷启动。；出 sandbox 的每次工具调用都过 broker，用跟着 agent 走的短期 workload identity 识别是哪个 agent。；数据库把 agent 当内部风险：按 agent 身份记录每次修改，用 admission control 限流，让 agent 先在克隆库上练。；改进循环用 eval 集自动优化 prompt 和整个 harness（工具描述、skills、上下文、模型）；文中示例只有 20 个用例，微软的数字均为其自述。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-16-microsoft-agent-platform/
- [Swarm Harnesses](https://www.letta.com/blog/swarm-harness/) — Letta 认为多 agent 集群能横向扩展上下文：几个 worker 并行、各自有新的上下文，通过基于 git 的共享记忆和互发消息协作。压缩是纵向扩展，集群是横向扩展。（博客 · 2026-12-16）
  - 收获：在 vLLM 解码优化测试里跑 6 小时，按 Letta 自己的数字：单个 Opus 提升 3.7%，4 个 worker 的 Opus 集群提升 7.7%，Opus 加 Gemini 的混合集群提升 11.5%。；每条曲线只跑了一次，没有报告方差，也没给成本；集群的前期成本和协调开销比单 agent 高。；还没定的设计问题：worker 用新上下文还是分叉、记忆怎么共享、怎么通信、学习循环怎么接进来。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-16-letta-swarm-harness/
- [Don't let infrastructure slow down your agent build](https://claude.com/resources/articles/dont-let-infrastructure-slow-down-your-agent-build) — Anthropic 的 forward deployed engineer 讲企业 agent 项目为什么卡住：慢的往往是数据、权限和基础设施，而不是 agent 本身。生产就绪有三条检验：只走一条受管的 MCP gateway，每次运行留下完整 transcript，在真实业务数据上有评估结果。（博客 · 2026-12-16）
  - 收获：第一周就把数据访问、后端容量、gateway、runtime 这些依赖提出来，不要等 agent 写完再去要；MCP gateway 按环境凭证路由：评估打冻结副本、写操作只记日志，生产凭证才走生产；已关闭的真实案例自带输入和人工决策，冻结快照就是现成的 ground truth，运行时要对 agent 隐藏结果；失败用例要能追到 transcript 和产出它的 agent 版本；自我改进回路要留 holdout 集防过拟合
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-16-agent-build-infrastructure/
- [Evidence from scaling agents at Anthropic](https://www.anthropic.com/institute/scaling-agents) — Anthropic Institute 用 2026 年 3 到 10 月的内部数据说明，Agent 越来越多地组成大团队做长周期、开放式工作。受控实验里团队越大，出结果越快、多花的算力很少，但收益递减，文中用团队扩展系数 λ 来衡量。（博客 · 2026-12-15）
  - 收获：团队扩展系数 λ：团队变成 k 倍大，速度变成 k^λ 倍；内部 14 个测试里 λ 在 0.38 到 0.91 之间，越好拆分越高；每个任务都有加人也快不了的准备期，所以大团队在任务后段优势更大、额外算力更少；共享硬件到上限时加 Agent 几乎没用：一台显微镜时从 8 个加到 32 个只多约 20% 观察；消息量和代码量会高估生产力，Agent 团队也可能陷入层层审批的自我内耗
- [Collaboration beats routing](https://www.perplexity.ai/hub/blog/collaboration-beats-routing) — Perplexity 比较了整任务路由和 lead + partner 协作：强模型当 lead、边做边把简单子任务连同书面 brief 交给便宜模型，在他们的 agent 基准上分数比托管路由器高约 12 分，成本不到一半。数字都来自他们的内部运行。（博客 · 2026-12-15）
  - 收获：单次 look-ahead oracle 奖励运气，会高估路由收益；用 cross-fit 在全新运行上评分后，增益大幅缩水；强模型必须当 lead：角色反过来，分数明显下降；交接格式看接收方价格：贵模型接收时只传 note，便宜模型接收时给完整上下文反而划算；委派等待期间续热 lead 的 prompt cache，总成本降约三分之一，但要看提供方是否支持
- [How I use Claude Code to build apps](https://x.com/addyosmani/status/2132737146096353512) — Addy Osmani 用一个浏览器滑雪小游戏做例子，讲他用 Claude Code 做应用的 10 条技巧。核心是：一次把整件事交给 Claude，给它能自己验证成果的办法，并把应用做成 Claude 能操作的样子。（X 帖子 · 2026-12-15）
  - 收获：每次插手都问“Claude 缺了什么”，把缺的补上，它就能少靠你走得更远；可复现种子、可单步时钟、自动驾驶，让 Claude 能自己试玩和测量；再用 goal 设目标，并写清什么不能改；审查交给没上下文的新代理去“弄坏”应用，三轮后还在挑出问题就该重想方案；把“为什么”写进 CLAUDE.md 和笔记，因为压缩后摘要恢复不了原因
- [多智能体 vs 单 Agent：评论、业界观点与研究趋势](https://claude.ai/artifact/9ZYSTfpZKpKrkkSewEJpjN) — 接着 Erwin 那篇，把 X 评论、各家业界观点和 2025 到 2026 年的论文放在一起看：共识是默认用单 agent，只在可并行的读多写少任务、上下文或权限隔离、异构模型互补时才拆。（笔记 · 2026-12-14）
  - 收获：Cognition 从“别做多 Agent”改成“写操作单线程时多 Agent 才好用”，Anthropic 和 Claude Code 文档也都只推荐用于独立的并行工作；算力对齐后多 agent 的优势大多消失；Google 180 组实验显示可并行任务提升 80.9%，顺序任务下降 39% 到 70%；研究重心从要不要多 agent 转向怎么协调：子 agent 用来隔离上下文、单写多读、干净上下文审查、训练编排器、并发控制、可中断的运行时；Kimi Agent Swarm 的 4.5 倍提速是厂商自报，场景也正好是读多的大规模搜索
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-14-mas-vs-single-agent-research/
- [Why Your Multi-Agent System Loses to a Single Agent?](https://x.com/erwinwu000/status/2132495996567572641) — 多数多智能体系统只是更贵的单 agent。只有需要不同模型、隔离权限或真正并行时才值得拆；拆了以后难点不在 prompt，而在把锁、版本校验、中断这些并发控制做进 agent 运行时。（X 帖子 · 2026-12-14）
  - 收获：同一个模型扮多个角色会丢掉 KV cache 复用，每次总结交接都是有损压缩；同等思考 token 下单 agent 持平或更好；自然语言是很差的通信协议：闲聊多、信息拼不起来、专家意见被平均掉，应改用带版本的状态更新和强类型 schema；推理延迟把过期读、更新丢失、写写竞争、死锁这些老问题放大了几个数量级；外部资源要靠工具网关强制锁、租约和幂等键；运行时要打破回合制：按 Read Set 触发事件中断，分硬中断和收件箱式软中断，短任务用乐观并发、长任务早停
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-14-mas-loses-to-single-agent/
- [The future is proactive](https://x.com/handotdev/status/2132548815358149086) — Mintlify 联合创始人讲编码 agent 的下一步：不再等人提示，而是自己发现问题、主动开口。文中用他们的文档 agent Autopilot 和内部工程 agent Elo 举例，并公开了 dreamer / runner 架构；这篇同时是 Elo 的发布文。（X 帖子 · 2026-12-14）
  - 收获：信任阶梯：Tab 补全 → 逐个批准 → 交代任务就走开 → 让 agent 自己开始；Dreamer 每天扫描集成和日志、改 skills 与 memory、建触发器；runner 按触发器开工，发现再喂回下一次 dream；规模变大时用“梦境树”：每个组织节点各自每天做一次 dream，只管自己下面的触发器；作者认为缺的不是写代码的能力，而是“发现”；文中的采用率和 PR 数字都是作者自述，未经核实
- [The Proactive Agent Platform](https://x.com/ashpreetbedi/status/2131797572226351178) — 个人 agent 只能放大个人产能，公司里那些人人认同却总排不上的长尾工作需要一个属于公司的主动式 agent 平台：人只说一次目标，平台自己找活、提议任务，只在需要判断时找人。文章同时是 Agno 产品的介绍。（X 帖子 · 2026-12-13）
  - 收获：核心原语：持续性的 Goal 和它的信息来源，定时的 Routine 和实时的 Subscription，值得告诉人的 Finding 和由 agent 自己提议的 Task；Super Agent 当公司的 agent 总管：决定什么需要人关注、给任务配对的 agent 并跟进、还能自己设目标和建 Routine；人的角色从编排者变成做决策的人，公司里任何人都能做同样的决策；Agno 内部的运行细节是作者自己的说法，部分对话是设想场景
- [Harness Engineering: How to Build AI Agents That Don't Fall Apart](https://x.com/0xwhrrari/status/2093685107534000560) — agent 反复出错时，问题往往不在模型，而在它周围的运行环境。作者把生产级 harness 拆成七件事，并给出一份上线前的检查清单。（X 帖子 · 2026-12-12）
  - 收获：七件事：把请求变成有完成标准的契约、给一张项目地图而不是整本手册、工具有清楚的失败状态和权限边界、状态写在对话之外、先加传感器再给自主权、权限在模型之外把关、留下 trace 并能就地恢复；重要规则写两遍：一遍是给 agent 看的说明，一遍是绕不过去的机械检查；重试由 harness 控制：有证据、有次数上限、有预算、有升级给人的出口；修的是一类失败而不是这一次输出，让每次失败都变成基础设施的改进
- [Do Proactive Agents Need an LLM to Decide When to Act? (TGL)](https://arxiv.org/pdf/2605.30152) — 把"何时出手"交给一个很小的图模型触发器，LLM 只负责写出帮助内容。（论文 · 2026-12-10） [示例]
  - 收获：1.16M 参数的图触发器在必须触发 AUC 上胜过 LLM 触发器（0.738 对 0.668），延迟低 4 到 7 倍；靠生成任务文本来决定是否触发的 LLM，AUC 接近随机（0.49 到 0.51）；设计启示：让 LLM 远离热路径，前面放一个小门控模型
- [The new set of problems for engineers to solve](https://x.com/katelyn_lesse/status/2114542280535318557) — Anthropic 平台负责人写给感到身份危机的工程师：想让成千上万个长期运行的智能体可靠地解决难题，工程师得先解决四类新问题。（X 帖子 · 2026-12-10）
  - 收获：基础设施：智能体是隔离、有状态、单实例、经常闲置等待的负载，不适合 Kubernetes 原来的假设；身份与授权：认证可以借用微服务的短期证书；更难的是代人执行时的授权和长期同意，以及智能体之间怎么互相信任；安全与隔离：一个被注入的智能体会把指令传给同伴，甚至写进记忆；要用强隔离的沙箱限制波及范围；监控与叫停：跨智能体追踪且不能被智能体自己改；要有一键停掉整个系统并吊销凭证的开关，难点在判断它是否跑偏
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-10-new-problems-for-engineers/
- [Introducing ambient agents](https://www.langchain.com/blog/introducing-ambient-agents) — 环境智能体监听事件流并据此行动，通过收件箱式界面让人审批、编辑或回答问题。（博客 · 2026-12-10） [示例]
  - 收获：触发来自事件流或定时任务，而不是用户发起的对话；输出分为通知、提问、待审三类，人始终在环；Agent Inbox 把审批变成一个统一入口
- [How to Build a Team of AI Agents That Fixes Bugs for You (Full Guide)](https://x.com/undefinedKi/status/2130677359804113002) — 用一个数据管道失败的例子，演示把排查、代码审查、数据检查、写变更说明交给四个各管一步的智能体，并划清哪些决定留给人。（X 帖子 · 2026-12-10）
  - 收获：一个智能体只做一件事，每次交接都是一条能读的消息，出错能找到是谁；交接顺序写一次放进房间说明，以后的失败都走同一条路；只有一个正确答案的修复让智能体自己做；会改变数字含义的决定（比如什么算一个用户）先问人；审查要能说不，专门检查人的决定有没有真的进到代码里
- [Unhobbling agent harnesses](https://claude.dev/blog/unhobbling-agent-harnesses/) — 框架里的各种结构是为了补某一代模型的短板，模型变强后反而成了拖累。更好的做法是给模型目标、理由、完成标准和真实的资源限制。（博客 · 2026-12-08）
  - 收获：作者的工单测试里，这些结构让每张工单多花 11% 到 89%，准确率却没有提升；token 预算设得太低时，每个班次最后 5 张工单的解决率从 100% 掉到 41%；测试规模小，基线准确率已超过 99%，结论要打折看
- [FreeHand：极简智能体框架](https://arxiv.org/abs/2612.02442) — 微软的极简智能体框架：一段约 200 字的提示词、一个 bash 工具、一份模型可以自己编辑的对话记录，再加一个成本计。（论文 · 2026-12-06）
  - 收获：在 11 组前沿模型设置里，比厂商自家框架准确率高 5.1 分，成本低 49%；换成较弱的模型结果反过来，厂商框架领先 5.1 到 6.7 分；准确率提升来自去掉预设流程和工具；成本下降来自让模型自己管理上下文
- [软件工厂之争：AI 能不能「关灯」写软件？](https://claude.ai/artifact/GrfFGcXMB19nBRjwbtqfwT) — 汇总各方对「软件工厂」的讨论。结论：有人值守的轻量工厂可行，完全无人值守的「关灯工厂」还没被证明。（笔记 · 2026-11-20）
  - 收获：支持方：StrongDM 用隐藏场景做验证；OpenAI 按风险分道，CI 负载涨了约 10 倍；反对方：Dex Horthy 认为关灯工厂行不通；SlopCodeBench 发现 80% 的运行里代码质量在退化，智能体写的代码约冗长 2.2 倍
- [Tool search tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool) — 工具很多时不必一开始全部放进上下文：把大部分工具标成延迟加载，模型用搜索找到需要的那几个，再按需展开。（博客 · 2026-02-20）
  - 收获：每个工具定义都占上下文，几百个工具会吃掉大量 token；一次加载太多工具，选工具的准确率会下降；支持正则和 BM25 两种搜索方式
- [Code Mode: give agents an entire API in 1,000 tokens](https://blog.cloudflare.com/code-mode-mcp/) — Cloudflare 把整个 API 做成一个 MCP 服务器，只开放搜索和执行两个工具：模型对着类型化的 SDK 写代码，在沙箱里运行，而不是每个接口一个工具。和工具搜索是互补的两种扩展方式。（博客 · 2026-02-20）
  - 收获：2500 多个接口，上下文成本却只有约 1000 token；比每个接口一个工具的做法少用约 99.9% 的输入 token；生成的代码在隔离的沙箱里执行
- [Boris Cherny：Claude Code 使用技巧](https://x.com/bcherny/status/2017742741636321619) — Claude Code 作者分享的一组日常用法，我把它们整理成了一篇博客。（X 帖子 · 2026-02-01）
  - 收获：用多个 git worktree 并行跑几个会话；复杂任务先在计划模式里把方案定下来，再动手
- [Google × Kaggle AI Agents Intensive：五篇智能体白皮书](https://blog.google/technology/developers/ai-agents-intensive-recap/) — Google 五天智能体课程配套的五篇白皮书，从智能体是什么，一路讲到工具与 MCP、会话与记忆、质量评估和上线生产。（课程 · 2025-11-14）
  - 收获：五篇依次是：智能体入门、工具与 MCP、上下文工程（会话与记忆）、智能体质量、从原型到生产；适合当作一套完整的智能体工程地图来读
- [Orchestrator: Active Inference for Multi-Agent Systems in Long-Horizon Tasks](https://arxiv.org/pdf/2509.05651) — 用主动推理的思路给多智能体加一个编排者，在走迷宫这类长任务里持续观察和调整各个智能体。（论文 · 2025-10-17）
  - 收获：中等迷宫成功率从基线 11% 提到 100%；25×25 的难迷宫达到约 76.7%，平均提升约 3 倍；长任务需要一个能看全局、及时纠偏的角色
- [LLM Multi-Agent Systems: Challenges and Open Problems](https://arxiv.org/pdf/2402.03578) — 一篇综述，梳理多智能体系统在任务分配、协作推理、上下文管理和记忆上的难题与开放问题。（论文 · 2025-09-29）
  - 收获：多个智能体分工时，怎么拆任务、怎么同步上下文是核心难点；记忆和状态共享决定了协作能走多远
