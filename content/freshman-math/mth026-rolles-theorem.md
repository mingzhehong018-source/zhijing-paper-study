# Rolle's Theorem

*罗尔定理 · MTH026 / §4.6*

`mth026-rolles-theorem`

想象你乘坐一部电梯，从一楼出发，过了一段时间又回到一楼。中途它去了几楼、有没有停下来接乘客，你都不知道。

如果电梯的位置随时间连续变化，而且每个中间时刻都具有确定的瞬时速度，那么即使没有任何中途记录，我们也能保证：**在出发与返回之间，至少有一个时刻，它的瞬时速度为零。**

这里的零速度并不一定意味着电梯停留了一段时间。它可能只在改变运动方向的那个瞬间出现。

为什么仅凭两个时刻的位置相同，就能对中间某个时刻的速度作出如此确定的判断？

## Theorem — Rolle's Theorem

Let $a<b$. Suppose that $f:[a,b]\to\mathbb R$ satisfies:

- $f$ is continuous on $[a,b]$;
- $f$ is differentiable on $(a,b)$;
- $f(a)=f(b)$.

Then there exists at least one $c\in(a,b)$ such that

$$\boxed{f'(c)=0.}$$

从几何上看，曲线的两个端点位于同一高度，只要曲线连续且内部可导，那么在两端之间至少存在一条 Horizontal Tangent Line（水平切线）。

```text
                 ──●──  horizontal tangent
                ╱  c  ╲
              ╱         ╲
    f(a)  A ● · · · · · · ● B  f(b)
            a      c      b       x
```

这只是其中一种可能形状。曲线可以在相同高度的两个端点之间反复起伏，因此水平切线也可能不止一条。

注意定理的结论是 Existence（存在性），而不是 Uniqueness（唯一性）。它没有要求 $c$ 在区间的正中央，也没有要求 $f(c)$ 等于两个端点的函数值。

## Why Must the Curve Become Horizontal?

我们先不急着计算导数，而是研究曲线的高度。

记两个端点的共同高度为 $k$，即

$$f(a)=f(b)=k.$$

假设曲线在内部的某个位置高于 $k$。那么，它在整个区间内所达到的最高点，一定比两个端点更高。

但是，如何保证这个最高点真的存在，而不仅仅是一个不断接近、却永远无法到达的高度？

这就需要此前学习的 Max-Min Existence Theorem（最值存在定理）：连续函数在闭有界区间上一定能取到 Maximum 和 Minimum。

因此，若曲线曾经高于 $k$，它的全局最大值必然在某个内部点取得。

同样，如果曲线从未高于 $k$，却曾经低于 $k$，它的全局最小值就必然在某个内部点取得。

而在一个可导的内部极值点，Critical Point Theorem 保证导数为零。

我们由此得到一条非常清楚的逻辑链：

$$\begin{gathered}
\text{Continuity on a closed interval}\\
\Downarrow\\
\text{Attainment of extrema}\\
\Downarrow\quad (f(a)=f(b),\ f\text{ nonconstant})\\
\text{At least one interior extremum}\\
\Downarrow\quad (\text{Differentiability})\\
f'(c)=0.
\end{gathered}$$

还剩下一种容易被忽略的情况：如果曲线既不高于 $k$，也不低于 $k$，它就始终等于 $k$。此时每一个内部点的导数都是零，结论依然成立。

## Proof — From Extrema to a Stationary Point

By the Max-Min Existence Theorem, there exist $p,q\in[a,b]$ such that

$$m=f(p)=\min_{x\in[a,b]}f(x),\qquad M=f(q)=\max_{x\in[a,b]}f(x).$$

**Case 1: $M=m$.**

For every $x\in[a,b]$,

$$m\le f(x)\le M=m.$$

Hence $f$ is constant on $[a,b]$. Choosing $c=(a+b)/2$ gives $f'(c)=0$.

**Case 2: $M>m$.**

Let $k=f(a)=f(b)$. Since $m\le k\le M$ and $M>m$, at least one of the inequalities $M>k$ or $m<k$ must hold.

If $M>k$, then neither endpoint can attain $M$. Consequently, $q\in(a,b)$.

If $m<k$, then neither endpoint can attain $m$. Consequently, $p\in(a,b)$.

In either case, $f$ attains a local extremum at an interior point $c$. Since $f$ is differentiable at $c$, the Critical Point Theorem implies

$$f'(c)=0.\qquad\blacksquare$$

这里真正重要的并不是“两端一样高”这一图像本身，而是它能够排除某些极值出现在端点的可能性。Continuity 负责保证极值存在，端点条件负责把至少一个极值推向内部，Differentiability 则将内部极值转化为导数为零的结论。

## Finding Every Possible Point

考虑

$$f(x)=x^3-x,\qquad x\in[-1,1].$$

多项式在闭区间上连续，在内部可导，而且

$$f(-1)=f(1)=0.$$

所以在开始计算之前，我们已经知道至少存在一个满足 Rolle's Theorem 的点。

现在求出所有这样的点：

$$f'(x)=3x^2-1.$$

令 $f'(c)=0$，得到

$$3c^2=1\quad\Longrightarrow\quad c=\pm\frac1{\sqrt3}.$$

两个解都在 $(-1,1)$ 内。

| Position | Function value | Tangent slope |
|---|---:|---:|
| $-1$ | $0$ | $2$ |
| $-1/\sqrt3$ | $2/(3\sqrt3)$ | $0$ |
| $0$ | $0$ | $-1$ |
| $1/\sqrt3$ | $-2/(3\sqrt3)$ | $0$ |
| $1$ | $0$ | $2$ |

曲线先上升到一个局部最大值，再下降穿过横轴，随后经过局部最小值并重新上升。两个水平切点都满足定理，而区间中点 $0$ 反倒不满足。

这也揭示了定理与求导计算的分工：定理保证解存在，函数的具体表达式负责告诉我们解在哪里、共有几个。

## Can We Remove Any Assumption?

每一个条件都承担了不同的任务。尝试删除其中一个条件，而保持另外两个条件不变。

### Without Continuity

On $[0,1]$, define

$$f(x)=\begin{cases}0,&x=0\text{ or }x=1,\\x,&0<x<1.\end{cases}$$

两个端点相等，内部处处可导。但是函数在 $1$ 处不连续，内部始终有 $f'(x)=1$。

它可以通过端点处的跳跃回到原高度，并不需要在内部出现水平切线。

### Without Differentiability

Let $f(x)=|x|$ on $[-1,1]$. 它连续，且 $f(-1)=f(1)=1$。

然而

$$f'(x)=\begin{cases}-1,&x<0,\\1,&x>0,\end{cases}$$

而 $f'(0)$ 不存在。曲线确实在内部改变了方向，但改变方向的方式是一个尖角，而不是水平切线。

### Without Equal Endpoints

Let $f(x)=x$ on $[0,1]$. 它连续且可导，但 $f(0)\ne f(1)$，并且内部处处有 $f'(x)=1$。

曲线可以始终保持同一上升方向，不需要回到原来的高度。

这三组反例表明，每一个假设都是一般性保证所必需的。当然，缺少某个条件的具体函数仍然可能碰巧存在水平切线；不能应用定理，不等于结论必然错误。

## A Way to Count Roots Without Solving an Equation

Rolle's Theorem 还有一个不太直观的用途：它可以帮助我们判断一个方程有多少个实根，而不必先解出所有根。

如果可导函数 $f$ 存在两个不同的零点 $r_1<r_2$，那么

$$f(r_1)=f(r_2)=0.$$

在 $[r_1,r_2]$ 上应用 Rolle's Theorem，必然得到一个 $c\in(r_1,r_2)$，满足 $f'(c)=0$。

也就是说，**两个不同的零点之间，至少存在一个导数的零点。**

现在考虑方程

$$x^5+x-1=0.$$

五次方程未必有方便的求根公式，但我们并不一定需要求根公式才能知道它有几个实根。

令 $F(x)=x^5+x-1$。

首先，$F(0)=-1$，$F(1)=1$。由 Intermediate Value Theorem，至少存在一个 $r\in(0,1)$ 使得 $F(r)=0$。

接下来假设存在两个不同的实根。Rolle's Theorem 将保证它们之间存在一点 $c$ 使 $F'(c)=0$。

可是

$$F'(x)=5x^4+1\ge1>0$$

对任意实数都成立，产生矛盾。

因此原方程恰好有一个实根。

进一步，如果 $f$ 有 $n$ 个不同的零点且在它们之间连续、内部可导，那么相邻零点划分出 $n-1$ 个互不重叠的开区间。每个区间中至少有一个 $f'$ 的零点，因而 $f'$ 至少有 $n-1$ 个不同零点。

这里统计的是不同零点，而不是按代数重数统计的根。

## From Horizontal to Parallel

如果两个端点的高度不同呢？此时水平切线未必存在，但是我们可以尝试寻找一条与端点割线平行的切线。

设 $\ell(x)$ 是连接 $(a,f(a))$ 与 $(b,f(b))$ 的直线。考虑曲线相对于该直线的高度差

$$h(x)=f(x)-\ell(x).$$

虽然原函数的两个端点不一定相等，但 $h(a)=h(b)=0$。

Rolle's Theorem 告诉我们，$h'(c)=0$，于是

$$f'(c)=\ell'(c)=\frac{f(b)-f(a)}{b-a}.$$

这正是 Mean Value Theorem 的构造起点。Rolle's Theorem 不只是一个关于水平切线的特殊结论；它还提供了一种把一般斜率问题化为零导数问题的方法。

<!-- 课程依据：Lecture 9，PDF pp.2–3；零点个数应用、反例及连接 MVT 的说明为教学拓展。 -->
