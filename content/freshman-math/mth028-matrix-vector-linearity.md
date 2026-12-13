# Linearity of Matrix-Vector Products

*矩阵向量乘积的线性性质*

`mth028-matrix-vector-linearity` · MTH028 / Section 1.4

**对于线性系统，少量已知输入的输出可以用来预测更多由这些输入组合而成的输出，而不必重新测量。**

想象一个理想化的线性音频处理器。测试时输入两段信号，分别得到三项有符号的输出读数。现在你把两段信号按照指定比例叠加，是否能够仅凭已有读数预测新的输出？把信号和读数抽象成向量。

如果我们知道一个矩阵 $A$ 对两个输入的作用：

$$A\mathbf u=\begin{bmatrix}1\\2\\3\end{bmatrix},\qquad A\mathbf v=\begin{bmatrix}4\\5\\6\end{bmatrix},$$

却不知道 $A$ 的任何元素，也不知道 $\mathbf u$ 和 $\mathbf v$ 的具体坐标，那么我们能否确定 $A(\mathbf u-2\mathbf v)$？

乍看起来，信息似乎太少。我们不知道矩阵有多少列，甚至不知道如何进行一次普通的矩阵乘法。

但答案已经被上面的两个等式完全确定：

$$A(\mathbf u-2\mathbf v)=\begin{bmatrix}-7\\-8\\-9\end{bmatrix}.$$

这是因为 Matrix-Vector Product 拥有一种特殊的结构：组合输入以后再施加矩阵，与先分别施加矩阵再组合输出，得到的结果始终相同。

这种结构就是 **Linearity（线性性）**。

## Two Rules That Make Up Linearity

**Theorem — Linearity of the Matrix-Vector Product**

If $A$ is an $m\times n$ matrix, $\mathbf u,\mathbf v\in\mathbb R^n$ and $c\in\mathbb R$, then

$$\boxed{A(\mathbf u+\mathbf v)=A\mathbf u+A\mathbf v,}$$

$$\boxed{A(c\mathbf u)=c(A\mathbf u).}$$

第一条称为 Additivity（可加性），第二条称为 Homogeneity（齐次性）。

注意，两边始终使用的是同一个矩阵 $A$。我们讨论的不是不同矩阵如何相互作用，而是固定的运算规则面对不同输入时，会怎样响应它们的组合。

用两个简单的流程可以理解这个结论：

```text
u, v  ── add ──▶ u+v
  │                  │
  A                  A
  ▼                  ▼
Au, Av ── add ──▶ Au+Av = A(u+v)

u ── scale by c ──▶ cu
│                    │
A                    A
▼                    ▼
Au ── scale by c ──▶ cAu = A(cu)
```

无论先进行输入端的向量运算，还是先通过矩阵再进行相应的输出端运算，最终结果一致。输入属于 $\mathbb R^n$，输出属于 $\mathbb R^m$，两边的空间维数可以不同。

## Discovering the Mechanism

为什么这两条性质一定成立？它们并不是从具体计算中猜出的偶然规律，而是矩阵乘法定义的直接结果。

把矩阵写成列向量的集合：

$$A=[\,\mathbf a_1\ \cdots\ \mathbf a_n\,].$$

给定输入 $\mathbf u=(u_1,\ldots,u_n)^T$ 和 $\mathbf v=(v_1,\ldots,v_n)^T$。由 Matrix-Vector Product 的定义，$A\mathbf u$ 表示用 $u_i$ 作为权重组合所有列向量。

现在，如果先将输入相加，每列接受的权重就变为 $u_i+v_i$：

$$\begin{aligned}A(\mathbf u+\mathbf v)&=\sum_{i=1}^n(u_i+v_i)\mathbf a_i\\&=\sum_{i=1}^nu_i\mathbf a_i+\sum_{i=1}^nv_i\mathbf a_i\\&=A\mathbf u+A\mathbf v.\end{aligned}$$

第二个等号使用向量数乘的 Distributive Law，以及加法的结合律、交换律。两个输入在同一列上的贡献可以先相加，也可以在输出端再相加。

同理，如果输入被放大 $c$ 倍，每列的权重都被放大 $c$ 倍：

$$\begin{aligned}A(c\mathbf u)&=\sum_{i=1}^n(cu_i)\mathbf a_i\\&=c\left(\sum_{i=1}^nu_i\mathbf a_i\right)\\&=c(A\mathbf u).\end{aligned}$$

两条性质由此得到证明。$\square$

它们的共同原因是：矩阵的列保持固定，而每个输入坐标只作为一项独立的线性权重。不存在输入之间相乘的项，也不存在与输入无关的额外常数。

## Recovering the Unknown Output

回到开头的问题。

$$A\mathbf u=\begin{bmatrix}1\\2\\3\end{bmatrix},\qquad A\mathbf v=\begin{bmatrix}4\\5\\6\end{bmatrix}.$$

先使用 Additivity，把输入端的减法拆开，再使用 Homogeneity，将常数 $-2$ 移到输出端：

$$\begin{aligned}A(\mathbf u-2\mathbf v)&=A\mathbf u+A(-2\mathbf v)\\&=A\mathbf u-2A\mathbf v\\&=\begin{bmatrix}1\\2\\3\end{bmatrix}-2\begin{bmatrix}4\\5\\6\end{bmatrix}\\&=\begin{bmatrix}-7\\-8\\-9\end{bmatrix}.\end{aligned}$$

我们没有恢复矩阵 $A$，也没有恢复两个输入，却恢复了一个新输入对应的精确输出。

如果给定更多输入与对应输出，这个思想还可以继续推广。

**Corollary — Preservation of Linear Combinations**

For vectors $\mathbf v_1,\ldots,\mathbf v_p\in\mathbb R^n$ and scalars $c_1,\ldots,c_p\in\mathbb R$,

$$\boxed{A\left(\sum_{i=1}^p c_i\mathbf v_i\right)=\sum_{i=1}^p c_i A\mathbf v_i.}$$

证明只需要对有限项重复使用两条线性性质。系数可以在矩阵作用之前使用，也可以在矩阵作用之后使用，结果完全一样。

它告诉我们：一旦已经知道某些基本输入的输出，就能够推导出这些输入的所有线性组合对应的输出。

## Why a Matrix Is Determined by Its Columns

任意 $\mathbf x\in\mathbb R^n$ 都可以通过标准坐标方向表示：

$$\mathbf x=x_1\mathbf e_1+\cdots+x_n\mathbf e_n,$$

其中 $\mathbf e_j$ 的第 $j$ 个坐标为 1，其余坐标为 0。

因此，

$$A\mathbf x=x_1A\mathbf e_1+\cdots+x_nA\mathbf e_n.$$

而 $A\mathbf e_j=\mathbf a_j$，正是矩阵的第 $j$ 列。

这提供了对矩阵的另一种认识：一个矩阵虽然可以接受无穷多个输入，但只需要知道它对 $n$ 个标准坐标方向的作用，就可以确定它对所有输入的作用。

例如，如果知道某个 $3\times2$ 矩阵满足

$$A\begin{bmatrix}1\\0\end{bmatrix}=\begin{bmatrix}2\\-1\\3\end{bmatrix},\qquad A\begin{bmatrix}0\\1\end{bmatrix}=\begin{bmatrix}0\\4\\1\end{bmatrix},$$

那么矩阵本身就完全确定了：

$$A=\begin{bmatrix}2&0\\-1&4\\3&1\end{bmatrix}.$$

对任意输入 $(p,q)^T$，结果也已经确定：

$$A\begin{bmatrix}p\\q\end{bmatrix}=p\begin{bmatrix}2\\-1\\3\end{bmatrix}+q\begin{bmatrix}0\\4\\1\end{bmatrix}=\begin{bmatrix}2p\\-p+4q\\3p+q\end{bmatrix}.$$

如果知道的输入只覆盖一条直线，而不是整个输入空间，就不能以同样方式确定矩阵在其他方向上的作用。这正是 Span 的意义在输入端的一次应用。

## What Linearity Does Not Mean

线性性并不意味着矩阵必须是方阵，也不意味着它一定可逆，更不意味着它保持长度或角度。

例如，矩阵

$$P=\begin{bmatrix}1&0\\0&0\end{bmatrix}$$

将 $(x,y)^T$ 变为 $(x,0)^T$。它可以把一个二维平面压缩到一条直线，并且使许多不同的输入具有完全相同的输出。但是，$P$ 仍然满足 Additivity 和 Homogeneity。

反过来，一个看起来简单的规则也可能不具有线性性。考虑

$$F(t)=2t+1.$$

它的图像是一条直线。但 $F(0)=1$，不等于零。

任意矩阵都满足

$$A\mathbf0=A(0\mathbf u)=0(A\mathbf u)=\mathbf0.$$

所以 $F$ 不可能是某个 $1\times1$ 矩阵的乘法规则。它还违反可加性：$F(1+1)=5$，而 $F(1)+F(1)=6$。

这并不意味着 $2t+1=b$ 不是线性方程。它可以改写为 $2t=b-1$，其系数仍然是线性的。只不过映射 $t\mapsto2t+1$ 本身含有额外的平移量，不能直接表示成单纯的 Matrix-Vector Product。这类规则通常称为 Affine（仿射）的。

还应注意，$A\mathbf0=\mathbf0$ 只是线性性的必要条件，并非充分条件。比如 $G(t)=t^2$ 满足 $G(0)=0$，却不满足 $G(2t)=2G(t)$。

## What Happens When We Combine Solutions?

Linearity 最有价值的地方之一，是它能让我们在不重新消元的情况下构造新方程的解。

假设已经知道

$$A\mathbf u=\mathbf b_1,\qquad A\mathbf v=\mathbf b_2.$$

则对任意实数 $s,t$，

$$A(s\mathbf u+t\mathbf v)=s\mathbf b_1+t\mathbf b_2.$$

因此，输入的组合可以产生目标的相同组合。这解释了为什么所有可达目标形成一个对线性组合封闭的集合。

然而，如果 $\mathbf u$ 与 $\mathbf v$ 是同一个方程 $A\mathbf x=\mathbf b$ 的解，那么

$$A(\mathbf u+\mathbf v)=2\mathbf b,$$

通常并不是 $\mathbf b$。不能因为矩阵乘法具有线性性，就误以为任意非齐次方程的解相加后还是解。

真正始终成立的是

$$A(\mathbf u-\mathbf v)=\mathbf b-\mathbf b=\mathbf0.$$

以及，当 $s+t=1$ 时，

$$A(s\mathbf u+t\mathbf v)=\mathbf b.$$

这揭示出一个非常重要的区别：矩阵运算保持线性组合，但固定非零右端的解集不一定保持任意线性组合。

两个解之间的差却一定满足 $A\mathbf x=\mathbf0$。于是我们获得了一个新的研究方向：如果想了解所有产生相同输出的输入，或许应该先研究哪些输入会在矩阵作用下完全消失。

这就是 Homogeneous Linear Systems 所要回答的问题。
