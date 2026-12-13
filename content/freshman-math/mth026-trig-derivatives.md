<!-- node_id: mth026-trig-derivatives -->
# Trigonometric Derivatives

三角函数求导 · MTH026 / §3.4

**正弦函数的导数恰好是余弦函数，因为圆周运动的一个坐标变化得有多快，正是由另一个坐标所决定的。**

想象一个点沿 Unit Circle（单位圆）逆时针运动，每秒转过一弧度。它在时刻 $x$ 的位置为

$$P(x)=(\cos x,\sin x).$$

我们只观察它的竖直坐标 $y=\sin x$。

当点位于圆的最右端时，它正在向上运动，竖直坐标增加得最快；当它到达圆的最高点时，它的运动方向变成了水平，竖直坐标的瞬时变化率反而是零；当它经过最左端时，竖直坐标减小得最快。

```text
                       P(π/2)       ← motion
                          ●
                    .-´   │   `-.
                  .'      │      '.
  downward       ●────────O────────●       upward
   motion ↓     P(π)             P(0)       motion ↑
                  '.      │      .'
                    `-.   │   .-´
                          ●
                       P(3π/2)      → motion
```

图中四个点的竖直坐标及其预期变化率如下：

| Angle $x$ | Height $\sin x$ | Expected Vertical Rate |
|---:|---:|---:|
| $0$ | $0$ | $1$ |
| $\pi/2$ | $1$ | $0$ |
| $\pi$ | $0$ | $-1$ |
| $3\pi/2$ | $-1$ | $0$ |

最后一列恰好是这四个角度的 $\cos x$。

这是否只是四个特殊点上的巧合？我们需要回到单位圆的几何关系与导数的定义，找出对所有角度都成立的理由。

## The Two Limits Hidden in a Rotation

设点从角度 $x$ 转动到 $x+h$。Sine Addition Formula 告诉我们

$$\sin(x+h)=\sin x\cos h+\cos x\sin h.$$

因此竖直坐标的变化为

$$\sin(x+h)-\sin x=\sin x(\cos h-1)+\cos x\sin h.$$

这个等式把任意角度 $x$ 附近的变化，转化成了两个只与小角度 $h$ 有关的量：$\cos h-1$ 和 $\sin h$。

它们在 $h\to0$ 时都趋于零，但我们关心的是，它们与 $h$ 相比究竟消失得有多快。

回顾之前的 First Important Limit，在角度以弧度衡量时，

$$\boxed{\lim_{h\to0}\frac{\sin h}{h}=1.}$$

几何上，当 $0<h<\pi/2$ 时，单位圆内的三角形、扇形以及外部切线三角形的面积满足

$$\frac12\sin h\le\frac12h\le\frac12\tan h.$$

整理可得

$$\cos h\le\frac{\sin h}{h}\le1.$$

因为 $\cos h\to1$，由 Squeeze Theorem 得到右极限为 $1$；又因为 $\sin h/h$ 是偶函数，左极限也等于 $1$。

接下来，我们不必另外记住第二个重要极限。利用 $1-\cos^2h=\sin^2h$，可以主动构造：

$$\begin{aligned}
\frac{1-\cos h}{h}&=\frac{(1-\cos h)(1+\cos h)}{h(1+\cos h)}\\
&=\frac{\sin h}{h}\cdot\frac{\sin h}{1+\cos h}.
\end{aligned}$$

当 $h\to0$ 时，第一项趋于 $1$，第二项趋于 $0/2=0$，于是

$$\boxed{\lim_{h\to0}\frac{1-\cos h}{h}=0.}$$

这个结论说明：在很小的转动中，$\sin h$ 与转动的弧度 $h$ 具有相同的一阶大小；$1-\cos h$ 则比 $h$ 更快地趋近零。

事实上，进一步可以得到

$$\lim_{h\to0}\frac{1-\cos h}{h^2}=\frac12.$$

| $h$ (radians) | $\sin h/h$ | $(1-\cos h)/h$ |
|---:|---:|---:|
| $0.1$ | $0.998334$ | $0.049958$ |
| $0.01$ | $0.999983$ | $0.005000$ |
| $0.001$ | $1.000000$（约） | $0.000500$ |

这两个极限是接下来六种三角函数导数的共同基础。

## Theorem — Derivatives of Sine and Cosine

For every $x\in\mathbb R$, with angles measured in radians,

$$\boxed{\frac{d}{dx}\sin x=\cos x,\qquad\frac{d}{dx}\cos x=-\sin x.}$$

### Proof — Sine Function

By the definition of the derivative and the sine addition formula,

$$\begin{aligned}
D_x(\sin x)&=\lim_{h\to0}\frac{\sin(x+h)-\sin x}{h}\\
&=\lim_{h\to0}\frac{\sin x\cos h+\cos x\sin h-\sin x}{h}\\
&=\sin x\lim_{h\to0}\frac{\cos h-1}{h}+\cos x\lim_{h\to0}\frac{\sin h}{h}\\
&=\sin x\cdot0+\cos x\cdot1\\
&=\cos x.\qquad\square
\end{aligned}$$

### Proof — Cosine Function

Using the cosine addition formula,

$$\cos(x+h)=\cos x\cos h-\sin x\sin h.$$

Therefore,

$$\begin{aligned}
D_x(\cos x)&=\lim_{h\to0}\frac{\cos(x+h)-\cos x}{h}\\
&=\cos x\lim_{h\to0}\frac{\cos h-1}{h}-\sin x\lim_{h\to0}\frac{\sin h}{h}\\
&=\cos x\cdot0-\sin x\cdot1\\
&=-\sin x.\qquad\square
\end{aligned}$$

注意，这两个证明使用了同样的两个极限。区别只来自三角加法公式中对两个坐标的不同组合。

## Why Does the Derivative Look Like a Rotated Position?

回到单位圆。点的两个坐标为

$$P(x)=(\cos x,\sin x).$$

我们刚才证明，它们相对于角度 $x$ 的变化率分别为 $-\sin x$ 与 $\cos x$。把两个变化率放在一起：

$$P'(x)=(-\sin x,\cos x).$$

这里 $P'$ 是对两个坐标分别求导得到的速度向量。它正好等于将原位置向量逆时针旋转 $90^\circ$ 的结果。

如果学过 Dot Product，可以用一个简单的计算验证它们垂直：

$$P(x)\cdot P'(x)=-\cos x\sin x+\sin x\cos x=0.$$

所以点的运动方向始终沿圆的切线，而不是沿半径。与此同时，

$$\|P'(x)\|=\sqrt{\sin^2x+\cos^2x}=1.$$

这一结果与单位圆上每增加一弧度就经过一个单位弧长完全一致。

现在我们能够更深入地理解 $\cos x$ 为什么是 $\sin x$ 的导数：它是这个切向速度的竖直分量。而 $-\sin x$ 则是切向速度的水平分量。

两条求导公式其实描述的是同一个转动过程。

## Why Must the Angle Be in Radians?

计算器可以选择 Degree Mode 或 Radian Mode。为什么数学中的公式 $(\sin x)'=\cos x$ 默认只适用于弧度？

因为我们最初使用的极限 $\sin h/h\to1$ 与单位圆弧长的定义有关。在单位圆上，弧度的数值恰好等于对应的弧长；角度的数值如果采用度，就不再具有这个关系。

假设 $S(d)$ 表示以度为单位的正弦函数，即

$$S(d)=\sin\left(\frac{\pi d}{180}\right).$$

利用 Chain Rule，或直接在差商中作变量替换，可得

$$S'(d)=\frac{\pi}{180}\cos\left(\frac{\pi d}{180}\right).$$

例如在 $d=0$ 时，每增加一度，正弦值的局部变化率只有 $\pi/180\approx0.01745$，而非 $1$。

可见，导数的数值不仅取决于函数的形状，也取决于输入的度量单位。这与每米、每厘米的变化率在数值上不同是同一个道理。

## Four More Functions, No More Fundamental Limits

我们已经证明了 Sine 和 Cosine 的导数。剩下四个三角函数并不是全新的数学对象，它们由这两个函数通过商或倒数构成。因此只要利用上一节点的 Quotient Rule 和 Reciprocal Rule，就能推导所有公式。

### Tangent and Cotangent

对于 $\cos x\ne0$，

$$\tan x=\frac{\sin x}{\cos x}.$$

由 Quotient Rule，

$$\begin{aligned}
(\tan x)'&=\frac{\cos x\cos x-\sin x(-\sin x)}{\cos^2x}\\
&=\frac{\cos^2x+\sin^2x}{\cos^2x}\\
&=\boxed{\sec^2x}.
\end{aligned}$$

对于 $\sin x\ne0$，同理，

$$\begin{aligned}
(\cot x)'&=\left(\frac{\cos x}{\sin x}\right)'\\
&=\frac{-\sin^2x-\cos^2x}{\sin^2x}\\
&=\boxed{-\csc^2x}.
\end{aligned}$$

这两个分子最终都变成了常数，因为单位圆上的恒等式 $\sin^2x+\cos^2x=1$。

### Secant and Cosecant

对于 $\cos x\ne0$，

$$\begin{aligned}
(\sec x)'&=\left(\frac1{\cos x}\right)'\\
&=-\frac{-\sin x}{\cos^2x}\\
&=\frac1{\cos x}\cdot\frac{\sin x}{\cos x}\\
&=\boxed{\sec x\tan x}.
\end{aligned}$$

对于 $\sin x\ne0$，

$$\begin{aligned}
(\csc x)'&=\left(\frac1{\sin x}\right)'\\
&=-\frac{\cos x}{\sin^2x}\\
&=\boxed{-\csc x\cot x}.
\end{aligned}$$

所有公式都可以追溯到两种基本函数：

```text
 sin x ──── derivative definition ────→ cos x
 cos x ──── derivative definition ────→ -sin x
     │
     ├── quotient ──────→ tan x, cot x
     └── reciprocal ───→ sec x, csc x
```

## Theorem — Trigonometric Derivatives

The six trigonometric functions are differentiable at every point of their respective real domains, and their derivatives are given by the following table (angles in radians, $k\in\mathbb Z$).

| Function | Derivative | Domain |
|---|---|---|
| $\sin x$ | $\cos x$ | $\mathbb R$ |
| $\cos x$ | $-\sin x$ | $\mathbb R$ |
| $\tan x$ | $\sec^2x$ | $x\ne\pi/2+k\pi$ |
| $\cot x$ | $-\csc^2x$ | $x\ne k\pi$ |
| $\sec x$ | $\sec x\tan x$ | $x\ne\pi/2+k\pi$ |
| $\csc x$ | $-\csc x\cot x$ | $x\ne k\pi$ |

一个有用的记忆方法，是先记住 $\sin$ 与 $\cos$ 的两个基本公式，再根据定义重建其余四个，而不是把六条结果当作彼此无关的事实。

## Combining Trigonometric Functions

讲义中的第一个例子为

$$y=\tan x\sec x.$$

它是两个三角函数的乘积，因此先识别整体结构，再分别求导：

$$\begin{aligned}
y'&=(\tan x)'\sec x+\tan x(\sec x)'\\
&=\sec^2x\sec x+\tan x\sec x\tan x\\
&=\boxed{\sec^3x+\sec x\tan^2x}.
\end{aligned}$$

由于 $\tan^2x=\sec^2x-1$，也可写成 $2\sec^3x-\sec x$。两者在原函数定义域 $\cos x\ne0$ 上完全等价。

另一个例子为

$$y=\frac{1-\cos x}{x},\qquad x\ne0.$$

由 Quotient Rule，

$$\begin{aligned}
y'&=\frac{(1-\cos x)'x-(1-\cos x)(x)'}{x^2}\\
&=\frac{x\sin x-(1-\cos x)}{x^2}\\
&=\boxed{\frac{x\sin x+\cos x-1}{x^2}}.
\end{aligned}$$

这个公式不能直接用于 $x=0$，因为原函数在该点没有定义。不过我们已经知道 $(1-\cos x)/x\to0$，所以可以通过增加 $f(0)=0$ 将它连续地延拓到原点。

延拓后的函数是否可导？必须使用定义：

$$f'(0)=\lim_{h\to0}\frac{(1-\cos h)/h-0}{h}=\lim_{h\to0}\frac{1-\cos h}{h^2}=\frac12.$$

这也正好把三角函数的基本极限与 Differentiability of Piecewise Functions 联系起来。

## A Bounded Function Can Have an Unbounded Derivative

从 $\sin x$ 与 $\cos x$ 的图像来看，它们的函数值和变化率都被限制在 $[-1,1]$ 之中。那么，三角函数是否总具有这样的性质？

首先考察 $\tan x$。在它的定义域内，

$$\frac{d}{dx}\tan x=\frac1{\cos^2x}>0.$$

当 $x$ 从左侧接近 $\pi/2$ 时，$\cos x\to0$，因此其斜率不断增大。它在每个连续的定义域区间上递增，但不能跨越不连续点宣称它在整个定义域上递增。

对于正弦函数本身，我们也可以改变其输入尺度。令 $F(x)=\sin(kx)$，其中 $k>0$。由 Chain Rule（后续节点将系统证明），

$$F'(x)=k\cos(kx).$$

所有这些函数的值域都是 $[-1,1]$，但它们在原点处的斜率分别是 $k$。取越来越大的 $k$，斜率就能任意大。

| Function | Range | Period | Slope at $0$ |
|---|---|---|---:|
| $\sin x$ | $[-1,1]$ | $2\pi$ | $1$ |
| $\sin(2x)$ | $[-1,1]$ | $\pi$ | $2$ |
| $\sin(10x)$ | $[-1,1]$ | $\pi/5$ | $10$ |

更进一步，连续的函数 $f(x)=x\sin(1/x^2)$（$x\ne0$，并定义 $f(0)=0$）在零点附近函数值有界，但在非零点的导数为

$$f'(x)=\sin(1/x^2)-\frac{2}{x^2}\cos(1/x^2).$$

沿着 $x_n=1/\sqrt{2n\pi}$ 逼近零点，$f'(x_n)=-4n\pi\to-\infty$。这个例子表明，即使函数值越来越接近零，其局部变化率也可能没有界限。

三角函数不仅是周期现象的数学语言，还让我们看见了数值大小、变化幅度与变化速度之间的区别。而在 Higher-Order Derivatives 中，我们会进一步发现：不断对正弦和余弦求导，会得到一个有规律的四步循环。
