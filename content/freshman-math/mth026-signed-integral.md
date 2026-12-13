# Geometric Interpretation of Definite Integrals

*定积分的几何意义：有向面积*  
Node ID: `mth026-signed-integral`

**净变化为零，不代表什么都没有发生；方向相反的累积可以彼此抵消。**

假设你沿一条笔直的路骑车，先向东骑 3 公里，再沿原路向西骑 3 公里。结束时你回到了出发点。手机记录的总路程是 6 公里，但你沿东西方向的净位移是 0 公里。

同一个运动过程，为什么一个累积量是 6，另一个却是 0？关键在于返程究竟应该被当成新增的路程，还是对去程位移的抵消。

如果将向东的速度记为正、向西的速度记为负，这个问题就与定积分的几何意义直接相关：一个函数的图像与横轴围成了两块面积都不为零的区域，但它的定积分却可能恰好为零。

例如，正弦函数在 $[0,2\pi]$ 上先位于横轴上方，再位于横轴下方。两块区域的形状完全相同，只是方向相反。

如果我们是在给这些区域涂色，那么显然需要涂两块。如果我们是在计算定积分，那么得到的却是

$$
\int_0^{2\pi}\sin x\,dx=0.
$$

这不是因为积分忽略了其中一部分面积，而是因为它记录了一个与普通面积不同的量。

## Where Does the Sign Come From?

上一节从 Riemann Sum 出发定义了定积分：

$$
\int_a^b f(x)dx=\lim_{\|P\|\to0}\sum_{i=1}^n f(\xi_i)\Delta x_i,\qquad a<b.
$$

先不考虑极限，只观察其中的一项：

$$
f(\xi_i)\Delta x_i.
$$

由于分割点由小到大排列，$\Delta x_i>0$。这一项的符号完全由 $f(\xi_i)$ 决定。

如果 $f(\xi_i)>0$，则这一项为正，等于对应矩形的普通面积；如果 $f(\xi_i)<0$，则这一项为负，而矩形的普通面积其实是 $|f(\xi_i)|\Delta x_i$。

```text
     positive contribution         negative contribution
 y                                 y
 ↑                                 ↑
 │    ┌─────────┐                  ├────┬─────────┬────→ x
 │    │    +    │                  │    │    −    │
 ├────┴─────────┴──→ x             │    └─────────┘
     width Δxᵢ                           width Δxᵢ

     f(ξᵢ) > 0                         f(ξᵢ) < 0
```

这个正负号在有限的 Riemann Sum 中就已经存在，并不是取极限时额外添加的规则。

因此，当我们把一系列这样的局部贡献累加起来时，位于横轴上方和下方的部分自然具有相反的符号。

## Signed Area

**Theorem — Geometric Interpretation of the Definite Integral**

Let $f$ be Riemann integrable on $[a,b]$, where $a<b$. Let $A_{\mathrm{up}}$ be the ordinary area of the region between the graph of $f$ and the $x$-axis above the axis, and let $A_{\mathrm{down}}$ be the ordinary area of the corresponding region below the axis. Then

$$
\boxed{\int_a^b f(x)dx=A_{\mathrm{up}}-A_{\mathrm{down}}.}
$$

In particular, if $f(x)\ge0$ throughout $[a,b]$, the integral equals the ordinary area under the graph. If $f(x)\le0$ throughout $[a,b]$, the integral is the negative of the ordinary area between the graph and the axis.

这里的 $A_{\mathrm{up}}$ 和 $A_{\mathrm{down}}$ 都是非负的普通面积，第二项前面的减号才是方向信息的来源。

```text
        y
        ↑         positive lobe
        │        ╭────╮
        │      ╭─╯ +  ╰─╮
 ───────┼──────●─────────●─────────●────→ x
        │      a         │ ╲     ╱ b
        │                │  ╰─−─╯
        │                   negative lobe
```

注意三种情况：若上方面积大于下方面积，定积分为正；若下方面积大于上方面积，定积分为负；若两者相等，定积分为零。无论哪种情况，区域的普通总面积始终为 $A_{\mathrm{up}}+A_{\mathrm{down}}$。

我们还可以从 Riemann Sum 看清这一公式。定义 Positive Part 与 Negative Part：

$$
f_+(x)=\max(f(x),0),\qquad f_-(x)=\max(-f(x),0).
$$

于是 $f_+,f_-\ge0$，并且逐点有

$$
f=f_+-f_-,\qquad |f|=f_++f_-.
$$

在同一分割及取样点上，

$$
\sum_i f(\xi_i)\Delta x_i=\sum_i f_+(\xi_i)\Delta x_i-\sum_i f_-(\xi_i)\Delta x_i.
$$

对于连续的 $f$，$f_+$ 与 $f_-$ 同样连续，因而可积。取极限就得到

$$
\int_a^b f(x)dx=\int_a^b f_+(x)dx-\int_a^b f_-(x)dx=A_{\mathrm{up}}-A_{\mathrm{down}}.
$$

一般的 Riemann integrable $f$ 也可作相同分解：$|f|$ 可积，因为绝对值函数不会扩大任意两点函数值的差异，$f_\pm=(|f|\pm f)/2$ 亦可积。相关积分的线性性将在下一节系统证明；对本节的连续函数例子，上面的有限求和与极限已经给出了足够的解释。

## Geometry Can Be More Efficient Than Antidifferentiation

学习定积分后，我们不必立刻寻找原函数。有些积分已经通过图形提供了准确答案。

### Example 1 — A Quarter of a Circle

计算

$$
I=\int_0^1\sqrt{1-x^2}\,dx.
$$

设 $y=\sqrt{1-x^2}$。平方得到

$$
x^2+y^2=1,\qquad y\ge0.
$$

因此它是单位圆的上半圆，而 $0\le x\le1$ 选取了第一象限的四分之一圆。

```text
 y
 ↑
 1 ●────╮
   │████╰╮  x²+y²=1
   │█████╰╮
   │██████│
 0 └──────●──→ x
   0      1
```

因为 integrand 非负，定积分等于普通面积：

$$
\boxed{I=\frac14\pi(1)^2=\frac\pi4.}
$$

注意，我们甚至没有寻找 $\sqrt{1-x^2}$ 的原函数。这说明定积分是一个独立定义的数学对象；Antidifferentiation 只是之后用来计算它的一种强大方法。

同样地，当 $r>0$ 时，$y=\sqrt{r^2-x^2}$ 在 $[-r,r]$ 上描述半径为 $r$ 的上半圆，所以

$$
\int_{-r}^r\sqrt{r^2-x^2}\,dx=\frac{\pi r^2}2.
$$

而在图像下方取相反函数，则

$$
\int_{-r}^r-\sqrt{r^2-x^2}\,dx=-\frac{\pi r^2}2.
$$

图形面积相同，积分符号相反。

### Example 2 — Two Triangles with Opposite Signs

计算

$$
\int_{-1}^3(x-1)dx.
$$

函数 $f(x)=x-1$ 在 $x=1$ 处穿过横轴。左端 $x=-1$ 的函数值为 $-2$，右端 $x=3$ 的函数值为 $2$。

```text
  y
  2│                   ● (3,2)
   │                ╱  │
   │             ╱  +  │
  0├────●─────●────────●──→ x
   │   -1    1         3
   │    │ − ╱
 -2│    ●╱ (-1,-2)
```

左边三角形的底与高都是 2，因此 $A_{\mathrm{down}}=2\cdot2/2=2$；右边同样有 $A_{\mathrm{up}}=2$。故

$$
\boxed{\int_{-1}^3(x-1)dx=2-2=0.}
$$

但两块区域的普通总面积为 $2+2=4$。

现在将右端点改为 2：

$$
\int_{-1}^2(x-1)dx.
$$

左边负面积的大小仍为 2，右边三角形底与高均变为 1，面积为 $1/2$。所以定积分变成

$$
\frac12-2=-\frac32,
$$

而普通总面积为 $2+1/2=5/2$。

负的积分并不表示存在负的几何面积，而是说明负向贡献超过了正向贡献。

## Why Does a Full Sine Wave Integrate to Zero?

回到开头的例子：

$$
\int_0^{2\pi}\sin x\,dx.
$$

正弦函数在 $[0,\pi]$ 上非负，在 $[\pi,2\pi]$ 上非正，并且满足

$$
\sin(x+\pi)=-\sin x.
$$

将前半段图像水平平移 $\pi$，再关于横轴反射，就会与后半段图像完全重合。这两个变换都不会改变普通面积，所以两块面积相等。

```text
       y
     1 │      ╭────╮
       │    ╭─╯ +  ╰─╮
     0 ┼────●─────────●─────────●────→ x
       │    0         π ╲     ╱ 2π
    -1 │                 ╰─−─╯
```

因此

$$
\boxed{\int_0^{2\pi}\sin x\,dx=0.}
$$

如果希望直接从 Riemann Sum 验证，可以将 $[0,2\pi]$ 等分为 $2n$ 份，取每一段的右端点 $x_i=i\pi/n$。由于 $x_{i+n}=x_i+\pi$，第 $i$ 项与第 $i+n$ 项恰好抵消：

$$
\begin{aligned}
S_{2n}&=\frac\pi n\sum_{i=1}^{2n}\sin\frac{i\pi}{n}\\
&=\frac\pi n\sum_{i=1}^n\left(\sin\frac{i\pi}{n}+\sin\left(\frac{i\pi}{n}+\pi\right)\right)\\
&=0.
\end{aligned}
$$

正弦函数连续，因此定积分存在；这一等分序列的 mesh 为 $\pi/n\to0$，其 Riemann Sum 恒为零，定积分也必然为零。

我们不需要知道每一块面积的精确值，就能确定它们的差。积分中的对称性与抵消，有时比计算每个部分更有效。

## The Order of the Limits

前面 Riemann Sum 的定义假定 $a<b$。那么下面两个符号应该有什么关系？

$$
\int_0^1 f(x)dx,\qquad \int_1^0 f(x)dx.
$$

既然积分记录的是有方向的累积，我们可以把从 0 到 1 的累积视为正向过程，把从 1 回到 0 视为相反的过程。

**Definition — Conventions for the Limits of Integration**

For a function integrable on the interval between $a$ and $b$, the definite integral notation is extended by

$$
\boxed{\int_a^a f(x)dx=0,\qquad \int_b^a f(x)dx=-\int_a^b f(x)dx.}
$$

这两条是对原来只适用于 $a<b$ 的定义所作的扩展，而不是直接将原定义中的正宽度任意改为负数。

它们让积分能够一致地表达区间的方向：当起点与终点相同，累积量为零；当方向反转，累积量改变符号。

例如，利用刚刚得到的四分之一圆面积，

$$
\int_1^0\sqrt{1-x^2}dx=-\frac\pi4.
$$

值得注意的是，这里的负号并不是因为函数位于横轴下方。函数始终非负，只是积分方向由右向左。

因此，观察一个定积分的符号时，有两个不同来源必须区分：

- Integrand 的正负决定局部贡献的正负。
- Order of limits 决定整个累积过程的方向。

例如 $\int_3^1(-2)dx=4$。在 $[1,3]$ 上，常数 $-2$ 的积分为 $-4$；反转上下限以后，结果变为 $4$。

## Net Quantity versus Total Quantity

如果我们想要的是图像与横轴之间的普通总面积，就不能让不同方向的贡献相互抵消。

对于 $a<b$，正确的表达式是

$$
\boxed{A_{\mathrm{total}}=\int_a^b|f(x)|dx=A_{\mathrm{up}}+A_{\mathrm{down}}.}
$$

因此

$$
\left|\int_a^b f(x)dx\right|=|A_{\mathrm{up}}-A_{\mathrm{down}}|\le A_{\mathrm{up}}+A_{\mathrm{down}}=\int_a^b|f(x)|dx.
$$

左侧是先让正负贡献抵消，再取绝对值；右侧是先消去每个局部贡献的符号，再进行累加。这两个操作通常不能交换。

用一个简单的数量模型来理解：某装置在第一小时以 $3$ L/h 的速率向容器注水，在第二小时以 $-3$ L/h 的速率排水。两小时内净水量变化为 $3-3=0$ L，但流经装置的水量总计 $3+3=6$ L。零表示最终恢复到原有水量，而不是整个过程没有发生变化。

这个例子中的两个问题，都可以由积分表达：带符号的速率积分描述 Net Change（净变化），速率绝对值的积分描述 Total Quantity（总量）。

所以，在实际应用中，选择是否对 integrand 取绝对值，并不是最后一步的符号处理，而是从一开始就决定了你究竟在测量什么。

定积分的几何意义不是把曲线下面的每一块区域都算成正数，而是将各个位置的局部贡献按方向累加。正因为它允许抵消，积分才能描述许多普通面积无法完整表达的现象。
