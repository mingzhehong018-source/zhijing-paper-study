<!-- node_id: mth026-tangent-velocity -->
# Tangent Lines and Instantaneous Velocity

切线与瞬时速度 · MTH026 / §3.1

**有些量必须通过两个不同的点才能计算，却可以在两个点无限靠近时，成为描述单个点的量。**

假设你回放一段运动视频，只看一帧，能知道物体此刻的速度吗？比较相邻两帧可以估计一小段时间的平均速度；若能把时间间隔不断缩短，就有机会得到瞬时速度。在几何中，这对应同样的问题：

在几何中，两个不同的点决定一条直线。假如现在只有曲线上的一个点，我们怎样确定一条最能代表曲线在这里延伸方向的直线？

一种熟悉的说法是：切线是只与曲线相交于一点的直线。对于圆，这种描述确实有效。但对于一般的曲线，它很快就会遇到问题。

考虑 $y=x^3$ 在原点附近的图像。直线 $y=0$ 穿过曲线：左边的曲线在直线下方，右边的曲线在直线上方。它不像圆的切线那样仅仅从一侧接触曲线，但它确实描述了曲线经过原点时的局部方向。

切线究竟应该由相交次数决定，还是由曲线在目标点附近的行为决定？

## From Two Points to One Point

先不急着寻找切线。我们从一条完全能够确定的直线出发。

在曲线 $y=f(x)$ 上选取两个点：

$$P=(c,f(c)),\qquad Q=(c+h,f(c+h)),\quad h\ne0.$$

连接两点的直线称为 **Secant Line（割线）**。它的斜率为

$$m_{\mathrm{sec}}=\frac{f(c+h)-f(c)}{h}.$$

这里 $h$ 是横坐标的增量，可以为正，也可以为负。我们固定 $P$，让 $Q$ 沿曲线逐渐向 $P$ 靠近。每次移动 $Q$ 都会产生一条新的割线。

以 $f(x)=x^2$、$c=1$ 为例：

$$m_{\mathrm{sec}}=\frac{(1+h)^2-1}{h}=2+h.$$

| $h$ | $Q$ 的横坐标 | Secant Slope |
|---:|---:|---:|
| $-0.5$ | $0.5$ | $1.5$ |
| $-0.1$ | $0.9$ | $1.9$ |
| $-0.01$ | $0.99$ | $1.99$ |
| $0.01$ | $1.01$ | $2.01$ |
| $0.1$ | $1.1$ | $2.1$ |
| $0.5$ | $1.5$ | $2.5$ |

所有割线经过同一个点 $(1,1)$，而它们的斜率正从两侧趋近于 $2$。

因此，割线的方程

$$y-1=(2+h)(x-1)$$

也随 $h\to0$ 趋向一条确定的直线：

$$\boxed{y-1=2(x-1).}$$

这里发生了一件很有意思的事：虽然两个点最终趋于重合，但我们保留了它们接近彼此时的方向信息。

## Definition — Tangent Line

Let $f$ be defined on an open interval containing $c$. The **tangent line** to the graph of $y=f(x)$ at $P=(c,f(c))$ is the line through $P$ with slope

$$m_{\mathrm{tan}}=\lim_{h\to0}\frac{f(c+h)-f(c)}{h},$$

provided that this limit exists as a finite real number.

Its equation in **point-slope form** is

$$\boxed{y-f(c)=m_{\mathrm{tan}}(x-c).}$$

注意，斜率和经过的点是两个不同的信息。斜率只决定直线的方向，$P$ 决定它的位置。即使知道切线斜率是 $2$，如果不知道目标点，也不能确定是哪一条直线。

而且，在上述有限斜率的定义中，我们并没有把 $h=0$ 代入差商。每一条割线都对应非零的 $h$；切线来自这些割线的极限。

## Does a Tangent Have to Stay on One Side?

现在回到最初的 $y=x^3$。

在 $c=0$ 处，割线的斜率是

$$\frac{h^3-0}{h}=h^2\to0.$$

所以切线为 $y=0$。虽然曲线从切线下方穿到了切线上方，这丝毫不影响切线的成立。

甚至可以构造一条切线与原曲线相交于多个不同的点。令

$$f(x)=x^3-x^2.$$

在原点处，

$$m_{\mathrm{tan}}=\lim_{h\to0}(h^2-h)=0.$$

切线仍然是 $y=0$，但 $f(1)=0$，曲线还会在 $(1,0)$ 处与这条切线相交。

这说明 **Tangency 是一种 Local Property（局部性质）**。远处的相交情况不能决定一个点处的切线。

我们还能用一个更直接的方法理解切线对局部形状的描述。对于 $f(x)=x^2$ 在 $c=1$ 处，刚才的切线是 $L(x)=2x-1$。曲线与切线的竖直距离为

$$f(1+h)-L(1+h)=(1+h)^2-(1+2h)=h^2.$$

当横向距离缩小十倍时，竖直误差缩小一百倍。

| 距离 $|h|$ | 曲线与切线的误差 $h^2$ | 误差与横向距离之比 |
|---:|---:|---:|
| $0.1$ | $0.01$ | $0.1$ |
| $0.01$ | $0.0001$ | $0.01$ |
| $0.001$ | $0.000001$ | $0.001$ |

如果把目标点附近的图像不断放大，曲线会越来越像这条直线。这比“只接触一个点”的描述更能说明切线的数学价值。

## The Same Problem in Motion

想象一辆沿直线运动的小车，位置函数为

$$s(t)=(t-2)^2\ \mathrm{m},\qquad t\ge0,$$

其中 $t$ 以秒为单位。

它在 $t=1$ 时位于 $1$ 米处，在 $t=3$ 时也位于 $1$ 米处。

这两秒钟内，它的平均速度为

$$v_{\mathrm{avg}}=\frac{s(3)-s(1)}{3-1}=0.$$

难道小车一直没有运动吗？显然不是。它先向坐标原点移动，在 $t=2$ 到达原点，再改变方向。

```text
Position on the coordinate line

 t=2             t=1, t=3
  0 m  ●────────────●  1 m
         ← before t=2
         → after  t=2
```

平均速度只记录了起点和终点之间的 **Displacement（位移）**，并不能恢复中间完整的运动过程。若想知道小车在第 1 秒时的运动状态，我们需要缩短观察的时间区间。

## Definition — Average and Instantaneous Velocity

Let an object move along a coordinate line with position function $s(t)$.

Its **average velocity** over the interval with distinct endpoints $c$ and $c+h$ is

$$v_{\mathrm{avg}}=\frac{s(c+h)-s(c)}{h}.$$

Its **instantaneous velocity** at time $c$ is

$$\boxed{v(c)=\lim_{h\to0}\frac{s(c+h)-s(c)}{h},}$$

provided that the limit exists as a finite real number.

At an endpoint of the time domain, the appropriate one-sided limit may be used.

当 $c=1$ 时，我们计算：

$$\begin{aligned}
v(1)&=\lim_{h\to0}\frac{(1+h-2)^2-(1-2)^2}{h}\\
&=\lim_{h\to0}\frac{-2h+h^2}{h}\\
&=\lim_{h\to0}(-2+h)\\
&=\boxed{-2\ \mathrm{m/s}}.
\end{aligned}$$

负号并不是速度计算出了错误，而是表示小车朝坐标减小的方向运动。**Speed（速率）**是速度的绝对值，所以此时的瞬时速率为 $2\ \mathrm{m/s}$。

同理，在一般的时刻 $c>0$，

$$\begin{aligned}
v(c)&=\lim_{h\to0}\frac{(c-2+h)^2-(c-2)^2}{h}\\
&=2(c-2).
\end{aligned}$$

| Time | Position | Instantaneous Velocity |
|---:|---:|---:|
| $1$ s | $1$ m | $-2$ m/s |
| $2$ s | $0$ m | $0$ m/s |
| $3$ s | $1$ m | $2$ m/s |

相同的位置并不意味着相同的运动状态。位置函数的数值描述物体在哪里，而位置曲线的切线斜率描述物体此时怎样运动。

## Two Problems, One Mathematical Structure

几何中的切线问题与物理中的瞬时速度问题，看起来分别在研究形状与运动，其实只相差坐标轴的含义。

| | Geometry | Motion |
|---|---|---|
| 横坐标 | $x$ | $t$ |
| 纵坐标 | $f(x)$ | $s(t)$ |
| 区间上的量 | Secant slope | Average velocity |
| 点上的量 | Tangent slope | Instantaneous velocity |

两者都依赖同一个过程：

$$\frac{\text{Change in output}}{\text{Change in input}}\ \xrightarrow[\text{input change}\to0]{}\ \text{Instantaneous rate of change}.$$

这一步把依赖两个点的量，转变为描述一个点局部行为的量。

不过，这种转变并不是总能成功。例如 $y=|x|$ 在原点处，从左侧靠近时割线斜率为 $-1$，从右侧靠近时为 $1$。两种方向不会趋向同一条有限斜率的切线。又如 $y=\sqrt[3]{x}$ 在原点处的差商趋向 $+\infty$，它有竖直切线 $x=0$，却没有有限斜率的导数。

接下来的 Derivative 将正式研究这个共同的极限；Differentiability 则会帮助我们理解，哪些函数能够拥有这样的局部描述，哪些不能。
