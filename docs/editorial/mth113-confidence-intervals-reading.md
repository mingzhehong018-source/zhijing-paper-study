# MTH113 · Confidence Intervals 试读记录

用《Week9_Lecture_Notes.pdf》pp. 32–55 核对构造方法、重复抽样解释、z 与 t 的条件、比例的正态近似和样本量规划。页面沿用前文的电池演示，使用编辑选取的数据。原稿的断点是 sample-size 一开头把 half-width、95% 和新公式同时交给读者，下一节又突然转到比例，没有交代贯穿四篇的决定。

| 原讲义与知识点 | 学习路径、编辑决定及模拟试读 |
| --- | --- |
| pp. 32–36 · Confidence Intervals & Confidence Level | 先分清 51 小时和未知的 population mean。用一批的 standard error 圈出可能的距离，再把距离掉头成为区间。随后才对比两批区间是否覆盖设为 50 的真实值。变式用 47.5 小时，固定真实值，按原文规则可直接推出 45.54–49.46 漏掉 50。 |
| pp. 37–45 · Confidence Interval for a Mean | 让 sample mean 和 standard error 暂时一样，看已知 σ 与由 s 估计尺度时为什么选不同的 critical value。模拟试读能指出 \(s\) 会随着重抽改变，不能只把两个方法记成两个名字。 |
| pp. 46–48 · Confidence Interval for a Proportion | 对同一生产线改问未达标的比例。先从 20/100 找中心，再选择 estimated standard error，最后才乘 1.96。0/100 的变式说明 Wald interval 在边界会给出退化区间。 |
| pp. 49–55 · Margin of Error & Sample Size | 从手里的 49.04–52.96 量出半宽 1.96，问要缩到 1 小时应测多少颗。先算均值，再用比例的 standard error 复用同一个规划思路。变式把均值半宽再减一半，在其他参数不变时，所需样本量的未取整值变为四倍。 |

复算区间端点、t critical value、比例区间和样本量。已知 σ 为 8 时，245 颗的半宽大于 1 小时，246 颗已达到目标。比例规划的 601 和 385 都由未舍入值向上取整。四页的现有目录锚点保留。阅读验收为编辑模拟。
