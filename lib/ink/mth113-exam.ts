type WorkedStep = {
  work: string;
  reasonZh: string;
};

type ExamQuestion = {
  type: string;
  source: number;
  prompt: string;
  answer: string;
  steps: WorkedStep[];
};

type ExamWeek = {
  week: number;
  title: string;
  questions: ExamQuestion[];
};

function question(
  type: string, source: number, prompt: string, answer: string, ...steps: WorkedStep[]
): ExamQuestion {
  return { type, source, prompt, answer, steps };
}

export const examWeeks: ExamWeek[] = [
  {
    week: 1,
    title: "Descriptive Statistics",
    questions: [
      question("describe", 1,
        "A lecturer randomly selects 60 students from a course and records their degree programme, number of quiz attempts, and time spent studying online. Identify the population and sample, then classify the three variables.",
        "The population is all students enrolled in the course. The sample is the 60 selected students. Degree programme is categorical, number of attempts is discrete numerical, and time is continuous numerical.",
        {
          work: "Identify whom the study is about and whom it actually observes. Then distinguish labels, counts, and measurements.",
          reasonZh: "先区分研究范围和实际记录范围，才能判断哪个是总体、哪个是样本。对象确定后，每个记录项再看是名称、整数个数，还是可在区间内取值的测量。",
        },
      ),
      question("frequency", 3,
        "The scores of 20 students are grouped into 50–59, 60–69, 70–79, 80–89, and 90–99, with frequencies 2, 4, 5, 6, and 3 respectively. Find each class’s relative frequency and the cumulative relative frequency below 80.",
        "The relative frequencies are 10%, 20%, 25%, 30%, and 15%. The cumulative relative frequency below 80 is 55%.",
        {
          work: "Divide each frequency by 20. Scores below 80 belong to the first three classes, so their combined relative frequency is $(2+4+5)/20=0.55$.",
          reasonZh: "用同一个分母 20，把各组人数换成在全班的占比。低于 80 分恰好覆盖前三个完整的组，因此把这三组人数加起来，再用同一个分母。",
        },
      ),
      question("sample-stats", 5,
        "Ten students report studying for 2, 3, 3, 4, 5, 5, 6, 7, 9, and 14 hours. Find the mean, median, mode, range, sample variance, and sample standard deviation.",
        "Mean 5.8 hours, median 5 hours, modes 3 and 5 hours, range 12 hours. Sample variance is approximately 12.6222 hours² and sample standard deviation is approximately 3.5528 hours.",
        {
          work: "The sum is 58. Both middle values are 5. The values 3 and 5 each appear twice. The range is $14-2$.",
          reasonZh: "这几项看数据的不同特征。总时长除以人数给均值，排序后才知道中间位置和最大、最小值，数每个值出现几次则能找众数。",
        },
        {
          work: "The sum of squares is 450. Calculate $s^2=[450-10(5.8)^2]/(10-1)$ and take the square root.",
          reasonZh: "上一步的均值 5.8 也是计算离差的中心。平方和减去 $n\\bar x^2$ 得到总平方离差，再用样本方差的分母 $n-1$。最后开平方，把单位从小时²换回小时。",
        },
      ),
      question("iqr", 6,
        "The ordered study times, in hours, are 2, 3, 3, 4, 5, 5, 6, 7, 9, and 14. Use the medians of the lower and upper halves as quartiles. Find the five-number summary and IQR, then apply the 1.5 IQR rule to identify outliers.",
        "The five-number summary is $(2,3,5,7,14)$, and the IQR is 4. Only 14 is an outlier.",
        {
          work: "The median of the lower five observations is 3 and that of the upper five is 7. The fences are $3-1.5(4)=-3$ and $7+1.5(4)=13$.",
          reasonZh: "先找到上下半组的中位数，才能知道中间一半的数据横跨多宽。这个宽度就是 IQR。把它乘 1.5，从两侧四分位数各向外延伸一次，就得到判异常的范围，所以最大值 14 仍记在五数概括里，同时被标作异常值。",
        },
      ),
    ],
  },
  {
    week: 2,
    title: "Probability",
    questions: [
      question("event-rules", 2,
        "Suppose $P(A)=0.55$, $P(B)=0.40$, and $P(A\\cap B)=0.20$. Find $P(A^c)$, $P(A\\cup B)$, $P(A\\cap B^c)$, and the probability that neither event occurs.",
        "The probabilities are 0.45, 0.75, 0.35, and 0.25, respectively.",
        {
          work: "Use $1-P(A)$ for the complement, $0.55+0.40-0.20$ for the union, and $0.55-0.20$ for A alone.",
          reasonZh: "画出 A 和 B 的重叠区域，就知道每问应在哪块上做加减。合并两块会把重叠的部分算两次，只发生 A 则需要从 A 中拿掉重叠部分。",
        },
        {
          work: "Neither event occurring is $(A\\cup B)^c$. Its probability is $1-0.75$.",
          reasonZh: "上一行的 0.75 包含「至少一个发生」的全部情况。现在要求的是这块之外的所有情况，直接从 1 扣除即可。",
        },
      ),
      question("counting", 3,
        "A batch of 12 items contains 4 defective items. Three items are selected uniformly without replacement, with order ignored. Find the probability of exactly one defective item and the probability of at least one defective item.",
        "Exactly one has probability $28/55$. At least one has probability $41/55$.",
        {
          work: "There are $\\binom{12}{3}=220$ possible samples. There are $\\binom41\\binom82=112$ samples containing exactly one defective item.",
          reasonZh: "每组无序三件样本等可能，所以先数分母。恰好一件次品时，每一种次品选择都可以和每一种两件合格品的选择搭配，因此把两类选法相乘得到分子，再除以 220。",
        },
        {
          work: "For at least one, take the complement of drawing three nondefective items. This gives $1-\\binom83/\\binom{12}{3}=1-56/220=41/55$.",
          reasonZh: "至少一件包含一件、两件和三件三种情况。它唯一漏掉的是三件全合格，因此沿用上一步同样的 220 作分母，只数全合格这一类再取补。",
        },
      ),
      question("conditional", 5,
        "Of 250 customers, 96 of the 120 existing customers and 78 of the 130 new customers recommend the brand. Select a customer at random. Find the probability of recommending given that the customer is existing, and the probability of being an existing customer given a recommendation. Are the events independent?",
        "The conditional probabilities are $96/120=0.80$ and $96/174=16/29\\approx0.5517$, respectively. The events are dependent.",
        {
          work: "The numerator counts the same 96 customers in both cases. The denominators are the 120 existing customers and the 174 customers who recommend the brand, respectively.",
          reasonZh: "两问的分子都是「老客户且推荐」的 96 人。条件决定抽样范围，在老客户里抽的分母是 120，在推荐者里抽则是 174。",
        },
        {
          work: "The overall recommendation rate is $174/250=0.696$. That differs from the rate of 0.80 among existing customers.",
          reasonZh: "独立意味着知道客户是老客户以后，推荐的概率也不变。因此拿上一步的 $96/120$ 与全体推荐率 $174/250$ 作比较，不相等就排除独立。",
        },
      ),
      question("product", 6,
        "Three components operate independently, with probabilities 0.98, 0.97, and 0.95 of working. Find the probability that all three work and the probability that at least one fails.",
        "All three work with probability 0.90307. At least one fails with probability 0.09693.",
        {
          work: "Multiply the three probabilities of working. Then subtract the result from 1 to find the probability of at least one failure.",
          reasonZh: "相互独立让三个「正常」可以直接相乘。题目第二问的反面恰好就是第一问，所以已算出的 0.90307 可以直接复用，从 1 扣掉就是至少一个故障的概率。",
        },
      ),
      question("total", 7,
        "Suppliers A, B, and C provide 50%, 30%, and 20% of a factory’s parts, respectively. Their defect rates are 1%, 3%, and 4%. A part is selected at random from all incoming parts. What is the probability that it is defective?",
        "The probability of a defect is 0.022, or 2.2%.",
        {
          work: "Find each joint probability of a supplier and a defect. The three values are $0.50(0.01)=0.005$, $0.30(0.03)=0.009$, and $0.20(0.04)=0.008$.",
          reasonZh: "先按来源分组。1% 的分母只有 A 的零件，乘上 A 的供货份额 50%，才换成「所有零件中来自 A 且为次品」的概率。B 和 C 同理。",
        },
        {
          work: "The three cases are mutually exclusive and cover all defects. Add their probabilities to obtain 0.022.",
          reasonZh: "上一步把三条路径的分母都统一成所有零件，而且一件零件只来自一家。现在可以把三个互斥情形加起来，得到不区分来源的总次品率。",
        },
      ),
      question("bayes", 8,
        "Suppliers A, B, and C provide 50%, 30%, and 20% of all parts, respectively, and have defect rates of 1%, 3%, and 4%. A randomly selected part is defective. Find the conditional probability that it came from each supplier. Which supplier is most likely?",
        "For A, B, and C, the probabilities are $5/22$, $9/22$, and $8/22$, respectively. B is most likely.",
        {
          work: "Let $D$ be the event that a part is defective. The targets are $P(A\\mid D)$, $P(B\\mid D)$, and $P(C\\mid D)$.",
          reasonZh: "题目已经告诉你抽到的是次品，现在所有次品才是新的比较范围。所求的是这个范围内各供应商各占多少，所以需要总次品概率作共同分母。",
        },
        {
          work: "Calculate $P(A\\cap D)=0.50(0.01)=0.005$, $P(B\\cap D)=0.30(0.03)=0.009$, and $P(C\\cap D)=0.20(0.04)=0.008$. Their sum is $P(D)=0.022$.",
          reasonZh: "各供应商的次品率以自己的产量作分母。先乘供货份额，把它们换成占所有零件的概率，才能相加得到统一的分母 0.022。",
        },
        {
          work: "Divide the three joint probabilities by the shared denominator 0.022. B has the largest numerator, 0.009.",
          reasonZh: "每家拿自己的次品路径除以共同分母。分母一样，比较来源只需比较分子。B 的单家次品率低于 C，但供货份额较大，最终分子反而更大。",
        },
      ),
    ],
  },
  {
    week: 3,
    title: "Discrete Random Variables",
    questions: [
      question("pmf", 2,
        "The variable $X$ takes values $0,1,2,3,4$ with probability mass $p(x)=c(x+1)$ and has zero mass elsewhere. Find $c$, $P(X\\ge3)$, and $P(X\\text{ is even})$.",
        "$c=1/15$, $P(X\\ge3)=3/5$, and the probability of an even value is $3/5$.",
        {
          work: "The total probability is $c(1+2+3+4+5)=1$. The first event contains 3 and 4. The second contains 0, 2, and 4. Sum the masses for each event.",
          reasonZh: "事件概率要加实际的概率质量，先用总和为 1 求出比例常数 $c$。有了这把统一的尺度，再按每问的范围选取相应的概率相加。",
        },
      ),
      question("discrete-cdf", 3,
        "The values of $X$ are $0,1,2,3,4$, with probabilities 0.10, 0.20, 0.35, 0.25, and 0.10 respectively. Find $F(x)$ at all five support points, then find $P(X<3)$, $P(X\\ge2)$, and $P(1<X\\le4)$.",
        "The CDF values are 0.10, 0.30, 0.65, 0.90, and 1. The three event probabilities are 0.65, 0.70, and 0.70, respectively.",
        {
          work: "Form cumulative sums. On this integer support, $P(X<3)=F(2)$ and $P(X\\ge2)=1-F(1)$.",
          reasonZh: "先把逐点概率累加成 CDF，接下来每问都能由累计值读取。因为 $X$ 只取整数，小于 3 就是到 2 为止，大于等于 2 就是从全体扣掉到 1 为止。",
        },
        {
          work: "$P(1<X\\le4)=F(4)-F(1)$. Subtracting the CDF at 1 excludes the mass at $X=1$.",
          reasonZh: "到 4 为止的累计概率还含 1 及其左侧。减掉到 1 为止的累计值，才恰好只保留左端开、右端闭的那段。",
        },
      ),
      question("discrete-moments", 4,
        "A customer’s number of service calls in one year, $X$, takes the values $0,1,2,3,4$ with probabilities 0.55, 0.25, 0.12, 0.06, and 0.02 respectively. Find $E(X)$, $E(X^2)$, $\\operatorname{Var}(X)$, and the standard deviation.",
        "$E(X)=0.75$, $E(X^2)=1.59$, and $\\operatorname{Var}(X)=1.0275$. The standard deviation is approximately 1.0137.",
        {
          work: "Weight $x$ and $x^2$ by their corresponding probabilities. Calculate $1.59-0.75^2$ and take the square root.",
          reasonZh: "想求方差，先准备两项，因为方差等于二次矩减去均值的平方。二次矩要先把每个取值平方再加权。减完得到的仍是平方单位，开根才是标准差。",
        },
      ),
      question("linear-transform", 5,
        "Annual warranty cost per customer is $C=30+180X$ yuan, where the number of calls $X$ has $E(X)=0.75$ and $\\operatorname{Var}(X)=1.0275$. Find $E(C)$, $\\operatorname{Var}(C)$, and the standard deviation of cost.",
        "The expected cost is 165 yuan, the variance is 33291 yuan², and the standard deviation is approximately 182.46 yuan.",
        {
          work: "Calculate $E(C)=30+180(0.75)$. The fixed cost shifts the distribution, and scaling by 180 multiplies variance by $180^2$. Take the square root before rounding.",
          reasonZh: "期望按原公式变换，固定费用与报修费都确实计入平均成本。算波动时，人人都增加同样的 30 元，所以各人相对平均的距离只被 180 放大，方差就乘 $180^2$。",
        },
      ),
    ],
  },
  {
    week: 4,
    title: "Continuous Random Variables",
    questions: [
      question("density", 2,
        "The density of $X$ on $0<x<4$ is $f(x)=kx$, with zero density elsewhere. Find $k$, the CDF for all real values, and $P(1<X<3)$.",
        "$k=1/8$. The CDF $F(x)$ is 0 for $x\\le0$, $x^2/16$ for $0<x<4$, and 1 for $x\\ge4$. The interval probability is $1/2$.",
        {
          work: "Set $\\int_0^4 kx\\,dx=8k=1$ to find $k$. Within the support, integrate from 0 to $x$.",
          reasonZh: "先定 $k$ 才知道密度曲线真实的高度。用整块面积为 1 定尺度，再从 0 积到任意阈值，得到该点左侧累计了多少。",
        },
        {
          work: "Subtract the two CDF values: $F(3)-F(1)=9/16-1/16$.",
          reasonZh: "上一步的 $F(3)$ 包含了 1 左侧的面积。减去同一条曲线上的 $F(1)$，就能只留下 1 到 3 之间的面积。",
        },
      ),
      question("continuous-moments", 2,
        "The density of $X$ is $f(x)=x/8$ for $0<x<4$ and zero elsewhere. Find $E(X)$, $E(X^2)$, $\\operatorname{Var}(X)$, and the standard deviation.",
        "The results, in order, are $8/3$, $8$, $8/9$, and $2\\sqrt2/3$.",
        {
          work: "Use $\\int_0^4 x(x/8)\\,dx$ and $\\int_0^4 x^2(x/8)\\,dx$ to find the first and second moments. Calculate $8-(8/3)^2$, then take the square root.",
          reasonZh: "两次积分各有用途。一次矩找分布的中心，二次矩提供平方量的平均。于是可以用二次矩减中心的平方，得到围绕中心的方差，再开根回到原单位。",
        },
      ),
      question("quantile", 3,
        "The density of $X$ is $2(1-x)$ for $0<x<1$ and zero elsewhere. Find its median.",
        "$m=1-1/\\sqrt2\\approx0.2929$.",
        {
          work: "Integrate the density up to $m$ to obtain $F(m)=2m-m^2$ for $0<m<1$.",
          reasonZh: "中位数要求左侧面积为一半。题目给的是密度，所以先积分得到阈值左侧累计了多少。",
        },
        {
          work: "Set $F(m)=0.5$. The roots are $m=1\\pm1/\\sqrt2$. Keep the root in $(0,1)$.",
          reasonZh: "接下来反过来求阈值。让左侧面积等于 0.5 后会出现两个代数根，但上一行的 CDF 公式只在支撑区间内成立，超出范围的根必须舍去。",
        },
      ),
    ],
  },
  {
    week: 5,
    title: "Bernoulli & Binomial",
    questions: [
      question("bernoulli", 1,
        "A randomly selected product is defective with probability 7%. Set $X=1$ if it is defective and $X=0$ otherwise. Write the PMF and find $E(X)$ and $\\operatorname{Var}(X)$.",
        "$P(X=1)=0.07$ and $P(X=0)=0.93$. The mean is 0.07 and the variance is 0.0651.",
        {
          work: "The mean of the indicator equals the success probability $p$. Its variance is $p(1-p)=0.07(0.93)$.",
          reasonZh: "一次抽检只有合格和次品，因此两项概率相加为 1。用 0 和 1 表示以后，均值就只剩取 1 的概率，而 $X^2=X$ 让方差变成 $p-p^2$。",
        },
      ),
      question("binomial", 3,
        "Let $X\\sim\\operatorname{Bin}(20,0.15)$. Find $P(X=3)$, $P(X\\le2)$, $P(X\\ge4)$, the mean, and the standard deviation.",
        "The three probabilities are approximately 0.2428, 0.4049, and 0.3523. The mean is 3 and the standard deviation is approximately 1.5969.",
        {
          work: "Let $b_k=\\binom{20}k(0.15)^k(0.85)^{20-k}$. The three expressions are $b_3$, $b_0+b_1+b_2$, and $1-(b_0+b_1+b_2+b_3)$, respectively.",
          reasonZh: "二项公式一次只给一个整数点。把三个问法先翻成「恰好 3」「0 到 2」「排除 0 到 3」，就知道何时直接代入、何时相加、何时取补。",
        },
        {
          work: "Use $np=3$ for the mean and $\\sqrt{np(1-p)}=\\sqrt{2.55}$ for the standard deviation.",
          reasonZh: "概率的各问已经求完。均值和方差可以改从 20 个独立的 0–1 试验出发，把单次的均值和方差分别加起来。最后对总方差开根。",
        },
      ),
      question("binomial-size", 4,
        "Each item is independently defective with probability 3%. If 10 items are inspected, what is the probability of finding at least one defect? What is the minimum number of inspections needed to make this probability at least 95%?",
        "The probability for 10 items is approximately 0.2626. The minimum is 99 inspections.",
        {
          work: "For $n$ items, the probability of at least one defect is $1-0.97^n$. Solve $0.97^n\\le0.05$.",
          reasonZh: "先写一个能用于任意检查件数的概率式。独立性使「全部合格」变成 $0.97^n$，取补得到至少一个次品的概率。于是可以先代入 10，也可以把同一个式子拿来反求样本量。",
        },
        {
          work: "Dividing by the negative number $\\ln(0.97)$ reverses the inequality, giving $n\\ge\\ln(0.05)/\\ln(0.97)\\approx98.35$. Round up.",
          reasonZh: "$n$ 在指数上，所以取对数把它移下来。由于底数小于 1，合格的概率随件数下降。要让次品发现率达到目标，就选不小于临界值的最小整数 99。",
        },
      ),
    ],
  },
  {
    week: 6,
    title: "Poisson & Geometric",
    questions: [
      question("poisson", 1,
        "Calls arrive at a centre according to a homogeneous Poisson process at a rate of 6 per hour. Let $X$ count calls in the next 20 minutes. State its distribution and find $P(X=0)$, $P(X\\le2)$, and $P(X\\ge3)$.",
        "$X\\sim\\operatorname{Pois}(2)$. The three probabilities are approximately 0.1353, 0.6767, and 0.3233.",
        {
          work: "Twenty minutes is $1/3$ of an hour, so the Poisson parameter is $6(1/3)=2$. Use $p_k=e^{-2}2^k/k!$ for the individual probabilities.",
          reasonZh: "泊松参数描述当前观察窗内平均发生多少次。先把 20 分钟换成小时，把每小时 6 次换成这段时间平均 2 次，才能把参数代入概率公式。",
        },
        {
          work: "$P(X\\le2)=e^{-2}(1+2+2)$. At least three calls is the complement of this event.",
          reasonZh: "上一行只给每个整数点的概率。至多 2 次包含 0、1、2，要把三项相加。至少 3 次覆盖剩下的全部情况，因此直接取补。",
        },
      ),
      question("poisson-approx", 3,
        "Let $X\\sim\\operatorname{Bin}(500,0.004)$. Use a Poisson approximation to estimate $P(X\\le1)$ and explain why the approximation is reasonable.",
        "$3e^{-2}\\approx0.4060$.",
        {
          work: "The number of trials is large and the success probability is small, so use $\\lambda=np=2$. Add the probabilities of zero and one success.",
          reasonZh: "题目允许用泊松近似二项，先用 $np$ 把平均成功次数保留下来，得到近似模型。然后把原问法「至多一次」原样用到新模型，只加 0 和 1 两项。",
        },
      ),
      question("geometric", 4,
        "Each phone call independently results in a sale with probability 20%. Let $T$ be the number of calls up to and including the first sale. Find $P(T=4)$, $P(T\\le4)$, $E(T)$, and $\\operatorname{Var}(T)$.",
        "The results, in order, are 0.1024, 0.5904, 5, and 20.",
        {
          work: "A first sale on call four requires three failures followed by one success, with probability $0.8^3(0.2)$. For a sale by call four, subtract the probability of four failures from 1.",
          reasonZh: "先确定题意是「等到第一次成功」。因此恰好第 4 次对应失败三次后成功一次，而第 4 次以内等价于排除前四次都失败。两种问法都来自同一组独立试验。",
        },
        {
          work: "The mean and variance are $1/p$ and $(1-p)/p^2$, respectively.",
          reasonZh: "既然变量数的是「包含成功那一次」的等待次数，就用支撑从 1 开始的几何分布对应的均值和方差。",
        },
      ),
    ],
  },
  {
    week: 7,
    title: "Uniform & Normal",
    questions: [
      question("uniform", 1,
        "Let $X\\sim U(5,17)$. Find $P(8<X<14)$, $P(X>11)$, $E(X)$, $\\operatorname{Var}(X)$, and the 80th percentile.",
        "The results, in order, are $1/2$, $1/2$, 11, 12, and 14.6.",
        {
          work: "The support has length 12, and each target interval has length 6. The mean is the midpoint, and the variance is $12^2/12$.",
          reasonZh: "均匀分布下，左边或中间的概率取决于区间占全长的比例，所以长 6 的范围各占一半。均值与方差则描述整个支撑区间，要用中点和全长。",
        },
        {
          work: "Move $0.8(12)$ units from the lower endpoint. The percentile is $5+0.8(12)$.",
          reasonZh: "前一步是拿长度换概率，这一步倒过来。要使左边面积占 80%，就从 5 向右移动全长的 80%。",
        },
      ),
      question("normal-area", 3,
        "Let $Z\\sim N(0,1)$. Use $\\Phi(0.75)=0.7734$, $\\Phi(1.20)=0.8849$, and $\\Phi(1.96)=0.9750$. Find $P(Z<0.75)$, $P(Z>1.20)$, $P(-1.20<Z<1.20)$, and $P(|Z|<1.96)$.",
        "The probabilities are 0.7734, 0.1151, 0.7698, and 0.9500, respectively.",
        {
          work: "Use $\\Phi$ for the left tail and its complement for the right tail. For a centred interval, apply symmetry $\\Phi(-z)=1-\\Phi(z)$ to get area $2\\Phi(z)-1$.",
          reasonZh: "给出的表值都是左侧累计面积。左尾可以直接用它，右尾从 1 扣掉它，中间则用两端的累计量相减。因为两端关于 0 对称，只查右边一次也能得到两端。",
        },
      ),
      question("normal-area", 4,
        "Let $X\\sim N(250,20^2)$. Use $\\Phi(-1)=0.1587$, $\\Phi(1.5)=0.9332$, and $\\Phi(2)=0.9772$. Find $P(X<230)$, $P(230<X<280)$, and $P(X>290)$.",
        "The probabilities are approximately 0.1587, 0.7745, and 0.0228, respectively.",
        {
          work: "Apply $z=(x-250)/20$ to obtain $-1,1.5,2$. For an interval subtract the lower CDF value from the upper one. For the upper tail use $1-\\Phi(2)$.",
          reasonZh: "给的是标准正态的表，原变量的阈值要先换成离均值几个标准差。标准化不会颠倒左右顺序，因此换完刻度，仍按左尾、两端相减、右尾取补的逻辑对应原来的三问。",
        },
      ),
    ],
  },
  {
    week: 8,
    title: "Normal Quantiles & Exponential",
    questions: [
      question("normal-quantile", 1,
        "Let $X\\sim N(100,15^2)$. Find the 90th percentile and central 95% interval. Use $z_{0.90}=1.282$ and $z_{0.975}=1.96$, where the subscript is the cumulative probability to the left.",
        "The 90th percentile is approximately 119.23. The central 95% interval is approximately $(70.6,129.4)$.",
        {
          work: "Transform the standard normal quantiles through $x=100+15z$. The central 95% leaves 2.5% in each tail, giving $100\\pm15(1.96)$.",
          reasonZh: "题目给了左侧面积，所以先找对应的标准正态位置，再乘 15、加 100 换回原尺度。中间 95% 左右各剩 2.5%，因此右端要用累计到 97.5% 的位置。",
        },
      ),
      question("exponential", 2,
        "Product lifetime $X$ is exponential with a rate of 0.1 per month. Find the mean and variance, then calculate $P(X>12)$ and $P(6<X<18)$.",
        "The mean is 10 months and the variance is 100 months². The probabilities are approximately 0.3012 and 0.3835.",
        {
          work: "Use $1/\\lambda$ and $1/\\lambda^2$ for the moments. The upper-tail probability is $e^{-0.1(12)}$. The interval probability is $e^{-0.1(6)}-e^{-0.1(18)}$.",
          reasonZh: "指数率确定这个分布的均值、方差和生存函数。超过 12 本身就是生存事件。6 到 18 之间则可以从活过 6 个月的人里，扣掉同样也活过 18 个月的人。",
        },
      ),
      question("exponential-quantile", 3,
        "The time between orders is exponential with a rate of 4 per hour. Find the average waiting time, the probability of receiving the next order within 10 minutes, and the 95th percentile of the waiting time.",
        "The average is 15 minutes, the probability is approximately 0.4866, and the 95th percentile is approximately 44.94 minutes.",
        {
          work: "In hours, the mean is $1/4$ and 10 minutes is $1/6$. For the probability use $1-e^{-4/6}$.",
          reasonZh: "率以小时给出，所以先把 10 分钟改成小时。问多久以内就算左侧累计概率，等价于把等得更久的那部分扣掉。",
        },
        {
          work: "Set $1-e^{-4t}=0.95$ and solve to get $t=-\\ln(0.05)/4$ hours. Multiply by 60 to convert to minutes.",
          reasonZh: "上一行用时间求概率。百分位反过来固定左侧概率为 0.95，再解时间。用同一小时尺度求解后，最后统一换回分钟。",
        },
      ),
      question("memoryless", 4,
        "Let $X\\sim\\operatorname{Exp}(0.25)$. Given $X>6$, find $P(X>10\\mid X>6)$. Verify your answer using the definition of conditional probability.",
        "The probability is $e^{-1}\\approx0.3679$.",
        {
          work: "After waiting six time units, the remaining threshold is $10-6$. Memorylessness gives $P(X>4)=e^{-0.25(4)}$.",
          reasonZh: "已知超过 6，问超过 10，就只剩 4 个时间单位的门槛。这里能把过去等的 6 个单位拿掉，是因为指数等待时间有无记忆性。",
        },
        {
          work: "Since $X>10$ implies $X>6$, divide the two survival probabilities to get $e^{-2.5}/e^{-1.5}$.",
          reasonZh: "不用无记忆性也可以核对。给定事件是超过 6，而超过 10 的样本肯定已经在这个范围内。因此用超过 10 的概率除以超过 6 的概率。",
        },
      ),
    ],
  },
  {
    week: 9,
    title: "Sampling & Confidence Intervals",
    questions: [
      question("sample-mean", 1,
        "Individual bottle fills are normally distributed with mean 500 mL and standard deviation 18 mL. An independent random sample contains 36 bottles. Find the distribution of the sample mean, $P(495<\\bar X<505)$, and its 97.5th percentile. Use $\\Phi(1.6667)\\approx0.9522$ and $z_{0.975}=1.96$, where the subscript is the cumulative probability to the left.",
        "$\\bar X\\sim N(500,3^2)$. The interval probability is about 0.9044 and the 97.5th percentile is approximately 505.88 mL.",
        {
          work: "The standard error is $18/\\sqrt{36}=3$. Standardise the endpoints to approximately $-1.6667$ and 1.6667, then use symmetry.",
          reasonZh: "要算的是 36 瓶均值的概率。均值的分布中心仍是 500，但标准化要用样本均值的标准误 3。单瓶的标准差 18 已经用来算出这个标准误。",
        },
        {
          work: "The percentile is $500+1.96(3)$.",
          reasonZh: "这一问给了概率，要沿上一行的标准化反向走。用同一个标准误把 1.96 换成 mL，再加回均值 500。",
        },
      ),
      question("sample-mean", 2,
        "Repair costs have a right-skewed distribution with mean 120 and standard deviation 48. For an independent random sample of size $n=64$, give the approximate distribution of the sample mean. Find the minimum sample size that makes its standard error at most 4.",
        "For $n=64$, $\\bar X$ is approximately $N(120,6^2)$. A standard error of at most 4 requires at least 144 observations.",
        {
          work: "Use the central limit theorem as an approximation for the sample mean. Its standard error at this sample size is $48/\\sqrt{64}=6$.",
          reasonZh: "右偏说的是单个维修费用。题目现在询问独立样本均值，所以用 CLT 得到近似形状，再用样本均值的标准误填入尺度。",
        },
        {
          work: "Solve $48/\\sqrt n\\le4$ to obtain $n\\ge(48/4)^2=144$.",
          reasonZh: "沿用上一步的标准误公式。要让标准误变小只能增大样本量，因此把上限 4 写成不等式，解出最小整数样本量。",
        },
      ),
      question("ci-z", 3,
        "An independent random sample of 49 parts from a normal population has a mean lifetime of 84.6 hours. The population standard deviation is 10.5 hours. Use a critical value of 1.96 to construct a 95% confidence interval for the population mean and give its margin of error.",
        "The interval is $(81.66,87.54)$ hours and the margin of error is 2.94 hours.",
        {
          work: "Use the known population standard deviation to find the standard error, $10.5/\\sqrt{49}=1.5$ hours.",
          reasonZh: "区间要估计总体均值，所以先算样本均值会波动多大。题目给出总体标准差，可以直接除以样本量的平方根得到标准误。",
        },
        {
          work: "The margin of error is $1.96(1.5)=2.94$ hours. Evaluate $84.6\\pm2.94$ for the two endpoints.",
          reasonZh: "95% 的临界值给出要走几个标准误，两者相乘就是区间半宽。从观测到的样本均值向两边各走这么远，就得到两个端点。",
        },
      ),
      question("ci-t", 4,
        "An independent random sample of 16 delivery times comes from an approximately normal population. The sample mean is 3.42 days and the sample standard deviation is 0.80 days. Use the $t$ critical value 2.131 to construct a 95% confidence interval for the population mean.",
        "The interval is approximately $(2.994,3.846)$ days.",
        {
          work: "Estimate the standard error as $s/\\sqrt n=0.20$ days. Use the given $t$ critical value for $16-1=15$ degrees of freedom.",
          reasonZh: "题目只给样本标准差，所以用它估计样本均值的标准误。估计时已经用样本求过一个均值，因此自由度是 15。在小样本近似正态条件下，用对应的 $t$ 分布查临界值。",
        },
        {
          work: "Multiply the standard error by 2.131 to obtain the margin of error, 0.4262 days. The endpoints come from $3.42\\pm0.4262$.",
          reasonZh: "标准误给波动的单位，临界值给要走几步。两者相乘得到半宽，再从样本均值向两边各走一次。",
        },
      ),
      question("ci-p", 5,
        "An independent random sample of 300 customers includes 132 who prefer in-app support. Check the large-sample condition and use a critical value of 1.645 to construct a 90% confidence interval for the population proportion.",
        "$\\hat p=0.44$, and both count conditions are met. The interval is approximately $(0.3929,0.4871)$.",
        {
          work: "Calculate $\\hat p=132/300=0.44$. The success and failure counts are 132 and 168, both at least 10.",
          reasonZh: "样本比例先定下区间的中心。偏好与不偏好的人数都足够多时，才用正态近似来估计比例的不确定性。",
        },
        {
          work: "Estimate the standard error as $\\sqrt{\\hat p(1-\\hat p)/300}$. Multiply it by 1.645 and add and subtract the resulting margin of error from $\\hat p$.",
          reasonZh: "总体真比例未知，因此用上一步的样本比例代入标准误公式。再乘临界值，把标准误换成 90% 区间的半宽。",
        },
      ),
    ],
  },
  {
    week: 10,
    title: "Regression",
    questions: [
      question("least-squares", 2,
        "Training hours $x$ are used to predict productivity score $y$. Given $\\bar x=9.375$, $\\bar y=64.375$, $S_{xx}=115.875$, and $S_{xy}=336.875$, find the least-squares line with an intercept and interpret the slope.",
        "$\\hat y\\approx37.1197+2.9072x$. The predicted productivity score increases by approximately 2.91 points per additional hour of training.",
        {
          work: "Calculate the slope as $b=S_{xy}/S_{xx}\\approx2.9072$ points per hour.",
          reasonZh: "斜率衡量 $x$ 每增加一个单位时，拟合的 $y$ 改变多少。用 $x$、$y$ 的共同变化量除以 $x$ 自身的变化量，就得到以「分每小时」为单位的斜率。",
        },
        {
          work: "Use $a=\\bar y-b\\bar x$ to find the intercept. Form the line $\\hat y=a+bx$ using the unrounded slope and intercept before rounding the final coefficients.",
          reasonZh: "只知道倾斜程度，直线还能整体上下移。带截距的最小二乘线必须经过样本均值点，因此把该点代入上一行确定的斜率，才能补出截距。",
        },
      ),
      question("residual", 3,
        "The fitted line is $\\hat y=37.119741+2.907228x$, and the observed range of $x$ is $[4,15]$. Predict the response at $x=11$ and $x=16$. Classify each prediction as interpolation or extrapolation. For the observation $(10,67)$, find the residual.",
        "The predictions are about 69.10 (interpolation) and 83.64 (extrapolation). The residual is approximately 0.81.",
        {
          work: "Substitute 11 and 16 into the fitted line and compare them with the observed predictor range.",
          reasonZh: "同一条线可以在 11 和 16 处代值，但预测的依据不同。11 落在观测范围内，16 超出范围，所以后者是在延长已观察到的趋势。",
        },
        {
          work: "At $x=10$, the fitted value is approximately 66.19. The residual $y-\\hat y\\approx0.81$ means the actual score exceeds the prediction.",
          reasonZh: "用同样的代值方法算 $x=10$ 的预测分。现在还有一个实际评分，拿它减去预测分就能量出偏差，正号说明模型低估。",
        },
      ),
      question("fit", 4,
        "A simple linear regression with an intercept has $n=8$, $S_{xx}=115.875$, $S_{yy}=981.875$, $S_{xy}=336.875$, and $\\mathrm{SSE}=2.503$. Find $r$, $R^2$, and the residual standard error. Interpret $R^2$.",
        "$r\\approx0.9987$, $R^2\\approx0.99745$, and the residual standard error is approximately 0.646 points. The line explains about 99.75% of the observed variation in productivity scores.",
        {
          work: "Use $S_{xy}/\\sqrt{S_{xx}S_{yy}}$, $1-\\mathrm{SSE}/S_{yy}$, and $\\sqrt{\\mathrm{SSE}/(n-2)}$, respectively.",
          reasonZh: "先看三个问法各缺什么。关联方向与强度要用 $r$，解释的变异比例要把未解释的 SSE 与总变异比较。残差标准误则要按残差自由度平均平方残差，再开根回到原本的分数单位。",
        },
      ),
    ],
  },
];

type ExamMethod = {
  title: string;
  concept: string;
  cue: string;
  cueZh: string;
  first: string;
  steps: string[];
};

function method(
  title: string, concept: string, cue: string, cueZh: string, first: string, ...steps: string[]
): ExamMethod {
  return { title, concept: "stats-" + concept, cue, cueZh, first, steps };
}

export const examMethods: Record<string, ExamMethod> = {
  describe: method("Population, Sample & Variable Types", "data",
    "Identify the people or objects being studied and classify the recorded variables.",
    "先圈出研究结论要覆盖的人，就确定了总体。实际记录的那一部分才是样本。确认观察单位后，再按每一列记录的内容给变量分类。",
    "State the population the conclusions are meant to describe.",
    "Identify the units actually observed as the sample.", "Classify each variable as a label, a count, or a measurement."),
  frequency: method("Relative & Cumulative Frequency", "displays",
    "A grouped frequency table asks for relative or cumulative frequencies.",
    "先用总人数把每组频数换成同一基准的占比。累计占比再把阈值内的整组加起来。阈值切进某组内部时，需要知道该组内部怎么分布。",
    "Find the total count $n=\\sum f_i$.",
    "Divide each class frequency by the total using $f_i/n$.", "Add the classes below the cutoff. If the cutoff splits a class, check whether counts within that class are available."),
  "sample-stats": method("Sample Summary Statistics", "sample-variance",
    "Raw sample values are given and the question asks about centre or spread.",
    "排序给出中位数、极值和范围，加总给均值。均值随后成为测量离差的中心，所以方差必须在均值之后算，标准差再从方差开根。",
    "Sort the data and record $n$, $\\sum x_i$, and $\\sum x_i^2$.",
    "Find the mean, median, mode, and range.", "Compute the sample variance using $s^2=\\sum(x_i-\\bar x)^2/(n-1)$. Take its square root for the sample standard deviation."),
  iqr: method("Quartiles & Outlier Fences", "quantiles",
    "The question asks for quartiles, the five-number summary, or outliers.",
    "先用四分位数框出中间一半，两个四分位数的距离给出 IQR。接着以这个宽度定围栏，再把原始数据与围栏逐个比较。",
    "Sort the data and use the stated convention to find $Q_1$, the median, and $Q_3$.",
    "Calculate $\\mathrm{IQR}=Q_3-Q_1$.", "Compare observations with the fences $Q_1-1.5\\mathrm{IQR}$ and $Q_3+1.5\\mathrm{IQR}$."),
  "event-rules": method("Complements & Unions", "probability-rules",
    "Look for words such as “either”, “only”, and “neither”.",
    "先把关键词换成集合关系，才知道哪块区域重复或遗漏。求并集可以减掉重算的交集，求两个都没发生则取刚才那个并集的补集。",
    "Write the event as a union, intersection, or complement.",
    "For the union, use $P(A)+P(B)-P(A\\cap B)$.", "For A alone, subtract the intersection from $P(A)$. For neither, use $1-P(A\\cup B)$."),
  counting: method("Counting Equally Likely Samples", "counting",
    "A uniform sample without replacement is used to count members of a given category.",
    "所有无序样本等可能时，先数总样本。再按题目要求从每类选固定数量，得到有利样本数，最后用两种数量相除。",
    "For an unordered sample, the total count is $\\binom{N}{n}$.",
    "Choose the required number from each category, then multiply.", "Divide favourable samples by all samples. For “at least one”, check whether counting zero is simpler."),
  conditional: method("Conditional Probability from Counts", "conditional",
    "A cross-tabulation asks for a probability given a category, or for independence.",
    "先把「已知」当成新的比较范围，分母就只数这个范围。要判断独立，再看缩小范围以后，目标事件的概率是否保留原来的值。",
    "Write the given event $B$ to the right of the conditioning bar.",
    "Count only members of $B$ in the denominator. Count those in both $A$ and $B$ in the numerator.", "If $P(B)>0$, compare $P(A\\mid B)=P(A)$ to check for independence."),
  product: method("Independent Trials & Complements", "independence",
    "Independent components or trials are given, and the question asks whether all work or at least one fails.",
    "相互独立让「全部满足」可以用乘法。拿到这个交集的概率后，取补就同时覆盖至少一项失败的所有情形。",
    "For mutually independent events, write $P(\\text{all})=\\prod_i P(A_i)$.",
    "Multiply the individual probabilities.", "For at least one failure, use $1-P(\\text{all})$."),
  total: method("Law of Total Probability", "bayes",
    "Several disjoint sources can produce the outcome of interest.",
    "先按互斥来源拆开总体。每个组内概率乘上来源比例，就换成同一分母下的联合概率，于是能相加得到总概率。",
    "Name the target event $D$ and partition the sample space into sources $A_i$.",
    "Compute each joint probability as $P(A_i)P(D\\mid A_i)$.", "Add the probabilities across the sources."),
  bayes: method("Bayes’ Rule", "bayes",
    "An outcome has already been observed, and the question asks about its source.",
    "先把已经发生的结果定为新的比较范围，再用全概率算这个范围有多大。各来源的联合概率除以这个共同分母，就得到观察之后的来源占比。",
    "Write $P(A_i\\mid D)$, with $D$ denoting the observed event.",
    "Use $P(A_i)P(D\\mid A_i)$ for the numerator.", "Compute $P(D)$ by total probability and divide when $P(D)>0$."),
  pmf: method("Normalize a PMF", "pmf",
    "A probability mass function contains an unknown constant.",
    "未知常数给所有概率设置同一尺度。先要求总和为 1 把尺度定下来，再加目标事件对应的质量。",
    "Write $\\sum_x p(x)=1$ over the discrete support.",
    "Solve for the constant and check that every mass is nonnegative.", "Sum the masses of the outcomes in the requested event."),
  "discrete-cdf": method("Discrete CDF & Endpoints", "discrete-cdf",
    "A PMF is given and the question asks for cumulative values or strict inequalities.",
    "CDF 先把左侧的累计质量一次算好。每问只需决定保留哪段。整数端点是否包含，决定你应当读取哪一个累计值。",
    "Write $F(t)=P(X\\le t)$.",
    "Sum all masses up to and including the cutoff.", "For integer-valued variables, $P(X<k)=F(k-1)$. For the interval with an open left end and closed right end, use $P(a<X\\le b)=F(b)-F(a)$."),
  "discrete-moments": method("Discrete Mean & Variance", "discrete-variance",
    "Values and their probabilities are given, and the question asks for moments.",
    "先算中心和平方量的平均，才可以用二次矩减去均值平方得到方差。最后开根，把平方单位换回原单位。",
    "Start with $E(X)=\\sum xp(x)$.",
    "Calculate $E(X^2)=\\sum x^2p(x)$ as well.", "Subtract $E(X^2)-[E(X)]^2$ for the variance, then take its square root."),
  "linear-transform": method("Mean & Variance under Scaling", "discrete-variance",
    "Moments of $X$ are given, and the question asks about $Y=a+bX$.",
    "平移会带动均值。算离差时，这段平移在变量与它的均值之间抵消，于是离差只受乘数影响，平方以后再进入方差。",
    "Write $E(Y)=a+bE(X)$.",
    "Compute $\\operatorname{Var}(Y)=b^2\\operatorname{Var}(X)$.", "Multiply the original standard deviation by $|b|$."),
  density: method("Normalize a PDF & Build a CDF", "continuous-cdf",
    "A continuous density and its support are given, and the question asks for its normalising constant, CDF, or probability.",
    "先用总面积 1 定出曲线的尺度。再从支撑集的左边累积面积，就能得到 CDF。两个累计面积的差只留下两端之间那段。",
    "Write $\\int f(x)\\,dx=1$ over the full support.",
    "Solve for the constant and check that the density is nonnegative.", "Integrate the density up to the cutoff, including the CDF outside the support. Subtract CDF values to get interval probabilities."),
  "continuous-moments": method("Continuous Mean & Variance", "continuous-moments",
    "A density is given, and the question asks for the mean, variance, or standard deviation.",
    "每个取值的权重由密度给出。先对原值加权找到均值，再对平方值加权得到二次矩，两项合在一起才得到围绕均值的方差。",
    "Write $E(X)=\\int xf(x)\\,dx$ with the support as the domain of integration.",
    "Integrate $x^2f(x)$ over the support for the second moment.", "Subtract the square of the mean. Take the square root for the standard deviation."),
  quantile: method("Find a Quantile from a CDF", "distribution-quantiles",
    "A cumulative probability is given and the question asks for a percentile or median.",
    "百分位问的是累计面积达到指定比例时的位置。先用 CDF 表示这个面积，再反解位置，并把解代回有效区间。",
    "For a continuous, strictly increasing CDF on the relevant interval, write $F(q_p)=p$. The median uses $p=0.5$.",
    "Solve for the quantile on the relevant interval.", "Check that the root lies in the support and satisfies the original probability equation."),
  bernoulli: method("Bernoulli Indicators", "bernoulli",
    "A single trial has two possible outcomes.",
    "先把目标事件写成取 1、其余情况写成取 0。于是概率质量只有两项，求均值时只有取 1 的项有贡献。",
    "Set $X=1$ for success and $X=0$ for failure.",
    "Write $P(X=1)=p$ and $P(X=0)=1-p$.", "The mean is $p$ and the variance is $p(1-p)$."),
  binomial: method("Binomial Counts & Tails", "binomial-tails",
    "A fixed number of independent trials have the same success probability, and the question counts successes.",
    "试验次数和单次成功率先决定模型。二项公式给一个整数点的概率，所以接下来要看题目在问单点、累计还是它的补集。",
    "Write $X\\sim\\operatorname{Bin}(n,p)$ and specify the target event.",
    "For exactly $k$ successes, use $\\binom{n}{k}p^k(1-p)^{n-k}$. Sum the relevant terms for a lower tail.", "For an upper tail $P(X\\ge k)$, use $1-P(X\\le k-1)$."),
  "binomial-size": method("Minimum Trials for a Success", "binomial-tails",
    "The question asks how many trials are needed to have at least a target chance of one success.",
    "先用「全部失败」写出至少成功一次的概率。把目标概率变成不等式后，用对数把试验次数从指数中取下来，最后选满足目标的最小整数。",
    "For independent trials with a common success probability, write $1-(1-p)^n\\ge c$.",
    "Rearrange to $(1-p)^n\\le1-c$.", "Take logs to solve for $n$, reverse the inequality when dividing by a negative number, and round up."),
  poisson: method("Poisson Counts & Rate Scaling", "poisson",
    "A Poisson rate per unit time is given along with an observation window.",
    "把率乘以观察窗长度，才得到当前窗口的平均事件数。用它填入泊松模型得到单点概率，接着按整数范围累加或取补。",
    "Match the time units and compute $\\lambda=\\text{rate}\\times\\text{duration}$.",
    "For exactly $k$ events, use $e^{-\\lambda}\\lambda^k/k!$.", "Sum the required terms for a lower tail. For an upper tail, consider the complement."),
  "poisson-approx": method("Poisson Approximation to Binomial", "poisson-approx",
    "The binomial trial count is large and the success probability is small.",
    "近似时先用 $np$ 保留二项模型的均值，确定泊松参数。模型改了，题目要求的整数范围照原样带入。",
    "Set $\\lambda=np$.",
    "Use a Poisson count with mean $\\lambda$.", "Compute the original event under the approximation and mark the result as approximate."),
  geometric: method("Geometric Waiting Time", "geometric",
    "Independent trials with a fixed success probability continue until a first success.",
    "「首次」决定了前面的试验都失败，然后才成功。要问几次内成功，先数最后一次机会过后仍然一次也没成功的情况。",
    "Define $T$ to include the successful trial. Its support starts at 1.",
    "The probability of a first success on trial $k$ is $(1-p)^{k-1}p$.", "For success by trial $k$, use $1-(1-p)^k$."),
  uniform: method("Uniform Probabilities & Percentiles", "uniform",
    "The density is constant over an interval, and the question asks for a probability or quantile.",
    "均匀密度让面积和长度成固定比例。给区间就把长度换成概率。给概率就反过来换成长度，从支撑区间左端量。",
    "Mark the support $[a,b]$.",
    "Divide the length of the target interval within the support by $b-a$.", "The $p$ quantile is $a+p(b-a)$, and the variance is $(b-a)^2/12$."),
  "normal-area": method("Normal Tails & Intervals", "normal-area",
    "A normal model is given, and the question asks for a tail area or interval probability.",
    "先把原始阈值换成标准正态表能读取的位置。表给左边的面积，所以右尾取补，中间的面积用两个左尾相减。",
    "Standardise each cutoff using $z=(x-\\mu)/\\sigma$.",
    "For the left tail use $\\Phi(z)$. For the right tail use $1-\\Phi(z)$.", "For an interval, subtract the lower CDF value from the upper one."),
  "normal-quantile": method("Normal Quantiles & Middle Intervals", "normal-quantiles",
    "A percentile or central coverage is given, and the question asks for the corresponding cutoff.",
    "先把百分位或中间覆盖比例翻成累计概率，才能找对应的标准正态位置。最后乘标准差、加均值，把位置换回题目单位。",
    "Write the cumulative probability to the left of the cutoff.",
    "Find the corresponding $z_p$ and transform it with $x_p=\\mu+\\sigma z_p$.", "For central coverage $1-\\alpha$, put $\\alpha/2$ in each tail."),
  exponential: method("Exponential Survival", "exponential-tails",
    "An exponential rate is given, and the question asks for a tail or interval probability.",
    "指数的生存函数直接回答「超过」。要取两个时点之间的概率，先留下活过较早时点的情形，再扣掉也活过较晚时点的情形。",
    "Match the time units, then write $S(t)=P(X>t)=e^{-\\lambda t}$.",
    "For a right tail, substitute the time directly.", "For an interval use $S(a)-S(b)$. The mean is $1/\\lambda$, and the variance is $1/\\lambda^2$."),
  "exponential-quantile": method("Exponential Waiting-Time Quantiles", "exponential-tails",
    "The question asks for an exponential waiting-time probability or the time corresponding to a percentile.",
    "率和时间统一后才有正确的累计概率公式。给时间就代入算概率，给百分位就固定累计概率反向解时间。",
    "Match the units of the rate and the time.",
    "For the cumulative probability use $F(t)=1-e^{-\\lambda t}$.", "For a quantile, set $F(t)=p$ and solve for $t=-\\ln(1-p)/\\lambda$."),
  memoryless: method("Exponential Memorylessness", "exp-memoryless",
    "An exponential wait has already lasted a known time, and the question asks about further waiting.",
    "先从总时间扣掉已等的时间，得到还需等待的门槛。指数分布的无记忆性允许用这个额外时长直接计算生存概率。",
    "Convert the total threshold to extra time $t-b$ for $t\\ge b$.",
    "Use $P(X>t\\mid X>b)=P(X>t-b)$.", "Check the result by taking the ratio of the two survival probabilities."),
  "sample-mean": method("Sampling Distribution of the Mean", "sample-mean",
    "The question asks about variability, probabilities, quantiles, or the required sample size of a sample mean.",
    "先确认对象是一组数据的均值，求它自己的标准误。之后才能用这个尺度算概率、换算分位数，或反解达到目标精度所需的样本量。",
    "Write the mean $\\mu$ and standard error $\\sigma/\\sqrt n$.",
    "Check independent sampling and either normality or conditions for a CLT approximation. Standardise with the standard error.", "For a required sample size, solve the standard error inequality and round up."),
  "ci-z": method("z Interval for a Mean", "ci-mean",
    "Estimate a population mean when the population standard deviation is known.",
    "已知总体标准差就可以确定均值的标准误。再用正态临界值把标准误换成误差界，从样本均值向两边展开。",
    "Use standard error $\\sigma/\\sqrt n$.",
    "For a normal population or a suitable large-sample approximation, find the two-sided $z$ critical value.", "Multiply the critical value by the standard error and use $\\bar x\\pm\\mathrm{ME}$."),
  "ci-t": method("t Interval for a Mean", "ci-mean",
    "Estimate a population mean using a sample standard deviation.",
    "用样本标准差估计标准误后，还需要用相应自由度的 $t$ 临界值。两者确定半宽，再把半宽加减到样本均值。",
    "Write $s/\\sqrt n$ and degrees of freedom $n-1$.",
    "Check independent sampling and approximate normality for a small sample.", "Multiply the corresponding $t$ critical value by the standard error and use $\\bar x\\pm\\mathrm{ME}$."),
  "ci-p": method("Confidence Interval for a Proportion", "ci-proportion",
    "Estimate a proportion from the observed number of successes and the sample size.",
    "先算样本比例，既提供区间中心，也提供估计方差需要的比例。检查两边计数后，再把这个波动换成区间半宽。",
    "Calculate $\\hat p=x/n$ and check the success and failure counts.",
    "Under independent sampling and a suitable large-sample approximation, estimate the standard error as $\\sqrt{\\hat p(1-\\hat p)/n}$.", "Use $\\hat p\\pm z^*\\mathrm{SE}$."),
  "least-squares": method("Least-Squares Line", "regression",
    "Means and centred sums of products are given, and the question asks for the fitted line.",
    "斜率先定下直线的倾斜程度。带截距的拟合线还经过均值点，用这个点才能进一步确定直线的高度。",
    "Compute the slope using $b=S_{xy}/S_{xx}$.",
    "Compute the intercept using $a=\\bar y-b\\bar x$.", "Write the fitted line and interpret its slope in units of the response per unit of the predictor."),
  residual: method("Prediction & Residuals", "prediction",
    "The fitted line is given and the question asks about prediction, extrapolation, or residuals.",
    "代入 $x$ 得到拟合线的预测，同时检查输入是否超出观测范围。有实际观测时，实际减去预测才得到带方向的误差。",
    "Substitute $x$ into the fitted line to find $\\hat y$.",
    "Check whether $x$ lies within the range of observed predictor values.", "Compute $e=y-\\hat y$. A positive residual means the actual value is above the prediction."),
  fit: method("Correlation, R² & Residual Standard Error", "r-squared",
    "Centred sums are given, and the question asks about linear association, explained variation, or residual spread.",
    "先明确题目问的量。$r$ 描述方向和强弱，$R^2$ 用剩余变异相对总变异计算解释比例。剩余平方和除以自由度并开根，则回答典型残差有多大。",
    "Identify $\\mathrm{SST}=S_{yy}$ and distinguish it from $\\mathrm{SSE}$.",
    "Compute correlation with $S_{xy}/\\sqrt{S_{xx}S_{yy}}$ and the explained fraction with $1-\\mathrm{SSE}/\\mathrm{SST}$.", "For simple regression with an intercept, calculate $\\sqrt{\\mathrm{SSE}/(n-2)}$. The residual standard error has the same units as the response."),
};

export function examQuestionId(week: number, number: number) {
  return `w${week}-q${number}`;
}

export function practiceLinkFor(concept: string) {
  for (const { week, questions } of examWeeks) {
    const index = questions.findIndex(question => examMethods[question.type].concept === concept);
    if (index !== -1) {
      return `/practice?concept=${encodeURIComponent(concept)}#${examQuestionId(week, index + 1)}`;
    }
  }
}
