# The Number e and Second Important Limit

*自然常数 e 与第二重要极限 · MTH026 / §2.6*

**Node ID:** `mth026-e-limit`

如果银行每秒都给你的存款结算利息，你的钱会不会无限增长？

假设本金是 100 元，名义年利率为 6%，每次结息都将利息并入本金。一年结息一次，年末得到 106 元；一年结息两次，每次利率为 3%，最后得到 $100(1.03)^2=106.09$ 元。

频率继续增加：

| Compounding frequency | 一年后的金额（元） |
|---|---:|
| Annually ($n=1$) | 106.000000 |
| Semiannually ($n=2$) | 106.090000 |
| Monthly ($n=12$) | 106.167781 |
| Daily ($n=365$) | 106.183131 |
| Continuous (极限) | 106.183655 |

这是一种理想化复利模型：固定名义年利率、没有手续费、没有中途存取款，并且每期按年利率除以期数计算利息。它不是对真实金融产品收益的保证。

有趣的地方在于，结息次数可以无限增加，最后的金额却似乎被限制在一个有限值附近。

**无限次增长，不必产生无限的增长结果——因为每次增长的比例也在同时缩小。**

## How a Number Emerges from Repetition

本金为 $A_0$，名义年利率为 $r$，一年结息 $n$ 次，则每期乘以 $1+r/n$，一年后的金额为

$$A_n(1)=A_0\left(1+\frac rn\right)^n.$$

先研究一个标准化的问题：$A_0=1$、$r=1$。此时我们只剩下一个数列

$$s_n=\left(1+\frac1n\right)^n.$$

| $n$ | $s_n$ |
|---:|---:|
| $1$ | $2$ |
| $2$ | $2.25$ |
| $10$ | $2.59374246$ |
| $100$ | $2.70481383$ |
| $1\,000$ | $2.71692393$ |
| $100\,000$ | $2.71826824$ |

**Definition — The Number e**

The number $e$ is defined by the limit

$$\boxed{e=\lim_{n\to\infty}\left(1+\frac1n\right)^n\approx2.718281828459045.}$$

It is an irrational constant, also known as Euler's number.

这里不是先规定一个神秘常数，再发现复利可以用它表示。相反，这个常数可以从无穷次越来越小的比例增长中自然产生。

不过，数值表只是证据，并不是数列收敛的证明。为什么我们有资格用极限定义一个实数？

## Why the Sequence Converges

下面是一段进阶推导。如果你已经了解 Monotone Convergence Theorem（单调有界数列收敛定理），可以看见 $e$ 的存在为何是确定的，而不是计算器给出的猜测。这里使用的定理是：每个单调递增且有上界的实数数列都收敛。

由 Binomial Theorem（二项式定理），

$$s_n=\sum_{k=0}^n\binom nk\frac1{n^k}.$$

对 $1\le k\le n$，展开组合数：

$$\binom nk\frac1{n^k}=\frac1{k!}\prod_{j=0}^{k-1}\left(1-\frac jn\right).$$

其中 $k!=1\cdot2\cdots k$，约定 $0!=1$，空乘积为 $1$。前几项为

$$s_n=1+1+\frac{1-1/n}{2!}+\frac{(1-1/n)(1-2/n)}{3!}+\cdots.$$

现在观察 $n$ 增加时发生了什么。对于固定的 $k$，每个因子 $1-j/n$ 非负且不减；从 $s_n$ 到 $s_{n+1}$，原有的各项不减，又增加一个正项。因此

$$s_{n+1}>s_n.$$

但所有因子又都不超过 $1$，所以

$$s_n\le\sum_{k=0}^{n}\frac1{k!}.$$

对于 $k\ge1$，$k!\ge2^{k-1}$，从而

$$s_n\le1+\sum_{k=1}^{n}\frac1{2^{k-1}}=1+2(1-2^{-n})<3.$$

我们找到了一个不依赖 $n$ 的上界。虽然增长可以一直继续，却不能突破 $3$。单调有界数列收敛定理保证它趋向某个实数，这个实数就是 $e$。

这段证明只需要有限二项式展开与有限等比数列求和，没有直接假设无穷级数的收敛。

## From Integer Repetition to a Real-Variable Limit

数列只能让正整数 $n$ 越来越大，而极限运算需要允许实数变量连续变化。两个结论是否一致？

**Theorem — Second Important Limit**

$$\boxed{\lim_{n\to\infty}\left(1+\frac1n\right)^n=\lim_{x\to+\infty}\left(1+\frac1x\right)^x=\lim_{h\to0}(1+h)^{1/h}=e.}$$

The last limit is two-sided, with $h\ne0$ and $1+h>0$.

先证明实变量的正无穷极限。设 $x\ge1$，$n=\lfloor x\rfloor$，于是 $n\le x<n+1$，

$$1+\frac1{n+1}\le 1+\frac1x\le1+\frac1n.$$

所有底数都大于 $1$，利用幂函数关于底数与指数的单调性，得到

$$\left(1+\frac1{n+1}\right)^n\le\left(1+\frac1x\right)^x\le\left(1+\frac1n\right)^{n+1}.$$

左右两端分别可以写成

$$\frac{s_{n+1}}{1+1/(n+1)}\quad\text{and}\quad s_n(1+1/n).$$

由于 $x\to+\infty$ 时 $n\to\infty$，两端都趋向 $e$。夹逼定理推出实变量版本。

再令 $h=1/x$，于是 $x\to+\infty$ 等价于 $h\to0^+$，得到右极限为 $e$。

左极限需要单独检查，不能直接把 $h\to0^+$ 改成 $h\to0$。当 $-1<h<0$，令

$$u=-\frac{h}{1+h}>0.$$

则 $u\to0^+$，$1+h=1/(1+u)$，$-1/h=1/u+1$。所以

$$(1+h)^{1/h}=(1+u)^{1/u+1}=(1+u)^{1/u}(1+u)\to e.$$

左右极限一致，第二重要极限成立。

## Why 1 to the Power of Infinity Is Not 1

普通幂运算中，$1^m=1$ 对每个固定的实数 $m$ 都成立。但 $1^\infty$ 是一种极限形式（Indeterminate Form），其中底数只是趋于 $1$，并非始终等于 $1$。

比较下面几种情形：

$$\begin{aligned}
\lim_{x\to+\infty}1^x&=1,\\
\lim_{x\to+\infty}\left(1+\frac1x\right)^x&=e,\\
\lim_{x\to+\infty}\left(1+\frac2x\right)^x&=e^2.
\end{aligned}$$

第三个极限的推导揭示了一般策略：

$$\left(1+\frac2x\right)^x=\left[\left(1+\frac2x\right)^{x/2}\right]^2\to e^2.$$

我们在括号内部人为制造了一对互为倒数的量 $2/x$ 和 $x/2$。

更普遍地，若 $u(x)\to0$ 且 $v(x)u(x)\to L\in\mathbb R$，那么

$$\boxed{(1+u(x))^{v(x)}\to e^L.}$$

这里假设底数最终为正，指数在相关输入上为实数。为了证明这一点，在 $u\ne0$ 时写成

$$(1+u)^v=\left[(1+u)^{1/u}\right]^{uv}.$$

对右侧取自然对数，得到 $uv\ln[(1+u)^{1/u}]\to L\ln e=L$，再使用指数函数的连续性，结论成立。如果 $u=0$ 在附近反复出现，则可先定义 $\phi(0)=1$、$\phi(u)=\ln(1+u)/u$（$u\ne0$），由第二重要极限和对数连续性知 $\phi(u)\to1$，再统一使用 $v\ln(1+u)=vu\phi(u)$。

这说明决定极限的关键并不是单独的底数或指数，而是小变化量与重复次数的乘积。

例如讲义中的数列：

$$\begin{aligned}
\lim_{n\to\infty}\left(\frac{n-2}{n}\right)^{3n}
&=\lim_{n\to\infty}\left(1-\frac2n\right)^{3n}\\
&=e^{-6}.
\end{aligned}$$

当 $n>2$，底数为正；$u=-2/n$、$v=3n$，故 $uv=-6$。即使每次变化是减少，只要变化比例和次数按这种方式相互补偿，极限依然是正的有限数。

而 $\lim_{h\to0}(1+h)^{500}=1$ 只是固定幂的直接代入，不需要第二重要极限。

## Returning to Continuous Compounding

**Definition — Continuous Compounding**

Interest is compounded continuously when the accumulation is defined as the limit of compounding with the interval between compounding periods tending to zero.

一年结息 $n$ 次，固定年利率为 $r$，若 $t$ 年对应整数个结息周期，则

$$A_n(t)=A_0\left(1+\frac rn\right)^{nt}.$$

对于一般实数 $t\ge0$，也可使用已经完成的 $\lfloor nt\rfloor$ 个周期，或者将公式视为实指数模型的延伸；两种方式的连续极限相同，因为 $(r/n)\lfloor nt\rfloor\to rt$。

令 $n\to\infty$，$u=r/n$、$v=nt$，得到

$$\boxed{A(t)=A_0e^{rt}.}$$

$r=0$ 时同样成立，余额恒为 $A_0$。对于负的 $r$，公式可表示理想化的比例衰减，要求离散模型中的底数最终为正。

以开头的 100 元为例：

$$A(1)=100e^{0.06}\approx106.183655\text{ yuan}.$$

这里的实际年增长率是 $e^{0.06}-1\approx6.1837\%$，与名义年利率 6% 不同。增加结息次数有影响，却不会带来无穷收益。

再考虑讲义中的例子：2000 元以 8% 名义年利率连续复利。五年后

$$A(5)=2000e^{0.08\times5}\approx2983.65\text{ yuan}.$$

要使金额翻倍，需要满足

$$2=e^{0.08t}\quad\Longrightarrow\quad t=\frac{\ln2}{0.08}\approx8.66\text{ years}.$$

本金在这个方程中被消去，所以在该理想模型中，翻倍时间只取决于增长率。

## Two Limits That Follow from e

第二重要极限还给出了对数与指数在原点附近的变化尺度：

$$\lim_{h\to0}\frac{\ln(1+h)}h=\lim_{h\to0}\ln\left[(1+h)^{1/h}\right]=1.$$

令 $u=e^x-1$，当 $x\to0$ 时 $u\to0$，且 $x=\ln(1+u)$。于是

$$\lim_{x\to0}\frac{e^x-1}{x}=\lim_{u\to0}\frac{u}{\ln(1+u)}=1.$$

这两个结论也将在初等函数连续性中用到。例如讲义的自学题：

$$\lim_{x\to0}(x+e^{x/3})^{3/x}.$$

令 $u=x+e^{x/3}-1\to0$，$v=3/x$。考察它们的乘积：

$$uv=3+\frac{e^{x/3}-1}{x/3}\to4.$$

因此原极限为 $e^4$。我们不用直接处理一个复杂的变指数，只需确定底数相对 $1$ 的偏差，再与指数结合。

第一重要极限告诉我们 $\sin x$ 在小角度下与 $x$ 的比例关系；第二重要极限告诉我们小比例变化经过无限次累积会发生什么。这些基础极限以后将成为三角函数、指数函数和对数函数求导的起点。

---

*课程依据：MTH026_Public_Slides_2026-4.pdf，PDF pp. 7–14, 38–39。单调有界证明、实变量双侧极限证明及一般变指数条件为教学拓展。*
