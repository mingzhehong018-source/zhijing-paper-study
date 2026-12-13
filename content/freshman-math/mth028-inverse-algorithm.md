# Algorithm for Finding an Inverse

增广矩阵求逆 · MTH028 / §2.2

**Node ID:** `mth028-inverse-algorithm`

**求逆矩阵可以看成记录一连串撤销原变换的操作：把原矩阵消成单位矩阵的同时，让另一个单位矩阵保存这些操作。**

我们已经知道怎样通过 Row Reduction 解方程组，也知道二阶矩阵有专门的求逆公式。但面对三阶、四阶甚至更高阶的矩阵，如果不借助某个尚未学习的公式，究竟怎样找到它的逆？

有一个特别漂亮的办法：不必直接计算逆矩阵，只需要把原矩阵变成单位矩阵，并且让另一个单位矩阵经历完全相同的过程。

$$[A\mid I_n]\quad\longrightarrow\quad[I_n\mid A^{-1}].$$

为什么右边最终出现的恰好是 $A^{-1}$？这个现象背后，其实藏着两条通往同一算法的思路。

## The Identity Matrix as a Record of Elimination

假设我们通过三次初等行操作把方阵 $A$ 化成 $I_n$。把每次操作表示为一个 Elementary Matrix，依次记作 $E_1,E_2,E_3$，就有

$$E_3E_2E_1A=I_n.$$

令 $P=E_3E_2E_1$。因为每一个初等矩阵都可逆，它们的乘积也可逆，所以

$$PA=I_n\quad\Longrightarrow\quad A=P^{-1}.$$

于是 $A$ 可逆，并且

$$\boxed{A^{-1}=P=E_3E_2E_1.}$$

这告诉我们，求逆实际上是在寻找一连串能够撤销 $A$ 的操作。

但真的有必要写下三个初等矩阵，再进行两次矩阵乘法吗？注意到

$$E_3E_2E_1I_n=E_3E_2E_1=A^{-1}.$$

我们可以从 $I_n$ 出发，直接执行同样的行操作。这样就能在化简 $A$ 的同时积累操作的总效果。

```text
         同一组行操作（每次作用于整行）
左侧 A    ── E₁ ──▶ E₁A  ── E₂ ──▶ E₂E₁A  ── E₃ ──▶ I
右侧 I    ── E₁ ──▶ E₁   ── E₂ ──▶ E₂E₁   ── E₃ ──▶ A⁻¹
```

这就是为什么增广矩阵右边放的是单位矩阵：它是整个消元过程最干净的记录起点。

## When Is This Possible?

**Theorem — Row Equivalence and Invertibility**

An $n\times n$ matrix $A$ is invertible if and only if $A$ is row equivalent to the identity matrix $I_n$. In that case, any sequence of elementary row operations that reduces $A$ to $I_n$ also transforms $I_n$ into $A^{-1}$.

**Proof.** Suppose first that $A$ is invertible. 对任意 $\mathbf b\in\mathbb R^n$，方程 $A\mathbf x=\mathbf b$ 都有解 $\mathbf x=A^{-1}\mathbf b$。由此前的 Onto Mappings 判据，$A$ 的每一行都有 pivot position。由于 $A$ 是 $n\times n$ 方阵，它有 $n$ 个主元，也就没有非主元列。其 Reduced Row Echelon Form 必为 $I_n$。

反过来，假设 $A$ row equivalent to $I_n$。存在一系列初等矩阵使

$$E_p\cdots E_2E_1A=I_n.$$

设 $P=E_p\cdots E_2E_1$。由于 $P$ 可逆，左乘 $P^{-1}$ 得 $A=P^{-1}$，所以 $A^{-1}=P$。同一系列操作作用于 $I_n$ 的结果是 $PI_n=P=A^{-1}$。证毕。

注意，虽然达到 $I_n$ 的消元路线可以不一样，最终记录下来的总变换却一定相同。这来自逆矩阵的唯一性，而不是某种特殊的消元顺序。

## The Algorithm — Gauss–Jordan Elimination

For a square matrix $A$:

1. Form the augmented matrix $[A\mid I_n]$.
2. Apply elementary row operations to the entire augmented matrix, using the left block to guide the reduction.
3. If the left block becomes $I_n$, the right block is $A^{-1}$. Otherwise, if the left block cannot be reduced to $I_n$, $A$ is not invertible.

竖线只是划分两个矩阵的视觉标记，并不是阻止行操作传播的边界。每次交换、缩放或替换一行，都必须连同右半部分一起执行。

## Worked Example — An Invertible Matrix With a Zero Starting Entry

取

$$A=\begin{pmatrix}0&1&1\\1&1&0\\1&0&0\end{pmatrix}.$$

左上角是零，但这并不表示矩阵不可逆。我们可以先交换两行以获得第一个主元。

$$\left[\begin{array}{ccc|ccc}0&1&1&1&0&0\\1&1&0&0&1&0\\1&0&0&0&0&1\end{array}\right]
\xrightarrow{R_1\leftrightarrow R_3}
\left[\begin{array}{ccc|ccc}1&0&0&0&0&1\\1&1&0&0&1&0\\0&1&1&1&0&0\end{array}\right].$$

消去第一列第二行：

$$\xrightarrow{R_2\leftarrow R_2-R_1}
\left[\begin{array}{ccc|ccc}1&0&0&0&0&1\\0&1&0&0&1&-1\\0&1&1&1&0&0\end{array}\right].$$

最后，用第二行消去第三行的第二个坐标：

$$\xrightarrow{R_3\leftarrow R_3-R_2}
\left[\begin{array}{ccc|ccc}1&0&0&0&0&1\\0&1&0&0&1&-1\\0&0&1&1&-1&1\end{array}\right].$$

因此

$$\boxed{A^{-1}=\begin{pmatrix}0&0&1\\0&1&-1\\1&-1&1\end{pmatrix}.}$$

可以直接验证：

$$AA^{-1}=\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix},\qquad A^{-1}A=I_3.$$

如果从线性方程组的角度看，$A\mathbf x=\mathbf b$ 等价于

$$x_2+x_3=b_1,\quad x_1+x_2=b_2,\quad x_1=b_3.$$

从第三式得到 $x_1=b_3$，代入第二式得到 $x_2=b_2-b_3$，再代入第一式得到 $x_3=b_1-b_2+b_3$。这些系数恰好就是刚刚得到的逆矩阵各行。

## A Failed Elimination Is Also a Result

考虑另一个矩阵：

$$B=\begin{pmatrix}1&2\\2&4\end{pmatrix}.$$

$$\left[\begin{array}{cc|cc}1&2&1&0\\2&4&0&1\end{array}\right]
\xrightarrow{R_2\leftarrow R_2-2R_1}
\left[\begin{array}{cc|cc}1&2&1&0\\0&0&-2&1\end{array}\right].$$

左侧只有一个主元，无法变成 $I_2$。右侧虽然仍是一个方阵，甚至仍然可逆，但它不是 $B^{-1}$。这里的右侧只是已经执行的行操作的记录。

事实上，$B(2,-1)^T=\mathbf 0$，所以两个不同输入 $\mathbf 0$ 和 $(2,-1)^T$ 会被映射到同一个输出。不可能存在一个逆矩阵同时恢复这两种输入。

## A Second Discovery — Solving Many Systems at Once

把 $A^{-1}$ 写成列向量：

$$A^{-1}=[\mathbf c_1\ \mathbf c_2\ \cdots\ \mathbf c_n].$$

由 $AA^{-1}=I_n$ 和矩阵乘积的列定义，得到

$$A\mathbf c_1=\mathbf e_1,\quad A\mathbf c_2=\mathbf e_2,\quad\ldots,\quad A\mathbf c_n=\mathbf e_n.$$

这就是 $n$ 个拥有相同系数矩阵的线性方程组。它们的右端向量分别是标准基向量。

如果分别求解，每次都要对同一个 $A$ 做几乎一样的消元。把它们放在一起，就得到

$$[A\mid\mathbf e_1\ \cdots\ \mathbf e_n]=[A\mid I_n].$$

所以这一算法也可以理解为：同时求出原变换将哪些输入送到每个标准基向量。逆变换在所有标准基向量上的作用一旦确定，其标准矩阵也就确定了。

如果我们只关心逆矩阵的第三列，而且已经知道 $A$ 可逆，就只需解 $A\mathbf c_3=\mathbf e_3$。对上面三阶的例子：

$$x_2+x_3=0,\quad x_1+x_2=0,\quad x_1=1,$$

从而 $\mathbf c_3=(1,-1,1)^T$。无需计算其他两列。

更一般地，若 $B$ 是任意 $n\times q$ 矩阵，则

$$[A\mid B]\longrightarrow[I_n\mid A^{-1}B].$$

左侧的消元操作总效果是 $A^{-1}$，右侧自然得到 $A^{-1}B$。这为上一节提到的「同一系数矩阵，多组右端向量」提供了一种直接的计算方法。

*Course reference: W6-W7 (Ch2.1-2.3), PDF pp. 39–45.*
