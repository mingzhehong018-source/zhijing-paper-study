# The Standard Matrix of a Linear Transformation

线性变换的标准矩阵 · MTH028 / §1.9

**一个作用于无穷多个向量的线性变换，可以被有限个向量完整地记录下来。**

假设我们面对一个能够改变整个平面坐标的未知装置。它的内部规则不可见，但我们可以输入任意向量，观察输出。已知装置是线性的，我们至少需要怎样的信息，才能确定它对整个平面的作用？

如果随意选择两个输入，例如 $(1,0)^T$ 和 $(2,0)^T$，第二个结果其实没有提供新的信息：

$$T\begin{pmatrix}2\\0\end{pmatrix}=2T\begin{pmatrix}1\\0\end{pmatrix}.$$

此时我们依然不知道装置如何处理竖直方向的向量。

然而，如果选择 $(1,0)^T$ 和 $(0,1)^T$，任意输入都能由这两个基本向量组合而成。线性变换保持组合关系，因此这两个观测值就足以推导出其他所有输出。

矩阵的标准表示正是从这个思想中产生的。它不仅提供一种计算方式，还告诉我们如何完整记录一条线性规则。

## The Standard Basis Vectors

**Definition — Standard Basis Vectors**

For $1\le j\le n$, the $j$-th standard basis vector $\mathbf e_j$ of $\mathbb R^n$ has entry $1$ in position $j$ and entry $0$ in every other position.

例如在 $\mathbb R^3$ 中，

$$\mathbf e_1=\begin{pmatrix}1\\0\\0\end{pmatrix},\quad\mathbf e_2=\begin{pmatrix}0\\1\\0\end{pmatrix},\quad\mathbf e_3=\begin{pmatrix}0\\0\\1\end{pmatrix}.$$

对于任意列向量 $\mathbf x=(x_1,\ldots,x_n)^T$，都存在唯一的分解

$$\mathbf x=x_1\mathbf e_1+\cdots+x_n\mathbf e_n.$$

每个坐标恰好是对应基本方向的权重。因此它们既能张成整个 $\mathbb R^n$，又线性无关。

把任意向量拆成这些最简单的成分之后，我们就可以研究变换如何处理每一个成分。

## From Basic Directions to Every Input

令 $T:\mathbb R^2\to\mathbb R^3$ 为线性变换，且已知（课程讲义中的例子）

$$T(\mathbf e_1)=\begin{pmatrix}5\\-7\\2\end{pmatrix},\qquad T(\mathbf e_2)=\begin{pmatrix}-3\\8\\0\end{pmatrix}.$$

现在尝试求任意输入的像，而不是代入某一个具体坐标。

$$
\begin{aligned}
T\begin{pmatrix}x_1\\x_2\end{pmatrix}
&=T(x_1\mathbf e_1+x_2\mathbf e_2)\\
&=x_1T(\mathbf e_1)+x_2T(\mathbf e_2)\\
&=x_1\begin{pmatrix}5\\-7\\2\end{pmatrix}+x_2\begin{pmatrix}-3\\8\\0\end{pmatrix}.
\end{aligned}
$$

注意最后这一行。它本身已经是一条完整的运算规则。恰好，根据 Matrix-Vector Product 的定义，列向量的线性组合可以写成一个矩阵乘法：

$$T(\mathbf x)=\underbrace{\begin{pmatrix}5&-3\\-7&8\\2&0\end{pmatrix}}_{A}\begin{pmatrix}x_1\\x_2\end{pmatrix}.$$

所以，矩阵并不是人为在公式旁边额外附上的对象。它恰恰是用来收集各基本方向输出的最自然的记录方式。

每一列记录的是**一个基本输入对所有输出坐标的影响**，而每一行记录的是某一个输出坐标如何依赖各输入坐标。

$$
\begin{array}{c|cc}
 &x_1&x_2\\\hline
\text{Output 1}&5&-3\\
\text{Output 2}&-7&8\\
\text{Output 3}&2&0
\end{array}
$$

输入有两个坐标，输出有三个坐标，所以矩阵为 $3\times2$，不是 $2\times3$。

## The Standard Matrix Theorem

**Theorem — Existence and Uniqueness of the Standard Matrix**

Let $T:\mathbb R^n\to\mathbb R^m$ be a linear transformation. There exists a unique $m\times n$ matrix $A$ such that

$$T(\mathbf x)=A\mathbf x\quad\text{for all }\mathbf x\in\mathbb R^n.$$

This matrix, called the standard matrix of $T$, is given by

$$\boxed{A=[\,T(\mathbf e_1)\ \ T(\mathbf e_2)\ \cdots\ \ T(\mathbf e_n)\,].}$$

**Proof — Existence**

对于任意 $\mathbf x=(x_1,\ldots,x_n)^T$，由于 $T$ 保持线性组合，

$$
\begin{aligned}
T(\mathbf x)&=T\left(\sum_{j=1}^n x_j\mathbf e_j\right)\\
&=\sum_{j=1}^n x_j T(\mathbf e_j)\\
&=[\,T(\mathbf e_1)\ \cdots\ T(\mathbf e_n)\,]\mathbf x.
\end{aligned}
$$

右边的矩阵恰有 $n$ 列，每一列是 $\mathbb R^m$ 中的向量，所以它是 $m\times n$ 矩阵。我们构造出了一个满足定理要求的矩阵。

**Proof — Uniqueness**

存在不代表唯一。假设另一矩阵 $B=[\mathbf b_1\ \cdots\ \mathbf b_n]$ 也能表示这个变换，即 $T(\mathbf x)=B\mathbf x$ 对所有输入成立。

这意味着我们可以特意选择输入 $\mathbf e_j$。因为 $\mathbf e_j$ 的第 $j$ 个坐标为 $1$，其余坐标为 $0$，所以

$$T(\mathbf e_j)=B\mathbf e_j=\mathbf b_j.$$

这对每个 $j=1,\ldots,n$ 都成立。因此 $B$ 的每一列都必须与我们构造的 $A$ 相同，故 $B=A$。$\square$

证明中有两个不同的方向：存在性利用所有输入都能拆成基本向量；唯一性反过来用基本向量逐列读取矩阵。这样就建立了 Linear Transformation 与 Matrix Representation 之间的一一对应。

## Two Ways to Construct the Matrix

例如，设

$$T\begin{pmatrix}x_1\\x_2\\x_3\end{pmatrix}=\begin{pmatrix}3x_1-2x_3\\4x_1\\x_1-x_2+x_3\end{pmatrix}.$$

可以让每个基本向量依次通过变换：

$$T(\mathbf e_1)=\begin{pmatrix}3\\4\\1\end{pmatrix},\qquad T(\mathbf e_2)=\begin{pmatrix}0\\0\\-1\end{pmatrix},\qquad T(\mathbf e_3)=\begin{pmatrix}-2\\0\\1\end{pmatrix}.$$

将它们按列排列，得到

$$A=\begin{pmatrix}3&0&-2\\4&0&0\\1&-1&1\end{pmatrix}.$$

也可以直接观察公式，将三个输出分量中的 $x_1,x_2,x_3$ 的系数逐行排列，得到相同的矩阵。

这两个方法并非彼此独立的口诀。将 $x_1$ 的系数集中起来，就得到了第一列；将 $x_2$ 的系数集中起来，就得到了第二列。把同一个式子从行与列两种角度阅读，结果自然相同。

例如，输入 $(1,2,3)^T$ 时，原公式给出 $(-3,4,2)^T$，矩阵乘法也给出

$$1\begin{pmatrix}3\\4\\1\end{pmatrix}+2\begin{pmatrix}0\\0\\-1\end{pmatrix}+3\begin{pmatrix}-2\\0\\1\end{pmatrix}=\begin{pmatrix}-3\\4\\2\end{pmatrix}.$$

## When the Given Inputs Are Not the Standard Basis

假设我们只知道某个线性变换满足

$$T(\mathbf e_1)=(2,1)^T,\qquad T(\mathbf e_1+\mathbf e_2)=(5,0)^T.$$

此时不能把这两个输出直接作为矩阵的两列。第二个输入不是 $\mathbf e_2$。但我们可以利用 Additivity 恢复缺失的信息：

$$T(\mathbf e_2)=T(\mathbf e_1+\mathbf e_2)-T(\mathbf e_1)=\begin{pmatrix}3\\-1\end{pmatrix}.$$

因此标准矩阵为

$$A=\begin{pmatrix}2&3\\1&-1\end{pmatrix}.$$

如果只知道 $T(\mathbf e_1)$ 与 $T(2\mathbf e_1)$，则无法确定第二列。例如 $T_1(x,y)=(2x,x)^T$ 与 $T_2(x,y)=(2x+y,x)^T$ 都给出相同的这两次观测，却不是相同的变换。

这说明真正重要的不是观测次数，而是观测方向是否足够丰富。标准基恰好提供了最容易解释、最直接的一组方向。

## Why Linearity Cannot Be Omitted

如果 $F:\mathbb R^2\to\mathbb R^2$ 定义为 $F(x,y)=(x^2,y)^T$，那么

$$F(\mathbf e_1)=\mathbf e_1,\qquad F(\mathbf e_2)=\mathbf e_2.$$

如果机械地把这两个输出排成列，会得到 Identity Matrix。但

$$F(2,0)=(4,0)^T\ne(2,0)^T.$$

这说明仅凭基本向量上的值来恢复所有输入的前提，是变换必须保持线性组合。对任意函数，用相同的方法只能构造一个在基本向量上与它一致的矩阵，不能保证这个矩阵代表原函数。

## The Matrix as a Complete Description

以前，我们通过矩阵的列判断 Span 和 Linear Independence。现在，同样的列还有了一个新的身份：它们就是基本输入方向在变换之后的样子。

- 将这些列任意组合，可以得到全部输出，也就是 Range。
- 若这些列存在非平凡的抵消关系，就有不同的输入产生同一个输出。

于是，关于矩阵列的两个早已熟悉的问题，变成了关于变换的两个更深的问题：我们能到达哪些位置？我们能否根据输出恢复原来的输入？Standard Matrix 正是连接这些问题的桥梁。
