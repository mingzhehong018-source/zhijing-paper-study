# First Fundamental Theorem of Calculus

*第一微积分基本定理*  
Node ID: `mth026-first-ftc`

**如果一个总量是由局部贡献不断累积而成的，那么总量此刻的变化率，就与此刻的局部贡献有直接关系。**

一条曲线的切线斜率，为什么会与另一条曲线下的面积有关？

在此之前，我们已经研究了两种看起来完全不同的极限：

$$
f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}h,
$$

$$
\int_a^b f(t)\,dt=\lim_{\|P\|\to0}\sum_{i=1}^n f(\xi_i)\Delta t_i.
$$

Derivative 研究一个点附近的变化，Definite Integral 研究整个区间中大量微小贡献的累积。

一个不断缩小观察范围，另一个试图把局部信息汇总起来。两者表面上朝向不同的方向。

然而上一节构造了一个新函数：

$$
\Phi(x)=\int_a^x f(t)\,dt.
$$

现在我们对这个描述累积的函数进行求导。恰恰是这个操作，使两种不同的极限遇见了彼此。

## Theorem — First Fundamental Theorem of Calculus (FFTC)

Let $f$ be continuous on $[a,b]$, and define

$$
\Phi(x)=\int_a^x f(t)\,dt,\qquad x\in[a,b].
$$

Then $\Phi$ is continuous on $[a,b]$ and differentiable on $(a,b)$, and

$$
\boxed{\Phi'(x)=\frac{d}{dx}\int_a^x f(t)\,dt=f(x),\quad a<x<b.}
$$

The corresponding one-sided derivatives at $a$ and $b$ are $f(a)$ and $f(b)$, respectively.

定理说的不是对同一个固定数值先积分后求导，而是：让定积分的上限成为变量，从而获得一个函数；这个新函数的瞬时变化率，恰好就是原来的被积函数。

比如，若 $\Phi(x)=\int_0^x e^{t^2}\,dt$，那么

$$
\Phi'(x)=e^{x^2}.
$$

即使我们尚未得到 $\Phi$ 的初等函数表达式，仍然可以精确地知道它在每个位置的斜率。

为什么会如此？为了理解这个看似奇妙的结论，我们从 derivative 的定义出发，而不是从积分计算公式出发。

## Finding the Piece That Matters

根据导数的定义，所需研究的是

$$
\Phi'(x)=\lim_{h\to0}\frac{\Phi(x+h)-\Phi(x)}h.
$$

代入累积函数的定义：

$$
\Phi(x+h)-\Phi(x)=\int_a^{x+h} f(t)\,dt-\int_a^x f(t)\,dt.
$$

这两个积分都可能十分复杂。但它们包含大量相同的历史：从 $a$ 到 $x$ 的累积完全一致。

利用区间可加性消去公共部分：

$$
\boxed{\frac{\Phi(x+h)-\Phi(x)}h=\frac1h\int_x^{x+h} f(t)\,dt.}
$$

现在整个问题被压缩到长度为 $|h|$ 的一小段区间内。

```text
 a                               x    x+h
 ├───────────────────────────────┼─────┤
 └────────── cancels ────────────┘▓▓▓▓▓
                                  survives
```

当 $h>0$ 时，右边是区间 $[x,x+h]$ 上的平均函数高度：总的有向面积除以宽度。

如果这段区间很短，并且 $f$ 在 $x$ 附近连续，那么高度应当接近 $f(x)$。我们似乎已经能看见结果。

但这里不能直接把积分写成 $f(x)h$。除非函数恰好是常数，这个等式通常并不成立。我们真正需要证明的是：**这种替换所造成的误差，在除以 $h$ 之后仍然会消失。**

## Discovering the Proof — Turning a Curve into Two Rectangles

先设 $h>0$，且 $x+h\leq b$。

在整个小区间上，如果曲线的最低高度为 $m_h$、最高高度为 $M_h$，那么不论曲线具有怎样的形状，其积分必然受到两个矩形的限制：

$$
m_hh\leq\int_x^{x+h}f(t)\,dt\leq M_hh.
$$

```text
 y
 Mₕ ├───────────┐  upper rectangle
    │     ╭─╮   │
 f(x) ●───╯  ╰──│  f(t)
 mₕ ├───────────┘  lower rectangle
    └ x ─── x+h ── t
```

示意图用正高度绘制，但不等式对负高度同样成立，因为它来自积分的 Boundedness Property，而非仅来自普通面积的大小。

除以 $h$，得到

$$
m_h\leq\frac{\Phi(x+h)-\Phi(x)}h\leq M_h.
$$

此时我们不必计算曲线下的积分，只需要研究两个边界。

若 $f$ 在 $x$ 连续，当 $h$ 越来越小，整段曲线的最高与最低高度都会越来越接近 $f(x)$。于是，被它们夹住的差商就没有其他可能的极限。

这就是 Squeeze Theorem 在证明中出现的原因。我们并没有突然想到使用夹逼，而是主动寻找了两个容易控制的量，替代难以直接处理的积分。

## Proof — Including Both Directions of Approach

**Given:** $f$ is continuous on $[a,b]$, $x\in(a,b)$, and $\Phi(x)=\int_a^x f(t)\,dt$.

**To prove:**

$$
\lim_{h\to0}\frac{\Phi(x+h)-\Phi(x)}h=f(x).
$$

**1. Construct a local interval.**

For any sufficiently small $h\ne0$, define

$$
J_h=[\min(x,x+h),\max(x,x+h)].
$$

由于 $x$ 位于 $(a,b)$ 内部，可以让 $h$ 足够小，使 $J_h\subseteq[a,b]$。根据 Extreme Value Theorem，$f$ 在闭区间 $J_h$ 上有最小值和最大值：

$$
m_h=\min_{t\in J_h}f(t),\qquad M_h=\max_{t\in J_h}f(t).
$$

**2. Bound the difference quotient.**

如果 $h>0$，那么区间长度就是 $h$，由 Boundedness Property，

$$
m_h\leq\frac1h\int_x^{x+h} f(t)\,dt\leq M_h.
$$

如果 $h<0$，则利用反向积分：

$$
\frac1h\int_x^{x+h} f(t)\,dt
=\frac1{|h|}\int_{x+h}^x f(t)\,dt.
$$

此时积分区间方向恢复正常，分母为正。应用同样的有界性，仍然得到

$$
m_h\leq\frac{\Phi(x+h)-\Phi(x)}h\leq M_h.
$$

这一步消除了一个常见漏洞：不能仅证明右导数存在，就直接断言双侧导数存在。

**3. Use continuity to control the bounds.**

任取 $\varepsilon>0$。由 $f$ 在 $x$ 连续，存在 $\delta>0$，使得当 $t\in[a,b]$ 且 $|t-x|<\delta$ 时，

$$
|f(t)-f(x)|<\varepsilon.
$$

只要 $0<|h|<\delta$，对于 $J_h$ 上的每一点都有 $|t-x|\leq |h|<\delta$，所以

$$
f(x)-\varepsilon<m_h\leq M_h<f(x)+\varepsilon.
$$

由于 $\varepsilon$ 可以任意小，

$$
\lim_{h\to0}m_h=\lim_{h\to0}M_h=f(x).
$$

**4. Apply the Squeeze Theorem.**

由第二步和第三步，

$$
\boxed{\Phi'(x)=\lim_{h\to0}\frac{\Phi(x+h)-\Phi(x)}h=f(x).}
$$

$\Phi$ 在闭区间上的连续性已经可以通过 $|\Phi(y)-\Phi(x)|\leq M|y-x|$ 得到；在端点处限制 $h$ 的方向，上面的同一证明给出对应单侧导数。$\blacksquare$

## A More Precise View of the Approximation

我们最初的直觉是，在很短的区间内，$f(t)$ 可以用常数 $f(x)$ 近似。现在可以把这句话写得更精确。

令

$$
E(h)=\int_x^{x+h}[f(t)-f(x)]\,dt.
$$

那么

$$
\Phi(x+h)-\Phi(x)=f(x)h+E(h).
$$

定义局部最大误差

$$
\omega(h)=\max_{t\in J_h}|f(t)-f(x)|.
$$

由积分有界性，无论 $h$ 的符号如何，都有

$$
|E(h)|\leq |h|\omega(h).
$$

连续性保证 $\omega(h)\to0$。因此

$$
\left|\frac{E(h)}h\right|\leq\omega(h)\to0.
$$

不仅新增的累积量变小，矩形近似相对于区间宽度的误差也变小。这才是求导能够恢复 $f(x)$ 的真正原因。

用一个具体函数感受这个过程。设 $f(t)=t$，考察 $x=1$，则在 $h>0$ 时，新增面积可以分成矩形与三角形：

$$
\int_1^{1+h}t\,dt=1\cdot h+\frac12h^2.
$$

所以差商为 $1+h/2$。

| $h$ | Added area | Difference quotient |
|---:|---:|---:|
| 0.1 | 0.105 | 1.05 |
| 0.01 | 0.01005 | 1.005 |
| 0.001 | 0.0010005 | 1.0005 |

新增面积趋于零，差商却趋于 1。微分读取的不是小块面积的绝对大小，而是它与区间宽度相比的大小。

## Existence of Antiderivatives — Constructing What We Cannot Calculate

**Corollary — Existence Theorem of Antiderivatives**

Every continuous function $f$ on an interval $I$ has an antiderivative on $I$ (with one-sided derivatives at included endpoints, where applicable). For any fixed $c\in I$, one such antiderivative is

$$
\boxed{F(x)=\int_c^x f(t)\,dt.}
$$

对于区间内任意 $x$，积分可以在连接 $c$ 与 $x$ 的闭子区间上定义。第一基本定理保证 $F'(x)=f(x)$，所以 $F$ 正是我们要寻找的 Antiderivative。

此前我们是通过反向猜测求导公式来寻找原函数。例如，发现 $x^3/3$ 求导后为 $x^2$，便说它是 $x^2$ 的原函数。但这种方法遇到 $e^{x^2}$ 时就无法通过基本初等函数找到答案。

第一基本定理换了一种思路：不再依赖猜测，而是直接构造。

$$
F(x)=\int_0^x e^{t^2}\,dt
\quad\Longrightarrow\quad F'(x)=e^{x^2}.
$$

$F$ 不是 Elementary Function（初等函数），但它是一个完全确定的函数。这个非初等性结论需要更高级的数学才能证明；本节的定理负责证明的是它作为原函数确实存在。

由 General Antiderivative Theorem，所有其他原函数与 $F$ 只相差一个常数，所以还可以写成

$$
\int e^{x^2}\,dx=\int_0^x e^{t^2}\,dt+C.
$$

左边是整个函数族，右边用一个明确构造的函数加上常数来表示该函数族。

从这一刻开始，积分不再只是一种运算技巧，也成为了定义新函数的工具。

## Why the Starting Point Disappears

对于固定的 $c\in[a,b]$，考虑

$$
\Phi_c(x)=\int_c^x f(t)\,dt.
$$

由区间可加性，

$$
\Phi_c(x)=\Phi_a(x)-\Phi_a(c).
$$

第二项是常数。因此对 $x$ 求导：

$$
\Phi_c'(x)=\Phi_a'(x)=f(x).
$$

定理的结果不依赖于从哪个固定位置开始累积。微分只观察当前新增部分；先前的历史改变了函数的高度，却没有改变当前的变化率。

反过来，若变量位于积分下限，例如

$$
G(x)=\int_x^2 \sqrt{1+t^2}\,dt,
$$

则先交换上下限：

$$
G(x)=-\int_2^x \sqrt{1+t^2}\,dt.
$$

于是

$$
\boxed{G'(x)=-\sqrt{1+x^2}.}
$$

随着下限向右移动，原来的累积区间被删去一小段，因此负号具有明确的几何意义。更一般的变限积分将在后续节点单独研究。

## Reading an Accumulation Function Without Computing It

令

$$
f(t)=2-t,\qquad A(x)=\int_0^x f(t)\,dt,\quad 0\leq x\leq4.
$$

不必先求出 $A(x)$ 的表达式。根据 FFTC，

$$
A'(x)=2-x.
$$

因此 $A$ 在 $[0,2]$ 上增加，在 $[2,4]$ 上减少，并在 $x=2$ 取得最大值。

其最大值可以直接用几何面积计算：

$$
A(2)=\int_0^2(2-t)\,dt=\frac12\cdot2\cdot2=2.
$$

而 $A(4)=0$，因为正负面积恰好抵消。

注意两种信息的来源：$A'$ 的值由 $f$ 在当前点的高度给出；$A$ 的值仍需要从起点累积有向面积。

## When the Continuity Condition Fails

是否只要 $f$ 可积，就必然有 $\Phi'(x)=f(x)$？考虑

$$
f(t)=\begin{cases}0,&t<0,\\1,&t\geq0,\end{cases}
\qquad -1\leq t\leq1.
$$

它是 Riemann integrable，但在 0 有 Jump Discontinuity（跳跃间断）。令

$$
A(x)=\int_{-1}^x f(t)\,dt.
$$

孤立点的函数值不改变定积分，因此由几何计算，

$$
A(x)=\begin{cases}0,&x\leq0,\\x,&x>0.\end{cases}
$$

它在 0 连续，但左导数为 0，右导数为 1，因此 $A'(0)$ 不存在。

```text
 f(t)                  A(x)
 1 │    ●──────        1 │       ╱
   │                    │      ╱
 0 ├────○────── t       0 ├─────●──── x
       0                       0
```

另一方面，上面的证明实际上只依赖于 $f$ 在正在求导的点连续，以及积分在相关区间存在；不必要求远处的每一点都连续。连续性是在保证局部平均能够恢复单点函数值。

## One Further Application — A Limit That Would Otherwise Be Difficult

考虑

$$
L=\lim_{x\to0}\frac{\int_0^x(e^{2t^2}-1)\,dt}{x^3}.
$$

分子是连续累积函数，在 $x=0$ 取值 0；分母同样趋于 0。对足够小的非零 $x$，分母导数 $3x^2\ne0$。因此可以考虑 L'Hôpital's Rule。

利用 FFTC 对分子求导，再使用指数函数在零点的导数极限：

$$
\begin{aligned}
L&=\lim_{x\to0}\frac{e^{2x^2}-1}{3x^2}\\
&=\frac23\lim_{x\to0}\frac{e^{2x^2}-1}{2x^2}\\
&=\boxed{\frac23}.
\end{aligned}
$$

第二个极限存在，因此 L'Hôpital's Rule 的使用成立。关键在于：无需首先解出整个积分，就能够求解含积分的极限。

再考虑一个更深的结构。若可微函数 $g$ 在 $(0,\infty)$ 上满足

$$
g(x)=1+\frac1x\int_1^x g(t)\,dt,
$$

我们是否可以恢复 $g$？先代入 $x=1$ 得到 $g(1)=1$。再把等式改写成

$$
xg(x)-x=\int_1^x g(t)\,dt.
$$

两边求导，左边使用 Product Rule，右边使用 FFTC：

$$
g(x)+xg'(x)-1=g(x).
$$

公共项抵消，得到 $g'(x)=1/x$，从而

$$
g(x)=\ln x+C=\boxed{1+\ln x},\qquad x>0.
$$

还需要验证这个候选函数满足原来的积分等式。令 $H(x)=xg(x)-x-\int_1^x g(t)\,dt$，代入候选函数可得 $H'(x)=0$，且 $H(1)=0$，所以 $H\equiv0$。这一步避免了仅通过求导得到必要条件、却遗漏原方程约束的问题。

## Why It Is Fundamental

第一微积分基本定理完成了此前两个知识体系之间的连接：

$$
f(x)\xrightarrow{\ \text{accumulate}\ }\Phi(x)=\int_a^x f(t)\,dt
\xrightarrow{\ \text{differentiate}\ }f(x).
$$

我们从已知的局部变化构造了全局累积，再通过局部观察恢复原来的函数。

既然累积函数本身就是一个原函数，那么是否可以用任意一个已经找到的原函数，代替难以直接计算的累积函数？

下一节的 Second Fundamental Theorem of Calculus 将给出这个问题的答案，把积分的定义转化成真正高效的计算方法。
