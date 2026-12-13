# Properties of Matrix Multiplication

矩阵乘法性质 · MTH028 / §2.1

**Node ID:** `mth028-matrix-product-laws`

**矩阵乘法描述操作的组合，而非单纯数值的相乘；因此有些实数乘法的习惯必须重新检验。**

实数的乘法有许多我们习以为常的规则：交换两个因数、约掉公共因数、把乘积等于零拆成某个因数等于零。

这些规则有多大程度依赖于“数”这个对象本身？当我们把因数换成矩阵，它们还剩下多少？

矩阵不是单纯的大小，而是对向量执行的操作。理解这一点之后，我们就能从操作的行为推断哪些代数规则应当成立，而不需要记一张充满例外的表。

## Which Laws Survive?

**Theorem — Properties of Matrix Multiplication**

Let $A\in\mathbb R^{m\times n}$, and let $B,C$ have sizes for which the indicated sums and products are defined. For every scalar $r$,

$$
\begin{aligned}
A(BC)&=(AB)C &&\text{(Associative Law)},\\
A(B+C)&=AB+AC &&\text{(Left Distributive Law)},\\
(B+C)A&=BA+CA &&\text{(Right Distributive Law)},\\
r(AB)&=(rA)B=A(rB) &&\text{(Compatibility with Scalar Multiplication)},\\
I_m A&=A=AI_n &&\text{(Identity Law)}.
\end{aligned}
$$

这里的各条等式独立理解尺寸条件，不要求同一组 $A,B,C$ 同时满足所有运算。

为什么 Associative Law 成立？设

$$A:m\times n,\quad B:n\times p,\quad C:p\times q.$$

把三者理解成连续的线性变换。无论先把 $B,C$ 合并，还是先把 $A,B$ 合并，真正执行的操作始终是

```text
R^q ─── C ───► R^p ─── B ───► R^n ─── A ───► R^m
```

括号改变的是我们如何分组计算，并没有改变执行顺序。

**Proof — Associativity**

写 $C=(\mathbf c_1,\ldots,\mathbf c_q)$。根据矩阵乘积的列定义，

$$A(BC)=\begin{pmatrix}A(B\mathbf c_1)&\cdots&A(B\mathbf c_q)\end{pmatrix},$$

而

$$(AB)C=\begin{pmatrix}(AB)\mathbf c_1&\cdots&(AB)\mathbf c_q\end{pmatrix}.$$

由变换复合的恒等式 $A(B\mathbf x)=(AB)\mathbf x$，对应列逐一相等，所以 $A(BC)=(AB)C$。$\square$

Distributive Laws 也不是偶然的。若 $B,C$ 尺寸相同，且 $A(B+C)$ 有定义，那么对于任意适当的输入 $\mathbf x$，

$$
\begin{aligned}
A((B+C)\mathbf x)&=A(B\mathbf x+C\mathbf x)\\
&=AB\mathbf x+AC\mathbf x.
\end{aligned}
$$

两个矩阵对所有输入的作用相同，特别是对每个标准基向量的作用相同，故矩阵相等。右分配律同理：$(B+C)(A\mathbf x)=B(A\mathbf x)+C(A\mathbf x)$。

标量规则来自线性性：$(rA)(B\mathbf x)=rA(B\mathbf x)=A(rB\mathbf x)$。

Identity Matrix 是什么也不改变的操作。对于 $A\in\mathbb R^{m\times n}$，右边的单位矩阵作用于输入，左边的单位矩阵作用于输出，分别需要 $I_n$ 与 $I_m$。当 $m\ne n$ 时，两侧的单位矩阵尺寸不同。

## Moving Parentheses Is Not Moving Factors

考虑

$$P=\begin{pmatrix}1&0\\0&0\end{pmatrix},\qquad R=\begin{pmatrix}0&-1\\1&0\end{pmatrix}.$$

$P$ 把向量投影到 $x$ 轴，$R$ 将向量逆时针旋转 90°。

$$PR=\begin{pmatrix}0&-1\\0&0\end{pmatrix},\qquad RP=\begin{pmatrix}0&0\\1&0\end{pmatrix}.$$

看同一个输入 $(1,0)^T$：先旋转再投影，结果是零向量；先投影再旋转，结果是 $(0,1)^T$。

所以 Matrix Multiplication 一般是 **Non-commutative** 的。即使两个乘积都存在，也不保证 $AB=BA$；若 $A$ 为 $3\times2$、$B$ 为 $2\times4$，则 $AB$ 存在而 $BA$ 根本没有定义。

当两个矩阵的两个乘积都有定义且 $AB=BA$ 时，称它们 **commute**。例如 $I_n$ 与所有 $n\times n$ 矩阵交换；同尺寸对角矩阵也彼此交换。

为什么这一点重要？试着展开一个看起来熟悉的式子。对同尺寸方阵，

$$\boxed{(A+B)^2=A^2+AB+BA+B^2.}$$

只有在 $AB=BA$ 时，中间两项才能合并为 $2AB$。类似地，

$$(A+B)(A-B)=A^2-B^2+BA-AB.$$

熟悉的平方公式不是矩阵代数中的普遍规则。它们隐藏了交换律这个前提。

## Where Did the Information Go?

继续研究投影矩阵 $P$。对任何 $y$，

$$P\begin{pmatrix}3\\y\end{pmatrix}=\begin{pmatrix}3\\0\end{pmatrix}.$$

它完全忽略第二坐标。不同的输入因此可能产生完全相同的输出。

现在把两个输入集合排成矩阵：

$$B=\begin{pmatrix}2&3\\4&5\end{pmatrix},\qquad C=\begin{pmatrix}2&3\\6&7\end{pmatrix}.$$

容易验证

$$PB=PC=\begin{pmatrix}2&3\\0&0\end{pmatrix},\qquad B\ne C.$$

这就解释了为什么 **Cancellation Law（消去律）** 对矩阵一般不成立。$PB=PC$ 只说明经过投影之后结果相同，不说明投影之前相同。

我们能够可靠推出的仅仅是

$$AB=AC\iff A(B-C)=0.$$

如果还知道 $A\mathbf x=\mathbf0$ 只有零解，那么可以真正消去左边的 $A$：$B-C$ 的每一列都被 $A$ 送到零，因此每一列只能是零。右消去则要考察右乘的作用；一般也不能任意进行。

消去律需要的不是因数“非零”，而是这个操作不能把相关的不同输入混为一谈。这正好联系到前面学过的 One-to-one Mappings。

## A Product of Two Nonzero Matrices Can Be Zero

取两个投影：

$$P=\begin{pmatrix}1&0\\0&0\end{pmatrix},\qquad Q=\begin{pmatrix}0&0\\0&1\end{pmatrix}.$$

$$PQ=\begin{pmatrix}0&0\\0&0\end{pmatrix},\qquad P\ne0,\ Q\ne0.$$

$Q$ 把整个平面压到 $y$ 轴，$P$ 再将 $y$ 轴上的每个向量变成零。于是两步都不是零变换，合起来却是零变换。

更一般地，若 $B=(\mathbf b_1,\ldots,\mathbf b_p)$，

$$AB=0\iff A\mathbf b_j=\mathbf0\quad(j=1,\ldots,p).$$

这说明 $B$ 的所有输出都落在被 $A$ 消除的那些方向上，而不是说明其中某一步必须毫无作用。

甚至同一个非零矩阵与自己相乘也可能为零。例如

$$N=\begin{pmatrix}0&1\\0&0\end{pmatrix},\qquad N^2=0.$$

第一次作用把 $(x,y)$ 变成 $(y,0)$，第二次将它变成零。

矩阵乘法保留了复合操作自然具有的结合律、分配律和单位律，却没有自动保留实数的交换律与消去律。以后遇到矩阵等式时，与其凭实数运算的习惯移动或约去因数，不如先问：这个变形是否保持了操作顺序？它是否假设了某种尚未证明的可逆性？
