# L'Hôpital's Rule: $0/0$

*洛必达法则：零比零 · MTH026 / §4.7*

`mth026-lhopital-zero-zero`

在屏幕上画出一个很小的角度 $x$，以弧度为单位。随着角度不断减小，$x$、$\sin x$ 和 $1-\cos x$ 都趋于零。

但当 $x=0.01$ 时，它们的大小却很不一样：

| Quantity | Approximate value |
|---|---:|
| $x$ | $0.01$ |
| $\sin x$ | $0.00999983$ |
| $1-\cos x$ | $0.0000499996$ |

虽然三个量最终都消失了，$\sin x$ 与 $x$ 几乎一样大，$1-\cos x$ 却小得多。

如果想判断两个逐渐消失的量之间的比例，只知道它们最终都趋于零，显然不够。真正需要研究的是：**它们以怎样的速度趋于零？**

L'Hôpital's Rule 提供了一种方法，让我们利用函数的导数来判断这种相对变化。

## What Is Indeterminate About $0/0$?

**Definition — Indeterminate Form of Type $0/0$**

A quotient limit $\displaystyle\lim_{x\to u}f(x)/g(x)$ is of the indeterminate form $0/0$ if

$$\lim_{x\to u}f(x)=0,\qquad \lim_{x\to u}g(x)=0,$$

where the quotient is defined sufficiently close to $u$ in the relevant punctured neighborhood.

这里的 $0/0$ 不是一个可以进行运算的数值。它只记录分子和分母各自的极限，无法告诉我们商的极限。

以 $x\to0^+$ 为例：

| Quotient | Behavior of each part | Limit |
|---|---|---:|
| $x^2/x$ | Both approach $0$ | $0$ |
| $3x/x$ | Both approach $0$ | $3$ |
| $x/x^2$ | Both approach $0$ | $+\infty$ |
| $x\sin(1/x)/x$ | Both approach $0$ | Does not exist |

最后一行中，分子趋于零是因为 $|x\sin(1/x)|\le x$，但商化简为 $\sin(1/x)$ 后不断振荡，没有极限。

可见，即使分子与分母的极限完全一样，商仍可能趋于零、趋于任意有限值、趋于无穷，或者根本没有极限。

Main Limit Theorem 中的 Quotient Law 要求分母的极限非零，正是因为它无法通过两个零推断以上哪种情况会发生。

## Discovering the Role of Derivatives

先考察一个比较容易理解的情形。假设 $f(a)=g(a)=0$，两个函数在 $a$ 处都可导，而且 $g'(a)\ne0$。

既然两个函数都从零出发，可以把它们的比值写成两个 Difference Quotients（差商）的比值：

$$\frac{f(x)}{g(x)}
=\frac{\dfrac{f(x)-f(a)}{x-a}}{\dfrac{g(x)-g(a)}{x-a}}.$$

由导数的定义，当 $x\to a$ 时，分子差商趋于 $f'(a)$，分母差商趋于 $g'(a)$。因为后者不为零，我们可以合法使用 Quotient Law：

$$\lim_{x\to a}\frac{f(x)}{g(x)}=\frac{f'(a)}{g'(a)}.$$

这一步解释了为什么导数会自然出现在一个商的极限中：原本的两个量都从零开始，除以相同的自变量增量后，它们的局部变化便可以直接比较。

例如 $f(x)=\tan(2x)$，$g(x)=\ln(1+x)$。两者在 $0$ 处均为零，且

$$f'(0)=2,\qquad g'(0)=1.$$

所以当 $x$ 足够接近零时，$\tan(2x)$ 大约是 $2x$，而 $\ln(1+x)$ 大约是 $x$，它们的比值趋于 $2$。

但是上述论证还不够一般。例如 $f(x)=1-\cos x$ 与 $g(x)=x^2$ 在零点的导数也都是零。若只依靠 $f'(a)/g'(a)$，我们又会遇到一次 $0/0$。

真正的 L'Hôpital's Rule 不要求我们在极限点处计算导数，而是研究极限点**附近**的导数之比。

## Theorem — L'Hôpital's Rule for Forms of Type $0/0$

Let $u$ be a finite limit point, a one-sided limit point, or $\pm\infty$. Suppose that $f$ and $g$ are differentiable on the relevant punctured interval, with $g'(x)\ne0$ there, and that

$$\lim_{x\to u}f(x)=\lim_{x\to u}g(x)=0.$$

If the limit

$$\lim_{x\to u}\frac{f'(x)}{g'(x)}=L$$

exists as a finite real number or as $+\infty$ or $-\infty$, then

$$\boxed{\lim_{x\to u}\frac{f(x)}{g(x)}=L.}$$

For a two-sided finite limit, the hypotheses are required on both sides sufficiently close to $u$.

这里将讲义中的简写条件完整展开：分子、分母需要在相关区间内部可导，分母导数需要在该处非零。对于 $0/0$，在这些条件下，原分母也在充分靠近极限点的相应穿孔区间内非零。

特别要注意，定理表达的是两个 **limits** 相等，而不是两个函数相等。一般情况下

$$\frac{f(x)}{g(x)}\ne\frac{f'(x)}{g'(x)}.$$

我们也不是对整个商应用 Quotient Rule；而是分别对原分子和原分母求导，再研究新的商的极限。

## Why the Rule Works — Cauchy's Mean Value Theorem

*以下推导解释有限极限点处的机制，是在课程计算法则基础上的理论延伸。*

此前的 Mean Value Theorem 将两个函数值的差写成某个内部点的导数乘以区间长度。如果希望比较两个函数的变化，就可以把这一思想推广到两个函数。

**Theorem — Cauchy's Mean Value Theorem**

If $f$ and $g$ are continuous on $[a,b]$ and differentiable on $(a,b)$, then there exists $c\in(a,b)$ such that

$$(f(b)-f(a))g'(c)=(g(b)-g(a))f'(c).$$

To prove this, construct

$$H(t)=(g(b)-g(a))(f(t)-f(a))-(f(b)-f(a))(g(t)-g(a)).$$

The two endpoint values of $H$ are both zero. By Rolle's Theorem, $H'(c)=0$ at some interior point $c$. Differentiating gives the stated identity. $\blacksquare$

现在考虑 $x\to a^+$ 的 $0/0$ 情形。即使 $f$ 和 $g$ 在 $a$ 原本没有定义，也可以令 $f(a)=g(a)=0$ 进行连续延拓，因为两个函数的右极限都是零。

对 $[a,x]$ 应用刚才的定理，有某个 $c_x\in(a,x)$ 满足

$$f(x)g'(c_x)=g(x)f'(c_x).$$

由于 $g'$ 在内部非零，由普通 MVT 可知 $g(x)-g(a)\ne0$，于是

$$\frac{f(x)}{g(x)}=\frac{f'(c_x)}{g'(c_x)}.$$

关键就在这里：虽然不知道 $c_x$ 是哪个点，但它始终被夹在 $a$ 与 $x$ 之间。

```text
limit point        unknown interior point     moving endpoint
     a ---------------- c_x ----------------------- x
     |<---------------- x − a -------------------->|
```

当 $x\to a^+$ 时，必然有 $c_x\to a^+$。如果 $f'(t)/g'(t)$ 在 $t\to a^+$ 时趋于 $L$，那么 $f'(c_x)/g'(c_x)$ 也必然趋于同一个 $L$。

$$\lim_{x\to a^+}\frac{f(x)}{g(x)}=L.$$

左极限完全类似，两侧结论一致时便得到双侧极限。这个论证也适用于导数之比趋于正负无穷的情况。对于无穷远处的 $0/0$，还可以用 $t=1/x$ 将问题转为 $t\to0^+$ 或 $0^-$；Chain Rule 中共同的因子 $-1/t^2$ 在导数比值中抵消。

所以，L'Hôpital's Rule 并不是一种神秘的符号消除操作。它建立在这样一个联系上：两个函数的有限变化之比，可以由某个内部点的导数之比精确表达。

## One Differentiation May Be Enough

考察讲义中的例子：

$$\lim_{x\to0}\frac{\tan(2x)}{\ln(1+x)}.$$

分子分母均趋于零，且在零点附近满足法则的可导条件。分母导数 $1/(1+x)$ 非零。

分别求导：

$$\begin{aligned}
\lim_{x\to0}\frac{\tan(2x)}{\ln(1+x)}
&\overset{\mathrm{L'H}}{=}\lim_{x\to0}\frac{2\sec^2(2x)}{1/(1+x)}\\
&=\lim_{x\to0}2(1+x)\sec^2(2x)\\
&=2.
\end{aligned}$$

新表达式已经能够直接取极限，不需要继续求导。上面的计算与我们之前通过差商得到的结果一致。

类似地，在已经建立三角函数导数公式之后，可以验证

$$\lim_{x\to0}\frac{\sin x}{x}=\lim_{x\to0}\cos x=1.$$

这里有一个逻辑顺序问题：如果我们正在首次证明 $\sin x/x\to1$，并且还没有独立证明 $(\sin x)'=\cos x$，就不能使用上述求导结果来证明这个极限。否则可能出现 Circular Reasoning（循环论证）。在本章，三角函数导数公式已经学过，因此可以将它作为计算与验证的方法。

## When Zero Appears Again

考察

$$\lim_{x\to0}\frac{\sin x-x}{x^3}.$$

第一次分别求导后，得到

$$\lim_{x\to0}\frac{\cos x-1}{3x^2}.$$

它仍然是 $0/0$。第二次分别求导后，得到

$$\lim_{x\to0}\frac{-\sin x}{6x},$$

仍为 $0/0$。第三次之后，分母变成非零常数 $6$，新的极限为

$$\lim_{x\to0}\frac{-\cos x}{6}=-\frac16.$$

每一步的分母导数在穿孔邻域内均非零，而最后一个极限存在，因此可以从最后一步向前逐次应用法则，得到

$$\boxed{\lim_{x\to0}\frac{\sin x-x}{x^3}=-\frac16.}$$

这比单纯知道 $\sin x\approx x$ 更精确：它告诉我们两者的差在接近零时，与 $x^3$ 具有怎样的比例。

同样，

$$\lim_{x\to0}\frac{1-\cos x}{x^2}
\overset{\mathrm{L'H}}{=}\lim_{x\to0}\frac{\sin x}{2x}
\overset{\mathrm{L'H}}{=}\frac12.$$

现在可以解释开头的小角度数值：$\sin x$ 与 $x$ 的比趋于 $1$，而 $1-\cos x$ 与 $x^2$ 的比趋于 $1/2$。后者相对 $x$ 更快地趋于零。

## The Moment to Stop

考虑一个与刚才非常相似的极限：

$$\lim_{x\to0}\frac{1-\cos x}{x^2+3x}.$$

原式是 $0/0$，第一次应用法则合法：

$$\lim_{x\to0}\frac{1-\cos x}{x^2+3x}
\overset{\mathrm{L'H}}{=}\lim_{x\to0}\frac{\sin x}{2x+3}.$$

新分母的极限是 $3$，不是零。因此这个极限已经能够直接得到：

$$\boxed{\lim_{x\to0}\frac{\sin x}{2x+3}=0.}$$

如果没有重新检查极限形式，而是机械地再分别求导，就会错误地得到 $\cos x/2\to1/2$。

正确的停止标准不是“求到分子与分母都不含 $x$”，而是**每一次准备应用法则之前，都重新检查新的商是否仍然满足适用条件**。在本节讨论的 $0/0$ 型中，一旦不再是这种形式，就不能仅凭本节法则继续；若变成 $\infty/\infty$，则需要下一节的对应定理。

## When Differentiation Is Not Helping

考虑 $x\to+\infty$ 时的极限

$$\frac{e^{-x}}{x^{-1}}.$$

它是 $0/0$ 型。分别求导一次，得到 $e^{-x}/x^{-2}$；再求导一次，得到 $e^{-x}/(2x^{-3})$。原本的分母不仅没有变得容易处理，反而出现了更高的负次幂。

如果继续这种尝试，第 $n$ 次得到的比值为

$$\frac{x^{n+1}e^{-x}}{n!}.$$

这些导数比值并没有直接给出更简单的极限。每次变换只有在后续极限确实存在等条件得到确认时，才能成为完整的 L'Hôpital 论证。

不过原来的式子可以先进行代数重写：

$$\frac{e^{-x}}{x^{-1}}=\frac{x}{e^x}.$$

这样问题就从 $0/0$ 变成 $\infty/\infty$，而分子 $x$ 只需求导一次就成为常数，分母 $e^x$ 则保持不变。

下一篇将说明为什么这种变换能够立即得到极限 $0$。

## What If the Derivative Ratio Has No Limit?

L'Hôpital's Rule 给出的是充分条件，而不是必要条件。考虑

$$f(x)=x+x^2\sin(1/x),\qquad g(x)=x\quad(x\ne0).$$

二者趋于零，但原商满足

$$\frac{f(x)}{g(x)}=1+x\sin(1/x)\to1.$$

然而

$$\frac{f'(x)}{g'(x)}=1+2x\sin(1/x)-\cos(1/x),$$

其中 $\cos(1/x)$ 持续振荡，因此导数之比没有极限。

这不与定理矛盾：定理只说当导数之比的极限存在时，原商具有相同的极限。它没有说导数之比不收敛时，原商也一定不收敛。

L'Hôpital's Rule 的价值在于转换问题，而不是替代极限分析本身。好的计算策略首先识别极限形式，然后选择能够揭示相对变化的表达方式；有时是因式分解，有时是基本极限，有时才是分别求导。

<!-- 课程依据：Lecture 9，PDF pp.12–23；完整定理技术条件、Cauchy MVT 推导、循环论证提醒及非逆命题反例为教学拓展。 -->
