# Column Space

*列空间 · `mth028-column-space`*

**矩阵的每一列都提供了一种可以实现的输出；Column Space 则是把这些输出任意组合之后，所能到达的全部结果。**

假设我们用两个独立的控制量 $x_1,x_2$ 驱动一个具有三个读数的装置。其输出满足

$$
\begin{pmatrix}y_1\\y_2\\y_3\end{pmatrix}
=\begin{pmatrix}1&0\\0&1\\1&1\end{pmatrix}
\begin{pmatrix}x_1\\x_2\end{pmatrix}.
$$

我们可以自由调整两个控制量，但这并不意味着三个读数也可以自由调整。

如果希望输出为 $(2,3,5)^T$，只需选择 $x_1=2,x_2=3$。然而，若希望输出 $(2,3,6)^T$，无论怎样尝试，都不可能成功。

原因是三个输出之间始终存在一个关系：

$$
y_3=y_1+y_2.
$$

这个关系不是来自控制量的取值限制，而是来自矩阵自身的结构。

因此，一个矩阵即使把向量映射到 $\mathbb R^3$，也不一定能够到达 $\mathbb R^3$ 中的所有向量。真正可以到达的那部分空间，就是我们今天要研究的对象。

## Reading a Matrix by Its Columns

记上面的矩阵为 $A$。我们尝试只打开第一个控制量：

$$
A\begin{pmatrix}1\\0\end{pmatrix}=\begin{pmatrix}1\\0\\1\end{pmatrix}=\mathbf a_1.
$$

只打开第二个控制量，则得到

$$
A\begin{pmatrix}0\\1\end{pmatrix}=\begin{pmatrix}0\\1\\1\end{pmatrix}=\mathbf a_2.
$$

这两个输出恰好是矩阵的两列。原因在于，矩阵的第 $j$ 列就是第 $j$ 个标准单位向量经过矩阵变换后得到的结果：$\mathbf a_j=A\mathbf e_j$。

对任意输入，我们可以将其分解成各个标准方向的线性组合：

$$
\mathbf x=x_1\mathbf e_1+x_2\mathbf e_2.
$$

于是，由 Linearity，

$$
A\mathbf x=x_1 A\mathbf e_1+x_2 A\mathbf e_2
=x_1\mathbf a_1+x_2\mathbf a_2.
$$

也就是说，矩阵的列不仅仅是竖直排列的数字。它们分别记录了每一个独立输入方向能够产生的输出，而矩阵乘法把这些基本输出叠加起来。

$$
\underbrace{\begin{pmatrix}1&0\\0&1\\1&1\end{pmatrix}}_{A}
\begin{pmatrix}x_1\\x_2\end{pmatrix}
=x_1\begin{pmatrix}1\\0\\1\end{pmatrix}
+x_2\begin{pmatrix}0\\1\\1\end{pmatrix}.
$$

推广到任意 $m\times n$ 矩阵，同样得到

$$
A\mathbf x=x_1\mathbf a_1+\cdots+x_n\mathbf a_n.
$$

这条已经熟悉的 Matrix-Vector Product 公式，现在有了新的意义：它不仅告诉我们如何计算某一个输出，也告诉我们如何描述所有可能的输出。

## Definition — Column Space

The **column space** of an $m\times n$ matrix $A$, denoted by $\operatorname{Col}A$, is the set of all linear combinations of the columns of $A$.

If $A=[\mathbf a_1\ \cdots\ \mathbf a_n]$, then

$$
\boxed{\operatorname{Col}A=\operatorname{Span}\{\mathbf a_1,\ldots,\mathbf a_n\}.}
$$

Equivalently,

$$
\operatorname{Col}A=\{A\mathbf x:\mathbf x\in\mathbb R^n\}.
$$

每一个列向量都拥有 $m$ 个分量，因此 $\operatorname{Col}A\subseteq\mathbb R^m$。根据 Span Is a Subspace，$\operatorname{Col}A$ 是 $\mathbb R^m$ 的子空间。

对于刚才的矩阵，

$$
\operatorname{Col}A=\left\{\begin{pmatrix}s\\t\\s+t\end{pmatrix}:s,t\in\mathbb R\right\}.
$$

这是三维空间中的平面 $z=x+y$，不是整个三维空间。

```text
输入空间 R²                   输出空间 R³
                                 ┌──────────────────┐
 (1,0) ─────┐                    │ 平面 z=x+y       │
            ├── A ──────────────→│ a₁=(1,0,1)       │
 (0,1) ─────┘                    │ a₂=(0,1,1)       │
                                 │ s a₁+t a₂        │
                                 └──────────────────┘
```

*结构示意：输入的任意线性组合被映射为两个列向量的同系数线性组合。框内表示平面而非有限矩形；参数可以取任意实数。*

## Is a Desired Output Reachable?

给定一个目标向量 $\mathbf b\in\mathbb R^m$，如何判断它是否在 Column Space 中？

从定义出发，$\mathbf b\in\operatorname{Col}A$ 的含义是存在一组实数 $x_1,\ldots,x_n$，使得

$$
\mathbf b=x_1\mathbf a_1+\cdots+x_n\mathbf a_n.
$$

但右边就是 $A\mathbf x$，因此得到一个极其重要的等价关系。

**Column Space Membership Criterion**

For an $m\times n$ matrix $A$ and a vector $\mathbf b\in\mathbb R^m$,

$$
\boxed{\mathbf b\in\operatorname{Col}A\iff A\mathbf x=\mathbf b\text{ is consistent}.}
$$

Column Space 的成员判定，可以转化为一个熟悉的线性方程组问题。反过来，线性方程组的 Consistency 也可以被理解为几何问题：目标向量是否落在矩阵能够到达的空间中？

## Finding a Hidden Output Constraint

下面使用讲义中的矩阵与目标向量：

$$
B=\begin{pmatrix}1&-3&-4\\-4&6&-2\\-3&7&6\end{pmatrix},\qquad
\mathbf b=\begin{pmatrix}3\\3\\-4\end{pmatrix}.
$$

为了判断 $\mathbf b\in\operatorname{Col}B$ 是否成立，对增广矩阵进行 Row Reduction：

$$
\left[\begin{array}{rrr|r}1&-3&-4&3\\-4&6&-2&3\\-3&7&6&-4\end{array}\right]
\sim
\left[\begin{array}{rrr|r}1&-3&-4&3\\0&-6&-18&15\\0&-2&-6&5\end{array}\right]
$$

$$
\sim\left[\begin{array}{rrr|r}1&-3&-4&3\\0&-6&-18&15\\0&0&0&0\end{array}\right].
$$

不存在形如 $[0\ 0\ 0\mid c]$（$c\ne0$）的矛盾行，因此方程相容，$\mathbf b\in\operatorname{Col}B$。

若要进一步给出一个具体的输入，可以选择自由变量 $x_3=0$。第二行给出 $x_2=-5/2$，第一行给出 $x_1=-9/2$。所以

$$
B\begin{pmatrix}-9/2\\-5/2\\0\end{pmatrix}=\begin{pmatrix}3\\3\\-4\end{pmatrix}.
$$

但这次我们不妨继续追问：如果目标不是这一个 $\mathbf b$，而是任意的 $\mathbf y=(p,q,r)^T$，究竟哪些目标能实现？

保留同样的矩阵，只将增广列改成三个变量：

$$
\left[\begin{array}{rrr|r}1&-3&-4&p\\-4&6&-2&q\\-3&7&6&r\end{array}\right]
\sim
\left[\begin{array}{rrr|r}1&-3&-4&p\\0&-6&-18&q+4p\\0&-2&-6&r+3p\end{array}\right].
$$

对第三行执行 $R_3\leftarrow 3R_3-R_2$（可以分解为非零倍乘与行替换），得到

$$
\left[\begin{array}{rrr|r}1&-3&-4&p\\0&-6&-18&q+4p\\0&0&0&5p-q+3r\end{array}\right].
$$

现在，方程相容的条件清楚地显现出来了：

$$
5p-q+3r=0.
$$

只要满足这个条件，最后一行就不会产生矛盾，前两行也一定能够解出某组 $x_1,x_2,x_3$。于是我们获得了 Column Space 的另一种描述：

$$
\boxed{\operatorname{Col}B=\{(p,q,r)^T:5p-q+3r=0\}.}
$$

最初，我们通过矩阵的列向量描述这个空间；现在，我们通过输出必须满足的线性约束描述同一个空间。

原来的目标 $(3,3,-4)^T$ 满足 $15-3-12=0$，而 $(3,3,-3)^T$ 却不满足。只改变一个读数，就可能让一个可实现的目标变得不可实现。

从一个具体的成员判定推广到所有成员的判定，让我们真正看见了矩阵的输出结构。

## Column Space vs. Null Space

对同一个 $m\times n$ 矩阵 $A$，这两个空间从不同方向观察矩阵。

| | Null Space | Column Space |
|---|---|---|
| Definition | $\{\mathbf x:A\mathbf x=\mathbf 0\}$ | $\operatorname{Span}\{\mathbf a_1,\ldots,\mathbf a_n\}$ |
| Ambient space | $\mathbb R^n$ | $\mathbb R^m$ |
| What is a member? | 被映射为零的输入 | 可以被产生的输出 |
| Membership test | 直接计算 $A\mathbf x$ 是否为零 | 检查 $A\mathbf x=\mathbf b$ 是否相容 |
| Description from $A$ | 隐式给出方程，需要求解 | 显式给出生成向量 |

对于本篇开头的 $3\times2$ 矩阵，$\operatorname{Nul}A=\{\mathbf 0_2\}$，因为输出的前两个分量就是输入本身；但 $\operatorname{Col}A$ 只是 $\mathbb R^3$ 中的一个平面。

这说明，能够唯一识别每个输入，并不等于能够产生所有输出。Null Space 和 Column Space 分别衡量不同的事情。

如果令 $T(\mathbf x)=A\mathbf x$，那么 Column Space 正是该线性变换的 Range。因此 $T:\mathbb R^n\to\mathbb R^m$ 是 Onto，当且仅当 $\operatorname{Col}A=\mathbb R^m$。下一节将从映射本身的角度建立 Kernel 与 Range 的语言。
