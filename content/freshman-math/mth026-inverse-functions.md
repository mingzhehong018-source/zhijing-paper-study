# Inverse Functions

*反函数 · MTH026 / §1.6*

**Node ID:** `mth026-inverse-functions`

**反函数研究的不是一个过程如何发生，而是当我们只知道结果时，能不能唯一地找回过程的起点。**

试想你把一张照片的灰度值从 256 个等级压缩成每十级一档：把每个灰度值向下归到最近的 10 的倍数。原本灰度为 123 和 129 的两个像素，处理后都会变成 120。即使你知道完整的处理规则，也无法仅凭 120 判断这个像素原来究竟是 123、129，还是其他同档的数值。

这种操作丢失了信息；但并不是每一种处理规则都如此。为了把区别研究清楚，假设两台机器分别按照下面的规则处理输入数字：

$$f(x)=2x+1,\qquad g(x)=x^2.$$

第一台机器输出 9，你可以立即确定原来的输入是 4。第二台机器输出 9，却无法确定原来的输入是 3 还是 $-3$。

两台机器都严格遵循函数的定义：每个输入都有一个确定的输出。然而，只有第一台机器保留了足够的信息，让我们能够从结果倒推输入。

```text
 4 ── f ──> 9         3 ──┐
 4 <─ inverse ─ 9          ├── g ──> 9
                     -3 ──┘         ?
```

反函数能否存在，取决于信息是否在原函数中丢失。

## Which Functions Can Be Reversed?

**Definition — One-to-One Function (Injective Function)**

A function $f:D\to\mathbb R$ is one-to-one if distinct inputs always have distinct outputs:

$$\forall x_1,x_2\in D,\quad x_1\ne x_2\implies f(x_1)\ne f(x_2).$$

Equivalently,

$$f(x_1)=f(x_2)\implies x_1=x_2.$$

第二种写法有时更方便证明：假定两个输出相同，看看是否必然来自同一个输入。

例如 $f(x)=2x+1$，若 $2x_1+1=2x_2+1$，就必然有 $x_1=x_2$，故它是一一函数。

但 $g(x)=x^2$ 在 $\mathbb R$ 上不是一一函数，因为 $g(3)=g(-3)=9$。

在几何上，固定输出 $y=b$ 相当于画一条水平线。若这条线与图像有两个交点，就表示同一个输出对应多个输入。因此：

**Horizontal Line Test.** A function is one-to-one if and only if every horizontal line intersects its graph at most once.

Vertical Line Test 检查的是“输入能否唯一决定输出”，Horizontal Line Test 检查的是“输出能否唯一决定输入”。两者对应相反的方向。

## Definition — Inverse Function

Let $f:D\to\mathbb R$ be one-to-one, with range $R(f)$. Its inverse is the function

$$f^{-1}:R(f)\to D$$

such that

$$\boxed{f(x)=y\iff f^{-1}(y)=x}$$

for every $x\in D$ and $y\in R(f)$.

为什么反函数的定义域是 $R(f)$，而不是整个陪域 $\mathbb R$？因为反函数只能从原函数实际产生过的结果开始寻找输入。如果 $y$ 从来没有被产生过，倒推过程就无从开始。

所以 Domain 与 Range 在反向过程中交换角色：

$$D(f^{-1})=R(f),\qquad R(f^{-1})=D(f).$$

注意，$f^{-1}(x)$ 不是 $1/f(x)$。例如 $f(x)=2x+1$ 的反函数为 $(x-1)/2$，而它的倒数函数为 $1/(2x+1)$。前者撤销原函数的操作，后者只对输出取倒数。

## How to Undo a Function

考虑课件中的函数 $f(x)=2^{x-1}$。原始过程先减 1，再做以 2 为底的指数运算：

$$x\xrightarrow{-1}x-1\xrightarrow{2^{(\cdot)}}y.$$

要撤销这些操作，顺序必须反过来：先取以 2 为底的对数，再加 1。

$$y\xrightarrow{\log_2}x-1\xrightarrow{+1}x.$$

因此 $y=2^{x-1}$ 等价于 $x=\log_2 y+1$。将反函数的自变量重新记为 $x$，得到

$$\boxed{f^{-1}(x)=\log_2 x+1,\quad x>0.}$$

原函数的定义域是 $\mathbb R$，值域是 $(0,+\infty)$，所以反函数的定义域是 $(0,+\infty)$。对数函数的含义及其性质将在后续节点进一步研究。

这三个步骤可以用于寻找反函数：写出 $y=f(x)$；求解 $x$ 关于 $y$ 的表达式并检查唯一性；重新命名自变量，明确反函数的定义域与值域。交换符号并不是关键操作，真正重要的是求解方程。

## The Two Cancellation Equations

**Theorem — Inverse Cancellation**

If $f$ is one-to-one, then

$$\boxed{f^{-1}(f(x))=x\quad\text{for all }x\in D(f),}$$

$$\boxed{f(f^{-1}(y))=y\quad\text{for all }y\in R(f).}$$

第一式表示先做原操作再撤销；第二式表示先倒推出输入，再执行原操作。这两式直接来自反函数定义。

进一步考虑一个看起来并不容易反向计算的函数：

$$f(x)=\frac{x}{1-x},\qquad x\ne1.$$

令 $y=x/(1-x)$，整理：

$$y(1-x)=x\implies y=x(1+y).$$

如果 $y=-1$，这个等式会变成 $-1=0$，不可能成立。对于每一个 $y\ne-1$，有唯一解

$$x=\frac{y}{1+y}.$$

此解不可能等于 1（否则 $y=1+y$），所以它确实属于原定义域。这同时证明 $f$ 一一对应，且 $R(f)=\mathbb R\setminus\{-1\}$。

令 $h(x)=x/(1+x)$，$x\ne-1$。检验两个方向：

$$h(f(x))=\frac{x/(1-x)}{1+x/(1-x)}=x,\qquad x\ne1,$$

$$f(h(y))=\frac{y/(1+y)}{1-y/(1+y)}=y,\qquad y\ne-1.$$

于是 $f^{-1}=h$。只写一个“解出 $x$”的公式，还不足以完成反函数问题；我们需要确认公式在所有预期输入上成立。

## Why the Graph Reflects Across $y=x$

如果 $(a,b)$ 是原函数图像上的点，那么 $b=f(a)$，反函数中就有 $a=f^{-1}(b)$，故 $(b,a)$ 是反函数图像上的点。

在平面几何中，坐标交换 $(a,b)\mapsto(b,a)$ 正是关于直线 $y=x$ 的镜面反射。所以两个图像关于 $y=x$ 对称。

以 $f(x)=x^3$ 与 $f^{-1}(x)=\sqrt[3]x$ 为例：

| Point on $f$ | Reflected point on $f^{-1}$ |
|---|---|
| $(-2,-8)$ | $(-8,-2)$ |
| $(0,0)$ | $(0,0)$ |
| $(1,1)$ | $(1,1)$ |
| $(2,8)$ | $(8,2)$ |

这并非新的独立性质，而是定义在几何中的直接表达。原图像的横坐标集合变为反函数图像的纵坐标集合，恰好对应 Domain 与 Range 的交换。

## Monotonicity Preserves Information

**Definition — Strict Monotonicity**

A function is strictly increasing on an interval $I$ if $x_1<x_2$ implies $f(x_1)<f(x_2)$ for all $x_1,x_2\in I$. It is strictly decreasing if $x_1<x_2$ implies $f(x_1)>f(x_2)$.

严格单调函数不会在两个不同位置重复产生同一个输出。于是：

**Theorem — Monotonicity and Existence of an Inverse**

Every strictly monotonic function on its domain is one-to-one and has an inverse on its range. Its inverse has the same strict monotonicity.

**Proof.** If $x_1\ne x_2$, one input is smaller than the other. Strict monotonicity gives different outputs, so $f$ is one-to-one. For an increasing $f$, let $y_1<y_2$ belong to $R(f)$ and put $x_i=f^{-1}(y_i)$. If $x_1\geq x_2$, then $f(x_1)\geq f(x_2)$, contradicting $y_1<y_2$. Thus $x_1<x_2$. For a decreasing $f$, the same argument gives $x_1>x_2$. $\square$

严格单调性是反函数存在的充分条件，不是所有一一函数都必须单调。例如交换恒等函数在 0 和 1 处的两个输出、其他位置保持不变，仍然是一一函数，却不是单调函数。

## Recovering Reversibility by Restricting the Domain

现在回到 $g(x)=x^2$。它的问题不是无法求平方根，而是输出 9 无法区分 $3$ 和 $-3$。

如果我们事先约定输入只允许非负数，就消除了这部分不确定性。令

$$g_+:[0,+\infty)\to[0,+\infty),\quad g_+(x)=x^2.$$

此时 $g_+$ 严格递增，反函数是 $g_+^{-1}(y)=\sqrt y$。若改为只允许非正数，则得到另一条反函数 $g_-^{-1}(y)=-\sqrt y$。

两个反函数并不矛盾，因为它们分别对应两个不同的原函数定义域。

这也解释了一个熟悉的等式：

$$\sqrt{x^2}=|x|\quad(x\in\mathbb R),$$

而不是对所有实数都等于 $x$。只有在非负分支上，平方根才真正撤销平方运算。

当正弦函数在整个实数轴上重复取值时，我们也会采取相同策略：挑选一段保留完整值域、同时不重复输出的定义域，才能建立反正弦函数。

反函数的思想最终归结为：一个运算是否可以撤销，不仅取决于公式，也取决于我们在开始时允许哪些信息进入这个过程。

<!-- Source: MTH026_Public_Slides_2026-1.pdf, PDF pp. 10–16, 34–36; proof and examples extended for independent reading. -->
