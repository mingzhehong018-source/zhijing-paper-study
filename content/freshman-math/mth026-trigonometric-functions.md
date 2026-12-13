<!-- node_id: mth026-trigonometric-functions -->
MTH026 / Functions

# Trigonometric Functions

## 三角函数

**三角函数把一个不断旋转的方向，转化为可以用实数描述的变化。**

想象一个半径为 1 的圆。圆上的一个点从最右端出发，以恒定角速度逆时针旋转。它的横坐标先减小、再增大；纵坐标先升高、再下降。即使旋转始终沿着同一个方向进行，两个坐标却不断重复相同的变化。

这两个坐标就是 cosine 和 sine。我们从这里出发，可以重新理解三角函数的定义、周期、图像，以及许多看似需要单独记忆的恒等式。

## From a Triangle to a Circle

在直角三角形中，对于锐角 $\theta$，我们已经熟悉

$$\sin\theta=\frac{\text{opposite}}{\text{hypotenuse}},\qquad
\cos\theta=\frac{\text{adjacent}}{\text{hypotenuse}}.$$

相似三角形说明，这两个比例只由角度决定，与三角形的大小无关。可是直角三角形不能直接解释 $\sin(-\pi/3)$，也不能解释一个超过一整圈的角度。

于是我们让斜边的长度固定为 1，并允许它绕原点旋转。

**Definition — Radian Measure**

The radian measure of an angle is the ratio of the signed arc length $s$ to the radius $r$:

$$\theta=\frac{s}{r}.$$

Counterclockwise rotation is positive and clockwise rotation is negative.

当 $r=1$ 时，角度的数值就是带方向的弧长。整圈的弧长为 $2\pi$，所以一整圈是 $2\pi$ radians，而不是 360 radians。

$$180^\circ=\pi\ \text{rad},\qquad 1^\circ=\frac{\pi}{180}\ \text{rad}.$$

例如，$60^\circ=\pi/3$。弧度并非只是另一种记号；它使角度直接对应弧长，这也是后来 $\lim_{x\to0}\sin x/x=1$ 必须使用弧度的原因。

**Definition — Sine and Cosine on the Unit Circle**

For any real number $\theta$, let $P$ be the point on the unit circle obtained by rotating $(1,0)$ through the angle $\theta$. Define

$$P=(\cos\theta,\sin\theta).$$

```text
                    y
                    ↑
                    |       P = (cos θ, sin θ)
                    |      ●
                    |     /|
                    |  1 / | sin θ
                    |   /θ |
       -------------O--+---+----------→ x
                      cos θ
```

图示为第一象限。到了其他象限，我们读取有符号的坐标，而不是无符号的边长。

例如，$\theta=2\pi/3$ 时，点在第二象限，与 $\pi/3$ 对应的点关于纵轴对称，因而

$$\cos\frac{2\pi}{3}=-\frac12,\qquad \sin\frac{2\pi}{3}=\frac{\sqrt3}{2}.$$

## Six Functions from Two Coordinates

由单位圆上的两个坐标，可以构造其余四种三角函数。

**Definition — Tangent, Cotangent, Secant and Cosecant**

$$\tan x=\frac{\sin x}{\cos x},\quad \cot x=\frac{\cos x}{\sin x},$$

$$\sec x=\frac1{\cos x},\quad \csc x=\frac1{\sin x},$$

where each quotient is defined only when its denominator is nonzero.

其中 tangent 描述旋转方向的斜率。当点接近圆的最高处时，横坐标趋近于 0，而纵坐标趋近于 1，所以斜率的绝对值可以变得非常大。这不是圆发生了剧烈变化，而是我们选择了一个对接近竖直方向非常敏感的描述方式。

类似地，cotangent 是纵坐标非零时的横纵比。虽然 $\cot x=1/\tan x$ 在两边都定义时成立，但不能用它替代 cotangent 的定义域：例如 $\cot(\pi/2)=0$，此时 $\tan(\pi/2)$ 不存在。

## Reading the Graph from Rotation

不必从一张陌生的曲线开始记忆。让角度从 0 转到 $2\pi$，依次记录点经过的五个位置：

| $x$ | $0$ | $\pi/2$ | $\pi$ | $3\pi/2$ | $2\pi$ |
|---|---:|---:|---:|---:|---:|
| $\sin x$ | 0 | 1 | 0 | −1 | 0 |
| $\cos x$ | 1 | 0 | −1 | 0 | 1 |

纵坐标从 0 上升至 1，下降至 −1，再回到 0；横坐标则从 1 下降至 −1，再返回 1。

在每一个没有分母为零的区间内，其他三角函数的图像也可以从这两条曲线得到。比如 $\sec x$ 是 cosine 的倒数：$\cos x=1$ 时它等于 1，$\cos x$ 接近 0 时其绝对值急剧增大；当 cosine 为负时，secant 也为负。

**Definition — Periodic Function**

A function $f$ is periodic with period $T>0$ if its domain is invariant under translation by $T$ and $f(x+T)=f(x)$ for all $x$ in its domain. The fundamental period is the smallest positive period, when it exists.

旋转 $2\pi$ 回到原点，所以 sine、cosine 及其倒数函数的 fundamental period 是 $2\pi$。但转过半圈时，两个坐标同时变号：

$$\frac{\sin(x+\pi)}{\cos(x+\pi)}=\frac{-\sin x}{-\cos x}=\tan x.$$

方向的斜率已经恢复，虽然点还没有回到原位置。这解释了 tangent 和 cotangent 的周期为什么是 $\pi$。

令 $k\in\mathbb Z$，六个函数的性质可以统一整理如下：

| Function | Domain | Range | Fundamental period | Parity |
|---|---|---|---|---|
| $\sin x$ | $\mathbb R$ | $[-1,1]$ | $2\pi$ | Odd |
| $\cos x$ | $\mathbb R$ | $[-1,1]$ | $2\pi$ | Even |
| $\tan x$ | $x\ne\pi/2+k\pi$ | $\mathbb R$ | $\pi$ | Odd |
| $\cot x$ | $x\ne k\pi$ | $\mathbb R$ | $\pi$ | Odd |
| $\sec x$ | $x\ne\pi/2+k\pi$ | $(-\infty,-1]\cup[1,\infty)$ | $2\pi$ | Even |
| $\csc x$ | $x\ne k\pi$ | $(-\infty,-1]\cup[1,\infty)$ | $2\pi$ | Odd |

关于横轴反射时，横坐标不变、纵坐标变号，因此 $\cos(-x)=\cos x$ 而 $\sin(-x)=-\sin x$，其他奇偶性随之得到。

还要留意几个重要的 Monotonic Intervals：sine 在 $[-\pi/2,\pi/2]$ 严格递增，cosine 在 $[0,\pi]$ 严格递减；tangent 在 $(-\pi/2,\pi/2)$ 严格递增，cotangent 在 $(0,\pi)$ 严格递减。它们将成为构造反三角函数的关键。

## Identities: What the Circle Never Changes

无论点怎样旋转，它与原点的距离始终等于 1。于是从单位圆方程 $u^2+v^2=1$ 得到

$$\boxed{\sin^2 x+\cos^2 x=1.}$$

这条 Pythagorean Identity 并非对某些角度成立的巧合，而是所有旋转都必须遵守的几何约束。

当 $\cos x\ne0$ 时，把等式每项除以 $\cos^2 x$，得到

$$1+\tan^2x=\sec^2x.$$

同理，除以 $\sin^2 x$（要求 $\sin x\ne0$）得到

$$1+\cot^2x=\csc^2x.$$

若把单位圆上的点先关于直线 $y=x$ 反射，其角度变为 $\pi/2-x$，两个坐标互换。这便是 Cofunction Identities：

$$\sin(\pi/2-x)=\cos x,\quad \cos(\pi/2-x)=\sin x,$$

$$\tan(\pi/2-x)=\cot x$$

（最后一式要求两边有定义）。

## How Two Rotations Combine

怎样从 $\sin a$、$\cos a$ 和 $\sin b$、$\cos b$ 得到 $\sin(a+b)$？

旋转 $b$ 后，原来的单位横向方向 $(1,0)$ 变成 $(\cos b,\sin b)$；原来的单位纵向方向 $(0,1)$ 变成 $(-\sin b,\cos b)$。因此，原本横向分量为 $\cos a$、纵向分量为 $\sin a$ 的向量，整体旋转 $b$ 后变为

$$\cos a(\cos b,\sin b)+\sin a(-\sin b,\cos b).$$

另一方面，这正是转过 $a+b$ 后的单位向量。比较两个坐标，就得到 Addition Identities：

$$\boxed{\begin{aligned}
\sin(a+b)&=\sin a\cos b+\cos a\sin b,\\
\cos(a+b)&=\cos a\cos b-\sin a\sin b.
\end{aligned}}$$

两式相除，并在 $\cos a,\cos b,\cos(a+b)$ 均不为零时约去 $\cos a\cos b$，得到

$$\tan(a+b)=\frac{\tan a+\tan b}{1-\tan a\tan b}.$$

取 $a=b=x$，得到 Double-Angle Identities：

$$\sin 2x=2\sin x\cos x,$$

$$\cos2x=\cos^2x-\sin^2x=2\cos^2x-1=1-2\sin^2x.$$

反过来，令 $x=\theta/2$，整理得到 Half-Angle Identities：

$$\sin^2\frac\theta2=\frac{1-\cos\theta}{2},\qquad \cos^2\frac\theta2=\frac{1+\cos\theta}{2}.$$

开平方时必须根据 $\theta/2$ 所在象限确定正负号，不能默认取正。

同样，结合和角与差角公式，进行相加或相减，就能得到 Product-to-Sum Identities：

$$\begin{aligned}
\sin a\sin b&=\tfrac12[\cos(a-b)-\cos(a+b)],\\
\cos a\cos b&=\tfrac12[\cos(a-b)+\cos(a+b)],\\
\sin a\cos b&=\tfrac12[\sin(a+b)+\sin(a-b)].
\end{aligned}$$

令 $a=(u+v)/2$、$b=(u-v)/2$，就可以反向得到 Sum-to-Product Identities：

$$\sin u+\sin v=2\sin\frac{u+v}{2}\cos\frac{u-v}{2},$$

$$\cos u+\cos v=2\cos\frac{u+v}{2}\cos\frac{u-v}{2}.$$

这些公式不是独立的知识碎片，而是从两次旋转的合成逐步推出来的。后续遇到三角表达式时，往往是在选择最适合当前问题的表达形式。

## Worked Example — Recovering a Direction

已知 $\cos x=-3/5$ 且 $\pi/2<x<\pi$，求 $\sin x$、$\tan x$、$\sin 2x$。

由单位圆约束，

$$\sin^2x=1-\frac9{25}=\frac{16}{25}.$$

第二象限纵坐标为正，故 $\sin x=4/5$。接着

$$\tan x=\frac{4/5}{-3/5}=-\frac43,$$

$$\sin2x=2\cdot\frac45\cdot\left(-\frac35\right)=-\frac{24}{25}.$$

最后一个负号还可以从几何检查：$\pi<2x<2\pi$，纵坐标确实为负。

若去掉象限条件，$\sin x$ 就有两种可能，后两个结果也不再唯一。知道一个坐标，并不总能恢复完整的旋转方向。

而这正是反三角函数必须面对的问题：当一个周期函数把不同角度映射到同一个数时，我们应该怎样定义它的 inverse？

<!-- Course alignment: MTH026_Public_Slides_2026-1.pdf, PDF pp. 17–19, 42–44. Rotation derivation is a pedagogical expansion. -->
