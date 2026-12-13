# Global Extrema and Existence

*全局最值与存在性 · MTH026 / §4.1*

`mth026-extreme-values`

**在寻找最好的答案之前，数学首先要回答：最好的答案是否存在？**

考虑同一个函数 $f(x)=1/x$。如果允许 $x$ 在 $[1,3]$ 中任意取值，最大的函数值显然是 $1$，最小的是 $1/3$。

现在仅仅改变一个条件：不再允许 $x=1$，但仍允许 $1<x\leq3$。

函数公式没有改变。我们依然可以取 $x=1.1,1.01,1.001$，让函数值越来越接近 $1$。

可是，不论已经选了多么接近 $1$ 的 $x$，我们总能再选一个

$$y=\frac{1+x}{2},$$

使 $1<y<x$，从而 $f(y)>f(x)$。

原来存在的最大值，竟然因为删除了一个输入而消失了。最小值 $1/3$ 却完全不受影响。

这揭示了最值问题的两部分：函数如何变化，以及哪些输入真正允许被选择。

## What exactly is a maximum?

**Definition — Global Extrema**

Let $f:S\to\mathbb R$ be a function on a nonempty set $S$, and let $c\in S$.

- $f(c)$ is the **global maximum value** of $f$ on $S$ if $f(c)\geq f(x)$ for every $x\in S$.
- $f(c)$ is the **global minimum value** of $f$ on $S$ if $f(c)\leq f(x)$ for every $x\in S$.
- An **extreme value** is either a maximum value or a minimum value.

这里有一个经常被混淆的区别：$c$ 是取得最值的位置（maximizer 或 minimizer），$f(c)$ 才是最值。定义中的比较范围是整个 $S$，而不是 $c$ 附近。

例如 $f(x)=x^2$ 在 $[-2,2]$ 上的最大值是 $4$，在 $x=-2$ 和 $x=2$ 两处取得；最小值是 $0$，在 $x=0$ 处取得。一个最大值可以对应多个位置，却不可能同时存在两个不同的最大值：若 $M,N$ 都是最大值，定义分别给出 $M\geq N$ 和 $N\geq M$，所以 $M=N$。

我们希望最大化或最小化的函数也称 **Objective Function**（目标函数）。同一个目标函数搭配不同的定义域，构成不同的最值问题。

## A boundary is not necessarily an attained value

回到 $f(x)=1/x$。比较三种定义域：

| Domain | Range $f(S)$ | Maximum | Minimum |
|---|---|---|---|
| $(0,\infty)$ | $(0,\infty)$ | 不存在 | 不存在 |
| $[1,3]$ | $[1/3,1]$ | $1$ | $1/3$ |
| $(1,3]$ | $[1/3,1)$ | 不存在 | $1/3$ |

第三行中，所有函数值都小于 $1$，而且可以无限接近 $1$。因此 $1$ 是一个精确的上边界，却不是最大值，因为没有合法输入能让函数值等于 $1$。

```text
Range of f on [1,3]:     1/3 ●════════════● 1
Range of f on (1,3]:     1/3 ●════════════○ 1
                         ● attained      ○ excluded
```

如果学过 Supremum（上确界），可以将这一点表达得更简洁：最大值存在，当且仅当值域有实数上确界并且该上确界属于值域。这里 $\sup f(S)=1$，但 $1\notin f(S)$。

这也解释为什么只证明 $f(x)\leq M$ 还不够。要证明 $M$ 是最大值，还需要找到一个合法的 $c$，满足 $f(c)=M$。Bound（界）和 Attainment（取到）缺一不可。

## The guarantee provided by continuity

**Theorem — Max-Min Existence Theorem (Extreme Value Theorem)**

If $f:[a,b]\to\mathbb R$ is continuous on the closed bounded interval $[a,b]$, then there exist $c,d\in[a,b]$ such that

$$f(c)\leq f(x)\leq f(d)\qquad\text{for every }x\in[a,b].$$

In other words, $f$ attains both a global minimum and a global maximum on $[a,b]$.

这条定理甚至不需要函数可导，也不需要知道它的公式。只要连续，而且输入被限制在一个闭且有界的区间内，两个最值就一定能取到。

为什么这三个条件能够合作？可以从一个思想实验来理解。假设我们不断挑选函数值越来越接近最大可能高度的输入。输入限制在有限区间内，无法一路逃向无穷远；闭区间又保留了可能的极限位置；连续性保证当输入逼近那个位置时，函数值也逼近该位置的实际函数值。因此逼近的高度不会与实际可以达到的高度脱节。

这是定理背后的机制，不是完整的初等证明。下面给出一个可选的严格论证，借助后续数学分析中常见的序列工具。如果暂未学过 Bolzano–Weierstrass Theorem，可以先使用上述定理。

### Why boundedness and attainment are different steps (optional proof)

**Bolzano–Weierstrass Theorem:** Every bounded real sequence has a convergent subsequence.

首先证明 $f$ 有上界。若没有上界，则对每个正整数 $n$ 都可以选择 $x_n\in[a,b]$，使 $f(x_n)>n$。由于 $(x_n)$ 有界，它有一个收敛子序列 $x_{n_k}\to c$；闭区间包含其极限，所以 $c\in[a,b]$。连续性给出 $f(x_{n_k})\to f(c)$。但 $f(x_{n_k})>n_k\to\infty$，矛盾。

于是由实数的 Least Upper Bound Property，值域存在有限上确界 $M$。对每个 $n$，由上确界定义选择 $y_n\in[a,b]$，满足

$$M-\frac1n<f(y_n)\leq M.$$

再次取收敛子序列 $y_{n_k}\to d\in[a,b]$。由夹逼定理和连续性，

$$M=\lim_{k\to\infty}f(y_{n_k})=f(d).$$

所以 $M$ 不只是上界，而且被取到。对 $-f$ 使用同一结论，得到 $f$ 的最小值。$\square$

这个证明说明：有界输入借助实数的性质提供可收敛的子序列，闭性保留其极限，连续性把逼近的函数值变成实际函数值。

## What happens when we remove a condition?

**Without continuity.** 讲义中的函数尤其值得观察：

$$g(x)=\begin{cases}x,&1\leq x<2,\\x-2,&2\leq x\leq3.\end{cases}$$

定义域是 $[1,3]$，值域却是 $[0,2)$。在 $x=2$ 左侧，函数值逼近 $2$；到达 $2$ 时突然变为 $0$。于是最小值为 $0$，最大值不存在。

**Without a closed domain.** $f(x)=x$ 在 $(0,1)$ 上连续且有界，却没有最大值也没有最小值。两个可能的极限位置都被排除。

**Without a bounded domain.** $f(x)=x$ 在 $[0,\infty)$ 上连续，定义域是闭集，却没有最大值，因为输入可以无限增大。

然而，这些反例不能反过来证明“缺少一个条件就一定没有最值”。例如常值函数 $f(x)=3$ 即使定义在整个实数轴上也同时取得最大和最小值；不连续函数 $f(x)=0$（$x<0$）、$f(x)=1$（$x\geq0$）在 $[-1,1]$ 上同样有两个最值。

所以 Extreme Value Theorem 给出的是 **Sufficient Condition**（充分条件），不是必要条件。条件不成立意味着定理不能保证结论，而非结论一定错误。

## Existence is not a search algorithm

例如 $f(x)=x^4-2x^2+3$ 在 $[-2,2]$ 上是连续的。我们还没有求导，甚至没有画出它的曲线，就已经知道它有最大值和最小值。

实际上可以通过改写直接找到最小值：

$$f(x)=(x^2-1)^2+2\geq2,$$

且 $x=\pm1$ 均在区间内，等号可达。另一方面 $0\leq x^2\leq4$，所以 $-1\leq x^2-1\leq3$，从而 $(x^2-1)^2\leq9$，在 $x=\pm2$ 处取等号。最大值为 $11$。

这个例子中，代数结构使搜索很简单。可对任意一个更复杂的连续函数，应该如何寻找那些可能取得最值的位置？

Existence Theorem 解决的是 **whether**，并不解决 **where**。接下来的 Critical Point Theorem 将利用导数，把整个连续区间的搜索缩小到一类有明确特征的候选点。
