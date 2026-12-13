# The Characteristic Equation

*特征方程*

**寻找特征值，本质上是在寻找哪些伸缩倍率会使矩阵 $A-\lambda I$ 的齐次方程出现非零解。**

## Searching for a Number and a Vector at the Same Time

考虑矩阵

$$
A=\begin{pmatrix}1&6\\5&2\end{pmatrix}.
$$

如果给出一个候选特征值 $\lambda=7$，我们已经知道如何寻找对应的 Eigenvectors：求解 $(A-7I)\mathbf x=\mathbf0$。

但假设没有人事先告诉我们 $7$。我们应该从哪里开始？

按照定义，要求

$$
A\mathbf x=\lambda\mathbf x,\qquad \mathbf x\ne\mathbf0.
$$

将坐标写开：

$$
\begin{cases}
(1-\lambda)x_1+6x_2=0,\\
5x_1+(2-\lambda)x_2=0.
\end{cases}
$$

这看似是两个方程，却有 $x_1,x_2,\lambda$ 三个未知数，而且 $\lambda$ 与坐标相乘，不能把它直接当作普通的 Linear System。

然而，我们此刻并不需要知道特征向量的坐标。我们只需要判断：**哪些 $\lambda$ 能让这个方程组存在非零解？**

这是一种关于解的存在性的问题，而不是直接计算解的问题。

## The Moment a System Loses Its Constraints

齐次方程组

$$
(A-\lambda I)\mathbf x=\mathbf0
$$

永远有零解。但零解不能成为特征向量。

在二维情况下，两条独立的过原点直线只有一个交点，也就是原点；若两个方程变成同一个约束的倍数，交集就会扩大为一条直线，其中包含无穷多个非零解。

例如 $\lambda=0$ 与 $\lambda=7$ 时：

| Candidate | First equation | Second equation | Common solutions |
|---|---|---|---|
| $0$ | $x_1+6x_2=0$ | $5x_1+2x_2=0$ | Only the origin |
| $7$ | $-6x_1+6x_2=0$ | $5x_1-5x_2=0$ | The line $x_1=x_2$ |

这里 $7$ 的特殊之处是两个约束不再独立。原本可能只有零解的方程组，突然出现了自由方向。

而我们此前已经学过如何检测一个方阵是否失去这种独立性：观察它的 Determinant 是否为零。

## Theorem — Characterization of Eigenvalues

Let $A\in\mathbb R^{n\times n}$ and $\lambda\in\mathbb R$. Then $\lambda$ is an eigenvalue of $A$ if and only if

$$
\boxed{\det(A-\lambda I)=0.}
$$

**Proof.** 根据 Eigenvalue 的定义和 Invertible Matrix Theorem，

$$
\begin{aligned}
\lambda\text{ is an eigenvalue of }A
&\iff (A-\lambda I)\mathbf x=\mathbf0\text{ has a nontrivial solution}\\
&\iff A-\lambda I\text{ is singular}\\
&\iff \det(A-\lambda I)=0.
\end{aligned}
$$

每一步都是等价关系，所以结论是必要且充分的。$\square$

几何上，$A-\lambda I$ 表示实际变换与比例为 $\lambda$ 的均匀伸缩之间的差异。当它的行列式为零时，至少有一个非零方向上的差异完全消失。

## Definition — Characteristic Polynomial and Characteristic Equation

For an $n\times n$ matrix $A$, the **characteristic polynomial** (using the convention of this module) is

$$
p_A(t)=\det(A-tI).
$$

The **characteristic equation** of $A$ is

$$
p_A(\lambda)=0.
$$

The real roots of this equation are exactly the real eigenvalues of $A$.

我们终于将同时包含向量和标量的问题转化为一个只含标量的方程。先求出 $\lambda$，再返回线性方程组求对应的向量。

以开头的矩阵为例，

$$
\begin{aligned}
p_A(t)&=\begin{vmatrix}1-t&6\\5&2-t\end{vmatrix}\\
&=(1-t)(2-t)-30\\
&=t^2-3t-28\\
&=(t-7)(t+4).
\end{aligned}
$$

所以全部实特征值为 $7$ 与 $-4$。

此前我们通过验证发现的两个特征值，现在由一个方程系统地找了出来，并且能够确认没有遗漏。

## Why the Degree Is Exactly n

我们知道 $p_A(t)$ 是一个 $n$ 次多项式，但为什么次数恰好等于矩阵的阶数？

观察 $A-tI$：未知量 $t$ 只出现在主对角线上的 $n$ 个位置。

$$
A-tI=\begin{pmatrix}
a_{11}-t&a_{12}&\cdots&a_{1n}\\
a_{21}&a_{22}-t&\cdots&a_{2n}\\
\vdots&\vdots&\ddots&\vdots\\
a_{n1}&a_{n2}&\cdots&a_{nn}-t
\end{pmatrix}.
$$

Determinant 的每一个展开项都由来自不同行、不同列的 $n$ 个元素相乘而成。要得到 $t^n$，必须从所有主对角线位置各取一个 $-t$，也只有这一项能产生最高次幂。

所以

$$
p_A(t)=(-1)^nt^n+\text{terms of lower degree}.
$$

最高次项不会被抵消，故次数确实为 $n$。同时令 $t=0$，可得常数项 $p_A(0)=\det A$。

有些教材采用 $\det(tI-A)$，使首项系数为 $1$。两个约定只相差因子 $(-1)^n$，所以根及其重数完全相同。本课程采用 $\det(A-tI)$。

## Reading Eigenvalues from a Triangular Matrix

对于一般矩阵，展开行列式可能很麻烦。但是三角矩阵有一种特殊结构。

**Theorem — Eigenvalues of a Triangular Matrix**

The eigenvalues of an upper or lower triangular matrix are its main diagonal entries, counted with their algebraic multiplicities.

**Proof.** 若 $A$ 为 Upper Triangular Matrix，则 $A-tI$ 仍为上三角矩阵。因此

$$
p_A(t)=\prod_{i=1}^{n}(a_{ii}-t).
$$

每个因子为零时得到 $t=a_{ii}$。下三角矩阵的证明相同。$\square$

例如讲义中的矩阵

$$
A=\begin{pmatrix}5&-2&6&-1\\0&3&-8&0\\0&0&5&4\\0&0&0&1\end{pmatrix}
$$

无需展开四阶行列式，就能直接写出

$$
\begin{aligned}
p_A(t)&=(5-t)^2(3-t)(1-t)\\
&=t^4-14t^3+68t^2-130t+75.
\end{aligned}
$$

特征值为 $5,3,1$，其中 $5$ 对应两次出现的因子。

注意，非对角元素并没有在原矩阵中消失，它们仍然可能影响特征向量；我们只是发现，对于三角矩阵，行列式恰好不依赖这些元素。

例如下三角矩阵

$$
B=\begin{pmatrix}4&0&0\\-2&1&0\\5&3&4\end{pmatrix}
$$

的特征值是 $4,1$，其中 $4$ 出现两次。

## Why We Cannot Simply Row-Reduce A

既然三角矩阵的特征值如此容易读出，能否先把任意矩阵 Row-Reduce 成三角矩阵，再读取对角线？

这个想法看似自然，却是求特征值时最容易混淆的地方。

取

$$
A=\begin{pmatrix}2&0\\0&3\end{pmatrix}.
$$

将两行分别除以 $2$ 和 $3$，得到 $I_2$。原矩阵的特征值为 $2,3$，而 $I_2$ 的特征值只有 $1$。

Row Operations 保持相应线性方程组的解集（对增广矩阵正确进行操作时），却一般不保持原矩阵作为 Linear Transformation 的伸缩规律。

但这不意味着行变换完全不能用于特征问题：

- 求特征值时，可以利用行列式的运算性质简化 $\det(A-tI)$，但必须正确记录行列式变化，尤其不能随意除以可能为零的含 $t$ 因子。
- 已知特征值后，对 $A-\lambda I$ 进行 Row Reduction，可以安全地寻找其 Null Space。

前者研究哪些参数使行列式为零，后者研究固定参数下的全部解。两种任务不能混为一谈。

特征方程让我们找到了所有特殊的伸缩倍率。不过，当一个根在方程里重复出现时，是否意味着矩阵提供了多个独立的特征方向？这个问题正是 Algebraic Multiplicity 的起点。
