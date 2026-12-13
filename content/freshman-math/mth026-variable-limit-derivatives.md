# Differentiation of Variable-Limit Integrals

变限积分求导 · MTH026 / Integration

Node ID: `mth026-variable-limit-derivatives`

假设一台监测仪记录着某地区每个时刻的用电功率 $P(t)$。我们想观察的不是从今天零点开始的总耗电量，而是**过去一小时的耗电量**。

在时刻 $x$，这个量可以写成

$$E(x)=\int_{x-1}^{x}P(t)\,dt.$$

再过一小会儿，统计窗口向右移动：最新的一段用电量被加入，最早的一段被移出。窗口中间的大部分记录其实没有变化。

那么，耗电量统计值此刻的变化率究竟取决于什么？是否需要重新计算整个积分？

答案是

$$E'(x)=P(x)-P(x-1).$$

只需要知道窗口两端的功率。如果此刻的功率是 8 kW，而一小时前是 5 kW，那么过去一小时的耗电量正在以 3 kWh/h 的速率增加。

这个现象比某条计算公式更值得记住：**当积分区域的边界发生移动，累积量的变化来自边界附近被加入或被移除的部分。**

## A Moving Upper Limit

上一节的 First Fundamental Theorem of Calculus 告诉我们，对于连续函数 $f$，

$$F(u)=\int_a^u f(t)\,dt\quad\Longrightarrow\quad F'(u)=f(u).$$

当上限就是自变量 $u$ 时，累积函数的导数恰好等于当前边界处的函数值。

但现在让上限按照另一条规律移动，例如

$$H(x)=\int_1^{x^2}(3t-1)\,dt.$$

这里实际存在两层变化：$x$ 决定积分上限 $u=x^2$，而 $u$ 决定累积量 $F(u)$。于是

$$x\longrightarrow u=g(x)\longrightarrow F(u).$$

若 $x$ 增加一点，积分上限未必只增加同样的长度。例如在 $x=2$ 附近，$x^2$ 的变化率为 4，边界移动速度约为自变量变化速度的四倍。

因此，单纯把 $x^2$ 代入 $f$ 还不够，还需要乘上边界移动的速度。

**Theorem — First Fundamental Theorem of Calculus and the Chain Rule (Upper Limit)**

Let $f$ be continuous on an interval containing the range of a differentiable function $g$ and a fixed point $a$. Then

$$\boxed{\frac{d}{dx}\int_a^{g(x)}f(t)\,dt=f(g(x))g'(x).}$$

The formula holds at interior points where the composition is defined (with one-sided derivatives at endpoints when appropriate).

**Proof.** Construct

$$F(u)=\int_a^u f(t)\,dt.$$

By the First Fundamental Theorem of Calculus, $F'(u)=f(u)$. Since $H(x)=F(g(x))$, the Chain Rule gives

$$H'(x)=F'(g(x))g'(x)=f(g(x))g'(x).\qquad\square$$

对于前面的例子，直接得到

$$\begin{aligned}H'(x)&=(3x^2-1)(2x)\\&=6x^3-2x.\end{aligned}$$

也可以先积分再求导，用 Newton–Leibniz Formula 验证：

$$H(x)=\left[\frac32t^2-t\right]_1^{x^2}=\frac32x^4-x^2-\frac12.$$

两种方法当然一致。但第一种方法根本没有寻找原函数。这个优势将在更加复杂的被积函数中体现出来。

## Why the Lower Limit Has a Minus Sign

设

$$K(x)=\int_{h(x)}^b f(t)\,dt.$$

当 $f$ 为正且下限向右移动时，累积区域变小，而不是变大。这个负号不应依赖记忆，而是来自积分方向：

$$K(x)=-\int_b^{h(x)}f(t)\,dt.$$

应用上限公式便有

$$\boxed{K'(x)=-f(h(x))h'(x).}$$

特别地，$\frac{d}{dx}\int_x^b f(t)\,dt=-f(x)$。

如果下限本身向左移动，即 $h'(x)<0$，对于正的 $f$，两个负号会相乘，累积量反而增加。这是边界运动与积分方向共同作用的结果。

## Two Moving Boundaries

现在让两端同时移动。

**Theorem — Differentiation of Variable-Limit Integrals**

Let $f$ be continuous on an interval containing the ranges of differentiable functions $g$ and $h$. Then

$$\boxed{\frac{d}{dx}\int_{h(x)}^{g(x)}f(t)\,dt=f(g(x))g'(x)-f(h(x))h'(x).}$$

**Proof.** Choose a fixed point $a$ in the interval and define $F(u)=\int_a^u f(t)\,dt$. By the Interval Additive Property,

$$\int_{h(x)}^{g(x)}f(t)\,dt=F(g(x))-F(h(x)).$$

Differentiate both terms using the Chain Rule and FFTC:

$$\begin{aligned}\frac{d}{dx}[F(g(x))-F(h(x))]&=F'(g(x))g'(x)-F'(h(x))h'(x)\\&=f(g(x))g'(x)-f(h(x))h'(x).\end{aligned}$$

这也解释了为什么不需要假设 $g(x)>h(x)$：定积分本来就是有方向的，等式在上下限交换时仍然成立。$\square$

### Seeing the two contributions

以 $f(t)\geq0$、两个边界都向右移动且下限小于上限为例，下图仅画出横轴上的积分区间：

```text
Old:     h(x) |----------------------| g(x)
New:            h(x+Δx) |----------------------| g(x+Δx)
         | lost |       shared       | gained |
```

对于较小的正增量 $\Delta x$，被移除的一段宽度近似为 $h'(x)\Delta x$，被加入的一段宽度近似为 $g'(x)\Delta x$。各段的高度近似等于相应端点的 $f$ 值。因此净变化约为

$$\Delta H\approx[f(g(x))g'(x)-f(h(x))h'(x)]\Delta x.$$

这个近似解释了公式中的每一个因子；上述证明则保证了它在一般有向积分情形下的严格成立。

例如，在 $\tan x$ 有定义的区间内，令

$$Y(x)=\int_{x^2}^{\tan x}(t^2-1)\,dt.$$

上限处的函数值是 $\tan^2x-1$，移动速度是 $\sec^2x$；下限处的函数值是 $x^4-1$，移动速度是 $2x$。所以

$$\boxed{Y'(x)=(\tan^2x-1)\sec^2x-2x(x^4-1).}$$

## Differentiating Without Evaluating

考虑

$$A(x)=\int_0^{x^2}e^{-t^2}\,dt.$$

函数 $e^{-t^2}$ 没有初等原函数。如果把求导建立在“先算出积分”上，就会遇到困难。但 FFTC 不要求初等原函数存在，只要求这里的 integrand 连续：

$$A'(x)=e^{-(x^2)^2}\cdot 2x=2xe^{-x^4}.$$

变限积分本身就能定义一个函数，而我们可以精确研究这个函数的导数，即使无法用熟悉的初等函数写出它。

### An integral inside a limit

求

$$L=\lim_{x\to0}\frac{\int_0^x(e^{2t^2}-1)\,dt}{x^3}.$$

由累积函数的连续性，分子趋于 0，分母也趋于 0。对分子使用 FFTC，对整个商使用 l'Hôpital's Rule：

$$\begin{aligned}L&=\lim_{x\to0}\frac{e^{2x^2}-1}{3x^2}\\&=\frac23\lim_{x\to0}\frac{e^{2x^2}-1}{2x^2}\\&=\frac23.\end{aligned}$$

最后一步来自 $\lim_{z\to0}(e^z-1)/z=1$。不必计算原积分，也不必把分子误认为 $e^{2x^2}-1$ 本身。

若积分下限也随 $x$ 变化，例如

$$\lim_{x\to0}\frac{\int_{\cos x}^{1}\sqrt t\,e^{-t^2}\,dt}{x^2},$$

同样为 $0/0$ 型。由于零点附近 $\cos x>0$，被积函数连续。利用下限公式，

$$\begin{aligned}\lim_{x\to0}\frac{\sqrt{\cos x}\,e^{-\cos^2x}\sin x}{2x}&=\frac1{2e}\lim_{x\to0}\frac{\sin x}{x}\\&=\boxed{\frac1{2e}}.\end{aligned}$$

这里下限公式的负号与 $(\cos x)'=-\sin x$ 的负号恰好抵消。

### An integral inside an implicit relation

若可微函数 $y=y(x)$ 满足

$$\int_0^y e^{t^2}\,dt+\int_0^{x^2}te^t\,dt=0,$$

对两边关于 $x$ 求导：

$$e^{y^2}y'+x^2e^{x^2}\cdot2x=0.$$

由于 $e^{y^2}>0$，

$$\boxed{y'=-2x^3e^{x^2-y^2}.}$$

我们不需要先从原关系解出 $y$。变限积分求导与 Implicit Differentiation 可以直接配合。

## When the Unknown Function Is Inside Its Own Integral

讲义还有一类很值得研究的关系。假设 $f$ 在 $(0,\infty)$ 上可微，并满足

$$f(x)=1+\frac1x\int_1^x f(t)\,dt.$$

如何找到这个函数？

首先代入 $x=1$ 得 $f(1)=1$。再将 $x$ 乘入等式：

$$xf(x)-x=\int_1^x f(t)\,dt.$$

左边包含乘积，右边是累积函数。两边求导：

$$f(x)+xf'(x)-1=f(x).$$

两侧的 $f(x)$ 被抵消，留下

$$xf'(x)=1,\qquad f'(x)=\frac1x.$$

积分并使用 $f(1)=1$，得到 $f(x)=1+\ln x$，且 $f'(1)=1$。

不过，将一个等式求导有时会失去常数信息，所以还要代回原式验证：

$$\int_1^x(1+\ln t)\,dt=[t\ln t]_1^x=x\ln x.$$

右边确实等于 $1+\ln x$。因此它就是所求函数。这里 FFTC 将含有未知函数累积量的关系，转化为更容易处理的局部变化关系。

## What Exactly Is Changing?

请留意 $t$ 和 $x$ 的身份。以上公式只适用于 integrand 本身不显含外部变量 $x$ 的情形。

例如

$$\frac{d}{dx}\int_0^x t^2\,dt=x^2,$$

但

$$\int_0^x xt\,dt=\frac{x^3}{2},\qquad \frac{d}{dx}\int_0^x xt\,dt=\frac32x^2.$$

后者的 $x$ 不仅控制上限，还改变了整个区间中函数的高度。只考虑端点贡献，就会漏掉内部发生的变化。此类问题需要另外处理；一般理论称为 Leibniz Integral Rule，不属于本节公式的直接适用范围。

还有一种容易误判的情形：$H(x)=\int_{x^2}^{x^2}f(t)\,dt$ 恒为零，即使 $f(x^2)$ 不为零。两端贡献完全相消，公式自然给出 $H'(x)=0$。

所以，在写任何导数以前，先识别究竟是哪一部分随自变量改变：是上边界、下边界，还是 integrand 自身？这个判断比背诵四条公式更重要。
