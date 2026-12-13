# Determinant Properties

*行列式运算性质* · `mth028-det-product-transpose`

把一张图像先沿水平方向拉伸两倍，再沿竖直方向拉伸三倍。原来面积为 1 的区域，最终面积为 6。

如果交换两次操作的顺序，这个面积倍率依然是 6。

更一般地，即使两个线性变换不满足交换律，最终得到的图形可能完全不同，它们对有向面积的总倍率却仍然相同。

这提示我们：虽然矩阵乘法本身可能相当复杂，行列式或许可以把它转化成简单的数值乘法。

## Transposition Does Not Change the Determinant

**Theorem — Determinant of a Transpose**

For every $n\times n$ matrix $A$,

$$\boxed{\det(A^T)=\det A.}$$

以二阶情形为例，

$$\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc=\begin{vmatrix}a&c\\b&d\end{vmatrix}.$$

这个等式可以推广到任意阶数。关键是 Cofactor Expansion 不偏爱行，也不偏爱列。

**Proof.** 一阶情形显然成立。假设所有 $(n-1)\times(n-1)$ 矩阵的行列式都在转置下保持不变。

对 $A^T$ 沿第一行展开。它的元素是 $a_{j1}$，而删去第一行、第 $j$ 列后得到的子矩阵，正好是 $A_{j1}$ 的转置。因此

$$\begin{aligned}
\det(A^T)
&=\sum_{j=1}^n(-1)^{1+j}a_{j1}\det((A_{j1})^T)\\
&=\sum_{j=1}^n(-1)^{j+1}a_{j1}\det A_{j1}\\
&=\det A.
\end{aligned}$$

最后一步就是沿原矩阵第一列的展开。根据 Mathematical Induction，结论对所有正整数 $n$ 成立。$\square$

### From Row Operations to Column Operations

$A$ 的一列对应 $A^T$ 的一行。对 $A$ 执行列操作，可以等价地先转置，再执行相应的行操作，最后转置回来。

而转置本身不影响行列式，因此之前的行变换规则全部适用于列变换：

| Column operation | Effect on the determinant |
|---|---|
| $C_i\leftarrow C_i+kC_j$，$i\ne j$ | Unchanged |
| $C_i\leftrightarrow C_j$，$i\ne j$ | Multiply by $-1$ |
| $C_i\leftarrow kC_i$ | Multiply by $k$ |

这里 $C_i$ 表示第 $i$ 列，不是 Cofactor 的记号 $C_{ij}$。

这意味着我们不必只通过行消元创造零。如果相邻两列之间存在更简单的关系，直接进行列变换也完全合法。不过，列变换通常会改变 $A\mathbf x=\mathbf b$ 在原变量下的解，不能把计算行列式的自由直接套用到求解线性方程组上。

## The Determinant of a Product

**Theorem — Determinant of a Matrix Product**

If $A$ and $B$ are $n\times n$ matrices, then

$$\boxed{\det(AB)=\det A\det B.}$$

这个等式真正有趣的地方在于：$AB$ 的每个元素都涉及求和，但计算其行列式时，这些复杂的内部关系最终能够被两个数值的乘积所概括。

从线性变换的角度，$AB\mathbf x$ 表示先执行 $B$，再执行 $A$：

```text
Input space ── B ──> Intermediate space ── A ──> Output space
              det B                       det A
              |________ overall: det A · det B ________|
```

在几何解释中，各阶段的有向体积倍率相乘。不过，这里不依赖高维体积理论来证明结论，而是从我们已经建立的行变换规则出发。

### Proof — Break a Transformation into Elementary Steps

**Step 1.** Let $E$ be an elementary matrix.

左乘 $E$ 相当于对矩阵执行一次 Elementary Row Operation。由于 $E$ 本身是对 $I_n$ 执行同样的操作得到的，而 $\det I_n=1$，所以 $\det E$ 恰好等于那次操作使行列式发生变化的倍率。

因此对任意 $n\times n$ 矩阵 $M$，

$$\det(EM)=\det E\det M.$$

**Step 2.** Suppose $A$ is invertible.

可逆矩阵可以表示为有限个 Elementary Matrices 的乘积，因为它可以通过行变换化为 $I_n$，而每次操作的逆操作仍是初等行变换。

写成

$$A=E_pE_{p-1}\cdots E_1.$$

对 $AB$ 反复应用 Step 1：

$$\begin{aligned}
\det(AB)&=\det(E_p\cdots E_1B)\\
&=\det E_p\cdots\det E_1\det B.
\end{aligned}$$

把相同的过程应用于 $A=E_p\cdots E_1I_n$，得到

$$\det A=\det E_p\cdots\det E_1.$$

于是 $\det(AB)=\det A\det B$。这里并没有循环使用一般的乘积定理，我们每一步只使用已经证明的 Elementary Matrix 情形。

**Step 3.** Suppose $A$ is singular.

如果 $A$ 不可逆，则 $\det A=0$，而且 $\operatorname{Col}A\ne\mathbb R^n$。

对于任何 $\mathbf x$，$AB\mathbf x=A(B\mathbf x)$ 都属于 $\operatorname{Col}A$，故

$$\operatorname{Col}(AB)\subseteq\operatorname{Col}A\ne\mathbb R^n.$$

所以 $AB$ 也不可逆，$\det(AB)=0$。于是

$$\det(AB)=0=\det A\det B.$$

可逆和不可逆两种情况覆盖所有方阵，定理成立。$\square$

## Why Order Disappears at the Determinant Level

矩阵通常不满足 $AB=BA$。但数值乘法满足交换律，因此

$$\det(AB)=\det A\det B=\det B\det A=\det(BA).$$

例如取讲义中的矩阵

$$A=\begin{pmatrix}6&1\\3&2\end{pmatrix},\qquad B=\begin{pmatrix}4&3\\1&2\end{pmatrix}.$$

可以计算

$$AB=\begin{pmatrix}25&20\\14&13\end{pmatrix},\qquad BA=\begin{pmatrix}33&10\\12&5\end{pmatrix}.$$

这两个矩阵不同，但

$$\det(AB)=325-280=45,$$

$$\det(BA)=165-120=45.$$

而 $\det A=9,\det B=5$，所以两次计算本来都可以直接化成 $9\cdot5=45$。

重要的是：相等的行列式不意味着相等的矩阵，更不意味着两个线性变换会将每个向量映射到相同的位置。

## Consequences — Powers, Inverses and Products

**Corollary — Determinants of Powers**

For every square matrix $A$ and positive integer $k$,

$$\det(A^k)=(\det A)^k.$$

这是乘积定理反复应用的结果。当 $k=0$ 时，$A^0=I_n$，行列式为 1；若 $A$ 可逆，则该公式也适用于负整数 $k$。

**Corollary — Determinant of an Inverse**

If $A$ is invertible, then

$$\boxed{\det(A^{-1})=\frac1{\det A}.}$$

证明来自 $AA^{-1}=I_n$：

$$\det A\det(A^{-1})=1.$$

逆变换必须抵消原变换的有向体积倍率，所以行列式取倒数也符合几何直觉。

**Corollary — Invertibility of a Product**

For square matrices $A$ and $B$ of the same size, $AB$ is invertible if and only if both $A$ and $B$ are invertible.

$$\begin{aligned}
AB\text{ invertible}
&\iff\det(AB)\ne0\\
&\iff\det A\det B\ne0\\
&\iff\det A\ne0\text{ and }\det B\ne0.
\end{aligned}$$

一旦某一阶段丢失了独立方向，另一阶段就不能通过同维线性变换把丢失的信息恢复回来。

## The Same Transformation in Different Coordinates

设 $P$ 是可逆矩阵，考察 $PAP^{-1}$。

从右到左阅读，它表示先执行 $P^{-1}$，再执行 $A$，最后执行 $P$。前后的两个变换互为逆变换。

利用乘积定理，

$$\begin{aligned}
\det(PAP^{-1})&=\det P\det A\det(P^{-1})\\
&=\det P\det A\frac1{\det P}\\
&=\boxed{\det A}.
\end{aligned}$$

因此，相似矩阵（Similar Matrices）具有相同的行列式。特别是，当同一个线性变换使用不同的 Basis 表示时，矩阵元素可能改变，但行列式不会改变。

这解释了行列式为什么不只是关于某张数字表的运算：它能够反映线性变换本身的一项性质，而不依赖于所选择的基。

注意，反向结论不成立。$I_2$ 与 $\operatorname{diag}(2,1/2)$ 行列式同为 1，却不可能相似，因为对任何可逆 $P$ 都有 $PI_2P^{-1}=I_2$。

## A Constraint Hidden in a Matrix Equation

设实方阵 $U$ 满足

$$U^TU=I_n.$$

即 $U$ 是 Orthogonal Matrix。我们不必知道它的具体元素，也能确定其行列式只能取两个值。

$$1=\det(U^TU)=\det(U^T)\det U=(\det U)^2.$$

因此

$$\boxed{\det U=\pm1.}$$

这意味着正交变换不会改变体积的大小。正号与负号的区别在于是否保留方向，例如二维旋转的行列式为 1，关于坐标轴的反射的行列式为 $-1$。

## Example — Exploit the Structure Before Calculating

设 $J$ 是每个元素都为 1 的 $n\times n$ 矩阵，且 $n\ge2$。计算

$$A=bI_n+aJ=\begin{pmatrix}a+b&a&\cdots&a\\a&a+b&\cdots&a\\\vdots&\vdots&\ddots&\vdots\\a&a&\cdots&a+b\end{pmatrix}$$

的行列式。

直接展开会产生大量重复的项。我们可以从矩阵的结构中找到更简单的方向：每一列的元素之和都是 $na+b$。

把第二行至第 $n$ 行逐一加到第一行，行列式不变。第一行的所有元素现在都等于 $na+b$。

利用单行 Scaling 的性质提取这个因子（该等式对因子为零的情形也成立）：

$$\det A=(na+b)\begin{vmatrix}1&1&\cdots&1\\a&a+b&\cdots&a\\\vdots&\vdots&\ddots&\vdots\\a&a&\cdots&a+b\end{vmatrix}.$$

接下来，从每一条下方的行中减去第一行的 $a$ 倍：

$$\det A=(na+b)\begin{vmatrix}1&1&\cdots&1\\0&b&\cdots&0\\\vdots&\vdots&\ddots&\vdots\\0&0&\cdots&b\end{vmatrix}.$$

此时矩阵为上三角形，故

$$\boxed{\det(bI_n+aJ)=b^{n-1}(b+na).}$$

例如 $n=3,a=2,b=1$，矩阵的对角元素为 3、其他元素为 2，行列式是 7。

这个公式的两个因子也提供了有意义的信息：当 $b=0$ 时所有列相同，矩阵不可逆；当 $b+na=0$ 时，每一行元素之和为零，向量 $(1,\ldots,1)^T$ 被映射为零，矩阵同样不可逆。

## Know Which Algebra Survives

| Operation | Determinant rule |
|---|---|
| Transpose | $\det(A^T)=\det A$ |
| Product | $\det(AB)=\det A\det B$ |
| Scalar multiplication | $\det(cA)=c^n\det A$ |
| Inverse | $\det(A^{-1})=1/\det A$ if $A$ is invertible |
| Sum | In general, $\det(A+B)\ne\det A+\det B$ |

最后一条特别值得思考：行列式为什么能把矩阵乘法变成普通乘法，却不能把矩阵加法变成普通加法？例如 $\det(I_2+I_2)=4$，而 $\det I_2+\det I_2=2$。

接下来，我们将区分矩阵整体的线性与行列式真正具备的 Multilinearity。
