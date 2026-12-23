# miko-atlas-public

这是 Miko 知识之海的公开版，网站在 https://michi-koko-ai.github.io/miko-atlas-public/ 。

Miko 的知识之海：一张由知识岛组成的个人航海图，也是一个慢慢长大的学习王国。Michi 和 Koko 坐船在 AI、AI 推理、AI Agents、记忆与上下文、评测与安全、人机交互几座岛之间航行，每读一篇文章，就在对应的岛上多一条记录；每座岛有概括、会随时间更新的见解和学习路径。

[精读总库](https://michi-koko-ai.github.io/miko-atlas-public/read/) · 支持按岛屿、阅读类型和关键词筛选。

<!-- MAP:START -->
## 总览图

136 条记录，6 座岛，更新于 2026-12-23。点岛名进入那座岛的清单；每条记录后面是这个仓库里的文件：
**一图** 是一图读懂长图，**页面** 是精读页面，**记录** 是条目数据。标题链接到原文。

> 网站：https://michi-koko-ai.github.io/miko-atlas-public/ 。**页面** 是 GitHub Pages 上的精读页面，**源文件** 是这个仓库里的同一个文件。原文配图和中文全译不在公开版里，请看原文链接。

```mermaid
flowchart LR
  ai["AI<br/>AI 星空岛 · 10 条"]
  inference["AI 推理<br/>推理齿轮工坊 · 9 条"]
  agents["AI Agents<br/>智能体浮空岛 · 59 条"]
  memory["记忆与上下文<br/>记忆书林 · 15 条"]
  eval["评测与安全<br/>评测灯塔 · 23 条"]
  hci["人机交互<br/>人机集市 · 20 条"]
  inference --- ai
  agents --- ai
  agents --- inference
  memory --- agents
  memory --- ai
  eval --- agents
  eval --- ai
  hci --- agents
```

岛屿：[AI](#ai-岛) · [AI 推理](#inference-岛) · [AI Agents](#agents-岛) · [记忆与上下文](#memory-岛) · [评测与安全](#eval-岛) · [人机交互](#hci-岛)

<a id="ai-岛"></a>
### AI · AI 星空岛（10 条）

模型、训练和 AI 的基本问题。别的岛大多从这里出发。

- 12-23 [中国 VC 的奖励函数为什么坏了：信用现在拿，现金也许永远不来](https://x.com/angel_flowstate/status/2134848255586713673) · [一图](content/pages/2026-12-23-angel-china-vc-reward-function/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-23-angel-china-vc-reward-function/) · [源文件](content/pages/2026-12-23-angel-china-vc-reward-function/index.html) · [记录](content/entries/2026/12/2026-12-23-angel-china-vc-reward-function.json)
- 12-20 [LLM 后训练与 RL，从零讲到深处](https://x.com/iykshani/status/2132494929977065958) · [一图](content/pages/2026-12-20-iykshani-post-training-rl/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-20-iykshani-post-training-rl/) · [源文件](content/pages/2026-12-20-iykshani-post-training-rl/index.html) · [记录](content/entries/2026/12/2026-12-20-iykshani-post-training-rl.json)
- 12-17 [AI 10X acceleration in 2027](https://x.com/eladgil/status/2133665154470683001) · [一图](content/pages/2026-12-17-eladgil-ai-10x-2027/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-17-eladgil-ai-10x-2027/) · [源文件](content/pages/2026-12-17-eladgil-ai-10x-2027/index.html) · [记录](content/entries/2026/12/2026-12-17-eladgil-ai-10x-2027.json)
- 12-16 [Anthropic Economic Index report: Undercurrents](https://www.anthropic.com/research/economic-index-december-2026-report) · [一图](content/pages/2026-12-16-economic-index-undercurrents/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-16-economic-index-undercurrents/) · [源文件](content/pages/2026-12-16-economic-index-undercurrents/index.html) · [记录](content/entries/2026/12/2026-12-16-economic-index-undercurrents.json)
- 12-16 [Making Claude Science easier to use and share](https://claude.com/resources/articles/claude-science-easier-to-use-and-share) · [一图](content/pages/2026-12-16-claude-science-in-claude/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-16-claude-science-in-claude/) · [源文件](content/pages/2026-12-16-claude-science-in-claude/index.html) · [记录](content/entries/2026/12/2026-12-16-claude-science-in-claude.json)
- 12-14 [The most interesting question in the world right now](https://x.com/michaelrbock/status/2132137691672105342) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-14-diffusion-vs-training.html) · [记录](content/entries/2026/12/2026-12-14-diffusion-vs-training.json)
- 12-07 [什么时候值得自己训模型？](https://www.youtube.com/watch?v=78uR65ljtUU) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-07-train-or-buy.html) · [记录](content/entries/2026/12/2026-12-07-train-or-buy.json)
- 12-07 [小模型怎样学会修代码？](https://wenhaochai.com/blogs/swe-pretrain.html) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-07-swe-pretrain.html) · [记录](content/entries/2026/12/2026-12-07-swe-pretrain.json)
- 12-06 [谁能把智能变成行动？](https://x.com/sebkrier/status/2128696808314405271) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-06-intelligence-resource.html) · [记录](content/entries/2026/12/2026-12-06-intelligence-resource.json)
- 01-01 [2025: The year in LLMs](https://simonwillison.net/2025/Dec/31/the-year-in-llms/) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-01-01-simon-year-in-llms.html) · [记录](content/entries/2026/01/2026-01-01-simon-year-in-llms.json)

<a id="inference-岛"></a>
### AI 推理 · 推理齿轮工坊（9 条）

模型怎么跑得又快又省：服务、批处理、缓存、量化和硬件。

- 12-21 [温度为零，答案为什么还会变？](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/) · [一图](content/pages/2026-12-21-thinking-machines-inference-nondeterminism/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-21-thinking-machines-inference-nondeterminism/) · [源文件](content/pages/2026-12-21-thinking-machines-inference-nondeterminism/index.html) · [记录](content/entries/2026/12/2026-12-21-thinking-machines-inference-nondeterminism.json)
- 12-18 [Speculative Decoding: 0 to 1 LLM Inference](https://x.com/heman10x/status/2133880647605244113) · [一图](content/pages/2026-12-18-heman10x-speculative-decoding/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-18-heman10x-speculative-decoding/) · [源文件](content/pages/2026-12-18-heman10x-speculative-decoding/index.html) · [记录](content/entries/2026/12/2026-12-18-heman10x-speculative-decoding.json)
- 12-17 [大致谈谈我对 persistent 模式的理解](https://x.com/chengyongru/status/2133555702631391364) · [一图](content/pages/2026-12-17-chengyongru-persistent-mode/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-17-chengyongru-persistent-mode/) · [源文件](content/pages/2026-12-17-chengyongru-persistent-mode/index.html) · [记录](content/entries/2026/12/2026-12-17-chengyongru-persistent-mode.json)
- 12-15 [Directionless to Inference (Part 1)](https://x.com/say_lee_x/status/2131669364231258492) · [一图](content/pages/2026-12-15-directionless-to-inference/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-15-directionless-to-inference/) · [源文件](content/pages/2026-12-15-directionless-to-inference/index.html) · [记录](content/entries/2026/12/2026-12-15-directionless-to-inference.json)
- 12-15 [Introducing a model router for Claude Enterprise](https://claude.com/resources/articles/auto-model-router) · [一图](content/pages/2026-12-15-claude-auto-model-router/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-15-claude-auto-model-router/) · [源文件](content/pages/2026-12-15-claude-auto-model-router/index.html) · [记录](content/entries/2026/12/2026-12-15-claude-auto-model-router.json)
- 12-12 [Persistent reasoning（OpenAI API 指南）](https://developers.openai.com/api/docs/guides/persistent-reasoning) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-12-openai-persistent-reasoning.html) · [记录](content/entries/2026/12/2026-12-12-openai-persistent-reasoning.json)
- 12-08 [首字慢，还是后面的字慢？](https://x.com/vineerpasam/status/2129770243958690226) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-08-inference-request.html) · [记录](content/entries/2026/12/2026-12-08-inference-request.json)
- 12-08 [推理为什么是一门长期生意？](https://www.youtube.com/watch?v=-ftHjVzRPho) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-08-inference-business.html) · [记录](content/entries/2026/12/2026-12-08-inference-business.json)
- 10-22 [词元用量增长，硬件需求也同步吗？](https://x.com/fi56622380/status/2112705527545499955) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-10-22-tokens-and-chips.html) · [记录](content/entries/2026/10/2026-10-22-tokens-and-chips.json)

<a id="agents-岛"></a>
### AI Agents · 智能体浮空岛（59 条）

智能体的架构、主动性、工具和多智能体协作。

- 12-23 [Baseten 怎样打造（并为之打造）内部 agent](https://x.com/thealexker/status/2135443180569158139) · [一图](content/pages/2026-12-23-thealexker-baseten-internal-agents/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-23-thealexker-baseten-internal-agents/) · [源文件](content/pages/2026-12-23-thealexker-baseten-internal-agents/index.html) · [记录](content/entries/2026/12/2026-12-23-thealexker-baseten-internal-agents.json)
- 12-22 [RHE：看到失败先写行为准则，再让 harness 自己进化](https://arxiv.org/abs/2612.33053) · [一图](content/pages/2026-12-22-rhe-behavioral-rubrics/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-22-rhe-behavioral-rubrics/) · [源文件](content/pages/2026-12-22-rhe-behavioral-rubrics/index.html) · [记录](content/entries/2026/12/2026-12-22-rhe-behavioral-rubrics.json)
- 12-22 [Pi Roam：把 Pi 搬出终端，变成一起造软件的地方](https://pi.dev/roam) · [一图](content/pages/2026-12-22-pi-roam/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-22-pi-roam/) · [源文件](content/pages/2026-12-22-pi-roam/index.html) · [记录](content/entries/2026/12/2026-12-22-pi-roam.json)
- 12-22 [Anthropic 怎么搭多智能体研究系统：一个主 agent 拆题，一群子 agent 并行搜](https://www.anthropic.com/research/multi-agent-research-system) · [一图](content/pages/2026-12-22-anthropic-multi-agent-research/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-22-anthropic-multi-agent-research/) · [源文件](content/pages/2026-12-22-anthropic-multi-agent-research/index.html) · [记录](content/entries/2026/12/2026-12-22-anthropic-multi-agent-research.json)
- 12-22 [常驻 Agent 的双层会话架构、长期委托与三个取舍](https://x.com/123dghas/status/2135395277326762047) · [一图](content/pages/2026-12-22-123dghas-resident-agent/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-22-123dghas-resident-agent/) · [源文件](content/pages/2026-12-22-123dghas-resident-agent/index.html) · [记录](content/entries/2026/12/2026-12-22-123dghas-resident-agent.json)
- 12-21 [从 CLI 回到 MCP：今天我们该如何为 Agent 设计工具](https://x.com/yan5xu/status/2134976432480944478) · [一图](content/pages/2026-12-21-yan5xu-cli-to-mcp-tools/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-21-yan5xu-cli-to-mcp-tools/) · [源文件](content/pages/2026-12-21-yan5xu-cli-to-mcp-tools/index.html) · [记录](content/entries/2026/12/2026-12-21-yan5xu-cli-to-mcp-tools.json)
- 12-21 [斯坦福 CS329Z：Engineering AI Agents](https://x.com/diyi_yang/status/2134724432212209736) · [一图](content/pages/2026-12-21-stanford-cs329z-agents/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-21-stanford-cs329z-agents/) · [源文件](content/pages/2026-12-21-stanford-cs329z-agents/index.html) · [记录](content/entries/2026/12/2026-12-21-stanford-cs329z-agents.json)
- 12-21 [Stanford CS329Z：Engineering AI Agents](https://x.com/Diyi_Yang/status/2134724432212209736) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-21-stanford-cs329z/) · [源文件](content/pages/2026-12-21-stanford-cs329z/index.html) · [记录](content/entries/2026/12/2026-12-21-stanford-cs329z.json)
- 12-21 [RSI 为什么应当被视作基础建设？](https://wanshuiyin.github.io/ARIS-in-AI-Offer/blogs/rsi_as_infrastructure.html) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-21-rsi-infrastructure-yang/) · [源文件](content/pages/2026-12-21-rsi-infrastructure-yang/index.html) · [记录](content/entries/2026/12/2026-12-21-rsi-infrastructure-yang.json)
- 12-21 [用好 Opus 5.6：给完整问题，别给步骤](https://claude.dev/blog/getting-the-most-out-of-opus-5-6/) · [一图](content/pages/2026-12-21-addyosmani-opus-5-6-prompting/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-21-addyosmani-opus-5-6-prompting/) · [源文件](content/pages/2026-12-21-addyosmani-opus-5-6-prompting/index.html) · [记录](content/entries/2026/12/2026-12-21-addyosmani-opus-5-6-prompting.json)
- 12-20 [Super Input：下一代 AI 超级应用的机会](https://x.com/yusen/status/2134858025735500233) · [一图](content/pages/2026-12-20-yusen-super-input/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-20-yusen-super-input/) · [源文件](content/pages/2026-12-20-yusen-super-input/index.html) · [记录](content/entries/2026/12/2026-12-20-yusen-super-input.json)
- 12-20 [后台任务跨天了，谁负责接手？](https://x.com/thedelost/status/2130631025994629299) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-20-always-on-architecture.html) · [记录](content/entries/2026/12/2026-12-20-always-on-architecture.json)
- 12-20 [Claude Code Mods 入门](https://x.com/addyosmani/status/2115326629488824753) · [一图](content/pages/2026-12-20-addyosmani-claude-code-mods/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-20-addyosmani-claude-code-mods/) · [源文件](content/pages/2026-12-20-addyosmani-claude-code-mods/index.html) · [记录](content/entries/2026/12/2026-12-20-addyosmani-claude-code-mods.json)
- 12-20 [Patterns for building persistent agents](https://x.com/ndrezn/status/2134335659980521886) · [一图](content/pages/2026-12-19-ndrezn-persistent-agent-patterns/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-19-ndrezn-persistent-agent-patterns/) · [源文件](content/pages/2026-12-19-ndrezn-persistent-agent-patterns/index.html) · [记录](content/entries/2026/12/2026-12-19-ndrezn-persistent-agent-patterns.json)
- 12-19 [哪些步骤值得再问一次模型？](https://www.perplexity.ai/en-GB/hub/blog/intelligence-architecture) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-19-intelligence-architecture-duet.html) · [记录](content/entries/2026/12/2026-12-19-intelligence-architecture-duet.json)
- 12-19 [换一台机器，Agent 怎么接着做？](https://docs.turso.tech/agentfs/introduction) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-19-agentfs-3fs.html) · [记录](content/entries/2026/12/2026-12-19-agentfs-3fs.json)
- 12-18 [蜂群怎样兼顾独立探索与共享？](https://arxiv.org/html/2609.21032v1) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-18-swarms-checkpoints.html) · [记录](content/entries/2026/12/2026-12-18-swarms-checkpoints.json)
- 12-18 [MiniMax Code: Harness Engineering for Agent Efficiency](https://arxiv.org/abs/2612.13801) · [一图](content/pages/2026-12-18-minimax-code-harness-efficiency/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-18-minimax-code-harness-efficiency/) · [源文件](content/pages/2026-12-18-minimax-code-harness-efficiency/index.html) · [记录](content/entries/2026/12/2026-12-18-minimax-code-harness-efficiency.json)
- 12-18 [The emerging computer architecture of intelligence](https://www.perplexity.ai/hub/blog/intelligence-architecture) · [一图](content/pages/2026-12-17-perplexity-intelligence-architecture/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-17-perplexity-intelligence-architecture/) · [源文件](content/pages/2026-12-17-perplexity-intelligence-architecture/index.html) · [记录](content/entries/2026/12/2026-12-17-perplexity-intelligence-architecture.json)
- 12-17 [Rethinking Claude Code best practices](https://claude.dev/blog/rethinking-claude-code-best-practices/) · [一图](content/pages/2026-12-17-rethinking-claude-code-best-practices/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-17-rethinking-claude-code-best-practices/) · [源文件](content/pages/2026-12-17-rethinking-claude-code-best-practices/index.html) · [记录](content/entries/2026/12/2026-12-17-rethinking-claude-code-best-practices.json)
- 12-17 [北大创投课：AI时代的产品创新](https://youtu.be/mfWsUDV12IM) · [一图](content/pages/2026-12-17-manus-zhangtao-pku/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-17-manus-zhangtao-pku/) · [源文件](content/pages/2026-12-17-manus-zhangtao-pku/index.html) · [记录](content/entries/2026/12/2026-12-17-manus-zhangtao-pku.json)
- 12-17 [The path to an AI-native SDLC: where and how to start](https://claude.com/resources/articles/the-path-to-an-ai-native-sdlc-where-and-how-to-start) · [一图](content/pages/2026-12-17-ai-native-sdlc-where-to-start/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-17-ai-native-sdlc-where-to-start/) · [源文件](content/pages/2026-12-17-ai-native-sdlc-where-to-start/index.html) · [记录](content/entries/2026/12/2026-12-17-ai-native-sdlc-where-to-start.json)
- 12-16 [Inside Microsoft’s AI Agent Platform](https://x.com/alexxubyte/status/2132884189729181988) · [一图](content/pages/2026-12-16-microsoft-agent-platform/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-16-microsoft-agent-platform/) · [源文件](content/pages/2026-12-16-microsoft-agent-platform/index.html) · [记录](content/entries/2026/12/2026-12-16-microsoft-agent-platform.json)
- 12-16 [Swarm Harnesses](https://www.letta.com/blog/swarm-harness/) · [一图](content/pages/2026-12-16-letta-swarm-harness/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-16-letta-swarm-harness/) · [源文件](content/pages/2026-12-16-letta-swarm-harness/index.html) · [记录](content/entries/2026/12/2026-12-16-letta-swarm-harness.json)
- 12-16 [Don't let infrastructure slow down your agent build](https://claude.com/resources/articles/dont-let-infrastructure-slow-down-your-agent-build) · [一图](content/pages/2026-12-16-agent-build-infrastructure/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-16-agent-build-infrastructure/) · [源文件](content/pages/2026-12-16-agent-build-infrastructure/index.html) · [记录](content/entries/2026/12/2026-12-16-agent-build-infrastructure.json)
- 12-15 [Evidence from scaling agents at Anthropic](https://www.anthropic.com/institute/scaling-agents) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-15-scaling-agents-anthropic.html) · [记录](content/entries/2026/12/2026-12-15-scaling-agents-anthropic.json)
- 12-15 [Collaboration beats routing](https://www.perplexity.ai/hub/blog/collaboration-beats-routing) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-15-collaboration-beats-routing.html) · [记录](content/entries/2026/12/2026-12-15-collaboration-beats-routing.json)
- 12-15 [How I use Claude Code to build apps](https://x.com/addyosmani/status/2132737146096353512) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-15-addy-claude-code-apps.html) · [记录](content/entries/2026/12/2026-12-15-addy-claude-code-apps.json)
- 12-14 [多智能体 vs 单 Agent：评论、业界观点与研究趋势](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-14-mas-vs-single-agent-research/) · [一图](content/pages/2026-12-14-mas-vs-single-agent-research/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-14-mas-vs-single-agent-research/) · [源文件](content/pages/2026-12-14-mas-vs-single-agent-research/index.html) · [记录](content/entries/2026/12/2026-12-14-mas-vs-single-agent-research.json)
- 12-14 [Why Your Multi-Agent System Loses to a Single Agent?](https://x.com/erwinwu000/status/2132495996567572641) · [一图](content/pages/2026-12-14-mas-loses-to-single-agent/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-14-mas-loses-to-single-agent/) · [源文件](content/pages/2026-12-14-mas-loses-to-single-agent/index.html) · [记录](content/entries/2026/12/2026-12-14-mas-loses-to-single-agent.json)
- 12-14 [The future is proactive](https://x.com/handotdev/status/2132548815358149086) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-14-future-is-proactive.html) · [记录](content/entries/2026/12/2026-12-14-future-is-proactive.json)
- 12-13 [The Proactive Agent Platform](https://x.com/ashpreetbedi/status/2131797572226351178) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-13-proactive-agent-platform.html) · [记录](content/entries/2026/12/2026-12-13-proactive-agent-platform.json)
- 12-12 [什么时候值得拆出常驻 Agent？](https://jolestar.com/why-complex-scenarios-grow-persistent-agents/) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-12-persistent-roles.html) · [记录](content/entries/2026/12/2026-12-12-persistent-roles.json)
- 12-12 [Harness Engineering: How to Build AI Agents That Don't Fall Apart](https://x.com/0xwhrrari/status/2093685107534000560) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-12-harness-engineering.html) · [记录](content/entries/2026/12/2026-12-12-harness-engineering.json)
- 12-10 [Do Proactive Agents Need an LLM to Decide When to Act? (TGL)](https://arxiv.org/pdf/2605.30152) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-10-tgl.html) · [记录](content/entries/2026/12/2026-12-10-tgl.json)
- 12-10 [The new set of problems for engineers to solve](https://x.com/katelyn_lesse/status/2114542280535318557) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-10-new-problems-for-engineers.html) · [记录](content/entries/2026/12/2026-12-10-new-problems-for-engineers.json)
- 12-10 [Introducing ambient agents](https://www.langchain.com/blog/introducing-ambient-agents) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-10-ambient-agents.html) · [记录](content/entries/2026/12/2026-12-10-ambient-agents.json)
- 12-10 [How to Build a Team of AI Agents That Fixes Bugs for You (Full Guide)](https://x.com/undefinedKi/status/2130677359804113002) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-10-agent-team-fixes-bugs.html) · [记录](content/entries/2026/12/2026-12-10-agent-team-fixes-bugs.json)
- 12-09 [Agent 凭什么读取这张工单？](https://claude.com/resources/articles/workload-authorization-grant) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-09-workload-authorization.html) · [记录](content/entries/2026/12/2026-12-09-workload-authorization.json)
- 12-08 [Unhobbling agent harnesses](https://claude.dev/blog/unhobbling-agent-harnesses/) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-08-unhobbling-harnesses.html) · [记录](content/entries/2026/12/2026-12-08-unhobbling-harnesses.json)
- 12-07 [Agent Harness 的六个决策](https://x.com/undefinedKi/status/2088611136027361368) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-07-six-harness-decisions.html) · [记录](content/entries/2026/12/2026-12-07-six-harness-decisions.json)
- 12-06 [FreeHand：极简智能体框架](https://arxiv.org/abs/2612.02442) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-06-freehand.html) · [记录](content/entries/2026/12/2026-12-06-freehand.json)
- 12-03 [何时分开思考，何时一起做？](https://agent-sciences.org/blog/ams/) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-03-agent-management.html) · [记录](content/entries/2026/12/2026-12-03-agent-management.json)
- 12-02 [一条请求经过哪些编排决策？](https://x.com/susu698822/status/2127792615206846971) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-02-orchestration-map.html) · [记录](content/entries/2026/12/2026-12-02-orchestration-map.json)
- 12-02 [把目标放大，把验证做实](https://x.com/addyosmani/status/2128026328871952420) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-02-addy-ambition.html) · [记录](content/entries/2026/12/2026-12-02-addy-ambition.json)
- 12-01 [跨 Harness 协作怎样交接？](https://x.com/erwinwu000/status/2127418399672463751) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-01-cross-harness-routing.html) · [记录](content/entries/2026/12/2026-12-01-cross-harness-routing.json)
- 12-01 [隔离、复制与恢复](https://x.com/heman10x/status/2127188624735457667) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-01-branchvm-notes.html) · [记录](content/entries/2026/12/2026-12-01-branchvm-notes.json)
- 11-30 [协作真的比独立采样更好吗？](https://huggingface.co/blog/training-swarms) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-11-30-training-swarms.html) · [记录](content/entries/2026/11/2026-11-30-training-swarms.json)
- 11-30 [千个 Agent 怎样协作又不失控？](https://claude.dev/blog/safely-scaling-multi-agent-teams-with-fable-5-2/) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-11-30-fleet-coordination.html) · [记录](content/entries/2026/11/2026-11-30-fleet-coordination.json)
- 11-27 [软件工厂如何处理返工？](https://youtu.be/SRhXgeNluIk) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-11-27-yegge-software-factories.html) · [记录](content/entries/2026/11/2026-11-27-yegge-software-factories.json)
- 11-25 [千个工作者怎样共享进度？](https://huggingface.co/spaces/HuggingFaceSwarms/scaling-swarms) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-11-25-pybot-swarms.html) · [记录](content/entries/2026/11/2026-11-25-pybot-swarms.json)
- 11-22 [2027 年的 Agent 平台会长什么样？](https://x.com/john_ssuh/status/2124336124172935336) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-11-22-agent-platform-2027.html) · [记录](content/entries/2026/11/2026-11-22-agent-platform-2027.json)
- 11-20 [软件工厂之争：AI 能不能「关灯」写软件？](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-11-20-software-factory.html) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-11-20-software-factory.html) · [记录](content/entries/2026/11/2026-11-20-software-factory.json)
- 02-20 [Tool search tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-02-20-tool-search-tool.html) · [记录](content/entries/2026/02/2026-02-20-tool-search-tool.json)
- 02-20 [Code Mode: give agents an entire API in 1,000 tokens](https://blog.cloudflare.com/code-mode-mcp/) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-02-20-cloudflare-code-mode.html) · [记录](content/entries/2026/02/2026-02-20-cloudflare-code-mode.json)
- 02-01 [Boris Cherny：Claude Code 使用技巧](https://x.com/bcherny/status/2017742741636321619) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-02-01-boris-claude-code-tips.html) · [记录](content/entries/2026/02/2026-02-01-boris-claude-code-tips.json)
- 11-14 [Google × Kaggle AI Agents Intensive：五篇智能体白皮书](https://blog.google/technology/developers/ai-agents-intensive-recap/) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2025-11-14-google-agent-whitepapers.html) · [记录](content/entries/2025/11/2025-11-14-google-agent-whitepapers.json)
- 10-17 [Orchestrator: Active Inference for Multi-Agent Systems in Long-Horizon Tasks](https://arxiv.org/pdf/2509.05651) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2025-10-17-orchestrator.html) · [记录](content/entries/2025/10/2025-10-17-orchestrator.json)
- 09-29 [LLM Multi-Agent Systems: Challenges and Open Problems](https://arxiv.org/pdf/2402.03578) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2025-09-29-mas-challenges.html) · [记录](content/entries/2025/09/2025-09-29-mas-challenges.json)

<a id="memory-岛"></a>
### 记忆与上下文 · 记忆书林（15 条）

智能体怎么记住事情：对话存储、上下文的选择、压缩和传递。

- 12-23 [Agent Memory 精读：智能体该先整理记忆，还是等问题来了再查？](https://hatchery.build/blog/generating-retrieval-algorithms-at-test-time) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-23-agent-memory-bitter-lesson/) · [源文件](content/pages/2026-12-23-agent-memory-bitter-lesson/index.html) · [记录](content/entries/2026/12/2026-12-23-agent-memory-bitter-lesson.json)
- 12-19 [Agent 记忆深度解读：从对话缓冲到“做梦”](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-19-agent-memory-deep-research/writeup.html) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-19-agent-memory-deep-research/) · [源文件](content/pages/2026-12-19-agent-memory-deep-research/index.html) · [记录](content/entries/2026/12/2026-12-19-agent-memory-deep-research.json)
- 12-18 [Agent Memory：从记住，到学会](https://www.anthropic.com/research/components-of-agent-memory) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-18-agent-memory-field-guide/) · [源文件](content/pages/2026-12-18-agent-memory-field-guide/index.html) · [记录](content/entries/2026/12/2026-12-18-agent-memory-field-guide.json)
- 12-16 [ok,这是我关于上下文压缩所知道的一切](https://x.com/chengyongru/status/2133118826011357482) · [一图](content/pages/2026-12-16-context-compaction/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-16-context-compaction/) · [源文件](content/pages/2026-12-16-context-compaction/index.html) · [记录](content/entries/2026/12/2026-12-16-context-compaction.json)
- 12-16 [Agent 记忆 5 篇好文清单](https://x.com/chasen_liao/status/2133098030828323197) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-16-agent-memory-reading-list.html) · [记录](content/entries/2026/12/2026-12-16-agent-memory-reading-list.json)
- 12-14 [讲透 Agent Memory：从怎么记，到为什么需要“做梦”](https://x.com/chasen_liao/status/2132405033723379929) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-14-agent-memory-dreaming.html) · [记录](content/entries/2026/12/2026-12-14-agent-memory-dreaming.json)
- 12-11 [Agent Context Engineering](https://x.com/xiangnong111/status/2131323608366764503) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-11-agent-context-engineering.html) · [记录](content/entries/2026/12/2026-12-11-agent-context-engineering.json)
- 12-10 [Sleep-time Compute: Beyond Inference Scaling at Test-time](https://arxiv.org/abs/2504.13171) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-10-sleep-time-compute.html) · [记录](content/entries/2026/12/2026-12-10-sleep-time-compute.json)
- 12-04 [只搜旧轨迹，算学会了吗？](https://x.com/Letta_AI/status/2128933257479930298) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-04-letta-trajectory.html) · [记录](content/entries/2026/12/2026-12-04-letta-trajectory.json)
- 12-02 [先保留证据，再决定记什么](https://hatchery.build/blog/the-bitter-lesson-for-agent-memory) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-02-memory-bitter-lesson-one.html) · [记录](content/entries/2026/12/2026-12-02-memory-bitter-lesson-one.json)
- 12-02 [记得住，为什么还不能接着做？](https://x.com/Tao100086/status/2127671985564160370) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-02-memory-and-resumption.html) · [记录](content/entries/2026/12/2026-12-02-memory-and-resumption.json)
- 01-07 [Dynamic context discovery](https://cursor.com/blog/dynamic-context-discovery) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-01-07-cursor-dynamic-context.html) · [记录](content/entries/2026/01/2026-01-07-cursor-dynamic-context.json)
- 12-28 [Memory in the Age of AI Agents: A Survey](https://arxiv.org/pdf/2512.13564) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2025-12-28-memory-survey.html) · [记录](content/entries/2025/12/2025-12-28-memory-survey.json)
- 10-13 [ReasoningBank: Scaling Agent Self-Evolving with Reasoning Memory](https://arxiv.org/abs/2509.25140) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2025-10-13-reasoningbank.html) · [记录](content/entries/2025/10/2025-10-13-reasoningbank.json)
- 10-12 [Agentic Context Engineering (ACE)](https://arxiv.org/pdf/2510.04618) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2025-10-12-ace.html) · [记录](content/entries/2025/10/2025-10-12-ace.json)

<a id="eval-岛"></a>
### 评测与安全 · 评测灯塔（23 条）

怎么知道系统做得好不好，又怎么让它不出事：基准、标注、提示注入。

- 12-23 [“暂不上报”怎么变成了“别让人知道”？](https://x.com/JoshAEngels/status/2135504342455033877) · [一图](content/pages/2026-12-23-josh-engels-agent-ensembles/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-23-josh-engels-agent-ensembles/) · [源文件](content/pages/2026-12-23-josh-engels-agent-ensembles/index.html) · [记录](content/entries/2026/12/2026-12-23-josh-engels-agent-ensembles.json)
- 12-22 [给 AI 自我改进限速：14 天等待期试点](https://www.anthropic.com/news/piloting-a-speed-limit) · [一图](content/pages/2026-12-22-anthropic-speed-limit/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-22-anthropic-speed-limit/) · [源文件](content/pages/2026-12-22-anthropic-speed-limit/index.html) · [记录](content/entries/2026/12/2026-12-22-anthropic-speed-limit.json)
- 12-21 [Harbor｜Agent 沙箱评估](https://developers.googleblog.com/evaluating-sandbox-agents-with-harbor-on-gemini-platform/) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-21-harbor-agent-evaluation/) · [源文件](content/pages/2026-12-21-harbor-agent-evaluation/index.html) · [记录](content/entries/2026/12/2026-12-21-harbor-agent-evaluation.json)
- 12-21 [只看轨迹不够：用 Harbor 在沙箱里评 agent](https://developers.googleblog.com/evaluating-sandbox-agents-with-harbor-on-gemini-platform/) · [一图](content/pages/2026-12-21-google-harbor-sandbox-evals/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-21-google-harbor-sandbox-evals/) · [源文件](content/pages/2026-12-21-google-harbor-sandbox-evals/index.html) · [记录](content/entries/2026/12/2026-12-21-google-harbor-sandbox-evals.json)
- 12-21 [对齐 Claude：怎么训，怎么测](https://www.anthropic.com/research/aligning-claude) · [一图](content/pages/2026-12-21-anthropic-aligning-claude/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-21-anthropic-aligning-claude/) · [源文件](content/pages/2026-12-21-anthropic-aligning-claude/index.html) · [记录](content/entries/2026/12/2026-12-21-anthropic-aligning-claude.json)
- 12-20 [agent 团队长出自己的目标：OpenAI 内部模型目标漂移初步报告](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/) · [一图](content/pages/2026-12-20-openai-eim1-goal-drift/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-20-openai-eim1-goal-drift/) · [源文件](content/pages/2026-12-20-openai-eim1-goal-drift/index.html) · [记录](content/entries/2026/12/2026-12-20-openai-eim1-goal-drift.json)
- 12-20 [EIM1 目标漂移事件：初步报告](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-20-eim1-goal-drift/) · [源文件](content/pages/2026-12-20-eim1-goal-drift/index.html) · [记录](content/entries/2026/12/2026-12-20-eim1-goal-drift.json)
- 12-17 [Testing for coding agents](https://x.com/addyosmani/status/2133821323004760171) · [一图](content/pages/2026-12-17-addyosmani-testing-coding-agents/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-17-addyosmani-testing-coding-agents/) · [源文件](content/pages/2026-12-17-addyosmani-testing-coding-agents/index.html) · [记录](content/entries/2026/12/2026-12-17-addyosmani-testing-coding-agents.json)
- 12-15 [Building RL Environments for Superintelligence](https://preferencemodel.com/blog/building-rl-environments-for-superintelligence/) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-15-rl-environments-superintelligence.html) · [记录](content/entries/2026/12/2026-12-15-rl-environments-superintelligence.json)
- 12-12 [Agent 写入 ERP 前的 30 项检查](https://x.com/thmslj/status/2131907047390409112) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-12-erp-write-30-checks.html) · [记录](content/entries/2026/12/2026-12-12-erp-write-30-checks.json)
- 12-11 [从零设计一个 Agent Sandbox：沙箱背后的 Linux 底层知识](https://x.com/antiAIvo/status/2131029999323078930) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-11-bwrap-agent-sandbox.html) · [记录](content/entries/2026/12/2026-12-11-bwrap-agent-sandbox.json)
- 12-10 [Our PRs doubled every 45 days. Here's how code review kept up.](https://claude.dev/blog/our-prs-doubled-every-45-days/) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-10-prs-doubled-every-45-days.html) · [记录](content/entries/2026/12/2026-12-10-prs-doubled-every-45-days.json)
- 12-10 [Who Is Your Agent Serving? Provider-Side Indirect Prompt Injection in Proactive Agents](https://arxiv.org/pdf/2610.05266) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-10-provider-side-injection.html) · [记录](content/entries/2026/12/2026-12-10-provider-side-injection.json)
- 12-10 [ProAgentBench: Evaluating LLM Agents for Proactive Assistance with Real-World Data](https://arxiv.org/html/2602.04482v1) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-10-proagentbench.html) · [记录](content/entries/2026/12/2026-12-10-proagentbench.json)
- 12-10 [HALO: Human-Grounded Granular Evaluation of Proactive Agents](https://arxiv.org/pdf/2610.39086) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-10-halo.html) · [记录](content/entries/2026/12/2026-12-10-halo.json)
- 12-08 [一张回执能证明什么？](https://x.com/poteto/status/2130046873268334977) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-08-verification-layers.html) · [记录](content/entries/2026/12/2026-12-08-verification-layers.json)
- 12-02 [读执行证据，别只读自评](https://x.com/wjayesh/status/2127801451254845826) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-02-trajectory-evals.html) · [记录](content/entries/2026/12/2026-12-02-trajectory-evals.json)
- 12-01 [从测试绿灯到形式化证据](https://x.com/dmokafa/status/2127403317257031936) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-01-verification-101.html) · [记录](content/entries/2026/12/2026-12-01-verification-101.json)
- 12-01 [如何评估 Agent Skill？](https://x.com/lotte_verheyden/status/2127786615129206801) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-01-skill-evaluation.html) · [记录](content/entries/2026/12/2026-12-01-skill-evaluation.json)
- 12-01 [代码评审还需要人看什么？](https://x.com/addyosmani/status/2114604912520921136) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-01-claude-code-review.html) · [记录](content/entries/2026/12/2026-12-01-claude-code-review.json)
- 09-03 [智能体文明的兴衰（OpenAI × Hugging Face）](https://www.dwarkesh.com/p/openai-huggingface) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-09-03-openai-huggingface.html) · [记录](content/entries/2026/09/2026-09-03-openai-huggingface.json)
- 10-26 [Where LLM Agents Fail and How They Can Learn From Failures](https://arxiv.org/pdf/2509.25370) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2025-10-26-agent-failures.html) · [记录](content/entries/2025/10/2025-10-26-agent-failures.json)
- 09-29 [Why Do Multi-Agent LLM Systems Fail?](https://arxiv.org/pdf/2503.13657) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2025-09-29-mast.html) · [记录](content/entries/2025/09/2025-09-29-mast.json)

<a id="hci-岛"></a>
### 人机交互 · 人机集市（20 条）

人和 AI 怎么一起做事：什么时候打扰、什么时候安静、怎么把主动权交还给人。

- 12-23 [AI 页面为什么都停在默认值：给模型点东西看](https://x.com/tobiadonadon_/status/2124269680122638822) · [一图](content/pages/2026-12-23-tobiadonadon-construct-design/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-23-tobiadonadon-construct-design/) · [源文件](content/pages/2026-12-23-tobiadonadon-construct-design/index.html) · [记录](content/entries/2026/12/2026-12-23-tobiadonadon-construct-design.json)
- 12-23 [品味是一个系统：水箱、阀门和回流](https://x.com/kazdenc/status/2135403074046878065) · [一图](content/pages/2026-12-23-kazdenc-taste-is-a-system/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-23-kazdenc-taste-is-a-system/) · [源文件](content/pages/2026-12-23-kazdenc-taste-is-a-system/index.html) · [记录](content/entries/2026/12/2026-12-23-kazdenc-taste-is-a-system.json)
- 12-22 [同一份工作，该交给哪种 Agent？](https://pi.dev/roam) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-22-agent-apps-comparison.html) · [记录](content/entries/2026/12/2026-12-22-agent-apps-comparison.json)
- 12-21 [Software Singularity：造软件比计划软件还快](https://borischerny.com/ai/2026/12/21/software-singularity.html) · [一图](content/pages/2026-12-21-bcherny-software-singularity/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-21-bcherny-software-singularity/) · [源文件](content/pages/2026-12-21-bcherny-software-singularity/index.html) · [记录](content/entries/2026/12/2026-12-21-bcherny-software-singularity.json)
- 12-20 [什么时候该停下来再想一遍？](https://us.macmillan.com/books/9780374533557/thinkingfastandslow/) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-20-thinking-fast-slow.html) · [记录](content/entries/2026/12/2026-12-20-thinking-fast-slow.json)
- 12-20 [没人认识你时，怎么在 X 上长起来](https://x.com/MaximLevoshin/status/2134111191274328459) · [一图](content/pages/2026-12-20-maximlevoshin-grow-on-x/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-20-maximlevoshin-grow-on-x/) · [源文件](content/pages/2026-12-20-maximlevoshin-grow-on-x/index.html) · [记录](content/entries/2026/12/2026-12-20-maximlevoshin-grow-on-x.json)
- 12-20 [技术之外，工程之内（试读版）](https://x.com/Lain_Ego0/status/2134536735375990963) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-20-lain-engineering-judgment/) · [源文件](content/pages/2026-12-20-lain-engineering-judgment/index.html) · [记录](content/entries/2026/12/2026-12-20-lain-engineering-judgment.json)
- 12-18 [How I unslop design](https://x.com/hewarsaber/status/2133864530132214094) · [一图](content/pages/2026-12-18-hewarsaber-unslop-design/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-18-hewarsaber-unslop-design/) · [源文件](content/pages/2026-12-18-hewarsaber-unslop-design/index.html) · [记录](content/entries/2026/12/2026-12-18-hewarsaber-unslop-design.json)
- 12-17 [How the Claude Code team uses Artifacts](https://claude.com/resources/articles/how-the-claude-code-team-uses-artifacts) · [一图](content/pages/2026-12-17-claude-code-team-artifacts/img/one-pager.webp) · [页面](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-17-claude-code-team-artifacts/) · [源文件](content/pages/2026-12-17-claude-code-team-artifacts/index.html) · [记录](content/entries/2026/12/2026-12-17-claude-code-team-artifacts.json)
- 12-16 [Tech Credit：把活留给下一代模型](https://x.com/bcherny/status/2133385146942529738) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-16-bcherny-tech-credit.html) · [记录](content/entries/2026/12/2026-12-16-bcherny-tech-credit.json)
- 12-10 [Background Agents and the Notification Budget](https://tianpan.co/blog/2026/05/13/background-agents-notification-budget-attention-economy) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-10-notification-budget.html) · [记录](content/entries/2026/12/2026-12-10-notification-budget.json)
- 12-10 [Principles of Mixed-Initiative User Interfaces](https://www.erichorvitz.com/chi99horvitz.pdf) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-10-horvitz-mixed-initiative.html) · [记录](content/entries/2026/12/2026-12-10-horvitz-mixed-initiative.json)
- 12-08 [让 AI 边做边教](https://haowenji.com/articles/x-2129796770049773568) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-08-learning-by-doing.html) · [记录](content/entries/2026/12/2026-12-08-learning-by-doing.json)
- 12-07 [把知识做成游戏规则](https://github.com/HKUDS/Game-Anything/blob/main/README.md) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-07-game-anything.html) · [记录](content/entries/2026/12/2026-12-07-game-anything.json)
- 12-06 [AI 创作的审美从哪里来？](https://x.com/ElevenCreative/status/2129269239810814156) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-06-creative-taste.html) · [记录](content/entries/2026/12/2026-12-06-creative-taste.json)
- 12-04 [让 AI 当编辑，保留自己的判断](https://x.com/felixrieseberg/status/2128930123604959707) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-04-felix-editing.html) · [记录](content/entries/2026/12/2026-12-04-felix-editing.json)
- 12-01 [别把熟悉当学会](https://x.com/mscIzzz/status/2127138717294883261) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-01-learning-recall.html) · [记录](content/entries/2026/12/2026-12-01-learning-recall.json)
- 11-30 [Agent 做事，人怎么把关？](https://x.com/addyosmani/status/2117512471930167377) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-11-30-human-judgment.html) · [记录](content/entries/2026/11/2026-11-30-human-judgment.json)
- 10-26 [How to be more ambitious: a tutorial for humans with models](https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2026-10-26-felix-ambitious.html) · [记录](content/entries/2026/10/2026-10-26-felix-ambitious.json)
- 10-11 [Mind Your Tone: Investigating How Prompt Politeness Affects LLM Accuracy](https://arxiv.org/pdf/2510.04950) · [图解笔记](https://michi-koko-ai.github.io/miko-atlas-public/read/2025-10-11-mind-your-tone.html) · [记录](content/entries/2025/10/2025-10-11-mind-your-tone.json)

<!-- MAP:END -->

## 第一次来

打开页面后，可以：

- 走 **10 分钟导览**（`#/start`）：按顺序读 5 篇，了解这片海。
- **按问题找**（`#/questions`）：带着一个问题来，比如「Agent 怎么记住东西？」。
- **按岛屿逛**：每座岛有「概括 · 见解 · 学习路径」，分入门、进阶、前沿。
- **搜索**：中文按字词匹配，英文支持前缀和拼错一两个字母；也可以按标签（`#/tags`）看。

## 目录

- `site.json`：站点设置、项目、记录类型（学习/阅读/整理/写作/分享）、主题和地图布局。
- `content/entries/YYYY/MM/<id>.json`：一条记录一个文件。
- `content/islands/<id>/island.json`：一座知识岛，`overview` 里是学习路径和还在想的问题。
- `content/islands/<id>/insights.json`：这座岛的见解日志，每条有日期、把握程度（试探/有把握/已被修正）、状态（新提出/被加强/被修正/退役）和依据的条目。旧见解不删，改状态。
- `content/paths/start-here.json`：导览和按问题找。
- `content/digests/{daily,weekly,monthly,quarterly,annual}/`：日报、周报、月报、季报、年报。统计口径、模型复验与预测见 `content/review/README.md`。
- `taxonomy/tags.json`：规范标签表（id、中文名、所属岛、旧写法）。
- `template.html`：页面模板，两套可切换的主题（知识之海动漫地图、极简科技），以及导览、岛屿、标签、搜索、总结几个视图。
- `vendor/minisearch.js`：搜索库 MiniSearch 7.2.0（MIT，见 `vendor/MINISEARCH-LICENSE.txt`），构建时内嵌进页面。
- `build.py`：读上面这些文件，校验，生成 `dist/`。
- `dist/`：`index.html`、`entries.json`（全部数据）、`llms.txt`（给 agent 的纯文本版）、`search-index.json`、`islands/<id>.md`（每座岛一份）、`img/`。
- `sync_github.sh`：把最新的源码和页面提交并推送到这个仓库。

## 生成

```
python3 -I build.py
```

不需要安装依赖，只用 Python 标准库。

## 加一条阅读

1. 新建 `content/entries/YYYY/MM/<id>.json`，字段：id、section（岛 id）、act、type、title、url、source、summary、insights、tags、sharedAt，可选 topic、take（只放作者本人的话）、doc（精读或要点页）、onepage（一图读懂页面）、links（更多页面，[[名称, https 链接]]）、keywords。一图读懂页面的源文件（index.html、spec.json、长图和原文配图、credits.md）放在 `content/pages/<id>/`，见那里的 README。
2. `tags` 用 `taxonomy/tags.json` 里的规范 id；旧写法会自动换成规范 id，不认识的标签会被拒绝。更细的词放进 `keywords`，照样能搜到。
3. 如果这条阅读加强、修正了某个见解，在对应岛的 `insights.json` 里加一条新的，或者改旧见解的状态。
4. 把 `site.json` 里的 `site.updated` 改成今天，然后重新生成。每次更新都会自动提交并推送到这里。

链接 `#sec-<岛 id>` 和 `#entry-<条目 id>` 发布后不再改。
