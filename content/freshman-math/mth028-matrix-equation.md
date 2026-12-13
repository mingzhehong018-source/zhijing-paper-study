# The Matrix Equation Ax = b

*矩阵方程*

`mth028-matrix-equation` · MTH028 / Section 1.4

**同一个矩阵方程，既可以问哪些未知量满足全部约束，也可以问哪些列向量的线性组合能够生成目标。**

我们已经用消元求解过线性方程组，也学会了用几个向量生成一个新的向量，还知道如何计算矩阵向量乘积。

这三个知识点表面上很不同：一个在处理约束，一个在处理生成方式，一个在处理运算规则。但它们其实是在从三个角度研究同一个问题。

**Matrix Equation 的意义在于把这三条看似独立的学习路径连接起来。**

## One Problem, Three Languages

回到最初的三元系统：

$$\begin{cases}x_1-2x_2+x_3=0,\\2x_2-8x_3=8,\\5x_1-5x_3=10.\end{cases}\tag{1}$$

如果按方程阅读，我们关注的是三条条件怎样共同约束 $x_1,x_2,x_3$。

现在尝试按变量重新组织它：$x_1$ 在三个方程中的系数依次为 $1,0,5$；$x_2$ 的系数为 $-2,2,0$；$x_3$ 的系数为 $1,-8,-5$。于是可以写成

$$x_1\begin{bmatrix}1\\0\\5\end{bmatrix}+x_2\begin{bmatrix}-2\\2\\0\end{bmatrix}+x_3\begin{bmatrix}1\\-8\\-5\end{bmatrix}=\begin{bmatrix}0\\8\\10\end{bmatrix}.\tag{2}$$

现在同样的未知数变成了三个 Weight，而右侧成了我们想生成的 Target Vector。

最后，把三个生成向量作为矩阵的三列，把权重放入一个列向量：

$$\underbrace{\begin{bmatrix}1&-2&1\\0&2&-8\\5&0&-5\end{bmatrix}}_{A}\underbrace{\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}}_{\mathbf x}=\underbrace{\begin{bmatrix}0\\8\\10\end{bmatrix}}_{\mathbf b}.\tag{3}$$

这就是 Matrix Equation（矩阵方程）$A\mathbf x=\mathbf b$。

- System of Linear Equations：寻找同时满足所有约束的未知量。
- Vector Equation：寻找能够生成目标向量的组合权重。
- Matrix Equation：寻找经过固定矩阵运算后能够产生目标输出的输入。

虽然提问方式不同，求解的对象始终是同一组数字 $x_1,x_2,x_3$。

## Theorem — Three Viewpoints of a Linear System

Let $A=[\,\mathbf a_1\ \cdots\ \mathbf a_n\,]$ be an $m\times n$ matrix and let $\mathbf b\in\mathbb R^m$. The matrix equation

$$A\mathbf x=\mathbf b$$

has the same solution set as the vector equation

$$x_1\mathbf a_1+\cdots+x_n\mathbf a_n=\mathbf b,$$

which has the same solution set as the system of linear equations whose augmented matrix is

$$[\,\mathbf a_1\ \cdots\ \mathbf a_n\mid\mathbf b\,]=[A\mid\mathbf b].$$

**Proof.** 取任意 $\mathbf x=(x_1,\ldots,x_n)^T\in\mathbb R^n$。

根据矩阵向量乘积的列组合定义，

$$A\mathbf x=\mathbf b\iff\sum_{j=1}^n x_j\mathbf a_j=\mathbf b.$$

又根据 Vector Equality，右侧向量等式成立当且仅当其全部 $m$ 个坐标分别相等。因为第 $i$ 个坐标为 $\sum_{j=1}^n a_{ij}x_j$，所以

$$\sum_{j=1}^n x_j\mathbf a_j=\mathbf b\iff\left\{\sum_{j=1}^n a_{ij}x_j=b_i\text{ for every }i=1,\ldots,m\right\}.$$

而最后一组标量等式对应的增广矩阵恰好是 $[A\mid\mathbf b]$。三个陈述对任意 $\mathbf x$ 都等价，因此三个方程的 Solution Sets 相同。$\square$

注意，这里的 $A$ 是 Coefficient Matrix，不包含常数列。$\mathbf b$ 有 $m$ 个坐标，$\mathbf x$ 有 $n$ 个坐标，两者未必处于同一个空间。

## Solve in One Language, Interpret in Another

对开头的矩阵方程进行求解，最方便的语言通常不是直接反复书写向量，而是 Augmented Matrix。

$$[A\mid\mathbf b]=\left[\begin{array}{rrr|r}1&-2&1&0\\0&2&-8&8\\5&0&-5&10\end{array}\right].$$

先作 $R_3\leftarrow R_3-5R_1$：

$$\sim\left[\begin{array}{rrr|r}1&-2&1&0\\0&2&-8&8\\0&10&-10&10\end{array}\right].$$

再作 $R_3\leftarrow R_3-5R_2$：

$$\sim\left[\begin{array}{rrr|r}1&-2&1&0\\0&2&-8&8\\0&0&30&-30\end{array}\right].$$

通过 Back Substitution 得到 $x_3=-1$，继而 $x_2=0$，最后 $x_1=1$。

所以 $\mathbf x=(1,0,-1)^T$ 是唯一解。

这个答案在三种语言中具有不同的解释：

- 三条原方程同时成立的唯一数值组合为 $(1,0,-1)$。
- 目标向量 $\mathbf b$ 恰好是 $\mathbf a_1-\mathbf a_3$，而且组合权重唯一。
- 将输入 $\mathbf x=(1,0,-1)^T$ 放入矩阵运算中，能够得到输出 $(0,8,10)^T$，且没有其他输入产生相同输出。

其中第二种解释让验证变得格外简单：

$$\mathbf a_1-\mathbf a_3=\begin{bmatrix}1\\0\\5\end{bmatrix}-\begin{bmatrix}1\\-8\\-5\end{bmatrix}=\begin{bmatrix}0\\8\\10\end{bmatrix}.$$

因此，学习这三种视角并不是为了把同一道题重复计算三遍，而是为了在合适的地方使用合适的数学工具。

## Two Different Geometric Pictures

考虑更简单的系统：

$$\begin{cases}x_1+2x_2=5,\\2x_1+x_2=4.\end{cases}$$

在 Row View 中，我们在未知量平面 $(x_1,x_2)$ 中画两条直线。它们的交点是 $(1,2)$，这是满足两条约束的解。

在 Column View 中，我们不再画方程，而是画两个生成向量 $\mathbf a_1=(1,2)^T$、$\mathbf a_2=(2,1)^T$，以及目标 $\mathbf b=(5,4)^T$。我们寻找的是怎样的权重可以让两个箭头叠加成目标箭头：

$$1\begin{bmatrix}1\\2\end{bmatrix}+2\begin{bmatrix}2\\1\end{bmatrix}=\begin{bmatrix}5\\4\end{bmatrix}.$$

两幅图里的坐标含义完全不同。Row View 的点 $(1,2)$ 是输入权重；Column View 的目标点 $(5,4)$ 是输出。

```text
Input / unknown space              Output / target space

  equations intersect                a1 + 2 a2 = b
        at (1,2)                           at (5,4)
            ● ─────── A ────────────────────▶ ●
          (1,2)                             (5,4)
```

这个图区分在非方阵情形尤其重要：一个 $3\times2$ 矩阵的未知量空间是二维，而目标向量空间是三维。一个二维输入点经过矩阵作用，可能变成三维空间中的某个输出点。不能把输出空间中的三个坐标错误地当成三个未知量。

## Existence Becomes a Geometric Question

根据刚才的定理，以及 Span 的定义，可以立即得到以下结论。

**Corollary — Consistency and Column Span**

The matrix equation $A\mathbf x=\mathbf b$ is consistent if and only if $\mathbf b$ is a linear combination of the columns of $A$, equivalently,

$$\boxed{A\mathbf x=\mathbf b\text{ is consistent}\iff\mathbf b\in\operatorname{Span}\{\mathbf a_1,\ldots,\mathbf a_n\}.}$$

为什么这个结论有用？看一个非方阵：

$$A=\begin{bmatrix}1&0\\0&1\\1&1\end{bmatrix}.$$

若目标为 $\mathbf b=(2,3,5)^T$，则

$$A\begin{bmatrix}2\\3\end{bmatrix}=\begin{bmatrix}2\\3\\5\end{bmatrix}.$$

若目标仅改变第三个坐标，成为 $\widetilde{\mathbf b}=(2,3,6)^T$，则第一、二个输出坐标已经强制要求 $x_1=2,x_2=3$。第三个输出必定为 $x_1+x_2=5$，所以不可能等于 6。

在代数视角中，这是 Inconsistent System。在几何视角中，这是因为目标没有落在两个列向量生成的平面 $b_3=b_1+b_2$ 上。

同一个矩阵，可能对某些右端有解，对另一些右端无解。甚至对同一个可达目标，也可能有多种不同的输入。矩阵方程将这些不同现象统一到 $A\mathbf x=\mathbf b$ 这个形式下。

## The Equation Is Not Division

普通实数方程 $ax=b$ 在 $a\ne0$ 时可以写成 $x=b/a$。但矩阵方程一般不能写成 $\mathbf x=\mathbf b/A$。矩阵可能不是方阵，也可能无法唯一恢复输入，矩阵乘积本身也不是标量乘法。

现在已经有一种对任意尺寸都适用的求解方法：写出 $[A\mid\mathbf b]$，使用 Row Reduction 判断一致性，若一致则读出所有基本变量与自由变量的关系。

后面我们会研究哪些特殊矩阵拥有 Inverse，从而能够用另一种方式恢复输入。

更紧迫的问题则是：对于一个固定矩阵 $A$，能否保证无论给出什么右端 $\mathbf b\in\mathbb R^m$，都一定存在输入可以产生它？这要求我们从研究某一个目标，转向研究矩阵所能生成的整个空间。
