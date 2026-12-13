<!-- node_id: mth026-inverse-derivative -->
# Inverse Function Theorem

反函数求导定理 · MTH026 / §3.9

**正向变换把变化放大得越多，反向恢复就越不敏感；在满足反函数求导条件的点，两种局部变化率互为倒数。**

假设一个仪器的输出 $y$ 与输入 $x$ 之间的关系为

$$y=x^5+2x+1.$$

当 $x=1$ 时，输出为 $4$。现在我们并不控制输入，而是观察仪器的输出。如果测得的输出从 $4$ 变成 $4.01$，我们希望知道实际输入大约变化了多少。

直接解方程 $x^5+2x+1=4.01$ 并不容易。事实上，即使这个函数存在 Inverse Function，我们也没有一个简单的初等公式来表达它。

但我们知道

$$f'(1)=5(1)^4+2=7.$$

在 $x=1$ 附近，输入变化约会被放大七倍。因此，如果输出变化了 $0.01$，输入变化就应当约为

$$\frac{0.01}{7}\approx0.001429.$$

这个推断没有求出反函数，却得到了反函数在一个点附近的重要信息。我们接下来要研究的是：何时可以这样做，以及为什么这种倒数关系一定成立。

## Before Reversing a Function: Is the Reverse Unique?

考虑两个函数：

$$f(x)=x^2,\qquad g(x)=x^3.$$

如果平方函数的输入范围是整个 $\mathbb R$，那么输出 $4$ 可能来自 $2$，也可能来自 $-2$。给定一个输出，无法唯一确定输入。因此平方函数在整个实数轴上不存在反函数。

然而，$g(x)=x^3$ 的任意输出都有唯一对应的输入。

严格单调性是保证这种唯一性的一个方便条件：

**Definition — Strict Monotonicity**

A function $f$ is strictly increasing on an interval $I$ if $x_1<x_2$ implies $f(x_1)<f(x_2)$ for all $x_1,x_2\in I$. It is strictly decreasing on $I$ if $x_1<x_2$ implies $f(x_1)>f(x_2)$. A function is strictly monotonic if it is strictly increasing or strictly decreasing.

Strictly Monotonic 的函数必然是 One-to-One（单射）的，因此它在自己的值域上存在反函数。这里并没有要求函数的值域必须是整个实数轴。

在已经学会求导之后，我们还可以利用导数来判断严格单调性。

**Theorem — Monotonicity Theorem (Theorem A in the lecture)**

Let $f$ be continuous on an interval $I$ and differentiable in its interior. If $f'(x)>0$ for every interior point $x$, then $f$ is strictly increasing on $I$. If $f'(x)<0$ for every interior point $x$, then $f$ is strictly decreasing on $I$. In either case, $f$ has an inverse on its range.

这个定理将在学习 Mean Value Theorem 时获得严格证明。直觉上，如果从一个位置走向另一个位置的过程中，每一点的局部变化率都为正，那么整个函数值就必然增加。需要注意的是，这不是严格单调的必要条件。例如 $x^3$ 严格递增，但在原点导数为零。

对于开头的仪器函数，

$$f'(x)=5x^4+2>0\qquad(x\in\mathbb R),$$

所以 $f$ 在整个实数轴上严格递增，反函数确实存在。其连续性与两端趋向 $\pm\infty$ 也保证了值域为 $\mathbb R$。

现在，反向追溯输入已经是一个定义良好的问题。

## The Geometry of Reversal

设原函数经过两点

$$P=(a,b),\qquad Q=(c,d),$$

即 $b=f(a)$、$d=f(c)$，并且 $a\ne c$。由于函数严格单调，$b\ne d$。

原函数上的这两个点，对应于反函数图像上的

$$P^*=(b,a),\qquad Q^*=(d,c).$$

交换横坐标与纵坐标，相当于把图像关于直线 $y=x$ 反射。两条 Secant Lines 的斜率分别为

$$m=\frac{d-b}{c-a},\qquad m^*=\frac{c-a}{d-b}.$$

```text
Original graph f                         Inverse graph f⁻¹

       Q(c,d) ●                                    Q*(d,c) ●
              │ Δy                                          │ Δx
       P(a,b) ●──────→                              P*(b,a) ●──────→
                Δx                                             Δy

      slope = Δy/Δx                              slope = Δx/Δy
```

因此，对于任何这样的一对不同点，

$$mm^*=1.$$

这一关系并不依赖函数的具体表达式。它只来自反函数将输入与输出交换的事实。

如果我们让 $Q$ 沿原函数图像接近 $P$，原函数割线将逐渐接近其切线。对应的反函数割线也会逐渐接近某条切线——前提是这一极限存在。

假设原函数切线的斜率为 $7$，交换坐标后切线的斜率就应当变成 $1/7$。

但如果原函数切线是水平的呢？它经过反射以后会变成竖直方向。这时我们就不能再期待一个有限的反函数导数。这正是定理要求原函数导数非零的几何来源。

## Theorem — Inverse Function Theorem

Let $f$ be differentiable and strictly monotonic on an interval $I$. Let $a$ be an interior point of $I$ and suppose $f'(a)\ne0$. Then the inverse function $f^{-1}$ is differentiable at $b=f(a)$, and

$$\boxed{(f^{-1})'(b)=\frac1{f'(a)}.}$$

Equivalently, for $y$ in the range of $f$ corresponding to such an interior point,

$$\boxed{(f^{-1})'(y)=\frac1{f'(f^{-1}(y))}.}$$

The relationship is also written symbolically as

$$\frac{dx}{dy}=\frac1{dy/dx},\qquad y=f(x),\quad f'(x)\ne0.$$

这里使用区间内点，是为了保证通常的双侧导数有意义。在区间端点，需要单独讨论适当的一侧导数。

定理最容易被误读的部分，是它的两个导数在不同的坐标处求值。如果原函数经过 $(a,b)$，反函数经过 $(b,a)$，就必须分别在输入 $a$ 与输入 $b$ 处求导。

## Discovering the Proof: The Unknown Function Cancels Out

最初我们通过割线得到了倒数关系。要将它转化为一个关于导数的结论，需要回答一个关键问题：当反函数的输入趋近 $b$ 时，为什么它的输出也会趋近 $a$？

这正是反函数的 Continuity。

设 $f$ 严格递增。对于任意足够小的 $\varepsilon>0$，

$$f(a-\varepsilon)<f(a)<f(a+\varepsilon).$$

令 $b=f(a)$，并取

$$\delta=\min\{b-f(a-\varepsilon),\ f(a+\varepsilon)-b\}>0.$$

只要 $y$ 在 $f$ 的值域内且 $|y-b|<\delta$，就有

$$f(a-\varepsilon)<y<f(a+\varepsilon).$$

由于 $f$ 严格递增，取反函数后，

$$a-\varepsilon<f^{-1}(y)<a+\varepsilon.$$

这就证明了 $f^{-1}(y)\to a$ as $y\to b$。对于严格递减函数，只需将两端对应的顺序反过来，取与 $b$ 的两个正距离中的较小值即可。

由于 $f$ 连续且 $a$ 是内点，Intermediate Value Theorem 还保证 $b$ 的附近存在一整个值域内的开区间，因此在 $b$ 处讨论通常的双侧导数是合法的。

**Proof — Inverse Function Theorem**

Write $g=f^{-1}$ and $b=f(a)$. For $y\ne b$ near $b$, set

$$x=g(y).$$

Then $g(b)=a$, $f(x)=y$, and $x\ne a$. The difference quotient of $g$ becomes

$$\begin{aligned}
\frac{g(y)-g(b)}{y-b}
&=\frac{x-a}{f(x)-f(a)}\\
&=\frac1{\dfrac{f(x)-f(a)}{x-a}}.
\end{aligned}$$

As $y\to b$, the continuity of $g$ at $b$ gives $x\to a$. Since $f$ is differentiable at $a$,

$$\lim_{x\to a}\frac{f(x)-f(a)}{x-a}=f'(a).$$

Because $f'(a)\ne0$, the reciprocal limit law applies. Hence

$$\boxed{g'(b)=\lim_{y\to b}\frac{g(y)-g(b)}{y-b}=\frac1{f'(a)}.}\qquad\square$$

值得留意的是，我们在证明之前并不知道反函数是否可导。恰恰是利用原函数的导数，我们证明了反函数差商的极限存在。

## Why Not Just Use the Chain Rule?

反函数总满足

$$f(g(y))=y.$$

如果我们已经知道 $g$ 可导，Chain Rule 立刻给出

$$f'(g(y))g'(y)=1,$$

从而

$$g'(y)=\frac1{f'(g(y))}.$$

这个推导更短，也很适合记住公式。但它不能单独证明反函数的可导性，因为第一步对复合函数应用 Chain Rule 时，已经使用了 $g$ 可导这一假设。

因此，两种推导具有不同的价值：差商证明解决了导数是否存在的问题；Chain Rule 解释了两个互逆过程的一阶变化率为何必须相乘得到 $1$。

## An Inverse Without an Explicit Formula

回到讲义中的问题：

$$f(x)=x^5+2x+1,\qquad \text{find }(f^{-1})'(4).$$

我们已证明 $f$ 在 $\mathbb R$ 上严格递增，所以存在反函数。

首先找到产生输出 $4$ 的原始输入：

$$f(1)=1+2+1=4\quad\Longrightarrow\quad f^{-1}(4)=1.$$

其次计算原函数在这个输入点的导数：

$$f'(1)=5+2=7.$$

最后取倒数：

$$\boxed{(f^{-1})'(4)=\frac17.}$$

错误的做法是计算 $1/f'(4)=1/1282$。这里的 $4$ 是反函数的输入，却不是原函数的输入。

现在可以进一步估计最初的测量问题：

$$f^{-1}(4.01)\approx f^{-1}(4)+(f^{-1})'(4)(0.01)
=1+\frac{0.01}{7}\approx1.001429.$$

将 $1.001429$ 代回原函数，输出约为 $4.01002$。这表明，即使我们没有显式求出整个反函数，也可以对它进行有效的局部近似。

再考虑一个有显式反函数的例子：在 $[0,\infty)$ 上，$f(x)=x^2$ 严格递增，其反函数为 $g(y)=\sqrt y$。对于 $y>0$，对应点为 $x=\sqrt y$，所以

$$g'(y)=\frac1{2\sqrt y}.$$

这就从平方函数的导数推导出了平方根函数的导数。反函数求导定理的意义之一，是让我们能够利用已知函数的变化规律发现一整类新函数的变化规律。

## A Unique Reverse Is Not Necessarily Differentiable

来看 $f(x)=x^3$。它严格递增，反函数为

$$g(y)=\sqrt[3]y.$$

但 $f'(0)=0$，所以定理不能应用于对应点 $y=0$。

我们直接计算：

$$\frac{g(h)-g(0)}h=\frac{\sqrt[3]h}{h}=\frac1{|h|^{2/3}},\qquad h\ne0.$$

当 $h\to0$ 时，这个差商趋于 $+\infty$，并非有限实数。因此 $g$ 在原点没有通常意义下的导数。

| $h$ | $\sqrt[3]h$ | Inverse difference quotient |
|---:|---:|---:|
| $10^{-3}$ | $0.1$ | $100$ |
| $10^{-6}$ | $0.01$ | $10^4$ |
| $10^{-9}$ | $0.001$ | $10^6$ |

原函数的变化在原点附近非常微弱，因此由其输出反推输入时，微小的输出变化却可能对应相对较大的输入变化。

事实上，在原函数可导且局部反函数存在的情况下，如果反函数在对应点也有有限导数，则由 Chain Rule 必有 $f'(a)g'(b)=1$，从而 $f'(a)$ 必须非零。

这并不是某个公式恰好不能除以零，而是两个相反过程都具有有限一阶变化率时必须满足的数学条件。

## Reversibility and Sensitivity

回到仪器测量的场景。若某仪器的输出误差约为 $\Delta y$，那么当反函数可导时，输入的局部误差近似为

$$\Delta x\approx\frac{\Delta y}{f'(x)}.$$

对于两个假设的工作点，如果原函数导数分别为 $10$ 和 $0.01$，输出的同样一个微小误差，在局部近似下会分别缩小为原来的 $1/10$ 与放大为原来的 $100$ 倍。

所以一个过程即使可以被唯一地反转，也未必适合稳定地反转。这是 Inverse Problem（反问题）中非常基本的敏感性现象。

反函数的存在回答的是“能不能从结果找回原因”；反函数的导数则回答的是“结果发生微小变化时，找回的原因会改变多少”。

接下来，在指数函数、对数函数与反三角函数中，我们将不断遇到这个思想：一个看起来难以直接处理的函数，可能正好是另一个熟悉函数的逆过程。
