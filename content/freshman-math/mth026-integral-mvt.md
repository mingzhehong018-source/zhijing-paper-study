# Mean Value Theorem for Integrals

积分中值定理 · MTH026 / Integration

Node ID: `mth026-integral-mvt`

导航软件显示，你在过去一小时内行驶了 70 公里。

这意味着平均速度为 70 km/h（假设沿同一方向行驶）。但车速可能一直在变化：有时因为红灯减速，有时又在快速路上加速。

那么，是否可以断定在这一个小时中的某一时刻，车速恰好达到过 70 km/h？

如果速度随时间连续变化，这个结论必然成立。这里的重点不是车辆恰好经过了什么地点，而是一个关于连续函数的普遍事实：**连续变化的量一定能够在区间中某处取到自己的平均值。**

## The Statement

回顾上一节的 Average Value of a Function。对区间 $[a,b]$ 上的可积函数 $f$，其中 $a<b$，定义

$$f_{\mathrm{avg}}=\frac1{b-a}\int_a^b f(t)dt.$$

平均值是整个区间的累积信息，而 $f(c)$ 是某一个点的局部信息。这两个对象原本没有理由相等。

Mean Value Theorem for Integrals 建立了它们之间的联系。

**Theorem — Mean Value Theorem for Integrals**

If $f$ is continuous on $[a,b]$, where $a<b$, then there exists at least one $c\in(a,b)$ such that

$$\boxed{f(c)=\frac1{b-a}\int_a^b f(t)\,dt.}$$

Equivalently,

$$\boxed{\int_a^b f(t)\,dt=f(c)(b-a).}$$

讲义将结论表述为 $c\in[a,b]$；其基于微分中值定理的证明实际上保证至少一个满足条件的 $c$ 位于开区间 $(a,b)$ 中。

如果 $f$ 为非负函数，这个定理告诉我们：一定能够从曲线上选取一个实际出现的高度 $f(c)$，构造一个与曲线下方区域等面积的矩形，矩形宽度为 $b-a$。

如果 $f$ 有正有负，等式依然成立，只是这里应当理解为 Signed Area（有向面积），不能把负贡献改成正贡献。

定理中最值得关注的词是 *there exists*。它保证这样的点存在，但没有告诉我们具体位置，也没有承诺它是唯一的。

## How a Theorem About Derivatives Becomes a Theorem About Integrals

证明的思路可以从刚才的行车问题中找到。

假设速度函数为 $v(t)$，位置函数为 $s(t)$。如果 $s'(t)=v(t)$，那么

$$\frac1{b-a}\int_a^b v(t)dt=\frac{s(b)-s(a)}{b-a}.$$

左边是速度的积分平均值，右边是位置曲线的 Secant Slope（割线斜率）。

我们以前学过的 Mean Value Theorem for Derivatives 告诉我们，如果 $s$ 在 $[a,b]$ 上连续并且在 $(a,b)$ 上可微，那么至少存在一个 $c\in(a,b)$，使得

$$s'(c)=\frac{s(b)-s(a)}{b-a}.$$

代入 $s'(c)=v(c)$ 就得到

$$v(c)=\frac1{b-a}\int_a^b v(t)dt.$$

但对于一个任意的连续函数 $f$，我们不一定已经知道一个像位置函数那样的原函数。是否需要先求出原函数，再应用微分中值定理？

不需要。First Fundamental Theorem of Calculus 给了我们直接构造它的方法。

### Proof via the Fundamental Theorem of Calculus

**Given:** $f$ is continuous on $[a,b]$, $a<b$.

**Goal:** Find the existence of a point $c\in(a,b)$ such that

$$f(c)=\frac1{b-a}\int_a^b f(t)dt.$$

**Construction:** 定义 Accumulation Function

$$G(x)=\int_a^x f(t)dt,\qquad x\in[a,b].$$

为什么选择这个函数？因为我们希望把积分变成某个函数的端点差，同时把 integrand 变成这个函数的导数。$G$ 正好具有这两个性质：

$$G(b)-G(a)=\int_a^b f(t)dt,$$

并且由 FFTC，

$$G'(x)=f(x),\qquad x\in(a,b).$$

还需要核对微分 MVT 的假设。连续的 $f$ 在闭区间上有界，设 $|f(t)|\leq K$，于是

$$|G(x)-G(y)|=\left|\int_y^x f(t)dt\right|\leq K|x-y|.$$

因此 $G$ 在 $[a,b]$ 上连续；由 FFTC，$G$ 在 $(a,b)$ 上可微。

现在可以使用 Mean Value Theorem for Derivatives：存在 $c\in(a,b)$，使得

$$G'(c)=\frac{G(b)-G(a)}{b-a}.$$

将 $G'(c)=f(c)$、$G(a)=0$ 以及 $G(b)=\int_a^b f(t)dt$ 代入，得到

$$f(c)=\frac1{b-a}\int_a^b f(t)dt.\qquad\square$$

整个证明不需要计算任何具体的原函数。

这里真正有创造力的步骤是构造 $G$：它将原本关于积分平均值的命题，转化为一个已经解决过的关于割线和切线斜率的命题。

## Another Way to See the Existence

还可以完全从函数值的角度理解定理，不必先引入原函数。

由于 $f$ 在 $[a,b]$ 上连续，由 Extreme Value Theorem，存在最小值 $m$ 和最大值 $M$，并有

$$m\leq f(x)\leq M.$$

对不等式积分并除以 $b-a>0$，得到

$$m\leq f_{\mathrm{avg}}\leq M.$$

接下来，Intermediate Value Theorem 保证连续函数能够取到最小值与最大值之间的所有数。因此，它必然取到 $f_{\mathrm{avg}}$。

这已经证明了存在某个 $c\in[a,b]$。为什么也可以保证有内点？

若 $f$ 为常数，区间内所有点都满足要求。若 $f$ 非常数，则有一个点的函数值严格大于 $m$，另一个点的函数值严格小于 $M$。由连续性，这两个严格不等式分别在一小段具有正长度的区间上保持成立。因而

$$\int_a^b(f(t)-m)dt>0,\qquad \int_a^b(M-f(t))dt>0.$$

所以 $m<f_{\mathrm{avg}}<M$，再使用 IVT 就能在取得最小值与最大值的两个点之间找到所需的 $c$，而它必定在 $(a,b)$ 内。

两种证明使用了不同的视角：第一种从累积量的变化率出发，建立与微分 MVT 的联系；第二种从连续函数不能跳过中间值出发，解释为什么平均高度会在曲线上出现。

## Example — One Average Value, More Than One Point

对于函数

$$f(x)=x^2,\qquad x\in[-3,3],$$

求满足积分中值定理的所有 $c$。

先计算平均值。区间长度为 6，因此

$$\begin{aligned}f_{\mathrm{avg}}&=\frac16\int_{-3}^{3}x^2dx\\&=\frac16\left[\frac{x^3}3\right]_{-3}^3\\&=\frac16(9-(-9))\\&=3.\end{aligned}$$

然后求解方程

$$f(c)=3\quad\Longleftrightarrow\quad c^2=3.$$

所以

$$\boxed{c=-\sqrt3\quad\text{or}\quad c=\sqrt3.}$$

两点均在原区间内部，都满足定理。

```text
 y
 9 | ●                         ●
   |  ╲                       ╱
   |    ╲                   ╱
 3 |-------×---------------×-------  y = average value
   |         ╲___________╱
 0 +------------●------------------ x
    -3    -√3   0       √3    3
```

曲线与平均高度线有两个交点。任意选择其中一个，得到的矩形高度都等于 3，总有向面积均为 $3\times6=18$。

而区间的中点是 0，函数值为 0。它并不是中值定理所保证的点。这里的 Mean Value 指的是函数的平均高度，而不是自变量的中点。

如果 $f$ 在区间上严格单调，满足条件的点只能有一个：否则 $f(c_1)=f(c_2)$ 与严格单调性矛盾。但对于不单调的函数，可能有多个甚至无穷多个这样的点。例如常数函数的每一点都满足要求。

## Why Continuity Matters

设想一台开关控制的机器，功率只可能取 0 和 2 kW，在两个状态之间理想化地瞬间切换。它前半小时关闭，后半小时开启。

以小时为时间单位，定义

$$f(t)=\begin{cases}0,&0\leq t<1/2,\\2,&1/2\leq t\leq1.\end{cases}$$

它只有一个跳跃间断点，所以仍然 Riemann integrable。平均值是

$$f_{\mathrm{avg}}=\int_0^1 f(t)dt=0\cdot\frac12+2\cdot\frac12=1.$$

然而，原函数的取值集合只有 $\{0,2\}$。无论如何选择 $c\in[0,1]$，都不可能有 $f(c)=1$。

这正是定理无法保证结论的情形。平均值可以存在，却不一定是函数实际取得的一个值。连续性提供了从较小值过渡到较大值时不能跳过中间值的保证。

注意，这并不意味着所有不连续函数都不能取到平均值。例如只在一个点改变一个常数函数的值，平均值仍可在其他点取得。连续性在本定理中是 Sufficient Condition（充分条件），而不是取到平均值的必要条件。

## A Theorem That Gives Information Without Computing an Integral

有时，我们不关心具体积分是多少，而关心它对应于什么样的平均高度。

例如

$$I=\int_0^1e^{-x^2}dx.$$

这个 integrand 没有初等原函数，但定理保证存在 $c\in(0,1)$，使得

$$I=e^{-c^2}\cdot1.$$

因此立即知道

$$e^{-1}<I<1.$$

这些范围也可用积分比较性质得到；中值定理提供了更具体的解释：积分可以表示成某个实际出现的函数高度乘以区间长度。由于 $e^{-x^2}$ 在 $[0,1]$ 上严格递减，这个代表高度对应的 $c$ 还是唯一的。

当然，定理本身没有给出 $c$ 的数值。因此它不能代替计算积分或 Numerical Integration（数值积分）。

它的价值在于，在不求出具体积分的情况下，依然能获得一个严格的存在性结论：一个连续函数在整个区间上产生的平均贡献，必然在区间内某处真实地出现。
