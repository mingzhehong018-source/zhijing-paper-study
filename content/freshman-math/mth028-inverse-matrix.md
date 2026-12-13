# The Inverse of a Matrix

逆矩阵 · MTH028 / §2.2

**Node ID:** `mth028-inverse-matrix`

在音频制作中，一个简单的立体声编码方法，是不直接保存左、右两个声道的数值，而改为保存它们的平均值与半差：

$$m=\frac{l+r}{2},\qquad d=\frac{l-r}{2}.$$

假设某一时刻左、右声道的采样值分别为 $8$ 和 $2$，编码之后只需要记录 $5$ 和 $3$。

那么，是否能够仅凭这两个新数值，精确还原原始声道？

可以。将两式相加与相减，分别得到 $l=m+d$ 与 $r=m-d$。因此 $(5,3)$ 能够恢复为 $(8,2)$。

但如果编码时只保留平均值 $5$，丢掉差值，情况就不同了。$(8,2)$、$(6,4)$、$(5,5)$ 都具有相同的平均值。仅凭平均值无法判断原来是哪一种。

**一个变换能否被撤销，取决于变换后的信息是否足以唯一确定变换前的对象。**

矩阵的逆，正是用来描述这种可恢复性的数学概念。

## What Should an Undo Operation Do?

前面学过，矩阵乘积表示连续执行两个 Linear Transformations。

在声道编码模型中，记

$$A=\frac12\begin{pmatrix}1&1\\1&-1\end{pmatrix},\qquad C=\begin{pmatrix}1&1\\1&-1\end{pmatrix}.$$

$A$ 描述编码，$C$ 描述解码。直接计算：

$$CA=\frac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}1&1\\1&-1\end{pmatrix}=\begin{pmatrix}1&0\\0&1\end{pmatrix}=I_2.$$

因此，对任意原始声道向量 $\mathbf x$，先编码再解码，

$$C(A\mathbf x)=CA\mathbf x=\mathbf x.$$

但我们还可以提出反方向的要求：从任意一组编码数据 $\mathbf y$ 出发，先解码，再编码，也应该回到 $\mathbf y$。这里同样有

$$AC=I_2.$$

```text
Original x ──── A ────► Encoded y
           ◄──── C ────

C A x = x              A C y = y
```

这两个等式分别规定了两个方向上的恢复行为。矩阵乘法没有普遍的交换律，所以不能仅仅因为 $CA=I$，就不加理由地交换两个矩阵的次序。

## Definition — Invertible Matrix

A square matrix $A\in\mathbb R^{n\times n}$ is **invertible** if there exists a matrix $C\in\mathbb R^{n\times n}$ such that

$$\boxed{CA=I_n\quad\text{and}\quad AC=I_n.}$$

Such a matrix $C$ is called an **inverse** of $A$.

An invertible square matrix is also called **nonsingular**. A square matrix that is not invertible is called **singular**.

定义中的单位矩阵扮演了实数乘法中数字 $1$ 的角色。对非零实数 $a$，$a^{-1}$ 满足 $aa^{-1}=a^{-1}a=1$；对于矩阵，我们用 Identity Matrix 取代数字 $1$。

不同的是，非零实数必有倒数，而非零方阵未必有逆矩阵。此外，本课程所说的 Inverse Matrix 是普通的双侧逆，不是把矩阵里的每一个非零元素取倒数，也不是一般意义下的矩阵除法。

## Why Is the Inverse Unique?

如果一个矩阵存在两种不同的恢复方式，并且两种方式都对所有输入、输出有效，它们真的能够不同吗？

**Theorem — Uniqueness of the Inverse**

If a square matrix $A$ is invertible, then its inverse is unique.

**Proof.** Suppose $B$ and $C$ are both inverses of $A$.

于是 $BA=AB=I_n$，并且 $CA=AC=I_n$。我们希望证明 $B=C$，但并不需要逐个比较它们的元素。

在 $B$ 的右边乘上单位矩阵，将单位矩阵写成 $AC$：

$$\begin{aligned}
B&=BI_n\\
&=B(AC)\\
&=(BA)C\\
&=I_nC\\
&=C.
\end{aligned}$$

所以逆矩阵唯一。$\square$

这个证明的巧妙之处在于，$B$ 的左逆性质和 $C$ 的右逆性质通过同一个三因子乘积 $BAC$ 被连接起来。改变括号就能够分别得到 $B$ 与 $C$，并没有使用交换律。

唯一性使我们能够使用确定的记号：

$$\boxed{A^{-1}=C,\qquad AA^{-1}=A^{-1}A=I_n.}$$

## Detecting an Irreversible Transformation

不是每一个非零矩阵都能被撤销。考虑前面学过的 Projection：

$$P=\begin{pmatrix}1&0\\0&0\end{pmatrix}.$$

$P(x,y)^T=(x,0)^T$。例如 $(3,1)$ 和 $(3,9)$ 都被变成 $(3,0)$。

假设存在某个 $P^{-1}$。那么对上述两个不同的输入分别应用 $P^{-1}P$，我们应当恢复两个原始向量。但 $P$ 的输出完全相同，$P^{-1}$ 对相同输入只能给出相同结果。这是不可能的。

一般地，如果存在非零向量 $\mathbf v$，使得 $A\mathbf v=\mathbf0$，那么 $A$ 不可能可逆。否则，

$$\mathbf v=I_n\mathbf v=A^{-1}A\mathbf v=A^{-1}\mathbf0=\mathbf0,$$

与 $\mathbf v\ne\mathbf0$ 矛盾。

这提供了一个很实用的不可逆判据：**找到一个被矩阵消除的非零方向，就足以证明矩阵没有逆。**

还可以从另一个方向验证投影的不可逆性。设任意 $2\times2$ 矩阵 $M=\begin{pmatrix}a&b\\c&d\end{pmatrix}$，则

$$PM=\begin{pmatrix}a&b\\0&0\end{pmatrix}\ne I_2.$$

无论如何选择 $M$，第二行始终为零；因此 $PM=I_2$ 这个要求根本无法满足。零矩阵同样不可逆，因为 $0M=M0=0\ne I_n$（$n\ge1$）。

从变换的角度看，可逆矩阵必须同时满足两个性质：

- **One-to-one：** 不同输入不能产生相同输出，否则无法唯一恢复原始输入。
- **Onto：** 每个目标空间中的向量都必须可以由原矩阵产生，否则反方向的恢复无法对所有目标向量成立。

若 $A$ 可逆，这两点可直接证明：$A\mathbf u=A\mathbf v$ 时左乘 $A^{-1}$ 得 $\mathbf u=\mathbf v$；而对任意 $\mathbf b$，取 $\mathbf x=A^{-1}\mathbf b$ 就有 $A\mathbf x=\mathbf b$。关于方阵的完整等价判据，后面将在 Invertible Matrix Theorem 中建立。

## Verifying an Inverse

给定

$$A=\begin{pmatrix}2&5\\-3&-7\end{pmatrix},\qquad C=\begin{pmatrix}-7&-5\\3&2\end{pmatrix}.$$

我们还没有学会一般的求逆算法，但已经可以检验 $C$ 是否真是 $A$ 的逆。

$$AC=\begin{pmatrix}-14+15&-10+10\\21-21&15-14\end{pmatrix}=I_2,$$

$$CA=\begin{pmatrix}-14+15&-35+35\\6-6&15-14\end{pmatrix}=I_2.$$

两个条件都成立，因此

$$A^{-1}=\begin{pmatrix}-7&-5\\3&2\end{pmatrix}.$$

注意：这个验证告诉我们候选逆矩阵是正确的，却还没有告诉我们怎样从 $A$ 主动找到它。

## How Could We Find the Inverse?

不妨从定义出发。设 $A$ 是 $n\times n$ 方阵，未知逆矩阵为

$$C=\begin{pmatrix}\mathbf c_1&\cdots&\mathbf c_n\end{pmatrix}.$$

由 $AC=I_n$ 与矩阵乘法的列定义，

$$A\mathbf c_1=\mathbf e_1,\quad A\mathbf c_2=\mathbf e_2,\quad\ldots,\quad A\mathbf c_n=\mathbf e_n.$$

每一列实际上都在回答一个问题：什么输入经过 $A$ 之后，恰好变成某个标准基向量？

这为寻找逆矩阵提供了一个起点。我们可以利用已有的 Linear Systems 知识逐列寻找候选矩阵，再检查双侧逆条件。但逐列独立求解往往会重复许多相同的运算。

接下来的二阶矩阵求逆公式与一般的增广矩阵算法，都会利用这一结构，寻找更简洁的求逆方式。

逆矩阵不是任何矩阵都拥有的另一个表格，而是原矩阵所描述的变换确实能够被完整撤销时，才存在的那个唯一恢复操作。
