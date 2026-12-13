# First Important Limit

*第一重要极限 · MTH026 / §2.5*

**Node ID:** `mth026-first-important-limit`

一台相机距离拍摄对象很远，为什么只要稍稍转动镜头，画面中的目标就可能移动很远？

把镜头简化成一个旋转的方向，设它转动的角度为 $x$ 弧度，目标平面垂直于原来的视线，距离为 $D$。视线在平面上的交点将移动 $D\tan x$。当角度很小时，我们通常近似认为移动距离等于 $Dx$。

这隐含着一个数学判断：$\tan x$ 与 $x$ 在原点附近几乎一样大。它们当然都趋于零，但两个趋于零的量未必具有相同大小。

要让这种近似可靠，我们真正需要研究的是它们的比值。

## The Question Hidden in 0/0

先观察 $\sin x$ 与 $x$ 的关系（角度用弧度）：

| $x$ | $\sin x$ | $\sin x/x$ |
|---:|---:|---:|
| $0.5$ | $0.47942554$ | $0.95885108$ |
| $0.1$ | $0.09983342$ | $0.99833417$ |
| $0.01$ | $0.00999983$ | $0.99998333$ |
| $-0.01$ | $-0.00999983$ | $0.99998333$ |

比值似乎越来越接近 $1$。然而，有限张数表不能证明极限。

**Theorem — First Important Limit**

When angles are measured in radians,

$$\boxed{\lim_{x\to0}\frac{\sin x}{x}=1.}$$

The following special trigonometric limit also holds:

$$\boxed{\lim_{x\to0}\frac{1-\cos x}{x}=0.}$$

第一式告诉我们，正弦值不仅趋于零，而且与角度以相同的尺度趋于零；第二式则意味着余弦与 $1$ 的差比角度还要小。

## Why the Ratio Must Be One

在证明三角函数直接代入时，我们曾利用弧长给正弦值建立上界。现在要得到比值的极限，仅有上界不够，还需要一个也能趋向 $1$ 的下界。

取 $0<x<\pi/2$，在单位圆上令

$$O=(0,0),\quad A=(1,0),\quad P=(\cos x,\sin x).$$

延长射线 $OP$，让它与单位圆在 $A$ 点的竖直切线相交于 $T=(1,\tan x)$。

```text
       y
       ↑                      T •
       │                       ╱│
       │                      ╱ │
       │                 P •╱  │
       │                  ╱  ╲ │
       │                 ╱    ╲│
       │               x╱      │
       O───────────────────────A──→ x-axis
```

*示意：内接三角形 $OAP$、扇形 $OAP$、外接三角形 $OAT$ 依次包含。弧 $AP$ 不是直线。*

三个区域具有非常容易计算的面积：

- 内接三角形：底 $OA=1$，高 $\sin x$，面积 $\frac12\sin x$。
- 扇形：半径 $1$，圆心角 $x$ 弧度，面积 $\frac12 x$。
- 外接三角形：底 $OA=1$，高 $\tan x$，面积 $\frac12\tan x$。

由区域的包含关系，

$$\frac12\sin x<\frac12x<\frac12\tan x.$$

即

$$\sin x<x<\frac{\sin x}{\cos x}.$$

现在我们需要控制的不是 $\sin x$，而是 $\sin x/x$。由于此处 $x,\sin x,\cos x$ 都为正，可以安全地整理为

$$\boxed{\cos x<\frac{\sin x}{x}<1.}$$

上界始终为 $1$，下界 $\cos x$ 则随着 $x\to0^+$ 越来越接近 $1$。根据 Squeeze Theorem，

$$\lim_{x\to0^+}\frac{\sin x}{x}=1.$$

负方向怎么办？利用正弦的奇性：

$$\frac{\sin(-x)}{-x}=\frac{\sin x}{x}.$$

比值是偶函数，所以左极限与右极限相等。最终得到

$$\lim_{x\to0}\frac{\sin x}{x}=1.\qquad\square$$

整个证明没有借用导数、Taylor Series 或 L'Hôpital's Rule。后续正弦函数的导数恰恰需要这一极限来建立；如果现在反过来用导数证明它，就可能形成循环论证。

## Why Radians Matter

面积公式 $\frac12x$ 中的 $x$ 必须是弧度。如果角度数值 $d$ 采用度数，那么弧度值为 $\pi d/180$。

因此把 $\sin(d^\circ)$ 除以度数的数值 $d$，会得到

$$\lim_{d\to0}\frac{\sin(d^\circ)}{d}=\frac{\pi}{180}\lim_{d\to0}\frac{\sin(\pi d/180)}{\pi d/180}=\frac{\pi}{180}.$$

极限常数发生变化，不是几何规律变了，而是我们用不同单位描述同一个角度。

## How Small Is the Change in Cosine?

考虑第二个式子：$1-\cos x$。直接把它除以 $x$ 仍然得到 $0/0$，但恒等式可以把它与刚才的正弦比值联系起来。

$$1-\cos^2x=\sin^2x.$$

所以在原点的去心邻域内，

$$\begin{aligned}
\frac{1-\cos x}{x}
&=\frac{(1-\cos x)(1+\cos x)}{x(1+\cos x)}\\
&=\frac{\sin x}{x}\cdot\frac{\sin x}{1+\cos x}.
\end{aligned}$$

取极限，前一个因子趋于 $1$，后一个因子趋于 $0/2=0$：

$$\lim_{x\to0}\frac{1-\cos x}{x}=0.$$

但这还没有完全说明余弦变化的尺度。如果把分母换成 $x^2$，情况就变了：

$$\begin{aligned}
\lim_{x\to0}\frac{1-\cos x}{x^2}
&=\lim_{x\to0}\left(\frac{\sin x}{x}\right)^2\frac1{1+\cos x}\\
&=\frac12.
\end{aligned}$$

这说明 $1-\cos x$ 的自然尺度不是 $x$，而是 $x^2$。回想单位圆，靠近 $A=(1,0)$ 时，点的纵坐标改变约 $x$，横坐标减少约 $x^2/2$。同样一次转动，在两个方向上的变化有不同的数量级。

正切也可以由第一重要极限得到：

$$\lim_{x\to0}\frac{\tan x}{x}=\lim_{x\to0}\frac{\sin x}{x}\frac1{\cos x}=1.$$

这解释了开头相机模型里的小角度近似。

用 Asymptotic Equivalence（渐近等价）记号，可将三个核心尺度写成

$$\sin x\sim x,\quad \tan x\sim x,\quad 1-\cos x\sim\frac{x^2}{2}\qquad(x\to0).$$

这里 $f\sim g$ 的意思是 $f/g\to1$，并不表示它们在非零点完全相等。

## Finding the Angle Inside the Expression

在实际计算中，最重要的不是看见 $\sin$ 就把它换成 $x$，而是找到正弦函数真正的输入。

例如

$$\lim_{x\to0}\frac{\sin3x}{x}=3\lim_{x\to0}\frac{\sin3x}{3x}=3.$$

令 $u=3x$，则 $u\to0$，第一重要极限适用于 $\sin u/u$。额外的系数 $3$ 来自角度的缩放。

同样，

$$\begin{aligned}
\lim_{x\to0}\frac{\sin4x}{\tan x}
&=4\lim_{x\to0}\frac{\sin4x}{4x}\frac{x}{\sin x}\cos x\\
&=4\cdot1\cdot1\cdot1=4.
\end{aligned}$$

若是余弦的二阶变化：

$$\lim_{x\to0}\frac{1-\cos3x}{x^2}=9\lim_{x\to0}\frac{1-\cos3x}{(3x)^2}=\frac92.$$

三倍角度导致九倍的二阶变化，而不是三倍。

这里有一个值得警惕的变式：

$$\lim_{x\to0}\frac{\sin x-x}{x^3}.$$

我们不能仅用 $\sin x\sim x$ 将分子写成 $0$，因为此题研究的正是两个几乎相等的量相减后剩下的误差。渐近等价通常适合乘除，不可在发生主要项抵消的加减中随意替换。这个三阶极限需要更精细的估计，留给后续微积分。

## When the Angle Does Not Tend to Zero

第一重要极限的前提是角度趋于零。若考察 $x\cos(1/x)$，内部角度反而越来越大，不能套用小角度近似。

但这不代表无计可施。由于 $|\cos(1/x)|\le1$，

$$-|x|\le x\cos(1/x)\le |x|.$$

夹逼定理直接给出极限 $0$。我们不必知道振荡本身的极限，只需要知道它的幅度。

这两类问题展示了同一个思想的不同用法：当角度趋零，我们利用几何关系控制比值；当角度剧烈振荡，我们利用函数值范围控制幅度。寻找真正需要控制的量，比记住一张极限公式表更重要。

---

*课程依据：MTH026_Public_Slides_2026-3.pdf，PDF pp. 27–36。采用等价的内接三角形–扇形–外接三角形几何证明。*
