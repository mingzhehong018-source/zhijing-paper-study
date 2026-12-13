# Homogeneous Linear Systems

*齐次方程组*

`mth028-homogeneous-systems` · MTH028 / Section 1.5

假设三个账户之间只发生内部转账，没有资金流入或流出整个系统。用 $x_1,x_2,x_3$ 表示三个账户的余额变化（增加为正，减少为负）。那么无论怎样转账，总余额的变化都必须满足

$$x_1+x_2+x_3=0.$$

如果三个账户都没有发生余额变化，当然符合这个条件：

$$(x_1,x_2,x_3)=(0,0,0).$$

但如果第一个账户减少 100，第二个增加 60，第三个增加 40，总余额也完全没有变化。

$$-100+60+40=0.$$

一个观测结果为零，并不意味着系统内部什么都没有发生。

这正是 Homogeneous Linear Systems 中最值得研究的问题：**哪些非零的变化，能够在给定的线性约束下完全抵消？**

## Definition — Homogeneous Linear System

A system of linear equations is called **homogeneous** if it can be written in the form

$$\boxed{A\mathbf x=\mathbf 0,}$$

where $A$ is an $m\times n$ matrix, $\mathbf x\in\mathbb R^n$, and $\mathbf 0\in\mathbb R^m$ is the zero vector.

展开之后，每一条方程的右侧常数都等于零：

$$\begin{cases}
a_{11}x_1+\cdots+a_{1n}x_n=0,\\
\qquad\vdots\\
a_{m1}x_1+\cdots+a_{mn}x_n=0.
\end{cases}$$

Homogeneous 描述的是右侧的结构，而不是系数是否相同，也不是方程的数量与未知量的数量是否相等。

任意矩阵都满足

$$A\mathbf 0_n=\mathbf 0_m.$$

这里两个 Zero Vectors 的维度可能不同：输入有 $n$ 个坐标，输出有 $m$ 个坐标。

因此，无论 $A$ 是什么，齐次方程组一定至少有一个解。

**Definition — Trivial and Nontrivial Solutions**

The solution $\mathbf x=\mathbf 0$ of a homogeneous linear system is called the **trivial solution**. Any solution $\mathbf x\ne\mathbf 0$ is called a **nontrivial solution**.

注意，Nontrivial 并不要求向量的每一个坐标都不为零，只要求它们不全为零。例如 $(1,0,-1)^T$ 是 $x_1+x_2+x_3=0$ 的 Nontrivial Solution。

对于一般的 Linear System，我们首先需要判断有没有解。但齐次系统不需要回答这一步，它真正的问题是：零向量是不是唯一的解？

## Where Can a Nontrivial Solution Come From?

考虑下面两个齐次系统：

$$\text{I}\quad\begin{cases}x_1+2x_2=0,\\x_2=0,\end{cases}\qquad
\text{II}\quad\begin{cases}x_1+2x_2=0,\\0=0.\end{cases}$$

System I 中，第二条方程固定了 $x_2$，第一条方程随即固定了 $x_1$，两个未知量都只能等于零。

但在 System II 中，没有任何方程单独限制 $x_2$ 的取值。我们可以先决定 $x_2$，再令 $x_1=-2x_2$，让第一条方程仍然成立。

| Choice of $x_2$ | Required $x_1$ | Solution |
|---:|---:|---|
| 0 | 0 | $(0,0)$ |
| 1 | −2 | $(-2,1)$ |
| −2 | 4 | $(4,-2)$ |

这里产生非零解的原因，不是某条方程右侧突然出现了非零常数，而是存在一个可以自由选择的变量（Free Variable）。其他变量可以随它调整，让所有输出继续保持为零。

这样的现象是否对任意大小的齐次系统都成立？

## Theorem — Nontrivial Solution Criterion

A homogeneous linear system $A\mathbf x=\mathbf 0$ has a nontrivial solution if and only if the system has at least one free variable.

$$\boxed{\exists\,\mathbf x\ne\mathbf 0:\ A\mathbf x=\mathbf 0
\iff \text{at least one free variable}.}$$

**Proof.** 将增广矩阵 $[A\mid\mathbf 0]$ 化为 Reduced Row Echelon Form (RREF)。

Row Operations 对右侧的零列进行的操作只有交换、非零倍数缩放以及加上另一行的倍数，所以右侧始终保持为零。设 $R$ 为化简后的系数矩阵，则

$$[A\mid\mathbf 0]\sim[R\mid\mathbf 0].$$

两个系统具有完全相同的解集。

**Case 1 — No free variables.** 每个变量对应的列都是 Pivot Column。在 RREF 中，每个 Pivot Column 的主元为 1，其余元素为 0。由于没有 Free Variables，每条非零行都直接要求一个变量等于零。因此唯一解是 $\mathbf x=\mathbf 0$。

**Case 2 — At least one free variable.** 选取任意一个 Free Variable，令它等于 1，其余 Free Variables 等于 0。每个 Basic Variable 都可以由对应的主元方程确定；零行不会制造矛盾，因为其右侧也是零。

我们由此构造出一个解，并且至少有一个坐标为 1，因此该解不等于零。

两个情形穷尽了所有可能性，结论成立。 $\square$

这个证明还告诉我们如何主动寻找 Nontrivial Solution：找到 Free Variable 后，不必猜测一整组未知数，只需为自由变量选择非零的值，其余变量由方程决定。

## From One Nonzero Solution to Infinitely Many

如果已经找到 $\mathbf v\ne\mathbf 0$，使得 $A\mathbf v=\mathbf 0$，那么由 Linearity of Matrix-Vector Products，

$$A(t\mathbf v)=tA\mathbf v=t\mathbf 0=\mathbf 0,\qquad t\in\mathbb R.$$

每一个 $t\mathbf v$ 都是解。由于 $\mathbf v\ne\mathbf 0$，不同的 $t$ 对应不同的向量：若 $t_1\mathbf v=t_2\mathbf v$，则 $(t_1-t_2)\mathbf v=\mathbf 0$，从而 $t_1=t_2$。

所以在实数范围内，齐次系统只有两种可能：

- Exactly one solution：只有 Trivial Solution。
- Infinitely many solutions：存在 Nontrivial Solution，进而存在无穷多个解。

它绝不会无解，也不会恰好有两个或三个解。

## A Square System That Still Has Freedom

考虑讲义中的系统：

$$\begin{cases}
3x_1+5x_2-4x_3=0,\\
-3x_1-2x_2+4x_3=0,\\
6x_1+x_2-8x_3=0.
\end{cases}$$

三条方程，三个未知量。它是否只能取零解？

将它写成增广矩阵，然后进行消元：

$$\left[\begin{array}{rrr|r}3&5&-4&0\\-3&-2&4&0\\6&1&-8&0\end{array}\right]
\xrightarrow{\substack{R_2\leftarrow R_2+R_1\\R_3\leftarrow R_3-2R_1}}
\left[\begin{array}{rrr|r}3&5&-4&0\\0&3&0&0\\0&-9&0&0\end{array}\right].$$

注意第二行和第三行现在只涉及 $x_2$，并且表达同一条约束。令 $R_3\leftarrow R_3+3R_2$，再将第二行除以 3、用它消去第一行的第二个元素，并将第一行除以 3：

$$\left[\begin{array}{rrr|r}1&0&-\frac43&0\\0&1&0&0\\0&0&0&0\end{array}\right].$$

于是

$$x_1=\frac43x_3,\qquad x_2=0,\qquad x_3\text{ is free}.$$

令 $x_3=3$，便得到一个 Nontrivial Solution：

$$\mathbf v=\begin{pmatrix}4\\0\\3\end{pmatrix}.$$

代回原方程，三个左侧分别为 $12-12$、$-12+12$、$24-24$，均等于零。

从矩阵列向量的角度再看一次这个解。设 $A=[\mathbf a_1\ \mathbf a_2\ \mathbf a_3]$，那么

$$4\mathbf a_1+0\mathbf a_2+3\mathbf a_3=\mathbf 0.$$

它实际上揭示了第三列与第一列之间的关系：

$$\mathbf a_3=-\frac43\mathbf a_1.$$

所以 Nontrivial Solution 不只是某个计算结果。它还记录了不同列向量的贡献如何相互抵消。我们之后学习 Linear Dependence 时，将把这一现象变成一个严格的定义。

## When Is Freedom Unavoidable?

假设现在有 $n$ 个未知量，但只有 $m$ 条方程，并且 $n>m$。

在 Echelon Form 中，每一行至多拥有一个 Pivot Position，因此 $m$ 行最多提供 $m$ 个主元。而 $n$ 个变量需要 $n$ 个主元列才有可能全部成为 Basic Variables。

于是至少有 $n-m$ 个变量无法成为 Basic Variables。

**Corollary — More Variables than Equations**

If $A$ is an $m\times n$ matrix with $n>m$, then $A\mathbf x=\mathbf 0$ has a nontrivial solution.

但反过来不成立。刚刚的三元三方程系统已经展示了 $n=m$ 时也可能存在 Nontrivial Solutions。甚至方程比未知量更多时，只要约束彼此重复，也可能保留自由变量。

例如

$$A=\begin{pmatrix}1&2\\2&4\\3&6\end{pmatrix}.$$

不需要 Row Reduction 就能发现第二列是第一列的两倍，因此

$$A\begin{pmatrix}-2\\1\end{pmatrix}=\mathbf 0.$$

真正控制自由度的，是主元的数量，而不是表面上的方程数量。

## From Finding a Solution to Describing All Solutions

对于前面的三元系统，我们令 $x_3=3$ 找到一个非零解。但为什么只选择 3？如果 $x_3$ 可以是任意实数，那么所有解都应该可以统一写成

$$\mathbf x=t\begin{pmatrix}\frac43\\0\\1\end{pmatrix},\qquad t\in\mathbb R.$$

一整个无限的 Solution Set，被一个固定的方向和一个任意实数完整地描述了。

如果存在两个、三个甚至更多的 Free Variables，我们又该怎样组织所有这些自由选择？这便是 Parametric Vector Form 要解决的问题。
