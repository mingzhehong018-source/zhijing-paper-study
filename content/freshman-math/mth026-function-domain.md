# Functions, Domain and Range

*函数、定义域与值域 · MTH026 / §1.5*

**Node ID:** `mth026-function-domain`

**知道两个量之间存在关系，并不意味着知道其中一个，就能唯一确定另一个。**

假设朋友告诉你，他正在离校园钟楼恰好 1 公里的地方，而且位于钟楼以东 0.5 公里。你打开地图，能确定他在哪里吗？

先把钟楼设为坐标原点，以公里为单位，向东、向北分别记为横坐标和纵坐标的正方向。假设地图上的距离按平面直线距离计算，那么朋友的可能位置就在单位圆上，横坐标 $x$ 与纵坐标 $y$ 满足

$$x^2+y^2=1.$$

知道 $x=\frac12$，你能确定 $y$ 吗？

$$y=\frac{\sqrt3}{2}\quad\text{or}\quad y=-\frac{\sqrt3}{2}.$$

两个答案都符合圆的方程。横坐标和纵坐标之间存在关系，但给出横坐标还不足以决定纵坐标。如果我们只研究上半圆，要求 $y\geq0$，同样的问题就有了唯一的答案：

$$y=\sqrt{1-x^2}.$$

从一个关系中选择出一条确定的对应规则，这正是 Function 的核心。

## A Rule That Determines an Output

**Definition — Function**

Let $D$ be a nonempty subset of $\mathbb R$. A real-valued function $f:D\to\mathbb R$ is a rule that assigns exactly one real number $f(x)$ to each $x\in D$.

$$x\in D\quad\longmapsto\quad f(x)\in\mathbb R.$$

$x$ is the **Independent Variable** (自变量), and $y=f(x)$ is the **Dependent Variable** (因变量).

“Exactly one”包含两层要求：每个允许的输入都必须有输出；同一个输入不能同时对应两个不同的输出。反过来，不同输入完全可以拥有相同的输出。例如 $f(x)=x^2$ 中，$f(-2)=f(2)=4$，这不违反定义。

函数也不一定由公式描述。假如某设备每天中午记录一次温度，那么日期到温度的对应表就是一个函数，只要同一天在表中恰有一个记录值。表里没有的日期不应被误认为已经测量过。公式、表格、图像和语言规则是表达函数的不同方式。

## Three Sets, Three Different Questions

**Definition — Domain and Range**

The domain $D(f)$ is the set of all permitted inputs of $f$. The range $R(f)$ is the set of all outputs attained by $f$:

$$R(f)=\{f(x):x\in D(f)\}=\{y\in\mathbb R:\exists x\in D(f),\ y=f(x)\}.$$

在 $f:D\to\mathbb R$ 中，右侧的 $\mathbb R$ 称为 **Codomain**（陪域），它规定输出所属的集合；Range 则只收集真正能够产生的输出。

例如 $f:[-2,1]\to\mathbb R,\ f(x)=x^2$：

- Domain: $[-2,1]$；
- Codomain: $\mathbb R$；
- Range: $[0,4]$。

为什么 Range 是完整的 $[0,4]$，而不只是说最小值为 0、最大值为 4？对于任意 $y\in[0,4]$，选择 $x=-\sqrt y\in[-2,0]$，就有 $f(x)=y$。这样既证明了没有输出超出区间，也证明了区间内没有遗漏的输出。

这里出现了一种以后很有用的思考方式：求 Range 时，可以反过来问，给定一个候选输出 $y$，能否找到合法输入 $x$？

## The Graph Is a Collection of Input–Output Pairs

**Definition — Graph of a Function**

$$G_f=\{(x,f(x)):x\in D(f)\}\subseteq\mathbb R^2.$$

图像不是另一个函数，而是函数所有输入输出对的几何表示。把图像投影到横轴，得到 Domain；把它投影到纵轴，得到 Range。

**Vertical Line Test.** A subset of the plane is the graph of a function on its horizontal projection if and only if every vertical line intersects it at most once.

固定一条竖线 $x=c$，就是固定一个输入。若有两个交点，意味着一个输入对应两个不同输出。因此整圆不能表示为以 $x$ 为自变量的单个函数图像；上半圆却可以。

注意“At most once”：若竖线没有交点，说明这个横坐标不在定义域，而不是函数规则出了错。

## Where Does the Formula Make Sense?

如果给定的函数没有明确指定定义域，课程通常采用 **Natural Domain**：使表达式在实数范围内有意义的最大实数集合。

例如 $f(x)=1/(x-3)$，唯一不允许的输入为 3：

$$D(f)=(-\infty,3)\cup(3,+\infty).$$

对于更复杂的表达式，不能只检查最外面一层。我们需要列出每一种运算成立的条件，并要求它们同时满足。

| Operation | Required condition |
|---|---|
| $1/u$ | $u\ne0$ |
| $\sqrt u$ | $u\geq0$ |
| $1/\sqrt u$ | $u>0$ |
| $\ln u$ | $u>0$ |
| $\arcsin u$ | $-1\leq u\leq1$ |

最后一项是反正弦函数（后续学习）的输入限制。它反映了正弦函数只能产生 $[-1,1]$ 中的值。

### Example — An inequality is a domain boundary

求 $g(x)=\sqrt{-(x^2+4x+3)}$ 的自然定义域。

根号内必须非负，于是

$$-(x+1)(x+3)\geq0\iff (x+1)(x+3)\leq0.$$

两个因子符号相反或其中一个为零时成立，所以

$$\boxed{D(g)=[-3,-1].}$$

进一步配方：

$$g(x)=\sqrt{1-(x+2)^2}.$$

这实际上是圆心 $(-2,0)$、半径为 1 的上半圆。因此 $R(g)=[0,1]$。同一个配方运算不仅给出值域，还揭示了函数的几何形状。

### Example — Two requirements must coexist

$$h(x)=\sqrt{1-2x}+\arcsin\frac{3x-1}{2}.$$

根号要求 $x\leq1/2$；反正弦要求

$$-1\leq\frac{3x-1}{2}\leq1\iff -\frac13\leq x\leq1.$$

故定义域是两个集合的交集：

$$\boxed{D(h)=\left[-\frac13,\frac12\right].}$$

区间示意（● 表示包含端点）：

```text
sqrt constraint   <==============●
                            1/2
arcsin constraint       ●==============●
                      -1/3              1
intersection           ●====●
                      -1/3  1/2
```

Natural Domain 只回答数学表达式在哪里合法。实际模型的定义域可能更窄：例如用 $s(t)=5t^2$ 描述从静止开始的某段运动，即使负数也能代入公式，模型可能只用于 $0\leq t\leq3$。不要把公式能接受的所有实数自动当成模型允许的输入。

## Why the Range Is a Different Problem

求定义域时，我们问输入能否通过计算；求值域时，我们问指定的输出能否被实现。

考虑

$$f(x)=\frac{x}{1+x^2},\qquad x\in\mathbb R.$$

分母恒正，所以定义域是整个实数集。值域却不是整个实数集。由于

$$(|x|-1)^2\geq0\implies 2|x|\leq 1+x^2,$$

我们得到 $|f(x)|\leq1/2$，且在 $x=\pm1$ 取到两个端点。

要确认中间所有输出都能出现，令 $y=f(x)$，整理为

$$yx^2-x+y=0.$$

当 $y=0$ 时取 $x=0$。当 $y\ne0$ 时，存在实数解的条件是判别式 $1-4y^2\geq0$。于是恰好在 $|y|\leq1/2$ 时有合法输入。故

$$\boxed{R(f)=[-1/2,1/2].}$$

边界估计告诉我们哪些输出不可能；求解方程告诉我们剩下的输出是否真的可以达到。这是 Range 问题中两种相互补充的工作。

最后比较 $f(x)=x^2$ 定义在 $\mathbb R$ 上与同一公式定义在 $[2,3]$ 上的情形：值域分别为 $[0,+\infty)$ 和 $[4,9]$。改变定义域甚至无需改变公式，就能够改变整个函数的行为。

一个函数不仅是“怎么算”，还包括“从哪里开始算”和“究竟能够到达哪里”。后面研究函数复合、反函数以及极限时，这三个问题都会重新出现。

<!-- Source: MTH026_Public_Slides_2026-1.pdf, PDF pp. 2–4, 30; supplemental reasoning and examples developed for Zhijing. -->
