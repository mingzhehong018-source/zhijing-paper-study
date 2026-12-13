# Infinite Limits

*无穷极限 · MTH026 / §2.4*

**Node ID:** `mth026-infinite-limits`

一家公司出售同一种产品。假设固定成本为 10,000 元，每件产品的售价比单位可变成本高 $m$ 元。那么在 $m>0$ 的条件下，理论上的盈亏平衡销量为

$$Q(m)=\frac{10000}{m}.$$

| 单件贡献利润 $m$（元） | 盈亏平衡销量 $Q(m)$（件） |
|---:|---:|
| 10 | 1,000 |
| 1 | 10,000 |
| 0.1 | 100,000 |
| 0.01 | 1,000,000 |

这里暂时忽略销量必须取整数及市场容量等现实限制。随着单件贡献利润从正的一侧趋近于零，所需销量越来越大。更准确地说，对于任何预先设定的销量上限，都可以找到足够小的正利润，使理论盈亏平衡销量超过这个上限。

输入趋近的是一个有限数 0，而输出却不会趋近任何有限数。

这就是 Infinite Limit（无穷极限）。它与之前的 Limits at Infinity（无穷远处的极限）描述的是不同的事情：前者关心输出能否突破所有有限界限，后者关心输入走向无穷远后发生什么。

## Definition — Infinite Limits

Let $f:D\to\mathbb R$, and let $a$ be an accumulation point of $D$.

We write

$$\lim_{x\to a}f(x)=+\infty$$

if, for every $M>0$, there exists $\delta>0$ such that

$$\forall x\in D,\quad 0<|x-a|<\delta\implies f(x)>M.$$

Similarly, we write

$$\lim_{x\to a}f(x)=-\infty$$

if, for every $M>0$, there exists $\delta>0$ such that

$$\forall x\in D,\quad 0<|x-a|<\delta\implies f(x)<-M.$$

这里的 $M$ 不再是允许的误差，而是我们希望函数值突破的高度。给出任何有限的正数 $M$，都必须能够找到一个统一的去心邻域，使里面所有合法输入对应的函数值满足要求。

在 One-Sided Infinite Limits（单侧无穷极限）中，只需将输入条件分别改为

$$0<x-a<\delta\quad\text{(right-hand)},$$

$$0<a-x<\delta\quad\text{(left-hand)}.$$

讨论单侧极限时，假设定义域确实可以从相应一侧任意接近 $a$。

值得注意的是，$+\infty$ 与 $-\infty$ 不是实数。讲义把这种情形称为 “exists in the infinite sense”。它描述了一种确定的发散方式，但并不意味着存在一个有限的实数极限。

## How a Small Denominator Creates a Large Output

最基本的例子是

$$f(x)=\frac1x.$$

当 $x>0$ 时，要使函数值大于预先给出的 $M>0$，只需要求

$$\frac1x>M\iff 0<x<\frac1M.$$

这次甚至可以直接构造出定义中的邻域：取 $\delta=1/M$，便有

$$\boxed{\lim_{x\to0^+}\frac1x=+\infty.}$$

当 $x<0$ 时，$1/x$ 为负。要使它小于 $-M$，可以写成

$$\frac1x=-\frac1{|x|}<-M\iff 0<|x|<\frac1M.$$

于是

$$\boxed{\lim_{x\to0^-}\frac1x=-\infty.}$$

| 从左侧接近 0 | $1/x$ | 从右侧接近 0 | $1/x$ |
|---:|---:|---:|---:|
| $-0.1$ | $-10$ | $0.1$ | $10$ |
| $-0.01$ | $-100$ | $0.01$ | $100$ |
| $-0.001$ | $-1000$ | $0.001$ | $1000$ |

我们不能因此写出 $\lim_{x\to0}1/x=+\infty$，也不能写成 $-\infty$。因为左右两侧发散的方向不同。

如果把函数换成 $1/x^2$，分母在左右两侧都为正。对任意 $M>0$，取 $\delta=1/\sqrt M$，就有

$$0<|x|<\delta\implies \frac1{x^2}>M.$$

因此 $\lim_{x\to0}1/x^2=+\infty$。

两个函数虽然都在原点附近无界，但只有后者在两侧具有相同的无穷极限。

## A General Mechanism: Nonzero over Vanishing

假设我们遇到一个分式 $p(x)/q(x)$，且在所研究的方向上

$$p(x)\to L\ne0,\qquad q(x)\to0.$$

只要分母最终不为零，分式的绝对值就会无限增大。但要确定趋向正无穷还是负无穷，还必须检查分母的符号。

**Theorem — Infinite Limit of a Quotient**

Suppose $p(x)\to L\ne0$ and $q(x)\to0$ as $x\to a$ (possibly from one side), and suppose $q(x)$ is nonzero for all admissible $x$ sufficiently close to $a$, excluding $a$. Then

$$\left|\frac{p(x)}{q(x)}\right|\to+\infty.$$

If $q(x)$ has a constant sign sufficiently close to $a$ in the specified direction, then the quotient tends to $+\infty$ when that sign agrees with the sign of $L$, and to $-\infty$ otherwise.

### Why the Numerator Matters

由 Local Sign Preservation，$p(x)$ 最终与 $L$ 同号，而且

$$|p(x)|>\frac{|L|}{2}.$$

给定任意 $M>0$，利用 $q(x)\to0$，可以进一步缩小邻域，使得

$$0<|q(x)|<\frac{|L|}{2M}.$$

两项估计同时成立时，

$$\left|\frac{p(x)}{q(x)}\right|>\frac{|L|/2}{|L|/(2M)}=M.$$

这就证明了绝对值趋于正无穷。最后，由分子和分母的最终符号决定商的符号。$\square$

这一推导也解释了为什么不能直接使用 Quotient Law 得出 $L/0$。有限极限的商法则要求分母极限非零，而这里的无穷极限依靠的是另一种误差估计。

记号 $0^+$ 表示趋向零且最终为正，$0^-$ 表示趋向零且最终为负。它们不是两个不同的实数零，而是对趋近方向的简写。

| Numerator limit | Denominator behavior | Quotient behavior |
|---|---|---|
| $L>0$ | $0^+$ | $+\infty$ |
| $L>0$ | $0^-$ | $-\infty$ |
| $L<0$ | $0^+$ | $-\infty$ |
| $L<0$ | $0^-$ | $+\infty$ |

## Reading a Rational Function from Both Sides

考虑讲义中的函数

$$F(x)=\frac{x+1}{x^2-5x+6}=\frac{x+1}{(x-2)(x-3)}.$$

当 $x\to2$ 时，$x+1\to3$，$x-3\to-1$，真正趋向零的因子只有 $x-2$。因此先将其写成

$$F(x)=\underbrace{\frac{x+1}{x-3}}_{\to-3}\cdot\frac1{x-2}.$$

如此一来，决定函数大小的部分与决定符号的部分变得清楚了。

| 位置（足够靠近 2） | $x+1$ | $x-2$ | $x-3$ | $F(x)$ |
|---|---|---|---|---|
| $x<2$ | $+$ | $-$ | $-$ | $+$ |
| $x>2$ | $+$ | $+$ | $-$ | $-$ |

根据上面的定理，

$$\lim_{x\to2^-}F(x)=+\infty,\qquad \lim_{x\to2^+}F(x)=-\infty.$$

我们还可以考察 $x=3$：此时 $(x+1)/(x-2)\to4>0$，所以

$$\lim_{x\to3^-}F(x)=-\infty,\qquad \lim_{x\to3^+}F(x)=+\infty.$$

在求无穷极限时，因式分解的价值不只是把分母写得更简单，还能直接揭示是哪个因子引起了发散，以及它在目标点两侧如何改变符号。

若某个零因子是偶数次幂，它在两侧保持非负；若是奇数次幂，则穿过零点时会改变符号。例如 $1/(x-2)^2$ 的两侧都趋于正无穷，而 $1/(x-2)^3$ 的两侧异号。

## Why Zero over Zero Is Different

如果分子也趋于零，上面的机制就不再成立。因为我们失去了分子与零之间固定的正距离。

考察 $x\to0^+$ 时的三个分式：

$$\frac{x^2}{x}=x\to0,$$

$$\frac{x}{x}=1\to1,$$

$$\frac{x}{x^2}=\frac1x\to+\infty.$$

三者代入时都呈现 $0/0$，最终行为却完全不同。这意味着分母趋于零并不足以决定结果；必须比较分子和分母各自消失的速度。

同样，当 $q(x)$ 的符号在任意小邻域内仍不断变化时，$|p(x)/q(x)|\to+\infty$ 也不一定意味着商本身趋于某一个方向的无穷大。绝对值增大与符号稳定是两件不同的事情。

## Unbounded Is Not the Same as Tending to Infinity

一个函数只要在任意小邻域内出现任意大的取值，就是局部无界的。但无穷极限要求的是更强的结论：一旦足够接近目标点，所有合法的函数值都必须突破给定阈值。

例如

$$g(x)=\frac{1+\sin(1/x)}{x^2},\qquad x\ne0.$$

取 $x_n=1/(\pi/2+2\pi n)$，则 $x_n\to0^+$ 且 $\sin(1/x_n)=1$，所以 $g(x_n)=2/x_n^2$ 无限增大。

但取 $t_n=1/(3\pi/2+2\pi n)$，同样有 $t_n\to0^+$，此时 $\sin(1/t_n)=-1$，从而 $g(t_n)=0$。

函数在右侧任意小的邻域中都能取得极大的值，却也能不断回到零，因此 $\lim_{x\to0^+}g(x)$ 既不是有限极限，也不是正无穷极限。

这一点与有限极限完全一致：重要的不是若干输入展示了怎样的行为，而是**所有足够接近的输入，能否共同服从同一种趋势**。

---
*课程依据：Week 3 PDF pp. 14–18（Infinite Limits）；商的无穷极限定理及无界反例为教学展开。*
