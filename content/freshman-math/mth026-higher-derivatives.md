<!-- node_id: mth026-higher-derivatives -->
# Higher-Order Derivatives

高阶导数 · MTH026 / §3.6

同一条道路上，两辆汽车此刻的速度都是 $20\,\mathrm{m/s}$。一辆正在加速，另一辆正在刹车。即使知道了它们的位置和速度，我们仍然无法用这些信息区别它们此刻的运动状态。

位置的变化产生速度，速度的变化又产生加速度。那么，加速度的变化是否还能产生新的信息？

Derivative 并不是只能使用一次的运算。它的结果仍然是一个函数，因此我们可以继续研究这个新函数的变化。

## Differentiating the Derivative

考虑 $f(x)=2x^3-4x^2+7x-8$。第一次求导给出

$$f'(x)=6x^2-8x+7.$$

这已经告诉我们原函数在任意位置的斜率。但这些斜率本身也随着 $x$ 改变。于是我们将 $f'$ 作为新的研究对象：

$$f''(x)=\frac{d}{dx}(6x^2-8x+7)=12x-8.$$

继续进行同一个运算：

$$f'''(x)=12,\qquad f^{(4)}(x)=0.$$

再求导，无论多少次，结果都为零。

```text
 f(x)             f'(x)              f''(x)         f'''(x)       f⁽⁴⁾(x)
 cubic      ─D→   quadratic    ─D→   linear    ─D→   constant ─D→  zero
```

这个过程像逐层剥离一个函数的变化结构：三次多项式的一阶导数是二次多项式，二阶导数是一次多项式，三阶导数是常数，而第四阶导数不再留下任何变化信息。

**Definition — Higher-Order Derivatives**

Let $f^{(0)}=f$. For each positive integer $n$, the $n$th derivative of $f$ is defined recursively by

$$\boxed{f^{(n)}(x)=\frac{d}{dx}f^{(n-1)}(x)}$$

where the derivative on the right-hand side exists.

如果前一阶导数在某点附近有定义并且在该点可导，我们才能在那里继续求下一阶导数。高阶导数的存在并不是一阶可导自动保证的。

| Order | Function notation | Operator notation | Leibniz notation ($y=f(x)$) |
|---|---|---|---|
| First | $f'(x)$ | $D_xy$ | $\dfrac{dy}{dx}$ |
| Second | $f''(x)$ | $D_x^2y$ | $\dfrac{d^2y}{dx^2}$ |
| Third | $f'''(x)$ | $D_x^3y$ | $\dfrac{d^3y}{dx^3}$ |
| Fourth | $f^{(4)}(x)$ | $D_x^4y$ | $\dfrac{d^4y}{dx^4}$ |
| $n$th | $f^{(n)}(x)$ | $D_x^ny$ | $\dfrac{d^ny}{dx^n}$ |

特别注意 $f''(x)$ 与 $[f'(x)]^2$：前者再次对一阶导数求导，后者只将一阶导数的数值平方。对于 $f(x)=x^2$，它们分别等于 $2$ 与 $4x^2$，是完全不同的对象。

## What Does the Second Derivative See?

先不考虑复杂的曲线。设三个函数为

$$p(x)=x,\qquad q(x)=x+x^2,\qquad r(x)=x-x^2.$$

它们经过同一个点 $(0,0)$，而且

$$p'(0)=q'(0)=r'(0)=1.$$

也就是说，如果只知道函数值与一阶导数，这三条曲线在原点提供的信息完全相同。它们甚至拥有同一条 Tangent Line：$y=x$。

然而，它们与切线之间的差异是

$$p(x)-x=0,\quad q(x)-x=x^2,\quad r(x)-x=-x^2.$$

| $x$ | $p(x)$ | $q(x)$ | $r(x)$ |
|---:|---:|---:|---:|
| $-0.2$ | $-0.2$ | $-0.16$ | $-0.24$ |
| $0$ | $0$ | $0$ | $0$ |
| $0.2$ | $0.2$ | $0.24$ | $0.16$ |

$q$ 在切线之上，$r$ 在切线之下。这种差别不是来自原点的斜率，而是来自斜率在原点附近怎样变化：

$$p'(x)=1,\qquad q'(x)=1+2x,\qquad r'(x)=1-2x.$$

再次求导，得到

$$p''(x)=0,\qquad q''(x)=2,\qquad r''(x)=-2.$$

二阶导数把原来无法从一阶信息中区分的三种行为区别开来。

- 对于 $q$，从左向右移动，斜率逐渐增大。
- 对于 $r$，从左向右移动，斜率逐渐减小。
- 对于 $p$，斜率保持不变。

这就是二阶导数与 Concavity（凹凸性）之间的联系。在一个区间内部，如果 $f''>0$，那么 $f'$ 在该区间严格增加；如果 $f''<0$，则 $f'$ 严格减少。这个结论将在之后的 Monotonicity Theorem 中得到系统解释。

这里需要区分两个方向：$f''>0$ 不意味着 $f'>0$。例如 $f(x)=x^2$ 在 $x=-2$ 处，$f'(-2)=-4$，而 $f''(-2)=2$。函数此刻正在下降，但它的斜率正在增加。

## Velocity and Acceleration: A Change in the Change

设物体在一条坐标轴上运动，$s(t)$ 为其位置。Velocity 和 Acceleration 的定义为

$$\boxed{v(t)=\frac{ds}{dt},\qquad a(t)=\frac{dv}{dt}=\frac{d^2s}{dt^2}.}$$

如果 $s$ 以厘米为单位，$t$ 以秒为单位，那么 $v$ 的单位是 $\mathrm{cm/s}$，而 $a$ 的单位是 $\mathrm{cm/s^2}$。加速度每秒改变的是速度，而不是位置。

考虑讲义中的运动：

$$s(t)=2t^2-12t+8,\quad t\ge 0.$$

对位置求导，再对速度求导：

$$v(t)=4t-12,\qquad a(t)=4.$$

在 $t=0$ 的公式也给出右侧瞬时变化率；其余时刻均是通常的双侧导数。

| Time (s) | Position (cm) | Velocity (cm/s) | Acceleration (cm/s²) |
|---:|---:|---:|---:|
| 0 | 8 | -12 | 4 |
| 1 | -2 | -8 | 4 |
| 2 | -8 | -4 | 4 |
| 3 | -10 | 0 | 4 |
| 4 | -8 | 4 | 4 |
| 5 | -2 | 8 | 4 |

先看速度这一列：它每秒增加 $4\,\mathrm{cm/s}$。加速度从始至终都为正。

但物体一开始并没有越来越快。它正向坐标轴的负方向运动，其速度由 $-12$ 变成 $-8$、再变成 $-4$。Speed（速率）等于 $|v|$，所以在 $0<t<3$ 时物体实际上正在减速。

```text
时间 t       0       1       2       3       4       5
速度 v      -12      -8      -4      0       4       8
运动方向     ←       ←       ←       ●       →       →
速率         12       8       4      0       4       8
加速度       +4      +4      +4     +4      +4      +4
```

$t=3$ 时，速度为零，但加速度并不为零。物体在此刻停下并随即反向。这说明“瞬时没有运动”与“运动状态没有改变”是两个不同的问题。

从数学上看，在 $v\ne0$ 的时刻，

$$\frac{d}{dt}|v(t)|=\begin{cases}a(t),&v(t)>0,\\-a(t),&v(t)<0.\end{cases}$$

速度和加速度同号时，速率增加；异号时，速率减少。在速度为零的时刻，速率甚至可能不可导，例如这个例子的 $|4t-12|$ 在 $t=3$ 有尖角。

再对加速度求导，可以得到 Jerk（加加速度）$j(t)=a'(t)=s'''(t)$，其单位为长度除以时间的三次方。两辆车即使此刻的速度和加速度完全相同，也可能因为加速度变化方式不同而在下一刻产生不同的运动体验。

## When Does Differentiation End?

对于正整数 $m$，反复使用 Power Rule 可得

$$D_x^n x^m=m(m-1)\cdots(m-n+1)x^{m-n},\qquad 1\le n\le m.$$

这个乘积的结构很好理解：每求一次导，当前的指数就成为新的系数，指数本身减去 $1$。

当 $n=m$ 时，

$$D_x^m x^m=m!,$$

所以再求一次导就得到零。任何次数为 $m$ 的非零多项式，其 $m$ 阶导数是非零常数，更高阶导数全部为零。例如，开头的三次多项式的三阶导数 $12$，恰好就是最高次项系数 $2$ 乘以 $3!$。

但对于三角函数，继续求导并不会使信息消失。

## Discovering the Cycle of Sine and Cosine

讲义中有这样一个问题：若 $y=\sin 2x$，求 $y'''$、$y^{(4)}$ 与 $y^{(12)}$。

计算前几阶：

$$\begin{aligned}
y'&=2\cos 2x,\\
y''&=-2^2\sin 2x,\\
y'''&=-2^3\cos 2x,\\
y^{(4)}&=2^4\sin 2x.
\end{aligned}$$

到第四阶时，三角函数的形状又回到了起点，却被放大了 $16$ 倍。继续求四次导，只会再次经历同一个循环：

```text
sin 2x ─D→ 2 cos 2x ─D→ -4 sin 2x ─D→ -8 cos 2x ─D→ 16 sin 2x
   ↑                                                         │
   └────────────── same function shape, ×16 ─────────────────┘
```

这意味着我们无需真的进行十二次计算：

$$\boxed{y'''=-8\cos 2x,\quad y^{(4)}=16\sin 2x,\quad y^{(12)}=2^{12}\sin 2x.}$$

为什么循环的长度恰好为四？因为

$$\cos x=\sin\left(x+\frac\pi2\right).$$

每一次求导都可以理解为将 Sine Function 的相位增加 $\pi/2$。四次之后，累积相位为 $2\pi$，函数回到原来的形状。

这个观察给出了任意阶导数的统一表达。

**Theorem — Repeated Derivatives of Sine and Cosine**

For any constant $k$ and any nonnegative integer $n$,

$$D_x^n\sin(kx)=k^n\sin\left(kx+\frac{n\pi}{2}\right),$$

$$D_x^n\cos(kx)=k^n\cos\left(kx+\frac{n\pi}{2}\right),$$

where the factor for $n=0$ is understood to be $1$.

**Proof.** The formulas hold for $n=0$. Assume the sine formula holds for some $n$. By the Chain Rule,

$$\begin{aligned}
D_x^{n+1}\sin(kx)
&=k^{n+1}\cos\left(kx+\frac{n\pi}{2}\right)\\
&=k^{n+1}\sin\left(kx+\frac{(n+1)\pi}{2}\right).
\end{aligned}$$

The cosine formula follows by the same argument using $-\sin\theta=\cos(\theta+\pi/2)$. Hence both formulas hold by induction. $\square$

取 $k=1$，就得到讲义所提出的 $\sin x$ 与 $\cos x$ 的任意阶导数。

如果不想记相位公式，还可以只看 $n$ 除以 $4$ 的余数：

| $n\bmod 4$ | $D_x^n\sin x$ | $D_x^n\cos x$ |
|---:|---|---|
| 0 | $\sin x$ | $\cos x$ |
| 1 | $\cos x$ | $-\sin x$ |
| 2 | $-\sin x$ | $-\cos x$ |
| 3 | $-\cos x$ | $\sin x$ |

例如 $D_x^{101}\cos(3x)=-3^{101}\sin(3x)$，因为 $101\equiv1\pmod4$。高阶求导在这里变成了识别重复结构的问题，而不是重复机械计算的问题。

## Can a Function Have a First Derivative but No Second Derivative?

考虑

$$f(x)=x|x|=\begin{cases}x^2,&x\ge0,\\-x^2,&x<0.\end{cases}$$

在非零点可以分别求导。在原点，

$$f'(0)=\lim_{h\to0}\frac{h|h|}{h}=\lim_{h\to0}|h|=0.$$

因此整个导函数可以写成 $f'(x)=2|x|$。

它甚至是连续的。但是要再求一次导数时，原点处的差商为

$$\frac{f'(h)-f'(0)}h=\frac{2|h|}h.$$

右侧极限为 $2$，左侧极限为 $-2$，所以 $f''(0)$ 不存在。

原函数在原点已经拥有一条确定的切线，但它的斜率函数仍然拥有尖角。这是为什么一阶可导不能保证二阶可导的具体原因。

同样，$f''(c)=0$ 也不代表函数在附近就是直线。$f(x)=x^3$ 的二阶导数 $6x$ 在原点为零，但三阶导数等于 $6$。只看至二阶，我们会遗漏它的三阶变化。

**函数值、斜率、斜率的变化，乃至更高阶的变化，描述的是同一函数不同层次的局部信息。** 在进一步学习曲线分析与近似计算时，这些层次将帮助我们回答：知道一个点附近的若干变化信息，究竟能在多大程度上重建函数的局部形状？
