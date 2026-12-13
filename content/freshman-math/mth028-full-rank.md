# Full Rank and Invertibility

*满秩与可逆性* · `mth028-full-rank`

**矩形矩阵的满秩意味着它达到了尺寸所允许的最大秩，但并不意味着它既能唯一恢复输入、又能生成全部输出。**

想象一台采用理想平行投影的相机，把三维位置 $(x,y,z)$ 记录为二维坐标 $(x,y)$。即使没有测量误差，我们也不能仅凭一个画面位置唯一确定对应的三维点：深度 $z$ 的变化完全没有被记录。

然而，这并不妨碍相机覆盖整个二维画面。

这里有两个不同的要求：输出能否唯一地确定输入？所有可能的输出能否被某个输入产生？

对于线性变换，它们分别对应 **One-to-One** 与 **Onto**。而 **Full Rank（满秩）** 告诉我们，一个矩阵是否已经达到了它在给定输入、输出维数下所能拥有的最大秩。

它不是“总能逆向恢复”的同义词。要判断究竟实现了哪一种能力，必须先看矩阵的形状。

## The Maximum Possible Rank

设 $A$ 为一个 $m\times n$ 矩阵，定义线性变换

$$T:\mathbb R^n\longrightarrow\mathbb R^m,\qquad T(\mathbf x)=A\mathbf x.$$

因为每个 Pivot Position 都占据不同的行与列，主元数不能超过行数，也不能超过列数。因此

$$\operatorname{rank}A\le\min(m,n).$$

这个上限只由矩阵形状决定，不需要查看任何元素。

**Definition — Full Rank**

An $m\times n$ matrix $A$ is said to have **full rank** if

$$\boxed{\operatorname{rank}A=\min\{m,n\}.}$$

例如，一个 $4\times2$ 矩阵最多有两个主元，一个 $2\times4$ 矩阵同样最多有两个主元。但它们代表的输入、输出空间完全不同，因此满秩意味着不同的事情。

## Full Column Rank — Every Input Can Be Distinguished

先考虑 $m\ge n$ 的情形，也就是行数不少于列数。

此时 $\min(m,n)=n$，所以满秩意味着 $\operatorname{rank}A=n$。矩阵的每一列都是 Pivot Column，故其列向量 Linearly Independent。

由 Rank-Nullity Theorem，

$$\dim(\operatorname{Nul}A)=n-\operatorname{rank}A=0.$$

因此

$$\operatorname{Nul}A=\{\mathbf0\}.$$

如果两个输入 $\mathbf x_1,\mathbf x_2$ 产生同一个输出，即 $A\mathbf x_1=A\mathbf x_2$，那么

$$A(\mathbf x_1-\mathbf x_2)=0.$$

由于零空间只含零向量，必有 $\mathbf x_1=\mathbf x_2$。

**Theorem — Full Column Rank Criterion**

For an $m\times n$ matrix $A$ with $m\ge n$, the following statements are equivalent:

$$\begin{aligned}
&A\text{ has full rank}\\
\iff{}&\operatorname{rank}A=n\\
\iff{}&\dim(\operatorname{Nul}A)=0\\
\iff{}&\operatorname{Nul}A=\{\mathbf0\}\\
\iff{}&T(\mathbf x)=A\mathbf x\text{ is one-to-one}.
\end{aligned}$$

反向同样成立：如果 $T$ 是 One-to-One，那么 $A\mathbf h=0=A\mathbf0$ 必然推出 $\mathbf h=0$。再由 Rank-Nullity 得出 Rank 为 $n$，从而满秩。

如果 $m>n$，此时 $\dim(\operatorname{Col}A)=n<m$，所以 Column Space 只是输出空间的一个真子空间。输出并非全部可达，但任何实际能够产生的输出，都对应唯一的输入。

### Example — Two Inputs, Three Measurements

$$A=\begin{pmatrix}1&0\\0&1\\1&1\end{pmatrix},\qquad A\begin{pmatrix}s\\t\end{pmatrix}=\begin{pmatrix}s\\t\\s+t\end{pmatrix}.$$

矩阵有两个主元，Rank 为 $2=\min(3,2)$，是 Full Column Rank。

只要输出真的来自这个变换，我们直接读取前两个分量就可以恢复 $s,t$。但是输出 $(1,2,10)^T$ 无法产生，因为第三个分量必须等于前两个的和，也就是 $3$。

它的作用可示意为：

```text
R² (input)       injective map         R³ (codomain)
(s,t)          ─────────────────→     (s,t,s+t)
                                      constrained to a plane
```

所以满列秩保证输入之间不发生混淆，但并不保证输出空间每一点都有原像。

## Full Row Rank — Every Output Can Be Reached

再考虑 $m\le n$ 的情形，也就是列数不少于行数。

此时 $\min(m,n)=m$，所以满秩意味着 $\operatorname{rank}A=m$。

根据 Rank 的定义，

$$\dim(\operatorname{Col}A)=m.$$

又因为 $\operatorname{Col}A$ 是 $\mathbb R^m$ 的子空间，维数与环境空间相同，因此必然等于 $\mathbb R^m$。（取列空间的一组基，它含 $m$ 个独立向量，由 Basis Theorem 也构成 $\mathbb R^m$ 的基。）

这意味着对每一个 $\mathbf b\in\mathbb R^m$，都有某个 $\mathbf x$ 满足 $A\mathbf x=\mathbf b$。

**Theorem — Full Row Rank Criterion**

For an $m\times n$ matrix $A$ with $m\le n$, the following statements are equivalent:

$$\begin{aligned}
&A\text{ has full rank}\\
\iff{}&\operatorname{rank}A=m\\
\iff{}&\dim(\operatorname{Col}A)=m\\
\iff{}&\operatorname{Col}A=\mathbb R^m\\
\iff{}&T(\mathbf x)=A\mathbf x\text{ is onto}.
\end{aligned}$$

若 $m<n$，Rank-Nullity 同时告诉我们 $\dim(\operatorname{Nul}A)=n-m>0$，因此不可能唯一恢复输入。

### Example — Three Inputs, Two Outputs

$$B=\begin{pmatrix}1&0&1\\0&1&1\end{pmatrix},\qquad B\begin{pmatrix}x\\y\\z\end{pmatrix}=\begin{pmatrix}x+z\\y+z\end{pmatrix}.$$

第一、第二列已经是 $\mathbb R^2$ 的标准基，所以 Rank 为 $2=\min(2,3)$，矩阵满秩。

任意目标输出 $(u,v)^T$ 都能由 $(u,v,0)^T$ 产生。但它也能由 $(u-1,v-1,1)^T$ 产生。事实上，全部输入为

$$\mathbf x=\begin{pmatrix}u\\v\\0\end{pmatrix}+t\begin{pmatrix}-1\\-1\\1\end{pmatrix},\qquad t\in\mathbb R.$$

它的作用可示意为：

```text
R³ (input)         surjective map        R² (codomain)
(u-t,v-t,t)      ─────────────────→      (u,v)
all t ∈ R                                every output reachable
```

这个矩阵已经在两维输出中达到最大 Rank，但仍然不可避免地丢失一个输入自由度。

## Why Square Matrices Are Special

把前面的两种情形放在一起：

| Matrix shape | Full rank means | One-to-One | Onto |
|---|---|---|---|
| $m>n$ (Tall) | Rank $=n$ | Yes | No |
| $m<n$ (Wide) | Rank $=m$ | No | Yes |
| $m=n$ (Square) | Rank $=n=m$ | Yes | Yes |

只有当 $m=n$ 时，Full Column Rank 与 Full Row Rank 是同一个条件。矩阵既不会隐藏输入方向，也不会遗漏输出方向。

此时对于每个 $\mathbf b\in\mathbb R^n$，方程 $A\mathbf x=\mathbf b$ 有且仅有一个解。我们可以将每个输出唯一地映射回原来的输入，于是得到逆变换。

为了说明这个逆变换确实可以写成矩阵形式，考虑 $\mathbb R^n$ 的标准基 $\mathbf e_1,\ldots,\mathbf e_n$。对每个 $\mathbf e_i$，取唯一解 $\mathbf u_i$，使得 $A\mathbf u_i=\mathbf e_i$。

将这些解按列组成 $U$：

$$U=\begin{pmatrix}\mathbf u_1&\cdots&\mathbf u_n\end{pmatrix}.$$

那么

$$AU=\begin{pmatrix}A\mathbf u_1&\cdots&A\mathbf u_n\end{pmatrix}=I_n.$$

另外，$A(UA-I_n)=AUA-A=0$。由于 $\operatorname{Nul}A=\{0\}$，$UA-I_n$ 的每一列必为零，故 $UA=I_n$。

因此 $U=A^{-1}$，$A$ 可逆。

## The Invertible Matrix Theorem — Dimension and Rank

**Theorem — Invertible Matrix Theorem (continued)**

Let $A$ be an $n\times n$ matrix. The following statements are equivalent:

- $A$ is invertible.
- The columns of $A$ form a basis for $\mathbb R^n$.
- $\operatorname{Col}A=\mathbb R^n$.
- $\dim(\operatorname{Col}A)=n$.
- $\operatorname{rank}A=n$.
- $\operatorname{Nul}A=\{\mathbf0\}$.
- $\dim(\operatorname{Nul}A)=0$.

这些不是需要逐条孤立记忆的新结论，而是同一结构的不同观察方式。

如果 $A$ 可逆，$A\mathbf x=0$ 两边左乘 $A^{-1}$ 就得到 $\mathbf x=0$。因此其 Nullity 为零，Rank 为 $n$，所有列都线性无关。再根据 Basis Theorem，这些列张成 $\mathbb R^n$，从而构成其一组基。

反过来，如果上述任何一条维数、秩或空间条件成立，便可推出 $\operatorname{rank}A=n$。根据上一节的构造，$A$ 可逆。这样整个等价关系就闭合了。

它还与前面学过的其他等价条件相连，例如 $A$ 行等价于 $I_n$、$A$ 有 $n$ 个主元位置、$A\mathbf x=0$ 只有零解，以及线性变换 $\mathbf x\mapsto A\mathbf x$ 为 One-to-One 和 Onto。

## A Nearly Identical Matrix Can Behave Differently

考虑只改变一个元素的矩阵族

$$C_t=\begin{pmatrix}1&2&1\\0&1&3\\1&3&t\end{pmatrix}.$$

通过 $R_3\leftarrow R_3-R_1$，然后 $R_3\leftarrow R_3-R_2$，得到

$$C_t\sim\begin{pmatrix}1&2&1\\0&1&3\\0&0&t-4\end{pmatrix}.$$

如果 $t\ne4$，第三列有主元，Rank 为 $3$，因此 $C_t$ 可逆。

如果 $t=4$，第三行变为零行，Rank 降到 $2$，Nullity 变成 $1$。令 $x_3=s$，则 $x_2=-3s$，$x_1=5s$，得到

$$\operatorname{Nul}C_4=\operatorname{Span}\{(5,-3,1)^T\}.$$

此时所有相差 $(5,-3,1)^T$ 的输入产生相同的输出。而且，第三行原本就是前两行的和，故输出必须满足 $b_3=b_1+b_2$。原来输入唯一性与输出可达性同时失去，这正是方阵不满秩的结构特征。

但 $t$ 只要不等于 $4$，即使非常接近 $4$，矩阵在精确数学意义下仍然可逆。实际数值计算中接近秩亏的矩阵可能很敏感；Full Rank 本身并不保证逆运算具有良好的数值稳定性。

## What Full Rank Does Not Promise

Full Rank 不是“所有矩阵都有逆”的保证。矩形矩阵即使满秩，也不能拥有通常意义下的双侧逆矩阵：若存在双侧逆，原线性变换必须同时 One-to-One 与 Onto，而维数不相等时这是不可能的。

满秩只是说明矩阵没有发生超出其形状限制的额外自由度损失。宽矩阵的输入自由度本来就多于输出自由度，满秩也不能消除这一限制；高矩阵的输出空间本来就更大，满秩也不能让所有输出变得可达。

当矩阵是方阵，这两个限制恰好相互吻合。此时，Rank、Basis、Column Space、Null Space 与 Invertibility 所描述的，是同一件事：线性变换能否完整且唯一地连接两个同维空间。
