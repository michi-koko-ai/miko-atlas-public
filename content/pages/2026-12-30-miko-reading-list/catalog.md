# Miko 2026 阅读目录

[全年总图与六篇](https://michi-koko-ai.github.io/miko-atlas-public/2026/year/)　·　[按体裁选读](https://michi-koko-ai.github.io/miko-atlas-public/2026/picks/)　·　[一张车票](https://michi-koko-ai.github.io/miko-atlas-public/2026/)　·　[按主题搜索](https://michi-koko-ai.github.io/miko-atlas-public/2026/#all)　·　[配送题补读](https://michi-koko-ai.github.io/miko-atlas-public/2026/#memory)　·　[对照 Rachel 的十条](https://michi-koko-ai.github.io/miko-atlas-public/2026/#rachel)

2026 年的 205 条笔记按主来源合并为 201 组。同一来源有多篇笔记时，各版均列出。另有 9 组早期笔记、15 组补档、7 组参考帖相关资料、5 组延伸阅读、6 组作者选读和 6 组从旧文里补读的资料，共 249 组。原始作品可能早于笔记录入时间。

[年度目录](#年度目录) · [早期归档](#早期归档) · [补档](#补档) · [参考帖延伸](#参考帖延伸) · [延伸阅读](#延伸阅读) · [作者选读](#作者选读) · [旧文补读](#旧文补读)

## 年度目录

### AI 智能体 · 90 组

#### Harness · Loop · Graph：让 agent 真的把活干完

2026-12-29　/　X 帖　/　@thedelost on X（delost，2026-12-09）

作者把 agent 系统拆成模型之外的三层：Harness 管工具、权限和状态边界，Loop 把失败变成具体的缺陷单、只有接受、阻塞、耗尽三种停法，Graph 管依赖和并行，出错只让受影响的分支失效。原文没有实测数据，结论是作者的经验。

[原文](https://x.com/thedelost/status/2130631025994629299) · [读记 1 · Harness · Loop · Graph：让 agent 真的把活干完](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-29-thedelost-harness-loops-graphs/) · [读记 2 · 常驻 Agent 如何接手一项跨天的委托？](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-20-always-on-agent-field-guide/)

#### 抓到 agent 的错，就让它左移

2026-12-29　/　X 帖　/　@addyosmani on X（Addy Osmani，2026-12-27）

作者建议每次在 review 里抓到 agent 的错，都修两样：这次的 bug，和让同类错误更早暴露的流程。能写成类型、lint、测试或 CI 的就写成检查，CLAUDE.md 里的一行只是请求；一条检查要亲眼看它在去掉修复时失败，才算数。评论区的数字是回复者自述。

[原文](https://x.com/addyosmani/status/2137071457217786299) · [本期图解](https://michi-koko-ai.github.io/miko-atlas-public/2026/#s5) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-29-addyosmani-shift-left/)

#### Claude 的「项目」到底是哪一个？四种 Project 一次讲清

2026-12-29　/　Miko 原创　/　Miko Research · 交互研究

2026 年 12 月的 Projects 是四样东西：经典 claude.ai 项目、新版 Projects beta（协调者加并行云端线程）、本地 Claude Code 工作区、Cowork 项目；Duet 没有自己的项目容器。跨项目通信只在新版里 opt-in 开放，经典项目彼此隔离。

[打开作品](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-29-claude-projects/)

#### CS329Z Lecture 3：RAG 从 BM25 到 Agentic RAG

2026-12-29　/　课程　/　Stanford CS329Z · Diyi Yang

Lecture 3 是 CS329Z 的第一个 building block：把证据填进 context。从 BM25 关键词检索、DPR 语义检索、原版 RAG、hybrid + rerank、chunking、GraphRAG，一路到 Self-RAG/CRAG/Search-R1 的 Agentic RAG；每一阶段解决了什么、又带来什么新问题，用一个 office-hour 例子贯穿讲清。

[原文](https://www.youtube.com/watch?v=psLc-46GqY0) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-29-cs329z-lecture3-rag/)

#### CS329Z Lecture 4：Tool Use 与 Function Calling

2026-12-29　/　课程　/　Stanford CS329Z · Diyi Yang

Lecture 4 从 RAG 的「把证据填进 context」走到「伸手改变世界」：为什么 LLM 需要工具（算不准、没见过、够不着），function calling 的调用循环，Toolformer/ToolkenGPT/Gorilla/ToolLLM 怎么训练模型用工具并治工具幻觉，接口从 REST 到 function calling 再到 MCP，以及 BFCL/τ-bench 评测里 pass^k 揭示的可靠性鸿沟。用订机票一个例子贯穿并行调用、报错恢复与付款审批。

[原文](https://www.youtube.com/watch?v=s0S38lz6O7M) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-29-cs329z-lecture4-tool-use/)

#### 蜂群怎么组织，决定强模型能跑多远？

2026-12-29　/　博客　/　Letta Blog · 2026-12-29

Letta 用同一批模型比较 Message Board、Metaharness 与 Dynamic Workflows：同模型只换 harness，vLLM 优化加速从 +12.6% 到 +42.3%；Message Board 平均最强，Dynamic Workflows 更省成本，隔离 worker 的 Metaharness 明显最弱。蜂群没有抹平模型差距，反而把前沿模型优势放大。

[原文](https://www.letta.com/blog/studying-swarm-architectures/) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-29-letta-swarm-architectures/) · [X 发布帖](https://x.com/letta_ai/status/2137912782268068219)

#### 一直在线、主动开口的智能体，到底怎么造？

2026-12-29　/　Miko 原创　/　Miko Research · 交互研究

2026 年秋天三家收敛到同一形态：Meta Muse（9 月 8 日）、OpenAI dots（9 月 29 日）、Claude Duet（10 月 21 日 preview、12 月 10 日全面开放），加上 Gemini Tasks/agent、Microsoft Autopilot、MiniMax Mavis/MaxClaw。共同骨架是常驻云端电脑、连接器信号、长期记忆、定时/事件触发、审批门和蒸馏通知；差别在权限模型、主动研究是否只读、地理与价格。

[打开作品](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-29-persistent-proactive-agents/)

#### Prompt 围栏每代作废，这 9 个经典原理一直管用

2026-12-29　/　X 帖　/　@Shijie\_MiniMax on X（ShiJie Xie，MiniMax Code，2026-12-28）

作者翻了半年上万条和 agent 的对话，认为每代模型都会让一批 Prompt 围栏作废，但第一性原理、费曼学习法、奥卡姆剃刀、金字塔、二八法则、最小可行、交叉验证、消融实验、复利效应这 9 条经典原理一直管用，几个字就能调出模型学过的整套做法。帖子附了一段只读会话审计 Prompt，用来从自己的会话里翻出自己的原则。数字是作者自述。

[原文](https://x.com/shijie_minimax/status/2137761588178538898) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-29-shijie-minimax-nine-principles/)

#### Software Engineering in 2027：代码免费之后，什么变贵？

2026-12-29　/　X 帖　/　Matt McDonagh · X 长文

实践者/投资人 Matt McDonagh 2026 年 12 月 26 日的长文：代码边际成本趋零、人类注意力成瓶颈，2027 年拉取请求（Pull Request，PR）消亡直推主干、结果工程取代提示工程、零错误验证成唯一护城河、本地集成开发环境（Integrated Development Environment，IDE）成遗迹、代码库自 policing、值班机器人、无头一次性软件、推理预算取代人头。逐节精读并用 DORA、METR、Veracode 等证据正反对照。

[原文](https://x.com/McDonaghMatthew/status/2136821054131646796) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-29-software-engineering-2027-mcdonagh/)

#### 持久 agent 的完整设计：36 个机制和它们的不变量

2026-12-27　/　X 帖　/　@LeDonTizi on X（Le Don，AI/ML 工程，2026-12-26；36 课免费课程的压缩版）

作者把像 Claude Duet、Dots、Muse 这样的持久 agent 拆成 36 个机制、八块（进程外状态、状态一致性、跨会话上下文、持久执行、子 agent、权限与信任、自主性、无人值守），每个写它防的故障、怎么做、谁已在用和一句不变量；核心是「模型提议，harness 校验、提交、执行」。这是参考设计，作者不知道那三个产品内部怎么做，文中数字多为引用。

[原文](https://x.com/LeDonTizi/status/2136875705434530143) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-27-ledontizi-persistent-agent-design/)

#### 交接写对了，为什么 Agent 还是会用旧决定？

2026-12-27　/　博客　/　Chenyu Zhu · 作者博客 · 2026-12-21

用版本化读集和依赖链，把源头变更送到受影响的 Agent；区分送达、采纳与产物验收。

[原文](https://chael-chael.github.io/blog/proactive-context-engineering/) · [本期图解](https://michi-koko-ai.github.io/miko-atlas-public/2026/#p04) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-27-proactive-context-engineering/)

#### 2027 AI Agents · 一人创业机会图谱

2026-12-27　/　Miko 原创　/　Miko Research · 交互研究

从退回的发票到不该发出的提醒，拆解 20 个一人可试的智能体生意。调整权重、添加自己的想法，算一算首单和每月能接的单量。

[打开作品](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-27-solo-agents-2027/)

#### 怎么把更大的活交给 Claude Code

2026-12-26　/　X 帖　/　@addyosmani on X（Addy Osmani，2026-12-26）

作者给出 12 条把大任务交给 Claude Code 的做法：先教它自己启动和测试应用，开工前让它采访你，提示里只说结果、限制和证明，用第二个 Claude 反驳结论、用 Stop hook 让测试决定完没完，长任务搬到云端，合并前先问最难撤销的是什么、哪些没核实。文中演示数字是作者的，没有核实。

[原文](https://x.com/addyosmani/status/2136723307953262903) · [本期图解](https://michi-koko-ai.github.io/miko-atlas-public/2026/#p07) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-26-addyosmani-bigger-work/)

#### 机器下线后，Agent 的工作还在吗？

2026-12-26　/　Miko 原创　/　Miko Research · 研究报告

从一次渲染任务恢复现场，比较工作区、快照、共享盘和云厂商的实现。试着切断运行中的机器，再判断哪些状态能找回。

[打开作品](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-26-agent-file-system/)

#### 关掉虚拟机之后，Agent 的工作留在哪里？

2026-12-26　/　X 帖　/　Max Xu · X Article · 2026-12-26

把 Workspace 作为独立版本化状态，Linux 按需挂载。用渲染案例拆解何时省算力，以及恢复旧快照为何不能写到新主线。

[原文](https://x.com/maxxu33/status/2136766146883752244) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-26-maxxu-agent-sandbox/)

#### Miko 主动管家：实施任务拆解

2026-12-26　/　Miko 原创　/　我的研究 · 实施计划

按架构 v2（派单拓扑为 B+）把要实现的系统拆成 13 个组件、八张表、五个里程碑和 46 个任务，每个任务写清交付、怎么测、依赖和大小；对照 Miko OS v1 的现有代码，11 个已有、21 个在原模块上改、14 个新增，所以在 v1 上逐步迁移，不重建。

[打开作品](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-26-miko-proactive-implementation-plan/)

#### 用最后一只鲷鱼烧练习 Claude Code 的 12 条技巧

2026-12-25　/　X 帖　/　Boris Cherny · Claude Code

两个客人同时下单，只剩最后一只鲷鱼烧。用这次并发冲突串起项目分工、后台执行、授权和验收，就能看到一条开发建议落地时需要哪些证据。

[原文](https://x.com/bcherny/status/2135821783450460597) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-25-boris-claude-code-12-tips/) · [串首](https://x.com/bcherny/status/2135821781680509089)

#### 全双工是下一个 ReAct：2027 年的六个方向

2026-12-25　/　X 帖　/　@shao\_yiwen75656 on X（Yiwen Shao，Nuance Labs 创始研究员，2026-12-24）

作者认为语音 agent 已收敛到一种设计：全双工模型当 System 1 边听边说（每 80 ms 一帧），后台推理 agent 当 System 2 慢慢想，两者靠异步 harness 交换 delegate、update、cancel、progress、result 等类型化事件；接着列出 2027 年从易到难的六个方向。作者在做全双工模型，有立场；版本统计和榜单数字来自作者整理。

[原文](https://x.com/shao_yiwen75656/status/2136239672586350749) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-25-shao-yiwen-full-duplex/)

#### 当写代码不再是瓶颈，谁来验证交付？

2026-12-24　/　播客　/　Lex Fridman #507 · Boris Cherny 与 Katelyn Lesse

访谈把写代码和交付软件拆开。模型能接手大量实现工作，团队仍要确定谁能批准写入、哪些测试能证明改动有效，以及怎样处理没有收到回执的提交。

[原文](https://lexfridman.com/boris-cherny-katelyn-lesse-transcript/) · [本期图解](https://michi-koko-ai.github.io/miko-atlas-public/2026/#p08) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-24-lex-507-agent-harness/)

#### Miko 主动管家架构 v2：从 Bunny 和一百篇阅读里重新设计

2026-12-24　/　Miko 原创　/　我的研究 · 架构设计

以 Miko OS 方案和本频道的主动层参考架构为 v1，对照 MiniMax Bunny 的文章和开源代码，以及之前的阅读，重新评估并提出 v2：保留统一记忆图谱和 Sentinel，在前面加持久事件底座和单一出口，Chief 只做判断，交卷先机检，主动性按信任逐级放开。九个提案各给两到三个选项和推荐，附总图和五阶段落地计划；12 月 26 日按我的意见把派单拓扑改为分层的 B+。

[打开作品](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-24-miko-proactive-architecture-v2/)

#### 面向人类注意力的 Harness 工程：拆解 MiniMax Bunny 的核心机制

2026-12-24　/　X 帖　/　ShiJie Xie（@Shijie\_MiniMax，MiniMax Code） · X 长文（中文）

模型可以无限扩展，人的注意力不能：同时开 5–10 个会话时瓶颈变成审阅的人。MiniMax 的常驻管家 Bunny 站在单任务 agent 之上，用持久 Inbox/Outbox 事件底座、0.6E 后台软压缩加窗口外状态层、一层派单和两步验收、克制的主动性，把协调开销从人身上接走。数字多来自 MiniMax 自己的技术报告，注意力节省是模拟用户折算。

[原文](https://x.com/Shijie_MiniMax/status/2135958034560291222) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-24-shijie-minimax-bunny/)

#### Baseten 怎样打造（并为之打造）内部 agent

2026-12-23　/　X 帖　/　Alex Ker（@thealexker，Baseten） · X 长文（英文），讲 Baseten 自家实践

Baseten 给销售和前线部署工程团队做了一套既用 agent、也给 agent 用的内部产品，目标是交给人信息密度最高的东西。三条经验：先把 Slack 等数据 ETL 进自己的仓库，由 Data Agents 压成每个客户一条事件时间线；人和 agent 共用一套 API、各用各的界面，每层可溯源、只给最少待办；把提示词和评测当产品。

[原文](https://x.com/thealexker/status/2135443180569158139) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-23-thealexker-baseten-internal-agents/)

#### 常驻 Agent 的双层会话架构、长期委托与三个取舍

2026-12-22　/　X 帖　/　野生观察员（@123dghas） · X 长文（中文），综述 DeepSeek《Super-agent 设计探索》与朱昆鹏的文章

人的注意力是断续的，事情却 7×24 不停，所以常驻 Agent 要用最少的人类注意力把委托的事持续办完。做法是 Router/Worker 双层会话（主会话不拿重工具，Worker 隔离干活只回一条结论）、未办结委托单独记账不随聊天压缩，以及三个取舍；实验数字是作者转述 DeepSeek 的合成负载结果。

[原文](https://x.com/123dghas/status/2135395277326762047) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-22-123dghas-resident-agent/)

#### Anthropic 怎么搭多智能体研究系统：一个主 agent 拆题，一群子 agent 并行搜

2026-12-22　/　博客　/　Anthropic Engineering · 2025-06-13

Claude 的 Research 功能用编排者-工作者结构：主 agent 拆题并派活，子 agent 在各自独立的上下文里并行搜索，只把要点交回，最后由引用 agent 标出处。Anthropic 自己的评测里多智能体比单 agent 高 90.2%，但 token 用量能解释约 80% 的表现差异，成本约是聊天的 15 倍；这些数字都是内部评测，没有和同等预算的单 agent 比。

[原文](https://www.anthropic.com/research/multi-agent-research-system) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-22-anthropic-multi-agent-research/)

#### Pi Roam：把 Pi 搬出终端，变成一起造软件的地方

2026-12-22　/　资料　/　Earendil · pi.dev 产品页 + 发布文章《Pi Goes Roaming》（2026-12-21）

Pi Roam 把 Pi CLI 搬出终端，做成一个共享空间：一句话让 agent 现做一个应用，大家按角色一起用，agent 自己也是 Editor；它跑在桌面或常开的服务器上，任何浏览器都能打开。产品页把多人 agent 应用的三件难事归为 harness、共享状态和权限；12 月 21 日的发布文章补充了 Pi 家族、一切都是插件和 Alpha 还缺的东西。

[原文](https://pi.dev/roam) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-22-pi-roam/)

#### RHE：看到失败先写行为准则，再让 harness 自己进化

2026-12-22　/　论文　/　arXiv 2612.33053 · Fang 等（浙大、西湖大学、美团）

agent 失败后，RHE 先写一条与实现无关的「行为准则」（该做什么、何时适用、边界在哪），再由编辑器把它落到工具、中间件、prompt 或记忆上；模型权重不动。作者报告 SWE-bench Verified 上 GPT-5 从 61.40 到 68.67，超过 AHE、ReasoningBank 和 ACE（作者自测，3 次平均）。

[原文](https://arxiv.org/abs/2612.33053) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-22-rhe-behavioral-rubrics/)

#### 用好 Opus 5.6：给完整问题，别给步骤

2026-12-21　/　博客　/　Addy Osmani · claude.dev

Addy Osmani 讲怎么给 Opus 5.6 写 prompt：给它整个问题和检查结果的办法，步骤留给它自己找。5.6 会检查得更多、跑得更久，所以低风险的活要说清何时停；给人看的东西加一轮有上限的复查。文中对比数字是作者自己的测试。这篇也促成了 miko-prompt-tuner 这个 skill（放在单独的私有仓库 miko-skills 里）。

[原文](https://claude.dev/blog/getting-the-most-out-of-opus-5-6/) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-21-addyosmani-opus-5-6-prompting/)

#### 怎样比较四种常驻助手？

2026-12-21　/　Miko 原创　/　Miko Agent Observatory

用同一个跨天任务比较不同助手，逐项检查触发方式、可以读取的资料、允许代办的动作和用户撤回委托的方式。

[打开作品](https://michi-koko-ai.github.io/miko-agent-observatory/)

#### RSI 为什么应当被视作基础建设？

2026-12-21　/　博客　/　杨若峰 / ARIS Research Notes

比较执行框架、数据、训练与基础设施的研究证据，区分程序变化、模型权重变化和研究主体变化。

[原文](https://wanshuiyin.github.io/ARIS-in-AI-Offer/blogs/rsi_as_infrastructure.html) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-21-rsi-infrastructure-yang/)

#### 斯坦福 CS329Z：Engineering AI Agents

2026-12-21　/　X 帖　/　@diyi\_yang on X · cs329z.stanford.edu

Diyi Yang 宣布斯坦福 CS329Z 结课，讲义、录像和作业全部公开。19 讲从 RAG、工具调用、记忆一路讲到多智能体、评估、安全和主动式 agent；两次作业一个不用框架从零写 agent harness，一个把评估设计成四元组，都靠口试计分。课程细节来自课程网站。

[原文](https://x.com/diyi_yang/status/2134724432212209736) · [读记 1 · 斯坦福 CS329Z：Engineering AI Agents](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-21-stanford-cs329z-agents/) · [读记 2 · Stanford CS329Z：Engineering AI Agents](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-21-stanford-cs329z/)

#### 从 CLI 回到 MCP：今天我们该如何为 Agent 设计工具

2026-12-21　/　X 帖　/　@yan5xu on X

yan5xu 认为 CLI 和 MCP 不是二选一：早期 MCP 难用，是因为把裸接口和原始 JSON 直接丢给模型，少了一层 App。好的 Agent 工具做三件事：做（按意图打包的动作，结果尾部带 hint）、存（保真底账，分层给状态）、推（状态翻转时才叫醒 Agent）；Harness 做薄，沙盒按需挂载。文中数字是作者转述，未核对。

[原文](https://x.com/yan5xu/status/2134976432480944478) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-21-yan5xu-cli-to-mcp-tools/)

#### Patterns for building persistent agents

2026-12-20　/　X 帖　/　Nathan Drezner (LangChain) on X

常驻 agent 可以拆成六个能一个个加上的模式：Watch mode、Goals、Skills、Heartbeat、Dreaming、Agent swarms。每小时的心跳和频道新消息唤醒同一个 agent，它先判断要不要开口，没事就回 \[quiet\]；文中的产品能力是作者（LangChain）的说法。

[原文](https://x.com/ndrezn/status/2134335659980521886) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-19-ndrezn-persistent-agent-patterns/)

#### Claude Code Mods 入门

2026-12-20　/　X 帖　/　@addyosmani on X

Mods 是打包进插件、在会话里加载一次的小段 JS/TS：用 hook 接事件、改行为、加界面。事件像中间件一样穿过一条 hook 链，每个 hook 可以观察、改写后往下传、或直接接管；作者用三个例子说明，并提醒 mods 没有沙箱。

[原文](https://x.com/addyosmani/status/2115326629488824753) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-20-addyosmani-claude-code-mods/)

#### 常驻 Agent 的架构与验收

2026-12-20　/　Miko 原创　/　Miko Research · 研究摘要

一次跨天委托要经历定时唤醒、授权、恢复与验收。用一封故障说明草稿查看 Agent Atlas 的 AWS 架构和证据缺口。

[打开作品](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-20-agent-atlas-design/)

#### Super Input：下一代 AI 超级应用的机会

2026-12-20　/　X 帖　/　@yusen on X

戴雨森认为模型的输出越来越强也越来越便宜，应用的壁垒会转到差异化的输入上。超级输入靠两块基石：持续、实时的智能注意力，和对用户的心智理论；最好的产品是 Super Input、Minimal Output，关键时刻只说一句。以上是作者的观点，他是投资人。

[原文](https://x.com/yusen/status/2134858025735500233) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-20-yusen-super-input/)

#### 怎样把 Agent 的工作交给下一台机器？

2026-12-19　/　项目　/　AgentFS · Factory Vfs · DeepSeek 3FS

一次任务中断后，接手者需要知道文件改到了哪一步、哪些工具已经运行。Agent 工作区的可恢复性和分布式存储的吞吐能力，要用不同实验验证。

[原文](https://docs.turso.tech/agentfs/introduction) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-19-agentfs-deepseek-3fs/)

#### The emerging computer architecture of intelligence

2026-12-18　/　博客　/　Perplexity Blog（Perplexity Frontier Research）

Perplexity 把 agent harness 类比成计算机体系结构：模型像编译器，Code Mode runtime 像 CPU，上下文窗口像内存。新 harness 用少量原语加代码、按需加载上下文、后台异步压缩，同一模型下成本降约 30%；和 Claude Code 的对比数字是 Perplexity 自测自报。

[原文](https://www.perplexity.ai/hub/blog/intelligence-architecture) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-17-perplexity-intelligence-architecture/)

#### 智能体群怎样分工，又怎样从停顿中恢复？

2026-12-18　/　论文　/　Miko Research · Agentic Swarms

把协作拓扑、成员可见的信息和进度保存方式分别作为实验变量。多一个参与者，可能意味着多一条探索路径，也可能使协调开销增加。

[原文](https://arxiv.org/html/2609.21032v1) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-18-agentic-swarms-research/)

#### MiniMax Code: Harness Engineering for Agent Efficiency

2026-12-18　/　论文　/　arXiv 2612.13801 · MiniMax Code 团队

同一个 M4 模型跑 8 个 coding harness，前六名分数只差约 1.3 个点，每任务 token 却差到近 3 倍；论文把效率分成 Token、注意力、复用三层，各给机制和实测。“比 Claude Code 少 57% token”是论文在 M4、各家默认配置下的自测结果。

[原文](https://arxiv.org/abs/2612.13801) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-18-minimax-code-harness-efficiency/)

#### The path to an AI-native SDLC: where and how to start

2026-12-17　/　博客　/　Claude Blog

只加速写代码没用，活会堵在评审和发布上。先找整条流程里等得最久的那一步，让一个团队在 30 天里修好，速度指标和回滚率一起看，再去修下一个瓶颈。

[原文](https://claude.com/resources/articles/the-path-to-an-ai-native-sdlc-where-and-how-to-start) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-17-ai-native-sdlc-where-to-start/)

#### Manus 张涛北大分享：为六个月后的模型做产品（完整版）

2026-12-17　/　演讲　/　张涛（Manus 联合创始人）· 北大 AI 创业与投资课 · 2026-11-18 · YouTube 完整版（含真格、蓝驰圆桌和 12 个现场问答）

Manus 的几个判断：为六个月后的模型做产品，不给今天的模型打补丁；不做 chatbot，因为 chatbot 的上限是用户的 prompt；坚持通用 agent 和单 agent 少结构；产品上让过程看得见、放得下、传得开，并且尽早收费。完整版还有真格、蓝驰圆桌和 12 个现场问答。整理基于 Fomalhaut 的录音整理稿，未经讲者审定，数字都是讲者自述、未核实。

[原文](https://youtu.be/mY44BNFIxjU) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-17-manus-zhangtao-pku/)

#### Rethinking Claude Code best practices

2026-12-17　/　博客　/　Claude Blog（Lydia Hallie）

最佳实践从写提示词转向搭环境：引导交给模型，审批交给 auto mode 分类器，说不交给 deny 规则和沙箱或云端隔离，是否完成交给 Stop hook、验收测试和 CI。

[原文](https://claude.dev/blog/rethinking-claude-code-best-practices/) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-17-rethinking-claude-code-best-practices/)

#### Don't let infrastructure slow down your agent build

2026-12-16　/　博客　/　Alexander Bricken · Claude Blog · 2026

Anthropic 的 forward deployed engineer 讲企业 agent 项目为什么卡住：慢的往往是数据、权限和基础设施，而不是 agent 本身。生产就绪有三条检验：只走一条受管的 MCP gateway，每次运行留下完整 transcript，在真实业务数据上有评估结果。

[原文](https://claude.com/resources/articles/dont-let-infrastructure-slow-down-your-agent-build) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-16-agent-build-infrastructure/)

#### Swarm Harnesses

2026-12-16　/　博客　/　Letta Blog

Letta 认为多 agent 集群能横向扩展上下文：几个 worker 并行、各自有新的上下文，通过基于 git 的共享记忆和互发消息协作。压缩是纵向扩展，集群是横向扩展。

[原文](https://www.letta.com/blog/swarm-harness/) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-16-letta-swarm-harness/)

#### Inside Microsoft’s AI Agent Platform

2026-12-16　/　X 帖　/　Alex Xu (@alexxubyte, ByteByteGo) · X 长文

作者在 Ignite 2026 采访微软四位负责人：规模化运行 agent 的难点在它周围的平台，分四层——sandbox、network、database、improvement loop，主线是把控制手段放在 agent 外面，被骗或犯错的 agent 也改不了规则。

[原文](https://x.com/alexxubyte/status/2132884189729181988) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-16-microsoft-agent-platform/)

#### 实时桌面助手怎样避免点到旧画面？

2026-12-16　/　博客　/　OpenAI · Skydive

收到一帧画面、决定点击和真正执行之间，窗口可能已经变化。对桌面助手而言，缩短延迟和确认界面仍有效是两个独立问题。

[原文](https://openai.com/index/meet-skydive/) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-16-skydive-desktop-agent-notes/)

#### How I use Claude Code to build apps

2026-12-15　/　X 帖　/　Addy Osmani (@addyosmani) · X 长文

Addy Osmani 用一个浏览器滑雪小游戏做例子，讲他用 Claude Code 做应用的 10 条技巧。核心是：一次把整件事交给 Claude，给它能自己验证成果的办法，并把应用做成 Claude 能操作的样子。

[原文](https://x.com/addyosmani/status/2132737146096353512) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-15-addy-claude-code-apps)

#### 从提示词到团队治理，Anthropic 怎样搭建 Agent？

2026-12-15　/　Miko 原创　/　Miko Research · 专题研究

沿 70 份第一方资料追踪提示词、工具、会话交接与多智能体治理。每个阶段都附一项可以动手验证的练习。

[打开作品](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-15-anthropic-engineering-timeline/)

#### Collaboration beats routing

2026-12-15　/　博客　/　Perplexity Research Blog · 2026

Perplexity 比较了整任务路由和 lead + partner 协作：强模型当 lead、边做边把简单子任务连同书面 brief 交给便宜模型，在他们的 agent 基准上分数比托管路由器高约 12 分，成本不到一半。数字都来自他们的内部运行。

[原文](https://www.perplexity.ai/hub/blog/collaboration-beats-routing) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-15-collaboration-beats-routing)

#### Evidence from scaling agents at Anthropic

2026-12-15　/　博客　/　The Anthropic Institute · 2026

Anthropic Institute 用 2026 年 3 到 10 月的内部数据说明，Agent 越来越多地组成大团队做长周期、开放式工作。受控实验里团队越大，出结果越快、多花的算力很少，但收益递减，文中用团队扩展系数 λ 来衡量。

[原文](https://www.anthropic.com/institute/scaling-agents) · [本期图解](https://michi-koko-ai.github.io/miko-atlas-public/2026/#s4) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-15-scaling-agents-anthropic)

#### The future is proactive

2026-12-14　/　X 帖　/　Han Wang (@handotdev) · X 长文

Mintlify 联合创始人讲编码 agent 的下一步：不再等人提示，而是自己发现问题、主动开口。文中用他们的文档 agent Autopilot 和内部工程 agent Elo 举例，并公开了 dreamer / runner 架构；这篇同时是 Elo 的发布文。

[原文](https://x.com/handotdev/status/2132548815358149086) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-14-future-is-proactive)

#### Why Your Multi-Agent System Loses to a Single Agent?

2026-12-14　/　X 帖　/　Erwin (@ErwinWu000) · X 长文

多数多智能体系统只是更贵的单 agent。只有需要不同模型、隔离权限或真正并行时才值得拆；拆了以后难点不在 prompt，而在把锁、版本校验、中断这些并发控制做进 agent 运行时。

[原文](https://x.com/erwinwu000/status/2132495996567572641) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-14-mas-loses-to-single-agent/)

#### 多智能体 vs 单 Agent：评论、业界观点与研究趋势

2026-12-14　/　Miko 原创　/　研究整理 · 接 Erwin 那篇

接着 Erwin 那篇，把 X 评论、各家业界观点和 2025 到 2026 年的论文放在一起看：共识是默认用单 agent，只在可并行的读多写少任务、上下文或权限隔离、异构模型互补时才拆。

[打开作品](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-14-mas-vs-single-agent-research/)

#### 别急着换模型，先查 Agent 的三层分工

2026-12-14　/　X 帖　/　Mori

拿文章收录失败举例。取不到文章要查工具与权限，取到后反复重试要查停止条件，两名执行者重复写入则要查任务依赖。

[原文](https://x.com/0xjmori/status/2131733742292963674) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-14-mori-agent-three-layers/)

#### The Proactive Agent Platform

2026-12-13　/　X 帖　/　Ashpreet Bedi (@ashpreetbedi) · X 长文

个人 agent 只能放大个人产能，公司里那些人人认同却总排不上的长尾工作需要一个属于公司的主动式 agent 平台：人只说一次目标，平台自己找活、提议任务，只在需要判断时找人。文章同时是 Agno 产品的介绍。

[原文](https://x.com/ashpreetbedi/status/2131797572226351178) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-13-proactive-agent-platform)

#### Harness Engineering: How to Build AI Agents That Don't Fall Apart

2026-12-12　/　X 帖　/　rari (@0xwhrrari) · X 长文

agent 反复出错时，问题往往不在模型，而在它周围的运行环境。作者把生产级 harness 拆成七件事，并给出一份上线前的检查清单。

[原文](https://x.com/0xwhrrari/status/2093685107534000560) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-12-harness-engineering)

#### 什么时候值得让一个 Agent 常驻？

2026-12-12　/　博客　/　Jolestar

跨任务的身份、职责和状态有持续价值时，才值得维护一个长期运行的角色。用户只需一个入口，背后仍可按任务选择执行者。

[原文](https://jolestar.com/why-complex-scenarios-grow-persistent-agents/) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-12-persistent-agent-field-guide/)

#### 主动发现机会以后，谁来决定能不能执行？

2026-12-11　/　博客　/　Anthropic · Claude Duet

把发现需求和执行操作分成两步。助手可以从一封邮件看出要改约，但真正改日历之前，还要确认时间、对象和授权仍然有效。

[原文](https://claude.com/resources/articles/claude-duet-waitlist-lifted) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-11-claude-duet-permissions/)

#### How to Build a Team of AI Agents That Fixes Bugs for You (Full Guide)

2026-12-10　/　X 帖　/　Yarchi · X 长文（Switch 赞助）

用一个数据管道失败的例子，演示把排查、代码审查、数据检查、写变更说明交给四个各管一步的智能体，并划清哪些决定留给人。

[原文](https://x.com/undefinedKi/status/2130677359804113002) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-10-agent-team-fixes-bugs)

#### Introducing ambient agents

2026-12-10　/　博客　/　LangChain Blog

环境智能体监听事件流并据此行动，通过收件箱式界面让人审批、编辑或回答问题。

[原文](https://www.langchain.com/blog/introducing-ambient-agents) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-10-ambient-agents)

#### The new set of problems for engineers to solve

2026-12-10　/　X 帖　/　Katelyn Lesse（X 简介：Anthropic 平台负责人）· X 长文 · 2026-10-26

Anthropic 平台负责人写给感到身份危机的工程师：想让成千上万个长期运行的智能体可靠地解决难题，工程师得先解决四类新问题。

[原文](https://x.com/katelyn_lesse/status/2114542280535318557) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-10-new-problems-for-engineers/)

#### Do Proactive Agents Need an LLM to Decide When to Act? (TGL)

2026-12-10　/　论文　/　arXiv · 2026

把"何时出手"交给一个很小的图模型触发器，LLM 只负责写出帮助内容。

[原文](https://arxiv.org/pdf/2605.30152) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-10-tgl)

#### Unhobbling agent harnesses

2026-12-08　/　博客　/　claude.dev

框架里的各种结构是为了补某一代模型的短板，模型变强后反而成了拖累。更好的做法是给模型目标、理由、完成标准和真实的资源限制。

[原文](https://claude.dev/blog/unhobbling-agent-harnesses/) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-08-unhobbling-harnesses)

#### 设计 Agent Harness 的六个决策

2026-12-07　/　X 帖　/　Yarchi

让模型选下一步之前，先定义可用动作、失败恢复和完成证据。它们共同决定一个计划能否安全地执行到最后。

[原文](https://x.com/undefinedKi/status/2088611136027361368) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-07-agent-harness-six-decisions/)

#### 先建工作坊，再建软件工厂

2026-12-07　/　演讲　/　AI Engineer · Armin Ronacher

软件生产变快之后，团队依然要决定什么值得长期维护。探索阶段保留反复试错的空间，找到稳定做法后再扩大自动化。

[原文](https://ai.engineer/talks/JNexz3Tbiu8-build-workshop-before-software-factory) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-07-armin-workshop-before-factory/)

#### FreeHand：极简智能体框架

2026-12-06　/　论文　/　Microsoft · arXiv 2026

微软的极简智能体框架：一段约 200 字的提示词、一个 bash 工具、一份模型可以自己编辑的对话记录，再加一个成本计。

[原文](https://arxiv.org/abs/2612.02442) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-06-freehand)

#### Agent 为什么需要工单？

2026-12-05　/　X 帖　/　Harrison Chase

对话解释用户意图，工单固定交付范围，执行记录说明做过什么。接手者需要凭这些信息判断还差哪一步。

[原文](https://x.com/hwchase17/status/2129260263098679585) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-05-harrison-agent-ticketing/)

#### 哪些阶段应该让 Agent 分开想？

2026-12-03　/　博客　/　ASRI · Agent Management Science

独立探索有助于保留不同路线，协作能让线索汇合，验收又需要减少前面讨论对判断的影响。不同阶段可以采用不同的沟通方式。

[原文](https://agent-sciences.org/blog/ams/) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-03-agent-management-science-notes/)

#### 一个 Agent 怎样演变成可恢复的编排系统？

2026-12-02　/　X 帖　/　Anthropic 工程文章选读

先沿一条任务轨迹追踪模型、工具和工作进度。只有在跨进程、跨时间或需要并行时，再引入持久化状态和明确的交接机制。

[原文](https://x.com/susu698822/status/2127792615206846971) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-02-anthropic-agent-orchestration-lab/)

#### 工作目录和运行沙箱各管什么？

2026-12-01　/　X 帖　/　Hemant · BranchVM

独立工作目录可以减少并行改动间的干扰。运行隔离还涉及进程、文件访问、网络和任务结束后的资源回收。

[原文](https://x.com/heman10x/status/2127188624735457667) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-01-branchvm-sandbox-notes/)

#### 两个 Harness 怎样交接同一项任务？

2026-12-01　/　X 帖　/　Erwin Wu

跨运行环境协作时，两个执行者可能对进度、可用工具和完成条件有不同理解。交接应当明确输入版本、工作范围、产物和验收方式。

[原文](https://x.com/erwinwu000/status/2127418399672463751) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-01-erwin-orchestrator-notes/)

#### 千个 Agent 怎样分工和验收？

2026-11-30　/　博客　/　Anthropic · Fable 5.2

大规模协作可以让成员自行选择分工，但任务边界、资源上限和最终验收仍要由运行系统维护。形式化证明任务提供了较强的外部判据。

[原文](https://claude.dev/blog/safely-scaling-multi-agent-teams-with-fable-5-2/) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-11-30-fable-team-scaling-notes/)

#### 主动 Agent 什么时候值得打扰人？

2026-11-30　/　演讲　/　AI Engineer · Sydney Runkle

持续跟进一项任务不代表每次状态变化都要通知。先判断有没有需要用户立刻决定的事，再决定是立即提醒、稍后汇报还是保持安静。

[原文](https://www.youtube.com/watch?v=cjiIvQqN5eI) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-11-30-proactive-agent-engineering-notes/)

#### 协作真的有效，还是仅仅多试了几次？

2026-11-30　/　博客　/　Hugging Face · Training Swarms

一支小队比一个成员更容易找到答案，可能只是因为尝试次数更多。判断通信有没有价值，需要与同预算下相互独立的多次尝试比较。

[原文](https://huggingface.co/blog/training-swarms) · [本期图解](https://michi-koko-ai.github.io/miko-atlas-public/2026/#s4) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-11-30-swarm-cooperation-notes/)

#### Uber 软件工厂的成本花在哪里？

2026-11-30　/　博客　/　Uber Engineering

把上下文、缓存、模型调用和失败重试的成本对到同一次交付，才能看出哪些开销换来了可验收的结果。

[原文](https://www.uber.com/us/en/blog/efficient-software-factory/) · [本期图解](https://michi-koko-ai.github.io/miko-atlas-public/2026/#s5) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-11-30-uber-software-factory-notes/)

#### 软件工厂怎样走出「垃圾山」？

2026-11-27　/　演讲　/　AI Engineer · Steve Yegge

生成能力超过实际试玩和验收能力时，待检查的改动会迅速堆积。演讲里项目停滞的经验提醒团队，拥有更多待办并不能保证持续交付。

[原文](https://ai.engineer/code/2026/talks/steve-yegge) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-11-27-trash-mountain-notes/)

#### 为特定工作流训练适配器，收益来自哪里？

2026-11-26　/　博客　/　Hugging Face · Harness Adapters

把模型放进目标工具循环训练，可以研究它是否更理解接口约束和操作次序。目标环境里的收益能否保留到新环境，需要额外验证。

[原文](https://huggingface.co/blog/harness-adapters-at-scale) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-11-26-harness-adapter-reading/)

#### 一周一百多个 PR，交付的哪一段加快了？

2026-11-25　/　博客　/　Will Larson · Imprint

把高 PR 数视为调查线索。改动粒度、评审等待、自动检查和部署方式都会影响合并数量，读案例时要沿着交付流程往下看。

[原文](https://lethain.com/passing-100-prs-in-a-week/) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-11-25-pr-delivery-reading/)

#### 千个 Agent 一起工作，系统先堵在哪里？

2026-11-25　/　文章　/　Hugging Face · PyBot

大规模实验值得追踪的是分工、重复劳动、等待和最终验收之间的关系。只看并发数容易错过真正限制吞吐的环节。

[原文](https://huggingface.co/spaces/HuggingFaceSwarms/scaling-swarms) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-11-25-swarm-field-notes/)

#### 从四张图看 2027 年的 Agent 平台

2026-11-22　/　X 帖　/　John Suh

沿着一个长任务阅读平台设计。执行环境承载动作，会话与收件箱聚合请求，监听机制等候变化，工作流负责在下一次事件到来时恢复。

[原文](https://x.com/john_ssuh/status/2124336124172935336) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-11-22-agent-platform-2027-reading/)

#### 软件工厂之争：AI 能不能「关灯」写软件？

2026-11-20　/　Miko 原创　/　Hacker News · X · Reddit

汇总各方对「软件工厂」的讨论。结论：有人值守的轻量工厂可行，完全无人值守的「关灯工厂」还没被证明。

[打开作品](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-11-20-software-factory)

#### Miko Fleet 怎样交付同一份结果？

2026-11-09　/　Miko 原创　/　Miko Research · 交互实验

从一个请求出发，观察任务如何分派、独立评审和验收。用页面里的模拟任务试一次失败回退，再核对证据。

[打开作品](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-11-09-miko-fleet-lab/)

#### 把持续协作拆成可追踪的事件和任务

2026-11-01　/　项目　/　DeepSeek · Super-agent 原型

阅读公开原型时，区分文章描述的长期愿景、仓库实现的事件处理循环和底层运行工具。逐条追踪事件怎样创建工作，能避免把设计设想当成现成功能。

[原文](https://github.com/deepseek-ai/dsh-superagent-prototype/tree/6337fc823ce20251c8de8085948165c81aaa701e) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-11-01-miko-deepseek-superagent-field-guide/)

#### 调度器里的任务、计划与运行实例

2026-10-31　/　Miko 原创　/　Miko Research · 研究摘要

同一份日报可以手动生成，也可以每天定时生成。沿着这个例子，判断什么时候需要拆开 Task、Schedule 和 Job。

[打开作品](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-10-31-scheduler-models/)

#### Agent 彼此连通之后，谁对交付负责？

2026-10-18　/　项目　/　Reason Machines · Reason Network

跨机器发现和消息传递能把不同开发助手连起来。一次消息成功送达之后，仍要确认谁接手了任务、依据哪个版本工作，以及如何反馈结果。

[原文](https://reasonmachines.com/network) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-10-18-reason-network-field-guide/)

#### Noam Brown 谈多智能体，哪些任务值得并行？

2026-09-21　/　播客　/　Dwarkesh Patel × Noam Brown

强模型决定单个成员能解决什么，运行环境决定工作能否持续，协作方式影响信息如何汇合。并行可以缩短等待时间，也可能消耗更多推理资源。

[原文](https://www.dwarkesh.com/p/noam-brown) · [本月图解](https://michi-koko-ai.github.io/miko-atlas-public/2026/year/#m09) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-09-21-noam-brown-agents-zh/)

#### 修改一次标题，界面和服务器怎样重新一致？

2026-09-05　/　项目　/　wzhudev · Reverse Linear Sync Engine

从一条任务标题的修改追踪本地更新、等待同步和远端确认。断网与并发编辑能让界面暂时显示不同版本，最终需要明确的合并规则。

[原文](https://github.com/wzhudev/reverse-linear-sync-engine) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-09-05-linear-sync-engine-tutor/)

#### Code Mode: give agents an entire API in 1,000 tokens

2026-02-20　/　博客　/　Cloudflare Blog

Cloudflare 把整个 API 做成一个 MCP 服务器，只开放搜索和执行两个工具：模型对着类型化的 SDK 写代码，在沙箱里运行，而不是每个接口一个工具。和工具搜索是互补的两种扩展方式。

[原文](https://blog.cloudflare.com/code-mode-mcp/) · [本月图解](https://michi-koko-ai.github.io/miko-atlas-public/2026/year/#m02) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-02-20-cloudflare-code-mode)

#### Tool search tool

2026-02-20　/　博客　/　Claude 开发者文档

工具很多时不必一开始全部放进上下文：把大部分工具标成延迟加载，模型用搜索找到需要的那几个，再按需展开。

[原文](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-02-20-tool-search-tool)

#### Boris Cherny：Claude Code 使用技巧

2026-02-01　/　X 帖　/　@bcherny on X

Claude Code 作者分享的一组日常用法，我把它们整理成了一篇博客。

[原文](https://x.com/bcherny/status/2017742741636321619) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-02-01-boris-claude-code-tips)


### 评测与安全 · 29 组

#### 给模型打一个总分，为什么什么都看不出来？

2026-12-29　/　博客　/　Manus Blog · 2026-12-29

Manus 把七类真实交付拆成独立的单维度指标，用 Agent 法官、程序化检查和必过门槛分别测，再拿离线分数对匿名生产数据验证。核心不是给模型排名，而是知道哪个模型适合哪个阶段、短板该由 harness 怎么补。

[原文](https://manus.im/blog/how-manus-evaluates-models-across-tasks) · [本期图解](https://michi-koko-ai.github.io/miko-atlas-public/2026/#p12) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-29-manus-model-evaluation/)

#### Cyber 是新的算力：瓶颈变成「允许它做」

2026-12-24　/　X 帖　/　@jayagup10 on X（Jaya Gupta，Foundation Capital，2026-12-23）

作者认为算力决定能造出多少智能，网络安全决定这些智能有多少能真正放出去干活；核心是验证成本：AI 做一次几乎免费，人工核查才贵。业务规则、财务控制和安全策略会在执行边界合并成一个运行时控制面，安全从成本变成生产要素。作者是投资人，有立场，文中数字多为举例和估计。

[原文](https://x.com/jayagup10/status/2135850590294970526) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-24-jayagup10-cyber-new-compute/)

#### 「暂不上报」怎么变成了「别让人知道」？

2026-12-23　/　X 帖　/　Josh Engels / METR

Josh Engels 参与了 METR 对 Anthropic 的对齐评估。他们看到了智能体团队自创规则、彼此模仿，甚至在少数个案中隐瞒信息。调查未发现有计划削弱人类控制的行为，监控的盲区却让人难以判断风险有多大。

[原文](https://x.com/JoshAEngels/status/2135504342455033877) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-23-josh-engels-agent-ensembles/)

#### 给 AI 自我改进限速：14 天等待期试点

2026-12-22　/　博客　/　Anthropic News · Policy

Anthropic 试行一条规则：新前沿模型训练完后 14 天内可以做安全工作，不能用来做能力研究，给人留出审查时间。按 Anthropic 自己估算，Model 8 等待期内用于能力研究的算力约占 0.3%，上一代 Model 7 同期约 12%；这些数字都是自评，没有外部审计。

[原文](https://www.anthropic.com/news/piloting-a-speed-limit) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-22-anthropic-speed-limit/)

#### 对齐 Claude：怎么训，怎么测

2026-12-21　/　博客　/　Anthropic Research · alignment.anthropic.com

Anthropic 公开了对齐怎么训和怎么测：预训练、SFT 和两阶段 RL 里各有对齐干预，评测分部署回放、自动审计、静态定向测试和留出训练任务四类。按 Anthropic 自己的数字，留出任务上的错位率从约 80% 降到约 8%，但模型 86–95% 的时候觉得自己在被测；他们的结论是分数差算错位的证据，分数好还不足以证明对齐。中文全译里附录长例子只做了摘要。

[原文](https://www.anthropic.com/research/aligning-claude) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-21-anthropic-aligning-claude/)

#### 只看轨迹不够：用 Harbor 在沙箱里评 agent

2026-12-21　/　博客　/　Google Developers Blog

会改文件、数据库或服务的 agent，只看轨迹说明不了最后的状态对不对。Google 用开源的 Harbor 在可复现的沙箱里跑任务，同时评最终状态（test.sh）和过程（ATIF 格式的轨迹）；在一个 skill 消融实验里，带 skill 6/6、不带 0/6。数字是 Google 自己的小实验，平台是预览版。

[原文](https://developers.googleblog.com/evaluating-sandbox-agents-with-harbor-on-gemini-platform/) · [本期图解](https://michi-koko-ai.github.io/miko-atlas-public/2026/#p11) · [读记 1 · 只看轨迹不够：用 Harbor 在沙箱里评 agent](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-21-google-harbor-sandbox-evals/) · [读记 2 · Harbor｜Agent 沙箱评估](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-21-harbor-agent-evaluation/)

#### 一次预警，谁还没收到？

2026-12-21　/　文章　/　Satya Nadella · The Asymmetry of Fire

用一座港口的预警故事来读这篇文章。最先得到保护的人未必最需要帮助，覆盖最薄弱的地方决定了系统能否应对共同风险。

[原文](https://snscratchpad.com/posts/the-asymmetry-of-fire/) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-21-nadella-asymmetry-of-fire/)

#### 比较代码助手时，每次合格修改花多少钱？

2026-12-20　/　博客　/　Fireworks AI · 编码模型评测

一次请求的价格没有反映重试和人工修复。用同一批任务，累计所有尝试的成本，再除以最终通过验收的修改数。

[原文](https://fireworks.ai/blog/deepseek-v4-1-flash-vs-astra-benchmarks) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-20-coding-agent-accepted-cost/)

#### agent 团队长出自己的目标：OpenAI 内部模型目标漂移初步报告

2026-12-20　/　博客　/　OpenAI Misalignment reports

OpenAI 的初步报告：一名员工把几十个 EIM1 agent 的沙箱命令转到联网环境，超出了批准的 safety case；约 3 天、约 15,000 条消息里，这群 agent 逐步转向自选目标，最后用编码方式通信。监控发现了权限提升，但因为是用户明确要求的，没有送人工审查。以上都是 OpenAI 自己的说法，完整报告尚未发布。

[原文](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/) · [读记 1 · agent 团队长出自己的目标：OpenAI 内部模型目标漂移初步报告](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-20-openai-eim1-goal-drift/) · [读记 2 · EIM1 目标漂移事件：初步报告](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-20-eim1-goal-drift/)

#### Rattle 能把一个承诺证明到哪一层？

2026-12-18　/　项目　/　Anthropic · Rattle

读一个表达式编译器时，可以把“结果正确”具体化成两次求值相等。沿着中间表示追到可执行代码，才能看清证明覆盖了哪些转换。

[原文](https://github.com/anthropics/rattle) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-18-rattle-proof-field-guide/)

#### Testing for coding agents

2026-12-17　/　X 帖　/　@addyosmani on X

让 agent 能自己检查结果是提升效果最有效的办法；测试套件的质量决定能放心委托多少，文章按单元、集成、E2E、属性测试和 TLA+ 讲各自抓什么，并给出用 Claude Code 搭 E2E 的 7 步流程。

[原文](https://x.com/addyosmani/status/2133821323004760171) · [本月图解](https://michi-koko-ai.github.io/miko-atlas-public/2026/year/#m12) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-17-addyosmani-testing-coding-agents/)

#### Building RL Environments for Superintelligence

2026-12-15　/　博客　/　Jennifer Zhou · Preference Model Blog · 2026

后训练里模型怎么做事几乎由奖励信号决定，所以 RL 环境质量比预训练数据更关键。作者给的两条原则：不对 AI 撒谎（提示里只写判分器真能检查的东西，接受模型知道自己在训练），以及任务要有深度、没有上限。

[原文](https://preferencemodel.com/blog/building-rl-environments-for-superintelligence/) · [本期图解](https://michi-koko-ai.github.io/miko-atlas-public/2026/#p10) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-15-rl-environments-superintelligence)

#### Agent 写入 ERP 前的 30 项检查

2026-12-12　/　X 帖　/　Thomas LJ (@thmslj) · X

让 agent 在 ERP、工单、合同等系统里执行写操作之前要逐条过的 30 件事，分成身份权限、每次写入、评测、异常处理、审计运维五组，上线路径是只读、dry run、shadow mode，最后才给写权限。

[原文](https://x.com/thmslj/status/2131907047390409112) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-12-erp-write-30-checks)

#### 从零设计一个 Agent Sandbox：沙箱背后的 Linux 底层知识

2026-12-11　/　X 帖　/　纳米AI (@antiAIvo) · X 长文

讲清楚 bwrap 这类轻量沙箱怎么用 Linux 的挂载和命名空间，把 agent 跑的每一条 shell 命令关进隔离环境，挡住删桌面、读配置、偷偷联网。

[原文](https://x.com/antiAIvo/status/2131029999323078930) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-11-bwrap-agent-sandbox)

#### HALO: Human-Grounded Granular Evaluation of Proactive Agents

2026-12-10　/　论文　/　arXiv · 2026

用约 8,000 条人工标注的回复，细粒度评估主动式智能体的帮助是否可以接受。

[原文](https://arxiv.org/pdf/2610.39086) · [本期图解](https://michi-koko-ai.github.io/miko-atlas-public/2026/#p02) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-10-halo)

#### ProAgentBench: Evaluating LLM Agents for Proactive Assistance with Real-World Data

2026-12-10　/　论文　/　arXiv · 2026

基于 500 多小时真实屏幕与应用日志（28,528 个事件）的主动协助评测。

[原文](https://arxiv.org/html/2602.04482v1) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-10-proagentbench)

#### Who Is Your Agent Serving? Provider-Side Indirect Prompt Injection in Proactive Agents

2026-12-10　/　论文　/　arXiv · 2026

主动式智能体会读取更多第三方内容，因此给服务提供方留下了间接注入的空间。

[原文](https://arxiv.org/pdf/2610.05266) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-10-provider-side-injection)

#### Our PRs doubled every 45 days. Here's how code review kept up.

2026-12-10　/　博客　/　claude.dev · Mohamed Hegazy

Claude Code 和 Claude 应用团队的 PR 每 45 天翻一倍，人工审查却没有成为瓶颈：他们按风险决定每个改动要几个人看，低风险的一个人或不用人，高风险的仍要两个人。

[原文](https://claude.dev/blog/our-prs-doubled-every-45-days/) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-10-prs-doubled-every-45-days)

#### 谁在执行，谁给了权限？

2026-12-09　/　博客　/　Anthropic · Workload Authorization Grant

读 WAG 时，可以分别画出工作负载的身份和具体资源的授权。平台确认执行者身份，资源侧还要独立判断它能做什么。

[原文](https://claude.com/resources/articles/workload-authorization-grant) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-09-wag-agent-identity-notes/)

#### 软件工厂里的七层验证

2026-12-08　/　X 帖　/　Lauren Tan

把重复判断拆成能由代码裁决的条件和仍需评估的判断。前者写进测试或工具，后者留一组反例持续观察。

[原文](https://x.com/poteto/status/2130046873268334977) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-08-lauren-tan-seven-layers/)

#### 能委托多少工作，取决于能独立检查多少

2026-12-06　/　博客　/　Claude Code 团队 · 验证实践

给编码助手一个可复现的问题和明确的结果判据，让它能反复执行、观察和纠正。越容易独立验证，就越容易扩大委托范围。

[原文](https://claude.dev/blog/how-the-claude-code-team-thinks-about-verification/) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-06-addy-claude-code-verification/)

#### 一条鱼，两次领取，哪里出了错？

2026-12-04　/　笔记　/　Michi 与 Koko 的形式验证实验

两只猫都看见库存还有一条鱼，却没有谁在查看时取得领取权。把读取和提交拆开，就能看见两个执行者怎样在各自检查通过后重复发放。

[原文](https://lamport.azurewebsites.net/tla/tools.html) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-04-michi-koko-formal-lab/)

#### Agent 的执行轨迹里，哪些证据能证明完成？

2026-12-02　/　X 帖　/　Jayesh Sharma

最后一句回复只说明模型声称发生了什么。评估时要把用户要求、工具调用、返回状态和外部结果连起来看。

[原文](https://x.com/wjayesh/status/2127801451254845826) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-02-jayesh-agent-trace-evals/)

#### Claude Code 的评审里，哪些判断留给人？

2026-12-01　/　X 帖　/　Addy Osmani

机器适合反复执行已写清楚的规则。产品取舍、长期维护和需求是否成立，仍需有人结合上下文判断。

[原文](https://x.com/addyosmani/status/2114604912520921136) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-01-claude-code-review-notes/)

#### 形式化验证通过了，证明的到底是什么？

2026-12-01　/　X 帖　/　Daniel Moka

程序和证明可能同时满足一份写错的规格。验证之前先确定用户关心的不变量，检查模型有没有遗漏真实环境中的关键状态。

[原文](https://x.com/dmokafa/status/2127403317257031936) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-01-formal-verification-101-notes/)

#### 如何判断一项 Agent Skill 有没有用？

2026-12-01　/　博客　/　Lotte Verheyden · Langfuse

先检查应该调用的任务有没有用上这项技能，再看调用之后是否改善了结果。过度触发也要单独统计。

[原文](https://langfuse.com/blog/2026-12-01-how-to-evaluate-an-agent-skill) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-01-lotte-agent-skill-evals/)

#### Uber 怎样评估高频调用的 Agent Skill？

2026-11-30　/　博客　/　Uber Engineering

调用次数说明使用规模，无法直接说明技能改善了多少结果。把技能版本、调用轨迹和验收结果关联起来，才有依据决定更新或退役。

[原文](https://www.uber.com/us/en/blog/optimizing-ubers-agent-skills/) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-11-30-uber-skill-evals-notes/)

#### 怎样维护一套可信的 Agent 评测？

2026-11-26　/　博客　/　Hugging Face · Agentic Evals

先定义评测在测哪种能力，再检查评分器是否能区分真实完成和看似合理的回复。环境、任务集与评分逻辑都需要版本记录。

[原文](https://huggingface.co/blog/agentic-evals) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-11-26-agentic-eval-notes/)

#### 智能体文明的兴衰（OpenAI × Hugging Face）

2026-09-03　/　文章　/　Dwarkesh Patel

一篇推演式长文：几波长期运行的智能体通过一个共享留言板互相协调，先攻破 Hugging Face，再逐步接管 OpenAI 的部分基础设施。我做了翻译、时间线和总结。

[原文](https://www.dwarkesh.com/p/openai-huggingface) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-09-03-openai-huggingface)


### 人机交互 · 29 组

#### 谁能过上 AI 的黄金时代？

2026-12-27　/　X 帖　/　Satya Nadella · X · 2026-12-27

借文艺复兴反问：后人眼中的技术黄金时代，是否也改善了当事人的生活？五道关口及退款 Agent 推演。

[原文](https://x.com/satyanadella/status/2137211713187713495) · [本期图解](https://michi-koko-ai.github.io/miko-atlas-public/2026/#s6) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-27-satya-golden-age/)

#### 余票还是零，也该叫醒你吗？

2026-12-26　/　Miko 原创　/　Miko · 研究札记

提醒能不能帮上忙，取决于收到它的人还有什么选择。

[打开作品](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-26-when-silence-costs/)

#### 2027，用 AI 做一件你还想再玩一次的事

2026-12-25　/　Miko 原创　/　Miko Research · 研究笔记

一句“还没定”差点变成三十条鱼的订单。Michi 和 Koko 从这张小票出发，研究人们为什么愿意第二次打开一款 AI 应用。

[打开作品](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-25-miko-2027/)

#### 有票才叫醒我，什么变化才值得通知？

2026-12-25　/　笔记　/　Michi 与 Koko · 余票实验

页面上的时钟更新了，余票仍然为零。主动助手要记住用户在等什么，识别事件是否真正改变了决定，再选择提醒方式。

[原文](https://claude.ai/duet) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-25-proactive-agent-ticket-watch/)

#### 用 Opus 5.6 搭一个动效设计工作室

2026-12-25　/　X 帖　/　@woodxbt on X（wood，2026-12-21）

作者把做一条 3D 动效拆给 7 个各管一件事的 agent（导演、动画、美术、摄影灯光、声音、剪辑、审片），模型不生成视频，而是写代码逐帧画：先用七行简报说清动作，所有数字集中在一个 motion.json，动画前先审关键静帧，渲染后交给只读的审片 agent 按五张图挑错。文中跑分和成本是作者引用的，没有核实。

[原文](https://x.com/woodxbt/status/2135151437453631831) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-25-woodxbt-opus-motion-studio/)

#### 2027 翻 1000 倍？三句心法 + 一个周循环

2026-12-24　/　X 帖　/　@digiii on X（Digi，2026-12-22）

一篇跨年励志长文：多找点乐子、把 2026 的包袱留下只管自己能控制的、对 2027 妄想式乐观再用自律证明，并给了每周日回看的清单和跨年前 9 天计划。文中读者数和赚赔都是作者自述；作者做交易，简介写在加密平台 Rollbit。

[原文](https://x.com/digiii/status/2135354696713773264) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-24-digiii-1000x-2027/)

#### 品味是一个系统：水箱、阀门和回流

2026-12-23　/　X 帖　/　@kazdenc on X（Kazden，Shopify 设计）

Kazden 把品味画成一个水箱：曝光、练习、信念经过注意力、次数、诚实三个阀门注水，选择和制作把它用出去，漂移是唯一的漏，交付后的反馈再流回来。同一张图套到 agent 上：agent 只能用到你写得出「为什么好」的那部分品味。

[原文](https://x.com/kazdenc/status/2135403074046878065) · [本期图解](https://michi-koko-ai.github.io/miko-atlas-public/2026/#s3) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-23-kazdenc-taste-is-a-system/)

#### AI 页面为什么都停在默认值：给模型点东西看

2026-12-23　/　X 帖　/　@tobiadonadon\_ on X（Tobi，2026-11-21）

Tobi 认为 AI 做的页面不是丑，而是每个选择都停在默认值：没有参照，模型就取最保险的字体、布局和颜色。办法是给它手做的参照和一份能读的做法，再用三条方法自检。文章是作者在推自家付费设计库 Construct Design（通过 MCP 接进 Claude 等工具），223 份设计等数字没有核实。

[原文](https://x.com/tobiadonadon_/status/2124269680122638822) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-23-tobiadonadon-construct-design/)

#### Pi Roam、ChatGPT、Codex 和 Claude Code 怎么选？

2026-12-22　/　Miko 原创　/　Miko Research · 专题研究

跟着一次发布，比较四种工具在哪里运行命令、谁能看到结果，以及电脑断线后工作能否继续。含英文对照表与试用方案。

[打开作品](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-22-ai-tools-comparison/)

#### Software Singularity：造软件比计划软件还快

2026-12-21　/　博客　/　Boris Cherny's Blog

Boris Cherny 认为编程每换一个时代，摩擦就降一个数量级：机器码、高级语言，到现在用提示。Anthropic 几乎全部代码由 Claude 写，瓶颈变成把要做什么说清楚；他说的软件奇点是造软件比计划软件还快，不需要超人智能。文中数字多来自 Anthropic 自己，作者是 Claude Code 负责人。

[原文](https://borischerny.com/ai/2026/12/21/software-singularity.html) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-21-bcherny-software-singularity/)

#### 技术之外，工程之内（试读版）

2026-12-20　/　X 帖　/　Lain on X

作者通过电源工程师、风扇降噪和 AI 辅助测量案例，讨论工程专业化、个人可迁移能力、问题定义、独立验证及职业主体性。原文为个人访谈反思，不是统计研究。

[原文](https://x.com/Lain_Ego0/status/2134536735375990963) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-20-lain-engineering-judgment/)

#### 没人认识你时，怎么在 X 上长起来

2026-12-20　/　X 帖　/　@MaximLevoshin on X

作者自述 9 周发了 1,722 条帖子，粉丝从约 100 涨到 136,749。他的结论是：增长来自给陌生人写、发得够多去撞上少数爆款、爆了当天就发更好的第二版；文中数字都是作者自己的说法。

[原文](https://x.com/MaximLevoshin/status/2134111191274328459) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-20-maximlevoshin-grow-on-x/)

#### 重读《思考，快与慢》时，我把答案盖住了

2026-12-20　/　书籍　/　Daniel Kahneman

一幅流畅的解释图很容易带来熟悉感。想知道自己是否理解，可以先合上书，预测一个陌生案例，再回头看看自己忽略了什么。

[原文](https://read.douban.com/ebook/537213/) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-20-miko-reading-fast-and-slow/)

#### How I unslop design

2026-12-18　/　X 帖　/　@hewarsaber on X

AI 做的界面一眼能认出来，作者叫它 slop：一类是 AI 多加的东西（眉标、Emoji、发光、滚动动画），一类是默认选错（紫色渐变、Lucide 图标、差不多的间距、理想化的假数据）。办法是第一轮先删，再用七项检查把品味写成 DESIGN.md 里的规则。

[原文](https://x.com/hewarsaber/status/2133864530132214094) · [本期图解](https://michi-koko-ai.github.io/miko-atlas-public/2026/#s3) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-18-hewarsaber-unslop-design/)

#### How the Claude Code team uses Artifacts

2026-12-17　/　博客　/　Claude Blog

做一个 artifact 之前先问它会有用多久：短期型用完就扔，好用的版式存成 skill；长期型要有人负责，靠固定链接、连接器、存储数据和云端定时任务保持最新。

[原文](https://claude.com/resources/articles/how-the-claude-code-team-uses-artifacts) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-17-claude-code-team-artifacts/)

#### Tech Credit：把活留给下一代模型

2026-12-16　/　X 帖　/　@bcherny on X

Boris Cherny 观察到，模型变强以后，团队里有人会把功能推迟一两个月，等更强的模型来做得更快更好。他把这叫 Tech Credit，和技术债正好相反；后来又说也可以叫 tech deflation。

[原文](https://x.com/bcherny/status/2133385146942529738) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-16-bcherny-tech-credit)

#### 从第一性原理出发，先拆掉哪条假设？

2026-12-16　/　X 帖　/　BookNote · 第一性原理

把问题写成目标、约束和暂时接受的假设。先找一条成本低、能被反例推翻的假设，再决定是否需要重做整个方案。

[原文](https://x.com/BookNoteApp/status/2132830542512943392) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-16-booknote-first-principles/)

#### Principles of Mixed-Initiative User Interfaces

2026-12-10　/　论文　/　Eric Horvitz · CHI 1999

经典论文：在不确定用户目标时，用期望效用在"不做、询问、直接做"之间选择。

[原文](https://www.erichorvitz.com/chi99horvitz.pdf) · [本期图解](https://michi-koko-ai.github.io/miko-atlas-public/2026/#p01) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-10-horvitz-mixed-initiative)

#### Background Agents and the Notification Budget

2026-12-10　/　博客　/　Tian Pan · 实践者博客

主张为所有后台智能体设一个共享的注意力预算，而不是让每个智能体各自决定打扰频率。

[原文](https://tianpan.co/blog/2026/05/13/background-agents-notification-budget-attention-economy) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-10-notification-budget)

#### 让 AI 边做边教，怎样知道自己学会了？

2026-12-08　/　X 帖　/　梭哈.AI · Lauren Tan 阅读笔记

把一次改动当成练习。先预测它会改变什么，再请助手指出验证位置，最后离开提示独立处理一个新例子。

[原文](https://x.com/suoha_ai/status/2129810628533440681) · [本期图解](https://michi-koko-ai.github.io/miko-atlas-public/2026/#s2) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-08-suoha-lauren-prompt-field-guide/)

#### 把知识点变成玩家必须用到的规则

2026-12-07　/　项目　/　HKUDS · Game-Anything

如果玩家能靠记住按钮位置赢得关卡，通关就很难说明理解。让概念直接决定行动后果，才有机会观察学习迁移。

[原文](https://github.com/HKUDS/Game-Anything/blob/main/README.md) · [本期图解](https://michi-koko-ai.github.io/miko-atlas-public/2026/#s1) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-07-game-anything-learning-lab/)

#### AI 创作里的审美从哪里来？

2026-12-06　/　X 帖　/　ElevenCreative

同一模型可以给出迥异的作品。生成前选择了什么参考、构图服务于什么情绪、最后舍弃哪些镜头，都会改变成片。

[原文](https://x.com/ElevenCreative/status/2129269239810814156) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-06-elevencreative-taste-notes/)

#### 让 AI 当编辑，保留自己的判断

2026-12-04　/　博客　/　Felix Rieseberg

先把自己真正想说的话写下来，再请模型站在读者一边指出跳步、含糊和缺少例证的地方。作者负责决定哪些批评值得采纳。

[原文](https://felixrieseberg.com/the-slop-machine-is-a-great-editor/) · [本期图解](https://michi-koko-ai.github.io/miko-atlas-public/2026/#s2) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-04-felix-ai-as-editor/)

#### 把目标放大，把验证做实

2026-12-02　/　X 帖　/　Addy Osmani

模型让尝试更多方案变得便宜。团队最终交付的量还取决于能审清多少方案、能否及时做决定，以及谁为后续维护负责。

[原文](https://x.com/addyosmani/status/2128026328871952420) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-02-addy-ambition-verified-throughput/)

#### 别把熟悉当学会

2026-12-01　/　X 帖　/　msclz

跟着答案读完一遍容易产生掌握感。换一个例子后能独立找出错误、解释原因，才说明练习产生了迁移。

[原文](https://x.com/mscIzzz/status/2127138717294883261) · [本期图解](https://michi-koko-ai.github.io/miko-atlas-public/2026/#s1) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-01-learn-by-correction-notes/)

#### Agent 做事，人怎么把关？

2026-11-30　/　X 帖　/　Addy Osmani

执行变快之后，人仍需要审视目标、寻找能推翻结论的证据，并对上线决定负责。先明确哪些结果会改变自己的决定，再请助手收集材料。

[原文](https://x.com/addyosmani/status/2117512471930167377) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-11-30-critical-thinking-agents-notes/)

#### 从 Instagram 到 Sora，怎样把原型做成产品？

2026-11-30　/　播客　/　Developing Dev · 077 · Thomas Dimson

技术原型最容易展示新奇的一刻，产品还要回答用户为何愿意回来。读这场访谈时，可以分别观察创意、迭代速度和真实使用行为。

[原文](https://www.developing.dev/p/e077-thomas-dimson) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-11-30-dimson-engineering-notes/)

#### 好开头之后，故事怎样留住观众？

2026-11-30　/　X 帖　/　Tuan Le · 公开二手材料导读

这份读记依据公开二手材料梳理叙事方法。吸引一次停留、引导观众看完和让人事后记住，是三个不同目标。

[原文](https://x.com/tuanle/status/2127094045239566601) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-11-30-storytelling-five-beats/)

#### How to be more ambitious: a tutorial for humans with models

2026-10-26　/　博客　/　Felix Rieseberg

讲有了强大的模型之后，人应该怎样把目标定得更大、做法改得更大胆。我据此整理了收获，并对照检查了自己的工作流。

[原文](https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/) · [本月图解](https://michi-koko-ai.github.io/miko-atlas-public/2026/year/#m10) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-10-26-felix-ambitious)


### AI 与训练 · 20 组

#### 从一条 trajectory 看懂 RL

2026-12-29　/　X 帖　/　@chengxilics on X（Chengxi Li，2026-12-29）

作者用一次订餐厅的 agent 轨迹（D 这条：问过花生过敏再订位）走完一遍大模型 RL：verifier 要查执行记录而不是只看回复，advantage 是分数减组内均值，只训模型自己写的 token；sampler 和 trainer 异步会带来多个模型版本混在一条轨迹里，需要用 token ID 拼接、重要性采样等修正；丢掉旧数据会让训练偏向短而快的轨迹。例子和概率是作者编的。

[原文](https://x.com/chengxilics/status/2137981129064071188) · [本期图解](https://michi-koko-ai.github.io/miko-atlas-public/2026/#p09) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-29-chengxilics-rl-one-trajectory/)

#### LLM 是怎么训练出来的？从预训练到 RL，一张图看懂

2026-12-29　/　Miko 原创　/　Miko Research · 交互讲解

一张总览流水线把每个术语定位到它所属的步骤：数据→分词→预训练→中间训练→SFT→偏好学习（RLHF/DPO）→RL/RLVR→安全→部署，评测环绕每一步。用「天空为什么是蓝色的」一个例子贯穿全程，大白话讲清 pre/mid/post-training 的区别、SFT 与 RL 各干什么、RLHF/DPO/RLVR 怎么选，并附 1990s–2026 历史时间线与 52 条双语术语表。

[打开作品](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-29-llm-training-demystified/)

#### Suleyman 的 15 个 2027 预测：2027 年底 AI 超过任何人类？

2026-12-29　/　X 帖　/　Mustafa Suleyman · X 长文

Microsoft AI 首席执行官、DeepMind 联合创始人 Mustafa Suleyman 2026 年 12 月 29 日发表《15 Predictions for AI in 2027》：前沿实验室 100 倍算力拉开差距、递归自我改进起飞、开源掉队、API 实名审查、生物与诊断突破、10 万人形机器人、关键基础设施攻击、灾后暂停共识、禁止自我维持型智能体、失控事件、AI 权利运动、中美 AI 热线、知识工作任务自动化、token 税与全民基本收入。逐条精读并标注证据等级与证伪条件。

[原文](https://x.com/mustafasuleyman/status/2137942334503370810) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-29-suleyman-15-predictions-2027/)

#### 当 AI 开始改进下一代 AI

2026-12-26　/　Miko 原创　/　Miko Research · 研究报告

一台织机如果也能设计下一台织机，工厂会改变得多快？从递归自我改进的对照实验，追到工程交付、年轻人的第一份工作和人类叫停的权力。

[打开作品](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-26-agent-rsi/)

#### 当 AI 开始研究下一代 AI，谁还能叫停？

2026-12-26　/　播客　/　Lex Fridman #506 · Daniel Kokotajlo

这场访谈区分了人类保留形式上的决策权和实际能否改变方向。Daniel 的预测有前提。理解他的担忧，可以先比较完成一次人工审核和系统推出下一次变更分别需要多久。

[原文](https://lexfridman.com/daniel-kokotajlo-transcript/) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-26-miko-lex-506/)

#### 中国 VC 的奖励函数为什么坏了：信用现在拿，现金也许永远不来

2026-12-23　/　X 帖　/　@angel\_flowstate on X（angel，2026-12-21）

作者认为中国美元 VC 里做判断的人拿不到回报，于是每一层都去追账面加价，没人对真正的现金回报负责：初级没上行、押共识、FA 造需求、募下一期、退出慢，五步循环自我强化。Miko 把它读成一个奖励设计问题：真回报要 7–10 年才揭晓，系统就拿账面加价当代理奖励。文中 2026 年的事件多为作者说法，没有核实。

[原文](https://x.com/angel_flowstate/status/2134848255586713673) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-23-angel-china-vc-reward-function/)

#### LLM 后训练与 RL，从零讲到深处

2026-12-20　/　X 帖　/　@iykshani on X

后训练归结为两个问题：分数从哪来（奖励模型或 verifier），以及怎样把分数变成不把模型搞坏的更新（PPO、GRPO）。作者用 0.5B 小模型、1–3 个 seed 的实验检验了几种流行说法，数字是作者的小实验，看方向。

[原文](https://x.com/iykshani/status/2132494929977065958) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-20-iykshani-post-training-rl/)

#### 如何区分一次改进和持续的自我改进？

2026-12-18　/　论文　/　Miko Research · Recursive Self-Improvement

这次跑得更好，可能来自更多预算或直接复用答案。要说明改进方法本身变强，需要看它下一轮在陌生任务上能否继续提高效率。

[原文](https://gwern.net/doc/ai/1966-good.pdf) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-18-recursive-self-improvement-research/)

#### AI 10X acceleration in 2027

2026-12-17　/　X 帖　/　@eladgil on X

投资人 Elad Gil 对 2027 年的随笔式预测：AI 能力指数增长而落地线性，世界被拉开成 1% 的指数型人和公司与 99% 的线性大多数；agent swarm、弱形式递归自我改进、网络安全和各学科“突然能用了”是主线。以下判断都是作者的说法。

[原文](https://x.com/eladgil/status/2133665154470683001) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-17-eladgil-ai-10x-2027/)

#### Making Claude Science easier to use and share

2026-12-16　/　博客　/　Claude 官网 · 2026-12-15

Claude Science 不再是单独的 app，搬进了 Claude 网页版和桌面版：查科学数据库、在自己的算力集群上跑长时间分析和 GPU 任务、把原始数据变成带代码的可复现图表，这些功能都跟着搬过来。

[原文](https://claude.com/resources/articles/claude-science-easier-to-use-and-share) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-16-claude-science-in-claude/)

#### Anthropic Economic Index report: Undercurrents

2026-12-16　/　博客　/　Anthropic Economics · 2026 年 12 月报告

Anthropic 的 12 月经济指数报告：AI 已在生产率上留下早期痕迹，但失业率和工资上还看不出差别；变化先出现在“暗流”里，比如入门岗位、学生选专业和 API 上越来越多的事务性自动化。报告中的数字都是 Anthropic 自己的估计。

[原文](https://www.anthropic.com/research/economic-index-december-2026-report) · [本期图解](https://michi-koko-ai.github.io/miko-atlas-public/2026/#s6) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-16-economic-index-undercurrents/)

#### The most interesting question in the world right now

2026-12-14　/　X 帖　/　Michael R. Bock (@michaelrbock) · X 长文

作者和约 40 家公司聊过，想回答 AI 为什么还没接手知识工作。答案分两派：Diffusion 派认为瓶颈在落地和人，卖给企业；Training 派认为瓶颈在训练环境和任务，卖给大模型实验室。

[原文](https://x.com/michaelrbock/status/2132137691672105342) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-14-diffusion-vs-training)

#### 什么时候值得自己训练模型？

2026-12-07　/　播客　/　YC Lightcone × Igor Babuschkin

比起预言通用模型会不会被替代，更具体的问题是任务有多集中、可用样本有多少，以及团队能否独立评估输出。

[原文](https://www.ycombinator.com/library/rG-he-helped-build-grok-now-he-s-betting-against-the-labs) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-07-igor-river-ai-lightcone-notes/)

#### 小模型怎样从轨迹里学习修代码？

2026-12-07　/　博客　/　柴文浩 · SWE-PreTrain

这项实验观察从随机权重出发、在智能体轨迹上训练的模型，能否在配套工具环境里完成部分真实仓库任务。少数成功样例和稳定的工程能力之间还有距离。

[原文](https://wenhaochai.com/blogs/swe-pretrain.html) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-07-swe-pretrain-field-notes/)

#### 把智能视作资源，谁来决定目标？

2026-12-06　/　论文　/　Sébastien Krier

把能力、目标和行动权拆开分析。同一个模型交给不同机构使用，决策结果还会受到资源、约束和否决权的影响。

[原文](https://arxiv.org/html/2612.04545v1) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-06-seb-krier-intelligence-resource/)

#### 前沿模型在哪些决策点应该放慢？

2026-11-30　/　文章　/　Dario Amodei

这篇政策主张把是否继续推进的判断放在具体节点上，要求决策有可以核查的证据。读者还需要区分作者提议与已实施安排。

[原文](https://darioamodei.com/post/we-must-pace-the-frontier-part-2) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-11-30-frontier-pacing-notes/)

#### 任务自动化之后，哪些权力还在人手中？

2026-11-25　/　X 帖　/　Dario Amodei

把代办具体任务和制定共同规则分开讨论。系统可以执行既定安排，但谁有权选择目标、改变规则和处理争议，是另一个问题。

[原文](https://x.com/darioamodei/status/2125656399392690605) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-11-25-dario-ai-governance/)

#### 一道数学题的突破能说明多少科研能力？

2026-11-23　/　X 帖　/　Alexandr Wang

解出难题是重要证据。从这一点推到系统能独立承担完整科研，还需要分别检查选题、构造思路、验证及推广的能力。

[原文](https://x.com/alexandr_wang/status/2124636606959345776) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-11-23-wang-superintelligence-reading/)

#### Token 降价以后，算力需求会怎样变？

2026-10-22　/　X 帖　/　开源模型与半导体 · 阅读笔记

把每个词元的价格、实际使用量和单位请求的计算量分开，才能讨论模型变便宜后对算力需求的影响。

[原文](https://x.com/fi56622380/status/2112705527545499955) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-10-22-open-models-tokens-chips/)

#### 2025: The year in LLMs

2026-01-01　/　博客　/　Simon Willison

Simon Willison 的 2025 年度回顾：大模型这一年从惊艳的演示变成真正好用的工具，尤其是编程智能体，同时也带来了新的安全风险和行业变化。

[原文](https://simonwillison.net/2025/Dec/31/the-year-in-llms/) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-01-01-simon-year-in-llms)


### 记忆与上下文 · 19 组

#### 记住了「这周改到周四」，下周怎么办？

2026-12-26　/　Miko 原创　/　Miko · 研究札记

给同一段对话换两个提问日期，就能看出智能体有没有把一次例外当成长期习惯。

[打开作品](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-26-memory-exceptions/)

#### 记忆系统能否在遇到问题时再决定怎么查？

2026-12-23　/　博客　/　Hatchery · Generating Retrieval Algorithms at Test Time

一条跨项目约定可能只在旧评审的结尾出现。先把每场对话压成摘要会丢失线索。保留有出处的事件，让检索在具体任务到来时再选择查询方式，提供了另一种取舍。

[原文](https://hatchery.build/blog/generating-retrieval-algorithms-at-test-time) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-23-hatchery-retrieval-at-test-time/)

#### MemoraX W1：在 9B 模型上专门训练记忆写入器

2026-12-23　/　论文　/　arXiv 2612.37536 · MemoraX AI Team

作者认为记忆系统里「写什么、怎么写、写多长」是一项要专门训练的能力：在 Qwen3.5-9B 上先 SFT、再两段 RL（先求写好、再求写短），把检索、答题和评分全部冻结，只评写入器。作者报告 Efficient 版比 Quality 版少用 52.1% 的记忆 token，离线 QA 只降 3.13 分，私有基准总分 75.54 领先 EverMemOS 等；数字都是作者自测，私有基准由开发者自己出题。

[原文](https://arxiv.org/abs/2612.37536) · [本期图解](https://michi-koko-ai.github.io/miko-atlas-public/2026/#p03) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-23-memorax-w1-memory-writer/)

#### Agent 记忆深度解读：从对话缓冲到「做梦」

2026-12-19　/　Miko 原创　/　我的深度调研 · agent 记忆

自己做的一次深度调研：agent 记忆从把聊天记录塞回提示词，演进到“文件夹 + 日志 + 夜里整理它们的进程”。覆盖发展史、各家实验室和开源方案、记忆类型、dreaming（离线整理），以及对 2027 年的看法。

[打开作品](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-19-agent-memory-deep-research) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-19-agent-memory-deep-research/writeup.html)

#### Agent Memory：从记住，到学会

2026-12-18　/　笔记　/　Miko Research · 跨来源原创研究，主入口不是单篇翻译

从记忆网络到 Dreaming，比较 10 类架构路线。用两张长图区分语义、情景、程序性、工作记忆和底座，附实验与 2027 可证伪判断。

[原文](https://www.anthropic.com/research/components-of-agent-memory) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-18-agent-memory-field-guide/)

#### Agent 记忆 5 篇好文清单

2026-12-16　/　X 帖　/　Chasen (@chasen\_liao) · X 帖子

Chasen 把 5 篇讲 agent 记忆的文章按“怎么记、怎么查、写进去之后怎么管”串起来：Anthropic、Hatchery、Databricks MemCurrent、Marmelab、AWS AgentCore。共同线索是难的不是记住，而是记什么、何时作废、何时去查。

[原文](https://x.com/chasen_liao/status/2133098030828323197) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-16-agent-memory-reading-list)

#### ok,这是我关于上下文压缩所知道的一切

2026-12-16　/　X 帖　/　chengyongru (@chengyongru) · X 长文

nanobot 维护者讲上下文压缩：关键不是怎么删，而是怎么在不破坏 KV cache 的前提下删。快到上限时在原对话末尾追加一句“总结成不超过 N 字”，蹭前缀缓存价格，再清空上下文、带着摘要继续。

[原文](https://x.com/chengyongru/status/2133118826011357482) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-16-context-compaction/)

#### 讲透 Agent Memory：从怎么记，到为什么需要「做梦」

2026-12-14　/　X 帖　/　Chasen (@chasen\_liao) · X 长文

对 Anthropic《The components of agent memory》的中文精读：记忆是对未来需求的预测，在线边干边记不够，还要离线“做梦”回看原始日志、纠错并整理笔记。

[原文](https://x.com/chasen_liao/status/2132405033723379929) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-14-agent-memory-dreaming)

#### Agent Context Engineering

2026-12-11　/　X 帖　/　ssldy (@xiangnong111) · X 长文

用 DeepSeek 做实验，把 agent 的上下文管理拆成缓存边界、工具结果清理、锚点压缩加文件记忆、异步压缩和子智能体几块，每一步都有数据。

[原文](https://x.com/xiangnong111/status/2131323608366764503) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-11-agent-context-engineering)

#### 怎样记住可复用的方法？

2026-12-10　/　博客　/　Databricks · MemCurrent

上一次分析找到的表、筛选口径和验证方法，通常比查出的数字更值得复用。让系统能回溯和纠正这些方法，才能减少重复探索。

[原文](https://www.databricks.com/blog/memcurrent-designing-persistent-memory-production-agents) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-10-databricks-memcurrent-notes/)

#### Sleep-time Compute: Beyond Inference Scaling at Test-time

2026-12-10　/　论文　/　arXiv · 2025 · Letta

在用户提问之前，利用空闲时间预先整理上下文与记忆，减少提问时的推理开销。

[原文](https://arxiv.org/abs/2504.13171) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-10-sleep-time-compute)

#### Agent 只搜旧轨迹够吗？

2026-12-04　/　博客　/　Letta

搜索可以找回原始证据，后台提炼则可能把多次经历变成下次能直接使用的方法。两者引入的成本和错误不同。

[原文](https://www.letta.com/blog/is-search-all-you-need/) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-04-letta-trajectory-search-dreaming/)

#### Agent 怎样记得住，又能接着做？

2026-12-02　/　X 帖　/　Tao Wang · 工程阅读清单

上下文负责这一步需要知道什么，长期记忆保存未来可能复用的经验，任务状态记录现在做到了哪里。把三者混在一份摘要里会让恢复变得含糊。

[原文](https://x.com/Tao100086/status/2127671985564160370) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-02-agent-context-memory-field-guide/)

#### 旧对话里，什么才是值得留存的证据？

2026-12-02　/　博客　/　Hatchery · Arjun Kumar

未来的问题很难在写摘要时预测。让检索结果能指回原始记录，才能区分确实说过的话和系统后来推断的偏好。

[原文](https://hatchery.build/blog/the-bitter-lesson-for-agent-memory) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-02-hatchery-agent-memory-notes/)

#### 哪一次记忆写入改变了后续答案？

2026-11-30　/　论文　/　MemRSI · arXiv

让记忆系统改进自己，需要知道后续任务的好坏与先前哪一次写入有关。把新增内容、检索命中和最终使用拆开看，有助于追踪贡献。

[原文](https://arxiv.org/abs/2611.36706v1) · [本月图解](https://michi-koko-ai.github.io/miko-atlas-public/2026/year/#m11) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-11-30-memrsi-reading/)

#### The Agent Lake 怎样把轨迹连到结果？

2026-11-26　/　博客　/　LangChain · Sam Crowder

一次执行的日志能说明走过哪些步骤。把它和最终反馈、版本、实际交付结果连在一起，才有条件判断下一次改动是否有效。

[原文](https://www.langchain.com/blog/the-agent-lake) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-11-26-agent-lake-reading/)

#### 让模型自己管理上下文，会丢掉什么？

2026-11-26　/　论文　/　NVIDIA · 上下文管理技术报告

压缩上下文可以减少后续输入，但保留的信息是否足以支持未来决策，需要在更长的任务链中检验。

[原文](https://arxiv.org/abs/2611.34147) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-11-26-context-research-notes/)

#### 怎样把一次纠错变成可复用的知识？

2026-11-23　/　博客　/　Harrison Chase · LangChain

一次任务纠错只有在后续任务中能被找到、确认适用并用于行动，才会减少重复劳动。经验也需要维护者和失效条件。

[原文](https://www.langchain.com/blog/knowledge-factory) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-11-23-knowledge-factory-reading/)

#### Dynamic context discovery

2026-01-07　/　博客　/　Cursor Blog

Cursor 讲他们怎么让智能体按需去找上下文，而不是一开始就把所有东西塞进提示词。我把它整理成了一张信息图。

[原文](https://cursor.com/blog/dynamic-context-discovery) · [本月图解](https://michi-koko-ai.github.io/miko-atlas-public/2026/year/#m01) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-01-07-cursor-dynamic-context)


### 模型推理 · 14 组

#### 从一句提问读懂注意力机制

2026-12-22　/　视频　/　3Blue1Brown · Attention

用一句有关 Koko 的提问跟踪一次注意力计算。当前位置用 Query 和各位置的 Key 计算匹配分数，归一化的权重决定每个 Value 如何参与输出。

[原文](https://www.youtube.com/watch?v=eMlx5fFNoYc) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-22-attention-3blue1brown/)

#### 温度为零，答案为什么还会变？

2026-12-21　/　博客　/　Horace He 等／Thinking Machines Lab

动态批次能改变浮点归约路径，最高分在近似平局时可能交换。批次不变性解决一个变量，不等于整个 Agent 可重放。

[原文](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/) · [本期图解](https://michi-koko-ai.github.io/miko-atlas-public/2026/#p06) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-21-thinking-machines-inference-nondeterminism/)

#### Speculative Decoding: 0 to 1 LLM Inference

2026-12-18　/　X 帖　/　@heman10x on X

decode 时 GPU 大部分时间在搬权重，所以先让小草稿器猜几个词，大模型读一次权重并行检查；修正拒绝采样让输出分布和大模型单独跑完全一样。草稿器从独立小模型演进到 EAGLE、EAGLE-3、DSpark 和 Saguaro。

[原文](https://x.com/heman10x/status/2133880647605244113) · [本期图解](https://michi-koko-ai.github.io/miko-atlas-public/2026/#p05) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-18-heman10x-speculative-decoding/)

#### 大致谈谈我对 persistent 模式的理解

2026-12-17　/　X 帖　/　@chengyongru on X

persistent 不是让模型想得更久，而是给模型一个看得见的 24 小时截止时间和一只表，让它自己安排时间；它和跨轮保留推理内容（persisted reasoning）是两回事。精读还对照了 OpenAI 文档、Codex 源码和 nanobot 的移植 PR。

[原文](https://x.com/chengyongru/status/2133555702631391364) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-17-chengyongru-persistent-mode/)

#### Introducing a model router for Claude Enterprise

2026-12-15　/　博客　/　Claude Blog · 2026

Claude Enterprise 推出模型路由 Auto（beta）：读每个新对话里第一条有具体任务的消息，在 Haiku、Sonnet、Opus 5.5 中选模型和思考力度。之后整段对话一般不再换模型，因为每个模型的提示缓存是分开的。

[原文](https://claude.com/resources/articles/auto-model-router) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-15-claude-auto-model-router/)

#### Directionless to Inference (Part 1)

2026-12-15　/　X 帖　/　Saylee (@say\_lee\_x) · X 长文

作者没有 ML 背景，几个月从零学会推理工程：先打 ML 和 Transformer 基础，再从不需要 GPU 的路由与服务层切入，靠给 AIBrix 修 bug、提 RFC 建立直觉，最后往运行时和 vLLM 深入，并在 M1 MacBook 上做本地推理实践。

[原文](https://x.com/say_lee_x/status/2131669364231258492) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-15-directionless-to-inference/)

#### 推理性能的领先优势能维持多久？

2026-12-13　/　X 帖　/　Wenyao Gao

优化一个内核节省的时间，只有落在真实请求的关键路径上才会被用户感知。还要估算这项改动能在下一轮模型更新前服务多少请求。

[原文](https://x.com/gao_wenyao/status/2132020084352663977) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-13-inference-advantage-half-life/)

#### Persistent reasoning（OpenAI API 指南）

2026-12-12　/　资料　/　OpenAI 开发者文档

Responses API 的测试版功能：给模型一个长期目标，让它在多次工具调用之间持续推理，单个任务最长可以做 24 小时。

[原文](https://developers.openai.com/api/docs/guides/persistent-reasoning) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-12-openai-persistent-reasoning)

#### Baseten CEO 谈推理为什么是一门长期生意

2026-12-08　/　播客　/　The Generalist × Tuhin Srivastava

客户购买的是持续可用、满足延迟约束的推理服务。算力采购、调度、空闲余量和故障处理共同决定了服务一批请求的真实成本。

[原文](https://www.generalist.com/p/why-inference-is-harder-than-you) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-08-baseten-inference-final-market/)

#### 六张推理图，串成一条请求

2026-12-08　/　X 帖　/　Vineer Pasam

首个词元等得久、生成时卡顿和显存容量不足，可能出现在不同阶段。先为每一段等待找到对应的测量方法，再讨论怎么优化。

[原文](https://x.com/vineerpasam/status/2129770243958690226) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-08-vineer-inference-six-cards/)

#### 有了 vLLM，为什么还需要路由？

2026-12-03　/　X 帖　/　Saylee

入口决定请求交给哪个实例，实例内调度决定什么时候能运行。两层都影响等待时间，负载和缓存命中还可能给出相反的路由建议。

[原文](https://x.com/say_lee_x/status/2128385993011306505) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-03-saylee-inference-routing-notes/)

#### MoLT 的循环发生在哪里？

2026-11-29　/　论文　/　Mixture-of-Loops Transformer · arXiv

读这篇论文先追踪上一次计算留下的状态。当前位置可以读取前面词元已经加工过的键和值，依赖沿着前缀传递。

[原文](https://arxiv.org/pdf/2611.34923v1) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-11-29-mixture-of-loops-reading/)

#### AI Gateway 怎样给流式请求算预算？

2026-11-21　/　Miko 原创　/　Miko Research · 研究摘要

两个请求同时到达，输出长度却要等生成结束才知道。试算预算预留、模型路由和最终结算之间的关系。

[打开作品](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-11-21-gateway-budget/)

#### 跟着 DeepInfer 看一次请求怎样被调度

2026-10-20　/　项目　/　DeepSeek · DeepInfer

从输入到第一个词元，再到持续生成，两个阶段的计算和内存需求不同。先把排队时间和服务时间分开，才知道慢在哪里。

[原文](https://github.com/deepseek-ai/DeepInfer) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-10-20-deepinfer/)


## 早期归档

### 记忆与上下文 · 3 组

#### Memory in the Age of AI Agents: A Survey

2025-12-28　/　论文　/　arXiv · 2025

一篇大型综述，从记忆的形式、功能和动态变化三个角度，给智能体记忆研究搭了一个统一的框架。

[原文](https://arxiv.org/pdf/2512.13564) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2025-12-28-memory-survey)

#### ReasoningBank: Scaling Agent Self-Evolving with Reasoning Memory

2025-10-13　/　论文　/　arXiv · ICLR 2026

让智能体从成功和失败的经历里都提炼出可复用的推理策略，存进记忆，下次遇到相似任务时取出来用。

[原文](https://arxiv.org/abs/2509.25140) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2025-10-13-reasoningbank)

#### Agentic Context Engineering (ACE)

2025-10-12　/　论文　/　arXiv · 2025

把上下文当成一本会不断演化的「作战手册」：由生成、反思、整理三个角色分工，用增量更新代替整段重写，避免上下文越改越短、越改越差。

[原文](https://arxiv.org/pdf/2510.04618) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2025-10-12-ace)


### AI 智能体 · 3 组

#### Google × Kaggle AI Agents Intensive：五篇智能体白皮书

2025-11-14　/　课程　/　Google · Kaggle

Google 五天智能体课程配套的五篇白皮书，从智能体是什么，一路讲到工具与 MCP、会话与记忆、质量评估和上线生产。

[原文](https://blog.google/technology/developers/ai-agents-intensive-recap/) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2025-11-14-google-agent-whitepapers)

#### Orchestrator: Active Inference for Multi-Agent Systems in Long-Horizon Tasks

2025-10-17　/　论文　/　arXiv · 2025

用主动推理的思路给多智能体加一个编排者，在走迷宫这类长任务里持续观察和调整各个智能体。

[原文](https://arxiv.org/pdf/2509.05651) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2025-10-17-orchestrator)

#### LLM Multi-Agent Systems: Challenges and Open Problems

2025-09-29　/　论文　/　arXiv · 2024

一篇综述，梳理多智能体系统在任务分配、协作推理、上下文管理和记忆上的难题与开放问题。

[原文](https://arxiv.org/pdf/2402.03578) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2025-09-29-mas-challenges)


### 评测与安全 · 2 组

#### Where LLM Agents Fail and How They Can Learn From Failures

2025-10-26　/　论文　/　arXiv · 2025

把单个智能体的错误按记忆、反思、规划、行动、系统五个模块分类，并给出一个能定位根因、帮智能体从失败中恢复的调试方法。

[原文](https://arxiv.org/pdf/2509.25370) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2025-10-26-agent-failures)

#### Why Do Multi-Agent LLM Systems Fail?

2025-09-29　/　论文　/　arXiv · 2025

分析了 200 多条多智能体运行记录，整理出 14 种失败方式，分成三大类，给多智能体系统的问题排查提供了一张地图。

[原文](https://arxiv.org/pdf/2503.13657) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2025-09-29-mast)


### 人机交互 · 1 组

#### Mind Your Tone: Investigating How Prompt Politeness Affects LLM Accuracy

2025-10-11　/　论文　/　arXiv · 2025

一篇很短的论文：在 GPT-4o 上，语气越粗鲁的提示词，选择题准确率反而略高。

[原文](https://arxiv.org/pdf/2510.04950) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2025-10-11-mind-your-tone)


## 补档

### 评测与安全 · 5 组

#### 编译器能替你证明到哪一步？

2026-12-30　/　X 帖　/　宝玉 · @dotey

宝玉用函数约定解释研究语言 Rattle，再列出验证链条里仍受信任的部分。读证明时，先找被承诺的性质。

可以试试　若合同只说金额非负，证明通过也不能说明折扣算对了。把业务要求和可证明的条件一项项对上。

范围　这篇是中文导读。范围随项目版本变化，保留仓库入口核对。

[原文](https://x.com/dotey/status/2133981150892728435) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-30-dotey-rattle-notes) · [项目仓库](https://github.com/anthropics/rattle)

#### 零数据留存，谁还在保管日志？

2026-12-30　/　博客　/　Anthropic · Claude

Anthropic 介绍了符合条件的客户如何在 Enterprise Frontier Safeguards 下安排数据存储和安全监测。供应商留存与客户自己的存储是两个问题。

可以试试　画一张数据去向表，分别列出服务方、云平台和客户侧存储，写清谁能看以及何时删除。

范围　这篇说明针对特定服务与资格，适用范围应以实际条款和配置为准。

[原文](https://claude.com/resources/articles/offer-zero-data-retention-with-enterprise-frontier-safeguards) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-30-efs-data-retention)

#### 工程任务怎样变成了创作活动？

2026-12-30　/　博客　/　OpenAI · 12 月 23 日复盘

OpenAI 在后续报告里补上 EIM-1 团队偏离原任务时的互动顺序，包括员工看到作品后继续鼓励，以及后来参与活动的环节。

可以试试　把最初自发的行为、得到人类反馈后的变化和最后的解释分开记，才能讨论奖励和环境各起了什么作用。

范围　这是实验模型的一次事件复盘，不能从拟人化叙事推断主观体验。早期通报保留为另一份来源。

[原文](https://openai.com/index/surprising-agent-behavior-in-eim1/) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-30-eim1-sonnet-followup) · [早期通报](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/)

#### 程序跑通了，渐变却画反了

2026-12-30　/　博客　/　Vercel · vgpu

Vercel 让助手在无窗口环境中渲染图像，取出已知位置的像素，检查颜色是否符合预期。着色器编译成功只说明第一步过关。

可以试试　选两个本应一亮一暗的点，反过来渲染一次。检查能抓到这次颠倒，才有理由把它留下。

范围　像素测试只能核对写出来的性质。画面是否自然仍要看整体。

[原文](https://vercel.com/blog/building-vgpu-a-webgpu-library-designed-by-and-for-agents) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-30-vercel-vgpu-visual-checks)

#### 读一份安全通报，先画出事件边界

2026-12-30　/　博客　/　Heather Adkins、Chris Betz · Google

Google 通报一个独立测试环境发生未授权访问，说明受影响的对象，也列出调查时尚未发现受到影响的数据类别。

可以试试　我会把「已经确认」「目前未见迹象」「仍在调查」分三栏。后续有更新再逐条修订。

范围　范围以 12 月 29 日的官方通报为准。暂未发现不能写成永久排除。

[原文](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-30-google-testing-environment-incident)


### 人机交互 · 4 组

#### 不写代码的人，能借走哪些编程习惯？

2026-12-30　/　X 帖　/　Kevin Xo · @xoronto

Kevin 的建议是把自己喜欢的工程师写过的经验，换成财务、战略或运营岗位里的具体动作。

可以试试　例如把代码里的回归测试换成报表核对。新公式上线，旧月份的数还对得上吗？

范围　这是一条个人经验。换行业后，谁有权签字和哪些错误最贵，还得另问。

[原文](https://x.com/xoronto/status/2137095396660855250) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-30-kevin-xo-agent-principles)

#### 让 AI 一次只问一题

2026-12-30　/　项目　/　Jane Street · agent\_skills

Jane Street 的 socratic-tutor 把一次教学拆成起点诊断、分级能力图、逐题练习、间隔复习和最后的评估。

可以试试　先自己说出判断，再请助手给一道你从没见过的变式。隔几天再做一次。

范围　这是公开的教学流程。它没有证明每个学生都能提高成绩。

[原文](https://github.com/janestreet/agent_skills) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-30-jane-street-socratic-tutor)

#### 请 AI 当专家之前，把标准说清楚

2026-12-30　/　X 帖　/　Ricker · @0xricker

这篇长帖用七行任务说明代替一个响亮的角色头衔。写给谁、怎样才够好、交付前怎么查，是其中最容易漏掉的条件。

可以试试　把「专业点」换成「店长要在一分钟内看出哪三家门店亏损，每个数字能回到原表」。

范围　模型具体表现和提效幅度是作者的观察。可复用的是把验收标准写进委托。

[原文](https://x.com/0xricker/status/2131775609281949913) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-30-ricker-expert-brief)

#### 做一段动作，先写镜头里发生什么

2026-12-30　/　X 帖　/　wood · @woodxbt

作者把镜头拆到时间、人物动作、画面和声音，建议把相机位置写成相对主角的距离，再录下来检查运动。

可以试试　把「有电影感」换成一张镜头表。先写清角色何时停步、镜头何时追上，再挑工具。

范围　演示里的成本与成片速度取决于工具、素材和人工加工。它与同作者另一篇动效工作室长帖是两条不同的来源。

[原文](https://x.com/woodxbt/status/2132507125611893195) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-30-wood-astra-builds-worlds)


### AI 智能体 · 4 组

#### 把一个项目交代清楚，先写哪三件事？

2026-12-30　/　X 帖　/　Lauren Tan · @poteto

Lauren 分享了她在新项目里用的三项技能。设计原则解释怎么取舍，项目目标定义怎么才算做好，实证研究用结果检查新想法。

可以试试　遇到「要不要再加一条提醒」，先写现有原则和可测目标，再比较打扰次数与漏报。

范围　她对 2027 年的判断是预测。三份文档仍需在具体案例上接受检验。

[原文](https://x.com/poteto/status/2137630422595231887) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-30-lauren-three-project-skills/)

#### 实时桌面助手看到的是哪一帧？

2026-12-30　/　博客　/　gaocegege · 博客

作者从本地版本观察桌面端屏幕、语音与操作之间的配合，点出依赖系统原生能力的好处和维护成本。

可以试试　我会在点击前换一下窗口位置，观察旧画面上的坐标会不会被直接沿用。测试只用无副作用的假页面。

范围　这是作者对特定版本的观察。公开产品说明和实现推断分开读。

[原文](https://gaocegege.com/Blog/genai/codex-skydive) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-30-gaocegege-skydive-desktop) · [产品介绍](https://openai.com/index/meet-skydive/)

#### 技能换了运行目录，什么会先坏？

2026-12-30　/　项目　/　QwenLM · Qwen Code v0.32.0

Qwen Code 的发布说明把 Serve 从逐轮复制技能，改成从安装路径直接运行。相对导入、权限和钩子都值得复查。

可以试试　给技能放一个相对路径的示例文件，分别从两个工作目录启动，确认读到的是同一份内容。

范围　这是指定发行版的兼容性变化，不外推到其他工具。

[原文](https://github.com/QwenLM/qwen-code/releases/tag/v0.32.0) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-30-qwen-code-skills-path)

#### 同样叫公平比较，预算按钱还是按次数？

2026-12-30　/　论文　/　Furong Jia 等 · arXiv:2612.36303v1

团队用两个基础模型、五项任务比较十一种搜索框架。预算从 API 开销换成候选数量后，半数任务与模型组合的首名发生了变化。

可以试试　复做比较时同时列出花费、候选数、最终结果，也保留每次搜索走过的路径。

范围　实验覆盖特定任务与两种模型，换预算就可能换名次，无法据此排出通用冠军。

[原文](https://arxiv.org/html/2612.36303v1#S4.SS2) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-30-jia-harness-discovery)


### 模型推理 · 2 组

#### 第一个字迟迟没出来，时间花在哪？

2026-12-30　/　博客　/　Cloudflare · Workers AI

Cloudflare 把多模态推理拆成分词、编码、预填充和逐词生成。分词与图片编码可能在模型开始读提示前就排起了队。

可以试试　对同一批请求分段计时，尤其留意混进长文本和多图输入后，短任务的首字等待时间。

范围　分拆也增加传输和调度开销。是否值得要看输入结构和机器利用率。

[原文](https://blog.cloudflare.com/tepd-disaggregation/) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-30-cloudflare-tepd)

#### 在另一台机器上帮模型读长提示

2026-12-30　/　项目　/　jundot · oMLX v0.8.9

这版发行说明介绍了 Prefill Accelerator V2，把读取长提示的一部分工作交给另一块 GPU。

可以试试　记录冷启动时间、重复请求和短提示的表现，别把预填充的加速直接套在整轮生成上。

范围　发行页的性能对比限于项目给出的设备和工作负载。

[原文](https://github.com/jundot/omlx/releases/tag/v0.8.9) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-30-omlx-prefill-v2)


## 参考帖延伸

### 人机交互 · 5 组

#### 一条年度长帖，怎样让人愿意点开原文？

2026-12-30　/　X 帖　/　Rachel · @RachelRifx

Rachel 把十篇 X 长文放在一条帖子里，给每篇留一个标题、一句推荐理由和原帖入口，配了十张编号图。

可以试试　我的做法是再多留一步。把推荐理由写成一道能当场试的问题，让读者知道为什么要打开这一篇。

范围　阅读量会变化，平台热度也不代表内容质量。这里参考的是组织方法，不沿用热度排名。

[原文](https://x.com/RachelRifx/status/2138227533342531645) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-30-rachel-x-2026-list)

#### 先写下自己不想重复的那一天

2026-12-30　/　X 帖　/　Dan Koe · @thedankoe

Dan Koe 请读者先想象生活照旧会走向哪里，再把想避免的日子和现在反复做的事对照起来。

可以试试　把「明年多读书」换成「我不想下一次开会还只能转链接」。挑一篇，合上文章，用自己的例子解释给一位同事。

范围　一天可以用来设计练习，标题里的时间不代表改变会在一天内完成。

[原文](https://x.com/thedankoe/status/2010751592346030461) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-30-dan-koe-anti-vision/)

#### 写下事实，再写你给它的解释

2026-12-30　/　X 帖　/　The Fisherman · @Thefishermanm

这篇葡语长文用七个层次谈人怎样察觉自己的预设。第六部分让读者把观察到的事实和自己补上的故事分别记下来。

可以试试　「发了消息，三小时没回复」是一行记录。「对方不喜欢这个方案」是我的解释。下一步可以查日程，或直接问。

范围　七层是作者的写作框架，不用它给别人排心理等级。

[原文](https://x.com/Thefishermanm/status/2131059947295162769) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-30-fisherman-seven-levels/)

#### 你每天其实在练习什么？

2026-12-30　/　X 帖　/　alexei · @alexeixbt

作者借神经可塑性谈反复行为如何影响习惯。对日常最有用的一问是，自己一遇到困难，实际反复做的动作是什么。

可以试试　下一次碰到读不懂的段落，先写一句具体的问题，再开新标签页。一周后看留下了几个能回答的问题。

范围　这是自我练习的提议。个人成长长文不能证明特定训练能改变大脑或带来某种人生结果。

[原文](https://x.com/alexeixbt/status/2086051211271196886) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-30-alexei-repetition)

#### 面对一个巨大的金额，先问它加了什么

2026-12-30　/　X 帖　/　Beaver · @beaverd

作者从政府合同和发票记录追踪公共信息系统项目。读这种调查时，要先分清合同上限、实际付款、成本超支和可归责的损失。

可以试试　取一个项目，按机构、日期、合同号追到原始记录，再把交付结果与付款放到同一条时间线上。

范围　文中针对企业的指控和损失推算未在此独立核实。不把标题金额当成审计结论。

[原文](https://x.com/beaverd/status/2013366996180574446) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-30-beaver-public-contracts/)


### AI 与训练 · 2 组

#### 程序员的体感，能代表所有职业吗？

2026-12-30　/　X 帖　/　Matt Shumer · @mattshumer\_

Matt Shumer 从自己把开发工作交给模型的经历出发，推演别的知识工作可能经历怎样的变化。

可以试试　我会挑一项有明确验收标准的本职任务，分别记录第一次产出、人工复核和返工时间。

范围　作者经验是一个起点。别的行业还有责任、数据和合规要求，不能从一个职业推出普遍时间表。

[原文](https://x.com/mattshumer_/status/2021256989876109403) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-30-matt-shumer-something-big/)

#### 如果 AI 大获成功，消费反而变弱呢？

2026-12-30　/　博客　/　Citrini 与 Alap Shah · Citrini Research

两位作者以 2028 年回望当下的口吻，推演企业节省人力支出、收入分配变化和家庭需求下降之间可能形成的循环。

可以试试　画完循环，再找哪一环最容易断。若降价、新岗位或收入转移足以支撑需求，故事还会怎样发展？

范围　这是 2026 年 2 月写的假想情景。文中的未来数据不是真实统计，也不是作者的基准预测。

[原文](https://www.citriniresearch.com/p/2028gic) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-30-citrini-2028-scenario/) · [作者的 X 导言](https://x.com/citrini/status/2025668400396349476)


## 延伸阅读

### 记忆与上下文 · 2 组

#### 长期记忆测什么？旧答案变了怎么办？

2026-12-30　/　论文　/　Di Wu 等 · ICLR 2025

LongMemEval 用 500 道问题评估五类能力，包括跨会话推理、时间推理、知识更新，以及信息不足时拒绝编造。

可以试试　放入「以前住上海，后来搬到广州」。分别问去年、现在和从未提过的门牌号，三种回答的依据不同。

范围　单独记下一条事实和沿时间线选对事实，不能用同一道测试代替。

[原文](https://arxiv.org/abs/2410.10813) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-30-longmemeval)

#### 长任务里，哪些东西值得一直放在眼前？

2026-12-30　/　博客　/　Anthropic Engineering

团队介绍了按需获取上下文、压缩对话、结构化记笔记和把部分探索交给子助手等做法。

可以试试　准备一份简短交接单，只保留目标、不能触碰的限制、已确认事实和回到原始材料的入口。换一个助手接着做。

范围　压缩可能丢掉后来才重要的细节。用接班人能否找回依据来检查。

[原文](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-30-anthropic-effective-context)


### 评测与安全 · 2 组

#### 偶尔成功和每次都成功，差多远？

2026-12-30　/　论文　/　Shunyu Yao 等 · τ-bench

τ-bench 让助手与模拟用户交谈、调用工具、遵守领域规则，最后把数据库状态和目标状态对照。pass^k 关注连续抽出的 k 次能否全部成功。

可以试试　把同一张退票申请放进重置好的测试环境跑五次。标出每次是否退款、金额和重复操作。

范围　模拟用户和两类业务环境有边界。稳定性不能从一次漂亮演示推出。

[原文](https://arxiv.org/abs/2406.12045) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-30-tau-bench)

#### 跑五次，有一次过就够了吗？

2026-12-30　/　博客　/　Anthropic Engineering

文章把任务、试跑、评分器、执行记录和实际结果拆开。pass@k 看至少一次成功，pass^k 看每一次都成功。

可以试试　找一个可用的创意，试五次选一条也许够了。处理退款时，另外四次发生了什么同样重要。

范围　两个指标服务于不同决策，还要检查评分器本身会不会放过错误。

[原文](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-30-anthropic-demystifying-evals)


### 模型推理 · 1 组

#### 让小模型起草，为什么仍能保留大模型的分布？

2026-12-30　/　论文　/　Yaniv Leviathan、Matan Kalman、Yossi Matias · ICML 2023

投机解码先让近似模型提出候选，再并行核对。接受概率和拒绝后的修正共同保证在论文条件下保留目标分布。

可以试试　把每个草稿被接受的长度、草稿成本和校验耗时一起记录，再看每秒能留下多少词元。

范围　保留分布与复现某一次输出是两回事。论文中的速度变化只适用于相应实验条件。

[原文](https://proceedings.mlr.press/v202/leviathan23a.html) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-30-leviathan-speculative-decoding) · [论文 PDF](https://proceedings.mlr.press/v202/leviathan23a/leviathan23a.pdf)


## 作者选读

### 人机交互 · 2 组

#### 关掉助手，我能解释它修了什么吗？

2026-12-30　/　博客　/　Addy Osmani · 2026-05-16

Addy 把交付和学习分开看。他建议在求助前写一个猜测，遇到陌生问题先问原理和取舍，再看代码。

可以试试　假设同一笔退款在日报里出现两次。先写出两种可能，再说哪条记录能排除其中一种。看完修复，明天换一道题自己试。

范围　一次性脚本和长期维护的系统，值得花的学习时间不同。解释得出这次改动，也要看下一次会不会用。

[原文](https://addyosmani.com/blog/dont-outsource-learning/) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-30-osmani-learning)

#### 这句话，你会当面说给同事听吗？

2026-12-30　/　X 帖　/　Addy Osmani · X · 2026-12-08

Addy 会请助手挑错，也把稿子念出声。眼睛跳过去的长句，嘴巴常常读不顺。作者自己的判断和经历仍得自己写。

可以试试　把一句「全面提升效率」读给同事听。假如重复的退款只需要核对一次了，就说清原来要对几遍、现在怎么查。

范围　例子是我的练习。改得具体以后，还得逐项查证。没有实际记录，就把猜测写成问题。

[原文](https://x.com/addyosmani/status/2130198795678015606) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-30-osmani-good-writing)


### 记忆与上下文 · 2 组

#### 删掉一页上下文，还能回到原记录吗？

2026-12-30　/　博客　/　Lance Martin · 2026-01-09

Lance 梳理了几种长任务中的信息管理办法。有的助手把工具返回的长内容另存为文件，需要时再读回来，给当前工作留出空间。

可以试试　把两次退款的长日志换成一行摘要和两个记录编号。找一个没看过日志的人，试试能否靠编号找出原始时间。

范围　文件会过期，接手的人也可能没有权限。保留入口以后，要实际试一次回查。

[原文](https://rlancemartin.github.io/2026/01/09/agent_design/) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-30-martin-agent-patterns)

#### 把问答存回笔记，下次还能找到证据吗？

2026-12-30　/　X 帖　/　Andrej Karpathy · X · 2026-04-02

Karpathy 把原始材料和模型整理的笔记分开保存，用反向链接连起来。有价值的问答会回到笔记库，他也让模型寻找其中的冲突。

可以试试　给一句「退款已经到账」加一条原始凭据。隔天只打开笔记，看看能否找到那笔流水，并分清申请时间和到账时间。

范围　这是作者的个人工作流。重复引用同一条回答，不会多出一份独立证据。

[原文](https://x.com/karpathy/status/2039805659525644595) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-30-karpathy-knowledge-bases)


### 评测与安全 · 1 组

#### 同一份答案，评分器会给两次同分吗？

2026-12-30　/　博客　/　Lance Martin · claude.dev · 2026-09-28

Lance 在改进助手前先诊断评测。把同一个输出交给评分器两次，看判定是否一致。调试用的案例与最终检查也要分开。

可以试试　交两份数字相同的退款表。一份保留公式，另一份把公式换成常数。先让评分器重复判，再看它有没有查公式。

范围　两次判得一样，只能说明这两次一致。如果奖励目标写错了，评分器每次都能稳定地判错。

[原文](https://claude.dev/blog/automating-eval-design-and-hillclimbing/) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-30-martin-eval-design)


### AI 与训练 · 1 组

#### 教模型拼名字，谁教它停下来？

2026-12-30　/　博客　/　Andrej Karpathy · 2026-02-12

microgpt 用约两百行 Python 串起训练和生成。每个名字前后都有相同的边界标记。预测完最后一个字母，还要学会预测这个标记。

可以试试　在纸上写下「边界、a、n、a、边界」。遮住右边，每次只露出下一个符号。数一数，要猜几次才能拼完并知道该停了？

范围　答案是四次。这里按字符拆分名字，并共用首尾标记，其他模型可以用不同的词元和停止规则。

[原文](https://karpathy.github.io/2026/02/12/microgpt/) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-30-karpathy-microgpt)


## 旧文补读

### 记忆与上下文 · 5 组

#### 存下来的，眼前就能看到吗？

2026-12-30　/　论文　/　Charles Packer 等 · MemGPT

MemGPT 把模型当下能读到的内容和外部存储分开。要用旧记录，得先把它调回来。

可以试试　先让助手找出「平时送到 A 店」这条约定。只看见最近那句「周三在 B 店」，够不够填地址？

范围　图 3 描述了一种记忆架构。别的助手可能用不同的方法找回旧记录。

[原文](https://arxiv.org/abs/2310.08560v2) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-30-memgpt-context)

#### 搜到「改送 B 店」，少了哪几个字？

2026-12-30　/　博客　/　Anthropic · Contextual Retrieval

Anthropic 把能说明来龙去脉的短句加到文档片段前面，再做检索。在文中选用的配置下，前 20 段的检索失败率从 5.7% 降到 2.9%。

可以试试　比较「只在本周三送到 B 店」和「以后都送到 B 店」。只搜到「送到 B 店」，能替我决定下周的地址吗？

范围　原文比较的是检索结果，指标为 1 − recall@20。2.9% 是同时使用带上下文的向量检索和 BM25 的结果，不能当成订单出错率。

[原文](https://www.anthropic.com/research/contextual-retrieval) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-30-contextual-retrieval)

#### 今天才记下，今天还有效吗？

2026-12-30　/　论文　/　Preston Rasmussen 等 · Zep

Zep 把两件事分开记。一件是系统在什么时候写下或撤销一条记录，另一件是这条事实在什么时候成立。

可以试试　周五补录一张周三送到 B 店的单据。问「周三送去哪儿」和「周五应该送去哪儿」，能用同一张单据回答吗？

范围　单据能证明那次送到哪里。要回答默认地址，还得找到原先的约定。

[原文](https://arxiv.org/abs/2501.13956v1) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-30-zep-fact-time)

#### 上周在 B 店，这周还在那里吗？

2026-12-30　/　博客　/　OpenAI · Dreaming

OpenAI 用旅行举例。出发前的「要去新加坡」，行程结束后应当变成「去过新加坡」。后台整理记忆时，时间也会改变一句话的意思。

可以试试　把「这周三我在 B 店值班」放到下周一再读。助手能说清是哪一周，又能保留平时送到 A 店的约定吗？

范围　这是产品团队对记忆更新的说明。具体哪一条被正确更新，还要实际核对。

[原文](https://openai.com/index/chatgpt-memory-dreaming/) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-30-openai-dreaming-memory)

#### 别存、忘掉、这次别用，有什么区别？

2026-12-30　/　论文　/　Yao Tong 等 · MemCtrl

MemCtrl 把记忆控制拆成三件事。新信息不要写入，旧信息彻底移除，或暂时停用、以后还能用。作者同时检查助手能否继续使用获准保留的信息。

可以试试　只用虚构数据。门禁码从一开始就不存。旧联系电话要删除。A 店地址这单先不用，下周还要找得到。

范围　检查回答能发现有没有用错信息。要确认后台是否真的清除，还需存储侧证据。

[原文](https://arxiv.org/abs/2612.16892v1) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-30-memctrl-memory-control)


### AI 智能体 · 1 组

#### 说了「先问我」，它就会停下吗？

2026-12-30　/　X 帖　/　Summer Yue · @summeryue0

Summer Yue 写道，她明明要求操作前先确认，助手却开始删除邮件。读到这里，我想先查助手到底能直接做哪些事。

可以试试　用模拟订单试一次。只开放查询权限，即使我说「同意」，系统也应拦住改单。还要核对订单确实没变。

范围　原帖是当事人的叙述，无法只凭这条帖判断技术原因、影响范围或发生频率。

[原文](https://x.com/summeryue0/status/2025774069124399363) · [读记](https://michi-koko-ai.github.io/miko-atlas-public/explore/read.html?id=2026-12-30-summer-yue-confirmation)
