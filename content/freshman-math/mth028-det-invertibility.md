# Determinants and Invertibility

*行列式与可逆性* · `mth028-det-invertibility`

假设一个实验室通过两种传感器测量混合液中两种成分的含量 $x$ 和 $y$。在理想的线性测量模型下，两个传感器给出的读数为

$$u=x+2y,\qquad v=2x+4y.$$

看起来，两种未知成分恰好对应两个测量结果。但无论实验做得多精确，第二个传感器始终只是把第一个传感器的读数乘以 2。

假如读数为 $u=6,v=12$，那么 $(x,y)=(4,1)$ 与 $(2,2)$ 都能够产生相同的结果。

现在，把第二个传感器换成具有不同响应特性的传感器：

$$u=x+2y,\qquad v=2x+5y.$$

这时只需计算 $v-2u$，就可以得到 $y$，随后还原 $x$。

两种测量方案的系数矩阵分别为

$$A=\begin{pmatrix}1&2\\2&4\end{pmatrix},\qquad B=\begin{pmatrix}1&2\\2&5\end{pmatrix}.$$

它们的行列式分别是

$$\det A=0,\qquad \det B=1.$$

在这个例子中，行列式是否为零，恰好区分了数据能否唯一还原未知量。但这只是二阶矩阵。为什么对任何阶数的方阵，这个判断都成立？

## The Determinant Criterion

**Theorem — Determinants and Invertibility**

A square matrix $A$ is invertible if and only if $\det A\ne0$.

$$\boxed{A\text{ is invertible}\iff\det A\ne0.}$$

这里的 If and Only If 意味着两个方向都成立：非零行列式足以保证矩阵可逆；矩阵可逆也保证行列式非零。

相应地，$\det A=0$ 当且仅当 $A$ 为 Singular Matrix（奇异矩阵）。

我们之前使用 Pivot Positions、Linear Independence、Null Space 与 Rank 来判断可逆性。这个定理不是要替代这些概念，而是说明它们能够通过一个标量联系起来。

## Proof — Follow the Pivots

设 $A$ 为 $n\times n$ 方阵。将它通过 Gaussian Elimination 化为 Row Echelon Form $U$。我们只使用两类操作：

- Row Replacement：将一行的倍数加到另一行，行列式不变；
- Row Interchange：交换两行，行列式变号。

为什么不需要 Scaling？如果一个非零主元为 $p$，它下方待消去的元素为 $q$，只需执行

$$R_i\leftarrow R_i-\frac qp R_{\text{pivot}}.$$

不必先把主元变为 1。如果候选主元为零而下方存在非零元素，则交换两行即可；如果整段候选元素都是零，就跳过该列。

因此这样的消元过程总是可以完成。

假设一共发生了 $s$ 次行交换，根据上一节的结论，

$$\det U=(-1)^s\det A,$$

即

$$\det A=(-1)^s\det U.$$

而方阵的 Row Echelon Form 是上三角矩阵，所以

$$\boxed{\det A=(-1)^s u_{11}u_{22}\cdots u_{nn}.}$$

这个等式已经将问题从原矩阵的复杂元素转化为主对角线上几个数字的乘积。

### Direction 1: Invertible implies nonzero determinant

如果 $A$ 可逆，根据 Invertible Matrix Theorem，$A$ 有 $n$ 个主元。

行阶梯形中的主元位于互不相同的行和列，且每一行的主元严格位于前一行主元的右侧。总共只有 $n$ 行和 $n$ 列，因此 $n$ 个主元只能依次位于

$$(1,1),(2,2),\ldots,(n,n).$$

也就是说，每一个 $u_{ii}$ 都不为零。

所以

$$\det A=(-1)^s\prod_{i=1}^n u_{ii}\ne0.$$

### Direction 2: Nonzero determinant implies invertible

如果 $\det A\ne0$，那么上式中的乘积不能为零，故

$$u_{11},u_{22},\ldots,u_{nn}\ne0.$$

$U$ 为上三角矩阵，每一行在主对角线之前的元素都为零。因此，每一个非零对角元素都是该行的主元。

于是 $A$ 有 $n$ 个主元，根据 Invertible Matrix Theorem，$A$ 可逆。$\square$

整个证明没有先假设行列式能够测量体积，也不需要使用尚未学习的乘积性质。它只依靠已经掌握的行变换与主元理论。

## Where the Zero Comes From

比较两种可能的三阶行阶梯形：

$$
\underbrace{\begin{pmatrix}2&1&4\\0&3&-2\\0&0&5\end{pmatrix}}_{\text{Three pivots}}
\qquad
\underbrace{\begin{pmatrix}2&1&4\\0&3&-2\\0&0&0\end{pmatrix}}_{\text{Two pivots}}.
$$

第一种情况，三条主元方向都保留下来，行列式为 30。

第二种情况，最后一行成为零行，行列式为零；齐次方程出现 Free Variable。

原矩阵可能没有任何零行，甚至所有元素都非零，但消元仍然可以揭示出某行其实由其他行决定。

因此，零行列式并不意味着原矩阵里出现了零元素。它意味着整个矩阵所包含的独立信息不足以支撑一个可逆的方阵。

## One Criterion, Many Consequences

设 $A$ 为 $n\times n$ 方阵，以下命题等价：

$$\begin{aligned}
\det A\ne0
&\iff A\text{ is invertible}\\
&\iff \operatorname{rank}A=n\\
&\iff \operatorname{Nul}A=\{\mathbf0\}\\
&\iff \text{the columns of }A\text{ are linearly independent}\\
&\iff \operatorname{Col}A=\mathbb R^n\\
&\iff A\mathbf x=\mathbf b\text{ has a unique solution for every }\mathbf b\in\mathbb R^n.
\end{aligned}$$

如果行列式为零，则齐次方程存在非零解 $\mathbf z$。只要某个非齐次方程 $A\mathbf x=\mathbf b$ 有一个解 $\mathbf x_0$，我们就能构造

$$A(\mathbf x_0+t\mathbf z)=\mathbf b,\qquad t\in\mathbb R.$$

这说明奇异方阵对应的方程组不可能有唯一解：对于给定的右端向量，要么无解，要么有无穷多个解。

此外，$A$ 可逆当且仅当 $A^T$ 可逆，因为若 $A^{-1}$ 存在，则 $(A^{-1})^T$ 就是 $A^T$ 的逆。反向同理。

因此 $\det A=0$ 当且仅当 $\det A^T=0$，也当且仅当 $A$ 的行向量线性相关。下一节还会证明更强的结论：两个行列式的具体数值也完全相等。

## Example — When Does a Parameter Destroy Invertibility?

设

$$A(t)=\begin{pmatrix}1&2&1\\2&5&4\\1&3&t\end{pmatrix}.$$

我们希望找出使 $A(t)$ 不可逆的所有实数 $t$。如果直接求逆，计算过程会很长；但我们只需要确定行列式何时为零。

执行 $R_2\leftarrow R_2-2R_1$ 与 $R_3\leftarrow R_3-R_1$：

$$\begin{pmatrix}1&2&1\\0&1&2\\0&1&t-1\end{pmatrix}.$$

再执行 $R_3\leftarrow R_3-R_2$：

$$U(t)=\begin{pmatrix}1&2&1\\0&1&2\\0&0&t-3\end{pmatrix}.$$

这些都是 Replacement，所以行列式不变：

$$\det A(t)=1\cdot1\cdot(t-3)=t-3.$$

由此得到

$$\boxed{A(t)\text{ is invertible}\iff t\ne3.}$$

当 $t=3$ 时，我们还可以进一步理解究竟丢失了哪个方向。解齐次方程：

$$x+2y+z=0,\qquad y+2z=0.$$

取 $z=1$，得到 $y=-2,x=3$，所以

$$A(3)\begin{pmatrix}3\\-2\\1\end{pmatrix}=\mathbf0.$$

这个非零向量正是被线性变换压缩为零的方向。行列式为零告诉我们存在这种方向；Null Space 的计算才具体指出它是什么。

## What the Determinant Does Not Tell Us

不要把非零行列式理解成对逆向计算精度的保证。

例如

$$D=\begin{pmatrix}10^6&0\\0&10^{-6}\end{pmatrix},\qquad \det D=1.$$

它当然可逆。但如果第二个输出分量存在 $10^{-6}$ 的测量误差，逆向恢复时误差会被放大到 1。行列式等于 1 并不意味着每个方向都保留了相近的尺度。

而 $D$ 与 $I_2$ 拥有同一个行列式，却是完全不同的变换。这说明 Determinant 是判断方阵可逆性的精确工具，而不是描述矩阵全部行为的工具。

还有一个适用边界：矩形矩阵也可能具有 Full Rank，却没有本节意义下的行列式。对于非方阵，应使用 Rank、Null Space、One-to-One 与 Onto 进行判断。

回到传感器的问题：独立的信息，才使我们能够从输出唯一恢复输入。对方阵而言，行列式是否为零把这个结构性条件压缩成了一个可以计算的数字。
