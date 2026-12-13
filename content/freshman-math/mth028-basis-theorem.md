# The Basis Theorem

*基定理* · `mth028-basis-theorem`

**当空间的维数已知，而且向量个数恰好等于维数时，线性无关与张成整个空间不再是两个需要分别检验的条件。**

判断一组向量是不是 Basis，通常要回答两个问题：它们是否能够生成整个空间？它们之间是否存在冗余？

但如果我们已经知道空间的 Dimension，这两个问题就不再完全独立。

例如，在一个二维平面中，如果已经找到两个线性无关的方向，是否还需要逐一验证平面上的每个向量都能由它们表示？

直觉告诉我们不需要。两个独立方向似乎已经用完了平面所能容纳的所有自由度。

反过来，如果两个向量能够张成整个平面，它们也不可能存在冗余。否则，去掉其中一个之后，剩下的单一方向就必须能够生成整个平面。

这两个看起来十分自然的几何判断，其实可以推广到任意有限维子空间，而且构成了一个非常有用的定理。

## When Two Requirements Become One

Recall that a basis for a subspace $H$ is a set of vectors in $H$ that is both linearly independent and spanning.

若 $\dim H=p$，我们已经知道 $H$ 的任何一组基都恰好有 $p$ 个向量。此外，$H$ 不可能包含超过 $p$ 个线性无关向量。

这意味着两个方向上的限制：

- 一组 Linearly Independent Vectors 至多有 $p$ 个向量。
- 一组 Spanning Vectors 至少需要 $p$ 个向量。

为什么第二条成立？假设 $q$ 个向量能够张成 $H$，那么取 $H$ 的任意一组由 $p$ 个向量组成的基，每个基向量都能写成这 $q$ 个向量的线性组合。将生成向量排成矩阵 $S$，基向量排成矩阵 $B$，就有 $B=SC$，其中 $C$ 为 $q\times p$ 矩阵。若 $q<p$，齐次方程 $C\mathbf x=0$ 存在非零解，从而 $B\mathbf x=SC\mathbf x=0$，与基向量的独立性矛盾。

因此 $q\ge p$。

$$\underbrace{\#\text{independent vectors}\le p}_{\text{no redundancy}}\qquad\underbrace{p\le\#\text{spanning vectors}}_{\text{no missing directions}}$$

若向量数量恰好等于 $p$，会发生什么？这正是两条限制相遇的位置。

## Theorem — The Basis Theorem

Let $H$ be a $p$-dimensional subspace of $\mathbb R^n$.

1. Any linearly independent set of exactly $p$ vectors in $H$ is a basis for $H$.
2. Any set of exactly $p$ vectors in $H$ that spans $H$ is a basis for $H$.

换句话说，已知维数且向量数量恰好等于维数时，判断 Basis 只需要验证 Linear Independence 或 Spanning 中的任意一个条件。

不过，“恰好 $p$ 个”与“所有向量都属于 $H$”是不可省略的前提。我们接下来不靠几何直觉，而是研究两个证明各自的关键构造。

## Proof I — Independence Leaves No Room for a Missing Direction

设 $S=\{\mathbf h_1,\ldots,\mathbf h_p\}\subseteq H$ 已经 Linearly Independent。

我们需要证明 $\operatorname{Span}S=H$。

假设结论不成立。由于 $S\subseteq H$ 且 $H$ 为子空间，$\operatorname{Span}S\subseteq H$。如果它没有覆盖整个 $H$，就能找到一个尚未被生成的向量：

$$\mathbf v\in H\setminus\operatorname{Span}S.$$

把它加入原来的集合：

$$S'=\{\mathbf h_1,\ldots,\mathbf h_p,\mathbf v\}.$$

为什么新的集合一定仍然线性无关？假设存在关系

$$c_1\mathbf h_1+\cdots+c_p\mathbf h_p+t\mathbf v=\mathbf0.$$

如果 $t\ne0$，我们就可以把 $\mathbf v$ 解出来：

$$\mathbf v=-\frac{c_1}{t}\mathbf h_1-\cdots-\frac{c_p}{t}\mathbf h_p.$$

这意味着 $\mathbf v\in\operatorname{Span}S$，与选取它时的条件矛盾。

因此 $t=0$。剩下的关系为

$$c_1\mathbf h_1+\cdots+c_p\mathbf h_p=0.$$

由 $S$ 的独立性，所有 $c_i=0$。于是 $S'$ 也线性无关。

可是 $S'$ 包含 $p+1$ 个向量，而且全部属于 $p$ 维空间 $H$，这是不可能的。

所以最初的假设错误，$S$ 必然张成 $H$，从而是其一组基。$\square$

这个证明中最值得记住的不是反证法的形式，而是一个可以反复使用的构造：**只要一个新向量在已有 Span 之外，将它加入线性无关集就不会破坏独立性。**

## Proof II — Spanning Leaves No Room for Redundancy

现在从另一个方向出发。设 $S=\{\mathbf h_1,\ldots,\mathbf h_p\}\subseteq H$ 已经张成整个 $H$。

我们需要证明 $S$ Linearly Independent。

假设它们线性相关。那么必然存在一组不全为零的系数，使得

$$c_1\mathbf h_1+\cdots+c_p\mathbf h_p=0.$$

选择其中一个非零系数 $c_j$，将对应向量解出来：

$$\mathbf h_j=-\sum_{i\ne j}\frac{c_i}{c_j}\mathbf h_i.$$

这说明 $\mathbf h_j$ 已经可以由其他向量生成。任何包含它的线性组合，都可以将它替换为其他向量的组合。因此删除它并不会改变 Span：

$$\operatorname{Span}(S\setminus\{\mathbf h_j\})=\operatorname{Span}S=H.$$

但删除后的集合只包含 $p-1$ 个向量。我们已经证明，张成一个 $p$ 维空间至少需要 $p$ 个向量。矛盾。

因此原来的向量必须线性无关，$S$ 是 $H$ 的一组基。$\square$

两个证明的思路形成了鲜明的对称：第一个从空间里寻找尚未覆盖的方向，尝试增加一个向量；第二个寻找已经可以被替代的方向，尝试删除一个向量。只要向量数量恰好达到维数，这两种情况都不可能发生。

## Using Dimension Instead of Repeating Calculations

我们知道 $\dim\mathbb R^3=3$。考虑讲义中的三个向量：

$$\mathbf h_1=\begin{pmatrix}1\\1\\0\end{pmatrix},\qquad
\mathbf h_2=\begin{pmatrix}0\\1\\1\end{pmatrix},\qquad
\mathbf h_3=\begin{pmatrix}1\\0\\1\end{pmatrix}.$$

判断它们是否构成 $\mathbb R^3$ 的一组 Basis。

假设

$$a\mathbf h_1+b\mathbf h_2+c\mathbf h_3=0.$$

比较三个分量：

$$\begin{cases}a+c=0,\\a+b=0,\\b+c=0.\end{cases}$$

前两式给出 $b=c=-a$，第三式给出 $-2a=0$，于是 $a=b=c=0$。

三个向量线性无关。它们属于三维空间，而且恰好有三个，因此根据 Basis Theorem，它们自动张成 $\mathbb R^3$。

我们不需要另外求解任意 $\mathbf x\in\mathbb R^3$ 的表示系数来证明 Spanning。定理已经给出了保证。

如果把其中一个向量改成

$$\mathbf h_3'=\mathbf h_1+\mathbf h_2=\begin{pmatrix}1\\2\\1\end{pmatrix},$$

仍然有三个向量，但第三个向量是前两个的和，故不再线性无关。Basis Theorem 的逆向推论告诉我们，它们也不可能张成 $\mathbb R^3$。

数量相同，并不意味着结构相同。

## A Plane Inside Four Dimensions

考虑一个不容易直接画出来的子空间：

$$H=\left\{\begin{pmatrix}a\\b\\a+b\\a-b\end{pmatrix}:a,b\in\mathbb R\right\}.$$

它具有一组显然的基

$$\mathbf b_1=(1,0,1,1)^T,\qquad\mathbf b_2=(0,1,1,-1)^T,$$

因为它们张成 $H$，并且前两个分量保证独立性。因此 $\dim H=2$。

现在考察新向量

$$\mathbf u=(2,1,3,1)^T,\qquad\mathbf v=(1,-1,0,2)^T.$$

先检查它们属于 $H$：第三分量分别等于 $2+1=3$、$1-1=0$，第四分量分别等于 $2-1=1$、$1-(-1)=2$。

假设 $s\mathbf u+t\mathbf v=0$。观察前两个分量：

$$2s+t=0,\qquad s-t=0.$$

得到 $s=t=0$，所以它们线性无关。

由于 $H$ 的维数为 $2$，这两个向量必然构成 $H$ 的一组基。整个过程甚至没有使用第四维空间的几何直觉。

但是如果我们把 $\mathbf v$ 改为 $(1,-1,0,0)^T$，它与 $\mathbf u$ 仍然线性无关，也仍然有两个向量，却不能成为 $H$ 的基，因为它不属于 $H$。这正是定理要求 $S\subseteq H$ 的理由。

## Too Few, Just Enough, Too Many

在一个三维空间中，考虑数量不同的向量集合：

| Number of vectors | Linear Independence possible? | Spanning possible? |
|---|---|---|
| 2 | Yes | No |
| 3 | Yes, iff spanning | Yes, iff independent |
| 4 | No | Yes |

当向量较少时，独立性并不能保证它们覆盖整个空间；当向量较多时，覆盖整个空间也不能保证没有冗余。只有数量等于维数，两种要求才互相等价。

零维空间也符合定理：其中唯一的零元素不能加入线性无关集，但空集既线性无关（不存在非平凡关系），又张成零子空间，因此是其一组基。

所以 Dimension 不只是我们在找到一组基之后计算出来的数字。反过来，一旦知道了 Dimension，就能在寻找其他基时省去一半的验证工作。它从空间的一个属性，变成了判断向量结构的有效工具。
