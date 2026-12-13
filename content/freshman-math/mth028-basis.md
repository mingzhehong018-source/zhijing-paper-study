# Basis for a Subspace

*子空间的基 · `mth028-basis`*

**如果我们想用尽可能少的向量描述一个空间，就必须同时做到两件事：不遗漏任何方向，也不重复任何方向。**

考虑三维空间中的平面

$$
H=\left\{\begin{pmatrix}x\\y\\x+y\end{pmatrix}:x,y\in\mathbb R\right\}.
$$

它包含无穷多个向量。但要描述整个平面，我们显然不必把它们一一列出。我们可以选出一些生成向量，再借助 Linear Combination 得到其他所有成员。

取

$$
\mathbf a=\begin{pmatrix}1\\0\\1\end{pmatrix},\quad
\mathbf b=\begin{pmatrix}0\\1\\1\end{pmatrix},\quad
\mathbf c=\begin{pmatrix}1\\1\\2\end{pmatrix}.
$$

三个向量都在 $H$ 中，而且

$$
\operatorname{Span}\{\mathbf a,\mathbf b,\mathbf c\}=H.
$$

这个描述已经覆盖整个平面，但仍然有一个问题：$\mathbf c=\mathbf a+\mathbf b$。

当我们用这三个向量表示 $(3,2,5)^T$ 时，可以写成

$$
3\mathbf a+2\mathbf b+0\mathbf c,
$$

也可以写成

$$
2\mathbf a+\mathbf b+\mathbf c,
$$

甚至可以写成

$$
(3-t)\mathbf a+(2-t)\mathbf b+t\mathbf c,\qquad t\in\mathbb R.
$$

我们拥有足够的方向，却引入了一个根本不必要的自由参数：不同的系数组合能够表示同一个向量。

尝试删去 $\mathbf c$。整个平面依然可以由

$$
\mathbf x=x\mathbf a+y\mathbf b
$$

描述，而且前两个分量直接决定了 $x,y$，没有重复的表示方式。

但如果继续删去 $\mathbf b$，我们只剩下一条直线，无法再到达整个平面。

这就出现了一个恰到好处的中间状态：生成向量已经足够，但一个也不能再删。

```text
{a}              {a,b}                 {a,b,c}
直线              整个平面 H             整个平面 H
方向不足          刚好足够               c=a+b，方向冗余
Span ≠ H          Span = H              Span = H
Independent       Independent           Dependent
```

*三种向量集合：第一组无冗余却不完整，第三组完整却有冗余，只有中间一组兼具两种性质。*

Basis 就是对这种状态的精确定义。

## Definition — Basis

A **basis** for a subspace $H$ of $\mathbb R^n$ is a linearly independent set of vectors in $H$ that spans $H$.

In other words, a finite set $\mathcal B=\{\mathbf b_1,\ldots,\mathbf b_p\}\subseteq H$ is a basis for $H$ if and only if:

1. **Spanning:** $\operatorname{Span}\{\mathbf b_1,\ldots,\mathbf b_p\}=H$.
2. **Linear Independence:** the equation $c_1\mathbf b_1+\cdots+c_p\mathbf b_p=\mathbf 0$ has only the trivial solution $c_1=\cdots=c_p=0$.

Spanning 确保每一个目标向量都能够由这些基向量表示；Linear Independence 确保没有一个非零系数组合能够悄悄消失。

两种条件分别控制表示的存在性和唯一性。把它们放在一起，就得到 Basis 最核心的能力。

## Why a Basis Gives Exactly One Representation

设 $\mathcal B=\{\mathbf b_1,\ldots,\mathbf b_p\}$ 是 $H$ 的一组 Basis。任取 $\mathbf x\in H$。

首先，由 Spanning，至少存在一组实数 $c_1,\ldots,c_p$，使得

$$
\mathbf x=c_1\mathbf b_1+\cdots+c_p\mathbf b_p.
$$

现在假设存在另一组系数 $d_1,\ldots,d_p$，也能表示同一个向量：

$$
\mathbf x=d_1\mathbf b_1+\cdots+d_p\mathbf b_p.
$$

两式相减，得到

$$
(c_1-d_1)\mathbf b_1+\cdots+(c_p-d_p)\mathbf b_p=\mathbf 0.
$$

由于基向量线性无关，这个齐次等式只有平凡解。因此

$$
c_1-d_1=\cdots=c_p-d_p=0,
$$

即 $c_i=d_i$ 对每一个 $i$ 成立。两种表示其实完全相同。

于是，我们可以把 Basis 的定义转化为另一种更直观的数学陈述：

> Every vector in $H$ can be expressed uniquely as a linear combination of the vectors in a basis for $H$.

反过来，如果一组属于 $H$ 的向量能够唯一地表示 $H$ 中每一个向量，那么它也必然是一组 Basis：存在性保证它张成 $H$，而零向量的表示唯一性保证它线性无关。

为什么线性无关如此重要？因为我们希望系数真正成为一个向量的“地址”。如果同一个向量有无穷多个地址，那么这套描述方式就无法为每一个对象提供唯一的坐标。

这将成为 Coordinate Vectors 的出发点。

## The Smallest Spanning Set and the Largest Independent Set

讲义中对 Basis 有两个看似矛盾的描述：它既是“as small as possible”的 spanning set，又是“as large as possible”的 linearly independent set。

为了理解这两句话，不妨从两个相反的方向尝试找到一组 Basis。

### Start with Too Many Directions

假设我们已经有一组有限生成向量 $\{\mathbf v_1,\ldots,\mathbf v_k\}$，它们张成 $H$，但线性相关。

根据 Linear Dependence 的定义，存在一组不全为零的实数 $c_i$，使得

$$
c_1\mathbf v_1+\cdots+c_k\mathbf v_k=\mathbf 0.
$$

至少有一个 $c_j\ne0$。移项可得

$$
\mathbf v_j=-\sum_{i\ne j}\frac{c_i}{c_j}\mathbf v_i.
$$

这个等式告诉我们：$\mathbf v_j$ 可以完全由剩下的向量重建。任何原本使用 $\mathbf v_j$ 的线性组合，都可以将它替换为右侧表达式。因此删去 $\mathbf v_j$ 不会改变 Span。

只要剩余向量仍然线性相关，就可以重复这样的删除过程。由于初始向量数有限，过程终会停止，留下一个仍然张成 $H$、同时线性无关的集合。

这个集合便是 Basis。

现在再想删除其中一个向量，为什么不行？因为若删除后仍能张成 $H$，被删除的向量本身也能由其他向量表示，这与 Linear Independence 矛盾。

所以 Basis 是 **Minimal Spanning Set**：它可以生成整个空间，但没有可删除的成员。

### Start with Too Few Directions

反过来，假设 $S=\{\mathbf v_1,\ldots,\mathbf v_k\}\subseteq H$ 线性无关，却还不能张成 $H$。

既然 Span 不是整个 $H$，就存在

$$
\mathbf w\in H\setminus\operatorname{Span}S.
$$

我们把 $\mathbf w$ 加进原集合。这个新集合是否仍然线性无关？考虑

$$
c_1\mathbf v_1+\cdots+c_k\mathbf v_k+d\mathbf w=\mathbf 0.
$$

如果 $d\ne0$，整理后会得到

$$
\mathbf w=-\frac1d\sum_{i=1}^kc_i\mathbf v_i,
$$

这与选择 $\mathbf w$ 时的条件矛盾。因此 $d=0$。再利用原集合的线性无关性，得到所有 $c_i=0$。

这证明了新增方向不会带来冗余。我们可以继续增加这样的向量，直到张成整个 $H$。这一过程一定在有限步内结束：$\mathbb R^n$ 中超过 $n$ 个向量必线性相关（把它们组成一个列数超过行数的矩阵，齐次方程必有自由变量）。

特别地，从空集出发，就说明 $\mathbb R^n$ 的每一个子空间都存在有限 Basis。

当已经得到 Basis 时，再增加 $H$ 中任何一个原集合之外的向量，都会产生线性相关性，因为它已经能够由原基向量表示。

所以 Basis 也是 **Maximal Linearly Independent Set**：没有任何新的独立方向能够加入其中。

“最小”与“最大”并不矛盾，因为它们约束的是不同性质。这里的 Minimal 和 Maximal 指的是不能再删除或加入成员；稍后我们还将证明，同一子空间的所有 Basis 具有相同的向量数量。

## The Standard Basis

在 $\mathbb R^n$ 中，最熟悉的一组 Basis 实际上早已出现在我们的计算里。

令 $\mathbf e_i$ 是 Identity Matrix $I_n$ 的第 $i$ 列，即第 $i$ 个分量为 1，其余分量均为 0。

例如在 $\mathbb R^3$ 中，

$$
\mathbf e_1=\begin{pmatrix}1\\0\\0\end{pmatrix},\quad
\mathbf e_2=\begin{pmatrix}0\\1\\0\end{pmatrix},\quad
\mathbf e_3=\begin{pmatrix}0\\0\\1\end{pmatrix}.
$$

对于任意 $\mathbf x=(x_1,\ldots,x_n)^T\in\mathbb R^n$，都有

$$
\mathbf x=x_1\mathbf e_1+\cdots+x_n\mathbf e_n.
$$

这验证了 Spanning。另一方面，若

$$
c_1\mathbf e_1+\cdots+c_n\mathbf e_n=\mathbf 0,
$$

左边恰好是 $(c_1,\ldots,c_n)^T$，所以所有 $c_i=0$，验证了 Linear Independence。

**Definition — Standard Basis**

The set $\{\mathbf e_1,\ldots,\mathbf e_n\}$, where $\mathbf e_i$ is the $i$-th column of the identity matrix $I_n$, is called the standard basis of $\mathbb R^n$.

通常我们直接把 $(x_1,\ldots,x_n)^T$ 称为向量，却很少意识到，这些分量本身也可以解释为标准基下的表示系数。我们并不是没有选择 Basis，而是习惯性地使用了 Standard Basis。

## A Basis Does Not Have to Look Standard

回到开头的平面 $H$。已经知道 $\{\mathbf a,\mathbf b\}$ 是它的一组 Basis。现在尝试选择另外两个方向：

$$
\mathbf u=\mathbf a+\mathbf b=\begin{pmatrix}1\\1\\2\end{pmatrix},\qquad
\mathbf v=\mathbf a-\mathbf b=\begin{pmatrix}1\\-1\\0\end{pmatrix}.
$$

判断它们是否也构成 $H$ 的一组 Basis。首先，二者属于 $H$。而且

$$
\mathbf a=\frac{\mathbf u+\mathbf v}{2},\qquad
\mathbf b=\frac{\mathbf u-\mathbf v}{2}.
$$

所以它们能够重建原来的生成向量，从而张成整个 $H$。

再考虑 $s\mathbf u+t\mathbf v=\mathbf 0$。前两个分量给出

$$
s+t=0,\qquad s-t=0,
$$

所以 $s=t=0$，二者线性无关。因此 $\{\mathbf u,\mathbf v\}$ 是另一组 Basis。

例如，同一个向量 $(3,2,5)^T$，现在有两种表示：

$$
3\mathbf a+2\mathbf b
=\frac52\mathbf u+\frac12\mathbf v.
$$

这里并没有违反表示唯一性。唯一性是在固定一组 Basis 后成立的；更换 Basis，表示系数可以改变。

Basis 不需要由单位向量组成，也不要求基向量彼此垂直。选择什么基，取决于哪种方向最方便描述当前问题。

## Connecting Bases to Invertibility

如果 $H=\mathbb R^n$，且我们恰好选择了 $n$ 个候选向量 $\mathbf b_1,\ldots,\mathbf b_n$，可以把它们组成方阵

$$
B=[\mathbf b_1\ \cdots\ \mathbf b_n].
$$

根据已经学过的 Invertible Matrix Theorem，以下条件等价：

- $B$ is invertible.
- The columns of $B$ are linearly independent.
- The columns of $B$ span $\mathbb R^n$.

因此，$B$ 可逆当且仅当它的列构成 $\mathbb R^n$ 的一组 Basis。

例如，

$$
B=\begin{pmatrix}1&2\\3&4\end{pmatrix}
\sim\begin{pmatrix}1&2\\0&-2\end{pmatrix}.
$$

两个列位置都是 Pivot Columns，所以 $B$ 可逆，它的两个列向量构成 $\mathbb R^2$ 的一组 Basis。尽管它们既不是标准单位向量，也不互相垂直，这完全不妨碍它们成为基。

但当我们研究的是 $\mathbb R^n$ 中的一个真子空间时，矩阵未必是方阵，不能不加判断地套用这个等价定理。例如，只有一个向量的集合可以是某条直线的 Basis，却不可能是整个 $\mathbb R^3$ 的 Basis。任何 Basis 的判断都必须首先明确它要张成哪个空间。

## The Basis of Nothing?

Zero Subspace $\{\mathbf 0\}$ 是一个特殊情形。

如果把零向量本身作为唯一的基向量，那么 $\{\mathbf 0\}$ 并不线性无关，因为 $1\mathbf 0=\mathbf 0$ 就已经提供了一个非平凡的系数组合。

真正的 Basis 是 Empty Set $\varnothing$。约定空线性组合等于零向量，所以 $\operatorname{Span}\varnothing=\{\mathbf 0\}$；同时，空集没有可以组成非平凡线性关系的向量，因此它线性无关。

这不是一个为了避免例外而勉强设置的规则。它恰好表达了这个空间的事实：其中不存在任何能够独立变化的非零方向。

从这里开始，我们可以把无限的空间压缩成有限的描述。但问题还没有结束：给定一个矩阵，要怎样从 $A\mathbf x=\mathbf 0$ 的解中读出 Null Space 的 Basis？又要怎样从矩阵的众多列中选出 Column Space 的 Basis？

接下来的两节，会把这里的两个抽象条件转化为可以执行的 Row Reduction 方法。
