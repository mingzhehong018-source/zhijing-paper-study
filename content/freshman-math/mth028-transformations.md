# Transformations and Matrix Transformations

映射与矩阵变换 · MTH028 / §1.8

一台只记录平面坐标的定位系统，可以告诉你一个物体在东西方向和南北方向的位置，却无法告诉你它的高度。如果物体实际位于 $(x,y,z)$，系统输出的只是 $(x,y)$。

对同一个输出 $(3,2)$，物体可能在 $(3,2,0)$，也可能在 $(3,2,10)$。输入不同，输出却相同。

如果我们反过来设计一个装置，把平面坐标 $(x,y)$ 放到三维空间的地面上，输出 $(x,y,0)$，就会发生另外一种情况：每个能够得到的输出只对应一个输入，但是不可能产生 $(3,2,10)$。

这两个过程都可以用矩阵乘法描述：

$$
\begin{pmatrix}1&0&0\\0&1&0\end{pmatrix}
\begin{pmatrix}x\\y\\z\end{pmatrix}=\begin{pmatrix}x\\y\end{pmatrix},\qquad
\begin{pmatrix}1&0\\0&1\\0&0\end{pmatrix}
\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}x\\y\\0\end{pmatrix}.
$$

此前我们把 $A\mathbf x$ 看作列向量的线性组合。现在我们换一个视角：让 $A$ 固定，让输入 $\mathbf x$ 变化，观察它把整个空间变成了什么。

## The Language of Transformations

**Definition — Transformation**

A transformation (or function, or mapping) $T:\mathbb R^n\to\mathbb R^m$ is a rule that assigns to each vector $\mathbf x\in\mathbb R^n$ exactly one vector $T(\mathbf x)\in\mathbb R^m$.

The set $\mathbb R^n$ is called the domain, and $\mathbb R^m$ is called the codomain. The vector $T(\mathbf x)$ is called the image of $\mathbf x$ under $T$.

$$\operatorname{Range}(T)=\{T(\mathbf x):\mathbf x\in\mathbb R^n\}.$$

The range is the set of all images under $T$. A preimage of $\mathbf b$ is a vector $\mathbf x$ satisfying $T(\mathbf x)=\mathbf b$; the set of all such vectors is denoted by $T^{-1}(\{\mathbf b\})$.

理解 Domain（定义域）、Codomain（陪域）和 Range（值域）的关键是，它们回答三个不同的问题：允许输入什么？输出被规定属于什么空间？实际上能输出什么？

以刚才的第二个装置为例：

$$T:\mathbb R^2\to\mathbb R^3,\qquad T(x,y)=(x,y,0).$$

- Domain 是整个 $\mathbb R^2$。
- Codomain 是整个 $\mathbb R^3$。
- Range 仅仅是 $\{(x,y,0)^T:x,y\in\mathbb R\}$，也就是其中的 $xy$-plane。

函数的定义要求每个输入有唯一输出，但**不要求每个输出有唯一输入，甚至不要求陪域内的每个向量都有输入**。

这里的 $T^{-1}(\{\mathbf b\})$ 表示原像集合，不代表逆函数一定存在。例如，第一个装置中 $(3,2)$ 的原像是整条竖直直线 $\{(3,2,z)^T:z\in\mathbb R\}$。

## A Matrix as a Rule, Not Just an Array

**Definition — Matrix Transformation**

Let $A$ be an $m\times n$ matrix. The mapping $T:\mathbb R^n\to\mathbb R^m$ defined by $T(\mathbf x)=A\mathbf x$ is called a matrix transformation.

矩阵的列数决定输入需要多少个坐标，行数决定输出拥有多少个坐标。特别是，矩阵并不一定是方阵，也没有理由要求输入空间与输出空间相同。

$$\underbrace{A}_{m\times n}\underbrace{\mathbf x}_{n\times1}=\underbrace{\mathbf b}_{m\times1}.$$

如果 $A=[\mathbf a_1\ \cdots\ \mathbf a_n]$，那么

$$T(\mathbf x)=x_1\mathbf a_1+\cdots+x_n\mathbf a_n.$$

现在把每一个 $x_i$ 都允许在 $\mathbb R$ 内任意变化，就得到所有可能的输出。

**Theorem — Range of a Matrix Transformation**

If $T(\mathbf x)=A\mathbf x$ and $A=[\mathbf a_1\ \cdots\ \mathbf a_n]$, then

$$\boxed{\operatorname{Range}(T)=\operatorname{Span}\{\mathbf a_1,\ldots,\mathbf a_n\}.}$$

这是一个集合相等的结论。每个输出都属于右边的 Span，因为矩阵乘法的结果必然是列组合；反过来，任意列组合都可以通过把它的系数设为输入的坐标产生，因此也属于 Range。

我们无需穷举无穷多个输入，只需要理解有限个列向量能够张成什么。矩阵的列是输出空间的生成方向。

## Forward and Backward Questions

考虑课程讲义中的映射

$$T:\mathbb R^2\to\mathbb R^3,\qquad T(\mathbf x)=\begin{pmatrix}1&-3\\3&5\\-1&7\end{pmatrix}\mathbf x.$$

给定输入 $\mathbf u=(2,-1)^T$，它的像可以直接计算：

$$T(\mathbf u)=\begin{pmatrix}2+3\\6-5\\-2-7\end{pmatrix}=\begin{pmatrix}5\\1\\-9\end{pmatrix}.$$

但是，如果只看到输出 $\mathbf b=(3,2,-5)^T$，应该怎样找出输入？这是求原像的问题，必须解方程

$$\left[\begin{array}{cc|c}1&-3&3\\3&5&2\\-1&7&-5\end{array}\right]\sim
\left[\begin{array}{cc|c}1&-3&3\\0&14&-7\\0&4&-2\end{array}\right]\sim
\left[\begin{array}{cc|c}1&0&3/2\\0&1&-1/2\\0&0&0\end{array}\right].$$

因而唯一原像是 $(3/2,-1/2)^T$。为什么唯一？因为两个输入变量都是主元变量，没有自由变量。

再换一个目标 $\mathbf c=(3,2,5)^T$。它只改变了第三个坐标，却可能再也找不到输入。

$$\left[\begin{array}{cc|c}1&-3&3\\3&5&2\\-1&7&5\end{array}\right]\sim
\left[\begin{array}{cc|c}1&-3&3\\0&14&-7\\0&4&8\end{array}\right]\sim
\left[\begin{array}{cc|c}1&-3&3\\0&14&-7\\0&0&10\end{array}\right].$$

最后一行意味着 $0=10$，方程不相容，所以 $\mathbf c\notin\operatorname{Range}(T)$。

### What Is the Shape of the Range?

消元告诉我们一个指定的输出是否可能。但如果要描述所有可能输出，还可以寻找它们必须共同满足的关系。设 $\mathbf b=(b_1,b_2,b_3)^T=A(x_1,x_2)^T$，则

$$b_1=x_1-3x_2,\qquad b_2=3x_1+5x_2,\qquad b_3=-x_1+7x_2.$$

消去 $x_1,x_2$ 得

$$\boxed{13b_1-2b_2+7b_3=0.}$$

例如，$13b_1-2b_2+7b_3=(13-6-7)x_1+(-39-10+49)x_2=0$。反过来，若这个关系成立，由前两个方程总能唯一解出 $x_2=(b_2-3b_1)/14$、$x_1=b_1+3x_2$，第三个方程也随之满足。

因此这个条件精确地描述了 Range：它是三维空间中的一个过原点的平面。三维输出并不意味着三个输出坐标能够独立调节。前面两个目标 $(3,2,-5)$ 与 $(3,2,5)$ 的区别，本质上就是一个位于这个平面上，另一个不在。

## Three Questions Hidden in the Same Equation

| Question | Given | Mathematical operation |
|---|---|---|
| Find an image | $\mathbf x$ | Compute $A\mathbf x$ |
| Is a target reachable? | $\mathbf b$ | Check consistency of $A\mathbf x=\mathbf b$ |
| How many inputs produce it? | A reachable $\mathbf b$ | Check free variables of $A\mathbf x=\mathbf b$ |

一个矩阵既可以是表示线性方程组的系数表，也可以是描述空间之间关系的规则。从后一个视角出发，Existence（存在性）是能不能到达目标，Uniqueness（唯一性）是能不能从目标恢复原来的输入。这两件事会成为理解 Onto 与 One-to-one 的基础。
