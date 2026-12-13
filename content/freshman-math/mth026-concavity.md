# Concavity

*凹凸性 · MTH026 / §4.2*

`mth026-concavity`

假设两家公司连续四年的营业收入如下，单位为百万元。为了观察变化，暂时忽略价格变化等其他因素。

| Year | 0 | 1 | 2 | 3 |
|---|---:|---:|---:|---:|
| Company A | 10 | 14 | 20 | 28 |
| Company B | 10 | 18 | 24 | 28 |

两家公司都在增长，起点与终点甚至完全相同。但如果你希望了解它们的发展趋势，只知道「都在增长」显然不够。

把注意力转移到每年的收入增量：

$$\begin{aligned}
A &: 4\longrightarrow6\longrightarrow8,\\
B &: 8\longrightarrow6\longrightarrow4.
\end{aligned}$$

一家增长越来越快，另一家增长越来越慢。它们的区别不在于变化的方向，而在于**变化率本身如何变化**。

如果将年度离散数据换成连续、可导的函数，我们就可以利用 Concavity 描述这种区别。不过，仅凭四个离散观测点，并不能证明实际收入曲线在整个期间具有某种凹凸性；下面研究的是连续模型的数学性质。

## A Curve Has Two Kinds of Information

观察下面两个定义在 $x>0$ 的函数：

$$f(x)=x^2,\qquad g(x)=\sqrt{x}.$$

它们的导数分别为

$$f'(x)=2x>0,\qquad g'(x)=\frac1{2\sqrt{x}}>0.$$

因此二者都严格递增。但随着 $x$ 增大，$f$ 的切线越来越陡，$g$ 的切线却越来越平缓。

| $x$ | $f'(x)$ | $g'(x)$ |
|---:|---:|---:|
| $1$ | $2$ | $1/2$ |
| $4$ | $8$ | $1/4$ |
| $9$ | $18$ | $1/6$ |

这说明 Monotonicity 不能完整描述曲线的形状。我们已经利用 $f'$ 研究过 $f$ 的单调性，现在可以把 $f'$ 本身视为一个函数，研究它的单调性。

**Definition — Concavity**

Let $f$ be differentiable on an open interval $I$.

- $f$ is **concave up** on $I$ if $f'$ is increasing on $I$.
- $f$ is **concave down** on $I$ if $f'$ is decreasing on $I$.

本课程的 increasing / decreasing 指严格递增 / 递减。Concave up 常形象地称为 cup（杯形），concave down 为 cap（帽形）。有些教材采用非严格的 convex / concave 定义，允许线性区间；这里遵循本课程约定。

杯形不一定意味着函数先下降再上升，帽形也不一定意味着先上升再下降。取同一条抛物线的左半边和右半边，它们的升降方向不同，凹凸性却相同。

| | $f'>0$ | $f'<0$ |
|---|---|---|
| $f''>0$ | $e^x$：上升越来越快 | $e^{-x}$：下降越来越慢 |
| $f''<0$ | $-e^{-x}$：上升越来越慢 | $-e^x$：下降越来越快 |

以上四个函数定义于 $\mathbb R$。$f'$ 的符号决定函数值向哪个方向变化，$f''$ 的符号决定斜率向哪个方向变化。注意一个负斜率从 $-5$ 增至 $-1$，虽然数值变大，下降反而变缓。

## The Second Derivative Is a Test, Not the Definition

由定义可知，要判断凹凸性，我们其实是在判断 $f'$ 的单调性。如果令 $u=f'$，先前的 Monotonicity Theorem 就可以直接应用于 $u$。

**Theorem — Concavity Theorem**

Let $f$ be twice differentiable on an open interval $I$.

1. If $f''(x)>0$ for every $x\in I$, then $f$ is concave up on $I$.
2. If $f''(x)<0$ for every $x\in I$, then $f$ is concave down on $I$.

**Proof.** For any $x_1<x_2$ in $I$, the Mean Value Theorem applied to $f'$ gives some $\xi\in(x_1,x_2)$ such that

$$f'(x_2)-f'(x_1)=f''(\xi)(x_2-x_1).$$

Since $x_2-x_1>0$, a strictly positive $f''$ implies $f'(x_2)>f'(x_1)$; a strictly negative $f''$ implies $f'(x_2)<f'(x_1)$. The conclusion follows from the definition of concavity. $\square$

这里的 Mean Value Theorem（微分中值定理）保证某个中间位置的导数能够表达两个端点间的平均变化率。即便暂时没有学习它的证明，也可以把上面的过程理解为对 Monotonicity Theorem 的直接应用。

严格正的二阶导数是 concave up 的充分条件，却不是必要条件。例如 $f(x)=x^4$，其导函数 $4x^3$ 在整个实轴上严格递增，因此函数在整个实轴上 concave up，尽管 $f''(0)=0$。

## Why Does the Curve Look Like a Cup?

除了观察切线角度，还可以比较曲线与切线的高度。

设 $f$ 在 $I$ 上 concave up，固定 $c\in I$。它在 $c$ 处的切线为

$$L_c(x)=f(c)+f'(c)(x-c).$$

我们想比较 $f(x)$ 和 $L_c(x)$，于是研究两者的差：

$$D(x)=f(x)-L_c(x).$$

注意 $D(c)=0$，而

$$D'(x)=f'(x)-f'(c).$$

由于 $f'$ 严格递增，当 $x<c$ 时 $D'(x)<0$，当 $x>c$ 时 $D'(x)>0$。因此 $D$ 从左侧下降至零，再从零上升，得到

$$\boxed{f(x)>f(c)+f'(c)(x-c)\quad(x\ne c).}$$

对 concave down 的函数，符号全部反向，曲线位于切线下方。以 $f(x)=x^2$、$c=1$ 为例，切线 $L_1(x)=2x-1$，而误差恰好是 $(x-1)^2$。

```text
 x          0       1       2       3
 curve      0       1       4       9
 tangent   -1       1       3       5
 gap        1       0       1       4
```

凹凸性使局部线性近似不仅有误差，还具有确定的误差方向。这比单纯记住杯形、帽形更加有用：例如，当用切线估计某个 concave up 函数的值时，可以知道估计值不会高于真实值。注意这需要切点与目标点都处于同一个满足凹凸性条件的区间。

## Reading Two Layers of the Same Function

考虑讲义中的函数

$$g(x)=\frac{x}{1+x^2},\qquad x\in\mathbb R.$$

利用 Quotient Rule，

$$g'(x)=\frac{1-x^2}{(1+x^2)^2}.$$

再求导（也可以把分母写成负指数）：

$$\begin{aligned}
g''(x)&=-2x(1+x^2)^{-2}-4x(1-x^2)(1+x^2)^{-3}\\
&=\frac{-2x(1+x^2)-4x(1-x^2)}{(1+x^2)^3}\\
&=\frac{2x(x^2-3)}{(1+x^2)^3}.
\end{aligned}$$

分母始终为正，凹凸性只由 $x(x-\sqrt3)(x+\sqrt3)$ 的符号决定。二阶导数的零点把数轴分为四段：

| Interval | $(-\infty,-\sqrt3)$ | $(-\sqrt3,0)$ | $(0,\sqrt3)$ | $(\sqrt3,\infty)$ |
|---|---|---|---|---|
| $g''$ | $-$ | $+$ | $-$ | $+$ |
| Concavity | down | up | down | up |

而一阶导数的零点是 $-1,1$，不是这些分界点。综合两层信息：

| Interval | $g'$ | $g''$ | Behavior |
|---|:---:|:---:|---|
| $(-\infty,-\sqrt3)$ | − | − | 下降越来越快 |
| $(-\sqrt3,-1)$ | − | + | 下降越来越慢 |
| $(-1,0)$ | + | + | 上升越来越快 |
| $(0,1)$ | + | − | 上升越来越慢 |
| $(1,\sqrt3)$ | − | − | 下降越来越快 |
| $(\sqrt3,\infty)$ | − | + | 下降越来越慢 |

例如在 $(-\sqrt3,-1)$ 内，函数正在下降，但斜率逐渐趋向零；跨过 $-1$ 后，函数转为上升，却仍然保持 concave up，直至经过零。

这两个变化不在同一个位置发生，因为它们描述不同层次的信息。下一步要研究的 Inflection Points，正是其中凹凸性发生转换的位置。

*Course reference: MTH026 Public Slides 2026-7, PDF pp. 31–35, 40–41. 收入模型、切线误差推导及综合符号表为教学延伸。*
