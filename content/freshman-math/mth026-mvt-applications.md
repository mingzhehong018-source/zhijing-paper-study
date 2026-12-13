# Consequences of the Mean Value Theorem

*微分中值定理推论 · MTH026 / §4.6*

`mth026-mvt-applications`

假设你得到两份完整的电梯速度记录。第一部电梯和第二部电梯在每一个时刻的有向速度都完全相同。

它们的位置一定相同吗？不一定。第一部电梯可能从一楼出发，第二部从三楼出发。

但在两部电梯都正常连续运动的数学模型中，它们之间的高度差还能随时间改变吗？

如果速度完全相同，高度差就不应改变。这个直觉背后，藏着微积分中一个非常重要的事实：**导数虽然只描述变化，却能在一个区间上决定原函数的整体形状，唯一缺失的是一个常数。**

要严谨地说明这一点，需要 Mean Value Theorem。

## A Finite Difference Expressed by a Derivative

Recall the Mean Value Theorem: if $f$ is continuous on $[a,b]$ and differentiable on $(a,b)$, then there exists $c\in(a,b)$ such that

$$f(b)-f(a)=f'(c)(b-a).$$

这一等式经常被用来寻找满足条件的 $c$。但现在换一个视角：我们根本不打算找出 $c$。

如果已经知道区间内**所有**导数的符号或范围，那么无论定理选中的 $c$ 在哪里，我们都可以约束整个区间的函数值变化。

这使得导数从一个局部测量工具，变成了证明全局性质的工具。

## Theorem — Monotonicity Theorem

Let $f$ be continuous on an interval $I$ and differentiable at every interior point of $I$.

- If $f'(x)>0$ at every interior point of $I$, then $f$ is strictly increasing on $I$.
- If $f'(x)<0$ at every interior point of $I$, then $f$ is strictly decreasing on $I$.

所谓严格递增，是指对任意 $x_1,x_2\in I$，只要 $x_1<x_2$，就有 $f(x_1)<f(x_2)$。注意它描述的是任意两个点之间的关系，而不是某个点的局部斜率。

### Proof

Choose any $x_1,x_2\in I$ with $x_1<x_2$.

Since $I$ is an interval, $[x_1,x_2]\subseteq I$. By the Mean Value Theorem, there exists $c\in(x_1,x_2)$ such that

$$f(x_2)-f(x_1)=f'(c)(x_2-x_1).$$

If $f'(x)>0$ throughout the interior of $I$, then $f'(c)>0$. Also, $x_2-x_1>0$. Hence

$$f(x_2)-f(x_1)>0.$$

Thus $f(x_2)>f(x_1)$, and $f$ is strictly increasing on $I$.

If $f'(x)<0$ throughout the interior, the same equality gives $f(x_2)-f(x_1)<0$. Thus $f$ is strictly decreasing. $\blacksquare$

证明中最值得注意的是 $x_1,x_2$ 的任意性。我们没有只检查某个小区间，也没有依靠图像猜测趋势，而是证明了区间内每一对有序点都满足正确的大小关系。

### Weak inequalities and the missing converse

如果把导数条件放宽为 $f'(x)\ge0$，相同的证明会给出

$$f(x_2)-f(x_1)\ge0.$$

此时只能直接保证 Non-decreasing（非递减）。类似地，$f'\le0$ 保证 Non-increasing（非递增）。

| Derivative condition throughout the interior | Guaranteed behavior |
|---|---|
| $f'>0$ | Strictly increasing |
| $f'\ge0$ | Non-decreasing |
| $f'=0$ | Constant |
| $f'\le0$ | Non-increasing |
| $f'<0$ | Strictly decreasing |

表中是充分条件，不是所有结论的等价条件。例如 $f(x)=x^3$ 在整个实数轴上严格递增，但 $f'(0)=0$。一个孤立的水平切点不会必然破坏严格递增。

## Theorem — Zero Derivative Implies Constancy

Let $H$ be differentiable on an open interval $I$. If $H'(x)=0$ for every $x\in I$, then $H$ is constant on $I$.

事实上，取任意 $x_1<x_2$ 于 $I$ 内，由 MVT，

$$H(x_2)-H(x_1)=H'(c)(x_2-x_1)=0.$$

由于这两个点可以任意选择，整个区间上的函数值都相同。

注意：只有某个点的导数为零并不够。例如 $H(x)=x^2$ 满足 $H'(0)=0$，但显然不是常数函数。这里需要的是整个区间的导数恒为零。

## What Does Differentiation Forget?

观察这三个函数：

$$F_1(x)=x^2-3,\qquad F_2(x)=x^2,\qquad F_3(x)=x^2+5.$$

无论选择哪一个，导数都是

$$F_1'(x)=F_2'(x)=F_3'(x)=2x.$$

| $x$ | $F_1(x)$ | $F_2(x)$ | $F_3(x)$ | Common derivative |
|---:|---:|---:|---:|---:|
| $-1$ | $-2$ | $1$ | $6$ | $-2$ |
| $0$ | $-3$ | $0$ | $5$ | $0$ |
| $2$ | $1$ | $4$ | $9$ | $4$ |

这些抛物线的斜率变化完全一样，差别仅在于竖直位置。Differentiation 消除了常数，因此不同函数可能具有相同的导数。

但我们还不知道反方向是否成立：除了加减常数，是否可能通过其他方式改变一个函数，而让它在每一点的导数都不变？

与其同时研究两个函数，不如将它们的差视为一个新的函数。

## Theorem — Functions with the Same Derivative

Let $F$ and $G$ be differentiable on an open interval $I$. If

$$F'(x)=G'(x)\qquad\text{for all }x\in I,$$

then there exists a constant $C\in\mathbb R$ such that

$$\boxed{F(x)=G(x)+C\qquad\text{for all }x\in I.}$$

### Proof

Define an auxiliary function $H:I\to\mathbb R$ by

$$H(x)=F(x)-G(x).$$

Then $H$ is differentiable on $I$ and

$$H'(x)=F'(x)-G'(x)=0$$

for every $x\in I$.

Choose a fixed point $x_0\in I$ and let $C=H(x_0)$. For any $x\in I$ with $x\ne x_0$, the Mean Value Theorem applied between $x$ and $x_0$ gives a point $c$ strictly between them such that

$$H(x)-H(x_0)=H'(c)(x-x_0)=0.$$

The same equality is trivial when $x=x_0$. Consequently,

$$H(x)=H(x_0)=C\qquad\text{for all }x\in I.$$

Substituting the definition of $H$ gives $F(x)=G(x)+C$. $\blacksquare$

反过来，如果 $F(x)=G(x)+C$，直接求导便有 $F'(x)=G'(x)$。所以在一个区间上，两个可导函数具有完全相同的导数，等价于它们相差一个常数。

## Recovering a Function from Its Derivative

设我们只知道一个函数满足

$$F'(x)=3x^2-4,\qquad x\in\mathbb R.$$

通过已有求导知识，可以找到一个具有这个导数的函数：

$$G(x)=x^3-4x.$$

由于

$$G'(x)=3x^2-4=F'(x),$$

刚刚证明的定理告诉我们，所有可能的 $F$ 都必须具有形式

$$F(x)=x^3-4x+C.$$

如果再知道 $F(2)=7$，便有

$$7=8-8+C\quad\Longrightarrow\quad C=7.$$

所以

$$\boxed{F(x)=x^3-4x+7.}$$

这个过程不只是猜中一个函数。定理保证没有其他形状完全不同、却满足相同导数和初始条件的函数被遗漏。

这正是后续 Antiderivatives（原函数）中出现任意常数 $C$ 的理论理由：求导时丢失了竖直位置信息，反向恢复函数时需要一个额外的函数值才能找回它。

## Why the Domain Must Be an Interval

考虑定义域 $D=\mathbb R\setminus\{0\}$ 上的函数

$$F(x)=\begin{cases}x+1,&x<0,\\x+5,&x>0,\end{cases}\qquad G(x)=x.$$

对所有 $x\in D$，均有

$$F'(x)=G'(x)=1.$$

然而

$$F(x)-G(x)=\begin{cases}1,&x<0,\\5,&x>0.\end{cases}$$

它们在整个定义域上并不存在一个共同的差值常数。

```text
x < 0              x = 0            x > 0
F − G = 1     ──────  ×  ──────    F − G = 5
                 domain gap
```

在左半轴上，一个常数足以描述差值；在右半轴上，另一个常数也足够。但是两个半轴之间存在定义域的空隙。MVT 无法跨过这个空隙使用，因此无法约束两个区域的相对高度。

这就是 Interval 假设在证明中的作用。后来遇到 $1/x$ 的原函数时，$x>0$ 和 $x<0$ 两个区间上的积分常数原则上可以独立选取。

## Comparing Two Functions Instead of One

假设 $F'(x)\ge G'(x)$ 在某个区间内处处成立。沿用上面的构造，令 $H=F-G$，则

$$H'(x)=F'(x)-G'(x)\ge0.$$

所以 $H$ 非递减。如果在 $a$ 处有 $F(a)=G(a)$，那么对于区间内所有 $x\ge a$，

$$F(x)-G(x)=H(x)\ge H(a)=0.$$

也就是说，只要两条曲线从相同高度出发，而且第一条曲线此后的导数始终不小于第二条，那么第一条曲线就不会落到第二条下方。

试着用它证明一个常见不等式：

$$\ln(1+x)<x\qquad(x>0).$$

令 $H(x)=x-\ln(1+x)$，在 $[0,x]$ 上连续，内部可导，且

$$H'(t)=1-\frac1{1+t}=\frac{t}{1+t}>0\qquad(t>0).$$

因此 $H$ 在 $[0,x]$ 上严格递增，于是

$$H(x)>H(0)=0.$$

整理即得所需结论。

如果 $-1<x<0$，$H'(t)<0$ 在 $(x,0)$ 成立，所以 $H(x)>H(0)=0$ 依然成立。最终得到更完整的结论：

$$\ln(1+x)\le x\qquad(x>-1),$$

且等号仅在 $x=0$ 成立。

由此可见，MVT 的几个推论其实来自同一个机制：用一个内部点的导数表达两端之差；如果我们能够统一控制所有内部点的导数，就能够控制任意两个端点的函数值关系。

<!-- 课程依据：Lecture 9，PDF pp.10–11；定义域反例、原函数联系及不等式应用为教学拓展。 -->
