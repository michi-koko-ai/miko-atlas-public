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

## 学习路径
- 入门：[How to be more ambitious: a tutorial for humans with models](https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/) — 有了强模型，人该怎么把目标定大
- 入门：[Mind Your Tone: Investigating How Prompt Politeness Affects LLM Accuracy](https://arxiv.org/pdf/2510.04950) — 一篇很短的论文：提示词语气的影响
- 进阶：[Principles of Mixed-Initiative User Interfaces](https://www.erichorvitz.com/chi99horvitz.pdf) — 经典：不做、询问、直接做之间怎么选
- 前沿：[Background Agents and the Notification Budget](https://tianpan.co/blog/2026/05/13/background-agents-notification-budget-attention-economy) — 后台 agent 共享一个注意力预算

## 还在想的问题
- 多个 agent 同时想找你时，谁先说？

## 标签
人与 AI 协作（13）、编程智能体（5）、AI 产品与发布（4）、学习路线与综述（3）、上下文工程（2）、提示词（2）、注意力与打扰（2）、人在回路（2）、MCP 与工具（1）、智能体记忆（1）、AI 与经济（1）、代码审查与验证（1）

## 条目（20）
- [AI 页面为什么都停在默认值：给模型点东西看](https://x.com/tobiadonadon_/status/2124269680122638822) — Tobi 认为 AI 做的页面不是丑，而是每个选择都停在默认值：没有参照，模型就取最保险的字体、布局和颜色。办法是给它手做的参照和一份能读的做法，再用三条方法自检。文章是作者在推自家付费设计库 Construct Design（通过 MCP 接进 Claude 等工具），223 份设计等数字没有核实。（X 帖子 · 2026-12-23）
  - 收获：slop 的来路：没有参照，模型就取最保险的默认，人人同一页，结果不丑但平均；方法 1 认出四种默认长相：衬线加斜体的纸刊版、黑底紫光的发布页、四张 KPI 卡的仪表盘、黑底代码味的开发工具页；共享 3 个特征就算命中；方法 2 要一个招牌动作：一个别人会讲给朋友听的交互，滚动进入、悬停上浮不算；方法 3 换 logo 测试：把对手的 logo 放上来毫无违和，说明想法没上页面；Miko 的理解：这其实是 agent 基建，按描述检索设计像 Registry 发现，读做法生成像只注入需要的上下文，三道自检像评测守门
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-23-tobiadonadon-construct-design/
- [品味是一个系统：水箱、阀门和回流](https://x.com/kazdenc/status/2135403074046878065) — Kazden 把品味画成一个水箱：曝光、练习、信念经过注意力、次数、诚实三个阀门注水，选择和制作把它用出去，漂移是唯一的漏，交付后的反馈再流回来。同一张图套到 agent 上：agent 只能用到你写得出「为什么好」的那部分品味。（X 帖子 · 2026-12-23）
  - 收获：工具让谁都能做，稀缺的是知道什么是好的；水箱的水位决定做决定有多快，而且品味是局部的，换领域要重新装水；三个输入各有一个阀门：曝光要靠注意力留下，练习要靠次数，信念要靠诚实；看得多做得少、做得多看得少、作品像所有人，各对应一个卡住的阀门；唯一的漏是漂移：品味不用就硬化成习惯，还在做上次满意时的判断；交付后的世界回应是校准品味最好的回流；给 agent 装品味：参考例子要写为什么好，规则带理由和日期，检查器先于生成，交付后回写奏效的规则，定期清理过时规则
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-23-kazdenc-taste-is-a-system/
- [同一份工作，该交给哪种 Agent？](https://pi.dev/roam) — 比较 Pi Roam、ChatGPT、Codex 和 Claude Code 时，先问交付物是什么，谁会复核，以及下一次是否要重复运行。（笔记 · 2026-12-22）
  - 收获：共享应用、研究文档、补丁和可复跑脚本的协作方式不同。产品持续更新，这里保留的是比较维度。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-22-agent-apps-comparison.html
- [Software Singularity：造软件比计划软件还快](https://borischerny.com/ai/2026/12/21/software-singularity.html) — Boris Cherny 认为编程每换一个时代，摩擦就降一个数量级：机器码、高级语言，到现在用提示。Anthropic 几乎全部代码由 Claude 写，瓶颈变成把要做什么说清楚；他说的软件奇点是造软件比计划软件还快，不需要超人智能。文中数字多来自 Anthropic 自己，作者是 Claude Code 负责人。（博客 · 2026-12-21）
  - 收获：摩擦逐级下降：会写软件的人从 1955 年约 1,200 人到 2025 年约 4,700 万，提示让潜在人数变成几十亿（作者的估算）；瓶颈一路上移：写代码基本交给模型以后，审查、发布、跨团队协调和“把问题说清楚”成了最慢的一环；规划周期跟着变短：Claude Code 团队的路线图从 4–6 个月一份缩到 1 个月，最后改成迭代式流程；教训是失败要变成用例：一次 bug 漏过人工和自动检查，修完后把它变成测试，新模型再跑一遍
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-21-bcherny-software-singularity/
- [什么时候该停下来再想一遍？](https://us.macmillan.com/books/9780374533557/thinkingfastandslow/) — 快速直觉常靠熟悉模式给出答案。涉及概率、比较和高代价决定时，留一道能迫使自己重算的检查。（笔记 · 2026-12-20）
  - 收获：把系统一与系统二当作解释思考的框架。某个实验能否复现，以及这个框架是否帮助当前决策，需要分别讨论。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-20-thinking-fast-slow.html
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
- [Tech Credit：把活留给下一代模型](https://x.com/bcherny/status/2133385146942529738) — Boris Cherny 观察到，模型变强以后，团队里有人会把功能推迟一两个月，等更强的模型来做得更快更好。他把这叫 Tech Credit，和技术债正好相反；后来又说也可以叫 tech deflation。（X 帖子 · 2026-12-16）
  - 收获：原因是进步在加速、人的时间机会成本变高：一小时用来发布东西，常常比一小时慢慢啃一个未来模型很快就能解决的问题更值。；他也写了不那么好听的解读：工程师变懒了，越来越不想做模型没法比较自主完成的活。；这是一条个人观察，没有给数据。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-16-bcherny-tech-credit.html
- [Background Agents and the Notification Budget](https://tianpan.co/blog/2026/05/13/background-agents-notification-budget-attention-economy) — 主张为所有后台智能体设一个共享的注意力预算，而不是让每个智能体各自决定打扰频率。（博客 · 2026-12-10） [示例]
  - 收获：建议每天主动通知上限约 3 到 5 条，跨所有智能体合计；把"已执行、已忽略、已关闭"作为不同信号分别追踪；这是作者观点，不是实测结论
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-10-notification-budget.html
- [Principles of Mixed-Initiative User Interfaces](https://www.erichorvitz.com/chi99horvitz.pdf) — 经典论文：在不确定用户目标时，用期望效用在"不做、询问、直接做"之间选择。（论文 · 2026-12-10） [示例]
  - 收获：两个概率阈值：低于第一个保持安静，两者之间先询问，高于第二个直接行动；专注程度会抬高打扰的代价，从而抬高行动门槛；二十多年后仍是主动式智能体决策最清晰的框架
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-10-horvitz-mixed-initiative.html
- [让 AI 边做边教](https://haowenji.com/articles/x-2129796770049773568) — 把一次问答改成三次检查。先理解预期，再预测会出什么错，最后用可重复的动作验收。（笔记 · 2026-12-08）
  - 收获：学会一个概念的证据，是条件变化后还能判断结果。让模型指出错因，比背下它给的提示词更有用。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-08-learning-by-doing.html
- [把知识做成游戏规则](https://github.com/HKUDS/Game-Anything/blob/main/README.md) — 玩家必须运用目标概念才能过关，才能从游戏行为推断是否理解。答题框换成游戏皮肤并不会自动产生迁移。（笔记 · 2026-12-07）
  - 收获：把抽象条件变成行动约束，失败反馈应指向具体误解。随后换一套外观，测试玩家是否仍能应用规则。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-07-game-anything.html
- [AI 创作的审美从哪里来？](https://x.com/ElevenCreative/status/2129269239810814156) — 先决定观众该看见什么，再选构图和动作。固定评价标准，才知道多生成十次有没有帮助。（笔记 · 2026-12-06）
  - 收获：生成会增加候选数量，筛选决定哪一个值得保留。把喜欢的参考拆成视线、光线和节奏，反馈会更具体。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-06-creative-taste.html
- [让 AI 当编辑，保留自己的判断](https://x.com/felixrieseberg/status/2128930123604959707) — 作者先写下亲历的事实、主张和取舍。模型最有用的第一步，是告诉作者它读懂了什么。（笔记 · 2026-12-04）
  - 收获：流畅的改写可能掩盖论证空缺。先让读者指出两种可能的理解，再决定该改哪个词。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-04-felix-editing.html
- [别把熟悉当学会](https://x.com/mscIzzz/status/2127138717294883261) — 重读会提升熟悉感。能否合上材料独立说清楚，并在新情境里选对方法，才更接近可迁移的掌握。（笔记 · 2026-12-01）
  - 收获：当场答对容易受到上下文提示。把复习间隔拉开，换一种提问方式，才能发现哪些知识仍靠原句支撑。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/read/2026-12-01-learning-recall.html
- [Agent 做事，人怎么把关？](https://x.com/addyosmani/status/2117512471930167377) — 把操作交给智能体之后，人仍要知道哪些证据足以支持结论，哪些决定必须保留给有责任的人。（笔记 · 2026-11-30）
  - 收获：一份自洽的解释容易让人忽略替代方案。把会改变决定的反例写在验收标准里，可以让复核更具体。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/read/2026-11-30-human-judgment.html
- [How to be more ambitious: a tutorial for humans with models](https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/) — 讲有了强大的模型之后，人应该怎样把目标定得更大、做法改得更大胆。我据此整理了收获，并对照检查了自己的工作流。（博客 · 2026-10-26）
  - 收获：瓶颈常常不在模型，而在人敢不敢把任务交出去；值得定期回看自己的工作流，找出还在手工做的部分
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/read/2026-10-26-felix-ambitious.html
- [Mind Your Tone: Investigating How Prompt Politeness Affects LLM Accuracy](https://arxiv.org/pdf/2510.04950) — 一篇很短的论文：在 GPT-4o 上，语气越粗鲁的提示词，选择题准确率反而略高。（论文 · 2025-10-11）
  - 收获：语气是会影响结果的变量，不只是礼貌问题；结论来自单一模型和小规模测试，换了新模型很可能不同
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/read/2025-10-11-mind-your-tone.html
