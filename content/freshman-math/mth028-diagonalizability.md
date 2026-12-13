# Criteria for Diagonalizability

*可对角化判据*

**判断一个矩阵能否对角化，不能只数特征方程有多少个根，还要确认能否找到足够多线性无关的特征向量。**

下面两个矩阵，有完全相同的 Characteristic Polynomial：

$$
A=\begin{pmatrix}2&0\\0&2\end{pmatrix},\qquad
B=\begin{pmatrix}2&1\\0&2\end{pmatrix}.
$$

它们都只有一个特征值 $2$，而且这个特征值都出现了两次。但 $A$ 已经是对角矩阵，$B$ 却不可能通过任何实数域上的 Change of Basis 变成对角矩阵。

为什么？如果特征值描述的是线性变换最基本的伸缩规律，为什么两组完全相同的特征值，会对应如此不同的变换结构？

真正的差异，藏在特征值背后的空间里。

## The Same Eigenvalue, Different Geometry

先观察 $A$。对于任意向量，

$$
A\begin{pmatrix}x\\y\end{pmatrix}=2\begin{pmatrix}x\\y\end{pmatrix}.
$$

整个平面中的非零向量都是 Eigenvectors。我们可以任意选取两个线性无关的向量构成 Eigenvector Basis。

再观察 $B$：

$$
B\begin{pmatrix}x\\y\end{pmatrix}
=\begin{pmatrix}2x+y\\2y\end{pmatrix}
=2\begin{pmatrix}x\\y\end{pmatrix}+\begin{pmatrix}y\\0\end{pmatrix}.
$$

除了均匀放大两倍，它还把竖直分量的一部分传递给水平分量。这就是一种 Shear（剪切）效应：越靠近上方的点，额外向右移动得越多。

考虑单位正方形的四个顶点：

| Original point | Under $A$ | Under $B$ |
|---|---|---|
| $(0,0)$ | $(0,0)$ | $(0,0)$ |
| $(1,0)$ | $(2,0)$ | $(2,0)$ |
| $(0,1)$ | $(0,2)$ | $(1,2)$ |
| $(1,1)$ | $(2,2)$ | $(3,2)$ |

```text
        A: uniform scaling          B: scaling + shear

  y                                  y
  2   ●───────●                      2       ●───────●
      │       │                             ╱       ╱
  1   │       │                      1    ╱       ╱
      │       │                         ╱       ╱
  0   ●───────●── x                  0  ●───────●──── x
      0       2                         0       2   3
```

*Figure 1. 同一个单位正方形在两种变换下的像。水平边的变换完全一致，差别来自竖直分量。*

$B$ 在什么方向上没有额外的剪切效应？

要求 $B\mathbf v=2\mathbf v$，就必须有

$$
(B-2I)\mathbf v=\begin{pmatrix}0&1\\0&0\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}y\\0\end{pmatrix}=\mathbf0.
$$

所以 $y=0$，即

$$
E_2(B)=\operatorname{Span}\left\{\begin{pmatrix}1\\0\end{pmatrix}\right\}.
$$

虽然这条直线上有无穷多个特征向量，但任意两个都线性相关。我们永远找不到第二个独立的特征方向。

对于 $A$，$E_2(A)=\mathbb R^2$；对于 $B$，$\dim E_2(B)=1$。这才是两个矩阵不能相似的真正原因：一者拥有完整的 Eigenvector Basis，另一者没有。

## When Distinct Eigenvalues Are Enough

Diagonalization Theorem 告诉我们，判断一个 $n\times n$ 矩阵是否可以对角化，就是判断它是否拥有 $n$ 个线性无关的特征向量。

最幸运的情形是，每个特征值都不同。

**Theorem — Distinct Eigenvalues**

An $n\times n$ matrix over a field $\mathbb F$ with $n$ distinct eigenvalues in $\mathbb F$ is diagonalizable over $\mathbb F$.

**Proof.** For each distinct eigenvalue $\lambda_i$, choose a nonzero eigenvector $\mathbf v_i$. Eigenvectors corresponding to distinct eigenvalues are linearly independent. Thus $\mathbf v_1,\ldots,\mathbf v_n$ form a basis of $\mathbb F^n$. By the Diagonalization Theorem, the matrix is diagonalizable. $\square$

本课程默认 $\mathbb F=\mathbb R$。例如讲义中的矩阵

$$
C=\begin{pmatrix}5&-8&1\\0&0&7\\0&0&-2\end{pmatrix}
$$

是 Upper Triangular Matrix。其特征多项式为

$$
\det(C-tI)=(5-t)(-t)(-2-t).
$$

三个特征值为 $5,0,-2$，互不相同。因此 $C$ 可以对角化。这里甚至不需要计算任何特征向量，就能够确定 Eigenvector Basis 一定存在。

注意，$0$ 是特征值，所以 $C$ 不可逆。这并不妨碍它对角化：Invertibility 要求没有非零向量被映射成零，而 Diagonalizability 要求存在足够多的独立特征向量。两者是不同的问题。

但是，Distinct Eigenvalues 只是一个 Sufficient Condition（充分条件），而非 Necessary Condition（必要条件）。开头的 $2I$ 只有一个不同的特征值，却已经是对角矩阵。

当特征值重复出现时，我们需要更精确地数一数空间中的独立方向。

## Two Ways of Counting Multiplicity

**Definition — Algebraic and Geometric Multiplicity**

Let $\lambda$ be an eigenvalue of an $n\times n$ matrix $A$ over $\mathbb F$. Its **algebraic multiplicity** $m_a(\lambda)$ is the multiplicity of $\lambda$ as a root of the characteristic polynomial $p_A(t)=\det(A-tI)$. Its **geometric multiplicity** $m_g(\lambda)$ is the dimension of the corresponding eigenspace:

$$
m_g(\lambda)=\dim\ker(A-\lambda I)=n-\operatorname{rank}(A-\lambda I).
$$

Algebraic Multiplicity（代数重数）从多项式中读取；Geometric Multiplicity（几何重数）从齐次线性方程组中读取。

对开头的矩阵，我们得到：

| Matrix | $m_a(2)$ | $m_g(2)$ |
|---|---:|---:|
| $A=2I$ | 2 | 2 |
| $B$ | 2 | 1 |

代数重数记录特征值在特征多项式中占据多少个根的位置；几何重数记录其中真正有多少个独立的特征方向。后者为什么不可能超过前者？

## Why Geometric Multiplicity Cannot Exceed Algebraic Multiplicity

**Theorem — Multiplicity Inequality**

For every eigenvalue $\lambda$ of a square matrix $A$,

$$
\boxed{1\le m_g(\lambda)\le m_a(\lambda).}
$$

左边的不等式来自 Eigenvalue 的定义：既然 $\lambda$ 是特征值，就至少存在一个对应的非零特征向量。

右边的不等式更值得探索。假设 $m_g(\lambda)=r$。这意味着我们可以找到 $r$ 个线性无关的特征向量 $\mathbf v_1,\ldots,\mathbf v_r$，使得

$$
A\mathbf v_j=\lambda\mathbf v_j,\qquad j=1,\ldots,r.
$$

将这 $r$ 个向量扩充成整个空间的一组基，记相应的可逆矩阵为

$$
P=[\mathbf v_1\ \cdots\ \mathbf v_r\ \mathbf w_{r+1}\ \cdots\ \mathbf w_n].
$$

在这套新坐标中，我们未必能将整个矩阵对角化，但至少已经知道前 $r$ 列是什么：每个 $\mathbf v_j$ 都被映射为自身的 $\lambda$ 倍。因此

$$
P^{-1}AP=\begin{pmatrix}\lambda I_r&C\\0&H\end{pmatrix}.
$$

这里 $C,H$ 是由其余基向量的像所决定的矩阵块。左下角为零，是因为前 $r$ 个特征向量的像没有任何后 $n-r$ 个基向量的分量。

相似矩阵拥有相同的特征多项式。于是利用 Block Triangular Determinant（分块三角矩阵的行列式），

$$
\begin{aligned}
p_A(t)&=\det(P^{-1}AP-tI)\\
&=\det((\lambda-t)I_r)\det(H-tI_{n-r})\\
&=(\lambda-t)^r\det(H-tI_{n-r}).
\end{aligned}
$$

当 $r=n$ 时，后一因子直接取为 $1$。

分块三角矩阵的行列式等于对角块行列式之积：从 determinant 的排列展开看，下方各行只能从右侧列中选取非零项，因而上方各行必须从左侧列选取，剩下的正是两个行列式的乘积。

所以 $p_A(t)$ 至少含有 $r$ 个因子 $(t-\lambda)$，即

$$
m_a(\lambda)\ge r=m_g(\lambda).\qquad\square
$$

这说明代数重数不是凭空出现的数字。每发现一个新的独立特征方向，就必然能在特征多项式中找到一个相应的根因子。但反过来，多项式中重复的根，不一定能为我们提供同样多的特征方向。

## Putting the Eigenspaces Together

设 $\lambda_1,\ldots,\lambda_s$ 是 $A$ 在 $\mathbb F$ 中所有不同的特征值。对每个 Eigenspace 选一组 basis，再把这些基向量放在一起，会不会产生新的线性相关关系？

不会。关键在于，任意不同特征空间中的非零向量分别属于不同特征值。

设 $\mathcal B_i=\{\mathbf v_{i1},\ldots,\mathbf v_{ig_i}\}$ 是 $E_{\lambda_i}$ 的一组基，其中 $g_i=m_g(\lambda_i)$。如果这些向量的某个线性组合为零，将同一特征空间中的项合并：

$$
\sum_{i=1}^s\underbrace{\left(\sum_{j=1}^{g_i}c_{ij}\mathbf v_{ij}\right)}_{\mathbf u_i\in E_{\lambda_i}}=\mathbf0.
$$

如果有任何 $\mathbf u_i\ne\mathbf0$，去掉零项之后便得到一组对应不同特征值的非零特征向量之和为零。这违反了此前的 Linear Independence Theorem。因此每个 $\mathbf u_i$ 都为零；再利用各 $\mathcal B_i$ 内部的线性无关性，所有 $c_{ij}=0$。

所以这些基合起来仍然线性无关，总共有

$$
\sum_{i=1}^s m_g(\lambda_i)
$$

个独立特征向量。不同特征空间的维数在这里可以直接相加，不会重复计数。

如果这个数恰好等于 $n$，它们就能构成整个空间的 basis。于是我们得到完整判据。

**Theorem — Criteria for Diagonalizability**

Let $A$ be an $n\times n$ matrix over $\mathbb F$, and let $\lambda_1,\ldots,\lambda_s$ be all its distinct eigenvalues in $\mathbb F$. The following statements are equivalent:

1. $A$ is diagonalizable over $\mathbb F$.
2. $\displaystyle\sum_{i=1}^s m_g(\lambda_i)=n$.
3. The characteristic polynomial splits completely into linear factors over $\mathbb F$, and $m_g(\lambda_i)=m_a(\lambda_i)$ for every $i$.

Moreover, when these conditions hold, the union of bases of the eigenspaces forms an eigenvector basis of $\mathbb F^n$.

**Why the two requirements in Statement 3?**

根据刚刚的推导，以及特征多项式的次数为 $n$，

$$
\underbrace{\sum_i m_g(\lambda_i)}_{\text{independent eigenvectors}}
\le
\underbrace{\sum_i m_a(\lambda_i)}_{\text{roots in }\mathbb F\text{, counted with multiplicity}}
\le n.
$$

对角化要求最左边等于 $n$。因此中间和右边必须同时取等号。第一个等号要求每个特征值的几何重数都等于代数重数，因为每一个差 $m_a(\lambda_i)-m_g(\lambda_i)$ 都非负；第二个等号要求全部 $n$ 个根都能在所选数域中找到（计入重数）。反过来，这两个条件成立，最左边自然等于 $n$。$\square$

现在判断失败的原因也清楚了：要么根没有全部出现在所选数域中，要么有些重复的根没有提供足够多的独立方向。

## A Repeated Root That Costs One Dimension

原课程讲义给出了一个很有辨识力的三阶例子：

$$
M=\begin{pmatrix}2&4&3\\-4&-6&-3\\3&3&1\end{pmatrix}.
$$

计算特征多项式：

$$
\begin{aligned}
p_M(t)&=(2-t)\big[(-6-t)(1-t)+9\big]\\
&\quad-4\big[-4(1-t)+9\big]+3\big[-12+3(6+t)\big]\\
&=-t^3-3t^2+4=(1-t)(t+2)^2.
\end{aligned}
$$

所以 $m_a(1)=1$，$m_a(-2)=2$。由于 $1$ 是 Simple Eigenvalue（单重特征值），由重数不等式可知 $m_g(1)=1$，无需再消元验证其维数。

真正需要检查的是重复的特征值 $-2$：

$$
M+2I=\begin{pmatrix}4&4&3\\-4&-4&-3\\3&3&3\end{pmatrix}
\sim\begin{pmatrix}1&1&0\\0&0&1\\0&0&0\end{pmatrix}.
$$

于是 $x_1=-x_2$，$x_3=0$，只有一个 Free Variable：

$$
E_{-2}(M)=\operatorname{Span}\left\{\begin{pmatrix}-1\\1\\0\end{pmatrix}\right\},\qquad m_g(-2)=1<2.
$$

总共只能找到 $1+1=2$ 个独立特征向量，少于三维空间所需的三个。因此 $M$ 不可对角化。

有趣的是，上一节 Diagonalization Algorithm 中的矩阵

$$
N=\begin{pmatrix}1&3&3\\-3&-5&-3\\3&3&1\end{pmatrix}
$$

拥有完全相同的特征多项式 $(1-t)(t+2)^2$。但是

$$
N+2I=\begin{pmatrix}3&3&3\\-3&-3&-3\\3&3&3\end{pmatrix}
$$

只有一个独立的行，故 $m_g(-2)=3-1=2$。加上 $\lambda=1$ 的一个独立特征方向，正好构成三维空间的 basis。$N$ 可以对角化。

这两个矩阵的差别并不在于它们有没有重复特征值，而在于重复特征值对应的 Eigenspace 是一条线还是一个平面。知道特征多项式只是了解了变换的一部分结构，并没有了解它的全部。

## A Different Obstacle: The Field of Scalars

考虑 Clockwise Rotation（顺时针旋转）$90^\circ$ 的矩阵：

$$
R=\begin{pmatrix}0&1\\-1&0\end{pmatrix}.
$$

平面上无论选择哪个非零向量，旋转后它都会与原向量垂直，不可能成为原向量的实数倍。

代数上也能看到同一个结论：

$$
p_R(t)=\det(R-tI)=t^2+1.
$$

这个多项式没有实数根。因此 $R$ 在 $\mathbb R$ 上没有 Eigenvectors，更不可能在 $\mathbb R$ 上对角化。

但是如果允许 Complex Scalars（复数标量），就有两个不同的特征值 $i,-i$，由 Distinct Eigenvalues Theorem，$R$ 在 $\mathbb C$ 上可以对角化。例如

$$
R\begin{pmatrix}1\\i\end{pmatrix}=i\begin{pmatrix}1\\i\end{pmatrix},\qquad R\begin{pmatrix}1\\-i\end{pmatrix}=-i\begin{pmatrix}1\\-i\end{pmatrix}.
$$

这并不表示实平面上突然出现了两个旋转时保持方向的箭头。我们改变的是向量与标量所在的数域，不再局限于原来的实向量空间。

与此相对，开头的剪切矩阵 $B$ 即使在复数域上，$B-2I$ 的 rank 仍然是 $1$，仍然无法对角化。扩充数域可以解决缺少根的问题，却不能凭空增加特征空间的维数。

## How Much Information Do We Need?

实践中，判断是否可对角化时，可以依次问三个问题：

- 特征多项式在当前数域中是否完全分解？若不能，直接判定不可对角化。
- 是否已经有 $n$ 个不同的特征值？若有，直接判定可对角化。
- 若存在重复的特征值，分别计算它们的 $n-\operatorname{rank}(A-\lambda I)$，与代数重数比较。任何一个不相等，就无法形成完整的 Eigenvector Basis。

例如，一个 $4\times4$ 矩阵有三个不同的实特征值 $5,3,-2$，且 $\dim E_3=2$。不必知道矩阵元素，也能判定它可对角化：其三个 eigenspaces 至少分别提供 $1,2,1$ 个独立方向，总数至少为 $4$，又不可能超过 $4$，所以正好构成 basis。

反过来，如果题目只说一个 $4\times4$ 矩阵有四个特征向量，甚至有无穷多个特征向量，也无法据此判定。必须问：其中最多有多少个线性无关？

最后可以用一个极端情形检查自己的理解。若 $A$ 只有一个特征值 $\lambda$，而且 $A$ 可对角化，那么其对角形式只能是 $D=\lambda I$。于是

$$
A=P(\lambda I)P^{-1}=\lambda I.
$$

也就是说，只有一个特征值的可对角化矩阵，必然是 Scalar Matrix（数量矩阵）。这解释了为什么开头的 $2I$ 已经具有所有特征方向，而带有额外剪切的 $B$ 不可能通过换坐标消除那种变换结构。

**Diagonalization 的关键不是特征值有几个，而是整个空间能不能由互相独立的特征方向构成。**
