# Integration of Velocity

*速度的积分*  
Node ID: `mth026-integral-motion`

假设你坐在一辆汽车里，导航暂时失去了定位信号，但车速记录仍然存在。你还能估计自己已经走了多远吗？

如果车始终以 60 km/h 行驶，半小时就是 30 km。然而现实中的速度会因起步、加速、匀速与减速而不断变化。我们不能随意挑选某一时刻的速度，再把它乘上全部时间。

这个问题与曲边面积看似没有联系：一个研究运动，一个研究几何。但两者遇到的是同一种困难——**局部的量很容易计算，整体的量却需要把许多不同的局部贡献累积起来。**

本节研究沿一条直线、保持同一运动方向的情形，即速度 $v(t)\geq0$。这使得位移与行驶路程相等。

## From Constant Velocity to Changing Velocity

设物体沿 $x$ 轴运动，$s(t)$ 是它在时刻 $t$ 的位置，$v(t)$ 是 Velocity（速度）。当位置函数可微时，我们已经学过

$$
v(t)=s'(t).
$$

这里的速度是带方向的量；Speed（速率）则是它的绝对值 $|v(t)|$。在本节的非负速度情形，两者数值相同。

如果速度恒为 $k\geq0$，在时间区间 $[a,b]$ 内的路程就是

$$
d=k(b-a).
$$

图像上恰好是一个高为 $k$、宽为 $b-a$ 的矩形面积。

但矩形面积并不是运动的定义。它只是乘积“速度 × 时间”的一种几何表示。

当速度随时间变化时，我们可以把整个运动过程切成许多小段：

$$
a=t_0<t_1<\cdots<t_n=b,\qquad \Delta t_i=t_i-t_{i-1}.
$$

在第 $i$ 段选一个时间 $\xi_i\in[t_{i-1},t_i]$。如果这一段足够短，速度变化就可能足够小，可以先用 $v(\xi_i)$ 代表这一小段的速度。

于是该段路程近似为

$$
\Delta d_i\approx v(\xi_i)\Delta t_i.
$$

将每段相加：

$$
d\approx\sum_{i=1}^n v(\xi_i)\Delta t_i.
$$

这正是上一章学习的 Riemann Sum。使用速度曲线的纵坐标作为矩形高度，使用时间长度作为宽度。

## A Moving Object and Two Estimates

考虑物体在四秒内从静止开始匀加速，速度为

$$
v(t)=2t\quad (0\leq t\leq4),
$$

其中速度单位为 m/s。

假设记录仪每秒记录一次速度：

| Time (s) | 0 | 1 | 2 | 3 | 4 |
|---|---:|---:|---:|---:|---:|
| Velocity (m/s) | 0 | 2 | 4 | 6 | 8 |

用每段的开始速度估计，就得到

$$
L_4=(0+2+4+6)\times1=12\ \mathrm m.
$$

用每段的结束速度估计，就得到

$$
R_4=(2+4+6+8)\times1=20\ \mathrm m.
$$

```text
 Velocity (m/s)             v(t)=2t
 8 │                    ●
 6 │               ●  ╱ │
 4 │          ●  ╱      │
 2 │     ●  ╱           │
 0 ●─────┴────┴────┴────┴── Time (s)
   0     1    2    3    4
```

为什么两个结果不同？因为车在每段内持续加速。用开始时刻的速度替代整段速度，必然低估；用结束时刻速度替代整段，则必然高估。

所以真实路程位于 12 至 20 m 之间。将每段再减半为 0.5 秒，两个估计会变成 14 m 和 18 m。

让我们直接分析这种误差如何消失。将四秒平均分成 $n$ 段，宽度为 $4/n$，左、右端点速度分别为 $2\cdot4(i-1)/n$ 与 $2\cdot4i/n$。于是

$$
\begin{aligned}
L_n&=\frac{32}{n^2}\sum_{i=1}^n(i-1)
=16\left(1-\frac1n\right),\\
R_n&=\frac{32}{n^2}\sum_{i=1}^ni
=16\left(1+\frac1n\right).
\end{aligned}
$$

两者的差是 $32/n$，并且

$$
\lim_{n\to\infty}L_n=\lim_{n\to\infty}R_n=16.
$$

我们不需要猜测究竟该使用哪一个时刻的速度。只要不断缩短每一段时间，不同估计就会被迫趋向同一个值。

因此

$$
\boxed{d=\int_0^4 2t\,dt=16\ \mathrm m.}
$$

也可以直接将速度图像下方的三角形面积算出来：$\frac12\cdot4\cdot8=16$。这两个方法不是巧合，而是在计算同一个累积量。

## The General Relation Between Velocity and Distance

**Theorem — Integration of Nonnegative Velocity**

Suppose that a particle moves along a straight line with continuous velocity $v$ on $[a,b]$, where $a<b$ and $v(t)\geq0$ for all $t\in[a,b]$. Then the distance traveled is

$$
\boxed{d=\int_a^b v(t)\,dt.}
$$

If $s(t)$ is its position, then

$$
\boxed{s(b)=s(a)+\int_a^b v(t)\,dt.}
$$

上面的 Riemann Sum 已经提供了物理直觉。如果想更严格地把已知的位置导数与 Riemann Sum 联系起来，我们还可以使用前面学习的 Mean Value Theorem。

假设 $s$ 在 $[a,b]$ 连续、在 $(a,b)$ 可微，且导数 $v$ 连续。对于每个子区间 $[t_{i-1},t_i]$，存在某个 $c_i\in(t_{i-1},t_i)$，使得

$$
s(t_i)-s(t_{i-1})=s'(c_i)(t_i-t_{i-1})=v(c_i)\Delta t_i.
$$

这一次是精确的等式，而不只是近似。虽然我们通常不知道 $c_i$ 的具体位置，但可以把所有等式相加：

$$
\begin{aligned}
s(b)-s(a)
&=\sum_{i=1}^n[s(t_i)-s(t_{i-1})]\\
&=\sum_{i=1}^n v(c_i)\Delta t_i.
\end{aligned}
$$

左边是固定的数值，右边是以特殊点 $c_i$ 为取样点的 Riemann Sum。因为连续速度函数可积，当 mesh 趋于零时，任意合法取样的和式都趋向同一个积分。

所以

$$
s(b)-s(a)=\int_a^b v(t)\,dt.
$$

另一方面，$v\geq0$ 与 Mean Value Theorem 保证位置函数非递减，物体不会在这条直线上往回走。因此路程恰好等于位置增加量。

这一证明还没有使用 Fundamental Theorem of Calculus。相反，它让我们提前看见了后面基本定理所要揭示的关系：导数描述每一点的变化率，积分则重建整个区间的变化。

## Worked Example — The Journey Hidden in a Velocity Graph

一辆自动运输车从位置 $s(0)=15$ m 出发。它在前 4 秒匀加速，接着匀速 3 秒，最后用 2 秒减速至静止。

设速度为

$$
v(t)=\begin{cases}
 t,&0\leq t\leq4,\\
 4,&4<t\leq7,\\
 2(9-t),&7<t\leq9.
\end{cases}
$$

```text
 v (m/s)
 4 │        ●──────●
   │      ╱          ╲
   │    ╱              ╲
 0 ●──┴─────┴──────┴────●── t (s)
   0        4      7    9
       8 m    12 m   4 m
```

我们可以使用区间可加性，把全程分成三个具有清楚几何结构的阶段：

$$
\begin{aligned}
d&=\int_0^9v(t)\,dt\\
&=\int_0^4t\,dt+\int_4^7 4\,dt+\int_7^9 2(9-t)\,dt\\
&=\frac12(4)(4)+(3)(4)+\frac12(2)(4)\\
&=8+12+4=\boxed{24\ \mathrm m}.
\end{aligned}
$$

注意，$24$ m 是车在这九秒内行驶的路程，并非车最终所在的坐标。加上起始位置，才能得到

$$
s(9)=15+24=\boxed{39\ \mathrm m}.
$$

如果另一辆车以完全相同的速度运动，却从 $s(0)=100$ m 出发，它也行驶了 24 m，只是停在 124 m 处。

速度记录能够决定位置的变化，却不能决定绝对位置。这个现象与 Antiderivatives 中积分常数所表达的信息丢失完全一致。

## Why Does the Area Have Units of Length?

有时候学生会误以为积分的结果总是面积，单位总是 $\mathrm m^2$。

但速度图中的横轴是秒，纵轴是米每秒。因此每个小矩形具有单位

$$
\frac{\mathrm m}{\mathrm s}\cdot\mathrm s=\mathrm m.
$$

它代表长度，而非物理空间中的面积。定积分的单位来自 integrand 的单位乘以 integration variable 的单位。

同样的结构还能描述许多不同的累积过程。例如 $r(t)$ 是 L/min 的注水速率，$\int r(t)\,dt$ 就是以 L 为单位的注入体积。这里“面积”只是帮助理解累积的一种图形语言。

## What If the Velocity Were Negative?

本节只计算了非负速度的运动。这个前提是有意义的：若物体改变方向，则速度的符号记录了方向。由 Signed Integral 的几何意义可知，负速度的贡献会抵消一部分正速度的贡献。

对于一般连续速度，位置变化仍是 $\int_a^b v(t)\,dt$；而总路程需要累积 Speed，即 $\int_a^b |v(t)|\,dt$。不要把速度积分在任何情况下都叫作总路程。本节的公式 $d=\int v$ 恰好是两者一致的特殊情形。

## Two Ways to Know the Same Distance

假设我们除了速度函数 $v$，还已经知道位置函数 $s$，满足 $s'=v$。那么上面的关系可以写成

$$
\boxed{\int_a^b s'(t)\,dt=s(b)-s(a).}
$$

一种方法通过许多短时间段的累积得到位移；另一种方法只比较两个位置。

在运动问题中，这个关系显得自然。但它是否也适用于完全没有物理背景的函数？是否可以把一个复杂的 Riemann Sum 极限变成简单的两个函数值之差？

这是接下来 Fundamental Theorems of Calculus 所要回答的问题。
