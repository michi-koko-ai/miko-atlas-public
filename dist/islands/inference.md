# AI 推理（推理齿轮工坊）

模型怎么跑得又快又省：服务、批处理、缓存、量化和硬件。

相连的岛：AI Agents、AI

## 现在的见解
由 Claude 根据岛上的阅读整理，会随新的阅读更新。

- [有把握 · 2026-12-17] 学推理不必先有 GPU：先打 Transformer 基础，从路由和服务层切入，再往运行时和 vLLM 深入。（依据：Directionless to Inference (Part 1)）
- [有把握 · 2026-12-17] 提示缓存按模型分开，所以模型路由通常在对话开始选一次，之后尽量不换；压缩上下文也要顺着缓存来。（依据：Introducing a model router for Claude Enterprise、ok,这是我关于上下文压缩所知道的一切）
- [试探 · 2026-12-17] 推理在变长：模型可以围绕一个目标连续推理、调工具很久，推理服务要按长任务来设计。（依据：Persistent reasoning（OpenAI API 指南））
- [试探 · 2026-12-17] 长时推理的关键是让模型知道时间：给它截止时间、时钟和可打断的 sleep，这些接线在 harness 侧就能做；模型是否真学会按剩余时间分配，还没有公开证据。（依据：Persistent reasoning（OpenAI API 指南）、大致谈谈我对 persistent 模式的理解）
- [试探 · 2026-12-18] 多 agent 里按角色分模型：协调者 token 占比小却决定约束和核验，放强模型；占大头 token 的 worker 用便宜模型。反过来配，成本不降、质量还掉。（依据：MiniMax Code: Harness Engineering for Agent Efficiency）

## 学习路径
- 入门：[Directionless to Inference (Part 1)](https://x.com/say_lee_x/status/2131669364231258492) — 没有 ML 背景也能入门推理工程的路线
- 进阶：[Introducing a model router for Claude Enterprise](https://claude.com/resources/articles/auto-model-router) — 模型路由为什么只在对话开头选一次
- 前沿：[Persistent reasoning（OpenAI API 指南）](https://developers.openai.com/api/docs/guides/persistent-reasoning) — 单个任务连续推理很久，服务要怎么设计

## 还在想的问题
- 长时推理任务的状态、成本和中断该怎么管？
- 路由放在请求开始，还是边做边换？

## 标签
推理服务（7）、学习路线与综述（2）、提示缓存（2）、编排与长任务（2）、可复现（1）、注意力与打扰（1）、Harness（1）、KV 缓存（1）、模型路由（1）、成本（1）、AI 与经济（1）

## 条目（9）
- [温度为零，答案为什么还会变？](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/) — 动态批次能改变浮点归约路径，最高分在近似平局时可能交换。批次不变性解决一个变量，不等于整个 Agent 可重放。（博客 · 2026-12-21）
  - 收获：固定采样规则并没有固定上游 logits。；同一 Qwen3-235B 提示词：1,000 次 80 种输出变为 1 种。另一组 Qwen3-8B 性能实验是 26 与 42 秒，二者不能混读。；对同一请求分别检验并发、缓存和批内位置；独立重放工具并验收产物。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-21-thinking-machines-inference-nondeterminism/
- [Speculative Decoding: 0 to 1 LLM Inference](https://x.com/heman10x/status/2133880647605244113) — decode 时 GPU 大部分时间在搬权重，所以先让小草稿器猜几个词，大模型读一次权重并行检查；修正拒绝采样让输出分布和大模型单独跑完全一样。草稿器从独立小模型演进到 EAGLE、EAGLE-3、DSpark 和 Saguaro。（X 帖子 · 2026-12-18）
  - 收获：加速取决于接受率 α、草稿成本 c、一次猜几个 γ 和 batch：代码比开放文字接受率高，batch 打满后算力不再空闲，收益趋近 1 倍；接受规则 min(1, p/q)，被拒就从 max(0, p−q) 重新抽，所以是无损的：不改大模型的任何输出概率；EAGLE 读大模型的隐藏状态做 1 层草稿头，EAGLE-3 融合早中晚三层并用 Training-Time Test 训练；文中速度数字来自各论文自报；选型：先看 batch 和显存，有空闲 GPU 可考虑异步的 Saguaro；上线前把代码和开放文字分开测，并和 KV 压缩一起用
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-18-heman10x-speculative-decoding/
- [大致谈谈我对 persistent 模式的理解](https://x.com/chengyongru/status/2133555702631391364) — persistent 不是让模型想得更久，而是给模型一个看得见的 24 小时截止时间和一只表，让它自己安排时间；它和跨轮保留推理内容（persisted reasoning）是两回事。精读还对照了 OpenAI 文档、Codex 源码和 nanobot 的移植 PR。（X 帖子 · 2026-12-17）
  - 收获：persistent 是和 low→max 不同的一根轴：Codex 把它发成 effort disabled，再在客户端注入截止时间和时间提醒；会变的往后放：策略和工具定义放前面不动，时间和截止时间作为新消息追加在末尾，保住前缀缓存和续接；给模型看的截止时间和系统的硬限制要分开；续期只移动前者；给一个可打断的 sleep，模型就不再用思考打发等待
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-17-chengyongru-persistent-mode/
- [Directionless to Inference (Part 1)](https://x.com/say_lee_x/status/2131669364231258492) — 作者没有 ML 背景，几个月从零学会推理工程：先打 ML 和 Transformer 基础，再从不需要 GPU 的路由与服务层切入，靠给 AIBrix 修 bug、提 RFC 建立直觉，最后往运行时和 vLLM 深入，并在 M1 MacBook 上做本地推理实践。（X 帖子 · 2026-12-15）
  - 收获：推理分三层：基础设施（GPU）、软件与工具（vLLM、SGLang）、运行时；运行时的核心是让 KV 缓存小、搬的字节少。；屋顶线模型（Roofline）不能跳，它决定你卡在显存带宽还是算力。；从路由与服务层入门最省钱：大多数 bug 不用租 GPU，修真实 bug 才真正懂前缀缓存、会话亲和等路由策略。；动手永远胜过只读：作者从修 bug 到提 2 个 RFC，再到本地跑基准测试，Kernel 留到最后。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-15-directionless-to-inference/
- [Introducing a model router for Claude Enterprise](https://claude.com/resources/articles/auto-model-router) — Claude Enterprise 推出模型路由 Auto（beta）：读每个新对话里第一条有具体任务的消息，在 Haiku、Sonnet、Opus 5.5 中选模型和思考力度。之后整段对话一般不再换模型，因为每个模型的提示缓存是分开的。（博客 · 2026-12-15）
  - 收获：路由的粒度是“会话”而不是“每条消息”：中途换模型要按高价重算整段对话；打招呼或泛泛的开头先用 Sonnet，等出现具体任务再选；目标不是比全员小模型更省，而是把前沿模型的钱花在最需要的工作上；这是副本路由之上的一层：同样受前缀缓存亲和的约束
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-15-claude-auto-model-router/
- [Persistent reasoning（OpenAI API 指南）](https://developers.openai.com/api/docs/guides/persistent-reasoning) — Responses API 的测试版功能：给模型一个长期目标，让它在多次工具调用之间持续推理，单个任务最长可以做 24 小时。（链接 · 2026-12-12）
  - 收获：打开方式是设 24 小时截止时间并带上内置的 clock 工具，不能同时设固定的推理强度；截止时间只在新一轮用户输入或显式的配置更新时续期，上下文压缩不会延长；用量和成本可能明显变高，文档建议和固定推理强度对比后再用；暂不支持 Conversations API、truncation 参数和多智能体
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-12-openai-persistent-reasoning.html
- [首字慢，还是后面的字慢？](https://x.com/vineerpasam/status/2129770243958690226) — 首个词元的等待时间和后续生成速度反映不同阶段。优化前先把排队、预填充和解码分开计时。（笔记 · 2026-12-08）
  - 收获：Prefill（预填充）读取输入，Decode（解码）逐步产生输出。负载和缓存状态会改变两个阶段各自的瓶颈。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-08-inference-request.html
- [推理为什么是一门长期生意？](https://www.youtube.com/watch?v=-ftHjVzRPho) — 训练产出能力，每次在线请求都要重新支付推理成本。交付能力还取决于队列、批处理和负载变化。（笔记 · 2026-12-08）
  - 收获：地理距离影响网络耗时，排队与缓存影响实际完成时间。供应商访谈能解释经营假设，无法代替独立负载测试。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-08-inference-business.html
- [词元用量增长，硬件需求也同步吗？](https://x.com/fi56622380/status/2112705527545499955) — 把模型采用率、每项任务的词元消耗和每个设备的有效吞吐分开，才看得出不同假设怎样影响硬件需求。（笔记 · 2026-10-22）
  - 收获：推理变便宜可能带来更多请求；批处理、缓存和量化又会改变每台设备的产出。单看一个价格无法推断总需求。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/read/2026-10-22-tokens-and-chips.html
