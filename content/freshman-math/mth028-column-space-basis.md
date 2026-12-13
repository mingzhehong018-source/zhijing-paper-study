# Basis for Column Space

*列空间的基* · `mth028-column-space-basis`

考虑三个调色通道，每个通道的输出用两个数字表示：

$$\mathbf a_1=\begin{pmatrix}1\\2\end{pmatrix},\quad
\mathbf a_2=\begin{pmatrix}2\\4\end{pmatrix},\quad
\mathbf a_3=\begin{pmatrix}3\\6\end{pmatrix}.$$

在允许任意实数系数的理想线性模型中，三个通道似乎提供了三种控制方式。但无论怎样调节，都有

$$x_1\mathbf a_1+x_2\mathbf a_2+x_3\mathbf a_3
=(x_1+2x_2+3x_3)\mathbf a_1.$$

它们实际只能产生同一个方向上的输出。保留第一个通道，就已经保留了整个输出空间。

那么，如果通道有几百个，各自的作用又很复杂，如何发现哪些通道提供了真正新的方向？

## Redundancy in an Echelon Matrix

Recall that for $A=[\mathbf a_1\ \cdots\ \mathbf a_n]\in\mathbb R^{m\times n}$,

$$\operatorname{Col}A=\operatorname{Span}\{\mathbf a_1,\ldots,\mathbf a_n\}\subseteq\mathbb R^m.$$

寻找 Column Space 的 Basis，就是从这些列中保留一组能够生成全部输出、又不存在冗余的向量。

先看一个已经很容易分析的矩阵：

$$B=\begin{pmatrix}1&0&-3&5&0\\0&1&2&-1&0\\0&0&0&0&1\\0&0&0&0&0\end{pmatrix}.$$

将它的列记为 $\mathbf b_1,\ldots,\mathbf b_5$。

第三、第四列没有提供新方向，因为

$$\mathbf b_3=-3\mathbf b_1+2\mathbf b_2,\qquad
\mathbf b_4=5\mathbf b_1-\mathbf b_2.$$

第一、第二、第五列则分别为 $\mathbb R^4$ 中前三个标准基向量。它们相互独立，所以

$$\boxed{\{\mathbf b_1,\mathbf b_2,\mathbf b_5\}\text{ is a basis for }\operatorname{Col}B.}$$

这三个列编号恰好是矩阵的 Pivot Columns：

$$\begin{array}{c|ccccc}
\text{Column}&1&2&3&4&5\\\hline
\text{Role}&\text{Pivot}&\text{Pivot}&\text{Free}&\text{Free}&\text{Pivot}
\end{array}$$

为什么主元能够告诉我们哪一列提供了新方向？

在 Reduced Row Echelon Form 中，每个主元列都具有唯一一个非零分量 $1$，且位于不同的非零行。其他列在零行上的分量必为零，因此可以用这些主元列的线性组合表示。主元列又显然独立。

若只有普通 Row Echelon Form，也可以继续化为 RREF；主元列编号不会改变。

## A Paradox of Row Reduction

实际中的矩阵往往不是阶梯形。自然的想法是先做 Row Reduction，然后把主元列选出来。但这里有一个陷阱。

$$A=\begin{pmatrix}1&2\\1&2\end{pmatrix}
\xrightarrow{R_2\leftarrow R_2-R_1}
R=\begin{pmatrix}1&2\\0&0\end{pmatrix}.$$

它们都只有第一列是主元列，却有不同的 Column Spaces：

$$\operatorname{Col}A=\{(t,t)^T:t\in\mathbb R\},\qquad
\operatorname{Col}R=\{(t,0)^T:t\in\mathbb R\}.$$

```text
Original output space          Row-reduced output space
        y                              y
        ↑      /                       ↑
        |    /                         |
        |  /                           |
--------O----------→ x         --------O----------→ x
      /                                ← entire x-axis →
    /
```

第一条直线经过 $(1,1)$，第二条直线经过 $(1,0)$。$(1,0)^T$ 甚至不属于原来的列空间。

既然行变换改变了列空间，我们凭什么用它寻找原来的基？

答案不在于列向量本身，而在于**列向量之间的关系**。

## What Row Operations Actually Preserve

若 $A\sim R$，则齐次系统 $A\mathbf x=\mathbf0$ 与 $R\mathbf x=\mathbf0$ 具有完全相同的解集。

因此对任意系数 $c_1,\ldots,c_n$，

$$c_1\mathbf a_1+\cdots+c_n\mathbf a_n=\mathbf0
\iff c_1\mathbf r_1+\cdots+c_n\mathbf r_n=\mathbf0.$$

这里 $\mathbf a_i,\mathbf r_i$ 是两个矩阵对应编号的列。

不妨将其理解为一套可逆的输出坐标操作：每次行变换将相同的可逆线性变换施加于所有列，所以存在可逆矩阵 $E$ 使得 $R=EA$。某个线性组合为零，当且仅当经过 $E$ 之后仍然为零。

因此，向量位置可以改变，但同一个系数关系不会改变。例如，如果 $\mathbf r_3=2\mathbf r_1-\mathbf r_2$，那么

$$\mathbf r_3-2\mathbf r_1+\mathbf r_2=0
\implies\mathbf a_3-2\mathbf a_1+\mathbf a_2=0.$$

这不只保存某一列是否冗余，还保存其精确的组合系数。

## The Pivot Column Theorem

**Theorem — Basis for Column Space**

The pivot columns of a matrix $A$ form a basis for $\operatorname{Col}A$.

这里 Pivot Columns of $A$ 指的是将 $A$ 行化简后，主元所在编号对应的**原矩阵列**。

**Proof.** Let $R$ be the reduced row echelon form of $A$, and let $j_1,\ldots,j_r$ be the pivot column indices.

我们已经知道 $\mathbf r_{j_1},\ldots,\mathbf r_{j_r}$ 张成 $\operatorname{Col}R$，且线性无关。每一列 $\mathbf r_k$ 都可以写成这些列的线性组合。

由于线性关系在行变换前后保持不变，$\mathbf a_k$ 可以用完全相同的系数写成 $\mathbf a_{j_1},\ldots,\mathbf a_{j_r}$ 的线性组合。这证明了 Spanning。

再假设原矩阵主元列有某个线性关系

$$c_1\mathbf a_{j_1}+\cdots+c_r\mathbf a_{j_r}=0.$$

相同关系在 $R$ 中成立。由于 $R$ 的主元列独立，所有 $c_i$ 必为零。这证明了 Linear Independence。

两个条件都满足，因此原矩阵的主元列构成列空间的一组基。$\square$

## Recovering the Original Directions

考虑讲义矩阵

$$A=\begin{pmatrix}1&3&3&2&-9\\-2&-2&2&-8&2\\2&3&0&7&1\\3&4&-1&11&8\end{pmatrix}.$$

先用第一行消去下面三行的第一列：

$$A\sim\begin{pmatrix}1&3&3&2&-9\\0&4&8&-4&-16\\0&-3&-6&3&19\\0&-5&-10&5&35\end{pmatrix}.$$

将第二行除以 $4$，消去其他行第二列：

$$\sim\begin{pmatrix}1&0&-3&5&3\\0&1&2&-1&-4\\0&0&0&0&7\\0&0&0&0&15\end{pmatrix}.$$

以第三行第五列为主元，归一化并消去该列其他元素：

$$\sim\begin{pmatrix}1&0&-3&5&0\\0&1&2&-1&0\\0&0&0&0&1\\0&0&0&0&0\end{pmatrix}.$$

这正是开头的 $B$！所以第三、第四列在原矩阵中也分别满足

$$\mathbf a_3=-3\mathbf a_1+2\mathbf a_2,\qquad
\mathbf a_4=5\mathbf a_1-\mathbf a_2.$$

最终必须回到原矩阵，取第一、第二、第五列：

$$\boxed{\mathcal B=\left\{\begin{pmatrix}1\\-2\\2\\3\end{pmatrix},\begin{pmatrix}3\\-2\\3\\4\end{pmatrix},\begin{pmatrix}-9\\2\\1\\8\end{pmatrix}\right\}.}$$

如果错误地使用化简后的三个标准基向量，得到的是 $\operatorname{Col}B$ 的基。所有这些向量的第四分量为零，但原矩阵第一列的第四分量是 $3$，因此它们绝不可能张成 $\operatorname{Col}A$。

### A useful consequence

假设输出 $\mathbf y=A\mathbf x$，将冗余列的表达式代入可得

$$\mathbf y=(x_1-3x_3+5x_4)\mathbf a_1+(x_2+2x_3-x_4)\mathbf a_2+x_5\mathbf a_5.$$

原本五个输入系数所能生成的全部输出，现在可以用三个独立的输出方向表示。我们没有修改任何实际输出，只是消除了生成方式中的冗余。

## Two Spaces, Two Different Choices

| | Null Space | Column Space |
|---|---|---|
| Ambient space | $\mathbb R^n$ | $\mathbb R^m$ |
| Row reduction | 解集本身保持不变 | 列空间可能改变 |
| Constructing a basis | 按非主元变量构造齐次解向量 | 按主元编号选原矩阵列 |

一个极端情形是零矩阵：没有主元列，列空间仅含零向量，其基为空集。另一个情形是所有列都为主元列：原矩阵全部列已经线性无关，它们直接构成自身列空间的基。

主元不是原矩阵中几个特别重要的数，而是在保留全部线性关系的前提下，帮助我们识别哪些列承担了独立的生成作用。
