<!-- node_id: mth026-real-power-rule -->
# General Power Rule

实数幂求导 · MTH026 / §3.3, §3.9

对于 $f(x)=x^3$，我们已经知道 $f'(x)=3x^2$。整数幂的证明相当直观：将 $(x+h)^3$ 展开，减去原来的 $x^3$，再观察差商的极限。

但如果函数是

$$f(x)=x^{\sqrt2},$$

我们还能够使用同一种思路吗？$\sqrt2$ 不是整数，无法将 $x^{\sqrt2}$ 理解为有限次的乘法，也不能直接用有限项的 Binomial Expansion 展开 $(x+h)^{\sqrt2}$。

然而它仍然满足一个极其熟悉的公式：

$$\frac{d}{dx}x^{\sqrt2}=\sqrt2\,x^{\sqrt2-1},\qquad x>0.$$

这个公式将所有实数指数统一到了同一个规律之下。真正值得研究的不是怎样把指数移到前面，而是为什么这一规律能够超越整数指数，甚至延伸到无理数指数。

## From Repeated Multiplication to a Continuous Family of Powers

当 $n$ 是正整数时，$x^n$ 是 $n$ 个 $x$ 相乘。我们可以通过 Product Rule 证明

$$\frac{d}{dx}x^n=nx^{n-1}.$$

例如，假设公式已经对 $n$ 成立，那么

$$\begin{aligned}
\frac{d}{dx}x^{n+1}
&=\frac{d}{dx}(x^n\cdot x)\\
&=nx^{n-1}x+x^n\\
&=(n+1)x^n.
\end{aligned}$$

这证明了规律可以从一个整数传递到下一个整数。但数学归纳法无法从 $n$ 跳到 $n+0.3$，也无法到达 $\sqrt2$。

为了让 Power Rule 对所有实数成立，我们必须换一种观察 $x^r$ 的方式。

在 $x>0$ 时，任意实数 $r$ 的幂都可以由自然指数与对数统一定义：

**Definition — Real Power**

For $x>0$ and $r\in\mathbb R$, the real power $x^r$ is defined by

$$\boxed{x^r=e^{r\ln x}.}$$

这个定义与之前的整数幂、正底数的分数幂一致。例如，若 $r=p/q$，其中 $p,q$ 为整数且 $q>0$，那么

$$\left(e^{(p/q)\ln x}\right)^q=e^{p\ln x}=x^p.$$

由于指数函数恒为正，$e^{(p/q)\ln x}$ 就是 $x^p$ 的唯一正 $q$ 次方根，即我们熟悉的 $x^{p/q}$。

对于无理数指数，定义仍然可以使用：$x^{\sqrt2}$ 是 $e^{\sqrt2\ln x}$，不需要发明“乘以自己 $\sqrt2$ 次”的意义。

## Theorem — General Power Rule

For every real constant $r$ and every $x>0$, the function $f(x)=x^r$ is differentiable, and

$$\boxed{f'(x)=rx^{r-1}.}$$

**Proof.** By the definition of real powers,

$$x^r=e^{r\ln x}.$$

Since $\ln x$ is differentiable for $x>0$ and $e^u$ is differentiable for all real $u$, the Chain Rule applies:

$$\begin{aligned}
\frac{d}{dx}x^r
&=\frac{d}{dx}e^{r\ln x}\\
&=e^{r\ln x}\cdot\frac{r}{x}\\
&=x^r\frac{r}{x}\\
&=rx^{r-1}.
\end{aligned}$$

This holds for every real $r$. $\square$

为什么证明如此短？因为真正困难的部分已经被 Natural Logarithm 与 Exponential Function 的理论解决了。整数幂与实数幂的统一并不是来自一种更复杂的展开式，而是来自对幂函数的一种更一般的表达。

注意我们并没有先假定 $x^r$ 可导，再通过等式得到导数。它是可导函数 $e^u$ 与 $r\ln x$ 的复合，所以可导性也同时得到了证明。

## Another Route: Why Rational Powers Follow the Same Rule

在实数幂的证明之外，讲义还给出了另一条很有意思的路线。它只针对 Rational Exponents，却展示了如何在不知道一个函数显式导数的情况下，从它所满足的方程中提取变化信息。

设

$$r=\frac pq,\quad p\in\mathbb Z,\quad q\in\mathbb N,\qquad y=x^{p/q},\quad x>0.$$

那么 $y>0$，而且

$$y^q=x^p.$$

由于 $y$ 是正数，我们可以看作先计算 $x^p$，再应用 $t\mapsto t^q$ 在 $(0,\infty)$ 上的反函数。后者的导数 $qt^{q-1}$ 在正数上不为零，所以 Inverse Function Theorem 保证这一反函数可导。于是 $y$ 也可导。

现在对等式两边关于 $x$ 求导。左边的 $y$ 本身依赖于 $x$，故 Chain Rule 给出

$$qy^{q-1}y'=px^{p-1}.$$

解出 $y'$：

$$\begin{aligned}
y'&=\frac pq\frac{x^{p-1}}{y^{q-1}}\\
&=\frac pq x^{p-1-(p/q)(q-1)}\\
&=\frac pq x^{p/q-1}\\
&=rx^{r-1}.
\end{aligned}$$

这就是之后将系统学习的 Implicit Differentiation（隐函数求导）的思想：不必先显式解出变量之间的变化关系，只需要对它们所满足的约束求导。

对于实数指数，讲义也给出 Logarithmic Differentiation 的形式。由于 $y=x^r>0$，

$$\ln y=r\ln x.$$

在可导性已经由上面的指数复合证明得到保证之后，两边求导便有

$$\frac{y'}y=\frac rx\quad\Longrightarrow\quad y'=\frac rx y=rx^{r-1}.$$

比较两种路线：有理数幂利用的是 $y^q=x^p$ 这一整数次幂关系；任意实数幂利用的是 $\ln y=r\ln x$ 这一对数关系。后者不再要求 $r$ 能写成整数的比。

## What Does the Exponent Actually Control?

把 Power Rule 稍微改写一下：

$$f'(x)=\frac rx f(x).$$

于是

$$\boxed{\frac{x f'(x)}{f(x)}=r.}$$

它有一个比原公式更值得观察的含义：当输入 $x$ 发生一个很小的变化 $\Delta x$ 时，

$$\frac{\Delta f}{f(x)}\approx r\frac{\Delta x}{x}.$$

也就是说，指数 $r$ 描述的是输出的相对变化与输入的相对变化之间的放大关系。这个量在应用数学和经济学中称为 Elasticity（弹性）。

例如，假设输入增加 $1\%$。

| Function | Exponent $r$ | Approximate relative output change | Exact change |
|---|---:|---:|---:|
| $x^{1/2}$ | 0.5 | $+0.5\%$ | $\sqrt{1.01}-1\approx0.4988\%$ |
| $x$ | 1 | $+1\%$ | $1\%$ |
| $x^2$ | 2 | $+2\%$ | $1.01^2-1=2.01\%$ |
| $x^3$ | 3 | $+3\%$ | $1.01^3-1=3.0301\%$ |
| $x^{-1}$ | -1 | $-1\%$ | $1/1.01-1\approx-0.9901\%$ |

这不是某个特定输入点才拥有的规律。在任意 $x>0$，只要输入的相对变化相同，其输出的相对变化就由相同的指数 $r$ 决定。

事实上，幂函数满足精确的 Scaling Law：

$$\frac{f(cx)}{f(x)}=c^r,\qquad c>0.$$

把 $c$ 取为接近 $1$ 的数，便得到上面的一阶近似。Power Rule 的形式反映的正是这一尺度关系。

## The Family of Powers at One Point

所有的正底数幂函数 $x^r$ 都经过 $(1,1)$。在这个点，

$$f'(1)=r\cdot1^{r-1}=r.$$

这意味着指数恰好等于曲线在共同交点处的切线斜率。

| $r$ | $f(0.5)$ | $f(1)$ | $f(2)$ | Tangent slope at $1$ |
|---:|---:|---:|---:|---:|
| $-1$ | 2 | 1 | 0.5 | -1 |
| $0$ | 1 | 1 | 1 | 0 |
| $1/2$ | 0.707 | 1 | 1.414 | 0.5 |
| $1$ | 0.5 | 1 | 2 | 1 |
| $2$ | 0.25 | 1 | 4 | 2 |

从导数的符号，我们还可以读出这些曲线的整体单调行为：在 $x>0$ 上，$r>0$ 时导数为正，$r<0$ 时导数为负，$r=0$ 时函数恒为 $1$。

继续求一次导数，

$$f''(x)=r(r-1)x^{r-2}.$$

对于 $0<r<1$，函数虽然递增，但二阶导数为负，意味着其斜率不断减小；对于 $r>1$，函数递增且斜率不断增大。一个参数同时控制了函数的尺度响应、一阶方向以及二阶变化。

## Verify the Familiar Examples from First Principles

讲义要求用导数定义验证三个典型例子。它们分别代表正整数幂、负整数幂与分数幂，也让我们看到统一公式背后的三种不同代数结构。

**1. $f(x)=x^3$.**

$$\begin{aligned}
f'(x)&=\lim_{h\to0}\frac{(x+h)^3-x^3}{h}\\
&=\lim_{h\to0}(3x^2+3xh+h^2)\\
&=3x^2.
\end{aligned}$$

这里的公式对所有实数 $x$ 成立，包括零与负数。

**2. $f(x)=1/x$.** For $x\ne0$,

$$\begin{aligned}
f'(x)&=\lim_{h\to0}\frac{1/(x+h)-1/x}{h}\\
&=\lim_{h\to0}-\frac1{x(x+h)}\\
&=-\frac1{x^2}.
\end{aligned}$$

**3. $f(x)=\sqrt{x}$.** For $x>0$,

$$\begin{aligned}
f'(x)&=\lim_{h\to0}\frac{\sqrt{x+h}-\sqrt x}{h}\\
&=\lim_{h\to0}\frac1{\sqrt{x+h}+\sqrt x}\\
&=\frac1{2\sqrt x}.
\end{aligned}$$

第三个例子中，我们乘以共轭表达式，使分子成为 $(x+h)-x=h$。三条不同的代数路线最终都符合 $rx^{r-1}$。现在不论遇到多少种新的正底数实数幂，我们都可以使用已经证明的统一规则，而不需要逐个重新设计极限计算。

## Where Can the Formula Be Used?

General Power Rule 的统一假设是 $x>0$。这并不是说所有幂函数在 $x\le0$ 时都没有定义，而是说我们必须分别检查这些地方的实数意义与可导性。

| Exponent | Example | Where the derivative formula applies |
|---|---|---|
| Positive integer | $x^3$ | All real $x$ |
| Negative integer | $x^{-2}$ | $x\ne0$ |
| Non-integer rational with even denominator | $x^{1/2}$ | $x>0$ |
| Odd-root power | $x^{1/3}$ | $x\ne0$ |
| Irrational | $x^{\sqrt2}$ | $x>0$ under the general real-power definition |

负底数对于某些有理指数仍然有实数意义。例如，$(-8)^{1/3}=-2$。但 $(-8)^{1/2}$ 没有实数值，而 $(-8)^{\sqrt2}$ 也不由我们刚刚给出的实数幂定义所定义。

因此，不应当把正底数情况下的证明直接搬到负底数上。在允许负底数的特殊幂函数中，可利用整数次幂、奇次方根与对应的反函数定理证明其导数。

零点则需要另外考虑。例如 $\sqrt x$ 在 $0$ 有定义，但其右差商为

$$\frac{\sqrt h}{h}=\frac1{\sqrt h}\to+\infty\qquad(h\to0^+),$$

所以没有有限右导数。相反，$x^{3/2}$ 可以连续延拓到 $x=0$，令 $f(0)=0$，且

$$\lim_{h\to0^+}\frac{h^{3/2}}h=\lim_{h\to0^+}\sqrt h=0.$$

这时存在右导数 $0$，但由于实数函数只在 $[0,\infty)$ 上定义，仍不能把它当作原点的通常双侧导数。

同样，$r=0$ 时 $x^0=1$ 在正半轴上导数为零；若将常数函数延拓到全实数域，仍可在零点求导，但不能通过代入 $0\cdot0^{-1}$ 来计算。

## General Power Rule Inside a Composite Function

对于可导的 $u(x)>0$，结合 Chain Rule 有

$$\boxed{\frac{d}{dx}[u(x)]^r=r[u(x)]^{r-1}u'(x),\quad r\in\mathbb R\text{ constant}.}$$

例如

$$y=(1+x^2)^{\sqrt2}.$$

由于底数始终为正，实数幂公式在所有实数 $x$ 上都可以使用：

$$y'=2\sqrt2\,x(1+x^2)^{\sqrt2-1}.$$

另一个例子是

$$y=\sqrt{4-x^2}.$$

原函数的定义域是 $[-2,2]$，但在 $(-2,2)$ 内才能直接使用公式：

$$y'=\frac12(4-x^2)^{-1/2}(-2x)=-\frac{x}{\sqrt{4-x^2}}.$$

在两个端点，需要检查差商而非机械代入；事实上，两端从定义域内部逼近的差商分别趋于正无穷与负无穷，没有有限的一侧导数。

最后，一个重要区别：$x^{\sqrt2}$ 的指数是固定的常数，而 $x^x$ 的指数会随 $x$ 改变。General Power Rule 只能直接处理前者。若把 $x^x$ 写成 $e^{x\ln x}$，那么指数部分必须使用 Product Rule：

$$\frac{d}{dx}x^x=e^{x\ln x}(\ln x+1)=x^x(\ln x+1),\qquad x>0.$$

这个额外的 $\ln x$ 正是指数自身发生变化的贡献。之后的 Logarithmic Differentiation 将进一步研究这样的变指数函数。

**一个公式能够适用于比它最初的证明更广的对象，往往不是因为原来的证明可以无限延伸，而是因为我们找到了一种更一般的数学表达。** 对于 Power Rule，这种表达就是 $x^r=e^{r\ln x}$。
