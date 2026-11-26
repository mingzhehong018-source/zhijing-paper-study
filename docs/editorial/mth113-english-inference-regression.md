# MTH113 · English terminology, Statistical Inference and Regression

## 课程编辑

核对 Week9_Lecture_Notes.pdf 和 Week10_Lecture_Notes.pdf 的学习目标与对应原页。原网站版本的标题已有英文，但目录跳转、前置和下一篇多处只显示中文，定义散在各节。Regression 的推导还在读者可能第一次看到 Sxx 和 Sxy 时直接使用。全课的修订是把 57 个节点的定义移到首篇阅读路径之前，为每个节点给一段独立可读的英文定义。Week 9–10 定义之外的改动按下表核对。本轮 Week 1–8 的原有推导和案例沿用。

| 原讲义 | 路径和成稿决定 |
| --- | --- |
| W9 pp. 5–11 | 从 51 与 48 小时的两份样本开篇。Statistical Inference 入口先定义目标，Sampling Distributions 正文用单颗电池、手里一组电池、每组算出的一个数区分三个对象。 |
| W9 pp. 12–30 | 继续沿用电池和比例示例。给 Sample Mean、Standard Error、CLT、Sample Proportion 独立的英文定义。明确 SE 度量每组均值在重复抽样中的波动。 |
| W9 pp. 32–55 | 先用同一未知均值和重复抽样解释 confidence level，再根据参数和已知数据选区间。z 与 t 的一般式在对应应用小节显式列出。保留比例区间的适用条件与样本量取整。 |
| W10 pp. 5–25 | 章入口先定义 Regression 的对象和最小化标准。给 Scatterplots 和 Covariance & Correlation 页首定义，Least-Squares Regression 从拟合值和带符号的 residual 起步，给出中心化量的定义再推导，直接进入时也能顺读。 |
| W10 pp. 26–48 | 同一组三点承接 Fitted Values、R² 和 Residuals。R² 开篇明确与均值基线相比，residual plot 开篇解释有方向的错误能如何显示。 |
| W10 pp. 45–61 | Statistical Regression Model 入口分清未知 mean response、样本拟合线和 random error。两种区间的公式仍注明是编辑拓展。 |

## 数学审校与模拟试读

数学复核用正文的编辑案例独立重算。两颗电池均值的三个取值概率为 1/4、1/2、1/4。64 颗的均值 SE 为 1 小时，对应 51 小时的 95% z interval 为 [49.04, 52.96]。16 颗案例的 95% t interval 约为 [46.80, 53.20]。100 单中的 20 单超时得到 Wald interval [0.1216, 0.2784]。调查样本量 600.25 向上取整为 601。Regression 用 (1,2)、(2,2)、(3,5) 重算得到 slope 1.5、intercept 0、residuals 0.5、−1、0.5，以及 SSE 1.5、SST 6、R² 0.75。正文的 z/t 条件和 Regression 的样本内、模型及因果解释范围分别核对。

模拟试读从直接打开知识点开始。Sampling Distributions 的依据是“一整组 16 颗压成一个数”。若记录 20 次重抽，sampling distribution 关注 20 个样本均值，样本分布只用其中某一组里的 16 个值。Confidence Level 比较两个不同样本算出的区间，变动的是两端而非生产线均值。Regression 的依据是“真实销量减去线给出的值”，在 x=2 的同一条线上，实际销量如果换为 4，residual 从 −1 变为 +1，但此处 mean response 的估计仍是 3。这项试读为编辑模拟。

站内检查按 MTH113 的入口、定义、正文阅读路线和前后篇导航进行。全库脚本核对节点、来源范围、公式以及各英文定义能否渲染。
