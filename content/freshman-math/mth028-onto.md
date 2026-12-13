# Onto Mappings

满射 · MTH028 / §1.9

**Node ID:** `mth028-onto`

设想你正在设计一个简易的舞台灯光控制器。控制器有三个可以自由调节的实数参数，灯光系统最终产生两路信号。现在的问题不是某一组参数会产生什么信号，而是反过来：**我们希望得到的任意一组信号，控制器都能实现吗？**

这里把信号理解为可以取正负的理想化控制量，而非实际灯光亮度；真正关心的是一条线性规则所能产生的全部输出。

过去我们研究 $A\mathbf x=\mathbf b$ 时，经常针对一个已知的 $\mathbf b$ 判断方程是否有解。Onto Mapping（满射）把这个问题向前推进了一步：在不知道目标 $\mathbf b$ 是什么之前，我们能否保证它一定有解？

## Range and Codomain — 两个看起来相同的输出集合

设

$$T:\mathbb R^n\longrightarrow\mathbb R^m.$$

$\mathbb R^n$ 是 Domain（定义域），$\mathbb R^m$ 是 Codomain（陪域）。但指定陪域为 $\mathbb R^m$，只说明每个输出都是一个 $m$ 维向量，并不保证每个 $m$ 维向量都真的能作为输出出现。

所有实际能达到的输出构成 Range（值域）：

$$\operatorname{Range}(T)=\{T(\mathbf x):\mathbf x\in\mathbb R^n\}.$$

例如，考虑平面上的 Projection onto the $x$-axis：

$$P:\mathbb R^2\to\mathbb R^2,\qquad P(x,y)=(x,0).$$

无论怎样改变输入，第二个坐标始终为 $0$。所以陪域是整个平面，值域却只有横轴。

```text
             y
             ↑    × (2,1)：无法达到
             │    │
             │    │
 ────────────O════●════════→ x
                (2,0)：可以达到
       双线表示 Range，整个平面表示 Codomain
```

如果目标是 $(2,0)$，我们可以选择 $(2,1)$、$(2,-3)$ 等无数个输入；但如果目标是 $(2,1)$，任何输入都无法实现。

这两个目标之间的区别不在于计算技巧，而在于它们是否属于值域。

## Definition — Onto Mapping (Surjection)

A mapping $T:\mathbb R^n\to\mathbb R^m$ is onto (surjective) if every vector in the codomain $\mathbb R^m$ is the image of at least one vector in the domain $\mathbb R^n$.

Equivalently,

$$\boxed{\forall\mathbf b\in\mathbb R^m,\ \exists\mathbf x\in\mathbb R^n\text{ such that }T(\mathbf x)=\mathbf b.}$$

也可以简写为

$$\operatorname{Range}(T)=\mathbb R^m.$$

注意量词的顺序：先给任意目标 $\mathbf b$，然后寻找能够实现这个目标的输入 $\mathbf x$。不同的目标通常需要不同的输入。

满射只要求 **at least one**，而不是 exactly one。一个目标有十个甚至无数个原像，都不妨碍映射成为满射。

要否定满射，只需要找出一个无法达到的目标：

$$\exists\mathbf b\in\mathbb R^m,\quad\forall\mathbf x\in\mathbb R^n,\quad T(\mathbf x)\ne\mathbf b.$$

## From Reachable Outputs to Span

如果 $T$ 是 Linear Transformation，我们已经知道存在 Standard Matrix

$$A=[\,\mathbf a_1\ \mathbf a_2\ \cdots\ \mathbf a_n\,]\in M_{m\times n}(\mathbb R)$$

使得

$$T(\mathbf x)=A\mathbf x=x_1\mathbf a_1+\cdots+x_n\mathbf a_n.$$

这条公式让我们看见：输入的每一个分量，实际上都是一个输出方向的权重。

当 $x_1,\ldots,x_n$ 在实数中自由变化时，我们能产生的所有输出，恰好就是这些列向量的一切 Linear Combinations。因此

$$\boxed{\operatorname{Range}(T)=\operatorname{Span}\{\mathbf a_1,\ldots,\mathbf a_n\}.}$$

这不是说列向量本身就是全部输出。它们只是生成输出所需要的基本方向。

例如

$$A=\begin{pmatrix}1&2&3\\1&2&3\end{pmatrix}.$$

三个列向量分别是 $(1,1)^T$ 的 $1$、$2$、$3$ 倍。尽管有三个输入变量，它们提供的仍然只有同一个方向：

$$T(\mathbf x)=(x_1+2x_2+3x_3)\begin{pmatrix}1\\1\end{pmatrix}.$$

所以全部输出都位于 $y=x$ 上。想产生 $(1,0)^T$ 时，需要同一个数同时等于 $1$ 和 $0$，显然不可能。

**输入数量多，不代表能够产生的独立方向多。** 真正决定满射的是列向量能否张成整个陪域。

**Theorem — Criteria for Onto Linear Transformations**

Let $T:\mathbb R^n\to\mathbb R^m$ be a linear transformation with standard matrix $A$. The following statements are equivalent:

1. $T$ maps $\mathbb R^n$ onto $\mathbb R^m$.
2. The columns of $A$ span $\mathbb R^m$.
3. For every $\mathbf b\in\mathbb R^m$, the equation $A\mathbf x=\mathbf b$ is consistent.
4. $A$ has a pivot position in every row.

前三条等价关系来自刚刚建立的 Range 与 Span 之间的联系。第四条则把一个关于无穷多个输出的问题转化为有限次 Row Reduction。

## Why Pivots Must Appear in Every Row

假设有一个矩阵 $A$，我们希望验证对任意 $\mathbf b$，方程 $A\mathbf x=\mathbf b$ 都有解。

直接尝试每一个 $\mathbf b$ 显然不可能。但对 $A$ 进行 Row Operations 时，我们可以把同样的行操作施加于增广列，得到

$$[A\mid\mathbf b]\ \sim\ [U\mid\mathbf c],$$

其中 $U$ 是 Row Echelon Form。

考虑两种情形。

### Case 1 — Every row has a pivot

此时 $U$ 的每一行都有至少一个非零系数，没有任何一行是

$$[\,0\quad0\quad\cdots\quad0\mid c_i\,].$$

所以不会出现 $0=c_i\ne0$ 这样的矛盾。对任意右端项，都能够从最后一个 Pivot Variable 开始进行 Back Substitution（回代）；若存在 Free Variables，可先任意给定它们，再求出主元变量。

因此，对每一个 $\mathbf b$ 都有至少一个解。

### Case 2 — A row has no pivot

在 Row Echelon Form 中，此时至少有一行全为零。假设第 $i$ 行为零。我们希望构造一个右端项，使化简后的增广列第 $i$ 个分量为 $1$：

$$[U\mid\mathbf e_i].$$

这样的右端项真的可以由某个原始 $\mathbf b$ 得到吗？可以。因为每一个 Elementary Row Operation 都可逆。把化简过程按相反顺序施加逆行操作于 $\mathbf e_i$，就能找到对应的原始 $\mathbf b$。

对这个特定目标，增广矩阵出现一行

$$[\,0\quad\cdots\quad0\mid1\,],$$

即 $0=1$。所以存在不可达到的输出，$T$ 不是 onto。

至此，every row has a pivot 的必要性与充分性都得到解释。$\blacksquare$

这里有一个重要细节：无主元行并不意味着所有右端项都无解。例如 $A\mathbf x=\mathbf0$ 总有解。它只是保证存在某个右端项无解，而这已经足以否定满射。

## A Controller with More Than Enough Inputs

考虑课件中的线性变换：

$$T:\mathbb R^4\to\mathbb R^3,\qquad A=\begin{pmatrix}1&-4&8&1\\0&2&-1&3\\0&0&0&5\end{pmatrix}.$$

这个矩阵已经是 Row Echelon Form，主元位于 $(1,1)$、$(2,2)$、$(3,4)$。每一行都有主元，因此 $T$ 是 onto。

但我们还可以实际构造任意目标的输入。令

$$\mathbf b=(b_1,b_2,b_3)^T.$$

方程 $A\mathbf x=\mathbf b$ 给出

$$\begin{cases}x_1-4x_2+8x_3+x_4=b_1,\\2x_2-x_3+3x_4=b_2,\\5x_4=b_3.\end{cases}$$

取自由变量 $x_3=t$，从最后一行往上求解：

$$x_4=\frac{b_3}{5},\qquad x_2=\frac{b_2+t-3b_3/5}{2},$$

$$x_1=b_1+4x_2-8t-x_4.$$

无论目标 $b_1,b_2,b_3$ 是什么，以上公式都有效。比如取 $t=0$，即可得到一种确定的实现方案。

而如果我们改变 $t$，目标不变，输入却随之改变。这说明一个变换可以覆盖所有输出，同时允许多种输入得到同一个输出。

## The Codomain Is Part of the Question

比较以下两个映射：

$$P:\mathbb R^2\to\mathbb R^2,\qquad P(x,y)=(x,0),$$

$$Q:\mathbb R^2\to\mathbb R,\qquad Q(x,y)=x.$$

两者都丢弃了第二个坐标，但 $P$ 不是 onto，因为它无法达到 $(0,1)$；$Q$ 却是 onto，因为任意 $b\in\mathbb R$ 都可以由 $(b,0)$ 得到。

甚至保持 $P$ 的输出公式完全不变，只将其陪域指定为 $L=\{(x,0):x\in\mathbb R\}$，得到的映射 $\widetilde P:\mathbb R^2\to L$ 就是 onto。

因此，仅凭一句“它是投影”不能判定满射。必须先问：它映射到哪里？满射比较的是真正能达到的输出集合与预先指定的目标集合。

## A Dimension Barrier

当 $T:\mathbb R^n\to\mathbb R^m$ 为线性变换时，$A$ 有 $m$ 行、$n$ 列。因为每个 Pivot Column 最多贡献一个主元，所以主元数不超过 $n$。

如果 $n<m$，就不可能在每一行都出现主元。于是得到必要条件：

$$\boxed{T\text{ is onto}\ \Longrightarrow\ n\ge m.}$$

例如，两项独立控制量经过线性变换，无法任意指定三项独立输出；无论矩阵系数如何设计，这一限制都无法通过增加计算步骤来消除。

但 $n\ge m$ 不是充分条件。前面的三个共线列向量已经说明，即使输入维数足够，若提供的方向重复，也不能填满目标空间。

现在我们有了三个彼此相通的观察方式：从几何上看全部目标能否达到；从向量上看列向量能否张成陪域；从计算上看是否每一行都有主元。它们回答的是同一个 Existence Question（存在性问题）。

至于达到某个目标的方式是否唯一，则是另一个独立的问题：One-to-one Mapping。
