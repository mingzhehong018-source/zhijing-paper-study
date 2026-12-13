# Algebraic Multiplicity

*代数重数*

**同一个数字在特征方程中出现两次，与矩阵存在两个独立的特征方向，是两件不同的事。**

## What Does It Mean for an Eigenvalue to Appear Twice?

考虑两个二阶矩阵：

$$
B=\begin{pmatrix}2&0\\0&2\end{pmatrix},\qquad C=\begin{pmatrix}2&1\\0&2\end{pmatrix}.
$$

两者的 Characteristic Polynomial 完全相同：

$$
p_B(t)=p_C(t)=(2-t)^2.
$$

如果问题只是“有哪些不同的特征值？”，它们的答案都是 $2$。可是这里还有一条信息：$2$ 不是普通的根，而是出现了两次的根。

为什么数学家愿意保留这个看似重复的信息？

我们知道一个二次多项式可能有两个不同的根，也可能有一个二重根。虽然二重根只有一个不同的数值，但在多项式的因式结构中，它占据了两个一次因子的位置。

对于特征多项式，这种次数上的占据有一个专门的名称。

## Definition — Algebraic Multiplicity

Let $\lambda$ be an eigenvalue of $A\in\mathbb R^{n\times n}$. The **algebraic multiplicity** of $\lambda$, denoted by $m_a(\lambda)$, is the multiplicity of $\lambda$ as a root of the characteristic polynomial $p_A(t)$.

Equivalently, $m_a(\lambda)=m$ if

$$
p_A(t)=(t-\lambda)^m q(t),\qquad q(\lambda)\ne0,
$$

where $m$ is a positive integer and $q$ is a polynomial.

条件 $q(\lambda)\ne0$ 很重要。它保证我们已经取出了所有与该根有关的一次因子，而不是随意拿出其中几个。

例如

$$
p_A(t)=(t-5)^2(t-3)(t-1).
$$

那么

$$
m_a(5)=2,\qquad m_a(3)=1,\qquad m_a(1)=1.
$$

我们可以说这个四阶矩阵有三个 distinct eigenvalues；也可以说它有四个 eigenvalues counting algebraic multiplicities，即 $5,5,3,1$。

后者并不是说有两个不同的数字 $5$，而是在记录特征多项式的因式结构。

## Two Kinds of Counting

回到最初的矩阵 $B,C$。

对于 $B$，

$$
B-2I=\begin{pmatrix}0&0\\0&0\end{pmatrix}.
$$

因此所有 $\mathbf x\in\mathbb R^2$ 都满足 $B\mathbf x=2\mathbf x$，所以

$$
E_2(B)=\mathbb R^2,\qquad \dim E_2(B)=2.
$$

对于 $C$，

$$
C-2I=\begin{pmatrix}0&1\\0&0\end{pmatrix}.
$$

求解 $(C-2I)\mathbf x=\mathbf0$，只得到 $x_2=0$，因此

$$
E_2(C)=\operatorname{Span}\left\{\begin{pmatrix}1\\0\end{pmatrix}\right\},\qquad \dim E_2(C)=1.
$$

两者具有相同的代数重数，却具有不同的特征空间维数。

**Definition — Geometric Multiplicity**

The **geometric multiplicity** of an eigenvalue $\lambda$ of $A$ is

$$
m_g(\lambda)=\dim\operatorname{Nul}(A-\lambda I).
$$

| Matrix | Algebraic multiplicity of $2$ | Geometric multiplicity of $2$ |
|---|---:|---:|
| $B=2I$ | 2 | 2 |
| $C$ | 2 | 1 |

我们到底在数什么？

Algebraic Multiplicity 数的是根在多项式中重复的次数；Geometric Multiplicity 数的是对应特征空间内可以选出的线性无关向量的最大数量。二者都不是在数特征向量的总数，因为一个非零特征空间中本来就有无穷多个向量。

对于 $C$，虽然唯一特征值是 $2$，但它并不是对所有向量都进行两倍伸缩：

$$
C\begin{pmatrix}0\\1\end{pmatrix}=\begin{pmatrix}1\\2\end{pmatrix}.
$$

额外产生的水平分量改变了向量方向。相同的特征方程，并没有告诉我们全部的变换信息。

后续可对角化判据将证明 $1\le m_g(\lambda)\le m_a(\lambda)$，并解释二者何时必须相等。此处先建立两个概念之间的区别。

## How Many Eigenvalues Can a Matrix Have?

特征多项式是 $n$ 次的，所以所有不同实根的代数重数相加不可能超过 $n$：

$$
\sum_{\lambda\text{ real eigenvalue}}m_a(\lambda)\le n.
$$

为什么不一定等于 $n$？因为实数域不保证每个多项式都能分解成实的一次因子。

考虑顺时针旋转 $90^\circ$ 的矩阵

$$
R=\begin{pmatrix}0&1\\-1&0\end{pmatrix}.
$$

$$
p_R(t)=\begin{vmatrix}-t&1\\-1&-t\end{vmatrix}=t^2+1.
$$

在实数范围内，$t^2+1>0$，因而该矩阵没有任何实特征值。

这也符合几何直觉：平面上任何非零向量经 $90^\circ$ 旋转后，都垂直于原来的向量，不可能是原向量的实数倍。

```text
              y
              ↑ v=(0,1)
              │
──────────────O──────────→ Rv=(1,0)  x
              │
```

*旋转让每一个非零方向都离开原来所在的直线。*

作为数域边界的说明：Fundamental Theorem of Algebra 保证 $n$ 次复系数多项式在复数域中恰有 $n$ 个根（计重数）。例如 $t^2+1=(t-i)(t+i)$。但本课程的特征值与特征向量计算以实数域为主，不要求求复特征向量。

反之，若实矩阵的特征多项式完全分解为实一次因子，其实特征值的代数重数之和就恰好等于 $n$。

## From the Polynomial Back to the Vectors

以讲义中的矩阵为例，完整走一遍 Eigenvalues and Eigenspaces 的计算：

$$
A=\begin{pmatrix}2&3\\3&-6\end{pmatrix}.
$$

首先计算特征多项式：

$$
\begin{aligned}
p_A(t)&=(2-t)(-6-t)-9\\
&=t^2+4t-21\\
&=(t-3)(t+7).
\end{aligned}
$$

因此 $\lambda_1=3,\lambda_2=-7$，两个根的代数重数都是 $1$。

对于 $\lambda_1=3$，

$$
A-3I=\begin{pmatrix}-1&3\\3&-9\end{pmatrix}\sim\begin{pmatrix}1&-3\\0&0\end{pmatrix}.
$$

所以 $x_1=3x_2$，得到

$$
E_3=\operatorname{Span}\left\{\begin{pmatrix}3\\1\end{pmatrix}\right\}.
$$

对于 $\lambda_2=-7$，

$$
A+7I=\begin{pmatrix}9&3\\3&1\end{pmatrix}\sim\begin{pmatrix}1&\frac13\\0&0\end{pmatrix}.
$$

所以 $x_1=-x_2/3$。选取整数坐标的基向量，得到

$$
E_{-7}=\operatorname{Span}\left\{\begin{pmatrix}-1\\3\end{pmatrix}\right\}.
$$

于是全部特征向量为

$$
s\begin{pmatrix}3\\1\end{pmatrix}\ (s\ne0),\qquad
r\begin{pmatrix}-1\\3\end{pmatrix}\ (r\ne0).
$$

直接验证：

$$
A\begin{pmatrix}3\\1\end{pmatrix}=\begin{pmatrix}9\\3\end{pmatrix},\qquad
A\begin{pmatrix}-1\\3\end{pmatrix}=\begin{pmatrix}7\\-21\end{pmatrix}.
$$

两个特征空间都是一维的。在这个例子里，每一个根的一次出现，都确实提供了一个独立的特征方向。

## A Piece of Information That Survives a Change of Coordinates

现在我们有了一份关于矩阵的代数记录：特征多项式、根及其重数。

但是矩阵的具体元素依赖于坐标选择。如果同一个 Linear Transformation 换一套基来描述，这份记录会改变吗？

答案是否定的。特征多项式不仅能够帮助我们计算特征值，还能揭示某些与坐标选择无关的性质。下一篇将研究这种不变性的来源。
