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
    prompt: "Find the sample variance and sample standard deviation of 4, 6, and 8 minutes.",
    steps: [
      "**Sample mean** 为 $\\bar x=6$ 分钟。三个离差是 $-2,0,2$，先平方再相加得 $4+0+4=8$ 分钟²。",
      "本题求 **sample variance**，分母是 $n-1=2$。所以 $s^2=8/2=4$ 分钟²，**sample standard deviation** 为 $s=\\sqrt4=2$ 分钟，与原数据单位一致。",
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
    prompt: "A fair coin selects either $(X,Y)=(2,6)$ or $(6,2)$. Find $\\operatorname{Cov}(X,Y)$ and use it to find $\\operatorname{Var}(X+Y)$.",
    steps: [
      "两个变量的 mean 都是 4。两种情形的 centred deviation 分别是 $(-2,2)$ 和 $(2,-2)$，每次乘积都为 $-4$。所以 **covariance** 为 $-4$。",
      "各自方差为 4。代入 $\\operatorname{Var}(X+Y)=4+4+2(-4)=0$。两种情形下总和都等于 8，直接读数据也得到同样结论。",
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
    title: "Build the CDF across all thresholds",
    prompt: "Let $f_X(x)=x/2$ on $[0,2]$ and zero elsewhere. Find the CDF for $t<0$, $0\\le t<2$, and $t\\ge2$. Then find $P(0.5<X\\le1.5)$.",
    steps: [
      "把 **CDF** 当作向右移动的面积累计器。$t<0$ 时没有经过密度，$F_X(t)=0$。$0\\le t<2$ 时 $F_X(t)=\\int_0^t x/2\\,dx=t^2/4$。$t\\ge2$ 时已累积所有面积，所以为 1。",
      "在上界 1.5 的累计面积里减去下界 0.5 的累计面积。结果为 $(1.5^2-0.5^2)/4=1/2$。",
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
    title: "Change minutes into seconds",
    prompt: "A waiting time $X$ is uniform on 0 to 2 minutes. Let $Y=60X$ be the same wait in seconds. Find the support, CDF on the support, and density of $Y$.",
    steps: [
      "0 到 2 分钟变成 0 到 120 秒。对 $0\\le y\\le120$，事件 $Y\\le y$ 等价于 $X\\le y/60$。因此 $F_Y(y)=F_X(y/60)=y/120$。区间外 CDF 分别为 0 和 1。",
      "对 CDF 求导得 density 为 $1/120$ 每秒，support 外为 0（端点可任取合适值）。60 秒内的概率为 $60/120=1/2$，与 1 分钟内相同。",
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
    title: "Find the usual scale of a defect count",
    prompt: "Each of 100 items is independently defective with probability 0.04. Find the mean, variance, and standard deviation of the number $X$ of defective items.",
    steps: [
      "把每件是否 defective 视为一个 indicator。每项 mean 是 0.04，加 100 项得到 $\\mathbb E[X]=4$。",
      "每项 **variance** 是 $0.04(0.96)$。独立性允许把 100 项的方差相加，得 3.84。**standard deviation** 为 $\\sqrt{3.84}\\approx1.96$ 件。",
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
    title: "Combine two queues and split off urgent calls",
    prompt: "Two independent Poisson streams average 3 and 5 calls per hour. After they are combined, each call is independently labelled urgent with probability 0.25. Find the distributions of total, urgent, and other hourly calls.",
    steps: [
      "两条计数相互独立，应用 **Poisson superposition**，每小时总数为 $\\operatorname{Pois}(3+5)=\\operatorname{Pois}(8)$。",
      "对合并后的每次来电独立打标签，应用 **Poisson splitting**。Urgent 与 other 分别服从 $\\operatorname{Pois}(2)$ 与 $\\operatorname{Pois}(6)$，两个未给定总数的计数相互独立。",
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
    title: "Find a probability and a percentile by length",
    prompt: "A bus arrives uniformly between 0 and 10 minutes from now. Find the chance that it arrives between minute 2 and minute 5, and the 90th percentile of the wait.",
    steps: [
      "**Uniform density** 在 10 分钟上等高，因此概率是窗口长度占比。2 至 5 分钟给 $(5-2)/10=0.30$。",
      "**90th percentile** 左侧要占时间轴有效范围的 90%，故距离 0 为 $0.90(10)=9$ 分钟。",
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
    title: "Compare a one-sided limit with a middle interval",
    prompt: "Bottle fills follow $N(500,2^2)$ in mL. Find a one-sided upper limit below which 95% of fills fall. Then find the middle 95% interval.",
    steps: [
      "单侧把剩余 5% 全留给右尾，左累计为 0.95。**Upper limit** 是 $500+2(1.645)\\approx503.29$ mL。",
      "Middle 95% 把 5% 平分。左、右端分别查累计 0.025 与 0.975，得到 $500\\pm2(1.96)$，即约 $496.08$ 至 $503.92$ mL。右端往右移，因为现在右边只剩 2.5%。",
    ],
  },
  exponential: {
    title: "Wait for the first call",
    prompt: "Calls follow a homogeneous Poisson process at a rate of 0.2 per minute. Find the expected wait for the first call and the chance of waiting more than 3 minutes.",
    steps: [
      "等待时间 $T$ 服从 **Exponential distribution**，rate 是每分钟 0.2。平均等待为 $1/0.2=5$ 分钟。",
      "等超过 3 分钟等价于这 3 分钟里没有来电。计数 mean 为 $0.2(3)=0.6$，零次的概率为 $e^{-0.6}\\approx0.5488$。",
    ],
  },
  "exponential-tails": {
    title: "Set a time that covers 90% of waits",
    prompt: "Waiting time is exponential with rate 0.2 per minute. Find the time by which 90% of waits have ended.",
    steps: [
      "设时限为 $q$。结束比例为 0.90 时，**survival probability** 是 $P(T>q)=0.10$。",
      "解 $e^{-0.2q}=0.10$，得 $q=-\\log(0.10)/0.2\\approx11.51$ 分钟。把概率倒过来得到的是时间单位的 **quantile**。",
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
    title: "List all means of two draws",
    prompt: "A battery lasts 40 or 60 hours with equal probabilities. Draw two batteries independently. Find the sampling distribution of their mean.",
    steps: [
      "四组有序样本 $(40,40),(40,60),(60,40),(60,60)$ 各有概率 $1/4$，对应的 sample means 是 40、50、50、60。",
      "合并同一 mean 的路径，得到 $P(\\bar X=40)=1/4$、$P(\\bar X=50)=1/2$、$P(\\bar X=60)=1/4$。这条 **sampling distribution** 的每个值来自一整组，50 可以是均值，即使没有单颗电池续航正好 50。",
    ],
  },
  "sample-mean": {
    title: "Compare one battery with a batch average",
    prompt: "Battery life has a population SD of 8 hours. For independent samples of size 16 and 64, find the standard error of the sample mean.",
    steps: [
      "8 小时衡量单颗的波动。独立样本取平均后，**standard error** 为 $\\sigma/\\sqrt n$。抽 16 颗时是 $8/4=2$ 小时。",
      "抽 64 颗时是 $8/8=1$ 小时。样本量变成四倍，平均值在不同样本之间的波动尺度减半。",
    ],
  },
  clt: {
    title: "Approximate a right tail for an average",
    prompt: "Independent waiting times share a skewed distribution with mean 5 and SD 4 minutes. For 100 waits, approximate the chance that their sample mean exceeds 5.8 minutes.",
    steps: [
      "这里对 100 次的 **sample mean** 做近似。均值以 5 为中心，standard error 是 $4/\\sqrt{100}=0.4$ 分钟。",
      "阈值高于中心 $(5.8-5)/0.4=2$ 个 standard errors。由 **Central Limit Theorem**，右尾概率近似为 $1-\\Phi(2)\\approx0.0228$。精度取决于原分布形状及样本量。",
    ],
  },
  "sample-proportion": {
    title: "Find the expected variation in a sample share",
    prompt: "Each battery independently has a 20% chance of falling below a test threshold. For a sample of 100, find the mean and standard error of the fraction below the threshold.",
    steps: [
      "令 $X$ 是没达标的颗数，则 $X$ 服从 **Binomial distribution**，mean 是 $100(0.20)=20$。**Sample proportion** $\\hat p=X/100$，所以它的 mean 为 0.20。",
      "计数的 variance 是 $100(0.20)(0.80)=16$，计数的 SD 为 4 颗。比例把每个可能计数除以 100，因此 **standard error** 也除以 100，得到 0.04，即 4 个百分点。",
    ],
  },
  confidence: {
    title: "Two samples, two intervals, one fixed mean",
    prompt: "A battery process has a normal lifetime distribution. Each independent sample mean has standard error 1 hour. Two samples give means of 51 and 47.5 hours. Build both 95% intervals and see which covers a true mean of 50 hours.",
    steps: [
      "在这个模型设定下，95% **margin of error** 约为 $1.96(1)=1.96$ 小时。围绕每次抽到的中心加减它，分别得 $[49.04,52.96]$ 和 $[45.54,49.46]$。",
      "若真实均值为 50，第一条区间盖住它，第二条没有。两条只用来展示什么叫 **coverage**。95% **confidence level** 描述同一方法长期重复时的覆盖频率。",
    ],
  },
  "ci-mean": {
    title: "Use a t interval when the population SD is unknown",
    prompt: "From a normal production process, independently sample 16 batteries. Their mean lifetime is 50 hours and sample SD is 6 hours. The population SD is unknown. Find a 95% confidence interval for the population mean.",
    steps: [
      "目标是 **population mean**。分母用样本估出的 $s=6$，所以选 **t interval**，自由度为 $16-1=15$。双侧 95% 对应 $t_{0.975,15}\\approx2.131$。",
      "Estimated standard error 为 $6/\\sqrt{16}=1.5$ 小时。半宽为 $2.131(1.5)\\approx3.20$ 小时，因此区间约为 $[46.80,53.20]$ 小时。",
    ],
  },
  "ci-proportion": {
    title: "Estimate a line’s failure share",
    prompt: "A representative sample of 100 independent battery tests finds that 20 fall below 44 hours. Use the classroom normal approximation to estimate the population proportion below 44 hours with a 95% interval.",
    steps: [
      "**Sample proportion** 为 $\\hat p=20/100=0.20$。两类计数是 20 和 80，符合课堂各至少 10 的参考条件。",
      "**Estimated standard error** 为 $\\sqrt{0.20(0.80)/100}=0.04$。用 **Wald interval** 得 $0.20\\pm1.96(0.04)=[0.1216,0.2784]$，约为 12.2% 至 27.8%。",
    ],
  },
  "sample-size": {
    title: "Plan a tighter quality check",
    prompt: "Assume independent normal battery lifetimes with population SD 8 hours. How many must be sampled for a 95% z interval for the mean with a margin of error at most 1 hour? What if the margin target becomes 0.5 hours?",
    steps: [
      "要求 **margin of error** $1.96(8/\\sqrt n)\\le1$。移项平方得 $n\\ge245.8624$，取最小合格整数 **246**。向下取整会让半宽超过目标。",
      "半宽目标从 1 减到 0.5，$n$ 的下限乘四，得 $n\\ge983.4496$，所以最少 **984** 颗。对未取整的下限做运算，最后才取整。",
    ],
  },

  // Week 10
  scatterplot: {
    title: "Preserve weekly pairs when plotting",
    prompt: "Three records give advertising spend and sales as $(1,2),(2,2),(3,5)$. Draw or describe their scatterplot and interpret the visible association.",
    steps: [
      "横轴用 **explanatory variable** 广告费 $x$，纵轴用 **response variable** 销量 $y$。放上三个点 $(1,2),(2,2),(3,5)$，每点保留原本同一周的配对。",
      "前两点同高，第三点向右上。样本显示 **positive association** 的迹象，但三个点很难判断总体到底是曲线还是直线，也无法据此确定广告的因果影响。",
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
    title: "Distinguish a mean response from a single observation",
    prompt: "Suppose the true model is $Y=8+2x+\\varepsilon$ with $E[\\varepsilon\\mid x]=0$. At $x=3$, find the mean response and the error for an observation of 11. If a fitted line predicts 13 at the same input, find the residual.",
    steps: [
      "给定 $x=3$，条件下的误差均值为零，所以 **mean response** 是 $8+2(3)=14$。这次观察为 11，离真实均值线的 **error** 为 $11-14=-3$。",
      "**Residual** 用估出来的 fitted value，等于 $11-13=-2$。两者用同一个观测值，但减掉的线不同。",
    ],
  },
};
