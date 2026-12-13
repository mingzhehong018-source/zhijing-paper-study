# Similarity of Matrices

*矩阵相似*

**矩阵的元素可能因坐标的选择而改变，但一个线性变换本身不应该因此改变。**

想象你在设计一张游戏地图。你可以用「向右几步、向上几步」记录一个位置，也可以换一种网格，用「向右几步、沿右上斜方向几步」记录同一个位置。只要两种方向线性无关，而且坐标原点相同，这两套坐标就可以唯一地相互转换。

现在，游戏引擎对地图施加一种线性变换。我们希望换了坐标以后，角色在地图上的实际位置变化不受影响，却又能使用新坐标直接计算。应该怎样修改变换的矩阵？

## The Same Motion, Two Descriptions

考虑平面上的线性变换

$$
A=\begin{pmatrix}2&1\\0&3\end{pmatrix}.
$$

在 Standard Basis 下，向量 $(x,y)^T$ 被变为 $(2x+y,3y)^T$。从这个表达式看，新的第一个坐标同时受到两个旧坐标的影响。

现在选择另一组基：

$$
\mathcal B=(\mathbf p_1,\mathbf p_2),\qquad
\mathbf p_1=\begin{pmatrix}1\\0\end{pmatrix},\quad
\mathbf p_2=\begin{pmatrix}1\\1\end{pmatrix}.
$$

它们确实线性无关，因此可以唯一地表示任意平面向量：

$$
\mathbf v=c_1\mathbf p_1+c_2\mathbf p_2
=\begin{pmatrix}c_1+c_2\\c_2\end{pmatrix}.
$$

这里 $(x,y)^T$ 与 $(c_1,c_2)^T$ 不是两个不同的物理向量，而是同一个向量在两种基下的坐标。它们的关系由矩阵

$$
P=\begin{pmatrix}1&1\\0&1\end{pmatrix},\qquad P^{-1}=\begin{pmatrix}1&-1\\0&1\end{pmatrix}
$$

确定：

$$
\mathbf v=P[\mathbf v]_{\mathcal B},\qquad [\mathbf v]_{\mathcal B}=P^{-1}\mathbf v.
$$

例如，标准坐标 $(4,1)^T$ 在新基下的坐标是 $(3,1)^T$，因为 $(4,1)^T=3\mathbf p_1+\mathbf p_2$。

现在的问题是：如果我们从头到尾都采用新坐标，原来的线性变换应当如何表示？

## Discovering the Formula

旧矩阵 $A$ 接受的是标准坐标。若输入的是新坐标 $\mathbf c$，直接计算 $A\mathbf c$，就把一个坐标说明误当成了标准坐标。

正确做法有三个步骤：

```text
New coordinates       Standard coordinates       Standard coordinates       New coordinates
      c         ──P──▶        Pc           ──A──▶       APc          ──P⁻¹──▶     P⁻¹APc
```

先由 $P$ 将新坐标转换为标准坐标，再让 $A$ 施加实际的线性变换，最后用 $P^{-1}$ 将结果转换回新坐标。

所以在新基下，表示同一个变换的矩阵应当是

$$
\boxed{B=P^{-1}AP.}
$$

具体计算：

$$
\begin{aligned}
B&=\begin{pmatrix}1&-1\\0&1\end{pmatrix}
\begin{pmatrix}2&1\\0&3\end{pmatrix}
\begin{pmatrix}1&1\\0&1\end{pmatrix}\\
&=\begin{pmatrix}2&0\\0&3\end{pmatrix}.
\end{aligned}
$$

两种描述看上去完全不同。原来的矩阵包含非对角元素，新矩阵却是对角矩阵。

我们可以用刚才的向量进行检验：

$$
A\begin{pmatrix}4\\1\end{pmatrix}=\begin{pmatrix}9\\3\end{pmatrix}.
$$

另一条路径则是

$$
B\begin{pmatrix}3\\1\end{pmatrix}=\begin{pmatrix}6\\3\end{pmatrix},\qquad
P\begin{pmatrix}6\\3\end{pmatrix}=\begin{pmatrix}9\\3\end{pmatrix}.
$$

得到的是同一个结果。变化发生在描述方式，而不是变换的作用上。

## Definition — Similarity

Let $A,B\in\mathbb R^{n\times n}$. The matrices $A$ and $B$ are **similar** if there exists an invertible matrix $P\in\mathbb R^{n\times n}$ such that

$$
\boxed{B=P^{-1}AP.}
$$

The operation of changing $A$ into $P^{-1}AP$ is called a **similarity transformation**.

Equivalently, $A=PBP^{-1}$.

为什么必须要求 $P$ 可逆？因为它需要对应一组真正的 Basis，使坐标能够在两种表示之间唯一地往返。如果 $P$ 不可逆，坐标信息可能丢失，这便不再是对同一变换的等价描述。

Similarity 是一种 Equivalence Relation。它具备三个性质：

- Reflexivity: $A=I^{-1}AI$，故 $A$ 与自身相似。
- Symmetry: 若 $B=P^{-1}AP$，则 $A=(P^{-1})^{-1}B(P^{-1})$。
- Transitivity: 若 $B=P^{-1}AP$ 且 $C=Q^{-1}BQ$，则 $C=(PQ)^{-1}A(PQ)$。

注意第三个式子中矩阵乘法的顺序不能颠倒。它描述先选取一套新坐标，再基于它进行第二次坐标变换的效果。

## What Cannot Change?

假设 $A\mathbf v=\lambda\mathbf v$，且 $\mathbf v\ne\mathbf0$。把该向量换成新坐标 $\mathbf w=P^{-1}\mathbf v$，由于 $P$ 可逆，$\mathbf w\ne\mathbf0$。

$$
\begin{aligned}
B\mathbf w&=P^{-1}AP(P^{-1}\mathbf v)\\
&=P^{-1}A\mathbf v\\
&=\lambda P^{-1}\mathbf v\\
&=\lambda\mathbf w.
\end{aligned}
$$

所以同一个特征方向，在新坐标下仍然是特征方向，特征值不变。反过来，$B$ 的特征向量乘以 $P$ 也会得到 $A$ 的对应特征向量。

这个对应实际上把整个特征空间一一映射过去：

$$
E_\lambda(B)=P^{-1}E_\lambda(A).
$$

因此对应特征空间的维数不变。不过，我们还能证明一个更强的结论：不仅特征值相同，整个特征多项式也相同。

## Theorem — Similar Matrices Have the Same Characteristic Polynomial

If $A$ and $B$ are similar $n\times n$ matrices, then

$$
\boxed{p_A(t)=p_B(t).}
$$

Consequently, they have the same eigenvalues with the same algebraic multiplicities.

**Proof.** 设 $B=P^{-1}AP$。利用 $P^{-1}IP=I$，

$$
\begin{aligned}
B-tI&=P^{-1}AP-tP^{-1}IP\\
&=P^{-1}(A-tI)P.
\end{aligned}
$$

根据 Determinant Multiplication Rule，

$$
\begin{aligned}
\det(B-tI)&=\det(P^{-1})\det(A-tI)\det P\\
&=\det(A-tI),
\end{aligned}
$$

因为 $\det(P^{-1})\det P=1$。等式对所有 $t$ 成立，故两个特征多项式相同。$\square$

令 $t=0$，还可直接得到 $\det A=\det B$。因此相似矩阵要么同时可逆，要么同时不可逆。

另一个容易混淆的事实是：$A$ 与 $A^T$ 也具有相同的特征多项式。这一点可由

$$
\det(A^T-tI)=\det((A-tI)^T)=\det(A-tI)
$$

直接证明，无须先讨论相似性。

## Is the Characteristic Polynomial a Complete Fingerprint?

相似矩阵一定具有相同的特征多项式。那么反过来呢？

考虑

$$
C=\begin{pmatrix}2&0\\0&2\end{pmatrix},\qquad
J=\begin{pmatrix}2&1\\0&2\end{pmatrix}.
$$

两者特征多项式都是 $(2-t)^2$，但对任何可逆矩阵 $P$，

$$
P^{-1}CP=P^{-1}(2I)P=2I=C.
$$

所以没有任何相似变换能够将 $C$ 变成 $J$。

我们也可以从特征空间理解这件事：$C$ 的每个非零向量都是特征向量，$J$ 却只有水平方向上的非零向量是特征向量。两者对应特征空间的维数分别为 $2$ 与 $1$，不可能通过可逆的坐标变换将它们变成同样的结构。

特征多项式是一份重要的身份记录，但它没有记录矩阵的全部信息。相同特征多项式是相似的必要条件，不是充分条件。

## Similarity Is Not Row Equivalence

Elementary Row Operations 作用于矩阵的左侧，可以写成 $EA$，其中 $E$ 可逆。它改变的是方程的表达方式；对固定的齐次方程，$EA\mathbf x=0$ 与 $A\mathbf x=0$ 有相同的解集。

Similarity 则同时从两侧作用于 $A$，并且两侧的矩阵互为逆矩阵。它保持的是同一空间中线性变换的结构。

例如 $\operatorname{diag}(2,3)$ 可以通过行变换化为 $I_2$，却不能与 $I_2$ 相似，因为两者特征值不同。

反过来，前面的 $C$ 与 $J$ 都是可逆矩阵，因此都可以行化简为 $I_2$，但并不相似。

知道什么可以改变、什么必须保持，是理解矩阵运算的关键。现在我们已经有一种合法的方式来简化矩阵：寻找与它相似、但形式更简单的表示。

如果我们能让所有非对角元素同时消失，会发生什么？这就是 Diagonalization 的问题。
