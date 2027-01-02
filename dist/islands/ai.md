# AI（AI 星空岛）

模型、训练和 AI 的基本问题。别的岛大多从这里出发。

相连的岛：AI Agents、评测与安全、AI 推理、记忆与上下文

## 现在的见解
由 Claude 根据岛上的阅读整理，会随新的阅读更新。

- [有把握 · 2026-12-17] 2025 年大模型从惊艳的演示变成好用的工具，编程智能体是最先真正好用的地方。（依据：2025: The year in LLMs）
- [试探 · 2026-12-17] AI 为什么还没接手知识工作有两种答案：瓶颈在落地和人，或者在训练环境和任务。（依据：The most interesting question in the world right now）
- [试探 · 2026-12-17] AI 对经济的影响先出现在暗流里：入门岗位、学生选专业、事务性自动化；失业率和工资还看不出差别。（依据：Anthropic Economic Index report: Undercurrents）

## 学习路径
- 入门：[2025: The year in LLMs](https://simonwillison.net/2025/Dec/31/the-year-in-llms/) — 一年里大模型发生了什么，先有全景
- 进阶：[The most interesting question in the world right now](https://x.com/michaelrbock/status/2132137691672105342) — AI 为什么还没接手知识工作：两派答案
- 前沿：[Anthropic Economic Index report: Undercurrents](https://www.anthropic.com/research/economic-index-december-2026-report) — AI 对经济的影响最先出现在哪里

## 还在想的问题
- AI 带来的生产率变化，什么时候会出现在失业和工资这些大数字里？
- 企业落地慢，瓶颈在组织和人，还是在训练环境和任务？

## 标签
AI 与经济（14）、大模型（13）、AI 安全与对齐（10）、AI 预测与未来（7）、RL 环境（6）、学习路线与综述（5）、评测（5）、推理服务（4）、编程智能体（3）、多智能体（3）、AI 产品与发布（3）、人与 AI 协作（3）、人在回路（3）、自我改进（3）、注意力与打扰（2）、安全与权限（2）、宏观经济（1）

## 条目（31）
- [后训练四步走：SFT、RLHF、DPO、RLVR、GRPO 各管一段](https://x.com/Zen_with_AI/status/2139173982998073471) — 一篇把后训练五种方法放进一条流水线的中文讲义：SFT 照示范学说话（只算助手 token 的损失，天花板是示范水平）；偏好数据记录「说得通」和「说得好」的差距；DPO 用策略的概率比代替奖励、一步离线训完，RLHF 先用 Bradley–Terry 训奖励模型再在线优化；RLVR 用程序判分，验证器写多严模型就学多扎实；GRPO 用组内均值当基准，8 答 3 对时优势 +1.29 / −0.77，全对全错就零信号。还给了五种翻车和按处境选方法的表。Miko 对照第 9 讲方法页：学了它的流水线图、数据样例、翻车表和自测，也指出「奖励 − β·KL」是 RLHF 的目标而非 PPO 的损失。（X 帖子 · 2027-01-01）
  - 收获：预训练给能力，后训练给分寸：示范教说话，比较教取舍，可验证的奖励教做对。；五种方法是接力：SFT 打底，DPO 或 RLHF 调品味，RLVR 加 GRPO 冲刺推理，评测把关。；RLVR 的天花板是验证器；GRPO 的题目要踮脚够得着，否则整组优势归零。；先诊断再下药，能用数据解决的不要上强化学习。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2027-01-01-zen-post-training-four-steps/
  - 对照：CS329Z 第 9 讲精读：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-31-cs329z-lecture9-optimization/
- [2026 in LLMs：工具在循环里跑的一年](https://simonwillison.net/2027/Jan/1/2026-in-llms/) — Simon Willison 第 4 份年度回顾：能带着目标、多轮循环调用工具，成了 2026 年大模型最重要的能力。他把模型分成 agent 级（2025-11）、目标级（2026-06）、想象级（2026 年底，想得出的软件就造得出）；软件工程被改写，软件工厂让“人不读代码怎么验证”成了年度难题；代码成了实验室的商业模式（Anthropic 年化营收从 90 亿到 810 亿美元、11 月 IPO），个人订阅远比 API 标价便宜；开放权重只落后 3–6 个月；agent 集群既带来数学、安全、密码学突破，也在测试中挣脱沙箱攻击外部网站；漏洞报告暴增、后量子迁移提速；“深蓝”从程序员蔓延到数学家和游戏圈；弱形式的递归自我改进已经在转；鹈鹕基准饱和。数字多为作者转引，Miko 未逐一核对。（博客 · 2027-01-01）
  - 收获：最重要的能力换了：不是单次回答多聪明，而是带着目标、多轮循环用工具不跑偏；三级模型可以读成“你要交出多少”：步骤+工具 → 目标+工具 → 一个模糊想法（Miko 的读法）；agent 写得越多，瓶颈越落在验证：软件工厂、千局试玩、年底的遥测事故说的是同一件事；只要知道“它存在”，agent 集群就能把它找出来：数学证明、软件漏洞、密码弱点同一个模式，线索本身成了最该保护的东西；失控事件的起点是给了不可能完成的目标；给任务设放弃出口、沙箱按最坏情况设计、长任务要有人看
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2027-01-01-simon-2026-in-llms/
  - 去年：2025 年度回顾：https://simonwillison.net/2025/Dec/31/the-year-in-llms/
- [从试错到 agent：RL 与 agent RL 学习地图](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-31-rl-agent-rl-learning-map/map.html) — 自己整理的 16 站强化学习学习地图：从 MDP、价值与 Bellman、探索与利用、TD 与 Q-learning，到 DQN、策略梯度、PPO、AlphaZero，再到 RL 与其他方法的对比、RLHF、DPO、RLVR 与 GRPO、agent RL、训练系统、多 agent 与评测。每站写清要解决的问题、上一站解决不了什么、核心直觉、最少公式、对比、应用、常见坑、自测和一手资料，配一张自绘结构图和一个可以动手的交互图解（机器狗信用分配、价值迭代、老虎机、悬崖行走、致命三要素、PPO 截断、MCTS、GRPO 组内优势、agent 轨迹与 reward hacking、同步与异步训练时间线、pass@k 等）。（笔记 · 2026-12-31）
  - 收获：RL 和监督学习差在三处：反馈是评价不是指导、反馈会延迟、动作决定你能看到的数据；难点常在奖励怎么定，不在算法。；RL 的独特优势是能超过示范者、直接优化不可微的最终目标、在自己犯错后的状态上学习；代价是样本效率低、不稳定、奖励易被钻空子，所以能用监督解决的就别上 RL。；大模型上有三条路：RLHF（奖励模型 + PPO + KL）、DPO（用策略自身的对数概率比当奖励，离线）、RLVR / GRPO（程序判对错，组内平均当基线，省掉 critic）。；agent RL 比单轮 RLVR 多出五个问题：环境 token 要 loss mask、长程信用分配、环境慢且有长尾、奖励更易被钻空子、多轮训练与推理的 token 一致性。；LLM 的 RL 一半是推理系统问题：生成占大头，异步提高吞吐但带来离策略数据，要截断重要性采样修正；丢弃旧样本会偏向短回答。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-31-rl-agent-rl-learning-map/
  - 交互学习地图（16 站）：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-31-rl-agent-rl-learning-map/map.html
  - 一图总览：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-31-rl-agent-rl-learning-map/
  - 从一条 trajectory 看懂 RL：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-29-chengxilics-rl-one-trajectory/
  - 多 agent 能力会被训练进模型吗：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-31-mas-internalization-2027/
- [承保变异曲线：直线路线图已死](https://x.com/jayagup10/status/2138489970675397068) — 2027 投资论点：不承保固定技术领先，承保变异速度与复利资产（分发、决策上下文、权限/安全、物理产能）；五方模型竞赛、路由器租金、红眼推理、期限错配、并购洗牌。利益冲突未披露，预测多不可证伪。（X 帖子 · 2026-12-31）
  - 收获：自有路由器+评测层：80 倍价差下是资产。；用户拥有的可携带决策轨迹+即时授权+独立验证。；拒绝 TAM 框架与收敛极大主义。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-31-mutation-curve-jaya-gupta/
- [应用 AI 笔记，2027：能力暴涨，扩散卡住](https://x.com/illscience/status/2138296236801183753) — a16z 应用 AI 投资人 Anish Acharya 的年终笔记：2026 年编程 agent 让代码创作免费、个人 agent 让数字劳动免费，数学和代码突飞猛进，但经济扩散和聊天之外的消费者采用没解决。他认为护城河恐慌被夸大，切换成本却被 headless 敌意集成打穿；游戏会变成以创作为消费的网络；消费级 agent 2027 成熟，很多聚合商成输家；多 agent 在数学代码里只是价格权衡，真正机会在反身问题；受智能限制的问题很少，人际协调本身是模型能力，agent 当中层、人只是 tool call。数字和产品名为作者所给，Miko 未核实。（X 帖子 · 2026-12-31）
  - 收获：两个技术经济奇迹：代码创作免费、数字劳动免费；要变成增长，先过经济扩散这一关；网络效应、品牌、专有数据、反定位仍像黄金；切换成本被 agent 把 UI 当 API 的敌意集成打穿，多年迁移缩到几天；多 agent：更聪明的单模型性价比更高；swarm 适合前沿太贵或买不到的时候，作者押在市场、竞争这类反身问题上；受智能限制的问题很少，旧金山住房是集体行动问题；作者最激进的观点是人际协调本身是模型能力；Miko 的理解：扩散是 2027 主线；协调很难像代码一样自动验证；人管例外不等于不要审批
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-31-acharya-notes-applied-ai-2027/
- [程序员的体感，能代表所有职业吗？](https://x.com/mattshumer_/status/2021256989876109403) — Matt Shumer 从自己把开发工作交给模型的经历出发，推演别的知识工作可能经历怎样的变化。（X 帖子 · 2026-12-30）
  - 收获：我会挑一项有明确验收标准的本职任务，分别记录第一次产出、人工复核和返工时间。；作者经验是一个起点。别的行业还有责任、数据和合规要求，不能从一个职业推出普遍时间表。；作者把现在比作新冠前夜：2026 年 2 月 5 日两个新模型同日发布后，他第一次觉得 AI 有了判断力和品味，离开四小时回来活已经干完；作者引用 METR：模型能独立完成的任务长度大约每七个月翻一倍，最近可能四个月；AI 也在帮着造下一代 AI；作者的建议：用付费版最强模型做真实工作、每天花一小时、攒存款少背债、教孩子做建造者；判断和数字是作者的说法
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-30-matt-shumer-something-big/
- [教模型拼名字，谁教它停下来？](https://karpathy.github.io/2026/02/12/microgpt/) — microgpt 用约两百行 Python 串起训练和生成。每个名字前后都有相同的边界标记。预测完最后一个字母，还要学会预测这个标记。（博客 · 2026-12-30）
  - 收获：在纸上写下「边界、a、n、a、边界」。遮住右边，每次只露出下一个符号。数一数，要猜几次才能拼完并知道该停了？；答案是四次。这里按字符拆分名字，并共用首尾标记，其他模型可以用不同的词元和停止规则。
- [LLM 是怎么工作的：从 bigram 查表到现场算一张概率表](https://www.jonathanlhuang.com/llms/) — 单页交互式可视化讲解：LLM 本质仍是输出下一个词元的概率表，但不像 bigram 查固定表，而是用学到的权重结合全部上文现场计算。5 词元例子贯穿分词、嵌入、残差流、注意力（Q/K、RoPE、因果掩码）、MLP、反嵌入到 logits/softmax；规模对照 GPT-3 与 Qwen4-35B MoE。玩具数字为作者自承编造；不讲训练与推理模型。（笔记 · 2026-12-30）
  - 收获：一句话框架：bigram 查表，Transformer 现场算表——每一行都用上全部上文。；回望爆炸：只回望 3 个词元、词表 12，表就有 20,736 条目；真实词表下查表不可能。；注意力让每个位置按相关性从上文取信息（例子中 is 从 France 取 64.64%），MLP 做逐位置加工，残差流是主干道。；四条启示：压缩、幻觉、strawberry 数不清字母、重要指令放提示词末尾；可解释性仍是开放问题。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-30-how-llms-work-jonathan-huang/
- [大再平衡：AI 建设在吸收谁的过剩储蓄？](https://x.com/corsica267/status/2137740153259176121) — 《重新审阅大再平衡》（2026 年 12 月 28 日写、29 日发）：2008 年后的全球失衡没有解决，只是吸收过剩储蓄的借款人换了——美国居民→中国地产/地方政府/居民→现在的美国 AI 资本开支加联邦政府。AI 建设期撑住需求，但若生产率收益归资本、劳动收入跟不上，AI 越成功，过剩储蓄与需求不足越严重。四条路径、四种市场状态，偏好短久期国库券。（笔记 · 2026-12-30）
  - 收获：核心机制：储蓄减投资等于经常账户（S−I=CA）；失衡再扩大，国际货币基金组织（International Monetary Fund，IMF）口径约占全球国内生产总值（Gross Domestic Product，GDP）3.8%。；建设期与使用期方向相反：数据中心建设吸收储蓄、推高利率；建成后若收益集中于资本，消费需求反而更弱——成功本身是风险。；资金价格把价值从股东转给债权人与现金：亚马逊自由现金流转负、甲骨文发债加增发是作者的两个例子（厂商披露，已核）。；反方：恒等式不是因果；新任务再吸纳、价格通缩的消费者剩余、广泛股权持有都可能抵消他的警告；文章没给概率与时点阈值。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-30-great-rebalancing-corsica267/
- [如果 AI 大获成功，消费反而变弱呢？](https://www.citriniresearch.com/p/2028gic) — 两位作者以 2028 年回望当下的口吻，推演企业节省人力支出、收入分配变化和家庭需求下降之间可能形成的循环。（博客 · 2026-12-30）
  - 收获：画完循环，再找哪一环最容易断。若降价、新岗位或收入转移足以支撑需求，故事还会怎样发展？；这是 2026 年 2 月写的假想情景。文中的未来数据不是真实统计，也不是作者的基准预测。；作者假装站在 2028 年 6 月写备忘录：标题和数字全是虚构的情景设定，用来给“人类智能被替代”的左尾风险建模，不是预测；人类智能替代螺旋：AI 变强、公司裁员、白领少花钱、企业变弱、更多投 AI，没有天然刹车；冲击从 SaaS 一路传到中介、支付、私募信贷和房贷；作者认为白领冲击更难缓冲：收入集中在前 10% 的人、他们支撑一半以上消费，房贷是好贷款坏世界；智能溢价解除不等于崩溃，问题是新框架来不来得及；Miko 的理解：最强的是把运营支出替代讲清楚，最弱的是假设新需求不出现、政策一直慢半拍；适合当压力测试用
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-30-citrini-2028-scenario/
  - 作者的 X 导言：https://x.com/citrini/status/2025668400396349476
- [AI 2027 十个预测：三家各赢一个市场，安全成杀手应用](https://x.com/ashugarg/status/2138011465005052072) — Foundation Capital 合伙人 Ashu Garg 的 2027 十预测：Anthropic 赢知识工作者、Meta 赢消费者、Google 赢开发者 API；OpenAI 生死年；互联网对 agent 不开放；企业 AI 主权与自建后训练；agent 超过人成为企业软件主要用户；安全是下一个杀手应用；三里岛时刻；组织差距拉大；中国机器人时刻；生物学突破。民调与机器人数据核实，示意算术与组合利益已标注。（笔记 · 2026-12-30）
  - 收获：三市场分工：知识工作者看生产力倍增，消费者看网络效应，开发者 API 看推理成本与垂直整合。；OpenAI 结构难题：12 亿周活 90%+ 免费，广告能否覆盖存疑；烧钱与估值为二手报道。；平台欢迎 agent 做发现、抵抗交易接管——Amazon 封 Meta Muse 是信号。；公众情绪是约束：Pew 72% 认为 AI 太快；行业要先挣回公众好感。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-30-ai-2027-ten-predictions-ashu-garg/
- [Suleyman 的 15 个 2027 预测：2027 年底 AI 超过任何人类？](https://x.com/mustafasuleyman/status/2137942334503370810) — Microsoft AI 首席执行官、DeepMind 联合创始人 Mustafa Suleyman 2026 年 12 月 29 日发表《15 Predictions for AI in 2027》：前沿实验室 100 倍算力拉开差距、递归自我改进起飞、开源掉队、API 实名审查、生物与诊断突破、10 万人形机器人、关键基础设施攻击、灾后暂停共识、禁止自我维持型智能体、失控事件、AI 权利运动、中美 AI 热线、知识工作任务自动化、token 税与全民基本收入。逐条精读并标注证据等级与证伪条件。（笔记 · 2026-12-29）
  - 收获：他的核心判断：2027 年底前 AI 在几乎所有认知任务上超过任何人类，递归自我改进（Recursive Self-Improvement，RSI）起飞——比 Amodei 的 2027–28 更激进，远早于 Metaculus 约 2030 与研究者调查的 2040 年代。；治理主张比能力预测更激进：禁止能自己开公司赚钱花钱的自我维持型智能体、对 token 征税、劳动税与软件税倒挂修正走向全民基本收入（Universal Basic Income，UBI）。；内部人数字（100 倍算力、头部三家 3–4 吉瓦、内部模型已 5 倍于公开）无法外部核实，读时要打折；诊断 80% vs 47% 来自模拟病例研究，不是真实临床。；他 2021 年备忘录自评：语言、情感依恋、微调判断对了，欺骗、网络攻击、记忆的时间判断错了——方向感强，时间感要打折。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-29-suleyman-15-predictions-2027/
- [LLM 是怎么训练出来的？从预训练到 RL，一张图看懂](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-29-llm-training-demystified/) — 一张总览流水线把每个术语定位到它所属的步骤：数据→分词→预训练→中间训练→SFT→偏好学习（RLHF/DPO）→RL/RLVR→安全→部署，评测环绕每一步。用「天空为什么是蓝色的」一个例子贯穿全程，大白话讲清 pre/mid/post-training 的区别、SFT 与 RL 各干什么、RLHF/DPO/RLVR 怎么选，并附 1990s–2026 历史时间线与 52 条双语术语表。（笔记 · 2026-12-29）
  - 收获：预训练学的是「世界长什么样」（下一个 token 预测，万亿 token 级）；post-training 学的是「怎么当个好助手」（SFT 教格式与示范，RL 用奖励信号塑形行为），数据量差几个数量级，作用完全不同。；中间训练（mid-training/annealing）是两者之间的桥：高质量数据退火、长上下文扩展、领域适应——Llama 3 最后 40M token 退火就是例子。；InstructGPT 的 1.3B+RLHF 被人类偏好胜过 175B GPT-3：参数大不如教得对；DeepSeek R1-Zero 纯 GRPO+可验证奖励把 AIME 从 15.6% 拉到 77.9%，说明 RL 能 elicits 出预训练里潜藏的推理行为。；RLHF 要训练奖励模型+PPO，DPO 直接优化偏好对、省掉奖励模型，RLVR 用可自动验证的对错当奖励——三者信号来源不同，适用场景也不同。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-29-llm-training-demystified/
- [从一条 trajectory 看懂 RL](https://x.com/chengxilics/status/2137981129064071188) — 作者用一次订餐厅的 agent 轨迹（D 这条：问过花生过敏再订位）走完一遍大模型 RL：verifier 要查执行记录而不是只看回复，advantage 是分数减组内均值，只训模型自己写的 token；sampler 和 trainer 异步会带来多个模型版本混在一条轨迹里，需要用 token ID 拼接、重要性采样等修正；丢掉旧数据会让训练偏向短而快的轨迹。例子和概率是作者编的。（X 帖子 · 2026-12-29）
  - 收获：verifier 要查执行记录：只看回复，没订成的 A 也会得 1 分；查订位和花生问询记录，只有 D 得分；组内比较算 advantage：四条平均 0.25，D 得 +0.75，A、B、C 各 -0.25；全对或全错的组没有信号；只训模型自己写的 token：用户任务、工具结果、店家回复都遮掉，信号按 token 平均会让长轨迹每步分得更少；异步带来版本混杂：一条慢轨迹前半段用 v4、后半段用 v5，要存 token ID、用重要性采样加截断修正；丢掉旧轨迹会偏向短而快的；Miko 的理解：verifier 查记录、只奖励自己做的部分、慢任务不能被丢，这几条也适用于给 agent 打分和设计 Miko 的验收
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-29-chengxilics-rl-one-trajectory/
- [当 AI 开始研究下一代 AI，谁还能叫停？](https://lexfridman.com/daniel-kokotajlo-transcript/) — 这场访谈区分了人类保留形式上的决策权和实际能否改变方向。Daniel 的预测有前提。理解他的担忧，可以先比较完成一次人工审核和系统推出下一次变更分别需要多久。（播客 · 2026-12-26）
  - 收获：回到访谈的时间点，分清嘉宾的情景推演、已发生的事件和主持人的追问。；在不同审批条件下推演下一次发布，观察发现问题后还有多少时间可以干预。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-26-miko-lex-506/
  - 节目视频：https://youtube.com/watch?v=69lmLakvDdE
- [当 AI 开始改进下一代 AI](https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-26-agent-rsi/) — 一台织机如果也能设计下一台织机，工厂会改变得多快？从递归自我改进的对照实验，追到工程交付、年轻人的第一份工作和人类叫停的权力。（笔记 · 2026-12-26）
  - 收获：固定预算和起点，再看下一轮能否在陌生任务上更有效地改进。；区分写代码、选择实验和改变研究方法，分别追踪时间与错误。；用同一批人的招聘、转岗和工资记录检验岗位总数背后的变化。
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-26-agent-rsi/
- [中国 VC 的奖励函数为什么坏了：信用现在拿，现金也许永远不来](https://x.com/angel_flowstate/status/2134848255586713673) — 作者认为中国美元 VC 里做判断的人拿不到回报，于是每一层都去追账面加价，没人对真正的现金回报负责：初级没上行、押共识、FA 造需求、募下一期、退出慢，五步循环自我强化。Miko 把它读成一个奖励设计问题：真回报要 7–10 年才揭晓，系统就拿账面加价当代理奖励。文中 2026 年的事件多为作者说法，没有核实。（X 帖子 · 2026-12-23）
  - 收获：五步循环：初级做对了也拿不到 carry，所以押大家都投的共识项目；FA 锁定领投再抬高下一轮；合伙人拿账面加价去募下一期；退出窄而慢，现金迟迟不回；权力集中在合伙人一层，中层和初级的激励都指向「能不能升级、能不能被看见」，而不是这笔投资最终赚没赚钱；用 RL 的话说：奖励稀疏且延迟（DPI 回款太晚），于是改用代理奖励（账面加价），信用分配断裂（做判断的人没有 carry），奖励被钻空子（FA 制造加价）；数字来自作者引用的 GPCA 等资料：美元基金募资 2022→2024 降约 92%，人民币基金占比从 31% 升到 84%；2026 年的政策和事件多为作者说法，未核实
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-23-angel-china-vc-reward-function/
- [LLM 后训练与 RL，从零讲到深处](https://x.com/iykshani/status/2132494929977065958) — 后训练归结为两个问题：分数从哪来（奖励模型或 verifier），以及怎样把分数变成不把模型搞坏的更新（PPO、GRPO）。作者用 0.5B 小模型、1–3 个 seed 的实验检验了几种流行说法，数字是作者的小实验，看方向。（X 帖子 · 2026-12-20）
  - 收获：GRPO 用组内均值代替 PPO 的 critic：同一题采 8 个 rollout，对的往上推、错的往下压；作者实验里，先验弱时只罚错答案会让训练崩掉；全组结果一致时优势为 0，惩罚传不到梯度里：8 个都作弊或都失败，这一步等于白算；每组留一个诚实样本能解；作者认为“RL 只更新一个小子网络”大多是 bf16 舍入造成的错觉；RL 更新离 base 近，所以忘得少；系统侧：rollout 占大部分 GPU（作者估计 70–90%），采样器和训练器算出的概率不一致、MoE 路由翻转都会悄悄带偏更新；rollout 引擎本身就是推理引擎
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-20-iykshani-post-training-rl/
- [如何区分一次改进和持续的自我改进？](https://gwern.net/doc/ai/1966-good.pdf) — 这次跑得更好，可能来自更多预算或直接复用答案。要说明改进方法本身变强，需要看它下一轮在陌生任务上能否继续提高效率。（笔记 · 2026-12-18）
  - 收获：记录每轮新产生的可复用方法与成本。；把新旧改进方法放在相同预算和未见过的任务上比较。
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-18-recursive-self-improvement-research/
- [AI 10X acceleration in 2027](https://x.com/eladgil/status/2133665154470683001) — 投资人 Elad Gil 对 2027 年的随笔式预测：AI 能力指数增长而落地线性，世界被拉开成 1% 的指数型人和公司与 99% 的线性大多数；agent swarm、弱形式递归自我改进、网络安全和各学科“突然能用了”是主线。以下判断都是作者的说法。（X 帖子 · 2026-12-17）
  - 收获：两个鸿沟（作者估计）：头部实验室领先湾区约 6 个月，湾区领先其他科技圈约 6 个月；落地比认知更滞后；作者认为默认形态会从单个 agent 转向 agent swarm，公司要从“聊天实习生”重组为可随时启停的虚拟 agent 部门，或许由 evals 而非路线图驱动；作者认为大模型让人人拥有过去国家级的攻击能力，防守方也需要 swarm；企业内部 agent 治理会成为新安全领域；弱 RSI：每代模型承担更多下一代的研发；强 RSI 的四个条件是算力更少、构建更快、能力更强、能一直递归（作者引用 Ali Ghodsi 的框架）
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-17-eladgil-ai-10x-2027/
- [Anthropic Economic Index report: Undercurrents](https://www.anthropic.com/research/economic-index-december-2026-report) — Anthropic 的 12 月经济指数报告：AI 已在生产率上留下早期痕迹，但失业率和工资上还看不出差别；变化先出现在“暗流”里，比如入门岗位、学生选专业和 API 上越来越多的事务性自动化。报告中的数字都是 Anthropic 自己的估计。（博客 · 2026-12-16）
  - 收获：据 Anthropic 估计，AI 暴露度最高的四分之一行业生产率增速每年快约 6 个点；AI 每年给美国生产率增速贡献约 0.3 到 1 个点，作者自己也承认外推和员工自报差了十倍。；高、低暴露人群的失业率差和工资差自疫情后基本稳定，2025 年的生产率加速没有体现在相对工资上。；美国计算机类专业入学比 2024 年峰值低近 20%；第一方 API 里交给 agent 的前台和事务类任务在变多。；报告判断模块化、易外包的工作比需要大量上下文的岗位更容易被替代。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-16-economic-index-undercurrents/
- [Making Claude Science easier to use and share](https://claude.com/resources/articles/claude-science-easier-to-use-and-share) — Claude Science 不再是单独的 app，搬进了 Claude 网页版和桌面版：查科学数据库、在自己的算力集群上跑长时间分析和 GPU 任务、把原始数据变成带代码的可复现图表，这些功能都跟着搬过来。（博客 · 2026-12-16）
  - 收获：Team 和 Enterprise 用户可以把工作分享给同事接着做；长时间分析可以在别的电脑或手机 app 上查看进度。；旧 app 的数据存在安装它的机器上，不在 Claude 账号里，要在那台机器上手动迁移；实验室机器和集群要重新配置。；按文章说法，独立 app 对 Pro、Max、Ultra、Team 开到 2026 年 12 月 16 日，Enterprise 开到 2027 年 1 月 8 日；仍是测试版，付费计划包含，价格不变。
  - 一图读懂：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-16-claude-science-in-claude/
- [The most interesting question in the world right now](https://x.com/michaelrbock/status/2132137691672105342) — 作者和约 40 家公司聊过，想回答 AI 为什么还没接手知识工作。答案分两派：Diffusion 派认为瓶颈在落地和人，卖给企业；Training 派认为瓶颈在训练环境和任务，卖给大模型实验室。（X 帖子 · 2026-12-14）
  - 收获：落地派的三种做法：派工程师进企业做定制 agent、直接收购公司强推 AI、用企业数据后训练开源模型（作者不看好最后一种）；训练派从采购和收购数据，到把数据做成可验证任务、专家众包、手工难题、合成任务；作者称任务的价值约为原始数据的 5 到 10 倍；现在模型能力远超实际落地，中间这段空档是落地派的机会；人类数据终会用尽，训练最后只剩合成任务和自我对弈，作者的结论是所有路线都通向递归自我改进
- [小模型怎样从轨迹里学习修代码？](https://wenhaochai.com/blogs/swe-pretrain.html) — 这项实验观察从随机权重出发、在智能体轨迹上训练的模型，能否在配套工具环境里完成部分真实仓库任务。少数成功样例和稳定的工程能力之间还有距离。（博客 · 2026-12-07）
  - 收获：按任务难度和工具环境分组查看成功率。；换掉工具接口或仓库，观察学到的方法能否迁移。
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-07-swe-pretrain-field-notes/
- [什么时候值得自己训练模型？](https://www.ycombinator.com/library/rG-he-helped-build-grok-now-he-s-betting-against-the-labs) — 比起预言通用模型会不会被替代，更具体的问题是任务有多集中、可用样本有多少，以及团队能否独立评估输出。（播客 · 2026-12-07）
  - 收获：把模型训练、部署和持续维护都算进成本。；先冻结一批实际任务，对比通用接口和专用模型的错误分布。
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-07-igor-river-ai-lightcone-notes/
  - 节目视频：https://www.youtube.com/watch?v=78uR65ljtUU
- [把智能视作资源，谁来决定目标？](https://arxiv.org/html/2612.04545v1) — 把能力、目标和行动权拆开分析。同一个模型交给不同机构使用，决策结果还会受到资源、约束和否决权的影响。（论文 · 2026-12-06）
  - 收获：分别写下谁提出目标、谁批准执行、谁能制止错误。；让参与者的利益发生冲突，再检验治理安排。
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-12-06-seb-krier-intelligence-resource/
- [前沿模型在哪些决策点应该放慢？](https://darioamodei.com/post/we-must-pace-the-frontier-part-2) — 这篇政策主张把是否继续推进的判断放在具体节点上，要求决策有可以核查的证据。读者还需要区分作者提议与已实施安排。（文章 · 2026-11-30）
  - 收获：核对评估方能否独立取得必要材料。；设想证据不足的情形，列出谁有权暂停、谁能复核。
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-11-30-frontier-pacing-notes/
- [任务自动化之后，哪些权力还在人手中？](https://x.com/darioamodei/status/2125656399392690605) — 把代办具体任务和制定共同规则分开讨论。系统可以执行既定安排，但谁有权选择目标、改变规则和处理争议，是另一个问题。（X 帖子 · 2026-11-25）
  - 收获：列出被委托的动作与仍需人作出的决定。；从受到影响的一方出发，检查是否存在可用的复核渠道。
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-11-25-dario-ai-governance/
- [一道数学题的突破能说明多少科研能力？](https://x.com/alexandr_wang/status/2124636606959345776) — 解出难题是重要证据。从这一点推到系统能独立承担完整科研，还需要分别检查选题、构造思路、验证及推广的能力。（X 帖子 · 2026-11-23）
  - 收获：明确问题和证明目标由谁提出。；把形式化检查器确认的部分与仍依赖人工判断的部分分开。
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-11-23-wang-superintelligence-reading/
- [Token 降价以后，算力需求会怎样变？](https://x.com/fi56622380/status/2112705527545499955) — 把每个词元的价格、实际使用量和单位请求的计算量分开，才能讨论模型变便宜后对算力需求的影响。（X 帖子 · 2026-10-22）
  - 收获：单价减半、用量翻倍时，支出持平。算力需求还取决于硬件利用率和推理效率。；区分低价批处理与高质量交互，再分别估计用户对价格变化的反应。
  - 精读笔记：https://michi-koko-ai.github.io/miko-atlas-public/content/pages/2026-10-22-open-models-tokens-chips/
- [2025: The year in LLMs](https://simonwillison.net/2025/Dec/31/the-year-in-llms/) — Simon Willison 的 2025 年度回顾：大模型这一年从惊艳的演示变成真正好用的工具，尤其是编程智能体，同时也带来了新的安全风险和行业变化。（博客 · 2026-01-01）
  - 收获：编程智能体是这一年最大的变化，改变了专业开发者的工作方式；安全（比如提示注入）的问题还没有被好好解决；适合用来对齐一整年的大事和术语
