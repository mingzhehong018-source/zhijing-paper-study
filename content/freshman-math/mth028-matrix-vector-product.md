# Matrix-Vector Product

*矩阵向量乘积*

`mth028-matrix-vector-product` · MTH028 / Section 1.4

一家工厂制造两类产品，每件产品涉及三种原料。假设每件第一类产品需要 2、1、3 单位原料，每件第二类产品需要 1、4、2 单位原料。

这两组固定的消耗量可以分别写成向量：

$$\mathbf a_1=\begin{bmatrix}2\\1\\3\end{bmatrix},\qquad \mathbf a_2=\begin{bmatrix}1\\4\\2\end{bmatrix}.$$

如果生产 4 件第一类产品、7 件第二类产品，总原料需求就是 $4\mathbf a_1+7\mathbf a_2$。

但是，生产数量每天都在变化，而每件产品的原料配方暂时保持不变。我们希望把固定规则与可以变化的数量分开：

$$\underbrace{\begin{bmatrix}2&1\\1&4\\3&2\end{bmatrix}}_{\text{fixed recipes}}\underbrace{\begin{bmatrix}4\\7\end{bmatrix}}_{\text{production quantities}}=\underbrace{\begin{bmatrix}15\\32\\26\end{bmatrix}}_{\text{total demand}}.$$

矩阵将两种产品的配方保存下来，向量提供这一次生产的数量，乘积计算两者共同决定的结果。

**Matrix-Vector Product 不是一套凭空出现的乘法规则，而是将 Linear Combination 的生成规则和生成权重分别写成两个对象。**

## Definition — Product of a Matrix and a Vector

Let $A$ be an $m\times n$ matrix with columns $\mathbf a_1,\ldots,\mathbf a_n$, and let $\mathbf x\in\mathbb R^n$. The product $A\mathbf x$ is the linear combination of the columns of $A$ using the corresponding entries of $\mathbf x$ as weights:

$$\boxed{A\mathbf x=[\,\mathbf a_1\ \mathbf a_2\ \cdots\ \mathbf a_n\,]\begin{bmatrix}x_1\\x_2\\\vdots\\x_n\end{bmatrix}=x_1\mathbf a_1+x_2\mathbf a_2+\cdots+x_n\mathbf a_n.}$$

The product is defined only when the number of columns of $A$ equals the number of entries of $\mathbf x$. Its result belongs to $\mathbb R^m$.

这便解释了尺寸规则，而不必孤立地背诵它。

矩阵有 $n$ 列，就意味着有 $n$ 个等待被组合的向量；必须提供恰好 $n$ 个权重。每一列都有 $m$ 个坐标，因此不论怎样组合，最终向量也有 $m$ 个坐标。

$$\underbrace{(m\times n)}_{A}\ \underbrace{(n\times1)}_{\mathbf x}\longrightarrow\underbrace{(m\times1)}_{A\mathbf x}.$$

例如，$3\times2$ 的矩阵能与 $2\times1$ 的向量相乘，得到 $3\times1$ 的向量；却不能与 $3\times1$ 的向量相乘。因为给了三个权重，却只有两列可以接受权重。

## The Row Rule Is a Consequence, Not a Second Definition

课件中有一个计算：

$$A=\begin{bmatrix}2&-3\\8&0\\-5&2\end{bmatrix},\qquad \mathbf x=\begin{bmatrix}4\\7\end{bmatrix}.$$

按照定义，

$$A\mathbf x=4\begin{bmatrix}2\\8\\-5\end{bmatrix}+7\begin{bmatrix}-3\\0\\2\end{bmatrix}=\begin{bmatrix}-13\\32\\-6\end{bmatrix}.$$

现在把注意力放在结果的第一个坐标上。它来自第一列的第一个坐标乘以 4、第二列的第一个坐标乘以 7，再相加：

$$2\times4+(-3)\times7=-13.$$

这些坐标恰好是矩阵的第一行。因此我们可以不写出每个被缩放的列向量，而直接用第一行计算第一个输出，再用第二行计算第二个输出。

| Matrix row | Input weights | Output |
|---|---|---:|
| $(2,-3)$ | $(4,7)$ | $2(4)-3(7)=-13$ |
| $(8,0)$ | $(4,7)$ | $8(4)+0(7)=32$ |
| $(-5,2)$ | $(4,7)$ | $-5(4)+2(7)=-6$ |

为什么这种 Row Rule 对任意大小的矩阵都成立？

设 $A=(a_{ij})_{m\times n}$。根据列组合定义，输出的第 $i$ 个坐标为

$$\begin{aligned}(A\mathbf x)_i&=\left(\sum_{j=1}^n x_j\mathbf a_j\right)_i\\&=\sum_{j=1}^n x_j(\mathbf a_j)_i\\&=\boxed{\sum_{j=1}^n a_{ij}x_j}.\end{aligned}$$

所以

$$A\mathbf x=\begin{bmatrix}a_{11}x_1+\cdots+a_{1n}x_n\\a_{21}x_1+\cdots+a_{2n}x_n\\\vdots\\a_{m1}x_1+\cdots+a_{mn}x_n\end{bmatrix}.$$

Column View（列视角）在问每个输入对整个输出贡献了多少，Row View（行视角）则在问一个特定输出由哪些输入共同决定。

回到工厂例子：沿着一列阅读，可以知道某一种产品对所有原料的需求；沿着一行阅读，可以知道某一种原料对所有产品的需求系数。矩阵的行与列在描述同一个生产规则的两个方面。

## Reading a Matrix Backward

有时我们并不是从矩阵出发，而是已经知道整个运算规则，希望找到能够表达这个规则的矩阵。例如：

$$A\begin{bmatrix}a\\b\\c\end{bmatrix}=\begin{bmatrix}a+2b-c\\-5b+3c\end{bmatrix}\qquad\text{for all }a,b,c\in\mathbb R.$$

输入有三个坐标，输出有两个坐标，所以 $A$ 必然是 $2\times3$ 矩阵。

将右边按照输入变量分别收集：

$$\begin{bmatrix}a+2b-c\\-5b+3c\end{bmatrix}=a\begin{bmatrix}1\\0\end{bmatrix}+b\begin{bmatrix}2\\-5\end{bmatrix}+c\begin{bmatrix}-1\\3\end{bmatrix}.$$

根据 Matrix-Vector Product 的定义，这三个向量正是 $A$ 的三列：

$$\boxed{A=\begin{bmatrix}1&2&-1\\0&-5&3\end{bmatrix}.}$$

我们还可以通过一种更直接的方法找出这些列。令输入为

$$\mathbf e_1=\begin{bmatrix}1\\0\\0\end{bmatrix},\quad \mathbf e_2=\begin{bmatrix}0\\1\\0\end{bmatrix},\quad \mathbf e_3=\begin{bmatrix}0\\0\\1\end{bmatrix}.$$

这样每次只打开一个输入，其余输入全部设为零。由定义，$A\mathbf e_1$ 就是第一列，$A\mathbf e_2$ 就是第二列，$A\mathbf e_3$ 就是第三列。

一般地，令 $\mathbf e_j\in\mathbb R^n$ 为第 $j$ 个坐标为 1、其余坐标为 0 的向量，则

$$\boxed{A\mathbf e_j=\mathbf a_j.}$$

这个等式告诉我们矩阵的列为何如此重要：它们记录了每一种基本输入单独作用时产生的结果。

如果只知道某一个输入及其输出，通常无法恢复整个矩阵。例如两个不同的 $2\times2$ 矩阵 $I_2$ 和 $\begin{bmatrix}1&7\\0&2\end{bmatrix}$ 对输入 $(1,0)^T$ 给出相同输出。必须了解足够多的输入信息，才能恢复全部列。

## A Matrix That Does Nothing

如果希望矩阵乘上一个向量后，向量完全不变，那么各列应该是什么？

由于 $A\mathbf e_j=\mathbf a_j$，要让每个基本输入保持不变，就必须要求 $\mathbf a_j=\mathbf e_j$。由此自然得到

$$I_n=[\,\mathbf e_1\ \mathbf e_2\ \cdots\ \mathbf e_n\,].$$

**Definition — Identity Matrix**

The $n\times n$ identity matrix $I_n$ is the square matrix with 1s on the main diagonal and 0s elsewhere.

例如，

$$I_3=\begin{bmatrix}1&0&0\\0&1&0\\0&0&1\end{bmatrix}.$$

它对任意输入向量的作用为

$$I_n\mathbf x=x_1\mathbf e_1+\cdots+x_n\mathbf e_n=\begin{bmatrix}x_1\\\vdots\\x_n\end{bmatrix}=\mathbf x.$$

因此

$$\boxed{I_n\mathbf x=\mathbf x\quad\text{for every }\mathbf x\in\mathbb R^n.}$$

Identity Matrix 在矩阵向量乘积中扮演了类似数字 1 在实数乘法中的角色。不过它的尺寸不能忽略；$I_3$ 不能乘以二维列向量。

## Fixed Rule, Variable Input

现在，我们可以把矩阵理解成一套固定的输入输出规则：

$$\mathbb R^n\ni\mathbf x\ \longmapsto\ A\mathbf x\in\mathbb R^m.$$

给定 $A$ 与 $\mathbf x$，计算 $A\mathbf x$ 是一个从输入得到输出的过程。

接下来把问题反过来：如果已经知道输出 $\mathbf b$，是否存在某个输入 $\mathbf x$ 能够产生它？如果存在，能否从输出唯一恢复输入？

这就从矩阵乘法走到了 Matrix Equation $A\mathbf x=\mathbf b$。
