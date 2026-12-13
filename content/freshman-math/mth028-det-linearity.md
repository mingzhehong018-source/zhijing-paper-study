# Linearity in One Row or Column

*行列式的单行单列线性* · `mth028-det-linearity`

为什么把一个正方形的底边拉长两倍，面积只变成原来的两倍；但如果把整个正方形放大两倍，面积就变成了四倍？

我们并不觉得这两个结果矛盾。第一种操作只改变了一个方向，第二种则同时改变了两个方向。

行列式也存在完全相同的区别。

如果只改变矩阵的一列，固定其余列，那么行列式对被改变的列是一种 Linear Function。如果同时改变所有列，这种线性通常就消失了。

这个知识点的关键不只是记住一条公式，而是辨认清楚：**究竟哪个对象是变量，哪些对象必须保持不变？**

## Fix Every Column Except One

设三阶矩阵的后两列固定为

$$\mathbf a_2=\begin{pmatrix}1\\0\\1\end{pmatrix},\qquad \mathbf a_3=\begin{pmatrix}0\\2\\1\end{pmatrix},$$

而第一列为任意向量

$$\mathbf x=\begin{pmatrix}x_1\\x_2\\x_3\end{pmatrix}.$$

定义函数

$$F(\mathbf x)=\det\begin{pmatrix}x_1&1&0\\x_2&0&2\\x_3&1&1\end{pmatrix}.$$

沿第一列进行 Cofactor Expansion：

$$\begin{aligned}
F(\mathbf x)&=x_1\begin{vmatrix}0&2\\1&1\end{vmatrix}-x_2\begin{vmatrix}1&0\\1&1\end{vmatrix}+x_3\begin{vmatrix}1&0\\0&2\end{vmatrix}\\
&=-2x_1-x_2+2x_3.
\end{aligned}$$

虽然原来的行列式是三阶的，但这个关于 $\mathbf x$ 的函数，竟然只是一个普通的线性组合。

原因在于：沿第一列展开时，每一个 Cofactor 都只取决于剩余两列，与第一列本身无关。

令

$$\mathbf u=\begin{pmatrix}1\\0\\2\end{pmatrix},\qquad \mathbf v=\begin{pmatrix}0\\1\\1\end{pmatrix}.$$

我们得到

$$F(\mathbf u)=2,\qquad F(\mathbf v)=1.$$

现在不必重新计算行列式，就可以知道

$$F(3\mathbf u-2\mathbf v)=3F(\mathbf u)-2F(\mathbf v)=4.$$

这正是我们在 Linear Transformations 中学过的结构。

## Theorem — Linearity in One Column

Let $A$ be an $n\times n$ matrix. If all columns of $A$ except the $j$-th column are held fixed, then the determinant is a linear function of the $j$-th column.

Define

$$F(\mathbf x)=\det[\mathbf a_1\ \cdots\ \mathbf a_{j-1}\ \mathbf x\ \mathbf a_{j+1}\ \cdots\ \mathbf a_n].$$

Then, for all $\mathbf u,\mathbf v\in\mathbb R^n$ and all $c,d\in\mathbb R$,

$$\boxed{F(c\mathbf u+d\mathbf v)=cF(\mathbf u)+dF(\mathbf v).}$$

The same property holds for each row when all other rows are fixed.

### Proof

Let $C_{ij}$ denote the cofactors associated with the entries in the $j$-th column. These cofactors remain constant as $\mathbf x$ varies, because their submatrices exclude the $j$-th column.

Using the cofactor expansion down that column,

$$F(\mathbf x)=\sum_{i=1}^n x_i C_{ij}.$$

Consequently,

$$\begin{aligned}
F(c\mathbf u+d\mathbf v)
&=\sum_{i=1}^n(cu_i+dv_i)C_{ij}\\
&=c\sum_{i=1}^n u_iC_{ij}+d\sum_{i=1}^n v_iC_{ij}\\
&=cF(\mathbf u)+dF(\mathbf v).
\end{aligned}$$

Expanding across a fixed row instead gives the row version of the property. For $n=1$, the result is immediate from the definition. $\square$

行列式对每一列分别具有线性，也对每一行分别具有线性。这一性质被称为 **Multilinearity（多重线性）**。

“分别”是这里最重要的限定词。

## A Geometric Interpretation — Why a Fixed Direction Matters

在二维情形中，固定第二列 $\mathbf v=(2,0)^T$，让第一列 $\mathbf x=(p,q)^T$ 变化。

$$\det[\mathbf x\ \mathbf v]=\begin{vmatrix}p&2\\q&0\end{vmatrix}=-2q.$$

第一列的水平分量 $p$ 完全不影响结果。只有其垂直分量 $q$ 决定有向面积。

```text
                 x' = (4,2)
       x = (1,2) ●----------●
                 │          │  same height
                 │          │
        O ●------●----------+-------- horizontal
                 v = (2,0)
```

图中两种第一列向量的横向位置不同，高度相同；与固定的第二列形成的平行四边形有向面积都为 $-4$。将高度扩大两倍，面积也扩大两倍。

当底边固定时，面积对带符号的高度是线性的；当底边本身也变化时，这个关系就不再是整体线性的。

三维情形也有相似的结构：固定两个向量所形成的底面，第三个向量只有垂直于底面的分量会影响有向体积。如果两个固定向量已经线性相关，则所有可能的第三个向量都无法产生非零三维体积，行列式恒为零。这仍是一个线性函数——Zero Linear Map。

## The Missing Cross Terms

现在考虑矩阵加法。设

$$A=[\mathbf a_1\ \mathbf a_2],\qquad B=[\mathbf b_1\ \mathbf b_2].$$

那么

$$A+B=[\mathbf a_1+\mathbf b_1\ \ \mathbf a_2+\mathbf b_2].$$

我们知道行列式对第一列是线性的，因此可以先拆开第一列：

$$\begin{aligned}
\det(A+B)={}&\det[\mathbf a_1\ \ \mathbf a_2+\mathbf b_2]\\
&+\det[\mathbf b_1\ \ \mathbf a_2+\mathbf b_2].
\end{aligned}$$

注意，每次拆分时，第二列都没有改变。接着，在每一个行列式中固定第一列，再拆开第二列：

$$\begin{aligned}
\det(A+B)={}&\underbrace{\det[\mathbf a_1\ \mathbf a_2]}_{\det A}\\
&+\det[\mathbf a_1\ \mathbf b_2]\\
&+\det[\mathbf b_1\ \mathbf a_2]\\
&+\underbrace{\det[\mathbf b_1\ \mathbf b_2]}_{\det B}.
\end{aligned}$$

我们得到的不是两个项，而是四个项。

中间两个 Cross Terms（交叉项）来自两组矩阵的不同列之间的组合。

可以把这个过程看成一个选择表：

| First column ↓ / Second column → | $\mathbf a_2$ | $\mathbf b_2$ |
|---|---|---|
| $\mathbf a_1$ | $\det A$ | $\det[\mathbf a_1\ \mathbf b_2]$ |
| $\mathbf b_1$ | $\det[\mathbf b_1\ \mathbf a_2]$ | $\det B$ |

每一列都有两个选择。如果 $A,B$ 是 $n\times n$ 矩阵，那么全部展开一般包含 $2^n$ 个行列式，其中只有两个分别是 $\det A$ 与 $\det B$。

这就是为什么

$$\boxed{\det(A+B)\ne\det A+\det B\quad\text{in general}.}$$

不等号描述的是一般情形，而不是说任何两个矩阵都不可能满足等式。若所有交叉项的和恰好为零，加法等式也可能成立。

一个尤其鲜明的反例是

$$A=\begin{pmatrix}1&0\\0&0\end{pmatrix},\qquad B=\begin{pmatrix}0&0\\0&1\end{pmatrix}.$$

$\det A=\det B=0$，但 $A+B=I_2$，所以 $\det(A+B)=1$。

两种分别丢失一个方向的变换，相加之后反而可以覆盖整个二维空间。新增的非零行列式，恰好来自不同矩阵的独立列之间的交叉组合。

## Why Scaling the Whole Matrix Gives a Power

如果只有一列乘以 $c$，由线性可知行列式乘以 $c$。

如果整个矩阵都乘以 $c$，那么每一列都会独立贡献一个因子：

$$\begin{aligned}
\det(cA)&=\det[c\mathbf a_1\ \cdots\ c\mathbf a_n]\\
&=c\det[\mathbf a_1\ c\mathbf a_2\ \cdots\ c\mathbf a_n]\\
&=\cdots=c^n\det A.
\end{aligned}$$

因此 $\det(cA)=c^n\det A$，而不是一般的 $c\det A$。

这与开头的正方形完全一致：整体尺度放大两倍，二维面积乘以 $2^2$，三维体积乘以 $2^3$。对于 $n\ge2$，行列式作为整个矩阵空间上的函数不是线性函数；对于 $n=1$，它确实是线性的。

## Example — Evaluate Without Knowing the Entries

假设三阶矩阵

$$A=\begin{pmatrix}a&b&c\\d&e&f\\g&h&i\end{pmatrix},\qquad \det A=5.$$

我们并不知道任何一个具体元素，但可以通过 Multilinearity 计算新的行列式。

首先，考虑把第一列替换成第一列加上第二列的两倍：

$$\begin{aligned}
\begin{vmatrix}a+2b&b&c\\d+2e&e&f\\g+2h&h&i\end{vmatrix}
&=\begin{vmatrix}a&b&c\\d&e&f\\g&h&i\end{vmatrix}+2\begin{vmatrix}b&b&c\\e&e&f\\h&h&i\end{vmatrix}\\
&=5+2\cdot0=5.
\end{aligned}$$

这里第二个行列式为零，因为两列相同。

这个计算再次解释了 Column Replacement 为什么保持行列式不变。

再看一个外观更复杂的例子：

$$D=\begin{vmatrix}-d&-e&-f\\a&b&c\\a+3g&b+3h&c+3i\end{vmatrix}.$$

先沿第三行利用线性拆分：

$$D=\begin{vmatrix}-d&-e&-f\\a&b&c\\a&b&c\end{vmatrix}+3\begin{vmatrix}-d&-e&-f\\a&b&c\\g&h&i\end{vmatrix}.$$

第一项含有两条相同的行，因此为零。

在第二项中提取第一行的负号，然后交换第一行和第二行：

$$\begin{vmatrix}-d&-e&-f\\a&b&c\\g&h&i\end{vmatrix}=-\begin{vmatrix}d&e&f\\a&b&c\\g&h&i\end{vmatrix}=-(-\det A)=5.$$

所以

$$\boxed{D=15.}$$

与直接展开相比，这种计算没有引入任何未知元素之间的具体乘积，而是利用了它们之间已知的行关系。

## A Small Test of the Boundary

假设 $\det[\mathbf u\ \mathbf v\ \mathbf w]=4$。求

$$\det[\mathbf u+2\mathbf v\ \ \mathbf v+\mathbf w\ \ \mathbf w].$$

<details>
<summary>查看推导</summary>

首先固定后两列，拆开第一列；然后在每一项中固定第一列与第三列，拆开第二列：

$$\begin{aligned}
&\det[\mathbf u\ \mathbf v\ \mathbf w]+\det[\mathbf u\ \mathbf w\ \mathbf w]\\
&\quad+2\det[\mathbf v\ \mathbf v\ \mathbf w]+2\det[\mathbf v\ \mathbf w\ \mathbf w]\\
&=4+0+0+0=4.
\end{aligned}$$

也可以先把第二列减去第三列，再把第一列减去第二列的两倍。两次 Column Replacement 都不改变行列式。

</details>

行列式的多重线性并不要求我们永远只能修改一列，而是要求每一次利用线性拆分时，其余列保持固定。正确地重复这种局部操作，才能处理多个方向同时变化的问题。

至此，我们可以从一个共同的结构理解行列式的许多性质：每列分别具有线性；交换两列会改变符号；标准基矩阵的行列式为 1。Cofactor Expansion、Row Operations 和 Determinant of a Product 并非彼此孤立的规则，而是同一个数学对象在不同操作下表现出的结构。
