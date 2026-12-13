# Diagonalization Algorithm

*对角化计算*

**对角化的计算，归根结底是在为一个线性变换寻找一套完整、彼此独立的特征坐标。**

## What Are We Actually Looking For?

给定矩阵

$$
A=\begin{pmatrix}1&3&3\\-3&-5&-3\\3&3&1\end{pmatrix},
$$

我们希望找到可逆矩阵 $P$ 与对角矩阵 $D$，使得 $A=PDP^{-1}$。

如果直接把 $P$ 的九个元素和 $D$ 的三个对角元素当成未知数，然后求解这个矩阵方程，问题会变得十分复杂。

但 Diagonalization Theorem 已经告诉我们：这个方程实际上可以逐列求解。因为

$$
AP=PD\iff A\mathbf p_i=\lambda_i\mathbf p_i\quad(i=1,2,3).
$$

所以我们不需要同时猜出两个矩阵，只需要寻找足够多的特征方向，并按对应关系将它们组织起来。

## Step 1 — Find the Eigenvalues

从 Characteristic Equation 开始：

$$
\det(A-tI)=\begin{vmatrix}
1-t&3&3\\-3&-5-t&-3\\3&3&1-t
\end{vmatrix}.
$$

沿第一行作 Cofactor Expansion，

$$
\begin{aligned}
p_A(t)&=(1-t)[(-5-t)(1-t)+9]\\
&\quad-3[-3(1-t)+9]\\
&\quad+3[-9+3(5+t)]\\
&=(1-t)(t+2)^2\\
&=-t^3-3t^2+4.
\end{aligned}
$$

令 $p_A(t)=0$，得到两个不同的实特征值：

$$
\lambda_1=1,\quad m_a(1)=1;\qquad
\lambda_2=-2,\quad m_a(-2)=2.
$$

现在已经知道两个不同的伸缩倍率，但这还不是足够的特征方向。因为矩阵是三阶的，我们需要三个线性无关的特征向量。

因此不能为每个不同的特征值只找一个特征向量就停止。重复根尤其需要求出完整的 Eigenspace。

## Step 2 — Find a Basis for Every Eigenspace

对于 $\lambda_1=1$：

$$
A-I=\begin{pmatrix}0&3&3\\-3&-6&-3\\3&3&0\end{pmatrix}
\sim\begin{pmatrix}1&0&-1\\0&1&1\\0&0&0\end{pmatrix}.
$$

求解 $(A-I)\mathbf x=\mathbf0$，得到 $x_1=x_3$，$x_2=-x_3$，因此

$$
E_1=\operatorname{Span}\left\{\begin{pmatrix}1\\-1\\1\end{pmatrix}\right\}.
$$

记该基向量为 $\mathbf p_1$。

对于 $\lambda_2=-2$：

$$
A+2I=\begin{pmatrix}3&3&3\\-3&-3&-3\\3&3&3\end{pmatrix}
\sim\begin{pmatrix}1&1&1\\0&0&0\\0&0&0\end{pmatrix}.
$$

这一次只剩一个独立约束：$x_1+x_2+x_3=0$。

令 $x_2=s,x_3=t$，则

$$
\begin{pmatrix}x_1\\x_2\\x_3\end{pmatrix}
=s\begin{pmatrix}-1\\1\\0\end{pmatrix}
+t\begin{pmatrix}-1\\0\\1\end{pmatrix}.
$$

所以

$$
E_{-2}=\operatorname{Span}\left\{\begin{pmatrix}-1\\1\\0\end{pmatrix},\begin{pmatrix}-1\\0\\1\end{pmatrix}\right\}.
$$

将两个基向量记为 $\mathbf p_2,\mathbf p_3$。

这里出现了一个很重要的结构：$\lambda=1$ 的特征空间是一条直线，$\lambda=-2$ 的特征空间是平面 $x_1+x_2+x_3=0$。前者的基向量 $(1,-1,1)^T$ 不在该平面中，因为三个坐标之和为 $1$。

所以这条直线与这个平面共同张成了整个三维空间。也可以利用不同特征空间的基合并后仍线性无关的结论来判断。

我们成功找到了一个 Eigenvector Basis。

## Step 3 — Construct P and D Together

按照选取的特征向量顺序构造 $P$：

$$
P=(\mathbf p_1,\mathbf p_2,\mathbf p_3)
=\begin{pmatrix}1&-1&-1\\-1&1&0\\1&0&1\end{pmatrix}.
$$

再将每个列向量所对应的特征值放到 $D$ 的相应位置：

| Column of $P$ | Corresponding eigenvalue | Entry of $D$ |
|---|---:|---|
| $\mathbf p_1=(1,-1,1)^T$ | $1$ | $d_{11}=1$ |
| $\mathbf p_2=(-1,1,0)^T$ | $-2$ | $d_{22}=-2$ |
| $\mathbf p_3=(-1,0,1)^T$ | $-2$ | $d_{33}=-2$ |

$$
D=\begin{pmatrix}1&0&0\\0&-2&0\\0&0&-2\end{pmatrix}.
$$

此时 $D$ 中有三个对角元素，但只有两个不同的数值。这并不矛盾：$-2$ 对应一个二维特征空间，我们从中选出了两个独立的特征向量。

## Step 4 — Verify Before Multiplying Everything Out

我们首先可以确认 $P$ 可逆：$\det P=1\ne0$。

为了验证分解，不必马上计算 $P^{-1}$ 和三个矩阵的乘积。只要检查 $AP=PD$ 即可。

$$
AP=\begin{pmatrix}1&3&3\\-3&-5&-3\\3&3&1\end{pmatrix}
\begin{pmatrix}1&-1&-1\\-1&1&0\\1&0&1\end{pmatrix}
=\begin{pmatrix}1&2&2\\-1&-2&0\\1&0&-2\end{pmatrix}.
$$

$$
PD=\begin{pmatrix}1&-1&-1\\-1&1&0\\1&0&1\end{pmatrix}
\begin{pmatrix}1&0&0\\0&-2&0\\0&0&-2\end{pmatrix}
=\begin{pmatrix}1&2&2\\-1&-2&0\\1&0&-2\end{pmatrix}.
$$

两者相同，因此已经严格验证 $A=PDP^{-1}$。如果需要显式计算 $P^{-1}$，通过对 $[P\mid I]$ 进行行化简得到

$$
P^{-1}=\begin{pmatrix}1&1&1\\1&2&1\\-1&-1&0\end{pmatrix}.
$$

$P^{-1}$ 的存在是必要条件，但在题目只要求给出 $P,D$ 时，不一定需要实际计算它。逐列检验特征方程再确认 $P$ 可逆，通常更简洁可靠。

## What If We Choose Different Eigenvectors?

假设另一个学生选择

$$
\widetilde P=(\mathbf p_2,\mathbf p_3,\mathbf p_1)
=\begin{pmatrix}-1&-1&1\\1&0&-1\\0&1&1\end{pmatrix}.
$$

他的答案是否错误？并没有。但 $D$ 也必须同时调整为

$$
\widetilde D=\operatorname{diag}(-2,-2,1).
$$

如果只改变 $P$ 的顺序，却继续使用 $D=\operatorname{diag}(1,-2,-2)$，第一列就会被错误地对应到特征值 $1$。

除了顺序之外，每一个特征向量还可以乘任意非零标量。同一特征空间内也可以更换基。例如用 $\mathbf p_2+\mathbf p_3$ 替换 $\mathbf p_2$，并保留 $\mathbf p_3$，仍得到该平面的一组基，且对应的特征值依旧为 $-2$。

因此对角化分解并不唯一。关键不在于能否复现标准答案中的某个 $P$，而在于自己的 $P$ 是否是可逆的特征向量矩阵，以及 $D$ 的顺序是否正确。

## A Larger Matrix Without a Larger Difficulty

讲义中还有一个四阶例子：

$$
M=\begin{pmatrix}5&0&0&0\\0&5&0&0\\1&4&-3&0\\-1&-2&0&-3\end{pmatrix}.
$$

它是 Lower Triangular Matrix，所以特征值可以直接从对角线读取：$5$ 与 $-3$，各有代数重数 $2$。

对于 $\lambda=5$，求解 $(M-5I)\mathbf x=0$ 得

$$
x_1+4x_2-8x_3=0,\qquad -x_1-2x_2-8x_4=0.
$$

令 $x_3=s,x_4=t$，解得 $x_2=4s+4t$，$x_1=-8s-16t$，故

$$
E_5=\operatorname{Span}\left\{\begin{pmatrix}-8\\4\\1\\0\end{pmatrix},\begin{pmatrix}-16\\4\\0\\1\end{pmatrix}\right\}.
$$

对于 $\lambda=-3$，$M+3I$ 的前两行分别给出 $8x_1=0,8x_2=0$，而后两行在此条件下自动满足，因此

$$
E_{-3}=\operatorname{Span}\left\{\begin{pmatrix}0\\0\\1\\0\end{pmatrix},\begin{pmatrix}0\\0\\0\\1\end{pmatrix}\right\}.
$$

将两个特征空间的基合并，构造

$$
P_M=\begin{pmatrix}-8&-16&0&0\\4&4&0&0\\1&0&1&0\\0&1&0&1\end{pmatrix},\qquad
D_M=\operatorname{diag}(5,5,-3,-3).
$$

因为 $P_M$ 为分块下三角矩阵，其行列式等于左上 $2\times2$ 块的行列式，即 $(-8)(4)-(-16)(4)=32$，故可逆。由每列的构造方式，$MP_M=P_MD_M$，所以

$$
M=P_MD_MP_M^{-1}.
$$

这个例子说明，矩阵阶数增加不一定意味着任务更加困难。识别三角结构、自由变量和特征空间维数，可以省去许多无意义的展开计算。

## Knowing When to Stop

把整个过程浓缩成一条计算路径：

```text
Characteristic equation → distinct real eigenvalues
             ↓
    Null spaces of A − λI → bases of eigenspaces
             ↓
      Are there n independent directions?
          No ────────────▶ Not diagonalizable over R
          Yes
             ↓
  P = ordered eigenvectors; D = corresponding eigenvalues
             ↓
      Check P invertible and AP = PD
```

当所有实特征空间的基合并后只有少于 $n$ 个向量时，不能通过重复使用某个特征向量来凑够列数。那样的 $P$ 一定不可逆，也就无法形成对角化分解。

下一篇将进一步研究：能否在开始大量计算之前，仅凭特征值及其重数就判断我们是否有可能得到足够的独立方向？
