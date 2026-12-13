# Second Fundamental Theorem of Calculus

*第二微积分基本定理*  
Node ID: `mth026-second-ftc`

**当我们知道一个量的变化率和对应的原函数时，整个区间的净变化就可以由原函数在两个端点的差确定。**

回到我们刚开始研究定积分时遇到的问题：怎样计算 $y=x^2$ 在 $[0,2]$ 上的曲边面积？

当时，我们将区间等分成 $n$ 段，构造矩形，计算平方和，再取极限：

$$
\begin{aligned}
\int_0^2 x^2\,dx
&=\lim_{n\to\infty}\sum_{i=1}^n\left(\frac{2i}{n}\right)^2\frac2n\\
&=\lim_{n\to\infty}\frac8{n^3}\cdot\frac{n(n+1)(2n+1)}6\\
&=\frac83.
\end{aligned}
$$

现在，只需要写下两行：

$$
F(x)=\frac{x^3}{3},\qquad F'(x)=x^2,
$$

$$
\int_0^2 x^2\,dx=F(2)-F(0)=\frac83.
$$

没有分割，没有平方和，也没有显式地计算极限。

一个本来需要将无限细的局部贡献全部加起来的问题，竟然只需要计算两个端点的函数值。

为什么中间所有信息都可以不再单独计算？为什么我们甚至不需要知道所选原函数的积分常数？

这正是 Second Fundamental Theorem of Calculus 最值得理解的地方。

## From the First Theorem to the Second

上一节的 First Fundamental Theorem of Calculus 告诉我们：若 $f$ 连续，则

$$
\Phi(x)=\int_a^x f(t)\,dt
$$

满足

$$
\Phi'(x)=f(x).
$$

因此，$\Phi$ 本身就是 $f$ 的一个 Antiderivative。

但通常，$\Phi$ 的定义仍然包含我们尚未解决的积分。仅仅知道它是原函数，似乎还没有帮助我们计算具体面积。

不过，我们在 Antiderivatives 一节已经建立了一个重要事实：在同一个区间上，任意两个拥有相同导数的函数只相差一个常数。

假设通过已有的求导公式，我们另外找到了一个更容易表达的原函数 $F$，使得

$$
F'(x)=f(x).
$$

那么 $F$ 和 $\Phi$ 具有相同的导数，所以必然存在常数 $C$，使得

$$
F(x)=\Phi(x)+C.
$$

这就是计算问题发生转变的位置：我们可以利用已经认识的 $F$，代替原先难以计算的 $\Phi$。

只不过两者相差多少呢？观察它们在起点 $a$ 的值。

因为

$$
\Phi(a)=\int_a^a f(t)\,dt=0,
$$

所以

$$
F(a)=C.
$$

因此

$$
\boxed{\Phi(x)=F(x)-F(a).}
$$

把终点设为 $b$，便得到定积分的计算公式。

## Theorem — Second Fundamental Theorem of Calculus (SFTC)

Let $f$ be continuous on $[a,b]$, where $a<b$, and let $F$ be any antiderivative of $f$ on $[a,b]$ (continuous on $[a,b]$ and satisfying $F'(x)=f(x)$ on $(a,b)$). Then

$$
\boxed{\int_a^b f(x)\,dx=F(b)-F(a).}
$$

This identity is also known as the **Newton–Leibniz Formula** and is commonly written as

$$
\int_a^b f(x)\,dx=[F(x)]_a^b.
$$

这里的 $[F(x)]_a^b$ 是 Evaluation Notation（端点代入记号），表示上限处函数值减去下限处函数值，而不是只计算 $F(b)$。

**Proof**

Define $\Phi(x)=\int_a^x f(t)\,dt$. By the First Fundamental Theorem of Calculus,

$$
\Phi'(x)=f(x)=F'(x),\qquad x\in(a,b).
$$

Let $H(x)=F(x)-\Phi(x)$. Then $H$ is continuous on $[a,b]$, differentiable on $(a,b)$, and

$$
H'(x)=F'(x)-\Phi'(x)=0.
$$

By the Mean Value Theorem, $H$ is constant on $[a,b]$. Since $\Phi(a)=0$, we obtain

$$
H(x)=H(a)=F(a).
$$

Consequently,

$$
\Phi(x)=F(x)-F(a).
$$

Taking $x=b$ yields

$$
\boxed{\int_a^b f(t)\,dt=\Phi(b)=F(b)-F(a).}\qquad\blacksquare
$$

这个证明并没有重新研究 Riemann Sums。它把上一节已经建立的联系，与“导数相同的函数只相差常数”这一结论结合起来，得到一个强大的计算工具。

当 $a=b$ 时，两边均为零；当上下限反向时，两边均改变符号。因此，只要相应闭区间满足上述条件，公式对反向积分也成立。

## Why Are the Middle Values Not Needed?

从物理角度看，如果知道某辆车开始时的位置和结束时的位置，就能直接计算位移，而不必逐秒相加。

在数学中，这种现象来自一种比运动更一般的结构：**Telescoping Sum（裂项相消和）**。

任取分割 $a=x_0<x_1<\cdots<x_n=b$。把原函数在每一小段的变化量相加：

$$
\begin{aligned}
\sum_{i=1}^n[F(x_i)-F(x_{i-1})]
&=[F(x_1)-F(a)]\\
&\quad+[F(x_2)-F(x_1)]\\
&\quad+\cdots+[F(b)-F(x_{n-1})]\\
&=F(b)-F(a).
\end{aligned}
$$

```text
 F(x₀) ──→ F(x₁) ──→ F(x₂) ──→ ... ──→ F(xₙ)
     +F(x₁)−F(x₀)   +F(x₂)−F(x₁)        ...
                intermediate terms cancel
 total change = F(xₙ) − F(x₀)
```

中间的函数值并非不重要，而是在相邻变化量相加时一正一负地出现，最后全部抵消。

现在利用 Mean Value Theorem：在每个子区间 $[x_{i-1},x_i]$ 中存在 $\xi_i$，满足

$$
F(x_i)-F(x_{i-1})=F'(\xi_i)(x_i-x_{i-1})=f(\xi_i)\Delta x_i.
$$

因此

$$
F(b)-F(a)=\sum_{i=1}^n f(\xi_i)\Delta x_i.
$$

右边恰好是一个 Riemann Sum。当 mesh 趋于零时，由 $f$ 的连续性与可积性，右侧趋于 $\int_a^b f(x)\,dx$，左边却始终是同一个值。

这也给出了 SFTC 的另一种证明，与 Integration of Velocity 中推导位置变化的思想完全一致。

我们可以由此看出，公式并没有跳过无限多个贡献，而是利用原函数的结构，让这些贡献在数学上准确地汇总成两个端点的差。

## Why Does the Constant of Integration Disappear?

假设 $F(x)=x^3/3$，我们也可以选择 $G(x)=x^3/3+100$ 作为 $x^2$ 的原函数。

若使用 $F$：

$$
F(2)-F(0)=\frac83.
$$

若使用 $G$：

$$
G(2)-G(0)=\left(\frac83+100\right)-100=\frac83.
$$

```text
 Function     value at 0     value at 2     change
 F                0              8/3          8/3
 G              100          100+8/3          8/3
```

把整条原函数曲线向上移动，只会改变它在两个端点的绝对高度，而不会改变两者之间的高度差。

所以定积分与选用的积分常数无关。计算定积分时，我们只需找到一个合适的原函数，不必额外写 $+C$。

值得注意的是，常数消失并不意味着我们可以选择任何不连续的拼接函数。原函数必须在整个积分区间上满足定理条件。

## Worked Example — One Integral, Two Routes

计算

$$
I=\int_{-1}^2(4x-6x^2)\,dx.
$$

这个例子同时展示了 Newton–Leibniz Formula 与 Linearity 的关系。

**Route 1 — Find an antiderivative of the whole integrand.**

$$
F(x)=2x^2-2x^3.
$$

求导可验证 $F'(x)=4x-6x^2$，所以

$$
\begin{aligned}
I&=[2x^2-2x^3]_{-1}^2\\
&=(8-16)-(2+2)\\
&=-8-4=\boxed{-12}.
\end{aligned}
$$

**Route 2 — Use linearity before evaluating.**

$$
\begin{aligned}
I&=4\int_{-1}^2 x\,dx-6\int_{-1}^2 x^2\,dx\\
&=4\left[\frac{x^2}{2}\right]_{-1}^2-6\left[\frac{x^3}{3}\right]_{-1}^2\\
&=4\left(2-\frac12\right)-6\left(\frac83+\frac13\right)\\
&=6-18=\boxed{-12}.
\end{aligned}
$$

两条路线得到相同答案，因为求导和定积分均具有线性结构。

这里的负数不代表几何面积为负。我们计算的是 signed area，横轴下方的贡献超过了横轴上方的贡献。

## Turning Known Derivatives into Definite Integrals

SFTC 的威力来自此前学过的所有求导公式。只要能够识别出原函数，就可以直接计算相应定积分。

例如，

$$
\begin{aligned}
\int_1^8(x^{1/3}-x^{4/3})\,dx
&=\left[\frac34x^{4/3}-\frac37x^{7/3}\right]_1^8\\
&=\frac34(16-1)-\frac37(128-1)\\
&=\frac{45}{4}-\frac{381}{7}\\
&=\boxed{-\frac{1209}{28}}.
\end{aligned}
$$

在 $[1,8]$ 上，$x^{4/3}=x\cdot x^{1/3}\geq x^{1/3}$，所以 integrand 非正。结果为负符合 Comparison Property，也给我们提供了一种独立于运算步骤的检查。

又例如，

$$
\int_0^1\frac{dx}{1+x^2}=[\arctan x]_0^1=\boxed{\frac\pi4}.
$$

曲线 $1/(1+x^2)$ 中没有出现任何三角函数，但它的原函数是反三角函数。因而定积分也可以产生 $\pi$ 这样的常数。

对另一个表面上不同的积分，可以先识别恒等式：

$$
\begin{aligned}
\int_0^{\pi/4}\tan^2 x\,dx
&=\int_0^{\pi/4}(\sec^2x-1)\,dx\\
&=[\tan x-x]_0^{\pi/4}\\
&=\boxed{1-\frac\pi4}.
\end{aligned}
$$

这里的关键不在于计算端点，而在于先将被积函数变形成已知导数的组合。后面的积分方法主要研究的正是如何找到这样的原函数。

## A Function as the Result of a Definite Integral

Newton–Leibniz Formula 并不要求我们在使用它时把上限固定成某个具体数字。

对于任意实数 $x$，

$$
\begin{aligned}
\int_0^x\sin t\,dt
&=[-\cos t]_0^x\\
&=-\cos x+\cos 0\\
&=\boxed{1-\cos x}.
\end{aligned}
$$

这一次我们得到的是一个累积函数，而不是单个数值。

我们还可以从两个方向检查它：

$$
\frac{d}{dx}(1-\cos x)=\sin x,\qquad 1-\cos 0=0.
$$

第一条来自 FFTC 所要求的导数关系，第二条来自累积函数必须具有的初始值。两条共同保证我们获得的是正确的累积函数，而不只是某个任意的原函数。

## When Should We Split the Integral?

考虑

$$
I=\int_0^3\sqrt{4-4x+x^2}\,dx.
$$

如果直接把根号与平方抵消，可能会错误地写成 $\sqrt{(x-2)^2}=x-2$。然而

$$
\sqrt{(x-2)^2}=|x-2|=\begin{cases}2-x,&x\leq2,\\x-2,&x>2.\end{cases}
$$

函数在 $x=2$ 改变表达式。按照 Interval Additive Property 分段计算：

$$
\begin{aligned}
I&=\int_0^2(2-x)\,dx+\int_2^3(x-2)\,dx\\
&=\left[2x-\frac{x^2}{2}\right]_0^2+\left[\frac{x^2}{2}-2x\right]_2^3\\
&=2+\frac12=\boxed{\frac52}.
\end{aligned}
$$

```text
 y=|x−2|
 2 ●
   │ ╲
 1 │   ╲         ●
   │     ╲     ╱
 0 └───────●─────┴── x
   0       2     3
       2      1/2  (areas)
```

也可以利用两个三角形的面积得到相同结果。

不要把分段积分误解成 SFTC 失效了。$|x-2|$ 本身在 $[0,3]$ 上连续，所以定理确实适用。只是我们在构造原函数时，需要认真处理表达式的变化。

事实上，一个统一的原函数是

$$
F(x)=\frac12(x-2)|x-2|.
$$

在 $x<2$ 和 $x>2$ 时直接求导得到 $|x-2|$；在 $x=2$ 时，差商为 $|h|/2\to0$，导数仍等于 $|2-2|=0$。因此可以直接计算

$$
F(3)-F(0)=\frac12-(-2)=\frac52.
$$

这说明分段计算与构造一个统一原函数，本质上是两种实现同一目标的方式。

## A Boundary That Cannot Be Ignored

Newton–Leibniz Formula 是一个定理，不是只要找到一个看似正确的符号表达式，就可以无条件代入端点的运算规则。

考虑一个危险的形式：

$$
\int_{-1}^1\frac1{x^2}\,dx.
$$

如果直接使用 $-1/x$ 作为原函数，会得到

$$
\left[-\frac1x\right]_{-1}^1=-1-1=-2.
$$

但 integrand 在有定义的地方始终为正。一个正函数的正常定积分怎么会得到负数？

真正的问题是 $x=0$ 处没有定义，而且 $1/x^2$ 在零点附近无界，因此它不是整个 $[-1,1]$ 上的 Riemann integrable function，SFTC 的条件不成立。

我们可以在任意 $0<\varepsilon<1$ 上合法地计算

$$
\int_\varepsilon^1\frac{dx}{x^2}=\frac1\varepsilon-1.
$$

当 $\varepsilon\to0^+$，右侧趋于正无穷。即使只看正半轴，靠近零点的累积量也已经可以任意大，而不是一个有限的负数。以后研究 Improper Integrals 时，会更系统地处理这类问题。

所以使用公式前需要确认：被积函数及所选原函数的适用区间，确实覆盖整个积分区间。

## What the Two Fundamental Theorems Give Us

现在可以将整个过程连起来：

$$
\begin{array}{c}
\text{Given a continuous function }f\\
\downarrow\\
\Phi(x)=\int_a^x f(t)\,dt\\
\downarrow\quad\text{FFTC}\\
\Phi'(x)=f(x)\\
\downarrow\quad\text{any antiderivative }F\\
\Phi(x)=F(x)-F(a)\\
\downarrow\quad\text{SFTC}\\
\int_a^b f(t)\,dt=F(b)-F(a)
\end{array}
$$

First Fundamental Theorem of Calculus 说明如何从一个连续函数构造它的原函数，并揭示局部变化与累积之间的联系。

Second Fundamental Theorem of Calculus 则反过来利用任何已知的原函数，把整个区间的累积量转化为端点之差。

两者都不保证每个积分能够用 Elementary Functions 写出来。即使原函数确实存在，找到一个方便的表达式仍然可能很难。但只要找到它，定积分的计算就可以从无穷和的极限变为有限次代入。

**积分的定义告诉我们要累积什么，微积分基本定理则告诉我们，这个累积量为什么可以用变化来计算。**
