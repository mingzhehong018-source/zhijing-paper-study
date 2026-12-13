# Vectors in R^n

*实向量与运算*

`mth028-vectors` · MTH028 / Section 1.3

当我们说一个物体向右移动 3 米、向上移动 2 米时，两个数字描述的是同一次移动。

如果只记录移动的总距离，我们会丢失方向信息；如果分别记录两个数字，又希望它们在数学中始终被当作一个整体来运算。于是我们写出

$$\mathbf u=\begin{bmatrix}3\\2\end{bmatrix}.$$

这就是 Vector（向量）的一种最基本的形式。但线性代数中的向量远不止是物理空间中的箭头。一个系统同时记录许多彼此有序的量时，我们同样可以用一个向量表示它。

## A Vector Is an Ordered Object

**Definition — Vectors in $\mathbb R^n$**

For a positive integer $n$, $\mathbb R^n$ is the set of all ordered $n$-tuples of real numbers, written as $n\times1$ column matrices:

$$\mathbb R^n=\left\{\begin{bmatrix}u_1\\u_2\\\vdots\\u_n\end{bmatrix}:u_1,\ldots,u_n\in\mathbb R\right\}.$$

A matrix with one column is called a column vector. The numbers $u_i$ are its entries or components.

字母 $\mathbb R$ 表示实数集合，而右上角的 $n$ 表示每个向量包含 $n$ 个有序的实数。注意它不是将一个实数做 $n$ 次方。

$$\mathbf u=\begin{bmatrix}1\\2\end{bmatrix},\qquad\mathbf v=\begin{bmatrix}2\\1\end{bmatrix}.$$

虽然两个向量都包含数字 1 与 2，却不相等。因为 **Vector Equality** 要求对应位置上的数相等：

$$\mathbf u=\mathbf v\quad\Longleftrightarrow\quad u_i=v_i\text{ for every }i=1,\ldots,n.$$

有时为了书写方便，我们把列向量写成 $(u_1,u_2)$，但应当区分这种有序对简写和真正的 Row Matrix $[\,u_1\ u_2\,]$。后者是 $1\times2$ 矩阵，列向量则是 $2\times1$ 矩阵。这个形状区别会在矩阵乘法中变得重要。

在 $\mathbb R^2$ 中，两个数字可以解释为水平与竖直位置；在 $\mathbb R^3$ 中，再增加一个坐标就可以描述三维位置。而 $\mathbb R^n$ 允许我们在不改变数学规则的情况下，处理任意有限个坐标。

例如，如果我们按照固定顺序记录三种原料的数量，$[\,3,2,1\,]^T$ 就是一个 $\mathbb R^3$ 中的向量。三种原料不是空间中的三个方向，但只要每个坐标的含义一致，向量运算仍然适用。

## Why Addition Is Entry by Entry

假设第一次移动为

$$\mathbf u=\begin{bmatrix}2\\1\end{bmatrix},$$

第二次移动为

$$\mathbf v=\begin{bmatrix}-1\\2\end{bmatrix}.$$

两次移动连续发生后，水平方向的总变化量是 $2-1=1$，竖直方向的总变化量是 $1+2=3$。因此整个移动为

$$\mathbf u+\mathbf v=\begin{bmatrix}1\\3\end{bmatrix}.$$

这里的加法不是人为规定的一套复杂规则，而是来自一个简单的要求：每种坐标所记录的变化应当分别累积。

```text
(0,0) ── u=(2,1) ──▶ (2,1) ── v=(-1,2) ──▶ (1,3)
  └──────────────── u+v=(1,3) ──────────────────▶┘
```

上图表示移动的先后关系，不按实际坐标比例绘制。

更准确地说，Triangle Rule（首尾相接法则）把第二个向量的尾部移到第一个向量的头部，从原点指向最终位置的箭头就是和。若两条箭头都从原点出发，也可以把它们作为平行四边形的邻边，其对角线给出同样的结果，这就是 Parallelogram Rule（平行四边形法则）。箭头的平移只是几何作图方法，列向量本身仍由坐标决定。

## Scaling Is Not the Same as Adding

如果同一个移动连续发生三次，那么总移动为

$$\mathbf u+\mathbf u+\mathbf u=3\mathbf u.$$

但我们还可以将这个规则推广到不必是整数的倍数。$\frac12\mathbf u$ 表示原移动的一半，$-\mathbf u$ 表示将移动完全反向。

**Definition — Vector Addition and Scalar Multiplication**

For $\mathbf u,\mathbf v\in\mathbb R^n$ and a scalar $c\in\mathbb R$, their sum and scalar multiple are defined by

$$\mathbf u+\mathbf v=\begin{bmatrix}u_1+v_1\\\vdots\\u_n+v_n\end{bmatrix},\qquad c\mathbf u=\begin{bmatrix}cu_1\\\vdots\\cu_n\end{bmatrix}.$$

Subtraction is defined by $\mathbf u-\mathbf v=\mathbf u+(-1)\mathbf v$.

Scalar 是一个实数，它不必是正数。对于非零向量 $\mathbf u$：当 $c>0$ 时，$c\mathbf u$ 与 $\mathbf u$ 同向；当 $c<0$ 时，方向相反；当 $c=0$ 时，得到零向量，没有确定的方向。在欧氏几何中，长度被乘上 $|c|$，而不是 $c$。

例如 $\mathbf u=(2,1)^T$ 的倍数：

| $c$ | $c\mathbf u$ | 几何意义 |
|---:|---|---|
| $-2$ | $(-4,-2)^T$ | 反向，长度加倍 |
| $-1/2$ | $(-1,-1/2)^T$ | 反向，长度减半 |
| $0$ | $(0,0)^T$ | 原点 |
| $1$ | $(2,1)^T$ | 原向量 |
| $2$ | $(4,2)^T$ | 同向，长度加倍 |

当 $c$ 遍历全部实数，终点 $(2c,c)$ 恰好构成直线 $y=x/2$。它是整条直线，不是从原点出发的射线，也不是某段线段。这一观察将在 Span 中重新出现。

注意，加法需要两个向量具有相同数量的坐标。不能把 $\mathbb R^2$ 和 $\mathbb R^3$ 中的向量直接相加，也不能擅自给二维向量补零，除非已经另行规定了如何将它嵌入三维空间。

## One Calculation, Two Interpretations

取课件中的例子

$$\mathbf u=\begin{bmatrix}1\\-2\end{bmatrix},\qquad\mathbf v=\begin{bmatrix}2\\-5\end{bmatrix}.$$

我们想求 $4\mathbf u-3\mathbf v$。先改变每一个向量：

$$4\mathbf u=\begin{bmatrix}4\\-8\end{bmatrix},\qquad -3\mathbf v=\begin{bmatrix}-6\\15\end{bmatrix}.$$

再加起来：

$$4\mathbf u-3\mathbf v=\begin{bmatrix}4-6\\-8+15\end{bmatrix}=\begin{bmatrix}-2\\7\end{bmatrix}.$$

几何上，我们将第一个方向放大四倍，将第二个方向反向放大三倍，然后叠加它们。代数上，每个坐标分别执行相同的权重运算。

正是因为几何与代数得出了同一个结果，我们可以在两种语言之间自由切换。到了无法绘制的高维空间，仍能保留这套代数操作。

## Eight Properties, One Common Source

**Definition — Zero Vector**

The zero vector in $\mathbb R^n$, denoted by $\mathbf 0$, is the vector whose entries are all zero:

$$\mathbf 0=\begin{bmatrix}0\\\vdots\\0\end{bmatrix}.$$

不要将实数 $0$ 与向量 $\mathbf 0$ 混淆：它们承担相似的“加法单位元”角色，却是不同类型的对象。零向量的坐标数由所在的 $\mathbb R^n$ 决定。

**Algebraic Properties of $\mathbb R^n$**

For all $\mathbf u,\mathbf v,\mathbf w\in\mathbb R^n$ and $c,d\in\mathbb R$:

| Property | Identity |
|---|---|
| Commutativity of addition | $\mathbf u+\mathbf v=\mathbf v+\mathbf u$ |
| Associativity of addition | $(\mathbf u+\mathbf v)+\mathbf w=\mathbf u+(\mathbf v+\mathbf w)$ |
| Additive identity | $\mathbf u+\mathbf 0=\mathbf u$ |
| Additive inverse | $\mathbf u+(-\mathbf u)=\mathbf 0$ |
| Distributivity over vector addition | $c(\mathbf u+\mathbf v)=c\mathbf u+c\mathbf v$ |
| Distributivity over scalar addition | $(c+d)\mathbf u=c\mathbf u+d\mathbf u$ |
| Compatibility of scalar multiplication | $c(d\mathbf u)=(cd)\mathbf u$ |
| Multiplicative identity | $1\mathbf u=\mathbf u$ |

这些规律为什么全部成立？我们不需要为每个维度重新证明一遍，因为向量的加法和数乘都是 Entrywise Operations（逐坐标运算）。

例如，要证明

$$c(\mathbf u+\mathbf v)=c\mathbf u+c\mathbf v,$$

只需比较双方第 $i$ 个坐标：

$$[c(\mathbf u+\mathbf v)]_i=c(u_i+v_i)=cu_i+cv_i=[c\mathbf u+c\mathbf v]_i.$$

中间的等号来自实数的分配律。由于对任意 $i$ 都成立，由 Vector Equality 可知两个向量相等。其他七条性质也分别继承自实数的加法和乘法规律。

进一步，我们可以从数乘规则直接得到 $0\mathbf u=\mathbf0$、$c\mathbf0=\mathbf0$，并且若 $c\mathbf u=\mathbf0$ 而 $c\ne0$，则 $\mathbf u=\mathbf0$。这为后续向量方程的变形提供了理由。

## From Two Movements to Many

向量的意义并不在于给箭头起一个名字，而在于把多个数字作为一个统一对象，并建立可以在任意维度下使用的加法、数乘以及运算规律。

有了这两种运算，我们便可以提出一个比单独计算更有意义的问题：如果给定一些基本向量，并且允许改变它们的倍数再叠加，能够得到哪些新向量？

这正是 Linear Combinations 的起点。
