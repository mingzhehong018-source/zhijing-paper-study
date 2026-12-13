# The Definite Integral

*定积分与黎曼和*  
Node ID: `mth026-definite-integral`

**定积分提取的是一个不依赖具体分割与取样方式的累积量——前提是这些越来越精细的近似确实趋向同一个值。**

上一节，我们利用内接矩形与外接矩形计算出了曲线 $y=x^2$ 在 $[0,2]$ 上的面积 $8/3$。不过，那种做法依赖一个很特别的选择：等宽分割，并且使用左端点或右端点作为高度。

现在，我们想问一个更基本的问题：如果另一个人使用不同的矩形宽度，甚至在每一段的不同位置测量高度，最后会不会得到同一个面积？

如果答案取决于如何分割，那么这个数值就只是在描述某一次近似操作，而不是曲线本身具有的量。

Definite Integral（定积分）的定义，正是为了把这种人为选择从最终结果中消除。

## Partition — Not Every Strip Must Have the Same Width

将一个区间分割成若干部分时，我们不必要求它们一样长。对于在某些位置变化较快的函数，那里甚至可能更适合使用较窄的小区间。

**Definition — Partition**

Let $a<b$. A partition $P$ of $[a,b]$ is a finite ordered set of points

$$
P=\{x_0,x_1,\ldots,x_n\},\qquad a=x_0<x_1<\cdots<x_n=b.
$$

The width of the $i$-th subinterval is

$$
\Delta x_i=x_i-x_{i-1},\qquad i=1,\ldots,n.
$$

The mesh (or norm) of the partition is defined by

$$
\boxed{\|P\|=\max_{1\le i\le n}\Delta x_i.}
$$

这里的 $\Delta x_i$ 带有下标，是因为不同小区间可以拥有不同宽度。无论怎样分割，所有宽度的总和都不会改变：

$$
\sum_{i=1}^n\Delta x_i=\sum_{i=1}^n(x_i-x_{i-1})=b-a.
$$

例如，分割 $P=\{0,0.3,1.1,2\}$ 将 $[0,2]$ 划分成三个宽度分别为 $0.3,0.8,0.9$ 的小区间，其 mesh 为 $0.9$。

```text
 x₀       x₁                x₂                     x₃
 0        0.3               1.1                    2
 ├────────┼─────────────────┼───────────────────────┤
     0.3           0.8                 0.9
                                        ↑
                                mesh = largest width
```

## Sample Points and Riemann Sums

对于每个小区间 $[x_{i-1},x_i]$，我们都需要选择一个点来代表这段函数的高度。这个点被称为 Sample Point（取样点），记为 $\xi_i$。讲义中也使用 $\bar{x}_i$ 表示同一个对象。

**Definition — Riemann Sum**

Let $f$ be a real-valued function on $[a,b]$, and let $P$ be a partition of $[a,b]$. Choose a sample point $\xi_i\in[x_{i-1},x_i]$ for each $i$. The Riemann sum associated with the partition and these sample points is

$$
\boxed{S(f,P,\xi)=\sum_{i=1}^n f(\xi_i)\Delta x_i.}
$$

一个 Riemann Sum 由两个因素共同决定：横向的区间宽度和在这一段中选取的函数值。如果 $f\ge0$，每一项可以看作一个矩形面积；如果 $f$ 有负值，这一项则是一个带符号的贡献。

例如在刚刚的分割 $\{0,0.3,1.1,2\}$ 上，取 $f(x)=x^2$。

| Subinterval | Width | Left sample | Midpoint sample | Right sample |
|---|---:|---:|---:|---:|
| $[0,0.3]$ | 0.3 | 0 | 0.15 | 0.3 |
| $[0.3,1.1]$ | 0.8 | 0.3 | 0.7 | 1.1 |
| $[1.1,2]$ | 0.9 | 1.1 | 1.55 | 2 |

计算三种 Riemann Sums：

$$
\begin{aligned}
S_L&=0^2(0.3)+0.3^2(0.8)+1.1^2(0.9)=1.161,\\
S_M&=0.15^2(0.3)+0.7^2(0.8)+1.55^2(0.9)=2.561,\\
S_R&=0.3^2(0.3)+1.1^2(0.8)+2^2(0.9)=4.595.
\end{aligned}
$$

三种选择得到了不同的数值。这很正常，因为这些只是有限分割上的 Riemann Sums，而不是定积分本身。我们不要求它们在每一步都相同，只要求当分割变得足够细时，它们趋向同一个数。

## Why Is the Mesh More Important Than the Number of Strips?

如果只要求分割数量 $n\to\infty$，会发生什么？

考虑 $f(x)=x$ 在 $[0,1]$ 上。我们可以将左半段 $[0,1/2]$ 分割为 $n-1$ 个等宽小区间，而右半段 $[1/2,1]$ 始终保留为一个区间。

```text
 n increases:
 0                      1/2                       1
 ├─┬─┬─┬─┬─┬─┬─┬─┬─┬─┬─┼─────────────────────────┤
     increasingly fine          width stays 1/2
```

尽管小区间总数不断增加，右侧的宽度始终为 $1/2$。如果在那里选择左端点 $1/2$，它对求和的贡献是 $1/4$；如果选择右端点 1，贡献是 $1/2$。两种取样方式产生的差始终等于 $1/4$。

即使左半边的矩形数量增加到一百万，右半边仍然保留着同样的误差。

因此，我们真正需要控制的不是矩形总数，而是 **最大的矩形宽度**。

$$
\|P\|\to0
$$

意味着每一个小区间的宽度都趋于零，而不仅仅是平均宽度趋于零。等距分割时 $\|P\|=(b-a)/n$，所以 $n\to\infty$ 自动满足这个条件；但对于不等距分割，两者并不等价。

## Definition — The Definite Integral

现在可以正式定义我们希望得到的量。

**Definition — Riemann Integrability and the Definite Integral**

A real-valued function $f$ on $[a,b]$ is Riemann integrable if there exists a real number $I$ such that, for every $\varepsilon>0$, there exists $\delta>0$ with the following property: for every partition $P$ of $[a,b]$ with $\|P\|<\delta$, and for every choice of sample points $\xi_i\in[x_{i-1},x_i]$,

$$
\left|\sum_{i=1}^n f(\xi_i)\Delta x_i-I\right|<\varepsilon.
$$

In this case, the definite integral of $f$ from $a$ to $b$ is defined by

$$
\boxed{\int_a^b f(x)\,dx=I=\lim_{\|P\|\to0}\sum_{i=1}^n f(\xi_i)\Delta x_i.}
$$

定义中最关键的短语是 **for every partition ... and for every choice of sample points**。它要求只要最宽的小区间足够窄，无论采用哪一种分割和取样方式，最终都能逼近同一个 $I$。

这种独立性保证定积分描述的是函数在区间上的整体性质，而不是观察者选择的计算方法。

如果两个不同的数 $I,J$ 都满足定义，取 $\varepsilon=|I-J|/3$。对于足够细的同一个分割及取样点，其 Riemann Sum 同时满足 $|S-I|<\varepsilon$ 与 $|S-J|<\varepsilon$。但 Triangle Inequality 给出

$$
|I-J|\le|I-S|+|S-J|<2|I-J|/3,
$$

矛盾。因此定积分的值必然唯一。

### Reading the Notation

| Symbol | Meaning |
|---|---|
| $\int$ | Integral sign |
| $a$ | Lower limit of integration |
| $b$ | Upper limit of integration |
| $[a,b]$ | Interval of integration |
| $f(x)$ | Integrand |
| $x$ in $dx$ | Variable of integration |

这里的 limits of integration 是积分上下限，不是函数的极限。$\int$ 的形状源于累加思想；$dx$ 提醒我们累加的是相对于变量 $x$ 的微小区间贡献。其严格含义由 Riemann Sum 的极限给出。

当 $a,b$ 固定时，定积分是一个数，并不是上一节的不定积分函数族。因而定积分答案不添加 $+C$。变量 $x$ 也只是一个 Dummy Variable（哑变量）：

$$
\int_a^b f(x)dx=\int_a^b f(t)dt.
$$

## Proving That Different Choices Agree: The Case of a Parabola

我们已经使用等距矩形得到 $y=x^2$ 在 $[0,2]$ 上的面积为 $8/3$。现在按照定积分定义检查一个更强的结论：任意分割、任意取样点的 Riemann Sum 是否也趋于 $8/3$？

对于任意分割 $P$，定义

$$
L(P)=\sum_{i=1}^n x_{i-1}^2\Delta x_i,\qquad U(P)=\sum_{i=1}^n x_i^2\Delta x_i.
$$

因为 $x^2$ 在 $[0,2]$ 递增，任意 Riemann Sum 都满足 $L(P)\le S(f,P,\xi)\le U(P)$。

我们希望直接在这两个数之间找到 $8/3$。可以借助一个纯代数恒等式，而不需要提前使用 Fundamental Theorem of Calculus。

对 $0\le s<t\le2$，有

$$
\frac{t^3-s^3}{3}=(t-s)\frac{t^2+ts+s^2}{3}.
$$

注意 $s^2\le ts\le t^2$，所以

$$
s^2(t-s)\le\frac{t^3-s^3}{3}\le t^2(t-s).
$$

令 $s=x_{i-1},t=x_i$，并将所有小区间相加，中间立方项逐一抵消：

$$
L(P)\le\frac13\sum_{i=1}^n(x_i^3-x_{i-1}^3)=\frac83\le U(P).
$$

于是 $8/3$ 与任意 Riemann Sum 均处于同一个范围中。它们的差至多为该范围的宽度：

$$
\begin{aligned}
\left|S(f,P,\xi)-\frac83\right|
&\le U(P)-L(P)\\
&=\sum_{i=1}^n(x_i^2-x_{i-1}^2)\Delta x_i\\
&\le\|P\|\sum_{i=1}^n(x_i^2-x_{i-1}^2)\\
&=4\|P\|.
\end{aligned}
$$

给定任意 $\varepsilon>0$，只需选择 $\delta=\varepsilon/4$。当 $\|P\|<\delta$ 时，上述误差便小于 $\varepsilon$。这严格满足定积分定义，因而

$$
\boxed{\int_0^2 x^2dx=\frac83.}
$$

这比单纯计算某一种等距 Riemann Sum 的极限更强：我们不仅找到了答案，还证明了答案不会随着取样方式改变。

## When Does a Definite Integral Exist?

定积分定义的表述中有一个重要的前提：这个共同极限必须存在。是不是所有在闭区间上有定义的函数都满足它？

我们先研究最常用的一类。

**Theorem — Integrability of Continuous Functions**

Every real-valued function continuous on a closed and bounded interval $[a,b]$ is Riemann integrable on $[a,b]$.

为什么连续性足以保证任意取样点的影响消失？直观上，连续函数在相邻点的高度差可以很小。但积分需要同时控制整个区间的所有小段，因此我们需要一个能在整个区间上统一生效的尺度。

连续函数在闭有界区间上具有 Uniform Continuity（统一连续性）：对于任意 $\eta>0$，存在同一个 $\delta>0$，使得任意 $s,t\in[a,b]$ 只要 $|s-t|<\delta$，就有 $|f(s)-f(t)|<\eta$。

下面给出利用这条性质证明可积性的思路（若尚未学习统一连续性，可以将其视为闭区间连续函数的一条标准性质）。

由 Extreme Value Theorem，连续函数在每个小区间上都能取到最小值 $m_i$ 和最大值 $M_i$。对任意分割 $P$，构造

$$
L(P)=\sum_{i=1}^n m_i\Delta x_i,\qquad U(P)=\sum_{i=1}^n M_i\Delta x_i.
$$

任何取样得到的 Riemann Sum 都位于 $[L(P),U(P)]$ 内。如果 mesh 小于上述 $\delta$，则每一段都有 $M_i-m_i<\eta$，从而

$$
U(P)-L(P)=\sum_{i=1}^n(M_i-m_i)\Delta x_i<\eta(b-a).
$$

还需要说明不同分割的上下界可以共同夹住同一个数。将任意两个分割的分割点合并，可以得到它们的 Common Refinement（公共加细分割）。加细后每段最小值不会降低原来下和的贡献，最大值也不会增加原来上和的贡献。因此对任意分割 $P,Q$，都有 $L(P)\le U(Q)$。

由于连续函数在闭区间上有界，所有下和的集合非空且有上界，可以取

$$
I=\sup_P L(P).
$$

对每个 $P$ 均有 $L(P)\le I\le U(P)$。给定 $\varepsilon>0$，选择 $\eta=\varepsilon/(b-a)$，再使用统一连续性提供的 $\delta$，便得到对所有足够细的分割及取样点

$$
|S(f,P,\xi)-I|\le U(P)-L(P)<\varepsilon.
$$

因此 $f$ 满足 Riemann Integrability 的定义。$\square$

证明真正利用的是：局部函数值差异可以被统一控制，再乘以固定的总宽度 $b-a$，得到整个求和的不确定性。

### Continuity Is Sufficient, Not Necessary

连续函数一定可积，但有不连续点的函数也可能可积。例如

$$
h(x)=\begin{cases}0,&0\le x<1/2,\\1,&1/2\le x\le1.\end{cases}
$$

它在 $1/2$ 处不连续。然而，除了包含这个点的小区间（至多两个相邻小区间），其他所有小区间的函数值都是恒定的。包含跳跃点的小区间造成的取样误差至多为 $2\|P\|$，趋于零。因而该函数可积，定积分等于右半段常数 1 的贡献 $1/2$。

但还有一些函数即使有界也不可积。例如在 $[0,1]$ 上定义

$$
D(x)=\begin{cases}1,&x\in\mathbb Q,\\0,&x\notin\mathbb Q.\end{cases}
$$

任意具有正宽度的小区间都含有有理数和无理数。若全部选择有理数作为取样点，则 Riemann Sum 恒为 1；若全部选择无理数，则 Riemann Sum 恒为 0。无论 mesh 多小，这两个结果都不会接近。因此 $D$ 不是 Riemann integrable。

这两个例子表明，不连续本身不是问题。问题在于取样方式造成的差异能否在不断加细的过程中消失。

## A Direct Calculation with Equal Partitions

现在用最常见的计算方式求

$$
\int_1^3(2x+1)dx.
$$

由于 $f(x)=2x+1$ 连续，定积分已经确定存在，因此我们只需选择一种方便的分割和取样方式来计算共同极限。

令 $\Delta x=2/n$，右端取样点 $x_i=1+2i/n$。则

$$
\begin{aligned}
S_n&=\sum_{i=1}^n \left(2\left(1+\frac{2i}{n}\right)+1\right)\frac2n\\
&=\frac6n\sum_{i=1}^n1+\frac8{n^2}\sum_{i=1}^ni\\
&=6+\frac8{n^2}\cdot\frac{n(n+1)}2\\
&=10+\frac4n.
\end{aligned}
$$

取极限，得到

$$
\boxed{\int_1^3(2x+1)dx=10.}
$$

也可以通过梯形面积验证：两条竖直边的高度分别为 3 和 7，水平距离为 2，面积为 $(3+7)\times2/2=10$。

需要特别区分两个过程：证明定积分存在，需要控制所有足够细的分割及取样；在已经知道定积分存在之后，计算它只需选择一种方便的分割序列。

定积分让我们从局部函数值构造整体的量。接下来，我们将研究当函数值有正有负时，这个整体的量究竟具有怎样的几何意义。

