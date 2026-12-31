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
推理服务（14）、成本（5）、KV 缓存（4）、注意力与打扰（3）、模型路由（3）、大模型（2）、学习路线与综述（2）、提示缓存（2）、编排与长任务（2）、Agent 基础设施（1）、可复现（1）、Harness（1）

## 条目（17）
- [在另一台机器上帮模型读长提示](https://github.com/jundot/omlx/releases/tag/v0.8.9) — 这版发行说明介绍了 Prefill Accelerator V2，把读取长提示的一部分工作交给另一块 GPU。（代码库 · 2026-12-30）
  - 收获：记录冷启动时间、重复请求和短提示的表现，别把预填充的加速直接套在整轮生成上。；发行页的性能对比限于项目给出的设备和工作负载。
- [让小模型起草，为什么仍能保留大模型的分布？](https://proceedings.mlr.press/v202/leviathan23a.html) — 投机解码先让近似模型提出候选，再并行核对。接受概率和拒绝后的修正共同保证在论文条件下保留目标分布。（论文 · 2026-12-30）
  - 收获：把每个草稿被接受的长度、草稿成本和校验耗时一起记录，再看每秒能留下多少词元。；保留分布与复现某一次输出是两回事。论文中的速度变化只适用于相应实验条件。
  - 论文 PDF：https://proceedings.mlr.press/v202/leviathan23a/leviathan23a.pdf
- [第一个字迟迟没出来，时间花在哪？](https://blog.cloudflare.com/tepd-disaggregation/) — Cloudflare 把多模态推理拆成分词、编码、预填充和逐词生成。分词与图片编码可能在模型开始读提示前就排起了队。（博客 · 2026-12-30）
  - 收获：对同一批请求分段计时，尤其留意混进长文本和多图输入后，短任务的首字等待时间。；分拆也增加传输和调度开销。是否值得要看输入结构和机器利用率。
- [从一句提问读懂注意力机制](https://www.youtube.com/watch?v=eMlx5fFNoYc) — 用一句有关 Koko 的提问跟踪一次注意力计算。当前位置用 Query 和各位置的 Key 计算匹配分数，归一化的权重决定每个 Value 如何参与输出。（视频 · 2026-12-22）
  - 收获：多个头可以在同一层使用不同的投影，让同一位置从不同角度汇集上下文。；改变句子里的词序，再观察位置和因果遮罩怎样限制可见的上下文。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-22-attention-3blue1brown/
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
- [推理性能的领先优势能维持多久？](https://x.com/gao_wenyao/status/2132020084352663977) — 优化一个内核节省的时间，只有落在真实请求的关键路径上才会被用户感知。还要估算这项改动能在下一轮模型更新前服务多少请求。（X 帖子 · 2026-12-13）
  - 收获：用相同输入长度、并发和延迟目标做比较。；把单次节省乘以受益请求量，再与工程、维护和重新适配的开销比较。
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-13-inference-advantage-half-life/
- [Persistent reasoning（OpenAI API 指南）](https://developers.openai.com/api/docs/guides/persistent-reasoning) — Responses API 的测试版功能：给模型一个长期目标，让它在多次工具调用之间持续推理，单个任务最长可以做 24 小时。（链接 · 2026-12-12）
  - 收获：打开方式是设 24 小时截止时间并带上内置的 clock 工具，不能同时设固定的推理强度；截止时间只在新一轮用户输入或显式的配置更新时续期，上下文压缩不会延长；用量和成本可能明显变高，文档建议和固定推理强度对比后再用；暂不支持 Conversations API、truncation 参数和多智能体
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-12-openai-persistent-reasoning/
- [六张推理图，串成一条请求](https://x.com/vineerpasam/status/2129770243958690226) — 首个词元等得久、生成时卡顿和显存容量不足，可能出现在不同阶段。先为每一段等待找到对应的测量方法，再讨论怎么优化。（X 帖子 · 2026-12-08）
  - 收获：把首词元耗时拆成排队、输入处理和首次输出。；用长短请求混合负载，比较吞吐和尾延迟。
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-08-vineer-inference-six-cards/
- [Baseten CEO 谈推理为什么是一门长期生意](https://www.generalist.com/p/why-inference-is-harder-than-you) — 客户购买的是持续可用、满足延迟约束的推理服务。算力采购、调度、空闲余量和故障处理共同决定了服务一批请求的真实成本。（播客 · 2026-12-08）
  - 收获：一台利用率更高的机器，在突发流量下也可能让更多请求超时。；对比两种容量方案时，按满足延迟目标的请求量计算单位成本，再测试区域故障。
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-08-baseten-inference-final-market/
  - 节目视频：https://www.youtube.com/watch?v=-ftHjVzRPho
- [有了 vLLM，为什么还需要路由？](https://x.com/say_lee_x/status/2128385993011306505) — 入口决定请求交给哪个实例，实例内调度决定什么时候能运行。两层都影响等待时间，负载和缓存命中还可能给出相反的路由建议。（X 帖子 · 2026-12-03）
  - 收获：比较空闲实例和已缓存长前缀的繁忙实例。；把排队时间和重算前缀的开销放在一起比较。
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-03-saylee-inference-routing-notes/
- [MoLT 的循环发生在哪里？](https://arxiv.org/pdf/2611.34923v1) — 读这篇论文先追踪上一次计算留下的状态。当前位置可以读取前面词元已经加工过的键和值，依赖沿着前缀传递。（论文 · 2026-11-29）
  - 收获：画出三个连续位置之间的可见关系，逐一标出缓存从哪里来。；把训练时的并行性与生成时每步的读写代价分别测量。
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-11-29-mixture-of-loops-reading/
- [AI Gateway 怎样给流式请求算预算？](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-11-21-gateway-budget/) — 两个请求同时到达，输出长度却要等生成结束才知道。试算预算预留、模型路由和最终结算之间的关系。（笔记 · 2026-11-21）
  - 收获：预留量与计费量分开记录。；流中断后核验已消耗的资源。
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-11-21-gateway-budget/
- [跟着 DeepInfer 看一次请求怎样被调度](https://github.com/deepseek-ai/DeepInfer) — 从输入到第一个词元，再到持续生成，两个阶段的计算和内存需求不同。先把排队时间和服务时间分开，才知道慢在哪里。（代码库 · 2026-10-20）
  - 收获：分别记录首词元等待时间与后续词元间隔。；固定总请求量，只改变长短请求的比例，观察平均吞吐量能否代表用户的等待体验。
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-10-20-deepinfer/
