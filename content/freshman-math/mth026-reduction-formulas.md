# Reduction Formulas

积分递推公式 · MTH026 / Integration

Node ID: `mth026-reduction-formulas`

如果我们能够计算 $\int\sin^2x\,dx$，是否就能利用这个答案计算 $\int\sin^4x\,dx$？再利用后者计算 $\int\sin^6x\,dx$，甚至 $\int\sin^{100}x\,dx$？

这些积分的幂次不同，却属于同一个函数族。与其把每一道题当成新的问题，不如寻找它们之间的联系。

这正是 Reduction Formula（递推公式）所提供的思路：**不必立即求出一个复杂积分的答案，而是先建立它与一个更简单积分的关系。**

## A Family of Integrals

考虑

$$\int\sin^n x\,dx,\qquad n=0,1,2,\ldots$$

其中 $\sin^n x$ 表示 $(\sin x)^n$，而不是 $\sin(nx)$。当 $n=0$ 时，我们把被积函数理解为常数函数 1。

为了让不同幂次的积分成为可以直接比较的确定函数，先选取共同的起点：

$$I_n(x)=\int_0^x\sin^n t\,dt.$$

我们已经知道两个最简单的成员：

$$I_0(x)=x,\qquad I_1(x)=1-\cos x.$$

其余的成员能否通过这两个函数逐步得到？如果存在一个将 $I_n$ 转换成 $I_{n-1}$ 或 $I_{n-2}$ 的关系，那么只要不断降低幂次，就可以回到已知的起点。

**Definition — Reduction Formula**

A reduction formula is an identity that expresses an integral in an indexed family in terms of one or more integrals of lower index, together with explicitly computable terms.

例如，一类常见的递推关系形如

$$I_n(x)=A_n(x)+c_nI_{n-k}(x),\qquad k\geq1,$$

其中 $A_n(x)$ 是可以直接计算的项，$c_n$ 是系数。要让递推成为真正可执行的方法，还必须知道它的适用范围和最终停止的 Base Cases（基础情形）。

## Discovering the Reduction for Powers of Sine

我们希望降低 $\sin^n x$ 中的指数。于是先将一个正弦因子分离出来：

$$\sin^n t=\sin^{n-1}t\cdot\sin t.$$

为什么这样拆？因为对第一部分求导会使它的指数下降，而第二部分可以直接积分。这给出了 Integration by Parts 的自然选择：

$$\begin{array}{ll}
u=\sin^{n-1}t,&dv=\sin t\,dt,\\
du=(n-1)\sin^{n-2}t\cos t\,dt,&v=-\cos t.
\end{array}$$

对于整数 $n\geq2$，有

$$\begin{aligned}
I_n(x)&=[-\sin^{n-1}t\cos t]_0^x\\
&\quad+(n-1)\int_0^x\sin^{n-2}t\cos^2t\,dt.
\end{aligned}$$

在 $t=0$ 时，$\sin^{n-1}0=0$，所以边界项变为

$$-\sin^{n-1}x\cos x.$$

观察剩下的积分：正弦的幂次确实降低了 2，但多出了一个 $\cos^2t$。我们还没有真正回到原来的函数族。

这时，Pythagorean Identity 提供了关键一步：

$$\cos^2t=1-\sin^2t.$$

于是

$$\begin{aligned}
\sin^{n-2}t\cos^2t
&=\sin^{n-2}t(1-\sin^2t)\\
&=\sin^{n-2}t-\sin^n t.
\end{aligned}$$

第一个部分是我们想得到的低阶积分，而第二个部分正好是原积分。

代回前面的结果：

$$I_n(x)=-\sin^{n-1}x\cos x+(n-1)I_{n-2}(x)-(n-1)I_n(x).$$

这一步与之前的 Cyclic Integration by Parts 有相似之处：原积分重新出现了。但这次不仅出现了原积分，还出现了一个幂次更低的积分。

把所有 $I_n$ 移到同一侧：

$$nI_n(x)=-\sin^{n-1}x\cos x+(n-1)I_{n-2}(x).$$

除以 $n$，我们终于得到了想要的关系。

**Theorem — Reduction Formula for Powers of Sine**

For every integer $n\geq2$, the functions $I_n(x)=\int_0^x\sin^n t\,dt$ satisfy

$$\boxed{I_n(x)=-\frac{\sin^{n-1}x\cos x}{n}+\frac{n-1}{n}I_{n-2}(x).}$$

Equivalently, for indefinite integrals, up to an additive constant,

$$\boxed{\int\sin^n x\,dx=-\frac{\sin^{n-1}x\cos x}{n}+\frac{n-1}{n}\int\sin^{n-2}x\,dx.}$$

因为指数每次降低 2，奇数与偶数会沿着两条不同的路径回到基础情形：

```text
Even powers:  I₈ → I₆ → I₄ → I₂ → I₀ = x
Odd powers:   I₇ → I₅ → I₃ → I₁ = 1 − cos x
```

这说明不需要为每一个自然数 $n$ 分别发明一种积分方法。一个递推公式加上两个基础情形，就已经能够确定整个函数族。

## Example — Recovering an Indefinite Integral

求 $\int\sin^4x\,dx$。

先从 $n=2$ 开始：

$$I_2(x)=-\frac{\sin x\cos x}{2}+\frac{x}{2}.$$

再使用 $n=4$：

$$\begin{aligned}
I_4(x)&=-\frac{\sin^3x\cos x}{4}+\frac34I_2(x)\\
&=-\frac{\sin^3x\cos x}{4}-\frac38\sin x\cos x+\frac38x.
\end{aligned}$$

因此

$$\boxed{\int\sin^4x\,dx=\frac38x-\frac38\sin x\cos x-\frac14\sin^3x\cos x+C.}$$

这个结果并不是凭空猜出来的。它继承了二次幂的积分，再添加一个由分部积分产生的修正项。

## When the Boundary Terms Disappear

考虑一个特殊但很有价值的定积分族：

$$W_n=\int_0^{\pi/2}\sin^n x\,dx.$$

因为 $W_n=I_n(\pi/2)$，直接将 $x=\pi/2$ 代入前面的递推公式：

$$\begin{aligned}
W_n&=-\frac{\sin^{n-1}(\pi/2)\cos(\pi/2)}{n}+\frac{n-1}{n}W_{n-2}\\
&=\frac{n-1}{n}W_{n-2}.
\end{aligned}$$

这里，边界项恰好等于零。因此定积分递推比不定积分更加简单：

$$\boxed{W_n=\frac{n-1}{n}W_{n-2},\qquad n\geq2.}$$

两个基础情形也变成了确定的数值：

$$W_0=\frac\pi2,\qquad W_1=[-\cos x]_0^{\pi/2}=1.$$

现在我们只需要做乘法，不再需要寻找新的原函数。

### Example — Even Power

计算 $\int_0^{\pi/2}\sin^8 x\,dx$：

$$\begin{aligned}
W_8&=\frac78W_6\\
&=\frac78\cdot\frac56W_4\\
&=\frac78\cdot\frac56\cdot\frac34W_2\\
&=\frac78\cdot\frac56\cdot\frac34\cdot\frac12\cdot\frac\pi2\\
&=\boxed{\frac{35\pi}{256}}.
\end{aligned}$$

### Example — Odd Power

计算 $\int_0^{\pi/2}\sin^7 x\,dx$：

$$\begin{aligned}
W_7&=\frac67W_5\\
&=\frac67\cdot\frac45W_3\\
&=\frac67\cdot\frac45\cdot\frac23W_1\\
&=\frac{48}{105}\\
&=\boxed{\frac{16}{35}}.
\end{aligned}$$

如果积分区间变成 $[a,b]$，边界项不一定消失。正确的一般关系为

$$\int_a^b\sin^n x\,dx=\left[-\frac{\sin^{n-1}x\cos x}{n}\right]_a^b+\frac{n-1}{n}\int_a^b\sin^{n-2}x\,dx.$$

所以不能将 $W_n$ 的简洁递推直接用于任意上下限。

## What the Numbers Tell Us

在 $0<x<\pi/2$ 上，$0<\sin x<1$。因此，指数越大，函数值越小：

$$\sin^{n+1}x<\sin^n x.$$

根据定积分的比较性质，$W_{n+1}<W_n$。下面几个数值展示了这个变化：

| $n$ | Exact value of $W_n$ | Approximation |
|---:|---:|---:|
| 0 | $\pi/2$ | 1.571 |
| 1 | $1$ | 1.000 |
| 2 | $\pi/4$ | 0.785 |
| 3 | $2/3$ | 0.667 |
| 4 | $3\pi/16$ | 0.589 |
| 7 | $16/35$ | 0.457 |
| 8 | $35\pi/256$ | 0.430 |

每条曲线在 $x=\pi/2$ 都达到高度 1，但随着幂次增加，接近高度 1 的区域不断缩小。

事实上 $W_n\to0$。要说明这一点，并不需要计算更多递推项。任取 $0<\delta<\pi/2$，将区间分为两段。在第一段 $[0,\pi/2-\delta]$ 上，$\sin x\leq\cos\delta<1$；第二段长度只有 $\delta$，且被积函数不超过 1。因此

$$0\leq W_n\leq\left(\frac\pi2-\delta\right)(\cos\delta)^n+\delta.$$

先让 $n$ 足够大，使第一项任意接近 0，再利用可以任意选择的小 $\delta$，便证明了 $W_n\to0$。

这是一种有用的相互检验：递推公式告诉我们面积的精确变化规律，函数的几何性质则帮助我们理解这个变化为何合理。

## Is Reduction Always the Best Method?

对于较低的幂次，Substitution 或 Trigonometric Identities 往往更简单。

例如，计算 $\int\sin^3x\,dx$。保留一个 $\sin x$ 作为换元所需要的因子：

$$\begin{aligned}
\int\sin^3x\,dx&=\int(1-\cos^2x)\sin x\,dx.
\end{aligned}$$

令 $u=\cos x$，则 $du=-\sin x\,dx$，所以

$$\begin{aligned}
\int\sin^3x\,dx&=-\int(1-u^2)\,du\\
&=-u+\frac{u^3}{3}+C\\
&=\boxed{-\cos x+\frac{\cos^3x}{3}+C.}
\end{aligned}$$

对于 $\int\sin^2x\,dx$，利用 Half-Angle Identity：

$$\sin^2x=\frac{1-\cos2x}{2},$$

直接得到

$$\boxed{\int\sin^2x\,dx=\frac x2-\frac{\sin2x}{4}+C.}$$

由于 $\sin2x=2\sin x\cos x$，这与递推公式完全一致。

如果只需要处理一次三次幂或二次幂，可以直接利用这些结构；如果要计算一系列高次幂，或者希望研究它们之间的普遍关系，Reduction Formula 的优势就更加明显。

递推的真正价值不只是缩短某一次计算，而是让前一次已经获得的数学结果能够服务于下一次。我们从计算单个积分，走向了理解整个积分族的结构。
