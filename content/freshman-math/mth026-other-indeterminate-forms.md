# Other Indeterminate Forms

*其他未定式 · MTH026 / §4.8*

`mth026-other-indeterminate-forms`

假设一家虚构的银行提供年利率为 $10\%$ 的存款产品，不考虑手续费，并允许在一年内等间隔地复利结算。

如果本金为 $100$ 元，每年结算一次，年末余额为 $110$ 元。如果改为一年结算 $n$ 次，每次使用利率 $0.1/n$，余额就变为

$$A_n=100\left(1+\frac{0.1}{n}\right)^n.$$

| Compounding frequency $n$ | Balance (yuan, approximately) |
|---:|---:|
| $1$ | $110.0000$ |
| $12$ | $110.4713$ |
| $365$ | $110.5156$ |
| $3650$ | $110.5169$ |

随着结算次数增加，每次的增长倍数越来越接近 $1$，但增长的次数也越来越多。两种趋势同时发生：每次增长趋于消失，累计次数却趋于无穷。

为什么最终余额既没有回到 $100$，也没有无限增长？我们将看到，它趋于一个精确的数值 $100e^{0.1}$。

这是幂型未定式 $1^\infty$ 的一个自然来源。与 $0/0$ 和 $\infty/\infty$ 不同，原式并不是一个商，因而不能直接使用 L'Hôpital's Rule。真正的挑战是如何将看似不同的运算结构转化成我们已经能够处理的问题。

## One Principle Behind Seven Forms

**Definition — Indeterminate Form**

An indeterminate form is a limit configuration in which the individual limits of the component functions do not determine the limit of their combination.

常见的七种未定式如下：

| Form | Type | Typical transformation |
|---|---|---|
| $0/0$ | Quotient | L'Hôpital's Rule |
| $\infty/\infty$ | Quotient | L'Hôpital's Rule |
| $0\cdot\infty$ | Product | Rewrite as a quotient |
| $\infty-\infty$ | Difference | Common denominator or rationalization |
| $0^0$ | Power | Take logarithms |
| $1^\infty$ | Power | Take logarithms |
| $\infty^0$ | Power | Take logarithms |

这里的符号描述的是极限形式，而不是对零或无穷进行普通算术运算。对于幂型未定式，我们在本篇中研究底数最终为正的实函数；$1^\infty$ 也包含指数趋于负无穷的情形。

一个未定式并不意味着答案不存在。它意味着目前知道的信息还不够。

## Product — When a Vanishing Factor Meets a Growing Factor

考虑 $x\to0^+$ 时的三个乘积：

$$x\cdot\frac1{\sqrt{x}},\qquad x\cdot\frac1x,\qquad x\cdot\frac1{x^2}.$$

每一项都具有相同的形式 $0\cdot\infty$，但化简后分别为

$$\sqrt{x},\qquad1,\qquad\frac1x,$$

它们的极限依次是 $0$、$1$、$+\infty$。

因此，面对一个趋于零的因子和一个趋于无穷的因子，我们需要知道哪一种变化在相对意义上占据主导。

设 $f(x)\to0$，$|g(x)|\to\infty$，可以尝试两种等价的表示方式：

$$f(x)g(x)=\frac{f(x)}{1/g(x)}\quad\text{(type }0/0\text{)},$$

或者

$$f(x)g(x)=\frac{g(x)}{1/f(x)}\quad\text{(type }\infty/\infty\text{)}.$$

第二种表示要求 $f$ 在相关穿孔邻域内非零；第一种表示要求 $g$ 非零，而 $|g|\to\infty$ 已保证这一点最终成立。

我们可以根据哪一个商更容易求导来选择表示方式。

### Example — $x\ln x$

$$\lim_{x\to0^+}x\ln x.$$

此时 $x\to0^+$，$\ln x\to-\infty$，原式属于 $0\cdot\infty$。

将乘积改写为

$$\frac{\ln x}{1/x}.$$

现在分子趋于负无穷，分母趋于正无穷，且分母导数 $-1/x^2$ 非零。于是

$$\begin{aligned}
\lim_{x\to0^+}x\ln x
&=\lim_{x\to0^+}\frac{\ln x}{1/x}\\
&\overset{\mathrm{L'H}}{=}\lim_{x\to0^+}\frac{1/x}{-1/x^2}\\
&=\lim_{x\to0^+}(-x)=0.
\end{aligned}$$

这里也可以使用上一节的增长层级。令 $t=1/x$，则 $t\to+\infty$，原式为 $-\ln t/t$，所以趋于零。

实际上，对任何固定 $a>0$，都有

$$\lim_{x\to0^+}x^a\ln x=-\lim_{t\to\infty}\frac{\ln t}{t^a}=0.$$

这一结论稍后还会用来处理 $0^0$。

### Example — A Trigonometric Product

讲义中的另一个例子是

$$\lim_{x\to\pi/2}\tan x\ln(\sin x).$$

在 $\pi/2$ 的充分小穿孔邻域内，$\sin x>0$，原式有定义。$\ln(\sin x)\to0$，而 $|\tan x|\to\infty$。注意 $\tan x$ 的左极限为正无穷、右极限为负无穷，不能将双侧极限直接写成正无穷。

利用 $\tan x=1/\cot x$，将乘积改写为 $0/0$ 型：

$$\begin{aligned}
\lim_{x\to\pi/2}\tan x\ln(\sin x)
&=\lim_{x\to\pi/2}\frac{\ln(\sin x)}{\cot x}\\
&\overset{\mathrm{L'H}}{=}\lim_{x\to\pi/2}\frac{\cos x/\sin x}{-\csc^2x}\\
&=\lim_{x\to\pi/2}(-\sin x\cos x)=0.
\end{aligned}$$

选择 $\cot x$ 作为分母，是因为它直接趋于零，而且求导之后能够与分子的三角函数化简。

## Difference — What Remains After Two Large Quantities Cancel?

考虑 $x\to+\infty$ 时的差：

$$\sqrt{x^2+1}-x.$$

两个量都趋于正无穷。如果只观察它们各自的极限，无法知道差究竟有多大。真正需要观察的是两者共同的增长部分抵消以后，还剩下什么。

当表达式含有根式时，可以通过 Rationalization（有理化）将差变成商：

$$\begin{aligned}
\sqrt{x^2+1}-x
&=\frac{(\sqrt{x^2+1}-x)(\sqrt{x^2+1}+x)}{\sqrt{x^2+1}+x}\\
&=\frac1{\sqrt{x^2+1}+x}.
\end{aligned}$$

现在分子是常数，分母趋于正无穷，极限直接等于零。

更有意思的是，如果将根式中的常数 $1$ 换成与 $x$ 有关的量，抵消后的结果可能完全不同：

| Difference as $x\to+\infty$ | After rationalization | Limit |
|---|---|---:|
| $\sqrt{x^2+1}-x$ | $1/(\sqrt{x^2+1}+x)$ | $0$ |
| $\sqrt{x^2+2x}-x$ | $2/(\sqrt{1+2/x}+1)$ | $1$ |
| $\sqrt{2x^2}-x$ | $(\sqrt2-1)x$ (simplified directly) | $+\infty$ |

同样是 $\infty-\infty$，真正决定答案的是抵消之后的剩余项，而不是原始两个量有多大。

### Example — Combining Fractions

考察讲义中的例子：

$$\lim_{x\to1^+}\left(\frac{x}{x-1}-\frac1{\ln x}\right).$$

两个分式均趋于正无穷，因此是 $\infty-\infty$ 型。对于有理分式或类似的分式结构，自然的第一步是通分。

$$\frac{x}{x-1}-\frac1{\ln x}=\frac{x\ln x-x+1}{(x-1)\ln x}.$$

现在分子分母都趋于零。分别求导，得到

$$\frac{\ln x}{\ln x+(x-1)/x}.$$

这个表达式仍然是 $0/0$ 型。再次分别求导：

$$\frac{1/x}{1/x+1/x^2}=\frac{x}{x+1}.$$

第一次的分母导数在 $x>1$ 时为正，第二次的分母导数也为正。最后一个表达式可以直接取极限，所以两次使用法则均有依据，得到

$$\boxed{\lim_{x\to1^+}\left(\frac{x}{x-1}-\frac1{\ln x}\right)=\frac12.}$$

虽然原来的两项都可以变得任意大，但它们的差始终可以趋向有限的常数。这就是为什么面对相近的大量，必须先保留它们之间的代数联系，而不能分别取极限后再做减法。

## Power — Why Taking Logarithms Changes Everything

现在研究比乘积与差更复杂的形式：

$$y(x)=f(x)^{g(x)}.$$

在这里，底数与指数可能同时变化。直接求它们的极限，往往不能确定整体结果。

但只要 $f(x)>0$，我们就可以利用恒等式

$$f(x)^{g(x)}=\exp\big(g(x)\ln f(x)\big).$$

取 Natural Logarithm（自然对数），得到

$$\boxed{\ln y(x)=g(x)\ln f(x).}$$

原本的幂型问题变成了乘积型问题。随后可根据需要将乘积转化为 $0/0$ 或 $\infty/\infty$。

```text
 Power f(x)^g(x)  (positive base)
         |
         | natural logarithm
         v
 Product g(x) ln f(x)
         |
         | algebraic rewriting, if needed
         v
 Quotient 0/0 or infinity/infinity
         |
         | evaluate the logarithmic limit L
         v
 Original limit: exp(L)
```

**Theorem — Logarithmic Transformation of Power Limits**

Suppose $f(x)>0$ sufficiently close to the limit point $u$ and

$$\lim_{x\to u}g(x)\ln f(x)=L.$$

Then

$$\lim_{x\to u}f(x)^{g(x)}=
\begin{cases}
e^L,&L\in\mathbb R,\\
0,&L=-\infty,\\
+\infty,&L=+\infty.
\end{cases}$$

This follows from $f(x)^{g(x)}=e^{g(x)\ln f(x)}$, continuity of the exponential function, and its limits at $\pm\infty$.

注意最后一步一定要恢复指数函数。若对数的极限为 $0$，原幂的极限为 $1$，而不是 $0$。

三个常见的幂型未定式在对数变换后呈现同一种结构：

| Original form | Base logarithm | Exponent | Logarithmic form |
|---|---|---|---|
| $0^0$ | $-\infty$ | $0$ | $0\cdot\infty$ |
| $1^\infty$ | $0$ | $\pm\infty$ | $0\cdot\infty$ |
| $\infty^0$ | $+\infty$ | $0$ | $0\cdot\infty$ |

## Form $0^0$ — A Small Base Raised to a Small Power

考虑 $\lim_{x\to0^+}x^x$。

令 $y=x^x$，则

$$\ln y=x\ln x.$$

前面已经证明，当 $x\to0^+$ 时，$x\ln x\to0$。所以

$$\boxed{\lim_{x\to0^+}x^x=e^0=1.}$$

这似乎与“零的正数次幂为零”的直觉不同。关键在于指数也在趋于零，不能把它当成一个固定的正数。

为了更清楚地看到未定性，考虑以下三个函数，当 $x\to0^+$ 时，底数都趋于零，指数也都趋于零：

| Function | Logarithm | Limit |
|---|---|---:|
| $x^x$ | $x\ln x\to0$ | $1$ |
| $x^{1/|\ln x|}$ | $-1$ (for $0<x<1$) | $e^{-1}$ |
| $x^{1/\sqrt{|\ln x|}}$ | $-\sqrt{|\ln x|}\to-\infty$ | $0$ |

于是，$0^0$ 的答案并不是固定的 $1$。究竟发生什么，取决于指数减小的速度与底数对数的变化速度。

## Form $1^\infty$ — The Accumulation of Small Changes

回到开头的复利模型。先将整数 $n$ 扩展为正实变量 $t$，计算

$$\lim_{t\to+\infty}\left(1+\frac{0.1}{t}\right)^t.$$

这样便可以应用连续函数的极限法则，再将结论用于整数序列。

令 $y=(1+0.1/t)^t$，则

$$\ln y=t\ln\left(1+\frac{0.1}{t}\right).$$

引入 $h=0.1/t$。当 $t\to+\infty$ 时，$h\to0^+$，且

$$\ln y=0.1\frac{\ln(1+h)}h.$$

利用 L'Hôpital's Rule，

$$\lim_{h\to0^+}\frac{\ln(1+h)}h=\lim_{h\to0^+}\frac{1}{1+h}=1.$$

所以

$$\lim_{t\to\infty}\ln y=0.1,$$

进而得到

$$\lim_{n\to\infty}A_n=100e^{0.1}\approx110.5171.$$

在这个模型中，结算变得无限频繁，并不意味着每次获得固定比例的收益；相反，每次使用的利率也在相应缩小。

这就是 Continuous Compounding（连续复利）公式 $Pe^{rt}$ 的数学机制：如果本金为 $P$，固定年利率为 $r$，每年复利结算 $n$ 次，那么经过 $t$ 年的理想模型金额为 $P(1+r/n)^{nt}$（取整段结算期，或用公式连续延拓）。当 $n\to\infty$ 时，极限为 $Pe^{rt}$。这只是给定模型的数学结论，并不表示任何实际产品必然采用这种利率规则。

### Discovering a general shortcut

如果 $u(x)\to0$，底数为 $1+u(x)>0$，那么

$$v(x)\ln(1+u(x))=v(x)u(x)\frac{\ln(1+u(x))}{u(x)}.$$

因为 $\ln(1+u)/u\to1$，当 $v(x)u(x)\to L$ 时，原幂的对数也趋于 $L$。这里若 $u=0$，可将因子 $\ln(1+u)/u$ 按连续性补为 $1$，等式仍成立。

因此得到：

$$\boxed{\text{If }u(x)\to0,\quad v(x)u(x)\to L,\quad
(1+u(x))^{v(x)}\to e^L.}$$

对于 $L=\pm\infty$，这里的 $e^L$ 分别理解为 $+\infty$ 或 $0$。

这个结果说明，$1^\infty$ 型中真正重要的量，是底数偏离 $1$ 的程度与指数的乘积。

例如，当 $x\to0^+$ 时：

$$\begin{aligned}
(1+x^2)^{1/x}&\to1 &&(x^2/x\to0),\\
(1+2x)^{1/x}&\to e^2 &&(2x/x=2),\\
(1+x)^{1/x^2}&\to+\infty &&(x/x^2\to+\infty).
\end{aligned}$$

### Example — $(1+x)^{\cot x}$

当 $x\to0^+$ 时，令 $y=(1+x)^{\cot x}$。则

$$\ln y=\cot x\ln(1+x)=\frac{\ln(1+x)}{\tan x}.$$

这是 $0/0$ 型，而且分母导数 $\sec^2x$ 非零。故

$$\lim_{x\to0^+}\ln y
\overset{\mathrm{L'H}}{=}\lim_{x\to0^+}\frac{1/(1+x)}{\sec^2x}=1.$$

所以 $\lim_{x\to0^+}(1+x)^{\cot x}=e$。

### Example — A Less Obvious Base Approaching One

Lecture 4 中还有一个很有启发性的例子：

$$\lim_{x\to0}(x+e^{x/3})^{3/x}.$$

底数趋于 $1$，在零附近为正；指数的右极限为正无穷，左极限为负无穷。令

$$u(x)=x+e^{x/3}-1,\qquad v(x)=\frac3x.$$

则 $u(x)\to0$，并且

$$v(x)u(x)=3+\frac{3(e^{x/3}-1)}{x}\to3+1=4,$$

其中使用了已知基本极限 $(e^z-1)/z\to1$。

因此，由刚才的对数变换结论，

$$\boxed{\lim_{x\to0}(x+e^{x/3})^{3/x}=e^4.}$$

我们不需要展开一个复杂的幂式，只需要研究底数距离 $1$ 有多远，并与指数相乘。

## Form $\infty^0$ — Can an Unbounded Base Still Produce a Finite Answer?

考察讲义中的例子：

$$\lim_{x\to\pi/2^-}(\tan x)^{\cos x}.$$

这里必须使用左极限：在 $\pi/2$ 左侧的充分小邻域内，$\tan x>0$，所以实数幂与自然对数有定义。

令 $y=(\tan x)^{\cos x}$，则

$$\ln y=\cos x\ln(\tan x)=\frac{\ln(\tan x)}{\sec x}.$$

这是 $\infty/\infty$ 型。分别求导：

$$\begin{aligned}
\lim_{x\to\pi/2^-}\ln y
&\overset{\mathrm{L'H}}{=}\lim_{x\to\pi/2^-}\frac{\sec^2x/\tan x}{\sec x\tan x}\\
&=\lim_{x\to\pi/2^-}\frac{\cos x}{\sin^2x}=0.
\end{aligned}$$

在相关邻域内，分母导数 $\sec x\tan x>0$。于是

$$\boxed{\lim_{x\to\pi/2^-}(\tan x)^{\cos x}=1.}$$

与 $0^0$ 型一样，答案也可以不是 $1$。当 $x\to+\infty$ 时，

$$x^{1/x}\to1,\qquad x^{1/\ln x}=e,\qquad x^{1/\sqrt{\ln x}}\to+\infty.$$

三者的底数都趋于正无穷，指数都趋于零，但对数分别趋于 $0$、$1$、$+\infty$。

## Not Every Expression Containing Zero or Infinity Is Indeterminate

一个常见误区，是认为只要出现 $0$ 或 $\infty$，就需要考虑 L'Hôpital's Rule。

实际上，以下极限形式已经能够在适当的符号与定义域条件下确定结果：

| Form | Result | Conditions |
|---|---|---|
| $0/\infty$ | $0$ | Denominator magnitude tends to infinity |
| $+\infty/0^+$ | $+\infty$ | Denominator approaches zero from above |
| $+\infty/0^-$ | $-\infty$ | Denominator approaches zero from below |
| $(+\infty)(+\infty)$ | $+\infty$ | Both factors tend to positive infinity |
| $+\infty+\infty$ | $+\infty$ | Both terms tend to positive infinity |
| $0^{+\infty}$ | $0$ | Positive base tending to zero, exponent tending to positive infinity |
| $(+\infty)^{+\infty}$ | $+\infty$ | Positive base and exponent both tending to positive infinity |

尤其需要留意 $\infty/0$ 的符号：它不属于七种标准未定式，但若分母在零的两侧变号，双侧极限可能不存在。不能不加条件地统一写成正无穷。

### Example — A Power Limit That Is Already Determined

$$\lim_{x\to0^+}(\sin x)^{\cot x}.$$

虽然形式与上一道三角函数幂式很相似，但此时 $\sin x\to0^+$，$\cot x\to+\infty$，属于 $0^{+\infty}$，并非 $0^0$ 或 $1^\infty$。

取对数可以直接看到原因：

$$\cot x\ln(\sin x)\to-\infty,$$

因为一个因子趋于正无穷，另一个因子趋于负无穷，乘积必然趋于负无穷。因此

$$\lim_{x\to0^+}(\sin x)^{\cot x}=0.$$

甚至不必取对数：充分靠近 $0$ 时，$0<\sin x<1$，且 $\cot x\ge1$，所以

$$0<(\sin x)^{\cot x}\le\sin x\to0.$$

由 Squeeze Theorem 同样得到零。

## The Structure Determines the Method

本章的各种极限看似分别涉及分式、根式、三角函数、对数和指数，但它们的计算策略可以归结为一个问题：**如何让竞争中的两种变化出现在一个可以比较的表达式中？**

如果已经是商，先识别是否满足 $0/0$ 或 $\infty/\infty$ 的条件；如果是乘积或差，可以尝试倒数、通分或有理化；如果底数与指数同时变化，则通过对数把幂的变化转化为乘积。

最终，是否需要 L'Hôpital's Rule 取决于改写后的形式，而不是原式看起来有多复杂。每一步应用之前，都要检查可导性、分母导数非零及相应的未定式条件；一旦极限能够直接确定，就应停止求导。

<!-- 课程依据：Lecture 9，PDF pp.34–44；Lecture 4，PDF p.39。复利模型、对照反例、增长层级联系及一般化的幂型极限为教学拓展；补充了双侧符号、正底数与法则适用条件。 -->
