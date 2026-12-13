# Solving Linear Systems with an Inverse

用逆矩阵解方程组 · MTH028 / §2.2

**Node ID:** `mth028-inverse-linear-system`

一张彩色照片的像素有 Red、Green、Blue 三个通道。假如图像处理程序不是分别调整三个通道，而是把它们按固定比例混合，那么每一个像素都经历了同一种线性变换。

现在，假设我们知道混合规则，想恢复原来的照片。我们当然可以对每个像素分别建立三个方程、重新消元。但一张照片可能有几百万个像素，而变化的只是每次需要恢复的数值，方程的系数始终相同。

能不能把「恢复」本身变成一条固定的运算规则？

## One Matrix, Many Right-hand Sides

考虑线性方程组

$$A\mathbf x=\mathbf b,$$

其中 $A$ 是 $n\times n$ 的 coefficient matrix（系数矩阵），$\mathbf b\in\mathbb R^n$ 是已知输出，$\mathbf x\in\mathbb R^n$ 是未知输入。

在此前的 Row Reduction 中，我们寻找的是满足一组方程的所有输入。现在假设 $A$ invertible，即存在 $A^{-1}$ 满足

$$A^{-1}A=AA^{-1}=I_n.$$

我们就可以直接对方程两边实施同一个逆变换：

$$
\begin{aligned}
A\mathbf x&=\mathbf b,\\
A^{-1}(A\mathbf x)&=A^{-1}\mathbf b,\\
(A^{-1}A)\mathbf x&=A^{-1}\mathbf b,\\
\mathbf x&=A^{-1}\mathbf b.
\end{aligned}
$$

这个过程看似与解 $3x=12$ 时两边除以 3 相似，但矩阵运算并没有一般意义上的「除法」。我们必须知道逆矩阵存在，而且必须从左边乘它。$\mathbf b A^{-1}$ 对 $n>1$ 的列向量来说甚至没有合法的乘法尺寸。

**Theorem — Invertible Matrix and Linear Systems**

If $A$ is an invertible $n\times n$ matrix, then for every $\mathbf b\in\mathbb R^n$, the equation $A\mathbf x=\mathbf b$ has exactly one solution, given by

$$\boxed{\mathbf x=A^{-1}\mathbf b.}$$

这里有两个值得分开证明的结论。

**Existence.** Take $\mathbf x=A^{-1}\mathbf b$. Then

$$A\mathbf x=A(A^{-1}\mathbf b)=(AA^{-1})\mathbf b=\mathbf b.$$

所以它确实是一个解，而不只是从方程形式推出的候选。

**Uniqueness.** If $\mathbf u$ is any solution, then

$$\mathbf u=(A^{-1}A)\mathbf u=A^{-1}(A\mathbf u)=A^{-1}\mathbf b.$$

因此所有可能的解都必须等于同一个向量。

逆矩阵的两个身份等式承担了不同任务：$AA^{-1}=I_n$ 保证我们构造出来的输入能到达目标；$A^{-1}A=I_n$ 保证任何能到达目标的输入都被恢复为同一个答案。

## A Decoder for Two Measurements

假设两个理想传感器都同时对两种信号产生响应。若实际信号强度为 $x_1,x_2$，测量模型为

$$\begin{cases}2x_1+x_2=b_1,\\x_1+2x_2=b_2.\end{cases}$$

于是

$$A=\begin{pmatrix}2&1\\1&2\end{pmatrix},\qquad A^{-1}=\frac13\begin{pmatrix}2&-1\\-1&2\end{pmatrix}.$$

一次测量得到 $(b_1,b_2)=(8,7)$，恢复结果为

$$\mathbf x=\frac13\begin{pmatrix}2&-1\\-1&2\end{pmatrix}\begin{pmatrix}8\\7\end{pmatrix}=\begin{pmatrix}3\\2\end{pmatrix}.$$

代回得 $2\cdot3+2=8$、$3+2\cdot2=7$。如果下一次输出变成 $(5,7)$，不必重新推导逆矩阵：

$$\mathbf x=\frac13\begin{pmatrix}10-7\\-5+14\end{pmatrix}=\begin{pmatrix}1\\3\end{pmatrix}.$$

观察这个恢复规则：

$$x_1=\frac{2b_1-b_2}{3},\qquad x_2=\frac{2b_2-b_1}{3}.$$

原来的传感器把两种信号混合，逆矩阵则通过带有负系数的线性组合把它们分离。每列逆矩阵还告诉我们，若某一个测量通道单独增加一个单位，恢复结果将如何改变（假设线性模型准确且不考虑额外物理约束）。

## How to Undo a Chain of Operations

如果一个过程由多个可逆步骤组成，我们需要重新计算整个过程的逆吗？

先做 $B$，再做 $A$，总输出为 $AB\mathbf x$。要恢复输入，必须先撤销 $A$，再撤销 $B$。

```text
x ── B ──▶ Bx ── A ──▶ ABx
x ◀─ B⁻¹ ─ Bx ◀─ A⁻¹ ─ ABx
```

**Theorem — Properties of Invertible Matrices**

Let $A$ and $B$ be invertible $n\times n$ matrices. Then $A^{-1}$, $AB$ and $A^T$ are invertible, and

$$\boxed{(A^{-1})^{-1}=A,\quad (AB)^{-1}=B^{-1}A^{-1},\quad (A^T)^{-1}=(A^{-1})^T.}$$

第一条直接来自 $A^{-1}A=AA^{-1}=I_n$。逆运算的逆就是原运算。

第二条的关键是矩阵乘法通常不交换。我们不能随意移动因子，却可以使用 associativity（结合律）将相邻的互逆因子消去：

$$\begin{aligned}
(AB)(B^{-1}A^{-1})&=A(BB^{-1})A^{-1}=I_n,\\
(B^{-1}A^{-1})(AB)&=B^{-1}(A^{-1}A)B=I_n.
\end{aligned}$$

第三条利用 $(UV)^T=V^TU^T$：

$$\begin{aligned}
A^T(A^{-1})^T&=(A^{-1}A)^T=I_n,\\
(A^{-1})^TA^T&=(AA^{-1})^T=I_n.
\end{aligned}$$

每一次都不是形式上的符号变化，而是构造一个候选，再验证它满足 inverse 的两个定义等式。

推广到同尺寸的多个可逆矩阵：

$$ (A_1A_2\cdots A_p)^{-1}=A_p^{-1}\cdots A_2^{-1}A_1^{-1}.$$

例如 $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$、$B=\begin{pmatrix}2&0\\0&1\end{pmatrix}$，则

$$AB=\begin{pmatrix}2&1\\0&1\end{pmatrix},\qquad (AB)^{-1}=\begin{pmatrix}1/2&-1/2\\0&1\end{pmatrix}.$$

但 $A^{-1}B^{-1}=\begin{pmatrix}1/2&-1\\0&1\end{pmatrix}$。逆序不是可省略的细节。

## When a Unique Solution Is Impossible

假如 $A$ 不可逆，还可能有某个特殊的 $\mathbf b$ 恰好具有唯一解吗？对于方阵，答案是否定的。

若 $A$ 的每一列都有 pivot（主元），那么因为它是方阵，Row Reduction 会得到 $I_n$；每个目标都有唯一解。特别地，对各标准基向量 $\mathbf e_j$ 求解 $A\mathbf c_j=\mathbf e_j$，把这些解放成列就得到 $AC=I_n$。从每一列均有主元也知 $A\mathbf z=\mathbf 0$ 只有零解，因此

$$A(CA-I_n)=\mathbf 0_{n\times n}\quad\Longrightarrow\quad CA=I_n.$$

所以 $A$ 可逆。反过来，如果 $A$ 不可逆，就至少有一个 free variable，从而存在非零向量 $\mathbf v$ 满足 $A\mathbf v=\mathbf 0$。

若 $A\mathbf x_0=\mathbf b$ 有一个解，那么

$$A(\mathbf x_0+t\mathbf v)=\mathbf b\qquad(t\in\mathbb R).$$

所有这些输入都给出相同输出。故对于不可逆方阵，每个方程 $A\mathbf x=\mathbf b$ 要么无解，要么有无穷多解。

## Why We Still Use Elimination

$\mathbf x=A^{-1}\mathbf b$ 是精确的数学结论，却不意味着实际计算必须先求整个 $A^{-1}$。对单个右端向量，直接化简 $[A\mid\mathbf b]$ 通常更省工作；大型数值问题通常通过矩阵分解等方法直接求解，而不是显式计算逆矩阵。多个右端向量也可以共享消元过程。

本节真正获得的，是对所有右端向量同时成立的恢复关系。这为证明、研究不同输出的变化以及理解变换的可逆性提供了统一语言。

*Course reference: W6-W7 (Ch2.1-2.3), PDF pp. 30–33.*
