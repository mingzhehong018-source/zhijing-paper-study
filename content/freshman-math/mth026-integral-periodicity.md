# Periodicity in Definite Integrals

定积分周期性 · MTH026 / Integration

Node ID: `mth026-integral-periodicity`

假设一台振动装置沿直线往复运动，其速度由 $v(t)=\sin t$ 描述（时间与速度均采用适当单位）。经过 $2\pi$ 个时间单位，它回到了出发位置。但如果你是负责检查装置磨损的工程师，真正关心的可能不是它离出发点有多远，而是它究竟运动了多长的路程。

前一个问题对应 $\int_0^{2\pi}\sin t\,dt=0$；后一个问题却对应

$$\int_0^{2\pi}|\sin t|\,dt.$$

现在把运行时间延长到 $100\pi$。由于绝对值的存在，直接寻找整个区间上的原函数并不方便。但装置并没有产生一百种新的运动规律。它只是在不断重复已经发生过的运动。

**当局部结构不断重复时，长区间的积分可以由一个短区间的积分恢复。**

## What Exactly Is Repeating?

**Definition — Periodic Function**

A function $f:\mathbb R\to\mathbb R$ is periodic if there exists a number $p>0$ such that

$$f(x+p)=f(x)\qquad\text{for every }x\in\mathbb R.$$

Such a number $p$ is called a period of $f$. If a smallest positive period exists, it is called the fundamental period.

一个函数可能有很多周期。如果 $p$ 是周期，那么 $2p,3p,\ldots$ 也都是周期。计算积分并不要求找到最小周期，但较短的周期往往能减少工作量。

例如，$\sin(x+\pi)=-\sin x$，所以 $\pi$ 不是 $\sin x$ 的周期；取绝对值后，

$$|\sin(x+\pi)|=|-\sin x|=|\sin x|.$$

于是 $\pi$ 成为了 $|\sin x|$ 的周期（实际上也是其 fundamental period）。变换函数的表达式，有时也会改变它重复的节奏。

## Translation Does Not Change the Integral

取任意区间 $[a,b]$，并将它向右平移一个周期。新旧区间里的对应位置拥有相同的函数值。所有 Riemann Sum 的矩形宽度也保持不变。因此，我们预期两段的有向面积相同。

**Theorem — Translation by a Period**

Let $f$ be a periodic function with period $p$, integrable on every compact interval. Then, for all $a,b\in\mathbb R$,

$$\boxed{\int_{a+p}^{b+p}f(x)\,dx=\int_a^b f(x)\,dx.}$$

**Proof.** Let $u=x-p$. Then $x=u+p$ and $dx=du$. The limits $a+p,b+p$ become $a,b$, respectively. By substitution and periodicity,

$$\begin{aligned}
\int_{a+p}^{b+p}f(x)\,dx
&=\int_a^b f(u+p)\,du\\
&=\int_a^b f(u)\,du\\
&=\int_a^b f(x)\,dx.
\end{aligned}$$

$\square$

这个结论对整数个周期的平移也成立，包括向左平移，因为 $f(x-p)=f(x)$。注意它不仅适用于一个完整周期，也适用于任意短区间或长区间。重要的是平移的距离恰好是周期的整数倍。

## Why the Starting Point of a Full Period Does Not Matter

如果分别从早上八点与下午三点开始记录一台严格按 24 小时周期运行的设备，两个完整的 24 小时内，它的累计耗电量会不会不同？

刚才的定理不能直接回答这个问题：两个起点相差七小时，并不是周期的整数倍。但完整周期的积分拥有更强的性质。

设

$$A=\int_0^p f(x)\,dx.$$

先取 $0\leq r<p$，把区间 $[r,r+p]$ 在 $p$ 处分开：

$$\begin{aligned}
\int_r^{r+p}f(x)\,dx
&=\int_r^p f(x)\,dx+\int_p^{p+r}f(x)\,dx\\
&=\int_r^p f(x)\,dx+\int_0^r f(x)\,dx\\
&=\int_0^p f(x)\,dx=A.
\end{aligned}$$

第二步使用了周期平移。图示中的 B 段跨过原周期的右端，但正好可以搬回开头缺失的位置：

```text
原周期：  0 ├── A ──┼───── B ─────┤ p
                    r
新周期：            r ├───── B ─────┼── A ──┤ r+p
                                    p
```

（图中的 A、B 只是区间标签。）对任意 $a\in\mathbb R$，写成 $a=kp+r$，其中 $k\in\mathbb Z$、$0\le r<p$。利用整数周期平移，便得到

$$\boxed{\int_a^{a+p} f(x)\,dx=A.}$$

完整周期可以从任何相位开始；少掉的开头恰好在末尾补回来。

如果包含 $n$ 个完整周期，利用区间可加性：

$$\begin{aligned}
\int_a^{a+np}f(x)\,dx
&=\sum_{j=0}^{n-1}\int_{a+jp}^{a+(j+1)p}f(x)\,dx\\
&=nA,\qquad n\in\mathbb N.
\end{aligned}$$

对 $n=0$ 也显然成立；当 $n=-m<0$ 时，将上下限交换，就得到 $-mA=nA$。因此对于任何整数 $k$，

$$\boxed{\int_0^{kp}f(x)\,dx=kA,\qquad \int_a^{a+kp}f(x)\,dx=kA.}$$

以上使用的是有向积分，不要求函数非负。

## Example — One Hundred Identical Contributions

计算 $\int_0^{2\pi}|\sin x|\,dx$ 和 $\int_0^{100\pi}|\sin x|\,dx$。

由于 $\pi$ 是周期，而且在 $[0,\pi]$ 上 $\sin x\geq0$，一个周期的贡献为

$$A=\int_0^\pi\sin x\,dx=[-\cos x]_0^\pi=2.$$

所以

$$\int_0^{2\pi}|\sin x|\,dx=2A=4,$$

$$\boxed{\int_0^{100\pi}|\sin x|\,dx=100A=200.}$$

并没有必要为 $|\sin x|$ 构造跨越所有零点的分段原函数。整周期内的所有重复信息已经浓缩到了数字 2 中。

如果终点不是周期的整数倍，例如 $100\pi+\pi/6$，先完整计算一百个周期，再处理余下的部分：

$$\begin{aligned}
\int_0^{100\pi+\pi/6}|\sin x|\,dx
&=200+\int_0^{\pi/6}\sin x\,dx\\
&=200+1-\frac{\sqrt3}{2}.
\end{aligned}$$

一般而言，若 $b-a=np+r$，其中 $n\geq0$ 为整数，$0\leq r<p$，那么

$$\int_a^b f(x)\,dx=nA+\int_a^{a+r}f(x)\,dx.$$

余下的区间仍与起点的相位有关。不能将 $n$ 换成任意实数而直接乘以 $A$。例如 $\int_0^{\pi/2}\sin x\,dx=1$，但 $\sin x$ 的整周期积分是 0。

## A Periodic Rate Does Not Necessarily Produce a Periodic Total

令累积函数 $F(x)=\int_0^x f(t)\,dt$。利用前面的结果，

$$F(x+p)-F(x)=\int_x^{x+p}f(t)\,dt=A.$$

这告诉我们：$F$ 可能不重复，而是每经过一个周期就增加一个固定的量。只有当 $A=0$ 时，$p$ 才也是 $F$ 的一个周期。

更精确地，令 $\mu=A/p$（一个周期上的 Average Value），则 $G(x)=F(x)-\mu x$ 满足

$$G(x+p)-G(x)=A-\mu p=0.$$

于是 $F(x)=\mu x+G(x)$：累积量被拆成了稳定的线性趋势与周期波动。比如 $f(x)=2+\sin x$，那么 $F(x)=2x+1-\cos x$；虽然速率不断回到相同状态，总量却持续增长。

周期性提供了一种在计算之前发现结构的方法：先问哪部分在重复、一个周期的贡献是多少、区间里有多少完整周期与多少余量。这样，长积分并不意味着长计算。
