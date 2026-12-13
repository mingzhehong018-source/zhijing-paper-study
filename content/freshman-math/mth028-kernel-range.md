# Kernel and Range

*核与值域 · `mth028-kernel-range`*

**Kernel 描述一个变换无法辨认的输入差异，Range 描述它能够产生的全部输出；两者共同揭示了变换的信息结构。**

前面我们认识了矩阵的 Null Space 与 Column Space。现在让我们暂时把矩阵中的数字全部隐藏，只观察它代表的映射：

$$
T:\mathbb R^n\longrightarrow\mathbb R^m.
$$

我们想知道两件事：这个映射能否区分不同的输入？它能否到达所有期望的输出？

这两个问题容易被混在一起。一个映射可以保留全部输入信息，却无法覆盖整个目标空间；也可以覆盖全部目标空间，却把许多不同输入混为一谈。

Kernel 和 Range 正是用来将这两个问题分开的概念。

## Definition — Kernel and Range

Let $T:\mathbb R^n\to\mathbb R^m$ be a linear transformation with standard matrix $A$, so that $T(\mathbf x)=A\mathbf x$.

The **kernel** of $T$ is the set of all vectors in the domain that are mapped to the zero vector:

$$
\boxed{\ker T=\{\mathbf u\in\mathbb R^n:T(\mathbf u)=\mathbf 0_m\}.}
$$

The **range** of $T$ is the set of all vectors in the codomain that are images of vectors in the domain:

$$
\boxed{\operatorname{range}T=\{T(\mathbf x):\mathbf x\in\mathbb R^n\}.}
$$

由于 $T(\mathbf x)=A\mathbf x$，立刻得到

$$
\ker T=\operatorname{Nul}A,\qquad
\operatorname{range}T=\operatorname{Col}A.
$$

所以，Kernel 与 Null Space 并不是两个不同的空间，Range 与 Column Space 也不是。它们分别是从 Linear Transformation 和 Matrix 两种角度给同一对象起的名字。

Kernel 是 Domain 的子空间；Range 是 Codomain 的子空间。注意，Codomain 是我们为映射指定的目标空间，而 Range 是映射实际上能够到达的那些向量。两者不一定相等。

## One Transformation, Two Spaces

考虑一个具体映射：

$$
T:\mathbb R^3\to\mathbb R^2,\qquad T(x,y,z)=(x+y,2x+2y).
$$

它的标准矩阵为

$$
A=\begin{pmatrix}1&1&0\\2&2&0\end{pmatrix}.
$$

先寻找 Kernel。要使输出为零，只需满足

$$
x+y=0.
$$

第二个输出为第一个的两倍，所以没有提供新约束；变量 $z$ 也没有受到任何限制。令 $y=s,z=t$，得到

$$
\ker T=\left\{\begin{pmatrix}-s\\s\\t\end{pmatrix}:s,t\in\mathbb R\right\}
=\operatorname{Span}\left\{\begin{pmatrix}-1\\1\\0\end{pmatrix},\begin{pmatrix}0\\0\\1\end{pmatrix}\right\}.
$$

再寻找 Range。因为 $x+y$ 可以取任意实数，令 $r=x+y$，所有可能的输出恰好是

$$
\operatorname{range}T=\left\{\begin{pmatrix}r\\2r\end{pmatrix}:r\in\mathbb R\right\}
=\operatorname{Span}\left\{\begin{pmatrix}1\\2\end{pmatrix}\right\}.
$$

这一次，Kernel 是三维输入空间中的一个平面，Range 是二维输出空间中的一条直线。

```text
Domain: R³                            Codomain: R²

  x+y=−1 的平面  ───── T ───────────→ (−1,−2)
  x+y= 0 的平面  ───── T ───────────→ ( 0, 0)  ← kernel 的像
  x+y= 1 的平面  ───── T ───────────→ ( 1, 2)
       ⋮                                  ⋮
  x+y= r 的平面  ───── T ───────────→ ( r,2r)
                                      range: y=2x
```

*示意：整个输入空间被分为一族平行平面。每一个平面上的所有输入共享同一个输出，而这些输出又组成一条直线。*

这个映射的输入和输出发生了两种不同的“压缩”。一方面，它无法区分同一平面中的不同输入；另一方面，它无法产生直线 $y=2x$ 之外的输出。Kernel 描述第一种现象，Range 描述第二种现象。

## Why the Kernel Detects Every Collision

如果我们只研究被映射为零的向量，会不会遗漏发生在非零输出处的信息丢失？

假设 $\mathbf u,\mathbf v$ 是两个输入，且

$$
T(\mathbf u)=T(\mathbf v).
$$

我们并不知道共同输出是什么。但由 Linearity，将两边相减可以得到

$$
T(\mathbf u-\mathbf v)=T(\mathbf u)-T(\mathbf v)=\mathbf 0.
$$

因此

$$
\mathbf u-\mathbf v\in\ker T.
$$

反过来，如果 $\mathbf u-\mathbf v\in\ker T$，那么上面的等式反向成立，得到 $T(\mathbf u)=T(\mathbf v)$。

所以

$$
\boxed{T(\mathbf u)=T(\mathbf v)\iff\mathbf u-\mathbf v\in\ker T.}
$$

不论两个输入在哪里发生“碰撞”，它们的差一定在 Kernel 中。我们甚至不需要逐个研究所有可能的输出：研究零输出对应的输入，就足以知道所有输出处的信息丢失方式。

这正是线性变换的特殊力量。一般非线性映射并不具有这个性质。

### Theorem — Kernel and One-to-One Transformations

A linear transformation $T:\mathbb R^n\to\mathbb R^m$ is one-to-one if and only if

$$
\ker T=\{\mathbf 0_n\}.
$$

**Proof.** 如果 $T$ 是 One-to-One，那么 $T(\mathbf u)=T(\mathbf 0)$ 意味着 $\mathbf u=\mathbf 0$。由于 $T(\mathbf 0)=\mathbf 0$，Kernel 中只能有零向量。

反过来，假设 $\ker T=\{\mathbf 0\}$，若 $T(\mathbf u)=T(\mathbf v)$，由刚才的结论，$\mathbf u-\mathbf v\in\ker T$，于是 $\mathbf u-\mathbf v=\mathbf 0$，即 $\mathbf u=\mathbf v$。因此 $T$ 是 One-to-One。$\square$

## The Range Detects Every Missing Output

Onto（满射）的定义本身就要求 Codomain 中的每个向量都至少有一个原像。因此对于线性变换，

$$
\boxed{T:\mathbb R^n\to\mathbb R^m\text{ is onto}\iff\operatorname{range}T=\mathbb R^m.}
$$

这里强调的是“至少一个”，并不要求原像唯一。如果 Kernel 中有非零向量，那么每一个可达输出都会有无穷多个原像：只需在一个已有原像上加上 Kernel 中同一个非零向量的任意实数倍。

如果 Kernel 只包含零向量，每个可达输出就只有一个原像。至于还有多少不可达输出，则取决于 Range。

## Two Independent Questions

下面比较四个线性变换。为了看清 One-to-One 与 Onto 的区别，我们刻意选取不同的 Domain 和 Codomain。

| Transformation | Kernel | Range | One-to-One? | Onto? |
|---|---|---|---|---|
| $T_1:\mathbb R^2\to\mathbb R^3$, $(x,y)\mapsto(x,y,0)$ | $\{\mathbf 0_2\}$ | $xy$-plane in $\mathbb R^3$ | Yes | No |
| $T_2:\mathbb R^3\to\mathbb R^2$, $(x,y,z)\mapsto(x,y)$ | $z$-axis | $\mathbb R^2$ | No | Yes |
| $T_3:\mathbb R^2\to\mathbb R^2$, $(x,y)\mapsto(2x,y)$ | $\{\mathbf 0_2\}$ | $\mathbb R^2$ | Yes | Yes |
| $T_4:\mathbb R^2\to\mathbb R^2$, $(x,y)\mapsto(x,0)$ | $y$-axis | $x$-axis | No | No |

$T_1$ 是一种 Embedding：虽然它只到达三维空间中的一个平面，但每个可达输出都能完整恢复输入。

$T_2$ 是一种 Projection：任何二维输出都可以实现，可是第三个输入分量完全消失了。例如 $(1,2,0)$ 与 $(1,2,100)$ 的输出相同。

这两个例子表明，One-to-One 和 Onto 在一般线性变换中并不等价。不过，当 Domain 和 Codomain 都为同一个 $\mathbb R^n$ 时，标准矩阵是方阵，根据 Invertible Matrix Theorem，二者确实等价。这是有条件的结论，不应直接推广到矩形矩阵。

还有一个更细微的区别：即使公式保持不变，Onto 也可能随 Codomain 的选择而变化。例如把 $T_1$ 的 Codomain 从 $\mathbb R^3$ 改成 $xy$-plane，那么它现在就是 Onto；Kernel 却仍然只有零向量。由此可见，判断一个映射时，公式与定义域、陪域都必须读完整。

## What We Can Know Without Recovering the Input

现在给你一个矩阵变换和一个目标输出 $\mathbf b$，我们其实可以在求解前先提出两个结构性问题：

- $\mathbf b\in\operatorname{range}T$ 吗？如果不在，就没有任何输入可以产生它。
- $\ker T=\{\mathbf 0\}$ 吗？如果不成立，那么只要 $\mathbf b$ 可以实现，就不可能唯一恢复其输入。

把这两个条件合在一起，方程 $T(\mathbf x)=\mathbf b$ 的解的存在性与唯一性就不再是孤立的计算结果，而是由两个空间共同决定的。

Kernel 说明变化在哪里消失，Range 说明变化能够到达哪里。下一步，我们会寻找能简洁描述这些空间的有限组向量——Basis。
