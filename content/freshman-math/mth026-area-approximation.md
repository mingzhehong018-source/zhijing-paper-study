# Area by Approximation

*通过逼近求面积*  
Node ID: `mth026-area-approximation`

**当一个整体无法直接测量时，我们可以用两组容易计算的近似量，把它夹在一个越来越窄的范围内。**

想象你要从一张带比例尺的地图上估算一块边界弯曲的湿地面积。把地图覆盖上方格，完全位于湿地内的格子给出面积下界，把所有与湿地相交的格子都算进去则给出上界。方格越细，边界附近那些不确定的格子通常就越小；对本节研究的规则曲边区域，这两个面积估计可以收敛到同一个数。

我们很早就会计算规则几何图形的面积。但对于边界弯曲的区域，面积究竟应该怎样计算，甚至怎样定义？

考虑曲线 $y=x^2$，以及它在 $0\le x\le2$ 之间与 $x$ 轴围成的区域。

它不像长方形那样拥有恒定的高度，也不像三角形那样拥有一条笔直的斜边。用左端高度计算，得到 $2\times0=0$；用右端高度计算，得到 $2\times4=8$。真实面积显然介于两者之间。

与其直接猜测曲线下面的面积，不如尝试建立一对不断靠近它的数值：一个一定不会超过真实面积，另一个一定不会小于真实面积。

## The Idea of Inscribed and Circumscribed Polygons

古典几何中的 exhaustion method（穷竭法）已经体现了这种思想。以单位圆为例，在圆内部画正方形、正八边形、正十六边形……边数越多，多边形与圆的边界就越接近。因为我们知道怎样计算多边形的面积，便可以通过这些已知的面积逼近原本未知的面积。

对于单位圆内接正 $m$ 边形，把圆心与每个顶点相连，可以得到 $m$ 个全等三角形。每个三角形的两条边长均为 1，夹角为 $2\pi/m$，所以内接多边形的面积为

$$
P_m=\frac m2\sin\frac{2\pi}{m}.
$$

利用之前学过的极限 $\lim_{t\to0}\sin t/t=1$，可得

$$
P_m=\pi\frac{\sin(2\pi/m)}{2\pi/m}\longrightarrow\pi.
$$

也可以用外切正 $m$ 边形从外侧逼近：其面积为 $Q_m=m\tan(\pi/m)$（由每个三角形的高为 1、底为 $2\tan(\pi/m)$ 得到）。因此 $Q_m\to\pi$，内外两侧的面积趋于同一个数。这与熟悉的单位圆面积一致。

真正值得继承的并不是多边形的具体形状，而是这种由简单区域组成复杂区域、并且让逼近误差逐渐消失的方法。

对函数图像而言，最容易构造的简单区域是长方形。

## Dividing a Curved Region into Strips

回到 $f(x)=x^2$ 在 $[0,2]$ 上的区域 $R$。

先将横轴上的区间等分成 $n$ 份，每一份的宽度为

$$
\Delta x=\frac2n.
$$

这些分割点依次为

$$
x_0=0,\quad x_1=\frac2n,\quad x_2=\frac4n,\quad\ldots,\quad x_i=\frac{2i}{n},\quad\ldots,\quad x_n=2.
$$

其中第 $i$ 个小区间是 $[x_{i-1},x_i]$，而不是 $[x_i,x_{i+1}]$。这使得 $i$ 从 1 到 $n$ 时，恰好遍历全部 $n$ 个小区间。

**Equal Partition.** An equal partition divides an interval $[a,b]$ into $n$ subintervals of the same width

$$
\Delta x=\frac{b-a}{n},\qquad x_i=a+i\Delta x\quad(i=0,1,\dots,n).
$$

接下来，为每个小区间构造一个长方形。由于 $x^2$ 在 $[0,2]$ 上递增，左端点高度 $f(x_{i-1})$ 一定不会超过该区间内曲线的高度；右端点高度 $f(x_i)$ 一定不会低于曲线的高度。

```text
 one strip of an increasing curve

 f(xᵢ)     ┌──────────────●  right endpoint
           │            ╱ │
           │         ╱    │  additional height
 f(xᵢ₋₁)   ●──────────────┤
           │              │
           │  inscribed   │
           │  rectangle   │
           │              │
       0   └──────────────┘──── x
          xᵢ₋₁            xᵢ
              ←  Δx  →
```

图中下方长方形完全位于曲线以下；整个外接长方形则覆盖该条曲线下方的区域。两者高度之差是 $f(x_i)-f(x_{i-1})$。

因此，内接矩形（Inscribed Rectangles）的面积和 $L_n$ 与外接矩形（Circumscribed Rectangles）的面积和 $U_n$ 满足

$$
L_n\le A(R)\le U_n.
$$

这里 $A(R)$ 暂且表示我们希望确定的面积。只要能证明 $L_n$ 和 $U_n$ 趋于同一个值，就能让它成为面积的精确定义，并与有限多边形的面积比较相容。

## From Rectangles to Sigma Notation

在第 $i$ 个小区间中，内接矩形的面积为

$$
f(x_{i-1})\Delta x=\left(\frac{2(i-1)}n\right)^2\frac2n=\frac8{n^3}(i-1)^2.
$$

将 $n$ 个矩形的面积相加，就得到

$$
L_n=\frac8{n^3}\left[0^2+1^2+\cdots+(n-1)^2\right].
$$

为了更方便地表达这种重复累加，数学中使用 Sigma Notation（求和符号）。

**Definition — Sigma Notation**

For integers $p\le q$ and a sequence of terms $a_i$,

$$
\sum_{i=p}^{q}a_i=a_p+a_{p+1}+\cdots+a_q.
$$

例如 $\sum_{i=2}^4 i^2=4+9+16$，而 $\sum_{i=1}^n c=nc$（$c$ 为常数）。指标 $i$ 只是逐项计数的名称，改成 $j$ 不会改变求和结果。

**Theorem — Linearity of Sigma**

For sequences $a_i,b_i$ and constants $\alpha,\beta$,

$$
\sum_{i=1}^n(\alpha a_i+\beta b_i)=\alpha\sum_{i=1}^n a_i+\beta\sum_{i=1}^n b_i.
$$

这是有限次加法的分配律，因此无需先求出每一项便可以提取公共系数。

我们的内接面积可以简写成

$$
L_n=\frac8{n^3}\sum_{i=1}^n(i-1)^2=\frac8{n^3}\sum_{j=0}^{n-1}j^2.
$$

但如何在不逐个相加的情况下计算任意多个平方数？这里需要一个常见的有限求和公式：

$$
\sum_{j=1}^{m}j=\frac{m(m+1)}2,\qquad
\sum_{j=1}^{m}j^2=\frac{m(m+1)(2m+1)}6,\qquad
\sum_{j=1}^{m}j^3=\left[\frac{m(m+1)}2\right]^2.
$$

平方和公式并非只能背诵。注意

$$
(j+1)^3-j^3=3j^2+3j+1.
$$

让 $j$ 从 1 到 $m$，将等式两边相加，左边相邻立方项依次消去（Telescoping）：

$$
(m+1)^3-1=3\sum_{j=1}^m j^2+3\frac{m(m+1)}2+m.
$$

移项并化简即得

$$
\sum_{j=1}^m j^2=\frac{m(m+1)(2m+1)}6.
$$

这样，我们就能在 $n$ 仍然是一个变量时计算整个面积和，而不是只对某个具体的 $n$ 作数值计算。

## An Exact Number from Inexact Rectangles

取 $m=n-1$，平方和公式给出

$$
\begin{aligned}
L_n&=\frac8{n^3}\frac{(n-1)n(2n-1)}6\\
&=\frac8{6n^3}(2n^3-3n^2+n)\\
&=\frac83-\frac4n+\frac4{3n^2}.
\end{aligned}
$$

因此

$$
\lim_{n\to\infty}L_n=\frac83.
$$

这说明内接矩形的总面积趋于 $8/3$。但到目前为止，还存在一个逻辑上的缺口：我们如何知道矩形与曲线之间没有始终留下某一块无法被填补的面积？

为此，我们需要外接面积。

$$
\begin{aligned}
U_n&=\sum_{i=1}^n f(x_i)\Delta x\\
&=\frac8{n^3}\sum_{i=1}^n i^2\\
&=\frac8{n^3}\frac{n(n+1)(2n+1)}6\\
&=\frac83+\frac4n+\frac4{3n^2}.
\end{aligned}
$$

于是 $\lim_{n\to\infty}U_n=8/3$。内外两侧指向同一个值，通过 Squeeze Theorem，我们得到面积

$$
\boxed{A(R)=\frac83.}
$$

| Number of strips $n$ | Inscribed area $L_n$ | Circumscribed area $U_n$ | Width of the uncertainty interval |
|---:|---:|---:|---:|
| 2 | 1.0000 | 5.0000 | 4.0000 |
| 4 | 1.7500 | 3.7500 | 2.0000 |
| 8 | 2.1875 | 3.1875 | 1.0000 |
| 16 | 2.4219 | 2.9219 | 0.5000 |
| 100 | 2.6268 | 2.7068 | 0.0800 |
| $n\to\infty$ | $8/3$ | $8/3$ | 0 |

虽然有限次矩形逼近始终没有精确复现曲线形状，但它们所确定的面积范围可以任意小。精确值并不是某一个特别精细的近似值，而是整个逼近过程共同指向的 Limit。

## Why Does the Error Disappear?

前面的计算依赖平方和公式。不过，如果我们只想知道逼近误差是否趋于零，是否还需要进行如此多的计算？

再次观察一个小区间中的内外矩形。它们的面积之差为

$$
[f(x_i)-f(x_{i-1})]\Delta x.
$$

将所有这样的差相加：

$$
\begin{aligned}
U_n-L_n
&=\Delta x\sum_{i=1}^n[f(x_i)-f(x_{i-1})]\\
&=\Delta x[f(x_n)-f(x_0)]\\
&=\frac2n(4-0)=\frac8n.
\end{aligned}
$$

所有中间点的高度都相互抵消了。误差只取决于整个区间的高度变化与矩形宽度。

对于任意在 $[a,b]$ 上单调递增的函数，同样的等距构造都有

$$
U_n-L_n=\frac{b-a}{n}[f(b)-f(a)].
$$

只要端点值是有限的，这个差就会趋于零。对本节非负函数的面积问题，我们可以据此给出可控制的精度。

例如，想让 $y=x^2$ 在 $[0,2]$ 上的面积上下界相差不到 $0.01$，只需保证

$$
\frac8n<0.01\quad\Longleftrightarrow\quad n>800.
$$

取 801 个等宽小区间就已经足够。这一结论在不知道精确面积的情况下也能得到。

如果选择上下界的中点作为估计值，则误差不会超过区间宽度的一半：

$$
\left|\frac{L_n+U_n}2-A(R)\right|\le\frac{U_n-L_n}2=\frac4n.
$$

这展示了逼近的一项重要能力：我们不仅可以得到一个近似答案，还可以在计算之前知道这个答案最多可能偏离真实值多少。

## What Happens When the Curve Is Not Increasing?

前面的例子恰好是一条递增曲线。因此每段的最低点在左端，最高点在右端。

但是如果函数先上升、再下降，左端矩形未必永远位于曲线下方。比如 $f(x)=1-x^2$ 在 $[-1,1]$ 上，左半段递增，右半段递减。用同一种端点选择，得到的矩形可能在一部分区间内偏小，在另一部分区间内偏大。

这说明“选左端”并不是面积定义的本质。真正的核心是：当每一小段都足够窄时，局部高度的选择会不会变得无关紧要？

下一篇 The Definite Integral 将把这个问题推广到不等宽分割、任意取样点以及更一般的函数。届时，我们不再需要依赖某一种固定的矩形构造，而会直接研究所有合理的逼近是否具有一个共同的极限。

