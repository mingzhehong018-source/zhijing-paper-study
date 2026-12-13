# Consistency and Solution Types

*解的存在与数量*

`mth028-solution-types` · MTH028 / Section 1.1

**一个线性系统是否有解，与它能否唯一确定未知量，是两个不同的问题。**

假设我们正在尝试恢复一个未知的二元对象 $(x_1,x_2)$。第一次观察告诉我们

$$x_1-2x_2=-1.$$

第二次观察可能带来三种不同的结果。为了看清其中的区别，我们暂时不去求解整个方程组，而是先从第一条信息出发：令 $x_2=t$，则

$$(x_1,x_2)=(2t-1,t),\qquad t\in\mathbb R.$$

现在所有候选解都被表示成一个参数 $t$。第二条方程究竟会对这个参数做什么？

## What Does a New Equation Tell Us?

考虑第二条信息的三种可能：

| Second equation | Substitution of $(2t-1,t)$ | Consequence |
|---|---|---|
| $-x_1+2x_2=3$ | $1=3$ | 所有候选解均被排除 |
| $-x_1+3x_2=3$ | $1+t=3$ | 只剩下 $t=2$ |
| $-x_1+2x_2=1$ | $1=1$ | 所有候选解均被保留 |

第一种情形中，第二条观察要求与第一条观察相反的结果，因而两条信息不可能同时为真。

第二种情形中，第二条观察使我们能够确定以前不确定的参数。由 $t=2$ 得到 $x_1=3$，唯一解为 $(3,2)$。

第三种情形中，第二条方程其实是第一条方程乘以 $-1$。它看起来是一条新的信息，却没有缩小候选解集。

从这三个小系统中，可以看到线性方程组的三种解的情况。

**Definition — Consistent and Inconsistent Systems**

A linear system is consistent if it has at least one solution. A linear system is inconsistent if it has no solution.

**Theorem — Number of Solutions of a Linear System**

A system of linear equations over $\mathbb R$ has either no solution, exactly one solution, or infinitely many solutions.

| Solution type | Solution set | Consistency |
|---|---|---|
| No solution | $\varnothing$ | Inconsistent |
| Unique solution | $\{\mathbf p\}$ | Consistent |
| Infinitely many solutions | An infinite set | Consistent |

这里的 $\mathbf p$ 只是一个有序数列，例如 $(3,2)$；后面会学习将它视为 Vector。

为什么偏偏只有这三种情况？为什么一个线性方程组不可能恰好有两个解，或者恰好有一百个解？

## Why Two Solutions Are Already Enough for Infinity

先只研究一条方程

$$a_1x_1+\cdots+a_nx_n=b.$$

假设我们已经找到两个不同的解 $\mathbf p=(p_1,\ldots,p_n)$ 和 $\mathbf q=(q_1,\ldots,q_n)$。因此

$$\sum_{j=1}^n a_jp_j=b,\qquad \sum_{j=1}^n a_jq_j=b.$$

我们想构造第三个解。最容易想到的是取两者的中点：

$$\frac{\mathbf p+\mathbf q}{2}.$$

代入方程，左侧变为 $(b+b)/2=b$。所以中点也是解。

这个构造并不依赖于取一半。只要两组权重之和为 $1$，左侧就仍然等于 $b$。于是自然得到更一般的候选解：

$$\mathbf x(t)=(1-t)\mathbf p+t\mathbf q=\mathbf p+t(\mathbf q-\mathbf p),\quad t\in\mathbb R.$$

### Proof — Solution Trichotomy

Suppose a linear system has two distinct solutions $\mathbf p$ and $\mathbf q$.

对于第 $i$ 条方程，将刚刚构造的 $x_j(t)=(1-t)p_j+tq_j$ 代入：

$$\begin{aligned}
\sum_{j=1}^n a_{ij}x_j(t)
&=(1-t)\sum_{j=1}^n a_{ij}p_j+t\sum_{j=1}^n a_{ij}q_j\\
&=(1-t)b_i+tb_i\\
&=b_i.
\end{aligned}$$

由于这个推导对每一条方程都成立，$\mathbf x(t)$ 对所有实数 $t$ 都是整个系统的解。

又因为 $\mathbf p\ne\mathbf q$，至少存在一个坐标 $j$ 满足 $q_j-p_j\ne0$。若 $\mathbf x(t_1)=\mathbf x(t_2)$，比较这个坐标便有

$$(t_1-t_2)(q_j-p_j)=0,$$

从而 $t_1=t_2$。不同参数产生不同的解。

所以，一旦系统有两个不同的解，就必然有无穷多个解。如果它没有两个不同的解，则只能没有解或恰好一个解。$\blacksquare$

这个证明还揭示了更强的几何事实：不只两解之间的线段属于解集，穿过它们并无限延伸的整条直线都属于解集。

注意这里需要实数（或复数等无限域）作为未知量的取值范围。如果问题额外要求未知量是整数或者非负数，加入这些限制后的可行解可能恰好有两个或其他有限数量。这不与定理矛盾。

## Reading the Geometry in Two Dimensions

在 $\mathbb R^2$ 中，方程 $ax_1+bx_2=c$ 在 $(a,b)\ne(0,0)$ 时表示一条直线。两个这样的方程要求同一个点同时处于两条直线上。

| 两条直线的关系 | 共同点 |
|---|---|
| 平行但不重合 | 无 |
| 相交 | 一个点 |
| 重合 | 整条直线 |

为什么“平行”会与代数中的矛盾相对应？考虑两条方程的左侧成比例：

$$ax_1+bx_2=c,\qquad ka x_1+kb x_2=d,\quad k\ne0.$$

第一式要求第二式的左侧等于 $kc$。所以如果 $d\ne kc$，系统不一致；如果 $d=kc$，两条方程描述同一条直线。

还需要注意一个特殊情形。$0x_1+0x_2=0$ 不描述一条直线，而是允许整个平面；$0x_1+0x_2=1$ 则不允许任何点。前者是恒等式，后者是矛盾式。它们在消元后经常出现。

## In Three Dimensions, Pairwise Intersection Is Not Enough

对于三个未知量，一条至少有一个非零系数的线性方程描述一个平面。多个方程对应多个平面，解集是所有平面的公共部分。

先考虑

$$\begin{cases}x+y+z=6,\\x-y+z=2,\\z=1.\end{cases}$$

前两式相减，得到 $2y=4$，所以 $y=2$。把它代回第一式，得到 $x+z=4$。前两张平面的交集是一条直线：

$$(x,y,z)=(4-t,2,t),\qquad t\in\mathbb R.$$

第三张平面要求 $t=1$，于是三个平面的公共交集只剩下 $(3,2,1)$。

如果将第三条方程换成 $x+z=4$，它已经包含在前两条信息里，因此整条交线都会被保留下来。

但如果换成 $x+z=5$，就没有公共交集了。

有意思的是，在这个无解系统中，任意两个平面仍然相交：

- 前两个平面相交于 $y=2,\ x+z=4$；
- 第一、第三个平面相交于 $y=1,\ x+z=5$；
- 第二、第三个平面相交于 $y=3,\ x+z=5$。

这三条交线是彼此不同的平行直线。因此，“每两条信息能够相容”并不意味着所有信息能够同时相容。

## Finding a Contradiction Without Solving Everything

考虑一个三元系统（沿用课件中消元示例的增广矩阵数据）：

$$\begin{cases}y-4z=8,\\2x-3y+2z=1,\\4x-8y+12z=1.\end{cases}$$

与其逐一求 $x,y,z$，不如看前两式是否已经决定第三式左侧的值。

第三式减去第二式的两倍，得到

$$-2y+8z=-1.$$

再加上第一式的两倍，得到

$$0=-1+16=15.$$

这个矛盾与任何未知量的选择都无关。因此无需继续计算：原系统没有解。

相反，如果第三式的右侧为 $-14$，相同消元就会得到 $0=0$，前两条方程仍保留一整条解的直线。具体而言，令 $z=t$，则 $y=8+4t$，第二式给出 $2x=1+3(8+4t)-2t=25+10t$，即

$$(x,y,z)=(25/2+5t,8+4t,t).$$

## Two Questions, in the Right Order

以后面对一个 Linear System，应该先问：

**Existence:** Does a solution exist?

只有答案为 Yes 时，才有必要问：

**Uniqueness:** Is that solution the only one?

这两个问题不能颠倒。三条方程三个未知量也未必能确定唯一解；一条矛盾的方程足以排除所有解，而十条重复的方程也可能只提供一条有效信息。

我们接下来学习矩阵与行消元，不只是为了更快算出未知数，更是为了能够不依赖几何图像，系统地判断任意规模的线性系统究竟处于哪一种情形。
