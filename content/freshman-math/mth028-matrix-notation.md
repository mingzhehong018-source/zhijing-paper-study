# Coefficient and Augmented Matrices

*系数矩阵与增广矩阵*

`mth028-matrix-notation` · MTH028 / Section 1.1

**矩阵记号的价值，不是把方程写得更短，而是把变量、系数与观察结果分离，使线性系统的结构能够被独立研究。**

考虑课件中的一个三元方程组：

$$\begin{cases}x_1-2x_2+x_3=0,\\2x_2-8x_3=8,\\5x_1-5x_3=10.\end{cases}$$

如果只看第二条方程，我们会看到两个未知量；如果只看第三条方程，也会看到两个未知量。但它们涉及的不是同一对变量。

想象现在需要把这个系统交给一台计算机。我们当然可以把所有数学表达式作为字符串交给它，但更好的方法是为每个未知量规定一个固定的位置：第一列永远属于 $x_1$，第二列属于 $x_2$，第三列属于 $x_3$。

于是先将缺失的系数补成零：

$$\begin{cases}1x_1-2x_2+1x_3=0,\\0x_1+2x_2-8x_3=8,\\5x_1+0x_2-5x_3=10.\end{cases}$$

在已经约定变量顺序的情况下，每次写出 $x_1,x_2,x_3$ 并不会增加任何新信息。我们真正需要保存的是每条方程中的系数以及右侧的常数。

| Equation | $x_1$ | $x_2$ | $x_3$ | Right-hand side |
|---|---:|---:|---:|---:|
| 1 | 1 | -2 | 1 | 0 |
| 2 | 0 | 2 | -8 | 8 |
| 3 | 5 | 0 | -5 | 10 |

删除表头和编号，保留数值排列，便得到

$$\left[\begin{array}{rrr|r}1&-2&1&0\\0&2&-8&8\\5&0&-5&10\end{array}\right].$$

这就是一个 Augmented Matrix。竖线是对信息角色的区分，而不是运算符。

## The Language of Matrices

**Definition — Matrix**

A matrix is a rectangular array of numbers or other mathematical objects arranged in rows and columns. An $m\times n$ matrix has $m$ rows and $n$ columns.

本课程主要处理实数矩阵。一般写为

$$A=\begin{bmatrix}a_{11}&a_{12}&\cdots&a_{1n}\\a_{21}&a_{22}&\cdots&a_{2n}\\\vdots&\vdots&\ddots&\vdots\\a_{m1}&a_{m2}&\cdots&a_{mn}\end{bmatrix}.$$

其中 $a_{ij}$ 是位于第 $i$ 行、第 $j$ 列的 Entry（也叫 Element）。矩阵的 Size 或 Dimensions 为 $m\times n$，总共有 $mn$ 个元素。

例如

$$B=\begin{bmatrix}2&-1&4\\7&0&5\end{bmatrix}.$$

$B$ 是 $2\times3$ 矩阵，$b_{21}=7$，$b_{12}=-1$，而 $b_{23}=5$。

第一个下标总是先定位行，第二个下标再定位列。即使两个矩阵包含完全一样的数字，如果排列不同，也不是同一个矩阵。

当 $m=n$ 时，它称为 Square Matrix；当 $n=1$ 时，它只有一列，后续将把这种形式用于 Column Vector。一个矩阵本身不必来自方程组，它也可以用来表示数据或其他数学关系。

## Two Matrices, Two Different Roles

对于一般的线性系统

$$\begin{cases}a_{11}x_1+\cdots+a_{1n}x_n=b_1,\\\vdots\\a_{m1}x_1+\cdots+a_{mn}x_n=b_m,\end{cases}$$

**Definition — Coefficient Matrix and Augmented Matrix**

The coefficient matrix of a linear system is the $m\times n$ matrix $A$ whose entry $a_{ij}$ is the coefficient of variable $x_j$ in equation $i$.

The augmented matrix of the system is the $m\times(n+1)$ matrix obtained by adjoining the column of right-hand-side constants $\mathbf b$ to $A$:

$$\boxed{[A\mid\mathbf b]=\left[\begin{array}{ccc|c}a_{11}&\cdots&a_{1n}&b_1\\\vdots&\ddots&\vdots&\vdots\\a_{m1}&\cdots&a_{mn}&b_m\end{array}\right].}$$

在文章开头的例子中，Coefficient Matrix 为

$$A=\begin{bmatrix}1&-2&1\\0&2&-8\\5&0&-5\end{bmatrix},\qquad \mathbf b=\begin{bmatrix}0\\8\\10\end{bmatrix}.$$

增广矩阵的大小是 $3\times4$，但未知量仍然只有三个。最右边的一列不是第四个变量的系数，而是右侧常数。

这也解释了为什么同一个数字矩阵在没有语境时，无法告诉我们它究竟代表什么。例如，一个 $2\times3$ 数组可以是一个包含三变量、两方程的 Coefficient Matrix，也可以是一个包含两变量、两方程的 Augmented Matrix。必须由问题明确哪一种解释适用。

## Why Separate the Right-Hand Side?

想象一种理想化的配料模型。两种混合物 P、Q，每单位分别提供如下两种成分：

|  | P | Q |
|---|---:|---:|
| 成分 1 | 2 | 1 |
| 成分 2 | 4 | 3 |

如果用 $x_1,x_2$ 表示两种混合物的用量，那么为了得到 3 单位成分 1 和 7 单位成分 2，需要满足

$$\begin{cases}2x_1+x_2=3,\\4x_1+3x_2=7.\end{cases}$$

如果生产要求改成 5 单位成分 1 和 13 单位成分 2，新的系统为

$$\begin{cases}2x_1+x_2=5,\\4x_1+3x_2=13.\end{cases}$$

生产目标改变了，但每单位混合物的成分没有改变。所以两个系统拥有同一个 Coefficient Matrix：

$$A=\begin{bmatrix}2&1\\4&3\end{bmatrix}.$$

它们的 Augmented Matrices 则不同：

$$\left[\begin{array}{rr|r}2&1&3\\4&3&7\end{array}\right],\qquad \left[\begin{array}{rr|r}2&1&5\\4&3&13\end{array}\right].$$

如果对两个系统分别进行同样的消元——第二条方程减去第一条方程的两倍——会发生什么？

$$\left[\begin{array}{rr|r}2&1&3\\0&1&1\end{array}\right],\qquad \left[\begin{array}{rr|r}2&1&5\\0&1&3\end{array}\right].$$

第一个系统给出 $x_2=1,x_1=1$；第二个系统给出 $x_2=3,x_1=1$。我们对系数进行了完全相同的处理，却得到不同的解。

进一步，将目标改为任意 $(p,q)$：

$$\left[\begin{array}{rr|r}2&1&p\\4&3&q\end{array}\right]\ \longrightarrow\ \left[\begin{array}{rr|r}2&1&p\\0&1&q-2p\end{array}\right].$$

于是

$$x_2=q-2p,\qquad x_1=\frac{3p-q}{2}.$$

同一套系数结构能够服务于无穷多个不同的目标。将系数与右端分离，让我们可以研究一个系统对所有可能输入目标的响应。至于实际用量是否非负，则需要在得到数学解后另行检查。

## A Matrix Is a Complete Record Only Under a Convention

将下面的系统转换成增广矩阵：

$$\begin{cases}3z-2x=4,\\y+z=1,\\2x=5-y.\end{cases}$$

第一步不是抄写数字，而是固定变量顺序 $(x,y,z)$，将所有变量移到左边。

$$\begin{cases}-2x+0y+3z=4,\\0x+y+z=1,\\2x+y+0z=5.\end{cases}$$

所以

$$\boxed{\left[\begin{array}{rrr|r}-2&0&3&4\\0&1&1&1\\2&1&0&5\end{array}\right].}$$

如果把第一行错误地写成 $(3,-2,0\mid4)$，那代表的是 $3x-2y=4$，已经不是原方程。缺失的变量绝不能让后面的系数向前移动。

反过来，给定

$$\left[\begin{array}{rrr|r}0&2&-1&5\\1&0&4&-3\end{array}\right]$$

并约定变量为 $(x_1,x_2,x_3)$，就能够无歧义地恢复

$$\begin{cases}2x_2-x_3=5,\\x_1+4x_3=-3.\end{cases}$$

因此，在变量顺序固定时，线性方程组与其增广矩阵之间存在一一对应。这里保留了方程的顺序与所有系数，不需要在每一步运算中重复写出变量名称。

## The First Glimpse of Row Operations

如果用第一条方程的两倍加到第二条方程，原系统中的每一个系数以及右侧常数，都必须按照同样的规则相加。

这正是矩阵允许我们做的事：一次操作整行数字，就可以实现一次完整的方程变换。

注意，如果只改变系数矩阵，不同时改变右侧常数，一般会破坏原系统的解集。比如将 $2x=6$ 的系数缩小到 1，却保留常数 6，得到 $x=6$，而不是原来的 $x=3$。

矩阵把一条方程拆成了多个数字，但在求解过程中，这些数字仍是一条完整的约束。下一节 Elementary Row Operations 将研究如何改变它们的表示形式，而不改变约束共同决定的解集。
