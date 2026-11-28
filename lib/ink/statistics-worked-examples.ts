type WorkedExample = {
  title: string;
  prompt: string;
  steps: readonly [string, ...string[]];
};

export const statisticsWorkedExamples: Readonly<Record<string, WorkedExample>> = {
  // Week 1
  data: {
    title: "A campus commute survey",
    prompt: "A university surveys 80 of its 2,000 first-year students. It records each student’s main travel mode and travel time in minutes. Identify the population, sample, and variable types.",
    steps: [
      "研究对象是全校这 2,000 位大一学生，所以他们构成 **population**。实际回答的 80 位构成 **sample**，每条观测记录对应一位学生。",
      "Travel mode（bus、bike 等）记录类别，是 **categorical**。Travel time 记录可测量的时长，是 **quantitative**。即便记录时四舍五入到整数，时长本身仍视为 **continuous**。",
    ],
  },
  displays: {
    title: "Compare bins of different widths",
    prompt: "A histogram uses the intervals $[0,5)$ and $[5,15)$ minutes. Each contains 10 observations. Find the frequency-density heights and explain what the bar areas represent.",
    steps: [
      "先算宽度。两组分别宽 5 和 10 分钟。**Frequency density** 是 frequency 除以区间宽度，所以两条柱分别高 $10/5=2$ 和 $10/10=1$。",
      "高度不同，但 area 分别是 $2(5)=10$ 和 $1(10)=10$，恰好还原每组的 frequency。柱宽不同时，比较面积才能知道哪组观测更多。",
    ],
  },
  centre: {
    title: "One unusually long commute",
    prompt: "Four commutes take 8, 10, 12, and 14 minutes. Find the mean and median, then see how both change when a fifth commute of 46 minutes is added.",
    steps: [
      "原先 **mean** 为 $(8+10+12+14)/4=11$。排序后在中间的是 10 和 12，所以 **median** 为 $(10+12)/2=11$。",
      "加入 46 后，mean 为 $(44+46)/5=18$。五个数排序的第 3 个是 12，所以 median 为 12。额外的 46 整个进入 mean 的分子，对 median 的影响来自排序位置的变化。",
    ],
  },
  quantiles: {
    title: "Find the middle spread",
    prompt: "For the sorted observations 2, 4, 6, 8, 10, 12, 14, 30, use the median-of-halves convention to find $Q_1$, $Q_3$, and the IQR. Apply the 1.5 IQR rule.",
    steps: [
      "下半组为 2、4、6、8，中间两数平均得 $Q_1=5$。上半组为 10、12、14、30，中间两数平均得 $Q_3=13$。**IQR** 为 $13-5=8$。",
      "上下 fences 为 $5-1.5(8)=-7$ 和 $13+1.5(8)=25$。只有 30 落在上下界之外，按本题的规则标为 **outlier**。",
    ],
  },
  "sample-variance": {
    title: "Spread around a three-value mean",
    prompt: "A random sample has commute times 4, 6, and 8 minutes. Find its sample variance and sample standard deviation. What would the population variance be if these three students were the entire population of interest?",
    steps: [
      "**Sample mean** 为 $\\bar x=6$ 分钟。三个离差是 $-2,0,2$，先平方再相加得 $4+0+4=8$ 分钟²。",
      "本题求 **sample variance**，分母是 $n-1=2$。所以 $s^2=8/2=4$ 分钟²，**sample standard deviation** 为 $s=\\sqrt4=2$ 分钟，与原数据单位一致。",
      "若这三位就是整个总体，6 分钟就是总体均值。直接将总体的三条平方偏差取平均，得到 **population variance** $8/3$ 分钟²。",
    ],
  },

  // Week 2
  events: {
    title: "Exactly one or at least one",
    prompt: "A coin is tossed twice. Write the sample space, the event that exactly one toss is heads, and the complement of the event that at least one toss is heads.",
    steps: [
      "每个 **outcome** 是保留顺序的二元记录，所以 **sample space** 是 $\\Omega=\\{HH,HT,TH,TT\\}$。恰好一次 heads 的 event 是 $\\{HT,TH\\}$。",
      "至少一次 heads 包含 $HH,HT,TH$。在同一个 $\\Omega$ 里取 **complement**，只剩 $\\{TT\\}$。",
    ],
  },
  "probability-rules": {
    title: "Count people who use at least one service",
    prompt: "Of 100 students, 44 use the library, 30 use the gym, and 12 use both. Find the probability that a randomly chosen student uses at least one of them, then find the probability of neither.",
    steps: [
      "设 $L$ 和 $G$ 分别为使用 library 和 gym 的 events。$44+30$ 把两者都使用的 12 人重复算了一次，因此 **union** 概率是 $(44+30-12)/100=0.62$。",
      "Neither 是 $L\\cup G$ 的 **complement**，所以概率是 $1-0.62=0.38$。",
    ],
  },
  counting: {
    title: "A committee versus two distinct roles",
    prompt: "A club has 6 members. How many two-person committees can it form? How many choices are there for a chair and a secretary, with different people in the two roles?",
    steps: [
      "在 committee 中，A 和 B 与 B 和 A 指同一组人，所以用 **combination**。有 $\\binom{6}{2}=6(5)/2=15$ 种。",
      "职位不同，交换后分工会变。Chair 有 6 种选法，secretary 有 5 种，所以用 **permutation**，共有 $6(5)=30$ 种。",
    ],
  },
  conditional: {
    title: "Same overlap, different groups",
    prompt: "In a group of 50 students, 20 cycle to campus, 15 arrive early, and 9 do both. Find the probability of arriving early given cycling, and of cycling given arriving early.",
    steps: [
      "两问都使用重叠的 9 人。Given cycling 把范围缩到 20 位骑车者，所以 $P(\\text{early}\\mid\\text{cycle})=9/20=0.45$。",
      "调换 given 后的条件，比较群变成 15 位早到者。$P(\\text{cycle}\\mid\\text{early})=9/15=0.60$。分子相同，条件决定分母。",
    ],
  },
  independence: {
    title: "Check a die for independence",
    prompt: "On a fair die, let $A$ be an even roll, $B$ a roll greater than 4, and $C$ a roll of 1. Are $A$ and $B$ independent? Are $A$ and $C$ independent?",
    steps: [
      "$A\\cap B=\\{6\\}$，所以 $P(A\\cap B)=1/6$。而 $P(A)P(B)=(3/6)(2/6)=1/6$。乘积判据成立，$A$ 和 $B$ **independent**。",
      "$A\\cap C$ 为空，所以 joint probability 为 0，但 $P(A)P(C)=(1/2)(1/6)=1/12$。这两个 events 是 **mutually exclusive**，因各自有正概率而不是 independent。",
    ],
  },
  bayes: {
    title: "Trace a flagged part back to its line",
    prompt: "Line A makes 60% of parts and flags 2% of its output. Line B makes 40% and flags 5% of its output. Find the overall flag rate and the probability that a flagged part came from B.",
    steps: [
      "先用同一分母比较两条线。每 1,000 件来料里，A 约贡献 $600(0.02)=12$ 件 flagged parts，B 约贡献 $400(0.05)=20$ 件。用 **law of total probability** 得到总比例 $32/1000=0.032$。",
      "观察到 flagged 后，分母缩到 32 件。用 **Bayes’ rule** 得 $P(B\\mid\\text{flagged})=20/32=0.625$。B 的 5% 是 B 产线内的比例，0.625 是 flagged parts 中来自 B 的比例。",
    ],
  },

  // Week 3
  rv: {
    title: "Turn two outcomes into one count",
    prompt: "Two independent fair coins are tossed. Define $X$ as the number of heads. List the value of $X$ for each outcome, its support, and $P(X=1)$.",
    steps: [
      "把每个 **outcome** 送进同一个计数规则：$X(TT)=0$，$X(HT)=X(TH)=1$，$X(HH)=2$。三个可能值都有正概率，所以 **support** 为 $\\{0,1,2\\}$。",
      "两个独立公平投掷的四个有序 outcomes 等可能。$X=1$ 接收了两条路径 $HT$ 与 $TH$，所以 $P(X=1)=2/4=1/2$。",
    ],
  },
  pmf: {
    title: "Turn relative weights into probabilities",
    prompt: "A discrete random variable has $p_X(x)=kx$ for $x=1,2,3$ and zero elsewhere. Find $k$ and $P(X\\ge2)$.",
    steps: [
      "**PMF** 的总概率必须为 1。因此 $k(1+2+3)=1$，得 $k=1/6$，三个 masses 都非负。",
      "取值至少为 2 包含 2 和 3。它们互斥，所以 $P(X\\ge2)=2/6+3/6=5/6$。",
    ],
  },
  "discrete-cdf": {
    title: "Read a jump in the CDF",
    prompt: "Suppose $P(X=0)=0.50$, $P(X=1)=0.30$, and $P(X=2)=0.20$. Find $F_X(1.5)$ and recover $P(X=1)$ from the CDF.",
    steps: [
      "**CDF** 数的是不超过门槛的全部 probability masses。$F_X(1.5)=P(X\\le1.5)=0.50+0.30=0.80$。",
      "到达 1 前，累计值一直是 0.50。到达 1 时升到 0.80，所以这个 jump 的大小为 $0.80-0.50=0.30$，就是 $P(X=1)$。",
    ],
  },
  "discrete-mean": {
    title: "Average a cost with a surcharge",
    prompt: "Let $X$ be the number of late deliveries. The probabilities for $X=0,1,2$ are 0.60, 0.30, and 0.10. A late delivery costs 10 units, with an extra 20-unit charge when both are late. Find the expected cost.",
    steps: [
      "给每种 **outcome value** 写对应成本。$X=0,1,2$ 分别对应 $g(X)=0,10,40$。成本规则改变了要平均的数，三种情形发生的概率仍是 0.60、0.30、0.10。",
      "所以 **expected cost** 为 $0(0.60)+10(0.30)+40(0.10)=7$。也可拆为每单 10 的成本 $10(0.50)=5$，加上以 0.10 概率发生的额外收费 $20(0.10)=2$。",
    ],
  },
  indicators: {
    title: "Count successes without finding the full distribution",
    prompt: "Machines A and B pass inspection with probabilities 0.8 and 0.6. The outcomes may be dependent. Find the expected number of machines that pass.",
    steps: [
      "用 **indicator variables** $I_A$ 和 $I_B$。通过取 1，未通过取 0，所以当场通过的台数是 $I_A+I_B$。",
      "每个 indicator 的期望等于对应 event 的概率。由 **linearity of expectation**，平均通过数为 $0.8+0.6=1.4$ 台。两台是否同时通过会影响计数的分布，但这一步只用各自通过的概率。",
    ],
  },
  "discrete-variance": {
    title: "Same mean, different risk",
    prompt: "Plan A returns 3 units every time. Plan B returns 1 or 5 units with equal probabilities. Find each mean and variance.",
    steps: [
      "A 的 **mean** 是 3，B 的 mean 是 $(1+5)/2=3$。要比较波动，对两个方案都以 3 为中心。",
      "A 每次离差为 0，所以 $\\operatorname{Var}(A)=0$。B 的离差是 $-2$ 与 $2$，平方后各为 4，所以 $\\operatorname{Var}(B)=0.5(4)+0.5(4)=4$。两者平均收益相同，B 更不稳定。",
    ],
  },
  covariance: {
    title: "When two deviations cancel",
    prompt: "A fair coin selects either $(X,Y)=(2,6)$ or $(6,2)$. Find $\\operatorname{Cov}(X,Y)$ and the variances of $X+Y$ and $X-Y$.",
    steps: [
      "两个变量的 mean 都是 4。两种情形的 centred deviation 分别是 $(-2,2)$ 和 $(2,-2)$，每次乘积都为 $-4$。所以 **covariance** 为 $-4$。",
      "各自方差为 4。代入 $\\operatorname{Var}(X+Y)=4+4+2(-4)=0$。两种情形下总和都等于 8，直接读数据也得到同样结论。",
      "求差时第二个权重改成 $-1$。两个平方项仍是 4，交叉项变成 $2(1)(-1)(-4)=8$，所以 $\\operatorname{Var}(X-Y)=16$。直接核对，差值等概率取 $-4$ 或 4，均值为零，平方偏差都是 16。",
    ],
  },

  // Week 4
  pdf: {
    title: "Find a probability from area",
    prompt: "A continuous variable has $f_X(x)=cx$ for $0\\le x\\le2$, and zero otherwise. Find $c$ and $P(1<X\\le2)$.",
    steps: [
      "**PDF** 的总面积为 1，所以 $\\int_0^2 cx\\,dx=2c=1$，得 $c=1/2$。这个取值也使密度在给定区间内非负。",
      "所求是 1 至 2 之间的面积：$\\int_1^2 (x/2)\\,dx=[x^2/4]_1^2=3/4$。积分结果才是区间的概率。",
    ],
  },
  "continuous-cdf": {
    title: "Carry probability across a density change",
    prompt: "A continuous variable has density $1/8$ on $(0,2)$ and $3/4$ on $(2,3)$, and zero elsewhere. Find the CDF and $P(1<X\\le 2.5)$.",
    steps: [
      "第一段的面积为 $2(1/8)=1/4$，第二段的面积为 $1(3/4)=3/4$，合在一起为 1。$t\\le0$ 时，$F_X(t)=0$。$0<t\\le2$ 时，$F_X(t)=t/8$。",
      "当 $2<t<3$，先保留到 2 为止的 $1/4$，再加随后扫过的面积，得 $F_X(t)=1/4+(3/4)(t-2)$。从 $t=3$ 起累计已满，所以 $F_X(t)=1$。",
      "上界 2.5 包含整个第一段和第二段的一半，$F_X(2.5)=1/4+3/8=5/8$。减去第一段内的 $F_X(1)=1/8$，留下跨越分界点所求的面积 $5/8-1/8=1/2$。",
    ],
  },
  "distribution-quantiles": {
    title: "Choose a threshold that covers a quarter",
    prompt: "A variable has CDF $F_X(x)=x^2/4$ on $[0,2]$, increasing continuously from 0 to 1 there. Find its 25th percentile.",
    steps: [
      "给定的是累计概率 0.25，未知的是门槛 $q$。因此把 **CDF** 倒着用，写 $F_X(q)=0.25$。",
      "解 $q^2/4=1/4$，并取支持区间里的解 $q=1$。也就是说，恰有四分之一的概率落在 1 或以下。",
    ],
  },
  "continuous-moments": {
    title: "Calculate a mean and variance from a density",
    prompt: "Let $f_X(x)=x/2$ on $[0,2]$ and zero elsewhere. Find $\\mathbb E[X]$ and $\\operatorname{Var}(X)$.",
    steps: [
      "积分时用 **density** 给每段取值加权。$\\mathbb E[X]=\\int_0^2 x(x/2)\\,dx=4/3$。",
      "改给 $x^2$ 加权，得 $\\mathbb E[X^2]=\\int_0^2 x^2(x/2)\\,dx=2$。所以 **variance** 为 $2-(4/3)^2=2/9$。",
    ],
  },
  transform: {
    title: "Find the distribution after reversing a scale",
    prompt: "Let $X$ have density $f_X(x)=x/2$ for $0<x<2$ and zero elsewhere. If $Y=6-3X$, find the support, CDF, and PDF of $Y$. Check $P(Y\\le3)$ using $X$.",
    steps: [
      "$X$ 从 0 到 2 时，$Y$ 从 6 降到 0，support 为 $[0,6]$。对 $0<y<6$，$Y\\le y$ 等价于 $X\\ge(6-y)/3$，因为除以 $-3$ 时不等号翻向另一边。",
      "原 CDF 在 0 到 2 之间为 $F_X(x)=\\int_0^x t/2\\,dt=x^2/4$。取右尾，因为端点概率为零，得到 $F_Y(y)=1-F_X((6-y)/3)=1-(6-y)^2/36$。在 $y\\le0$ 累计为 0，在 $y\\ge6$ 为 1。",
      "在 $0<y<6$ 求导得 $f_Y(y)=(6-y)/18$，区间外可取 0。检查 $F_Y(3)=3/4$，同时 $Y\\le3$ 对应 $X\\ge1$，原分布给 $1-F_X(1)=3/4$。",
    ],
  },

  // Weeks 5–6
  bernoulli: {
    title: "Encode one delivery as 0 or 1",
    prompt: "Let $X=1$ if a delivery is late and $X=0$ otherwise. Its chance of being late is 0.15. Write the PMF, mean, and variance of $X$.",
    steps: [
      "一次试验里的 0/1 结果服从 **Bernoulli distribution**。令 $p=0.15$，则 $P(X=1)=0.15$、$P(X=0)=0.85$。",
      "所以 $\\mathbb E[X]=0.15$。因为 $X^2=X$，$\\operatorname{Var}(X)=0.15-0.15^2=0.1275$。",
    ],
  },
  binomial: {
    title: "Count three passes in four trials",
    prompt: "Four devices are tested independently. Each passes with probability 0.8. Find the probability that exactly three pass.",
    steps: [
      "固定 4 次、每次两个结果、相互独立且有相同通过率，所以通过数服从 **Binomial distribution**，参数是 $n=4,p=0.8$。",
      "任一指定顺序的概率为 $0.8^3(0.2)$。有 4 种位置放那一次失败，所以 $P(X=3)=\\binom{4}{3}0.8^3(0.2)=0.4096$。",
    ],
  },
  "binomial-tails": {
    title: "Find the first count that covers 95%",
    prompt: "Let $X\\sim\\operatorname{Bin}(4,0.5)$. Find $P(X\\ge3)$ and the smallest integer $q$ for which $P(X\\le q)\\ge0.95$.",
    steps: [
      "至少 3 次包括 3 和 4，所以 **upper tail** 为 $(4+1)/16=5/16$。这里的 4 与 1 是对应成功次数的组合计数。",
      "从低到高找 **quantile**。$F_X(3)=1-P(X=4)=15/16=0.9375$，仍低于 0.95，而 $F_X(4)=1$，故 $q=4$。",
    ],
  },
  "binomial-moments": {
    title: "Compare equally centred demand counts",
    prompt: "One count is $X\\sim\\operatorname{Bin}(40,0.10)$ and another is $Y\\sim\\operatorname{Bin}(8,0.50)$. Compare their means and standard deviations. Which has a higher chance of exceeding 6?",
    steps: [
      "**Compare the centres.** 两者都满足 $np=4$。方差分别为 $4(.90)=3.6$ 和 $4(.50)=2$，故标准差约为 1.90 和 1.41。",
      "**Use the two full distributions for the tail.** 都计算 $1-P(\\text{count}\\le6)$。精确二项尾分别约为 9.95% 和 3.52%。这里平均需求相同，但把库存设为 6，短缺概率不同。",
    ],
  },
  "binomial-fit": {
    title: "Choose an inspection sample size",
    prompt: "An incoming stream has a 10% defect rate. Under independent inspections, how many items must be checked for at least a 95% chance of finding a defect? What changes if sampling is without replacement from a fixed batch of 20 items containing exactly 2 defectives?",
    steps: [
      "在 **Binomial model** 里，找不到缺陷的概率为 $0.9^n$。要求 $1-0.9^n\\ge0.95$，即 $n\\ge\\log(0.05)/\\log(0.9)\\approx28.43$。因为 $\\log(0.9)<0$，除以它时不等号反向，最少 29 件。",
      "若 20 件已知有 2 件 defective，从中无放回随机抽会改变后续抽到缺陷的概率，且 29 已超过批量。可用 **Hypergeometric model**。全合格的概率为 $\\binom{20-n}{2}/\\binom{20}{2}$。$n=15$ 时仍约 0.0526，$n=16$ 时约 0.0316，所以该条件下最少 16 件。",
    ],
  },
  poisson: {
    title: "Count calls in a shorter window",
    prompt: "A help desk receives calls as a homogeneous Poisson process at a rate of 12 per hour. Find the probability of exactly two calls in 15 minutes.",
    steps: [
      "先统一时间单位。15 分钟是 $1/4$ 小时，所以这段窗口的 **Poisson mean** 是 $\\lambda=12/4=3$。",
      "所求是计数等于 2 的概率。代入 **PMF** 得 $P(X=2)=e^{-3}3^2/2!\\approx0.2240$。",
    ],
  },
  "poisson-approx": {
    title: "Estimate the chance of a rare event",
    prompt: "Each of 200 sensors fails independently with probability 0.01 during a test. Use a Poisson approximation to estimate the probability of at least one failure. Compare with the exact value.",
    steps: [
      "$n$ 较大而 $p$ 较小，令 **Poisson mean** 为 $np=2$。至少一次是零次的 complement，所以近似为 $1-e^{-2}\\approx0.8647$。",
      "**Binomial** 精确结果为 $1-0.99^{200}\\approx0.8660$。这次近似只差约 0.0014，原因在于两个模型给出的零次概率接近。",
    ],
  },
  "poisson-combination": {
    title: "Condition on one category or on the total",
    prompt: "Two independent homogeneous Poisson streams average 3 and 5 calls per hour. Calls are independently labelled urgent with probability 0.25, independently of arrivals. In a half-hour, find the distributions of the total $N$, urgent $U$, and other calls $V$. Compare $P(U=0\\mid V=3)$ and $P(U=0\\mid N=3)$.",
    steps: [
      "**Match the time window.** 半小时两路均值是 1.5 和 2.5，所以总数 $N\\sim\\operatorname{Pois}(4)$。两类参数为 $4(.25)=1$ 和 $4(.75)=3$。",
      "**Condition on a category.** 未固定总数，$U$ 与 $V$ 独立，所以 $P(U=0\\mid V=3)=P(U=0)=e^{-1}\\approx.3679$。",
      "**Condition on the total.** 给定全部只有三通，再把这三通逐一分类。都不是 urgent 的概率是 $.75^3=.421875$。条件改变了可用的分布。",
    ],
  },
  geometric: {
    title: "Make the fourth attempt the first success",
    prompt: "A call succeeds with probability 0.3 on each independent attempt. What is the probability that the first success is on attempt 4? What is the expected attempt number?",
    steps: [
      "第一次成功在第 4 次，明确指定前三次失败、第四次成功。用 **Geometric PMF** 得 $P(T=4)=0.7^3(0.3)=0.1029$。",
      "这里的计数包含成功那一次，是从 1 开始的版本。所以 $\\mathbb E[T]=1/0.3\\approx3.33$ 次。",
    ],
  },
  "geometric-tail": {
    title: "Start counting after five failed attempts",
    prompt: "Independent attempts succeed with probability 0.2. The first five have failed. What is the probability that the first success takes more than three further attempts?",
    steps: [
      "令 $T$ 为第一次成功的序号。more than three further attempts 指第 6、7、8 次都失败，目标是 $P(T>8\\mid T>5)$。",
      "用 **memorylessness** 得 $P(T>3)=0.8^3=0.512$。用 conditional probability 也可得到 $0.8^8/0.8^5=0.512$。",
    ],
  },

  // Weeks 7–8
  uniform: {
    title: "Clip the interval before taking a length ratio",
    prompt: "A measurement $X$ is uniform between 2 and 8. Find $P(0<X<5)$ and the 80th percentile.",
    steps: [
      "**Find the overlap.** 只有 2 到 5 这 3 个单位有密度。支持范围长 6，所以概率为 $3/6=0.50$。",
      "**Start the percentile at the lower endpoint.** 从 2 往右走总长度的 80%，得到 $2+0.8(6)=6.8$。左侧有效长度为 4.8，占总体长度的 80%。",
    ],
  },
  normal: {
    title: "Read the two parameters of a normal model",
    prompt: "A bottle fill in millilitres is $X\\sim N(500,4^2)$. Give the mean and standard deviation. If each fill is shifted up by 5 mL, find the distribution of $Y=X+5$.",
    steps: [
      "**Normal model** 的第二个参数写的是 variance，这里为 16 mL²，开平方得到 **standard deviation** 4 mL，中心为 500 mL。",
      "每瓶都加 5 mL，整条曲线一起右移。新中心为 505 mL，离中心的距离保留，因此 $Y\\sim N(505,4^2)$。",
    ],
  },
  "standard-normal": {
    title: "Compare scores measured on different scales",
    prompt: "A score of 78 comes from a normal model with mean 70 and SD 4. A score of 90 comes from another normal model with mean 84 and SD 6. Which score is higher relative to its group?",
    steps: [
      "先减去各自的 mean，再除以各自的 SD。两个 **Z-scores** 分别为 $(78-70)/4=2$、$(90-84)/6=1$。",
      "第一位高出本组中心 2 个 SD，第二位高出 1 个。换到同一条 **standard normal** 曲线上，第一位对应更高的百分位。",
    ],
  },
  "normal-area": {
    title: "Measure the area between two fill limits",
    prompt: "A bottle fill is normally distributed with mean 500 mL and SD 4 mL. Find $P(496<X<508)$.",
    steps: [
      "两条界限对应 $z_L=(496-500)/4=-1$ 与 $z_U=(508-500)/4=2$。",
      "查 **standard normal CDF**，上端左面积包含下端左面积。相减得 $\\Phi(2)-\\Phi(-1)\\approx0.8186$。两个累计概率各自约为 0.9772 和 0.1587，计算时保留更多位数。",
    ],
  },
  "normal-quantiles": {
    title: "Find a top-decile threshold and a central interval",
    prompt: "Delivery times are modelled as $N(40,5^2)$ in minutes. Find the threshold for the longest 10% of deliveries. Then find the central 90% interval for one delivery time.",
    steps: [
      "**Translate the upper tail.** 最长 10% 意味着左累计 .90。用 $z_{.90}\\approx1.28155$ 得阈值 $40+5(1.28155)\\approx46.41$ 分钟。",
      "**Split the two tails.** 中央 90% 在两侧各留 5%，各用 $z_{.05}$ 与 $z_{.95}$。换回原单位为 $40\\pm5(1.64485)$，约 $[31.78,48.22]$ 分钟。",
    ],
  },
  exponential: {
    title: "Identify the rate in the time unit of the question",
    prompt: "Requests follow a homogeneous Poisson process at a rate of 9 per hour. Find the expected wait for the next request in minutes, and the probability of waiting more than 8 minutes.",
    steps: [
      "**Convert the rate.** $9/60=0.15$ 每分钟，因此平均等待 $1/0.15\\approx6.67$ 分钟。",
      "**Translate waiting into a count.** 八分钟仍在等，意味着窗口内零次请求。Poisson 参数为 $0.15(8)=1.2$，所以右尾概率为 $e^{-1.2}\\approx0.3012$。",
    ],
  },
  "exponential-tails": {
    title: "Use the same survival curve for an interval and a service target",
    prompt: "Let the waiting time $T$ be exponential with mean 4 minutes. Find $P(1<T\\le3)$ and the shortest time limit for which the probability of still waiting is at most 5%.",
    steps: [
      "**Convert the mean to a rate.** $\\lambda=1/4$ 每分钟。第一分钟以后尚未结束的等待里，扣掉三分钟以后仍未结束者，得 $e^{-1/4}-e^{-3/4}\\approx0.3064$。",
      "**Solve the service constraint.** 令 $e^{-t/4}\\le.05$。因左边随时限下降，最短时限在等号处，$t=-4\\ln(.05)\\approx11.98$ 分钟。",
    ],
  },
  "exp-memoryless": {
    title: "Measure the wait remaining after four minutes",
    prompt: "A device lifetime $T$ is exponential with rate 0.1 per minute. It has already lasted 4 minutes. Find the probability that it lasts more than 6 additional minutes, and state its hazard rate.",
    steps: [
      "**Memorylessness** 给出 $P(T>10\\mid T>4)=P(T>6)=e^{-0.6}\\approx0.5488$。剩余时间从当前时刻算起。",
      "密度 $f(t)=0.1e^{-0.1t}$ 除以 survival $S(t)=e^{-0.1t}$，得到恒定的 **hazard rate** $0.1$ 每分钟。它是瞬时率，6 分钟内的概率仍要从分布算。",
    ],
  },
  "continuous-choice": {
    title: "Match the model to the mechanism",
    prompt: "Choose a starting model for each measure: a point selected equally by length on a 10 m cable, repeated fill volumes with symmetric bell-shaped variation around a target, and the time to the next call at a constant Poisson rate.",
    steps: [
      "电缆有固定端点且等长区间等可能，用 **Uniform**。灌装量在中心附近近似对称、单峰，可用 **Normal** 作为中心范围的近似。",
      "下一通电话的等待非负，且给出了 constant-rate Poisson process，用 **Exponential**。这三个选择依赖产生数据的机制和目标范围。",
    ],
  },

  // Week 9
  sampling: {
    title: "A mean can be common even when its paths are unequal",
    prompt: "A measurement yields 0 with probability 0.75 and 4 with probability 0.25. Take two independent observations. Find the sampling distribution of their mean.",
    steps: [
      "**List the ordered samples.** $(0,0)$ 的概率是 $0.75^2=0.5625$，均值为 0。$(4,4)$ 的概率是 $0.25^2=0.0625$，均值为 4。",
      "**Combine equal means.** $(0,4)$ 和 $(4,0)$ 都给均值 2，各有 $0.75(0.25)=0.1875$ 的概率。四条路径并非等概率，先乘出各路径，再相加。",
      "**Report the distribution.** $P(\\bar X=0)=0.5625$，$P(\\bar X=2)=0.375$，$P(\\bar X=4)=0.0625$。三项合计为 1。",
    ],
  },
  "sample-mean": {
    title: "Use the same cutoff for one value and for an average",
    prompt: "Individual measurements are normally distributed with mean 20 and SD 6 minutes. Find the probability that one measurement exceeds 22 minutes and the probability that the mean of 36 independent measurements exceeds 22 minutes.",
    steps: [
      "**Identify the two variables.** 两种分布都以 20 分钟为中心。单个 $X$ 的 SD 为 6 分钟，组均值 $\\bar X$ 的 SE 为 $6/\\sqrt{36}=1$ 分钟。由于总体正态，这里的均值分布也精确正态。",
      "**Standardise separately.** 对个体，22 高出均值 $(22-20)/6=1/3$ 个 SD，右尾 $1-\\Phi(1/3)\\approx0.3694$。对组均值，22 高出 $(22-20)/1=2$ 个 SE，右尾 $1-\\Phi(2)\\approx0.0228$。",
      "**Interpret the difference.** 同一个 22 分钟离两条分布的中心一样远，但在更窄的均值分布里，这个门槛落在更远的右尾。",
    ],
  },
  clt: {
    title: "Approximate a range for an average cost",
    prompt: "Independent costs share a right-skewed distribution with mean £50 and SD £18. For a sample of 81 costs, use a normal approximation to estimate the probability that the sample mean lies between £48 and £54.",
    steps: [
      "**Find the sampling scale.** 组均值的期望是 £50，SE 为 $18/\\sqrt{81}=2$ 英镑。总体右偏，这里用 CLT 近似均值分布。",
      "**Convert both cutoffs.** 左端的 z 值是 $(48-50)/2=-1$，右端是 $(54-50)/2=2$。",
      "**Read the area between them.** 所求概率约为 $\\Phi(2)-\\Phi(-1)\\approx0.8186$。重复抽 81 项时，组均值落在这个区间的比例约为 82%，近似精度仍取决于原分布。",
    ],
  },
  "sample-proportion": {
    title: "Convert a sample share to an exact count event",
    prompt: "Twenty independent Bernoulli trials each have success probability 0.20. Find the sampling standard error of the sample proportion. Find the exact probability that at least one quarter of the trials succeed.",
    steps: [
      "**Identify the statistic.** $X\\sim\\operatorname{Bin}(20,0.20)$，比例为 $X/20$。跨样本波动是 $\\sqrt{0.20(0.80)/20}\\approx0.08944$，即约 8.94 个百分点。",
      "**Translate the boundary.** 至少四分之一对应 $X/20\\ge1/4$，从 5 次成功起算。",
      "**Use the binomial tail.** 成功的期望次数只有 4。用精确二项尾 $1-P(X\\le4)\\approx0.37035$，保留整数边界。",
    ],
  },
  confidence: {
    title: "Two intervals from the same procedure",
    prompt: "A normal sampling model for the mean has known standard error 2. Two independent samples give means of 20 and 24. Construct a central 90% confidence interval from each. In a simulation where the true mean is 20, determine which interval covers it.",
    steps: [
      "**Find the margin.** 双侧 90% 留两端各 5%，所以 $z_{0.95}\\approx1.645$。同一规则的半宽都是 $1.645(2)=3.29$。",
      "**Change the centre with the data.** 第一组得到 $[16.71,23.29]$，第二组得到 $[20.71,27.29]$。计算两个区间时只用样本均值、标准误和临界值。",
      "**Check coverage in the simulation.** 真值 20 只落在第一个区间。第二个中心偏离 4，超过半宽 3.29。实际使用中真值通常未知，单凭观测无法给每条区间标上覆盖或漏掉。",
    ],
  },
  "ci-mean": {
    title: "Same reported SD, different sources",
    prompt: "An independent random sample of 16 measurements from a normal population has mean 20 minutes. Construct a 95% confidence interval for the population mean (a) if the population SD is known to be 6 minutes, and (b) if the population SD is unknown and the sample SD is 6 minutes.",
    steps: [
      "**Case (a): use the z interval.** 已知 $\\sigma=6$，SE 是 $6/\\sqrt{16}=1.5$ 分钟。用 1.96 得到半宽 2.94，区间为 $[17.06,22.94]$ 分钟。",
      "**Case (b): use the t interval.** 用 $s=6$ 估计 $\\sigma$，estimated SE 数值也是 1.5 分钟。因正态独立抽样且 $df=15$，取 $t_{0.975,15}\\approx2.13145$，半宽约 3.197，区间为 $[16.80,23.20]$ 分钟。",
      "**Interpret the width.** 两个分母给的数值刚好相同。这次宽度差来自 t 为估计波动尺度而使用更大的临界值。两个区间的目标都是总体平均时间。",
    ],
  },
  "ci-proportion": {
    title: "Estimate a population share from 48 out of 160",
    prompt: "A random sample of 160 independently selected customers includes 48 who prefer online support. Construct a 95% Wald interval for the share of customers in this population who prefer online support.",
    steps: [
      "**Check both counts.** 48 人支持，112 人不支持，两类都通过课堂检查。按题设独立抽样。",
      "**Calculate the interval.** $\\hat p=0.30$。estimated SE 为 $\\sqrt{0.30(0.70)/160}\\approx0.03623$。半宽约 $1.96(0.03623)=0.07101$。",
      "**Report the target.** 区间约为 $[0.2290,0.3710]$。可报告对总体中偏好线上支持的比例所构造的 95% 置信区间约为 22.9% 至 37.1%。",
    ],
  },
  "sample-size": {
    title: "Find the minimum n for a chosen half-width",
    prompt: "Plan a 95% z interval for a normal population mean. Observations are independent and the population SD is 8. Find the minimum sample size for a half-width of at most 1, then repeat for 0.5. Also plan a 95% Wald interval for a proportion with a 0.05 target half-width and no prior proportion estimate.",
    steps: [
      "用 $z=1.96$，要求 $1.96(8/\\sqrt n)\\le1$。于是 $n\\ge245.8624$。检查边界：245 时半宽约为 1.0018，246 时约为 0.9997，所以最少要 **246** 个观测。",
      "目标减半到 0.5，右侧的样本量下限变成原来的四倍，得到 $n\\ge983.4496$。最后再向上取整，最少要 **984** 个观测。",
      "比例规划取保守值 $p_*=0.5$，要求 $n\\ge1.96^2(0.25)/0.05^2=384.16$，故规划 **385** 人。这里 0.05 表示半宽为 5 个百分点。",
    ],
  },

  // Week 10
  scatterplot: {
    title: "Recognise a perfect trend after a unit change",
    prompt: "Three paired observations are $(1,0.004),(2,0.008),(3,0.012)$. Describe their direction, form and strength. What changes when each y-value is multiplied by 1000?",
    steps: [
      "**Keep the pairs.** 依次绘出这三对数据。它们都落在 $y=0.004x$，所以是完全贴线的正向线性关系。",
      "**Compare the new scale.** 乘 1000 后三个点是 $(1,4),(2,8),(3,12)$，都在 $y=4x$。斜率数值变成 4，方向和完全贴线的性质仍一样。",
    ],
  },
  correlation: {
    title: "Turn paired deviations into a correlation",
    prompt: "For the pairs $(1,2),(2,2),(3,5)$, find the sample covariance and Pearson correlation.",
    steps: [
      "中心是 $(2,3)$。逐点的 centred products 为 1、0、2，相加得 $S_{xy}=3$。样本数为 3，因此 **sample covariance** 为 $3/(3-1)=1.5$。",
      "两列平方离差和为 $S_{xx}=2,S_{yy}=6$，所以 **Pearson correlation** 为 $3/\\sqrt{2(6)}\\approx0.866$。这是正向的线性关联，$r$ 本身没有单位。",
    ],
  },
  regression: {
    title: "Fit the line and read the slope",
    prompt: "Fit a least-squares line to the advertising and sales pairs $(1,2),(2,2),(3,5)$. Interpret the slope and find the residual at $x=2$.",
    steps: [
      "$\\bar x=2,\\bar y=3$，$S_{xx}=2$，$S_{xy}=3$。因此 **slope** $b_1=3/2=1.5$，**intercept** $b_0=3-1.5(2)=0$，**fitted line** 为 $\\hat y=1.5x$。",
      "广告费每增加一单位，线上预测的销量增加 1.5 单位。$x=2$ 时线给 3，实测是 2，故 **residual** 为 $2-3=-1$。",
    ],
  },
  prediction: {
    title: "Compare a prediction inside and outside the data range",
    prompt: "A fitted line is $\\hat y=1.5x$ and the observed $x$ values were 1, 2, and 3. Calculate the predictions at $x=2.5$ and $x=10$. Which is better supported by these data?",
    steps: [
      "$x=2.5$ 时预测 $1.5(2.5)=3.75$，位于观测范围内，属于 **interpolation**。",
      "$x=10$ 时预测 15，属于 **extrapolation**。计算方式相同，但数据只支持在已观测范围内检查模型，远处的走势还需要新证据。",
    ],
  },
  "r-squared": {
    title: "Compare the line with the mean-only baseline",
    prompt: "For sales 2, 2, 5, the fitted values are 1.5, 3, 4.5. Find $R^2$ and interpret it in terms of squared error.",
    steps: [
      "只用 **mean-only baseline** 时每点都预测为 3，故 $\\mathrm{SST}=(2-3)^2+(2-3)^2+(5-3)^2=6$。",
      "用直线的 $\\mathrm{SSE}=0.5^2+(-1)^2+0.5^2=1.5$，故 $R^2=1-1.5/6=0.75$。在这组样本里，直线把基线的平方误差减少了 75%。",
    ],
  },
  "residual-diagnostics": {
    title: "Interpret a fan-shaped residual plot",
    prompt: "In a residual-versus-fitted plot, residuals for small fitted values are between −1 and 1, while residuals for large fitted values range from −6 to 6. In both ranges residuals are centred around zero. What model issue should be investigated?",
    steps: [
      "图里最明显的是向右变宽。误差仍围绕零，但 **spread** 随 fitted value 增大，所以应首先检查 **constant error variance** 的假设。",
      "这提示普通线性模型的误差尺度可能要重新估计。下一步检查量纲、数据分组或测量流程，判断是自然的异方差还是不同来源混在一起。",
    ],
  },
  "regression-model": {
    title: "Estimate a mean response and predict one new response",
    prompt: "Under the classical normal simple linear regression model, a line is fitted to 16 independent observations. At the mean observed input it predicts 30 units, and the residual standard error is 4 units. Find the 95% interval for the mean response and the 95% interval for one independent new response at that input.",
    steps: [
      "**Use the input location.** 因 $x_*=\\bar x$，所以 $h_*=1/16$。estimated SE 分别是 $4\\sqrt{1/16}=1$ 和 $4\\sqrt{1+1/16}=\\sqrt{17}\\approx4.1231$。",
      "**Use the same t cutoff.** 拟合了截距和斜率，$df=14$，临界值约 2.145。均值区间约为 $[27.86,32.14]$，单次预测区间约为 $[21.16,38.84]$。两者中心一样，后者要覆盖新观测额外的随机波动。",
    ],
  },
};
