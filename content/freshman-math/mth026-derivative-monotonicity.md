# Monotonicity Theorem

*导数与单调性 · MTH026 / §4.2*

`mth026-derivative-monotonicity`

**如果在整个区间内，每一点的局部变化都遵循同一方向，这些局部信息就可以约束整个区间的大小关系。**

导数定义只描述一个点附近的变化。单调性却要比较区间上任意两个点的函数值。

例如，对于

$$f(x)=2x^3-3x^2-12x+7,$$

我们或许不容易直接比较 $f(3.2)$ 和 $f(3.7)$，但若知道函数在这两个位置之间始终具有正导数，就可以不计算这两个复杂的数值，直接判断 $f(3.2)<f(3.7)$。

为什么无数个局部的斜率信息，可以组成一个关于整个区间的判断？这正是 Monotonicity Theorem 要解决的问题。

## Definition — Increasing and Decreasing Functions

Let $f$ be defined on an interval $I$.

- $f$ is **increasing** on $I$ if, for every $x_1,x_2\in I$, $x_1<x_2$ implies $f(x_1)<f(x_2)$.
- $f$ is **decreasing** on $I$ if, for every $x_1,x_2\in I$, $x_1<x_2$ implies $f(x_1)>f(x_2)$.
- $f$ is **strictly monotonic** on $I$ if it is either increasing or decreasing on $I$.

按照本课程讲义，increasing 与 decreasing 本身就是严格单调的含义。另一些教材可能用 increasing 表示允许相等的非减情形，因此需要留意术语约定。

为了区分这两种情况，我们额外引入：$f$ is **nondecreasing** if $x_1<x_2$ implies $f(x_1)\leq f(x_2)$; it is **nonincreasing** if $x_1<x_2$ implies $f(x_1)\geq f(x_2)$.

严格单调比较的是任意两点，而不仅仅是相邻的若干样本点。一个总体向上但中间有下降的函数，不是严格递增函数。

## From a local slope to an entire interval

如果 $f'(c)>0$，由导数定义

$$\lim_{h\to0}\frac{f(c+h)-f(c)}h=f'(c)>0.$$

根据极限的 Local Sign Preservation，当非零的 $h$ 足够接近零时，差商为正。由分母符号可推出：

$$\begin{cases}f(c+h)>f(c),&h>0,\\f(c+h)<f(c),&h<0.\end{cases}$$

这只告诉我们附近的点相对于 $c$ 的高度关系，并没有直接比较区间上的任意两点。

如果整个区间内部的每一点都具有正导数，才可以获得全局的单调性结论。注意不能由单独一个点的正导数，就断定某个指定的大区间一定递增。

**Theorem — Monotonicity Theorem**

Let $f$ be continuous on an interval $I$ and differentiable at every interior point of $I$.

1. If $f'(x)>0$ at every interior point of $I$, then $f$ is increasing on $I$.
2. If $f'(x)<0$ at every interior point of $I$, then $f$ is decreasing on $I$.

The corresponding weak inequalities $f'(x)\geq0$ and $f'(x)\leq0$ imply that $f$ is nondecreasing and nonincreasing, respectively.

这里定理同时要求区间内部可导，并且函数在所研究的区间连续，包括被包含的端点。正式证明将在 §4.6 Consequences of the Mean Value Theorem 中建立；目前可以把它作为已知定理使用，而不需要提前掌握 Mean Value Theorem。

连续性为何不能被随意忽略？例如在 $[0,1]$ 上定义 $f(x)=x$（$0\leq x<1$），但令 $f(1)=-1$。所有内部点都满足 $f'(x)=1>0$，然而右端点突然跳到最低处，整个闭区间不再递增。

## Does a horizontal tangent stop an increasing function?

考虑 $f(x)=x^3$，它满足

$$f'(x)=3x^2\geq0,$$

且在 $x=0$ 处导数为零。难道整个函数不再严格递增了吗？

可以先用原始定义核对。对于任意 $x_1<x_2$，

$$f(x_2)-f(x_1)=(x_2-x_1)(x_2^2+x_1x_2+x_1^2).$$

第二个因子等于

$$\left(x_2+\frac{x_1}{2}\right)^2+\frac34x_1^2,$$

只有 $x_1=x_2=0$ 才可能等于零，这与 $x_1<x_2$ 矛盾。因此两个因子均为正，$f(x_2)>f(x_1)$。

所以严格递增与每一点的导数严格为正并不等价。

更有用的是理解什么情况下非负导数足以保证严格递增。由 Monotonicity Theorem 的弱形式，$f'(x)\geq0$ 保证函数非减。若存在两个不同点 $u<v$ 使 $f(u)=f(v)$，则每个 $t\in(u,v)$ 都必须满足

$$f(u)\leq f(t)\leq f(v)=f(u).$$

于是 $f$ 在整个 $[u,v]$ 上为常值，内部导数处处为零。这揭示了阻碍严格递增的真正原因：不是出现一个水平切点，而是出现一整段平坦区间。

因此，若 $f'\geq0$ 且每个非空内部开子区间至少有一个点满足 $f'>0$，那么 $f$ 严格递增。讲义中“导数只在孤立点等于零”是这一条件的常见充分情形；严格递减有对应结论。

比如 $g(x)=x-\sin x$ 在 $[0,\infty)$ 上满足

$$g'(x)=1-\cos x\geq0,$$

导数仅在 $x=2k\pi$（$k$ 为整数）处为零，因而严格递增。它可以时而变化很快、时而变化很慢，甚至短暂出现水平切线，但不会出现真正的下降或一整段平坦。

```text
f'(x):  positive   0   positive    0   positive
                 ·                  ·
 f(x):  increasing throughout — isolated horizontal tangents allowed
```

## Reading intervals from the derivative

现在回到开篇多项式。

$$\begin{aligned}f(x)&=2x^3-3x^2-12x+7,\\f'(x)&=6x^2-6x-12=6(x+1)(x-2).\end{aligned}$$

函数是多项式，定义域为 $\mathbb R$，处处可导。导数的零点是 $-1$ 与 $2$，这两个点把数轴分为三个区间。

在每段区间中，两个线性因子的符号是固定的。与其选择许多点验证，不如直接分析因子的符号：

| Interval | $x+1$ | $x-2$ | $f'(x)$ | Behaviour |
|---|:---:|:---:|:---:|---|
| $(-\infty,-1)$ | $-$ | $-$ | $+$ | Increasing |
| $(-1,2)$ | $+$ | $-$ | $-$ | Decreasing |
| $(2,\infty)$ | $+$ | $+$ | $+$ | Increasing |

```text
f'(x)      + + +    0     − − −    0    + + +
x       ────────────●──────────────●────────────→
                   -1              2
f(x)          ↗             ↘            ↗
```

由于 $f$ 在分界点连续，并且单调性定理只要求区间内部导数的严格符号，我们可以把有限端点纳入相邻的单调区间：

$$\boxed{\begin{aligned}
&\text{Increasing on }(-\infty,-1]\text{ and }[2,\infty),\\
&\text{Decreasing on }[-1,2].
\end{aligned}}$$

分界点同时属于两个区间并没有矛盾，因为严格单调比较的是各自区间内部任意两个不同位置。

### A rational function

再看讲义中的

$$g(x)=\frac{x}{1+x^2}.$$

分母在整个实数轴上严格为正，函数处处连续可导。应用 Quotient Rule：

$$g'(x)=\frac{(1+x^2)-2x^2}{(1+x^2)^2}=\frac{(1+x)(1-x)}{(1+x^2)^2}.$$

分母始终为正，因此只需研究分子。导数在 $(-1,1)$ 为正，两侧为负。

所以 $g$ 在 $[-1,1]$ 递增，在 $(-\infty,-1]$ 和 $[1,\infty)$ 递减。

导数的代数形式并不复杂，但其中隐藏着一个重要的选择：寻找符号，而非计算导数的具体数值。正负号已经足够提供全区间的顺序信息。

## Never join across a gap blindly

对于 $h(x)=1/x$，有

$$h'(x)=-1/x^2<0\qquad(x\ne0).$$

它在 $(-\infty,0)$ 和 $(0,\infty)$ 上分别严格递减。但如果说它在整个定义域 $\mathbb R\setminus\{0\}$ 上递减，就会出错：$-1<1$，而 $h(-1)=-1<1=h(1)$。

Monotonicity Theorem 适用于 Interval。一个不属于定义域的分界点不能被跳过，更不能把两段单调区间直接合并为一个全局的顺序结论。

也并非所有不可导点都阻止单调性。例如 $|x|$ 在 $0$ 不可导，但依然分别在 $(-\infty,0]$ 递减、在 $[0,\infty)$ 递增。关键是对每个连续区间独立验证，再根据实际函数值和连续性决定是否能够拼接。

## Why monotonicity gives an inverse

严格单调函数还有一个非常重要的性质：它不会把两个不同的输入映射成同一个输出。假设 $x_1<x_2$，严格递增就保证 $f(x_1)<f(x_2)$，严格递减则保证反向的不等式。无论哪种情况，$f(x_1)\ne f(x_2)$。

因此严格单调函数是 One-to-One（单射），并在自己的值域上有 Inverse Function。

例如，$p(x)=x^5+2x+1$ 满足

$$p'(x)=5x^4+2>0\quad(x\in\mathbb R),$$

所以 $p$ 严格递增并存在反函数。进一步，由 $p(x)\to\pm\infty$ 当 $x\to\pm\infty$，以及连续性，其值域为整个实数轴，反函数也在整个实数轴上有定义。

注意我们甚至没有求出反函数的具体表达式，就已经知道它存在且每个输出只对应唯一输入。

**导数给出变化方向；单调性定理把方向转化为任意两点的顺序关系。** 接下来，这个顺序关系能够直接帮助我们证明不等式、判断方程的解是否唯一。
