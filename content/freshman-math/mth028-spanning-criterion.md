# Spanning Criterion for Matrix Columns

*列向量张成判据*

`mth028-spanning-criterion` · MTH028 / Section 1.4

**控制量的个数与输出量的个数相同，并不保证所有目标都能够实现；关键在于这些控制量提供的独立输出方向是否足够。**

假设你设计了一个系统，允许使用三个控制量，最后得到三项输出。三个控制量与三项输出数量相同，这是否意味着你一定可以通过调整控制量，实现任意想要的输出？

考虑两个矩阵：

$$A=\begin{bmatrix}1&0&1\\0&1&1\\1&1&2\end{bmatrix},\qquad B=\begin{bmatrix}1&0&1\\0&1&1\\1&1&3\end{bmatrix}.$$

它们只相差一个数字。对 $A$ 而言，无论如何选择输入 $\mathbf x=(x_1,x_2,x_3)^T$，第三项输出始终等于前两项输出之和：

$$A\mathbf x=\begin{bmatrix}x_1+x_3\\x_2+x_3\\x_1+x_2+2x_3\end{bmatrix}.$$

因此不可能产生 $(1,1,3)^T$，因为它的第三个坐标不是前两个坐标的和。

但对 $B$ 而言，第三项输出多了一个 $x_3$，我们可以利用这个额外的自由调整第三个坐标。例如 $B(0,0,1)^T=(1,1,3)^T$。

不过，能生成一个原本无法生成的目标，并不意味着能生成所有目标。我们需要找到一个能够判断全部可能目标的数学标准。

## Changing the Question

在上一节中，我们已经获得了一个结论：

$$A\mathbf x=\mathbf b\text{ is consistent}\iff \mathbf b\in\operatorname{Span}\{\mathbf a_1,\ldots,\mathbf a_n\}.$$

如果给定一个确定的 $\mathbf b$，我们可以通过行化简判断它能否生成。

现在我们改变问题中的量词：

$$\boxed{\forall\mathbf b\in\mathbb R^m,\ \exists\mathbf x\in\mathbb R^n\text{ such that }A\mathbf x=\mathbf b.}$$

以前问的是“这个目标能否实现”，现在问的是“有没有任何目标无法实现”。

我们不可能将无穷多个 $\mathbf b$ 逐一代入矩阵方程。因此，要么找出适用于所有右端的求解规则，要么找出一个阻止某些右端被生成的共同约束。

## Let the Target Remain Unknown

考虑课件中的矩阵：

$$A=\begin{bmatrix}1&3&4\\-4&2&-6\\-3&-2&-7\end{bmatrix}.$$

如果只针对某一个特定目标做消元，我们只能回答该目标能否实现。现在不代入具体数字，而是保留整个目标向量

$$\mathbf b=\begin{bmatrix}b_1\\b_2\\b_3\end{bmatrix}.$$

对增广矩阵作 $R_2\leftarrow R_2+4R_1$、$R_3\leftarrow R_3+3R_1$：

$$\left[\begin{array}{rrr|r}1&3&4&b_1\\-4&2&-6&b_2\\-3&-2&-7&b_3\end{array}\right]
\sim\left[\begin{array}{rrr|r}1&3&4&b_1\\0&14&10&b_2+4b_1\\0&7&5&b_3+3b_1\end{array}\right].$$

继续作 $R_3\leftarrow R_3-\frac12R_2$：

$$\sim\left[\begin{array}{rrr|r}1&3&4&b_1\\0&14&10&b_2+4b_1\\0&0&0&b_3+b_1-\frac12b_2\end{array}\right].$$

最后一行揭示出一个隐藏条件：

$$\boxed{b_3+b_1-\frac12b_2=0.}$$

它不是针对某个目标临时出现的矛盾，而是所有可达目标都必须遵守的关系。

例如 $\mathbf b=(0,2,1)^T$ 满足条件，系统有解；$\mathbf b=(0,0,1)^T$ 不满足条件，系统无解。

这个条件也是充分的。只要它成立，最后一行成为 $0=0$，前两行便可以通过令 $x_3=0$ 后回代求解：

$$x_2=\frac{b_2+4b_1}{14},\qquad x_1=b_1-3x_2.$$

因此，我们不是仅仅证明某些目标无法生成，而是完整确定了所有能够生成的目标：

$$\operatorname{Span}\{\mathbf a_1,\mathbf a_2,\mathbf a_3\}=\{(b_1,b_2,b_3)^T\in\mathbb R^3:2b_1-b_2+2b_3=0\}.$$

它是一个经过原点的平面，而不是整个 $\mathbb R^3$。

原来，尽管三个列向量看起来各不相同，第三列却能够由前两列生成：

$$\mathbf a_3=\frac{13}{7}\mathbf a_1+\frac57\mathbf a_2.$$

增加第三列并没有增加新的可达方向。消元后的全零行，则从另一个角度揭示了这种局限：系统的三个输出坐标并不能相互独立地任意指定。

## Why a Pivot in Every Row Is the Right Condition

刚才的推导暗示，真正值得观察的是 Coefficient Matrix 的行化简结果。它出现一个全零行时，右端就可能出现一个无法满足的限制。

**Theorem — Spanning Criterion for Matrix Columns**

Let $A=[\,\mathbf a_1\ \cdots\ \mathbf a_n\,]$ be an $m\times n$ matrix. The following statements are logically equivalent:

1. For every $\mathbf b\in\mathbb R^m$, the equation $A\mathbf x=\mathbf b$ has a solution.
2. Every $\mathbf b\in\mathbb R^m$ is a linear combination of the columns of $A$.
3. The columns of $A$ span $\mathbb R^m$.
4. $A$ has a pivot position in every row.

前三个陈述的等价性直接来自 Matrix-Vector Product 和 Span 的定义。关键是第四个陈述：为什么一项关于矩阵内部结构的条件，能够决定无穷多个右端的可解性？

**Proof — Sufficiency**

假设 $A$ 的每一行都有 Pivot。选定一组将 $A$ 化为 Echelon Form 的 Elementary Row Operations。记所得矩阵为 $U$，则 $U$ 没有全零行。

对任意选定的 $\mathbf b$，在 $[A\mid\mathbf b]$ 上执行完全相同的行变换。得到

$$[A\mid\mathbf b]\sim[U\mid\mathbf c].$$

不论 $\mathbf c$ 取什么值，每一行左侧都包含非零 Leading Entry，所以不会出现 $[0\ \cdots\ 0\mid d]$、$d\ne0$ 这样的矛盾行。

由 Existence and Uniqueness Theorem，系统有解。由于 $\mathbf b$ 是任意选择的，第一项陈述成立。

**Proof — Necessity**

现在假设 $A$ 并非每一行都有 Pivot。它的 Echelon Form $U$ 至少有一行全零，不妨取该行为第 $k$ 行。

我们希望构造一个右端，让这一行变成矛盾。令化简后的目标为

$$\mathbf c=\mathbf e_k,$$

即第 $k$ 个坐标为 1，其余坐标为零。那么 $[U\mid\mathbf c]$ 的第 $k$ 行就是

$$[\,0\quad\cdots\quad0\mid1\,].$$

它不可能有解。但问题要求的是原矩阵 $A$ 的某个右端，而不是化简后的右端。所有 Elementary Row Operations 都是可逆的，因此我们可以将同一组操作反向施加在 $\mathbf c$ 上，得到某个 $\mathbf b\in\mathbb R^m$。

这样就保证 $[A\mid\mathbf b]\sim[U\mid\mathbf c]$，于是 $A\mathbf x=\mathbf b$ 无解。

我们已经构造出一个无法实现的目标。这说明如果每一个目标都能实现，$A$ 就必然在每一行有 Pivot。$\square$

这一步很重要：一个全零行并不会使所有系统无解；它意味着存在某些右端会使系统无解。

## Every Row, Not Every Column

考虑两个矩阵：

$$C=\begin{bmatrix}1&0&1\\0&1&1\end{bmatrix},\qquad D=\begin{bmatrix}1&0\\0&1\\1&1\end{bmatrix}.$$

$C$ 有两行和三个未知量。对于任意 $(p,q)^T$，

$$C\begin{bmatrix}p-t\\q-t\\t\end{bmatrix}=\begin{bmatrix}p\\q\end{bmatrix},\qquad t\in\mathbb R.$$

它可以实现全部二维目标，而且每个目标都有无穷多种输入。行化简后每一行有 Pivot，但第三列不是 Pivot Column。

$D$ 有三行和两个未知量。若目标可达，其前两个坐标会唯一确定输入；但第三个坐标必须等于前两个之和，因此不是每个三维目标都可达。

它的两列都有 Pivot，却有一行没有 Pivot。

| Question | Condition on $A$ | Meaning |
|---|---|---|
| Is every target reachable? | Pivot in every row | 对每个右端至少有一解 |
| Is the input unique when the target is reachable? | Pivot in every column | 一致时没有自由变量 |

第一条描述输出空间的覆盖能力，第二条描述输入能否被唯一恢复。这是完全不同的两种结构性质。

特别地，若 $n<m$，一个 $m\times n$ 矩阵至多有 $n$ 个 Pivot，因此不可能在每一行都有 Pivot；少于 $m$ 个向量不可能张成 $\mathbb R^m$。若 $n\ge m$，则只是提供了这种可能性，不能保证它一定实现。

## Do Not Count the Augmented Column

有时学生看到增广矩阵每一行都有 Pivot，便判断系统有解。例如：

$$[A\mid\mathbf b]=\left[\begin{array}{rr|r}1&0&0\\0&0&1\end{array}\right].$$

这张矩阵的每一行确实都有 Pivot，但最后一行的 Pivot 位于增广列，表示 $0=1$。系统恰好无解。

定理所说的矩阵是 **Coefficient Matrix $A$**，不是 Augmented Matrix $[A\mid\mathbf b]$。在研究所有右端是否可达时，我们只需要化简 $A$，根本不必事先选择具体的右端。

回到开头的两个矩阵。将第三行减去前两行之和，分别得到

$$A\sim\begin{bmatrix}1&0&1\\0&1&1\\0&0&0\end{bmatrix},\qquad B\sim\begin{bmatrix}1&0&1\\0&1&1\\0&0&1\end{bmatrix}.$$

于是可以直接判断：$A$ 无法生成整个 $\mathbb R^3$，而 $B$ 可以。一个数字的变化，使最后一个输出方向获得了独立的调整能力。

我们最终获得了一种极有价值的数学方法：**不必逐个研究无穷多个目标，只需要研究产生这些目标的矩阵本身。**
