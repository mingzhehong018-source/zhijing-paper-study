# Symmetry in Definite Integrals

定积分对称性 · MTH026 / Integration

Node ID: `mth026-integral-symmetry`

**如果不同位置的局部贡献可以成对抵消，我们就不必分别计算它们，也可能知道整个积分的值。**

试着计算

$$\int_{-5}^{5}x^5e^{-x^2}\,dx.$$

看到 $x^5$ 与 $e^{-x^2}$ 的乘积，很自然地会想到 Substitution，甚至想到更加复杂的积分方法。

但如果在开始计算之前，先观察区间两端和函数的符号，就会发现一个意外的结果：答案是 0。

因为在任意一个正数 $x$ 的位置，函数值为

$$x^5e^{-x^2},$$

而在与它关于原点对称的位置 $-x$，函数值变为

$$(-x)^5e^{-(-x)^2}=-x^5e^{-x^2}.$$

每一个正半轴上的贡献，都有一个大小相同、方向相反的贡献与之配对。我们不需要知道其中任何一小块面积的精确数值，就能知道它们加在一起为零。

**有时，一个积分最容易计算的原因，不是我们知道它的原函数，而是我们知道哪些贡献必然相互抵消。**

## Symmetry of the Function and the Interval

首先回顾 Even Function（偶函数）与 Odd Function（奇函数）的定义。设 $f$ 定义在一个关于原点对称的定义域上。

**Definition — Even and Odd Functions**

A function $f$ is even if

$$f(-x)=f(x)$$

for every $x$ in its domain. A function $f$ is odd if

$$f(-x)=-f(x)$$

for every $x$ in its domain.

偶函数的图像关于 $y$ 轴对称。例如 $x^2$、$\cos x$、$|x|$。

奇函数的图像关于原点中心对称。例如 $x^3$、$\sin x$、$\arctan x$。

下面的示意图分别取 $f(x)=x^2$ 和 $g(x)=x^3$，在对称区间 $[-a,a]$ 内展示函数值的配对关系：

```text
                    Even: y = x²      Odd: y = x³

 At x = -r:              r²                -r³
 At x = +r:              r²                 r³
                         ──                 ──
 Paired heights:        2r²                  0

 Horizontal distances from the origin are equal.
```

更准确地说，对于每一对横坐标 $-x$ 和 $x$，偶函数的两处高度相等，而奇函数的两处高度互为相反数。积分中还需要另一项条件：**积分区间本身也要关于原点对称。**

如果积分从 $-1$ 到 2，虽然函数 $x^3$ 是奇函数，但区间 $[1,2]$ 没有对应的负半轴部分，不能发生完全抵消。

## The Symmetry Theorem

**Theorem — Symmetry in Definite Integrals**

Suppose $f$ is Riemann integrable on $[-a,a]$, where $a>0$.

If $f$ is even, then

$$\boxed{\int_{-a}^a f(x)\,dx=2\int_0^a f(x)\,dx.}$$

If $f$ is odd, then

$$\boxed{\int_{-a}^a f(x)\,dx=0.}$$

这两条公式具有相同的前提，但代表两种不同的配对方式：偶函数的成对贡献相加，奇函数的成对贡献相消。

### Proof — Reflect the Left Half

由 Interval Additive Property，

$$\int_{-a}^a f(x)dx=\int_{-a}^0 f(x)dx+\int_0^a f(x)dx.$$

右侧两个积分位于不同的区间，暂时还不能直接逐点比较。为了把它们放在同一个坐标区间上，观察反射变换 $u=-x$：

$$x=-a\longmapsto u=a,\qquad x=0\longmapsto u=0.$$

并且 $dx=-du$。对左半段使用线性换元：

$$\begin{aligned}\int_{-a}^0 f(x)dx&=\int_a^0 f(-u)(-du)\\&=\int_0^a f(-u)du.\end{aligned}$$

这一反射换元对任意 Riemann integrable 的 $f$ 也成立：把 $[0,a]$ 的分割和取样点映射到 $[-a,0]$，每段长度保持不变，相应的 Riemann Sums 完全一致。两边取极限即可。因此，定理不需要额外假设 $f$ 连续。

将这个等式代回，并将右半段的积分变量也写成 $u$，得到一个更一般的恒等式：

$$\boxed{\int_{-a}^a f(x)dx=\int_0^a[f(-u)+f(u)]du.}$$

现在只需要考察括号中的成对贡献。

如果 $f$ 是偶函数，$f(-u)=f(u)$，所以

$$\int_{-a}^a f(x)dx=\int_0^a2f(u)du=2\int_0^a f(u)du.$$

如果 $f$ 是奇函数，$f(-u)=-f(u)$，所以

$$\int_{-a}^a f(x)dx=\int_0^a0\,du=0.\qquad\square$$

整个证明的关键并不在于记忆结论，而在于让左右两半区间通过反射变换对齐，然后观察它们的贡献如何组合。

## Example — Calculating Without an Antiderivative

回到开头的积分

$$I=\int_{-5}^5 x^5e^{-x^2}dx.$$

其中 $x^5$ 为奇函数，$e^{-x^2}$ 为偶函数。由

$$f(-x)=(-x)^5e^{-(-x)^2}=-f(x),$$

得 $f$ 为奇函数。又因为被积函数连续，且区间 $[-5,5]$ 关于原点对称，直接应用定理：

$$\boxed{I=0.}$$

完全不用寻找原函数。

这在处理三角函数的乘积时也十分有效。例如

$$\int_{-\pi}^{\pi}\sin^3x\cos^5x\,dx=0,$$

因为 $\sin^3x$ 是奇函数，$\cos^5x$ 是偶函数，二者乘积是奇函数。

还有一个常见的例子：

$$\int_{-100}^{100}\arctan x\,dx=0.$$

$\arctan x$ 是奇函数。即使区间从 $[-100,100]$ 扩大到 $[-10^6,10^6]$，同一个理由依然成立。

### Even functions still require half the integral

考虑

$$\int_{-\pi}^{\pi}\cos\left(\frac{x}{4}\right)dx.$$

由于

$$\cos\left(-\frac{x}{4}\right)=\cos\left(\frac{x}{4}\right),$$

被积函数为偶函数，因此

$$\begin{aligned}I&=2\int_0^\pi\cos(x/4)dx\\&=8\int_0^{\pi/4}\cos u\,du\qquad(u=x/4)\\&=8[\sin u]_0^{\pi/4}\\&=\boxed{4\sqrt2}.\end{aligned}$$

偶对称没有直接给出积分数值，而是将两半相同的计算合并为一半。

在面对乘积时，可先用以下规则判断奇偶性（均假设定义域关于原点对称）：

| Product | Parity |
| --- | --- |
| Even × Even | Even |
| Odd × Odd | Even |
| Even × Odd | Odd |

例如两个奇函数的乘积为偶函数，因为

$$f(-x)g(-x)=(-f(x))(-g(x))=f(x)g(x).$$

这些规则不是独立的记忆项目，而是从定义中直接得到的代数结果。

## What If a Function Is Neither Even nor Odd?

更有意思的情况是，一个 integrand 整体可能既非奇函数，也非偶函数。但这并不意味着对称性毫无用处。

例如

$$I=\int_{-2}^{2}(x\sin^4x+x^3-x^4)dx.$$

逐项观察：$x\sin^4x$ 是奇函数，$x^3$ 是奇函数，$-x^4$ 是偶函数。

利用积分的线性性，

$$\begin{aligned}I&=\underbrace{\int_{-2}^{2}x\sin^4x\,dx}_{0}+\underbrace{\int_{-2}^{2}x^3dx}_{0}-\int_{-2}^{2}x^4dx\\&=-2\int_0^2x^4dx\\&=-2\left[\frac{x^5}{5}\right]_0^2\\&=\boxed{-\frac{64}{5}}.\end{aligned}$$

前两项的原函数完全没有必要计算。

对于带有括号的表达式，可以先展开再识别奇偶性。例如

$$x(x+1)^3=x^4+3x^3+3x^2+x.$$

在 $[-1,1]$ 上积分时，两个奇次幂项相消：

$$\begin{aligned}\int_{-1}^1x(x+1)^3dx&=2\int_0^1(x^4+3x^2)dx\\&=2\left[\frac{x^5}5+x^3\right]_0^1\\&=\boxed{\frac{12}{5}}.\end{aligned}$$

这些例子提示我们：对称性不一定直接出现在整个函数上，也可能隐藏在函数的各个组成部分中。

### Every function has an even part and an odd part

这一思想其实可以推广到任意定义在对称区间上的函数。

我们希望将 $f$ 写成

$$f(x)=E(x)+O(x),$$

其中 $E$ 为偶函数，$O$ 为奇函数。

根据它们的奇偶性，在 $-x$ 处应有

$$f(-x)=E(x)-O(x).$$

现在将两个等式相加、相减，便可解出

$$\boxed{E(x)=\frac{f(x)+f(-x)}2,\qquad O(x)=\frac{f(x)-f(-x)}2.}$$

这不是凭空猜出的公式，而是解两个线性方程得到的结果。

为了验证 $E$ 确实为偶函数，计算

$$E(-x)=\frac{f(-x)+f(x)}2=E(x).$$

同样，

$$O(-x)=\frac{f(-x)-f(x)}2=-O(x).$$

且显然 $E(x)+O(x)=f(x)$。因此这个分解存在，而且由上述方程组可知它是唯一的。

对于可积的 $f$，$E$ 和 $O$ 也可积。由 Symmetry Theorem，

$$\begin{aligned}\int_{-a}^{a}f(x)dx&=\int_{-a}^aE(x)dx+\int_{-a}^aO(x)dx\\&=2\int_0^aE(x)dx.\end{aligned}$$

所以，一个函数在对称区间上的积分完全由它的 Even Part 决定。改变它的 Odd Part，不会改变这个积分值。

## Combining Symmetry with Geometry

讲义中有一个很好地体现这一思想的例子：

$$I=\int_{-2}^{2}\left(x^3\cos\frac x2+\frac12\right)\sqrt{4-x^2}\,dx.$$

如果直接寻找整个函数的原函数，会遇到复杂的三角函数与根式乘积。

先拆解 integrand：

$$x^3\cos(x/2)\sqrt{4-x^2}+\frac12\sqrt{4-x^2}.$$

第一项中，$x^3$ 为奇函数，$\cos(x/2)$ 与 $\sqrt{4-x^2}$ 均为偶函数。三者的乘积为奇函数，所以整个第一项的积分为零。

第二项为偶函数，因此

$$\begin{aligned}I&=0+\frac12\int_{-2}^2\sqrt{4-x^2}dx\\&=\int_0^2\sqrt{4-x^2}dx.\end{aligned}$$

这时甚至不必采用积分公式。注意

$$y=\sqrt{4-x^2}\quad\Longleftrightarrow\quad x^2+y^2=4,\ y\geq0.$$

它是半径为 2 的圆的上半圆，而区间 $[0,2]$ 对应第一象限的四分之一圆。

```text
             y
           2 ●
             |▓▓╲
             |▓▓▓▓╲
             |▓▓▓▓▓╲
             |▓▓▓▓▓▓╲
           0 +────────●── x
             0        2
```

因此

$$\boxed{I=\frac14\pi(2)^2=\pi.}$$

一个看起来需要复杂积分技巧的表达式，最终只需两次奇偶性判断和一个圆面积公式。

这也说明为什么积分前值得先研究函数本身：有些信息一旦识别出来，就能让整段符号运算变得多余。

## When Symmetry Cannot Be Used Directly

### An asymmetric interval

虽然 $f(x)=x$ 为奇函数，但

$$\int_{-1}^2x\,dx=\left[\frac{x^2}2\right]_{-1}^2=\frac32\neq0.$$

我们仍然可以利用对称性：把区间分为 $[-1,1]$ 与 $[1,2]$，得到

$$\int_{-1}^2x\,dx=\underbrace{\int_{-1}^1x\,dx}_{0}+\int_1^2x\,dx=\frac32.$$

只有真正配对的部分能够抵消。

### Absolute area is not signed area

奇函数的积分为零，并不代表曲线和横轴之间没有面积。例如

$$\int_{-1}^1x\,dx=0,$$

但几何面积为

$$\int_{-1}^1|x|\,dx=2\int_0^1x\,dx=1.$$

取绝对值将原来的奇函数变成偶函数，两侧不再抵消。

### The function must be integrable

$1/x$ 满足 $f(-x)=-f(x)$，但是它在 0 处无定义且无界，因此不是 $[-1,1]$ 上的 Riemann integrable function。

不能用 Symmetry Theorem 宣称 $\int_{-1}^1dx/x=0$。即使对任意 $0<\varepsilon<1$ 有

$$\int_{-1}^{-\varepsilon}\frac{dx}{x}+\int_{\varepsilon}^{1}\frac{dx}{x}=0,$$

当 $\varepsilon\to0^+$ 时，两个积分各自分别趋于负无穷与正无穷。它们的对称截断值为零，并不意味着原本的普通定积分存在。后续若学习 Improper Integrals（反常积分），也需要区分通常的收敛定义与对称截断极限。

### Symmetry about a different point

如果区间不是关于原点对称，而是关于另一个点 $m$ 对称，例如 $[m-a,m+a]$，仍可通过平移把问题还原到原来的定理。

令 $x=m+u$，则

$$\int_{m-a}^{m+a}f(x)dx=\int_{-a}^{a}f(m+u)du.$$

现在考察的是 $g(u)=f(m+u)$ 的奇偶性。

如果 $f(m-u)=f(m+u)$，左右两侧贡献相等；如果 $f(m-u)=-f(m+u)$，贡献相互抵消。

例如

$$\int_1^5(x-3)^3dx=\int_{-2}^2u^3du=0.$$

对称中心并不一定非要是零。真正重要的是区间和函数是否围绕同一个中心形成配对关系。

从反射换元到平移换元，我们所使用的其实是同一种能力：改变观察坐标，发现积分中原本隐藏的结构。下一节 Periodicity in Definite Integrals 将进一步研究，当一个函数的图像可以通过平移与自身重合时，累积量又会出现怎样的规律。
