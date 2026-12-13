# L'Hôpital's Rule: Infinity over Infinity

*洛必达法则：无穷比无穷 · MTH026 / §4.8*

`mth026-lhopital-infinity`

假设有两个理想化的计算过程。

第一个过程需要完成 $n^{10}$ 次操作，第二个过程需要完成 $2^n$ 次操作。随着问题规模 $n$ 增加，两者的操作次数都迅速增长。

| $n$ | $n^{10}$ | $2^n$ |
|---:|---:|---:|
| 10 | $10^{10}$ | $1,024$ |
| 100 | $10^{20}$ | $\approx1.27\times10^{30}$ |
| 1,000 | $10^{30}$ | $\approx1.07\times10^{301}$ |

一开始，十次幂远比指数大；但当 $n$ 足够大时，情况完全逆转。

这究竟只是这组数值中的一次偶然反超，还是指数函数终将压倒**任意固定次数**的幂函数？

要回答这个问题，不能只说两个函数都趋于无穷。我们需要一种严格比较它们增长速度的工具。

## Infinity Is Not a Number to Cancel

**Definition — Indeterminate Form of Type $\infty/\infty$**

A quotient limit is of the indeterminate form $\infty/\infty$ if both the magnitude of its numerator and the magnitude of its denominator tend to infinity:

$$|f(x)|\to+\infty,\qquad |g(x)|\to+\infty.$$

记号 $\infty/\infty$ 不代表一个固定的数值。和 $0/0$ 一样，它只说明两个量各自的极限行为，却没有决定它们的相对大小。

例如，当 $x\to+\infty$ 时：

| Quotient | Limit |
|---|---:|
| $x/x^2$ | $0$ |
| $7x/x$ | $7$ |
| $x^2/x$ | $+\infty$ |
| $x(2+\sin x)/x$ | Does not exist |

最后一个例子中，分子至少为 $x$，所以分子分母都趋于正无穷，但商 $2+\sin x$ 始终振荡。

无穷只描述了每个函数不断突破任意有限边界的事实。它并没有描述两个函数以多快的速度突破这些边界。

## Theorem — L'Hôpital's Rule for Forms of Type $\infty/\infty$

Let $u$ denote a finite limit point, a one-sided limit point, or $\pm\infty$. Suppose that $f$ and $g$ are differentiable on the relevant punctured interval, with $g'(x)\ne0$ there, and

$$\lim_{x\to u}|f(x)|=\lim_{x\to u}|g(x)|=+\infty.$$

If

$$\lim_{x\to u}\frac{f'(x)}{g'(x)}=L$$

exists as a finite real number, $+\infty$, or $-\infty$, then

$$\boxed{\lim_{x\to u}\frac{f(x)}{g(x)}=L.}$$

For a two-sided finite limit, the hypotheses apply on both sides sufficiently close to the limit point.

与上一节的 $0/0$ 版本相比，分别求导的操作完全相同，变化的是应用前的极限条件。这里的绝对值条件意味着分子分母可以分别趋于正无穷或负无穷。例如 $(-\infty)/(+\infty)$ 也属于这一类型。

求导之后必须重新判断极限形式。如果新表达式已经可以直接取极限，就应停止；如果仍然是 $0/0$ 或 $\infty/\infty$，才考虑再次使用对应版本。

## Why an Initial Offset Eventually Stops Mattering

在 $0/0$ 型中，我们可以从两个函数共同的零点出发，用 Cauchy's Mean Value Theorem 比较变化量。但在 $\infty/\infty$ 型中，函数没有一个可以共同取值为无穷的起点。

一个自然的办法，是暂时固定某个足够靠近极限方向的有限位置 $A$，研究从 $A$ 到 $x$ 的增量。

以 $x\to+\infty$、导数比值趋于有限实数 $L$ 为例。给定任意 $\varepsilon>0$，取充分大的 $A$，使得当 $t>A$ 时

$$\left|\frac{f'(t)}{g'(t)}-L\right|<\varepsilon.$$

对于任意 $x>A$，由 Cauchy's Mean Value Theorem，存在 $c\in(A,x)$ 使得

$$\frac{f(x)-f(A)}{g(x)-g(A)}=\frac{f'(c)}{g'(c)}.$$

这里 $g(x)-g(A)\ne0$，因为普通 MVT 与 $g'$ 非零的条件排除了相等的端点值。

虽然我们不知道 $c$ 在哪里，但它一定大于 $A$。因此增量之比与 $L$ 的差距小于 $\varepsilon$。

接着将原商重新写成

$$\frac{f(x)}{g(x)}
=\underbrace{\frac{f(x)-f(A)}{g(x)-g(A)}}_{\text{ratio of changes}}
\underbrace{\left(1-\frac{g(A)}{g(x)}\right)}_{\to 1}
+\underbrace{\frac{f(A)}{g(x)}}_{\to 0}.$$

由于 $|g(x)|\to\infty$，固定起点的函数值所占比例最终会消失。对固定的 $A$，记增量之比为 $R(x)$，有 $|R(x)-L|<\varepsilon$，所以 $|R(x)|\le |L|+\varepsilon$。于是

$$\left|\frac{f(x)}{g(x)}-L\right|
\le\varepsilon+(|L|+\varepsilon)\left|\frac{g(A)}{g(x)}\right|+\left|\frac{f(A)}{g(x)}\right|.$$

最后两项都趋于零。因为 $\varepsilon$ 可以任意小，原商趋于 $L$。

若 $L=+\infty$，可以改为任意给定 $M>0$，取 $A$ 使得所有 $t>A$ 都满足 $f'(t)/g'(t)>2(M+1)$。于是增量之比也大于 $2(M+1)$。充分大的 $x$ 使得第二个因子大于 $1/2$，最后一项绝对值小于 $1$，从而 $f(x)/g(x)>M$。负无穷情形对 $-f$ 应用相同论证即可。

其他单侧极限也采用相同思想，只需把 $A$ 与 $x$ 放在足够靠近目标的同一侧，使中间点也在该区域。双侧情形分别讨论两侧。

这个推导揭示了无穷型法则的核心机制：**当分母的绝对值无限增长时，任何固定的初始偏移在比例上都变得可以忽略。** 我们便能够通过后续变化的比例来控制原函数的比例。

## Changing the Representation Can Change the Difficulty

上一节留下了一个问题：

$$\lim_{x\to\infty}\frac{e^{-x}}{x^{-1}}.$$

虽然原式是 $0/0$，但直接分别求导会不断增加负幂的次数。

如果将它改写为

$$\frac{e^{-x}}{x^{-1}}=\frac{x}{e^x},$$

便得到 $\infty/\infty$ 型。分子和分母在正半轴可导，且 $e^x\ne0$。

应用一次法则：

$$\boxed{\lim_{x\to\infty}\frac{x}{e^x}
\overset{\mathrm{L'H}}{=}\lim_{x\to\infty}\frac{1}{e^x}=0.}$$

原本不断变复杂的问题立即结束。

两个表达式对所有 $x>0$ 都表示同一个函数，当然有相同的极限。但是它们的求导结构完全不同。选择一个合适的表示方式，往往比增加求导次数更有价值。

## Why Exponential Growth Eventually Wins

现在回到开头的问题。我们希望证明的并不是 $2^n$ 最终超过某个具体的十次幂，而是对任意固定正实数 $a$，指数函数增长都比 $x^a$ 快。

**Theorem — Exponential Dominates Powers**

For every fixed real number $a>0$,

$$\boxed{\lim_{x\to+\infty}\frac{x^a}{e^x}=0.}$$

先从一个整数次幂开始，例如 $a=3$。

$$\begin{aligned}
\lim_{x\to\infty}\frac{x^3}{e^x}
&\overset{\mathrm{L'H}}{=}\lim_{x\to\infty}\frac{3x^2}{e^x}\\
&\overset{\mathrm{L'H}}{=}\lim_{x\to\infty}\frac{6x}{e^x}\\
&\overset{\mathrm{L'H}}{=}\lim_{x\to\infty}\frac{6}{e^x}=0.
\end{aligned}$$

每求导一次，分子就降低一次幂，而分母保持原来的形式。这并不是某个巧合：指数函数具有 $(e^x)'=e^x$ 的特殊性质，幂函数的导数却会降低幂指数。

但是如果 $a=3.7$ 呢？虽然分子不会变成常数，我们只需继续有限次，直到它的幂指数变为非正数即可。

### Proof for arbitrary positive powers

Let $n=\lceil a\rceil$, the smallest integer greater than or equal to $a$. Then

$$n-1<a\le n.$$

After $k$ differentiations, where $0\le k\le n$, the numerator has the form

$$C_k x^{a-k},\qquad C_0=1,\quad C_k=a(a-1)\cdots(a-k+1)\quad(k\ge1).$$

For every $k<n$, we have $a-k>0$ and $C_k>0$. Consequently, $C_k x^{a-k}/e^x$ is still of type $\infty/\infty$, and the denominator derivative never vanishes.

At step $n$, we have $a-n\le0$. Hence for $x\ge1$,

$$0<\frac{C_n x^{a-n}}{e^x}\le\frac{C_n}{e^x}\to0.$$

Applying L'Hôpital's Rule successively backwards from this known limit yields

$$\lim_{x\to\infty}\frac{x^a}{e^x}=0.\qquad\blacksquare$$

注意 $n$ 必须根据 $a$ 选择。这也解释了“任意固定幂次”中的 fixed：我们证明了每个固定的指数 $a$ 都成立，而不是说幂指数可以随着 $x$ 任意增长。

例如 $x^x/e^x=(x/e)^x\to+\infty$，它就不属于刚才的结论。

对于任意固定底数 $b>1$，令 $c=\ln b>0$ 与 $t=cx$，便有

$$\frac{x^a}{b^x}=\frac{1}{c^a}\frac{t^a}{e^t}\to0.$$

因此开头的 $n^{10}/2^n$ 也确实趋于零。

## Why Logarithmic Growth Is Slower Than Every Positive Power

还有一种更慢的无穷增长：$\ln x$。

**Theorem — Powers Dominate Logarithms**

For every fixed real number $a>0$,

$$\boxed{\lim_{x\to+\infty}\frac{\ln x}{x^a}=0.}$$

Proof. Both the numerator and the denominator tend to $+\infty$. Since $a x^{a-1}\ne0$ for $x>0$,

$$\begin{aligned}
\lim_{x\to\infty}\frac{\ln x}{x^a}
&\overset{\mathrm{L'H}}{=}\lim_{x\to\infty}\frac{1/x}{ax^{a-1}}\\
&=\lim_{x\to\infty}\frac{1}{ax^a}=0.
\end{aligned}$$

$\blacksquare$

这里的结论甚至适用于 $a=0.0001$ 这样非常小的正数。虽然 $x^{0.0001}$ 在我们能观察到的范围内增长可能极其缓慢，但是在极限意义下，任何固定正幂最终都比对数增长得更快。

于是我们得到一个非常有用的 Growth Hierarchy（增长层级）：

$$\boxed{\ln x\ll x^a\ll e^x\qquad(x\to+\infty,\ a>0\text{ fixed}).}$$

这里 $f\ll g$ 指的是 $f/g\to0$，而不是在每一个 $x$ 上都有 $f(x)<g(x)$。

| Function | $x=2$ | $x=10$ | $x=100$ |
|---|---:|---:|---:|
| $\ln x$ | $0.693$ | $2.303$ | $4.605$ |
| $x^{1/2}$ | $1.414$ | $3.162$ | $10$ |
| $x^2$ | $4$ | $100$ | $10,000$ |
| $e^x$ | $7.389$ | $22,026$ | $\approx2.69\times10^{43}$ |

表中只是一些有限位置的数值；真正保证长期相对增长关系的是上面的极限证明。增长层级也不意味着所有幂函数彼此一样快，例如 $x^{1/2}/x^2=x^{-3/2}\to0$。

## Infinite Limits Can Occur at a Finite Point

讲义还讨论了

$$\lim_{x\to0^+}\frac{\ln x}{\cot x}.$$

当 $x\to0^+$ 时，$\ln x\to-\infty$ 而 $\cot x\to+\infty$，所以原式是 $\infty/\infty$ 型。

分别求导后得到

$$\frac{1/x}{-\csc^2x}=-\frac{\sin^2x}{x}.$$

如果不简化，直接继续处理 $1/x$ 与 $-\csc^2x$ 的商，求导结构会变得复杂。改写为右侧之后，新式清楚地呈现 $0/0$ 型。

再次应用对应的法则：

$$\begin{aligned}
\lim_{x\to0^+}\left(-\frac{\sin^2x}{x}\right)
&\overset{\mathrm{L'H}}{=}\lim_{x\to0^+}(-2\sin x\cos x)\\
&=0.
\end{aligned}$$

因此

$$\boxed{\lim_{x\to0^+}\frac{\ln x}{\cot x}=0.}$$

也可以借助此前已经建立的基本极限，将新式写成 $-\sin x(\sin x/x)$，直接得到零。

这个例子还说明，$\infty/\infty$ 描述的是函数值的行为，并不意味着自变量必须趋向无穷。

## Reading a Limit as a Comparison

如果只知道 $f(x)\to\infty$，我们只能确定它自身的长期趋势。如果进一步知道

$$\frac{f(x)}{g(x)}\to0,$$

便可以说 $f$ 的规模相对于 $g$ 最终可以忽略；如果两者的比趋于一个非零有限常数，它们则在比例意义上处于同一数量级。

L'Hôpital's Rule 让这些比较可以通过变化率来完成。它的意义并不止于将一个无穷比无穷的算式变成数字，而是能够从函数的求导结构中发现长期增长规律。

<!-- 课程依据：Lecture 9，PDF pp.24–33；Cauchy MVT 机制说明、任意指数底数推广、计算规模示意与固定幂次边界为教学拓展。 -->
