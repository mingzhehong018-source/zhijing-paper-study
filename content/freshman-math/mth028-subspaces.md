# Subspaces of $\mathbb R^n$

*实向量空间的子空间 · `mth028-subspaces`*

**一个空间之所以能从另一个空间中独立出来，不是因为它占据了一块区域，而是因为在其中进行线性运算时，我们永远不必离开它。**

想象我们正在编辑一个由三个坐标描述的运动轨迹。整个三维空间里的位置都可以写成 $\mathbf x=(x,y,z)^T$。现在增加一个约束：运动必须始终满足 $z=x+y$。

例如，下面两个向量都满足这个约束：

$$
\mathbf u=\begin{pmatrix}1\\2\\3\end{pmatrix},\qquad
\mathbf v=\begin{pmatrix}2\\-1\\1\end{pmatrix}.
$$

有意思的是，将两个向量相加，约束并没有被破坏：

$$
\mathbf u+\mathbf v=\begin{pmatrix}3\\1\\4\end{pmatrix},\qquad 4=3+1.
$$

将其中一个向量延长、缩短甚至反向，也依然如此：

$$
-2\mathbf u=\begin{pmatrix}-2\\-4\\-6\end{pmatrix},\qquad -6=-2-4.
$$

这个平面似乎在三维空间内部形成了一个能够自给自足的“小世界”。我们不需要额外定义一种加法或乘法：原本在 $\mathbb R^3$ 中进行的向量运算，在这里可以原封不动地使用。

但如果把平面稍稍移动，使约束变成 $z=x+y+1$，情况就不一样了。

两个满足新约束的向量相加，得到的第三个分量会比前两个分量之和多 **2**，而不是 1。几何上看，这仍然是一个平面；代数上看，它却不再拥有刚才的性质。

我们需要一种语言，准确地表达这种区别。

## Definition — Subspace

A **subspace** of $\mathbb R^n$ is a subset $H\subseteq\mathbb R^n$ satisfying all of the following conditions:

1. The zero vector belongs to $H$: $\mathbf 0\in H$.
2. For all $\mathbf u,\mathbf v\in H$, we have $\mathbf u+\mathbf v\in H$ (closure under vector addition).
3. For every $\mathbf u\in H$ and every scalar $c\in\mathbb R$, we have $c\mathbf u\in H$ (closure under scalar multiplication).

这三个条件不是三种彼此无关的计算规则。它们共同保证：只要从 $H$ 中的向量出发，任何有限次的向量加法与实数倍乘，仍然能够在 $H$ 内完成。

特别地，由第二、第三个条件可知，对于任意 $\alpha,\beta\in\mathbb R$，

$$
\alpha\mathbf u+\beta\mathbf v\in H.
$$

继续重复，就得到任意有限 Linear Combination 都属于 $H$。这才是 Closure（封闭性）真正强大的地方：我们只验证基本运算，就自动保证了由它们构成的更复杂运算。

反过来，如果一个非空集合 $H\subseteq\mathbb R^n$ 对任意两个成员的任意线性组合都封闭，那么取 $\alpha=\beta=0$ 得到零向量；取两系数均为 1 得到加法封闭性；取 $\beta=0$ 得到数乘封闭性。因此也可以使用这个等价判据。

这里的“非空”不能省略。空集没有任何成员可以违反封闭性，但它不包含零向量，因此不是子空间。

## Why a Line Through the Origin Is Different

考虑 $\mathbb R^2$ 中的两条平行直线：

$$
L_0=\{(x,y)^T:y=x\},\qquad L_1=\{(x,y)^T:y=x+1\}.
$$

| $x$ | $-1$ | $0$ | $1$ | $2$ |
|---|---:|---:|---:|---:|
| $y$ on $L_0$ | $-1$ | $0$ | $1$ | $2$ |
| $y$ on $L_1$ | $0$ | $1$ | $2$ | $3$ |

*两条线方向相同，但只有 $L_0$ 经过原点。*

对于 $L_0$，任意向量可以写成 $t(1,1)^T$，其中 $t\in\mathbb R$。相加只会改变参数 $t$，数乘也只会改变参数 $t$，从来不会改变向量所在的直线。因此 $L_0$ 是子空间。

对于 $L_1$，向量 $(0,1)^T$ 属于它，但

$$
0\begin{pmatrix}0\\1\end{pmatrix}=\begin{pmatrix}0\\0\end{pmatrix}\notin L_1.
$$

这次甚至不必检查加法：已经找到一个不满足定义的条件。

为什么零向量如此重要？因为向量空间中的原点不是可以随意移动的标记。它是加法单位元，也是每个向量乘以零的结果。如果一个集合拒绝接纳零向量，它就无法完整地继承原有的线性运算。

同理，三维空间中不经过原点的平面也不是子空间。它们可以看成某个子空间经过平移后的结果，这类集合叫作 **Affine Set**（仿射集合）；这里不要求掌握其一般理论，但要区分平移与线性结构。

## Passing Through the Origin Is Not Enough

如果一个集合包含原点，它就一定是子空间吗？下面三个集合都包含原点，但各自丢失了不同的能力。

| Set in $\mathbb R^2$ | Counterexample | What fails? |
|---|---|---|
| $H_1=\{(x,y)^T:x\geq0,\ y\geq0\}$ | $(1,1)^T\in H_1$，但 $-(1,1)^T\notin H_1$ | Scalar multiplication |
| $H_2=\{(x,y)^T:xy=0\}$ | $(1,0)^T,(0,1)^T\in H_2$，但 $(1,1)^T\notin H_2$ | Vector addition |
| $H_3=\{(x,y)^T:x^2+y^2\leq1\}$ | $(1,0)^T\in H_3$，但 $2(1,0)^T\notin H_3$ | Scalar multiplication and addition |

$H_1$ 是第一象限（含边界），允许向量相加，却不允许任意反向。$H_2$ 是两条坐标轴的并集，允许每个方向伸缩，却不允许两个方向混合。$H_3$ 是单位圆盘，限制了向量的长度，连同一个单位向量加上自己都会越界。

这三个反例解释了为什么不能只检查零向量，也不能只检查其中一种运算。证明一个集合是子空间，需要对所有成员和所有允许的系数证明封闭性；否定它，却只需要一个真正违反定义的反例。

## Building a Subspace Rather Than Testing One

现在换个角度：如果我们的目标不是判断一个给定的集合，而是从几个向量出发，主动构造一个子空间，应该怎样做？

假设已经选定 $\mathbf v_1,\mathbf v_2\in\mathbb R^n$。任何包含它们的子空间，都必须包含它们的所有实数倍，进而必须包含它们的所有和：

$$
\{s\mathbf v_1+t\mathbf v_2:s,t\in\mathbb R\}.
$$

这正是 $\operatorname{Span}\{\mathbf v_1,\mathbf v_2\}$。

我们不是为了构造子空间才随意引入 Span；是子空间的封闭性迫使我们把所有这些向量一并纳入集合。

**Theorem — Span Is a Subspace**

For any vectors $\mathbf v_1,\ldots,\mathbf v_p\in\mathbb R^n$, the set

$$
H=\operatorname{Span}\{\mathbf v_1,\ldots,\mathbf v_p\}
$$

is a subspace of $\mathbb R^n$.

**Proof.** 首先，取所有系数为零，得到

$$
\mathbf 0=\sum_{i=1}^{p}0\mathbf v_i\in H.
$$

其次，任取 $\mathbf u,\mathbf w\in H$。根据 Span 的定义，存在实数 $s_i,t_i$，使得

$$
\mathbf u=\sum_{i=1}^p s_i\mathbf v_i,\qquad
\mathbf w=\sum_{i=1}^p t_i\mathbf v_i.
$$

于是

$$
\mathbf u+\mathbf w=\sum_{i=1}^p(s_i+t_i)\mathbf v_i\in H.
$$

对于任意 $c\in\mathbb R$，同样有

$$
c\mathbf u=\sum_{i=1}^p(cs_i)\mathbf v_i\in H.
$$

三个条件全部满足，因此 $H$ 是子空间。$\square$

实际上，Span 还是包含原向量的**最小子空间**：它自身是子空间；其他任何包含这些向量的子空间，由封闭性都不得不包含它。

当两个生成向量线性无关时，它们在三维空间中张成一个过原点的平面；当二者线性相关、但至少一个非零时，它们只张成一条过原点的直线；如果两个都为零，则只得到 Zero Subspace $\{\mathbf 0\}$。

## Recognizing Hidden Spans

讲义中有一个看起来并不直接像子空间的集合：

$$
W=\left\{\begin{pmatrix}a+3b\\a-b\\2a-b\\4b\end{pmatrix}:a,b\in\mathbb R\right\}.
$$

当然可以逐一验证三个条件。但如果能认出它的生成结构，就无需重复整个证明。

将不同参数控制的部分拆开：

$$
\begin{pmatrix}a+3b\\a-b\\2a-b\\4b\end{pmatrix}
=a\begin{pmatrix}1\\1\\2\\0\end{pmatrix}
+b\begin{pmatrix}3\\-1\\-1\\4\end{pmatrix}.
$$

由于 $a,b$ 可以独立取遍所有实数，原集合恰好等于

$$
W=\operatorname{Span}\left\{
\begin{pmatrix}1\\1\\2\\0\end{pmatrix},
\begin{pmatrix}3\\-1\\-1\\4\end{pmatrix}\right\}.
$$

由 Span Is a Subspace，$W$ 是 $\mathbb R^4$ 的子空间。

这里没有要求两个生成向量必须线性无关。无论它们是否存在冗余，Span 本身总是子空间。Linear Independence 会在我们进一步寻找 Basis 时变得重要。

也要注意参数的范围。如果改成 $a,b\geq0$，上述等式就不再给出完整的 Span，不能直接使用定理。自由选择实数系数，才保证了线性组合的完整性。

## A Space Inside Another Space

最后，有一个看似文字游戏、实际上十分重要的区别。

$\mathbb R^2$ 不是 $\mathbb R^3$ 的子空间，因为 $(a,b)^T$ 是二分量向量，并不是 $\mathbb R^3$ 中的三分量向量。它甚至不满足 Subset 这一前提。

但是，

$$
H=\left\{\begin{pmatrix}a\\b\\0\end{pmatrix}:a,b\in\mathbb R\right\}
=\operatorname{Span}\left\{\begin{pmatrix}1\\0\\0\end{pmatrix},\begin{pmatrix}0\\1\\0\end{pmatrix}\right\}
$$

确实是 $\mathbb R^3$ 的子空间。

它在运算上与 $\mathbb R^2$ 完全相似，却是由不同形式的向量组成的集合。后面我们会借助 Coordinates 更精确地描述这种“看起来不同，线性结构却相同”的现象。

$\{\mathbf 0\}$ 与 $\mathbb R^n$ 分别是最小和最大的子空间。位于两者之间的子空间，可能是直线、平面，也可能是无法直接想象的高维结构。

接下来，矩阵会为我们带来两种非常自然的子空间：一类由方程 $A\mathbf x=\mathbf 0$ 限定，另一类由矩阵的列向量生成。它们分别是 Null Space 和 Column Space。
