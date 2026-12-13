# Average Value of a Function

函数平均值 · MTH026 / Integration

Node ID: `mth026-integral-average`

一辆车以 30 km/h 行驶了 3 小时，又以 90 km/h 行驶了 1 小时。

它在这四小时里的平均速度是 60 km/h 吗？

如果只对 30 和 90 求算术平均，答案确实是 60。然而，车辆实际行驶的距离为

$$30\times3+90\times1=180\text{ km}.$$

如果改成一个恒定速度行驶四小时，要获得相同的位移，这个速度应该是

$$\frac{180}{4}=45\text{ km/h}.$$

两种速度的重要程度不同，不是因为 30 比 90 小，而是因为车辆在它们各自的速度下停留了不同的时间。

现在，如果速度每一刻都在变化呢？例如加速、减速的过程中，速度既不是 30，也不是 90，而是连续地经过两者之间的许多数值。我们无法把所有时刻的速度逐个列出，再除以时刻的个数。

那么，连续变化的量应该怎样取平均？

## From Arithmetic Mean to Continuous Average

对于有限个数 $y_1,y_2,\ldots,y_n$，Arithmetic Mean（算术平均数）的定义为

$$\bar y=\frac{y_1+y_2+\cdots+y_n}{n}.$$

为了把这个概念推广到函数，考虑定义在 $[a,b]$ 上的连续函数 $f(x)$，其中 $a<b$。将区间等分为 $n$ 段，每一段的长度为

$$\Delta x=\frac{b-a}{n}.$$

在每段中任选一个 Sample Point $\xi_i$，然后计算这 $n$ 个函数值的平均：

$$A_n=\frac1n\sum_{i=1}^n f(\xi_i).$$

如果分割越来越细，取样点就能更全面地反映整个区间的函数变化。但仅凭这一直觉，还不知道这个平均值的极限是什么。

观察 $1/n$ 与 $\Delta x$ 的关系：

$$\frac1n=\frac{\Delta x}{b-a}.$$

代入平均值：

$$\begin{aligned}A_n&=\frac1{b-a}\sum_{i=1}^n f(\xi_i)\Delta x.\end{aligned}$$

此时出现了我们熟悉的 Riemann Sum。由定积分的定义，当 $n\to\infty$ 时，

$$\sum_{i=1}^n f(\xi_i)\Delta x\longrightarrow\int_a^b f(x)\,dx.$$

所以

$$\boxed{\lim_{n\to\infty}A_n=\frac1{b-a}\int_a^b f(x)\,dx.}$$

这个过程并不局限于连续函数。只要 $f$ 在该区间上 Riemann integrable，相应的和式极限就成立。

**Definition — Average Value of a Function**

Let $f$ be Riemann integrable on $[a,b]$, where $a<b$. The average value of $f$ on $[a,b]$ is defined by

$$\boxed{f_{\mathrm{avg}}=\frac{1}{b-a}\int_a^b f(x)\,dx.}$$

定积分负责计算整体累积量，分母 $b-a$ 则将这个累积量还原为单位区间长度上的平均贡献。

### Why unequal intervals need weights

若区间并非等分，而是由长度不同的子区间组成，就不能对取样值简单地求算术平均。正确的近似是

$$\frac{\sum_{i=1}^n f(\xi_i)\Delta x_i}{b-a}=\sum_{i=1}^n\frac{\Delta x_i}{b-a}f(\xi_i).$$

每个取样值都有一个 Weight（权重）$w_i=\Delta x_i/(b-a)$，并且

$$\sum_{i=1}^n w_i=1.$$

开头的汽车例子正对应两个权重：$3/4$ 和 $1/4$。当最大子区间宽度趋于零时，这种加权平均趋于相同的积分平均值。

所以积分平均值可以看作 Weighted Mean 的连续版本。它默认按照自变量的区间长度分配权重，而不是按照记录的条数分配权重。

## A Rectangle That Preserves the Integral

平均值还有一种几何上的解释。

如果 $f(x)\geq0$，曲线 $y=f(x)$ 与 $x$ 轴之间的面积为

$$S=\int_a^b f(x)\,dx.$$

现在将这块不规则区域替换为一个宽度仍然是 $b-a$ 的矩形，希望面积保持不变。设矩形高度为 $H$，则

$$H(b-a)=S.$$

因此

$$H=\frac{S}{b-a}=f_{\mathrm{avg}}.$$

这就是讲义中的 Average Height：平均高度不是某几个高度的简单平均，而是保持整个区域面积不变的恒定高度。

为了更准确地观察这个现象，取 $f(x)=x^2$，区间为 $[0,3]$。原曲线下方面积为

$$\int_0^3x^2\,dx=\left[\frac{x^3}{3}\right]_0^3=9.$$

矩形宽度为 3，因此平均高度为 3。以下是示意图（横向与纵向未按相同尺度绘制）：

```text
 y
 9 |                         ●
   |                       ╱
   |                     ╱
 3 |-----------------×----------  y = 3
   |              ╭─╯            
   |          ╭───╯              y = x²
 0 ●──────────┴─────────────── x
   0               √3        3
```

在 $0\leq x<\sqrt3$ 的部分，曲线低于平均高度；在 $\sqrt3<x\leq3$ 的部分，曲线高于平均高度。前者相对于矩形缺少的面积，恰好等于后者超出的面积。

这不只是图形观察。由平均值定义和线性性，

$$\begin{aligned}\int_a^b[f(x)-f_{\mathrm{avg}}]dx&=\int_a^b f(x)dx-f_{\mathrm{avg}}(b-a)\\&=0.\end{aligned}$$

这条等式说明平均值是一个**使全部有向偏差恰好抵消的水平基准**。

它适用于有正有负的函数，而不仅适用于非负函数。对于负的平均值，可以把矩形理解为位于横轴下方、具有负的有向面积。

## Example — When the Function Is Not Monotone

求讲义中的函数

$$f(x)=x\sin(x^2),\qquad x\in[0,\sqrt\pi]$$

的平均值。

区间长度为 $\sqrt\pi$。虽然函数不是简单的单调函数，定积分换元却能处理它的累积量。

令 $u=x^2$，则 $du=2x\,dx$。当 $x$ 从 0 变化到 $\sqrt\pi$ 时，$u$ 从 0 变化到 $\pi$。

$$\begin{aligned}f_{\mathrm{avg}}&=\frac1{\sqrt\pi}\int_0^{\sqrt\pi}x\sin(x^2)\,dx\\&=\frac1{2\sqrt\pi}\int_0^\pi\sin u\,du\\&=\frac1{2\sqrt\pi}[-\cos u]_0^\pi\\&=\boxed{\frac1{\sqrt\pi}}.\end{aligned}$$

这里 $\int_0^{\sqrt\pi}x\sin(x^2)dx=1$，但 1 并不是平均值。必须除以区间长度。

此外，两端函数值都是 0：

$$f(0)=f(\sqrt\pi)=0.$$

若仅对两个端点求平均，会得到 0，完全忽略中间的正值。这说明一般情况下，函数平均值不等于端点函数值的平均数。

对于线性函数 $f(x)=mx+c$，这一巧合才总是成立：

$$\begin{aligned}f_{\mathrm{avg}}&=\frac{m(b^2-a^2)/2+c(b-a)}{b-a}\\&=m\frac{a+b}2+c\\&=\frac{f(a)+f(b)}2=f\left(\frac{a+b}2\right).\end{aligned}$$

线性函数的平均高度确实等于中点高度，这是因为直线在中点两侧的偏差大小相同、符号相反。非线性函数不必具有这种对称性。

## Average Value, Average Rate and Units

积分平均值与 Average Rate of Change（平均变化率）具有不同的数学定义。

对于一个位置函数 $s(t)$，

$$\frac1{b-a}\int_a^b s(t)\,dt$$

是这段时间内的位置平均值，单位是长度；而

$$\frac{s(b)-s(a)}{b-a}$$

是平均速度，单位是长度除以时间。

不过，平均速度恰好也是速度函数 $v(t)=s'(t)$ 的积分平均值（这里假设 $s$ 连续可微）：

$$\begin{aligned}v_{\mathrm{avg}}&=\frac1{b-a}\int_a^b v(t)dt\\&=\frac{s(b)-s(a)}{b-a}.\end{aligned}$$

Second Fundamental Theorem of Calculus 在这里把两种不同的平均概念联系了起来。

若车辆发生折返，平均速度可能为零，但 Average Speed（平均速率）仍然可以为正。比如 $v(t)=2t-2$ m/s，$0\leq t\leq2$（$t$ 以秒计），则

$$v_{\mathrm{avg}}=\frac12[t^2-2t]_0^2=0\text{ m/s},$$

而

$$\begin{aligned}\text{Average speed}&=\frac12\int_0^2|2t-2|dt\\&=\frac12\left(\int_0^1(2-2t)dt+\int_1^2(2t-2)dt\right)\\&=1\text{ m/s}.\end{aligned}$$

平均之前是否取绝对值，取决于我们希望保留什么物理信息。一个平均值为零，绝不意味着原函数在每个时刻都为零。

## Where Can the Average Value Lie?

假设对区间上的所有 $x$，都有

$$m\leq f(x)\leq M.$$

利用定积分的 Comparison Property，

$$m(b-a)\leq\int_a^b f(x)dx\leq M(b-a).$$

除以正的 $b-a$ 得

$$\boxed{m\leq f_{\mathrm{avg}}\leq M.}$$

对于连续函数，可以取 $m$ 为最小值、$M$ 为最大值。也就是说，平均高度不会超过最高点，也不会低于最低点。这一点也提供了很实用的计算检查：若已知全天气温在 $10^\circ\mathrm C$ 和 $20^\circ\mathrm C$ 之间，计算出的时间平均气温就不可能是 $25^\circ\mathrm C$。

但这里还剩下一个更细致的问题。

如果平均值位于最大值与最小值之间，那么曲线是否一定会经过这个高度？是否总能找到某个时刻 $c$，使得

$$f(c)=f_{\mathrm{avg}}?$$

对于连续函数，答案是肯定的；对一般可积函数，却未必如此。下一节的 Mean Value Theorem for Integrals 将揭示其中的条件及其证明。
