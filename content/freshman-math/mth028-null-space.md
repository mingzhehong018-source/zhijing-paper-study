# Null Space

*零空间 · `mth028-null-space`*

**Null Space 记录的不是一个矩阵输出了什么，而是它无法感知哪些输入变化。**

假设你计划了一次三段式步行路线，三个连续路段的长度（单位：公里）分别为 $x_1,x_2,x_3$。整理行程时，你发现自己只保留了两条记录：前两段一共走了多少公里，以及后两段一共走了多少公里。每段的独立记录已经找不到了。

即使这两个合计完全准确，能否还原三个路段各自的长度？为了研究丢失了什么信息，把这套观测规则写成矩阵：

$$
A=\begin{pmatrix}1&1&0\\0&1&1\end{pmatrix},\qquad
A\mathbf x=\begin{pmatrix}x_1+x_2\\x_2+x_3\end{pmatrix}.
$$

现在，两组完全不同的输入

$$
\mathbf x=\begin{pmatrix}2\\3\\4\end{pmatrix},\qquad
\mathbf y=\begin{pmatrix}1\\4\\3\end{pmatrix}
$$

却给出了相同的观测结果：

$$
A\mathbf x=A\mathbf y=\begin{pmatrix}5\\7\end{pmatrix}.
$$

矩阵没有改变，我们也没有引入测量误差。为什么还是无法区分它们？

仔细比较两组输入，变化量为

$$
\mathbf y-\mathbf x=\begin{pmatrix}-1\\1\\-1\end{pmatrix}.
$$

第一、第三个数分别减去 1，中间的数增加 1。这种变化恰好在两种观测中同时抵消：

$$
A(\mathbf y-\mathbf x)=\begin{pmatrix}-1+1\\1-1\end{pmatrix}=\mathbf 0.
$$

这提示了一个更一般的研究方向：如果希望知道矩阵丢失了哪些输入信息，我们应该寻找所有能够让输出变成零的向量。

## Definition — Null Space

The **null space** of an $m\times n$ matrix $A$, denoted by $\operatorname{Nul}A$, is the solution set of the homogeneous equation $A\mathbf x=\mathbf 0$:

$$
\boxed{\operatorname{Nul}A=\{\mathbf x\in\mathbb R^n:A\mathbf x=\mathbf 0_m\}.}
$$

这里的 $\mathbf 0_m$ 是 $m$ 分量的零向量。注意 Null Space 的成员是输入向量 $\mathbf x$，具有 $n$ 个分量，而不是输出的 $m$ 分量。

以刚才的矩阵为例，寻找 Null Space，就是求解

$$
\begin{cases}x_1+x_2=0,\\x_2+x_3=0.\end{cases}
$$

两条约束要求

$$
x_1=-x_2,\qquad x_3=-x_2.
$$

但没有任何条件规定 $x_2$ 必须是某个特定数值。因此，可以令 $x_2=t\in\mathbb R$，得到所有解：

$$
\mathbf x=\begin{pmatrix}-t\\t\\-t\end{pmatrix}=t\begin{pmatrix}-1\\1\\-1\end{pmatrix}.
$$

所以

$$
\operatorname{Nul}A=\operatorname{Span}\left\{\begin{pmatrix}-1\\1\\-1\end{pmatrix}\right\}.
$$

在三维输入空间里，它是一条经过原点的直线。在这条直线上的任何向量，都被矩阵映射为二维零向量。

```text
输入 R³                                  输出 R²
      t(-1,1,-1) ────────── A ──────────→ (0,0)
       t ∈ R
      一整条直线                           一个点
```

这不是说原向量本身等于零，而是说矩阵的观测方式无法识别沿这个方向发生的变化。回到行程例子，负的坐标表示某一段路程减少，并不表示真实路程为负；只有变化后的三个长度仍然非负时，才是一条合法的实际路线。零空间本身研究的是所有实数变化量的线性结构。

## Why Zero Solutions Form a Space

Null Space 是通过一个方程定义的集合，乍看起来与 Subspace 的三个条件并无直接联系。但是线性运算为两者搭起了一座桥。

**Theorem — Null Space Is a Subspace**

The null space of an $m\times n$ matrix $A$ is a subspace of $\mathbb R^n$. Equivalently, the solution set of any homogeneous system of $m$ linear equations in $n$ unknowns is a subspace of $\mathbb R^n$.

**Proof.** 首先，$A\mathbf 0_n=\mathbf 0_m$，因此 $\mathbf 0_n\in\operatorname{Nul}A$。

任取 $\mathbf u,\mathbf v\in\operatorname{Nul}A$，那么

$$
A\mathbf u=A\mathbf v=\mathbf 0_m.
$$

矩阵乘法满足对向量加法的分配律：

$$
A(\mathbf u+\mathbf v)=A\mathbf u+A\mathbf v=\mathbf 0_m.
$$

因此 $\mathbf u+\mathbf v\in\operatorname{Nul}A$。

再任取实数 $c$，由数乘相容性得到

$$
A(c\mathbf u)=c(A\mathbf u)=c\mathbf 0_m=\mathbf 0_m.
$$

因此 $c\mathbf u\in\operatorname{Nul}A$。三个条件均满足，结论成立。$\square$

这份证明的关键并不是 $A$ 的具体元素，而是矩阵乘法的 Linearity。只要两种输入变化都不可见，它们的任意线性组合也不可见。

## From an Implicit Condition to Actual Directions

定义 $\operatorname{Nul}A=\{\mathbf x:A\mathbf x=\mathbf 0\}$ 告诉我们如何判断某个向量是否属于它，但还没有直接告诉我们它包含哪些向量。

例如，考虑

$$
B=\begin{pmatrix}1&2&-1&3\\2&4&1&1\end{pmatrix}.
$$

我们要找到整个 $\operatorname{Nul}B$，而不是仅仅找到几个能够使输出为零的向量。

对齐次方程组的增广矩阵进行 Row Reduction：

$$
\left[\begin{array}{rrrr|r}1&2&-1&3&0\\2&4&1&1&0\end{array}\right]
\xrightarrow{R_2-2R_1}
\left[\begin{array}{rrrr|r}1&2&-1&3&0\\0&0&3&-5&0\end{array}\right]
$$

$$
\sim\left[\begin{array}{rrrr|r}1&2&0&4/3&0\\0&0&1&-5/3&0\end{array}\right].
$$

Pivot Variables 为 $x_1,x_3$，Free Variables 为 $x_2,x_4$。令 $x_2=s$、$x_4=t$，则

$$
x_1=-2s-\frac43t,\qquad x_3=\frac53t.
$$

于是整个解集为

$$
\mathbf x=s\begin{pmatrix}-2\\1\\0\\0\end{pmatrix}
+t\begin{pmatrix}-4/3\\0\\5/3\\1\end{pmatrix},\qquad s,t\in\mathbb R.
$$

即

$$
\operatorname{Nul}B=\operatorname{Span}\left\{\begin{pmatrix}-2\\1\\0\\0\end{pmatrix},\begin{pmatrix}-4/3\\0\\5/3\\1\end{pmatrix}\right\}.
$$

两个参数分别控制不同的输入变化。为了检查计算，可以将两个生成向量分别乘以 $B$，确认均得到 $\mathbf 0_2$。

但是，仅验证这两个向量属于 Null Space 并不足以证明它们生成整个 Null Space。真正保证完整性的是上面的 Row Reduction：行变换保持方程组解集不变，参数表达式包含且仅包含所有解。

这个区别值得记住：找出某个空间中的几个成员，与找出足以描述整个空间的方向，是不同的任务。

## Why the Right-Hand Side Must Be Zero

回到最初的观测矩阵 $A$。如果给定输出 $(5,7)^T$，我们需要求解的是

$$
A\mathbf x=\begin{pmatrix}5\\7\end{pmatrix}.
$$

我们已经知道一个 Particular Solution：$\mathbf x_p=(2,3,4)^T$。

如果 $\mathbf h\in\operatorname{Nul}A$，那么

$$
A(\mathbf x_p+\mathbf h)=A\mathbf x_p+A\mathbf h=\begin{pmatrix}5\\7\end{pmatrix}.
$$

另一方面，如果 $\mathbf x$ 是任意一个解，那么

$$
A(\mathbf x-\mathbf x_p)=A\mathbf x-A\mathbf x_p=\mathbf 0.
$$

因此 $\mathbf x-\mathbf x_p\in\operatorname{Nul}A$。这两个方向共同证明：

$$
\boxed{\{\mathbf x:A\mathbf x=\mathbf b\}=\mathbf x_p+\operatorname{Nul}A}
$$

其中前提是 $A\mathbf x=\mathbf b$ 有解，$\mathbf x_p$ 是其中任意一个解。右侧表示所有 $\mathbf x_p+\mathbf h$（$\mathbf h\in\operatorname{Nul}A$）组成的集合。

```text
同一个不可见方向 h

Nul A:           ·──────O──────·          A x = 0
                        ↘ 平移 xₚ
解集 S:          ·──────xₚ─────·          A x = b
```

*概念示意：若 Null Space 是一条直线，非齐次方程的非空解集就是它的一条平移直线。*

所以 Nonhomogeneous System 的解集未必是子空间。如果 $\mathbf b\ne\mathbf 0$，零向量不可能是它的解；如果方程不相容，则解集为空，也不是子空间。

但不论选择哪一个特解，只要方程相容，解集的自由变化方向都由同一个 Null Space 控制。

## The Space That Cannot Be Seen

Null Space 永远不为空，因为至少包含零向量。最小的情形是 $\operatorname{Nul}A=\{\mathbf 0\}$，这意味着两个不同输入不可能给出同一个输出：若 $A\mathbf x=A\mathbf y$，则 $A(\mathbf x-\mathbf y)=\mathbf 0$，从而 $\mathbf x=\mathbf y$。

最大的情形是 $\operatorname{Nul}A=\mathbb R^n$，此时每个输入都被映射为零，所以 $A$ 必须是零矩阵（将各个标准单位向量代入即可看出每一列为零）。

在这两个极端之间，Null Space 精确描述了矩阵所忽略的输入差异。

但即使我们已经知道哪些输入变化无法被识别，仍然不知道矩阵究竟能产生哪些输出。那是 Column Space 要回答的问题。
