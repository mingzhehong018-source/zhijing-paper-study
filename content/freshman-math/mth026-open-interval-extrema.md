# Extrema on Open Intervals

*开区间最值 · MTH026 / §4.3*

`mth026-open-interval-extrema`

有些问题的最大值和最小值并不是计算困难，而是根本不存在。

例如，在一个简化的概率模型中，某个事件的成功概率为 $p$，我们要求 $0<p<1$。如果希望使成功概率本身最大，那么无论选择 $0.9$、$0.99$ 还是 $0.99999$，总可以选择一个更接近 $1$ 的数。

我们明明知道一个确定的上界 $1$，却永远不能在可行范围内达到它。

然而，同一个开区间上的另一个函数 $F(p)=p(1-p)$，却能在 $p=1/2$ 处真正达到最大值 $1/4$。不包含端点的定义域，并不必然意味着没有最值。

问题在于：什么条件能够让一个局部最优位置成为整个开区间上的最优位置？又怎样判断最优值是否只是一个无法到达的边界？

## The Missing Guarantee

之前的 Extreme Value Theorem 告诉我们：连续函数在闭且有界的区间 $[a,b]$ 上一定取得最大值和最小值。

但开区间 $(a,b)$ 不包含两个端点，区间还可能无界，例如 $(0,\infty)$ 和 $\mathbb R$。连续性在这些定义域上不能单独保证最值存在。

**Definition — Global Extrema on an Open Interval**

Let $f:I\to\mathbb R$ be defined on an open interval $I$. A point $c\in I$ is a **global maximum point** if $f(c)\ge f(x)$ for every $x\in I$, and a **global minimum point** if $f(c)\le f(x)$ for every $x\in I$.

请注意这里的 $c\in I$。一个端点极限即使是有限值，也不能因此被当作函数在该端点的取值。

在 $I=(0,1)$ 上比较三个函数：

| Function | Global maximum | Global minimum |
|---|---|---|
| $x$ | 不存在 | 不存在 |
| $x(1-x)$ | $1/4$ at $x=1/2$ | 不存在 |
| $7$ | $7$，所有点取得 | $7$，所有点取得 |

第一个函数的 supremum（最小上界）为 $1$，infimum（最大下界）为 $0$，二者均未取到。第二个函数的 infimum 仍为 $0$，但最大值真实存在。第三个函数说明开区间甚至可能同时取得两种最值。

与闭区间不同，我们不能简单地假定一定存在最大值和最小值，再从有限多个候选点中选出其中之一。

## When a Local Peak Controls the Entire Interval

考虑讲义中的 Gaussian-shaped function（高斯形函数）：

$$f(x)=e^{-x^2/2},\qquad x\in\mathbb R.$$

它在原点附近像一个山峰，但这里我们要证明的不是原点比周围高，而是它比整条实轴上的其他位置都高。

利用 Chain Rule，

$$f'(x)=-xe^{-x^2/2}.$$

指数因子始终为正，故导数的符号完全由 $-x$ 决定。

```text
                           0
 x   −∞ ──────────────────●────────────────── +∞
 f'            +           0          −
 f             ↗           1          ↘
 limit         0                      0
```

它在 $(-\infty,0]$ 严格递增，在 $[0,\infty)$ 严格递减。这个结论覆盖了整个定义域，因此对每个 $x\ne0$ 都有 $f(x)<f(0)$。

$$\boxed{\max_{x\in\mathbb R}f(x)=1,\qquad x=0.}$$

那么最小值呢？

$$f(x)>0\quad\text{for all }x\in\mathbb R,\qquad \lim_{x\to\pm\infty}f(x)=0.$$

由于函数值可以任意接近 $0$，不存在比 $0$ 更大的下界。但函数值又永远不等于 $0$。因此

$$\inf_{x\in\mathbb R}f(x)=0,\qquad\text{no global minimum exists}.$$

也可以直接证明：对任意给定的 $x$，选择 $y=|x|+1$，就有 $y^2>x^2$，从而 $f(y)<f(x)$。无论你把哪一点选作最小值，都可以找到一个更小的值。

一个有限且存在的最大值、一个有限但不取到的下界，同时出现在了同一个光滑函数上。

## Can a Single Stationary Point Be Enough?

高斯形函数不仅只有一个驻点，还具有明确的先升后降结构。但对其他函数，我们是否一定要证明全区间的导数符号？

讲义给出了一个非常有用的推论。

**Corollary — Unique Stationary Point and Global Extrema**

Let $f$ be differentiable on an open interval $I$. If $f$ has a unique stationary point $c\in I$ and $f(c)$ is a local maximum (respectively, a local minimum), then $f(c)$ is a global maximum (respectively, a global minimum) on $I$.

在这些条件下，它实际上还是唯一取得该全局极值的位置。

这个结论的关键不是「驻点唯一」本身，而是唯一驻点已经被证明为局部极值。我们可以从一个更直观的问题出发证明它：如果附近已经没有更高的点，但远处又出现了更高的点，那么从这里走向远处的过程中，是否不得不出现另一个转折？

### Proof — A Second Turning Point Would Be Necessary

假设 $c$ 是唯一驻点，且 $f(c)$ 是局部最大值。

首先，局部最大值一定是严格的。否则，在任意足够小的局部最大邻域内，若存在 $y\ne c$ 使 $f(y)=f(c)$，由 Rolle's Theorem（罗尔定理）可知 $c$ 与 $y$ 之间存在某个 $d$ 满足 $f'(d)=0$。这与驻点唯一矛盾。

现在反设存在 $x>c$，使得 $f(x)\ge f(c)$。由于 $c$ 是严格局部最大点，我们可以选择一个位于 $c$ 与 $x$ 之间、且足够接近 $c$ 的 $y$，使得

$$f(y)<f(c)\le f(x).$$

注意 $[c,x]\subset I$，它是一个闭且有界的区间。虽然整个 $I$ 是开区间，但我们仍然可以对这段内部闭区间使用 Extreme Value Theorem。

于是 $f$ 在 $[c,x]$ 上一定取得最小值。由于内部点 $y$ 比两个端点都低，该最小值必须在某个 $d\in(c,x)$ 取得。

```text
 c (local max)       y (lower)         x (at least as high as c)
       ●                 |                         ●
       |                 ↓                         |
       └────────── [c,x]: an interior minimum ─────┘
```

由 Fermat's Theorem，$f'(d)=0$。但 $d\ne c$，再次与唯一驻点矛盾。

对 $x<c$，使用闭区间 $[x,c]$ 可得同样的矛盾。因此不存在任何 $x\ne c$ 满足 $f(x)\ge f(c)$，即

$$f(c)>f(x)\quad\text{for all }x\in I\setminus\{c\}.$$

局部最小值的情形可对 $-f$ 应用以上论证。$\square$

这个证明有一个值得记住的思想：当一个全局开区间问题无法直接使用闭区间定理时，可以先寻找问题中的两个具体位置，再截取它们之间的闭区间。整体不具备的条件，可能在我们构造的局部对象上成立。

## Every Assumption Matters

如果只知道一个驻点，不能直接宣称它是全局极值。例如 $f(x)=x^3$ 在 $\mathbb R$ 上唯一驻点为 $0$，但该点并非局部极值，整个函数没有最大值或最小值。

如果函数不在整个区间可导，唯一驻点也可能不是全局最优位置。考虑

$$h(x)=\begin{cases}x^2,&x\le1,\\2-x,&x>1,\end{cases}\qquad x\in\mathbb R.$$

它处处连续，唯一驻点为 $0$，是严格局部最小值。然而 $x=1$ 是额外的 singular point（左右导数分别为 $2$ 和 $-1$），使曲线从上升转为下降。$h(3)=-1<h(0)$，所以 $0$ 不是全局最小点。

此外，定义域必须是一个区间。若定义域分成不相连的两段，即使其中一段存在唯一驻点，另一段也可能拥有更优的值，而我们无法构造完全位于定义域中的连接区间。

因此，看到「唯一驻点」时，先检查整个区间的可导性，再判断它是否为局部极值。这三个条件共同决定上述推论是否适用。

## A Single Valley in a Probability Expression

讲义还展示了如下函数：

$$G(p)=\frac1{p(1-p)},\qquad 0<p<1.$$

分母在开区间内始终为正，但当 $p$ 接近 $0$ 或 $1$ 时会变得很小。这意味着函数在两个边界附近可能变得很大。

计算导数：

$$G'(p)=-\frac{1-2p}{p^2(1-p)^2}=\frac{2p-1}{p^2(1-p)^2}.$$

唯一驻点为 $p=1/2$。当 $p<1/2$ 时导数为负，当 $p>1/2$ 时导数为正。由 First Derivative Test，$p=1/2$ 是局部最小值的位置；由唯一驻点推论，它也是全局最小值的位置。

$$\boxed{G(1/2)=4.}$$

而

$$\lim_{p\to0^+}G(p)=+\infty,\qquad\lim_{p\to1^-}G(p)=+\infty.$$

所以函数没有上界，更没有全局最大值。

这个答案还可以从代数上独立验证：

$$p(1-p)=\frac14-(p-\tfrac12)^2\le\frac14.$$

因为分母为正，取倒数会反转不等号：

$$G(p)\ge4,$$

等号只在 $p=1/2$ 成立。这个方法直接提供了整个区间上的不等式，不需要讨论局部极值。

## Comparing Interior Values with Boundary Behavior

若开区间上有多个驻点，就不能直接使用唯一驻点推论。对连续函数，若能将区间分割成有限多个单调区间，则各段的函数值范围可以由段的端点取值或单侧极限确定。最终需要区分那些界是否真的被取到。

例如考虑

$$F(x)=x^3-3x,\qquad x\in(-2,3).$$

$$F'(x)=3(x-1)(x+1).$$

| Interval | $F'$ | Value behavior |
|---|---|---|
| $(-2,-1)$ | + | increases from $-2$ (limit) to $2$ |
| $(-1,1)$ | − | decreases from $2$ to $-2$ |
| $(1,3)$ | + | increases from $-2$ to $18$ (limit) |

两个驻点的函数值是 $F(-1)=2$ 和 $F(1)=-2$。左端点极限为 $-2$，右端点极限为 $18$。

根据全区间的严格单调性划分，$F(x)\ge-2$ 对所有 $x\in(-2,3)$ 成立，且 $F(1)=-2$，因此全局最小值存在。

右端点极限 $18$ 高于两个驻点值，并且整个函数没有任何位置取得 $18$，所以全局最大值不存在，supremum 为 $18$。

这里左端点极限与内部最小值相等，也提示一个重要细节：**某个值来自未包含的端点极限，并不意味着它在其他位置也无法取得。** 必须检查整个区间的取值。

## What an Optimization Answer Must Tell Us

对开区间上的问题，先明确可行范围，然后寻找驻点与奇异点。若函数在整个开区间可导且仅有一个驻点，判明它是局部极值之后，就可使用唯一驻点推论。否则需要通过全区间单调性、函数值比较、端点极限或其他有效不等式完成全局验证。

最后的答案不只是一个数字，而是两个相互关联的结论：

- **Optimal value:** 函数值能够达到的最优程度，或仅能逼近的界。
- **Attainment:** 是否真的存在一个可行点取得这个值；如果存在，它在哪里？

在 Optimization 中，区分一个「理论上无限接近的目标」和一个「确实能实现的方案」具有实质意义。微积分不仅帮助我们计算最优选择，也帮助我们认识选择本身的边界。

*Course reference: MTH026 Public Slides 2026-8, PDF pp. 15–17. 唯一驻点推论的完整证明、反例及多驻点边界比较为教学延伸。*
