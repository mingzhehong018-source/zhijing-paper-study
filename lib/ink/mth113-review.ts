export const reviewWeeks = [
  {
    week: 1, title: "Descriptive Statistics", zh: "描述统计",
    topics: [
      ["Population & Sample", "先说清观察单位。Parameter 描述总体，statistic 从样本计算。"],
      ["Displays & Shape", "类别用 bar chart，数值分组用 histogram。读图先看中心、离散、偏态和异常值。"],
      ["Centre & Spread", "对称且无明显异常值时可用 mean 和 SD。偏态或有异常值时，median 和 IQR 通常更稳健。样本方差分母是 $n-1$。"],
      ["Quartiles & Outliers", "$IQR=Q_3-Q_1$。常用异常值界限为 $Q_1-1.5IQR$ 与 $Q_3+1.5IQR$。"],
    ],
  },
  {
    week: 2, title: "Probability", zh: "概率基础",
    topics: [
      ["Events & Counting", "并集要扣掉重复交集。至少一次可取零次的补集。等可能计数时，先判断顺序是否形成不同结果，再选排列或组合。"],
      ["Conditional Probability", "$P(A\\mid B)=P(A\\cap B)/P(B)$。条件在竖线右边，决定分母。概率树沿同一路径相乘，互斥路径相加。"],
      ["Independence", "检查 $P(A\\cap B)=P(A)P(B)$。两个正概率事件如果互斥，就不独立。"],
      ["Total Probability & Bayes", "先从各组求证据的总概率，再用目标组与证据同时出现的概率除以证据总概率。"],
    ],
  },
  {
    week: 3, title: "Discrete Random Variables", zh: "离散随机变量",
    topics: [
      ["Support, PMF & CDF", "列出可能取值，再查每个质量非负且总和为 1。CDF 累加至 $x$，包括 $x$ 本身。"],
      ["Expectation & Indicators", "$E[g(X)]=\\sum_x g(x)p(x)$。事件指示变量的期望就是事件概率，期望相加无需独立。"],
      ["Variance & Covariance", "$\\operatorname{Var}(X)=E(X^2)-[E(X)]^2$。给 $X$ 加常数，方差不变。乘 $b$，方差乘 $b^2$。"],
      ["Variance of a Sum", "$\\operatorname{Var}(X+Y)=\\operatorname{Var}(X)+\\operatorname{Var}(Y)+2\\operatorname{Cov}(X,Y)$。独立时最后一项为零。"],
    ],
  },
  {
    week: 4, title: "Continuous Random Variables", zh: "连续随机变量",
    topics: [
      ["Density & Support", "先画积分范围。合法密度非负且总面积为 1，单点概率为 0。"],
      ["CDF & Quantiles", "$F(x)=\\int_{-\\infty}^x f(t)\\,dt$。分段 CDF 要累计前面各段面积。分位数把方向反过来，解 $F(x)=p$。"],
      ["Moments & Transformations", "$E[g(X)]=\\int g(x)f(x)\\,dx$。线性变换先写新取值范围。若变换递减，从 CDF 出发时要翻转不等号。"],
    ],
  },
  {
    week: 5, title: "Bernoulli & Binomial", zh: "伯努利与二项分布",
    topics: [
      ["Recognise the Model", "单次成功指示变量是 Bernoulli。固定 $n$ 次独立试验、成功概率同为 $p$，才把成功次数写成 $\\operatorname{Bin}(n,p)$。"],
      ["Mean & Variance", "二项模型的期望为 $np$，方差为 $np(1-p)$。题目问 standard deviation 时再开平方。"],
      ["Tails & Minimum Trials", "至少 $k$ 次用 $1-P(X\\le k-1)$。要求至少一次的概率达到目标时，用 $1-(1-p)^n$ 解最小整数 $n$。"],
    ],
  },
  {
    week: 6, title: "Poisson & Geometric", zh: "泊松与几何分布",
    topics: [
      ["Poisson Rate & Approximation", "固定窗口内的事件计数用 Poisson。参数等于事件率乘窗口长度，先统一单位。近似二项时参数取 $np$，并检查 $n$ 大、$p$ 小。"],
      ["Superposition & Splitting", "独立 Poisson 计数相加，参数相加。每次到达独立以概率 $p$ 分类时，两类计数独立，参数为 $\\lambda p$ 和 $\\lambda(1-p)$。"],
      ["Geometric Waiting", "若 $T$ 计到第一次成功且包含成功那次，$P(T=k)=(1-p)^{k-1}p$，$P(T>k)=(1-p)^k$。先看题目怎样定义次数。"],
    ],
  },
  {
    week: 7, title: "Uniform & Normal", zh: "均匀与正态分布",
    topics: [
      ["Uniform Distribution", "在均匀分布的支持区间内，概率是符合条件的长度除以总长度。先把目标区间截在支持范围内。"],
      ["Normal Standardisation", "$z=(x-\\mu)/\\sigma$。分母用标准差。两个端点分别标准化，再按题目问的面积作差或取补集。"],
      ["Normal Tails", "如果表给的是左尾 $\\Phi(z)$，右尾用 $1-\\Phi(z)$，中间面积用右端左尾减左端左尾。"],
    ],
  },
  {
    week: 8, title: "Normal Quantiles & Exponential", zh: "分位数与指数分布",
    topics: [
      ["Normal Quantiles", "给左侧比例 $p$，先找 $z_p$ 再算 $x=\\mu+\\sigma z_p$。中央 95% 的两端分别留 2.5%。"],
      ["Exponential Waiting", "$P(T>t)=e^{-\\lambda t}$，$P(T\\le t)=1-e^{-\\lambda t}$。$1/\\lambda$ 是平均等待时间，单位与 $t$ 一致。"],
      ["Memorylessness", "已等了 $s$，还需再等超过 $t$ 的概率为 $P(T>s+t\\mid T>s)=P(T>t)$。先区分总等待和剩余等待。"],
    ],
  },
  {
    week: 9, title: "Sampling & Confidence Intervals", zh: "抽样分布与置信区间",
    topics: [
      ["Sample Mean & CLT", "先圈出题目问的是 $X$ 还是 $\\bar X$。独立同分布下均值的 SE 为 $\\sigma/\\sqrt n$。总体正态时均值正态，其他情况用 CLT 时要考虑样本量和总体形状。"],
      ["Confidence Interval for a Mean", "识别标准差的来源。$\\sigma$ 已知时，在正态模型或适当近似下用 z。用 $s$ 估计 $\\sigma$ 时，均值 t 区间用 $n-1$ 自由度，小样本要检查正态条件。"],
      ["Proportion & Sample Size", "比例用 $\\hat p=x/n$。检查成功和失败次数，再用 $\\sqrt{\\hat p(1-\\hat p)/n}$。由目标 margin of error 反推样本量时向上取整。"],
      ["Interpretation", "95% 指在条件成立时，重复抽样构造的区间长期约有 95% 覆盖固定参数。写结论时带上参数、总体和单位。"],
    ],
  },
  {
    week: 10, title: "Simple Linear Regression", zh: "简单线性回归",
    topics: [
      ["Scatterplot & Correlation", "先看方向、形状、离散和异常点。$r$ 描述线性关联，斜率的大小受单位影响。"],
      ["Least Squares & Prediction", "$b_1=S_{xy}/S_{xx}$，$b_0=\\bar y-b_1\\bar x$。先判断 $x$ 是否超出观测范围。Residual 等于 observed − fitted。"],
      ["SSE, SST & R²", "带截距的最小二乘中，$SST=SSR+SSE$。响应有变异时，$R^2=1-SSE/SST$。简单线性回归的 residual standard error 为 $\\sqrt{SSE/(n-2)}$。"],
      ["Interpretation & Diagnostics", "斜率用「每多一个 $x$ 的单位，预测 $y$ 改变多少」解释。高 $R^2$ 仍要查看残差图、外推和因果证据。"],
    ],
  },
] as const;

export const reviewChecks = [
  {
    week: 2, prompt: "The question asks for the probability that a defective item came from supplier A. Which event belongs in the denominator?",
    options: ["Came from supplier A", "Defective and from supplier A", "Defective"], correct: 2,
    takeaway: "Given B → divide by P(B).",
    why: "已知次品，分母就包括所有来源的次品。分子只保留既是次品又来自 A 的部分。",
  },
  {
    week: 3, prompt: "For an integer-valued $X$, how do you express $P(X\u22653)$ using its CDF $F$?",
    options: ["$1-F(2)$", "$1-F(3)$", "$F(3)$"], correct: 0,
    takeaway: "At least 3 includes 3. Its complement ends at 2.",
    why: "CDF 在端点处包含等号。用 $1-F(3)$ 会把正好 3 次也扣掉。",
  },
  {
    week: 6, prompt: "Arrivals follow a homogeneous Poisson process at 12 per hour. What is the expected number in the next 10 minutes?",
    options: ["12", "2", "120"], correct: 1,
    takeaway: "Match the time unit before multiplying rate by duration.",
    why: "10 分钟是 $1/6$ 小时。每小时 12 次乘以 $1/6$ 小时，参数为 2。",
  },
  {
    week: 8, prompt: "For a continuous normal variable, which cumulative probability gives the upper endpoint of a central 90% interval?",
    options: ["0.90", "0.05", "0.95"], correct: 2,
    takeaway: "For central 90%, split the remaining 10% into two tails.",
    why: "右尾留 5%，所以右端点左边累计了 95%。",
  },
  {
    week: 9, prompt: "An independent random sample of 16 observations comes from a normal population. Only the sample standard deviation is given. Which reference distribution is used for a 95% confidence interval for the mean?",
    options: ["$t$ with 15 degrees of freedom", "$t$ with 16 degrees of freedom", "Standard normal"], correct: 0,
    takeaway: "When using sample SD for a mean t interval, use df = n − 1.",
    why: "给的是样本标准差 $s$，且题设满足小样本 t 区间的条件。估计了样本均值后，标准差对应的自由度是 $16-1$。",
  },
  {
    week: 10, prompt: "An observed response is 18 and its fitted value is 21. What does the residual tell you?",
    options: ["$+3$. The model underestimates.", "$-3$. The model overestimates.", "$-3$. The model underestimates."], correct: 1,
    takeaway: "Residual = observed − fitted. A negative residual means overprediction.",
    why: "实际值减预测值等于 $18-21=-3$。预测比实际大 3 个单位。",
  },
] as const;

export const reviewTraps = [
  {
    week: 5, test2: true, title: "At least vs. more than", cue: "Write the event before entering a CDF.",
    cases: [
      ["At least 3", "$P(X\\ge3)=1-F(2)$", "3 属于目标事件，补集到 2。"],
      ["More than 3", "$P(X>3)=1-F(3)$", "3 不属于目标事件，补集到 3。"],
    ],
  },
  {
    week: 2, test2: false, title: "Probability of evidence vs. source given evidence", cue: "Locate the condition and name the denominator.",
    cases: [
      ["What proportion of all items are defective?", "$P(D)=\\sum_i P(A_i)P(D\\mid A_i)$", "总次品率把所有来源的次品路径加起来。"],
      ["Given a defective item, what is the probability it came from A?", "$P(A\\mid D)=P(A\\cap D)/P(D)$", "现在分母换成所有次品，分子是 A 的次品。"],
    ],
  },
  {
    week: 6, test2: true, title: "Arrival count vs. waiting time", cue: "Define the random variable and write its units.",
    cases: [
      ["Number of arrivals in the next 10 minutes in a homogeneous Poisson process at 6 per hour", "$X\\sim\\operatorname{Pois}(1)$", "固定时间，数事件。参数 $6(10/60)=1$。"],
      ["Hours until the next arrival in the same process", "$T\\sim\\operatorname{Exp}(6)$", "固定下一次事件，量时间。参数仍用每小时的事件率。"],
    ],
  },
  {
    week: 9, test2: true, title: "Individual value vs. sample mean", cue: "Underline the random quantity the probability refers to.",
    cases: [
      ["One observation from a normal population with SD 12", "$z=(x-\\mu)/12$", "一个人的值，使用个体标准差。"],
      ["The mean of 36 independent observations from that population", "$z=(\\bar x-\\mu)/(12/\\sqrt{36})$", "概率对应样本均值，用标准误 2。"],
    ],
  },
  {
    week: 9, test2: false, title: "z interval vs. t interval", cue: "An independent sample of 16 from a normal population has mean 52. Construct a 95% CI for the mean.",
    cases: [
      ["The population standard deviation is 8.", "$52\\pm 1.96(8/\\sqrt{16})=[48.08,55.92]$", "已知总体标准差。用标准正态临界值。"],
      ["The sample standard deviation is 8.", "$52\\pm 2.131(8/\\sqrt{16})\\approx[47.74,56.26]$", "样本标准差本身也会随抽样变化。t 临界值为这层不确定性留出更多宽度，自由度为 15。"],
    ],
  },
  {
    week: 9, test2: true, title: "At least 15% vs. over 15%",
    cue: "In 20 independent trials, let K be the number of successes. Translate each event before choosing the calculation.",
    cases: [
      ["The sample proportion is at least 15%.", "$K/20\\ge0.15\\iff K\\ge3$", "恰好 3 次是 15%，算在里面。"],
      ["The sample proportion is over 15%.", "$K/20>0.15\\iff K\\ge4$", "恰好 3 次不够。从 4 次起算。"],
    ],
  },
  {
    week: 10, test2: true, title: "Slope, residual and R²", cue: "Name the quantity before interpreting it.",
    cases: [
      ["Observed response 10, fitted response 7", "$e=10-7=+3$", "正残差表示低估，单位是响应变量的单位。"],
      ["Fitted sample has $R^2=0.80$", "The fitted model explains 80% of the observed variation in the response.", "这里解释的是相对均值基线的变异比例。斜率和因果关系需要各自的证据。"],
    ],
  },
] as const;

export const test2Sampling = [
  reviewWeeks[8].topics[0],
  ["Sample Proportion", "令 $K$ 为成功次数。独立 Bernoulli 样本下 $K\\sim\\operatorname{Bin}(n,p)$ 且 $\\hat p=K/n$。求概率时先把比例事件翻译成整数计数，再判断用精确二项还是正态近似。"],
  ["Standard Error & Sample Size", "$SE(\\bar X)=\\sigma/\\sqrt n$；$SE(\\hat p)=\\sqrt{p(1-p)/n}$。给定真实 $p$ 时用 $p$。由 SE 上限解出 $n$ 后向上取整。"],
  ["Exact vs. Approximate", "正态总体的样本均值精确正态。偏态总体下，大样本才适合用 CLT 近似。比例题若预期成功或失败次数太少，优先用精确二项。"],
] as const;

type ReviewQuestion = {
  week: number;
  prompt: string;
  options: readonly string[];
  correct: number;
  takeaway: string;
  why: string;
};

export const test2Checks: readonly ReviewQuestion[] = [
  {
    week: 5, prompt: "Each of 12 items is defective with probability 0.04, independently of the others. How would you calculate the probability of at least one defect?",
    options: ["$1-0.04^{12}$", "$1-0.96^{12}$", "$0.96^{12}$"], correct: 1,
    takeaway: "At least one = 1 − probability of zero.",
    why: "零件全合格的概率是 $0.96^{12}$，用 1 减掉它。",
  },
  reviewChecks[2],
  {
    week: 7, prompt: "A time is uniformly distributed from 4 to 12 minutes. What portion of the support contributes to the probability that the time is between 2 and 7 minutes?",
    options: ["2 to 7", "2 to 4", "4 to 7"], correct: 2,
    takeaway: "Intersect the requested interval with the support first.",
    why: "2 至 4 分钟没有概率质量。符合条件的长度是 $7-4=3$，所以概率为 $3/8$。",
  },
  reviewChecks[3],
  {
    week: 9, prompt: "A population has standard deviation 24. What standard error should you use for the mean of 36 independent observations?",
    options: ["4", "$2/3$", "24"], correct: 0,
    takeaway: "For a sample mean, divide individual SD by the square root of n.",
    why: "现在看的是 36 个观测的平均数，每次重复抽样只得到一个均值。标准误为 $24/\\sqrt{36}=4$。",
  },
  reviewChecks[5],
];

const mixedTest2: readonly ReviewQuestion[] = [
  {
    week: 9, prompt: "In 20 independent trials with success probability 0.10, let $\\hat p$ be the observed proportion of successes. Which count event is equivalent to $\\hat p>0.15$?",
    options: ["At least 3 successes", "At least 4 successes", "More than 4 successes"], correct: 1,
    takeaway: "Convert the proportion threshold to a count before setting the integer boundary.",
    why: "若 $K$ 为成功次数，$K/20>0.15$ 等价于 $K>3$，即 $K\\ge4$。有精确二项模型，可以用 $1-P(K\\le3)$。",
  },
  {
    week: 8, prompt: "A waiting time is exponential and has mean 6 minutes. You have already waited 4 minutes. What is the probability of waiting more than 7 minutes in total?",
    options: ["$e^{-7/6}$", "$e^{-4/6}$", "$e^{-3/6}$"], correct: 2,
    takeaway: "Subtract elapsed time when the question gives a total deadline.",
    why: "总时间超过 7 分钟，等价于现在起再等超过 3 分钟。由 memorylessness，概率为 $e^{-3/6}\\approx0.607$。",
  },
  {
    week: 10, prompt: "A simple least-squares line with an intercept has negative slope and $R^2=0.49$. What is the sample correlation?",
    options: ["$-0.70$", "$-0.49$", "$+0.70$"], correct: 0,
    takeaway: "In simple regression with an intercept, take the square root of R² and use the slope’s sign.",
    why: "绝对值为 $\\sqrt{0.49}=0.70$，而斜率和相关系数同号，所以 $r=-0.70$。",
  },
  {
    week: 6, prompt: "Arrivals follow a homogeneous Poisson process at a rate of 9 per hour. What is the probability of at least one arrival in the next 20 minutes?",
    options: ["$1-e^{-9}$", "$1-e^{-3}$", "$3e^{-3}$"], correct: 1,
    takeaway: "Use the expected count for the requested window, then check the tail.",
    why: "20 分钟的参数为 $9/3=3$。至少一次用零次的补集，得 $1-e^{-3}\\approx0.950$。$3e^{-3}$ 只算正好一次。",
  },
  {
    week: 5, prompt: "A reward is £11 on success and £3 otherwise. The probability of success is 0.25. What is the variance of the reward?",
    options: ["1.5", "8", "12"], correct: 2,
    takeaway: "When a Bernoulli indicator is scaled by b, its variance is multiplied by b².",
    why: "若 $I$ 为成功指示变量，奖励为 $3+8I$，方差为 $8^2(0.25)(0.75)=12$ 平方英镑。",
  },
  {
    week: 9, prompt: "A population has SD 9. How large must an independent sample be for the standard error of its mean to be at most 2?",
    options: ["20", "21", "41"], correct: 1,
    takeaway: "Solve the inequality for n and round up.",
    why: "$9/\\sqrt n\\le2$ 给出 $n\\ge20.25$。最小整数是 21。取 20 会让标准误仍大于 2。",
  },
  {
    week: 7, prompt: "A measurement is normally distributed with mean 60 and SD 5. Its top 10% begins approximately at what value? Use $\\Phi(1.282)=0.90$.",
    options: ["53.59", "66.41", "92.05"], correct: 1,
    takeaway: "For a top 10% cutoff, look up the 90th percentile.",
    why: "右侧留 10%，所以左侧累计概率为 0.90。换回原单位得到 $60+5(1.282)=66.41$。",
  },
  {
    week: 10, prompt: "A simple least-squares regression with an intercept is fitted to 14 data pairs. The residual sum of squares is 48. What is the residual standard error?",
    options: ["$\\sqrt{48/14}$", "4", "2"], correct: 2,
    takeaway: "For a fitted slope and intercept, residual SD uses n − 2 degrees of freedom.",
    why: "用 $\\sqrt{48/(14-2)}=2$。4 是开平方前的方差估计。",
  },
];

export const mixedQuestions = {
  test2: mixedTest2,
  full: [
    mixedTest2[0],
    {
      week: 1, prompt: "A small data set of salaries has one unusually large value. Which pair of summaries is more resistant to that value?",
      options: ["Mean and standard deviation", "Median and IQR", "Mean and range"], correct: 1,
      takeaway: "For resistance to outliers, use median and IQR.",
      why: "中位数和四分位数按排序位置确定。改变一个仍为最大值的观测，通常对它们的影响小于对均值和标准差的影响。",
    },
    mixedTest2[3],
    {
      week: 4, prompt: "A continuous random variable has CDF values $F(2)=0.30$ and $F(4)=0.72$. What is $P(2<X<4)$?",
      options: ["0.42", "0.28", "0.72"], correct: 0,
      takeaway: "An interval probability is the difference of cumulative probabilities.",
      why: "从累计到 4 的面积减去累计到 2 的面积，得 $0.72-0.30=0.42$。连续变量的单点概率为 0。",
    },
    mixedTest2[2],
    mixedTest2[1],
    mixedTest2[4],
    {
      week: 2, prompt: "Two disjoint events A and B both have positive probability. Which statement must be true?",
      options: ["They are independent.", "$P(A\\mid B)=P(A)$", "$P(A\\cap B)<P(A)P(B)$"], correct: 2,
      takeaway: "Disjoint positive-probability events cannot be independent.",
      why: "互斥使交集概率为 0，两者各自的概率都大于 0，所以其乘积大于 0。",
    },
    mixedTest2[6],
    {
      week: 3, prompt: "A random variable X has variance 3. What is the variance of $Y=2-4X$?",
      options: ["48", "12", "50"], correct: 0,
      takeaway: "An additive constant leaves variance unchanged. Square the scale factor.",
      why: "加 2 只移动中心。每个离均值的偏差乘以 $-4$，平方偏差乘以 16，方差为 $16(3)=48$。",
    },
  ] satisfies ReviewQuestion[],
};
