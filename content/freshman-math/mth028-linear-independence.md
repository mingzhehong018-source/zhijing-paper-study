# Linear Independence and Dependence

线性无关与相关 · MTH028 / §1.7

**一个向量是否带来了新的信息，不取决于它看起来有多复杂，而取决于已有向量能否把它重新构造出来。**

想象有三种可以任意调节的位移：

$$
\mathbf a=\begin{pmatrix}1\\0\end{pmatrix},\qquad
\mathbf b=\begin{pmatrix}0\\1\end{pmatrix},\qquad
\mathbf c=\begin{pmatrix}2\\3\end{pmatrix}.
$$

前两种分别让你沿水平方向和竖直方向运动，第三种让你沿斜方向运动。现在可以问：第三种运动让我们获得了新的能力吗？

实际上，向右走两份 $\mathbf a$，再向上走三份 $\mathbf b$，就能产生完全相同的位移：

$$\mathbf c=2\mathbf a+3\mathbf b.$$

第三个向量确实有不同的方向，却没有扩大我们能够到达的位置集合（Span）。更有意思的是，同一个终点现在出现了两种到达方式。

例如，$(4,6)$ 可以通过 $4\mathbf a+6\mathbf b$ 到达，也可以通过 $2\mathbf c$ 到达。

这种现象揭示了 Linear Dependence 的两层含义：**有些向量可以被其他向量替代；同一个结果可以由不同的系数组合产生。** 我们将看到，它们其实是同一个代数现象。

## Why Look for Zero?

要寻找重复的表示，可以任取一个目标 $\mathbf y$，检查它是否有两种不同的表示。但目标向量有无穷多个，逐个检查显然不现实。

假设存在两组不同的系数，使得

$$
\sum_{i=1}^p s_i\mathbf v_i=\sum_{i=1}^p t_i\mathbf v_i.
$$

把右边移到左边：

$$\sum_{i=1}^p(s_i-t_i)\mathbf v_i=\mathbf 0.$$

两组系数不同，所以至少一个差 $s_i-t_i$ 非零。原本需要比较两个表示的问题，被转化成了一个更简单的问题：

> 能否在不把所有系数设为零的情况下，让这些向量恰好抵消？

在最初的例子中，$2\mathbf a+3\mathbf b-\mathbf c=\mathbf 0$ 正是这样一种抵消。它不告诉我们去了哪里，而是告诉我们可以如何在不改变终点的情况下调整运动方案。

## Formal Definition

**Definition — Linear Independence and Linear Dependence**

An indexed collection of vectors $\mathbf v_1,\ldots,\mathbf v_p\in\mathbb R^n$ is linearly independent if the equation

$$c_1\mathbf v_1+\cdots+c_p\mathbf v_p=\mathbf 0$$

has only the trivial solution $c_1=\cdots=c_p=0$.

It is linearly dependent if the equation has a nontrivial solution, that is, a solution in which at least one coefficient is nonzero. Such an equation with coefficients not all zero is called a linear dependence relation.

这里的 **Trivial Solution（平凡解）** 是任何齐次方程都拥有的解。判断相关性时，真正重要的是有没有第二种解。

“Not all zero”不是“所有系数都非零”。例如 $\mathbf v_1-\mathbf v_2+0\mathbf v_3=\mathbf 0$ 已经足以说明整个向量组相关，即使第三个向量完全没有参与抵消。

此外，向量组是 indexed collection：如果同一个非零向量重复出现两次，两次出现仍是两个位置，可以用系数 $1,-1$ 使它们抵消。

## The Matrix Test

设 $A=[\mathbf v_1\ \cdots\ \mathbf v_p]$，把各向量按照原顺序放成矩阵的列。根据 Matrix-Vector Product 的列组合定义，

$$A\mathbf c=c_1\mathbf v_1+\cdots+c_p\mathbf v_p.$$

因此问题完全等价于求解 $A\mathbf c=\mathbf 0$。

**Theorem — Pivot Criterion for Linear Independence**

The columns of a real matrix $A$ are linearly independent if and only if $A\mathbf c=\mathbf 0$ has only the trivial solution, equivalently, if and only if $A$ has a pivot position in every column.

为什么主元（Pivot）能够判断相关性？

Row Reduction 保持方程组的解集不变。若每列都有主元，每个未知数都是 Basic Variable，没有 Free Variable。齐次方程必有零解，所以这个解就是唯一的解。

反之，若某列没有主元，就存在自由变量。把其中一个自由变量设为 $1$，其他自由变量设为 $0$，即可由主元方程求出剩余变量。这时得到的解一定不是零解。

而且只要找到一个非零解 $\mathbf c_*$，对任意 $t\in\mathbb R$ 都有 $A(t\mathbf c_*)=t\mathbf 0=\mathbf 0$。所以在实数域上，相关的列对应无穷多个齐次解，而不是恰好两个。

$$
\begin{array}{c|c|c}
&\text{Independent}&\text{Dependent}\\\hline
A\mathbf c=\mathbf 0&\text{Only }\mathbf 0&\text{Infinitely many solutions}\\
\text{Pivot columns}&\text{Every column}&\text{At least one missing}\\
\text{Free variables}&\text{None}&\text{At least one}
\end{array}
$$

## Reading a Dependence Relation from Row Reduction

考虑三个看起来并不相似的三维向量（课程讲义中的例子）：

$$
\mathbf v_1=\begin{pmatrix}1\\2\\3\end{pmatrix},\quad
\mathbf v_2=\begin{pmatrix}4\\5\\6\end{pmatrix},\quad
\mathbf v_3=\begin{pmatrix}2\\1\\0\end{pmatrix}.
$$

把它们放入齐次系统：

$$
\left[\begin{array}{ccc|c}1&4&2&0\\2&5&1&0\\3&6&0&0\end{array}\right]
\sim
\left[\begin{array}{ccc|c}1&4&2&0\\0&-3&-3&0\\0&-6&-6&0\end{array}\right]
\sim
\left[\begin{array}{ccc|c}1&0&-2&0\\0&1&1&0\\0&0&0&0\end{array}\right].
$$

读出方程 $c_1-2c_3=0$、$c_2+c_3=0$。令 $c_3=t$，于是

$$\mathbf c=t\begin{pmatrix}2\\-1\\1\end{pmatrix},\qquad t\in\mathbb R.$$

取 $t=1$：

$$\boxed{2\mathbf v_1-\mathbf v_2+\mathbf v_3=\mathbf 0.}$$

或者写成 $\mathbf v_3=\mathbf v_2-2\mathbf v_1$。第三个向量不必被猜出；它与前两个向量的关系是从自由变量中读出来的。

需要注意，行化简后的列通常不再是原来的几何向量。我们使用化简后的矩阵来找系数，最后的关系仍然作用于**原矩阵的列**。代入原向量可验证 $(2,4,6)-(4,5,6)+(2,1,0)=(0,0,0)$。

## Uniqueness Is the Other Side of Independence

**Theorem — Uniqueness of Linear Combination**

The vectors $\mathbf v_1,\ldots,\mathbf v_p$ are linearly independent if and only if every vector in their span has a unique representation as a linear combination of them.

证明的关键已经在开头出现了。若向量组无关，而 $A\mathbf s=A\mathbf t$，则 $A(\mathbf s-\mathbf t)=\mathbf 0$。唯一齐次解意味着 $\mathbf s-\mathbf t=\mathbf 0$，所以两组系数相同。

若向量组相关，取非零齐次解 $\mathbf h$。对任意可达目标 $\mathbf y=A\mathbf s$，

$$A(\mathbf s+t\mathbf h)=A\mathbf s+tA\mathbf h=\mathbf y.$$

任意实数 $t$ 都给出相同的目标；由于 $\mathbf h\ne\mathbf 0$，不同的 $t$ 对应不同的系数。

这里出现了一个很重要的区分：独立性保证的是 **at most one solution（至多一个解）**，而不是对任意目标都有解。例如 $(1,0,0)$ 与 $(0,1,0)$ 在 $\mathbb R^3$ 中无关，但它们无法表示 $(0,0,1)$。Existence 与 Uniqueness 是两个不同的问题。

回到最初的位移：第三种运动并不是没有用处，而是它的作用已经可以由前两种运动实现。数学通过寻找零向量的非平凡表示，识别出了这份冗余，并且由此理解了所有可达目标的表示是否唯一。
