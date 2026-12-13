# Linear Transformations

线性变换 · MTH028 / §1.8

**Linear Transformation 的特别之处，不是它只能把物体变成直线，而是它允许我们先组合再变换，也允许我们先变换再组合，两种顺序的结果完全相同。**

假设我们有一种不熟悉的变换 $T$，只能通过输入一个向量来观察它的输出。如果我们知道

$$T\begin{pmatrix}1\\0\end{pmatrix}=\begin{pmatrix}2\\1\end{pmatrix},\qquad T\begin{pmatrix}0\\1\end{pmatrix}=\begin{pmatrix}-1\\3\end{pmatrix},$$

那么能否不用再观察，就知道 $T((3,2)^T)$ 的结果？下文用 $T(x,y)$ 简记对列向量 $(x,y)^T$ 的作用。

对于任意函数，答案是否定的。知道两个输入的结果，不能限制第三个输入的结果。

但如果这个变换保持向量的加法和数乘，我们就可以利用

$$\begin{pmatrix}3\\2\end{pmatrix}=3\begin{pmatrix}1\\0\end{pmatrix}+2\begin{pmatrix}0\\1\end{pmatrix}$$

得到

$$T\begin{pmatrix}3\\2\end{pmatrix}=3\begin{pmatrix}2\\1\end{pmatrix}+2\begin{pmatrix}-1\\3\end{pmatrix}=\begin{pmatrix}4\\9\end{pmatrix}.$$

这是一种极强的约束：对少数向量的了解，可以推广到整个空间。为了理解为什么矩阵能够做到这一点，我们首先要精确定义这里所说的“保持”。

## Formal Definition — Linearity

**Definition — Linear Transformation**

A transformation $T:\mathbb R^n\to\mathbb R^m$ is linear if it satisfies both of the following conditions:

1. **Additivity:** $T(\mathbf u+\mathbf v)=T(\mathbf u)+T(\mathbf v)$ for all $\mathbf u,\mathbf v\in\mathbb R^n$.
2. **Homogeneity:** $T(c\mathbf u)=cT(\mathbf u)$ for all $\mathbf u\in\mathbb R^n$ and all $c\in\mathbb R$.

Additivity 意味着两段位移拼接后的整体变换，等于分别变换两段位移再拼接。Homogeneity 意味着把输入放大三倍、取反或缩小，等价于对原输出做同样的数乘。

这里的两个条件必须对所有允许的输入成立。验证几个具体向量，并不能证明一个变换线性；但找到一个不满足条件的反例，就足够否定它。

### The Geometry of Additivity

```
        u+v                           T(u+v)=T(u)+T(v)
      ●────────●                    ●────────────●
     ╱        ╱                    ╱            ╱
    ╱        ╱         T          ╱            ╱
   O────────●         ───→       O────────────●
          u                                  T(u)
```

示意图：左、右分别由 $\mathbf u,\mathbf v$ 和 $T(\mathbf u),T(\mathbf v)$ 生成平行四边形（右侧也可能退化成线段或点）。图形允许改变角度、长度，甚至失去维度，但顶点之间的加法关系不能被破坏。

## One Principle Behind Many Properties

从定义直接得到三个重要结果。

首先，把 Homogeneity 中的 $c$ 设为 $0$，便有

$$T(\mathbf 0)=T(0\mathbf u)=0T(\mathbf u)=\mathbf 0.$$

所以任何 Linear Transformation 都固定原点（Fixes the Origin）。

其次，把两个条件结合：

$$T(c\mathbf u+d\mathbf v)=T(c\mathbf u)+T(d\mathbf v)=cT(\mathbf u)+dT(\mathbf v).$$

同样，反复应用 Additivity，再把每个标量提取出来，就得到以下一般性结论。

**Theorem — Preservation of Linear Combinations**

If $T$ is linear, then for any finite collection $\mathbf v_1,\ldots,\mathbf v_p$ in its domain and any scalars $c_1,\ldots,c_p$,

$$\boxed{T\left(\sum_{i=1}^p c_i\mathbf v_i\right)=\sum_{i=1}^p c_iT(\mathbf v_i).}$$

如果希望把“反复应用”写成严格证明，可以使用 Mathematical Induction：$p=1$ 时是 Homogeneity；若结论对 $p=k$ 成立，则将 $k+1$ 项分为前 $k$ 项与最后一项，使用 Additivity，再应用归纳假设和 Homogeneity，即得到 $p=k+1$ 的结论。

反过来，只要一个映射对任意 $c,d,\mathbf u,\mathbf v$ 都满足二项线性组合公式，它就一定线性：取 $c=d=1$ 可恢复 Additivity，取 $d=0$ 可恢复 Homogeneity。

## Why Every Matrix Transformation Is Linear

令 $T(\mathbf x)=A\mathbf x$，把矩阵的列写成 $\mathbf a_i$。那么

$$
\begin{aligned}
T(c\mathbf u+d\mathbf v)&=\sum_{i=1}^n(cu_i+dv_i)\mathbf a_i\\
&=c\sum_{i=1}^nu_i\mathbf a_i+d\sum_{i=1}^nv_i\mathbf a_i\\
&=cT(\mathbf u)+dT(\mathbf v).
\end{aligned}
$$

关键只在于实数的分配律和向量的加法、数乘。因此每一个矩阵变换都是线性的，无论矩阵是否为方阵、是否包含零列、是否有自由变量。

这也解释了为什么下面这种规则是线性的：

$$T(x,y)=\begin{pmatrix}2x+y\\x-y\end{pmatrix}=\begin{pmatrix}2&1\\1&-1\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}.$$

零变换 $Z(\mathbf x)=\mathbf 0$ 同样线性。它把所有输入压缩到原点，但不破坏任何线性组合关系。

## A Straight Line Is Not Enough

在一元函数中，$y=2x+3$ 的图像是一条直线，我们常称它为一次函数。但作为 $\mathbb R\to\mathbb R$ 的变换，它并不满足线性代数中的 Linearity：$T(0)=3\ne0$。

在二维中，平移 $S(x,y)=(x+2,y-5)$ 也不是 Linear Transformation，因为它把原点移到了 $(2,-5)$。

这类形式为 $A\mathbf x+\mathbf b$ 的映射称为 **Affine Transformation（仿射变换）**；当 $\mathbf b=\mathbf 0$ 时才是线性的。这一术语是帮助理解的补充，不需要额外的理论。

但是，固定原点是否就足够了？考虑

$$F(x,y)=\begin{pmatrix}x^2\\xy\end{pmatrix}.$$

它确实满足 $F(0,0)=\mathbf 0$，但取 $\mathbf u=(1,0)^T$，有

$$F(2\mathbf u)=(4,0)^T\ne(2,0)^T=2F(\mathbf u).$$

所以 $F$ 不是线性的。固定原点只是必要条件，并不是充分条件。

还有一种容易忽略的可能：满足一个定义条件，但不满足另一个。设 $G:\mathbb R^2\to\mathbb R$ 为

$$G(x,y)=\begin{cases}\dfrac{x^3}{x^2+y^2},&(x,y)\ne(0,0),\\0,&(x,y)=(0,0).\end{cases}$$

当 $c\ne0$ 且输入非零时，分子、分母分别乘上 $c^3,c^2$，于是 $G(c\mathbf u)=cG(\mathbf u)$；当 $c=0$ 或输入为零时结论也成立。但

$$G(1,0)+G(0,1)=1,\qquad G(1,1)=\frac12.$$

它保持数乘，却不保持加法。这解释了为什么定义需要同时检查两个条件。

## What Geometry Must Survive?

设一条直线由一个起点 $\mathbf a$ 和非零方向 $\mathbf v$ 描述：

$$L=\{\mathbf a+t\mathbf v:t\in\mathbb R\}.$$

如果 $T$ 线性，那么

$$T(L)=\{T(\mathbf a)+tT(\mathbf v):t\in\mathbb R\}.$$

若 $T(\mathbf v)\ne\mathbf 0$，输出仍是一条直线；否则整条直线被压缩为一个点。类似地，平面的两个生成方向变换后可能仍然无关，也可能相关或同时为零，所以平面可能变成平面、直线或点。

线性变换保持的是组合关系，不保证保持长度、夹角或者线性无关性。例如 $\mathbf e_1,\mathbf e_2$ 是无关的，但投影 $(x,y)\mapsto(x,0)$ 会把 $\mathbf e_2$ 变成零向量。

另一方面，原有的依赖关系必然被保留：若 $\sum c_i\mathbf v_i=\mathbf 0$ 且系数不全为零，则

$$\sum c_iT(\mathbf v_i)=T(\mathbf 0)=\mathbf 0.$$

一个 Linear Transformation 可以产生新的相关关系，却不可能让原有相关关系消失。

现在可以回到开头那个陌生的变换。正因为它保持所有线性组合，我们才有能力从少量基本输入预测整个空间的变化。下一步将把这一思想变成一个精确的矩阵构造方法。
