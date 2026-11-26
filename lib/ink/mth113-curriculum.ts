import type { Knowledge } from "./content";

type Topic = {
  key: string;
  title: string;
  zh: string;
  pages: [number, number];
  description: string;
  prerequisites: string[];
  kind: "concept" | "theorem" | "method";
};
type TopicGroup = {
  key: string;
  week: number;
  title: string;
  zh: string;
  topics: Topic[];
};
type Chapter = {
  key: string;
  title: string;
  zh: string;
  description: string;
  groups: TopicGroup[];
};

function topic(
  key: string, title: string, zh: string, first: number, last: number,
  description: string, prerequisites: string[] = [], kind: Topic["kind"] = "concept",
): Topic {
  return { key, title, zh, pages: [first, last], description, prerequisites, kind };
}

function group(week: number, title: string, zh: string, topics: Topic[], key = `week-${week}`): TopicGroup {
  return { week, key, title, zh, topics };
}

const chapters: Chapter[] = [
  {
    key: "data-chance", title: "Data & Probability", zh: "数据与概率",
    description: "W1–W2 · 先看数据如何记录变化，再给尚未发生的事件赋予概率。",
    groups: [
      group(1, "Descriptive Statistics", "描述统计", [
        topic("data", "Population, Sample & Variables", "总体、样本与变量", 8, 35, "观察单位决定一行记录什么，总体决定这份数据想说明谁。"),
        topic("displays", "Frequency & Data Displays", "频数与数据图", 13, 45, "条形图比较类别，直方图按区间展示数值分布，累计频数描述阈值以下有多少记录。", ["data"]),
        topic("centre", "Mean & Median", "均值与中位数", 18, 50, "均值平衡总量，中位数定位中间次序，对异常值的反应不同。", ["data"]),
        topic("quantiles", "Quartiles & IQR", "四分位数与四分位距", 51, 53, "分位数用排序位置描述数据，IQR 衡量中间一半数据的跨度。", ["centre"]),
        topic("sample-variance", "Sample Variance & Standard Deviation", "样本方差与标准差", 21, 57, "先以样本均值为中心看偏离，再用平方和度量分散程度。", ["centre"]),
      ]),
      group(2, "Probability", "概率基础", [
        topic("events", "Sample Space & Events", "样本空间与事件", 6, 23, "事件是结果的集合。并、交、补分别对应至少一个、同时发生和取反。"),
        topic("probability-rules", "Probability Rules", "概率公理与加法", 23, 33, "事件并集要扣除重复部分，至少一次常可从一次也没有反推。", ["events"]),
        topic("counting", "Permutations & Combinations", "计数、排列与组合", 35, 43, "先判断顺序是否构成不同结果，再用计数得到等可能模型下的概率。", ["probability-rules"], "method"),
        topic("conditional", "Conditional Probability", "条件概率与概率树", 44, 48, "已知事件限制了可考虑的结果，分支概率应写成相对于当前条件的比例。", ["probability-rules"]),
        topic("independence", "Independence", "独立与互斥", 49, 53, "独立问知道一件事会不会改变另一件事的概率，互斥问两者能否同时发生。", ["conditional"]),
        topic("bayes", "Total Probability & Bayes’ Rule", "全概率与贝叶斯公式", 54, 63, "先用分组加总算出证据的概率，再反推证据来自哪一组。", ["conditional"], "theorem"),
      ]),
    ],
  },
  {
    key: "random-variables", title: "Random Variables", zh: "随机变量",
    description: "W3–W4 · 把事件转成可计算的数，用质量、密度和累积概率读分布。",
    groups: [
      group(3, "Discrete Distributions", "离散分布", [
        topic("rv", "Random Variables & Support", "随机变量与取值范围", 7, 14, "随机变量将结果映成一个数，不同结果可对应同一个数。", ["events"]),
        topic("pmf", "Probability Mass Function", "概率质量函数", 15, 27, "离散模型为每个可能值分配概率，全部概率质量加起来为一。", ["rv"]),
        topic("discrete-cdf", "Discrete Cumulative Distribution", "离散累积分布", 28, 39, "CDF 记录不超过阈值的概率，离散情形的跳跃高度就是点概率。", ["pmf"]),
        topic("discrete-mean", "Expected Value & Linearity", "期望与线性性", 40, 48, "把可能取值按概率加权，得到长期的平均；相加时可以先算各自的平均。", ["pmf"]),
        topic("indicators", "Indicator Variables", "指示变量", 49, 52, "把事件是否发生记成 1 或 0。把这些数加起来，就能数共有几件事发生。", ["discrete-mean"]),
        topic("discrete-variance", "Variance of a Random Variable", "随机变量方差", 53, 61, "从离均值的平方偏差出发，区分方差、标准差和二阶矩。", ["discrete-mean"]),
        topic("covariance", "Covariance & Variance of a Sum", "协方差与总量的方差", 62, 64, "用成对偏差的乘积解释共同波动，推导总方差中的交叉项。", ["discrete-variance", "independence"]),
      ]),
      group(4, "Continuous Distributions", "连续分布", [
        topic("pdf", "Probability Density Function", "概率密度函数", 6, 32, "连续概率来自曲线下面积，密度是每单位取值范围内的概率浓度。", ["rv"]),
        topic("continuous-cdf", "Continuous CDF", "连续累积分布与分段", 33, 71, "积分把密度累积成阈值概率，分段时前一段的面积必须带入。", ["pdf", "discrete-cdf"]),
        topic("distribution-quantiles", "Distribution Quantiles", "分布分位数", 42, 46, "把累积概率当作输入，反过来找对应的数值阈值。", ["continuous-cdf"]),
        topic("continuous-moments", "Continuous Mean & Variance", "连续型期望和方差", 48, 55, "把离散的加权求和换成以密度为权重的积分。", ["pdf", "discrete-variance"]),
        topic("transform", "Transforming a Random Variable", "变量变换与密度", 56, 64, "单位和刻度改变时，区间概率守恒，密度高度会随刻度伸缩。", ["continuous-moments"], "method"),
      ]),
    ],
  },
  {
    key: "counting-models", title: "Counts & Waiting", zh: "计数与等待",
    description: "W5–W6 · 分清数成功次数、数区间事件，还是数到首次成功为止。",
    groups: [
      group(5, "Bernoulli & Binomial", "伯努利与二项", [
        topic("bernoulli", "Bernoulli Distribution", "伯努利分布", 8, 18, "一次试验的成功指示变量只有零和一，参数就是成功概率。", ["indicators", "discrete-variance"]),
        topic("binomial", "Binomial Distribution", "二项分布的条件与公式", 21, 27, "固定次数、独立且同概率的试验，成功总数服从二项分布。", ["bernoulli", "independence", "counting"]),
        topic("binomial-tails", "Binomial Tails & Quantiles", "二项尾部与分位数", 28, 57, "在整数阈值上核对边界，至少一次可从零次的补集计算。", ["binomial", "discrete-cdf"], "method"),
        topic("binomial-moments", "Binomial Mean & Variance", "二项均值、方差与形状", 32, 55, "二项是独立指示变量的和，期望按次数加总，方差也随次数相加。", ["binomial", "binomial-tails", "covariance"]),
        topic("binomial-fit", "Checking Binomial Assumptions", "二项模型与抽样条件", 43, 60, "目标可用发现概率反推样本量，前提是抽样方式对二项模型足够合适。", ["binomial-tails"], "method"),
      ]),
      group(6, "Poisson & Geometric", "泊松与几何", [
        topic("poisson", "Poisson Distribution", "泊松计数与率的换算", 8, 46, "把单位事件率乘上观察长度得到平均计数，区分每段计数与单位事件率。", ["pmf"]),
        topic("poisson-approx", "Poisson Approximation", "泊松近似二项分布", 20, 22, "大量独立试验中单次机会很小，成功次数可近似成平均值为 np 的泊松变量。", ["poisson", "binomial"], "method"),
        topic("poisson-combination", "Poisson Sums & Splitting", "泊松的叠加与分流", 41, 46, "独立计数可加总参数，独立分类可按比例分流，过度离散则提示检查模型。", ["poisson", "independence"]),
        topic("geometric", "Geometric Distribution", "几何分布与首次成功", 25, 34, "等待第几次才成功，次数由成功决定，成功次数固定为一。", ["bernoulli", "independence"]),
        topic("geometric-tail", "Geometric Tails & Memorylessness", "几何尾部与无记忆性", 29, 50, "连续失败的尾概率按比例衰减，等了多久不会改变剩余等待的分布。", ["geometric", "conditional"]),
      ]),
    ],
  },
  {
    key: "continuous-models", title: "Continuous Models", zh: "连续概率模型",
    description: "W7–W8 · 用均匀、正态和指数模型分别描述均匀位置、围绕中心的波动和到达间隔。",
    groups: [
      group(7, "Uniform & Normal", "均匀与正态", [
        topic("uniform", "Uniform Distribution", "均匀分布", 12, 28, "密度平坦，所以落入区间的概率只由长度占比决定。", ["continuous-cdf", "continuous-moments"]),
        topic("normal", "Normal Distribution", "正态分布的形状与参数", 31, 38, "均值移动中心，标准差伸缩宽度；正态模型要结合数据形状来判断。", ["continuous-moments"]),
        topic("standard-normal", "Standard Normal & Z-scores", "标准正态与标准化", 36, 40, "从数值中减去均值再除以标准差，用同一把尺子比较不同的正态变量。", ["normal", "transform"], "method"),
        topic("normal-area", "Normal Tail & Interval Probabilities", "正态尾部和区间概率", 39, 49, "标准化以后先判断尾部方向，再用CDF或对称性得到所需面积。", ["standard-normal", "continuous-cdf"], "method"),
      ]),
      group(8, "Quantiles & Exponential", "分位数与指数分布", [
        topic("normal-quantiles", "Normal Quantiles", "正态分位数与双侧区间", 6, 15, "把概率倒过来变成阈值，中央区间要将剩余概率分给两端。", ["normal-area", "distribution-quantiles"], "method"),
        topic("exponential", "Exponential Distribution", "指数分布与等待时间", 17, 23, "常速到达模型中，从此刻到下一次事件的等待时间可用指数分布描述。", ["continuous-cdf", "poisson"]),
        topic("exponential-tails", "Exponential Survival & Quantiles", "指数尾概率与分位数", 24, 27, "生存函数回答还要等多久，分位数则给出达到指定累计概率的时限。", ["exponential", "distribution-quantiles"]),
        topic("exp-memoryless", "Memorylessness & Constant Hazard", "连续无记忆性与风险率", 28, 49, "只有恒定的到达风险才支持这类等待模型，已经等过的时间不改变剩余等待。", ["exponential-tails", "geometric-tail", "conditional"]),
        topic("continuous-choice", "Choosing a Continuous Model", "连续分布的选择", 31, 58, "先看取值范围与形成机制，再决定用均匀、正态还是指数模型。", ["uniform", "normal-quantiles", "exp-memoryless"], "method"),
      ]),
    ],
  },
  {
    key: "inference", title: "Statistical Inference & Regression", zh: "统计推断与回归",
    description: "W9–W10 · 从样本估计总体量，再用回归解释两个数值变量之间的关系。",
    groups: [
      group(9, "Sampling Distributions", "抽样分布", [
        topic("sampling", "Sampling Distributions", "统计量的抽样分布", 7, 11, "把取样重复许多次，每份样本各算一次统计量，观察的是这些统计量的波动。", ["data", "rv"]),
        topic("sample-mean", "Sample Mean & Standard Error", "样本均值与标准误", 12, 20, "误差平均后会变小，独立抽样时均值的标准误按样本量平方根缩小。", ["sampling", "covariance"]),
        topic("clt", "Central Limit Theorem", "中心极限定理", 21, 25, "适当条件下，样本均值标准化后的分布趋近正态，原始观测仍可偏斜。", ["sample-mean", "standard-normal"], "theorem"),
        topic("sample-proportion", "Sample Proportion", "样本比例的抽样分布", 26, 30, "样本比例是指示变量的平均值，其标准误由真实比例和样本量共同决定。", ["sampling", "binomial-moments", "clt"]),
      ]),
      group(9, "Confidence Intervals", "置信区间", [
        topic("confidence", "Confidence Intervals & Confidence Level", "区间怎么来，95% 怎么读", 32, 36, "置信水平描述重复抽样时构造区间的方法有多常覆盖固定的总体参数。", ["sample-mean", "normal-quantiles"]),
        topic("ci-mean", "Confidence Interval for a Mean", "均值的 z 与 t 区间", 37, 45, "总体标准差已知时用 z，未知时用样本标准差并按 t 区间的条件判断。", ["confidence", "sample-mean", "clt"], "method"),
        topic("ci-proportion", "Confidence Interval for a Proportion", "总体比例的置信区间", 46, 48, "用样本比例代入标准误，只有成功和失败次数足够时才使用课堂正态近似。", ["confidence", "sample-proportion"], "method"),
        topic("sample-size", "Margin of Error & Sample Size", "误差界与样本量", 49, 55, "给定置信水平与允许的误差界，可以反推需要多少样本。", ["ci-mean", "ci-proportion"], "method"),
      ], "week-9-intervals"),
      group(10, "Simple Linear Regression", "简单线性回归", [
        topic("scatterplot", "Scatterplots & Association", "散点图与变量关系", 5, 14, "保留观测的成对关系，在计算之前先看方向、形状、强度及特殊点。", ["data"]),
        topic("correlation", "Covariance & Correlation", "协方差与相关系数", 15, 20, "协方差保留单位，相关系数用两个标准差消去单位，描述线性同动。", ["scatterplot", "sample-variance", "covariance"]),
        topic("regression", "Least-Squares Regression", "最小二乘回归直线", 21, 30, "直线使纵向残差平方和最小，斜率刻画预测均值随解释变量的变化。", ["correlation"], "method"),
        topic("prediction", "Fitted Values & Prediction", "拟合值、插值与外推", 27, 33, "拟合值是模型给出的条件均值估计，离开数据覆盖范围后可靠性需要重新判断。", ["regression"]),
        topic("r-squared", "Variation Decomposition & R²", "平方和分解与决定系数", 35, 52, "比较直线和常均值基线的残差平方和，得到模型解释的样本变异比例。", ["regression"]),
        topic("residual-diagnostics", "Residuals & Influential Points", "残差诊断与影响点", 34, 48, "残差的弯曲、漏斗和特殊点帮助识别线性模型遗漏的结构。", ["prediction", "r-squared"], "method"),
        topic("regression-model", "Statistical Regression Model", "回归模型与解释边界", 39, 61, "把条件均值与随机误差分开，区分拟合关系、预测与因果证据。", ["residual-diagnostics", "ci-mean"]),
      ]),
    ],
  },
];

type WeekSource = { week: number; file: string; pageCount: number };
const weeks: WeekSource[] = [
  { week: 1, file: "Week_1_Lecture_Notes.pdf", pageCount: 71 },
  { week: 2, file: "lecture_main.pdf", pageCount: 69 },
  { week: 3, file: "Week3_Lecture_Notes.pdf", pageCount: 77 },
  { week: 4, file: "Week4_Lecture_Notes.pdf", pageCount: 83 },
  { week: 5, file: "Week5_Lecture_Notes.pdf", pageCount: 67 },
  { week: 6, file: "Week6_Lecture_Notes-1.pdf", pageCount: 60 },
  { week: 7, file: "Week7_Lecture_Notes.pdf", pageCount: 61 },
  { week: 8, file: "Week8_Lecture_Notes.pdf", pageCount: 60 },
  { week: 9, file: "Week9_Lecture_Notes.pdf", pageCount: 61 },
  { week: 10, file: "Week10_Lecture_Notes.pdf", pageCount: 66 },
];

export const statisticsCourse: Knowledge = {
  id: "mth113",
  title: "Probability & Statistics",
  zh: "概率与统计导论",
  kind: "course",
  parent: "",
  chapter: "",
  essence: "从观察变化，到用样本判断总体。",
  description: "沿 MTH113 的 W1–W10 讲义，把数据、概率模型、抽样推断和回归连在一起。",
  pages: [1, 10],
  prerequisites: [],
  sample: false,
};

export const statisticsKnowledge: Knowledge[] = [statisticsCourse];
const sources = new Map<string, WeekSource>();
const topicByKey = new Map<string, Topic>();
const weekRanges = new Map<string, [number, number]>([["mth113", [1, 10]]]);

export const statisticsLessonIds = chapters.flatMap(chapter =>
  chapter.groups.flatMap(block => block.topics.map(entry => `stats-${entry.key}`)),
);

for (const chapter of chapters) {
  const chapterId = `stats-${chapter.key}`;
  const range: [number, number] = [chapter.groups[0].week, chapter.groups.at(-1)!.week];
  weekRanges.set(chapterId, range);
  statisticsKnowledge.push({
    id: chapterId, title: chapter.title, zh: chapter.zh, kind: "chapter",
    parent: statisticsCourse.id, chapter: chapterId, essence: chapter.zh,
    description: chapter.description, pages: range, prerequisites: [], sample: false,
  });
  for (const block of chapter.groups) {
    const groupId = `stats-${block.key}`;
    const source = weeks[block.week - 1];
    sources.set(groupId, source);
    statisticsKnowledge.push({
      id: groupId, title: block.title, zh: block.zh, kind: "group", parent: chapterId,
      chapter: chapterId, essence: block.zh,
      description: `Week ${block.week} · ${block.topics.map(entry => entry.zh).join("、")}`,
      pages: [Math.min(...block.topics.map(entry => entry.pages[0])), Math.max(...block.topics.map(entry => entry.pages[1]))],
      prerequisites: [], sample: false,
    });
    for (const entry of block.topics) {
      const id = `stats-${entry.key}`;
      sources.set(id, source);
      topicByKey.set(entry.key, entry);
      statisticsKnowledge.push({
        id, title: entry.title, zh: entry.zh, kind: entry.kind, parent: groupId,
        chapter: chapterId, essence: entry.zh, description: entry.description,
        pages: entry.pages, prerequisites: entry.prerequisites.map(key => `stats-${key}`), sample: false,
      });
    }
  }
}

export function statisticsSourceFor(id: string) {
  return sources.get(id);
}

export function statisticsWeekRangeFor(id: string) {
  return weekRanges.get(id);
}

export function statisticsTopicFor(key: string) {
  const entry = topicByKey.get(key);
  const source = sources.get(`stats-${key}`);
  if (!entry || !source) throw new Error(`Unknown MTH113 topic: ${key}`);
  return { entry, source };
}
