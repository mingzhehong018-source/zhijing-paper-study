# Linear Independence of Eigenvectors

*不同特征值对应的特征向量线性无关*

**不同特征值对应的特征向量必然线性无关：在同一个线性变换下，具有不同伸缩倍率的特征方向无法由彼此线性组合得到。**

## A Remarkable Shortcut

假设一个三维线性变换 $A$ 有三个特征向量 $\mathbf u,\mathbf v,\mathbf w$，对应的特征值分别为 $2,3,5$。我们甚至不知道这三个向量的具体坐标。

能否判断它们是否构成 $\mathbb R^3$ 的一组基？

按照此前的方法，需要把三个向量排列成矩阵，再通过 Row Reduction 或 Determinant 判断线性无关性。可是现在，关于它们的坐标，我们一无所知。

我们唯一掌握的是：

$$
A\mathbf u=2\mathbf u,\qquad A\mathbf v=3\mathbf v,\qquad A\mathbf w=5\mathbf w.
$$

令人意外的是，这些信息已经足够。三个向量一定线性无关。

这里的关键不在向量指向哪里，而在于它们如何响应同一个线性变换。

## Why Two Directions Cannot Coincide

先考虑两个非零特征向量。假如 $\mathbf v=c\mathbf u$，其中 $c\ne0$，那么由 Linearity，

$$
A\mathbf v=A(c\mathbf u)=cA\mathbf u=2c\mathbf u=2\mathbf v.
$$

但我们也知道 $A\mathbf v=3\mathbf v$，于是 $2\mathbf v=3\mathbf v$，迫使 $\mathbf v=\mathbf0$，与定义矛盾。

一个非零向量不能既被放大两倍，又被放大三倍。因而两个不同特征值对应的特征向量不可能共线。

但在三维空间中，三个向量两两不共线，并不足以推出它们线性无关。例如

$$
\mathbf e_1=(1,0,0)^T,\quad \mathbf e_2=(0,1,0)^T,\quad \mathbf e_1+\mathbf e_2=(1,1,0)^T.
$$

这三个向量方向不同，却全部落在同一个平面中。

所以真正困难的问题是：第三个特征向量，为什么不能落在前两个特征向量张成的平面里？

## Using the Transformation to Expose a Dependence

假设它确实落在这个平面里，那么存在标量 $a,b$，使得

$$
\mathbf w=a\mathbf u+b\mathbf v.\tag{1}
$$

现在用两种方式计算 $A\mathbf w$。

一方面，$\mathbf w$ 自己是特征值 $5$ 的特征向量，所以 $A\mathbf w=5\mathbf w$。

另一方面，按照式 (1) 的分解，线性性质要求

$$
A\mathbf w=2a\mathbf u+3b\mathbf v.
$$

把第一种计算中的 $\mathbf w$ 也替换为式 (1)，就得到

$$
5a\mathbf u+5b\mathbf v=2a\mathbf u+3b\mathbf v.
$$

整理：

$$
-3a\mathbf u-2b\mathbf v=\mathbf0.
$$

由于 $\mathbf u,\mathbf v$ 线性无关，必有 $a=b=0$。这意味着 $\mathbf w=\mathbf0$，不可能。

值得仔细体会的是，我们并不是直接从三个向量的关系中得到矛盾，而是让同一个关系**经历一次线性变换**，制造出第二条关系，然后消去其中一个向量。

把这个步骤写成矩阵运算，就是对式 (1) 两边施加 $A-5I$：

$$
\begin{aligned}
(A-5I)\mathbf w&=\mathbf0,\\
(A-5I)\mathbf u&=-3\mathbf u,\\
(A-5I)\mathbf v&=-2\mathbf v.
\end{aligned}
$$

这个运算恰好消除了我们怀疑多余的向量，却保留了其他两个方向的信息。特征值之间的差异，让我们能够有选择地消去某个成分。

## Theorem — Linear Independence of Eigenvectors

Let $A\in\mathbb R^{n\times n}$. If $\mathbf v_1,\ldots,\mathbf v_r$ are eigenvectors of $A$ corresponding to pairwise distinct eigenvalues $\lambda_1,\ldots,\lambda_r$, then $\{\mathbf v_1,\ldots,\mathbf v_r\}$ is linearly independent.

### Proof by Contradiction

假设结论不成立。由于所有特征向量均非零，$\mathbf v_1$ 本身线性无关。按顺序不断添加向量，直到第一次发生 Linear Dependence。

设第一次发生在加入 $\mathbf v_{p+1}$ 时。那么 $\mathbf v_1,\ldots,\mathbf v_p$ 线性无关，并存在不全为零的标量 $c_1,\ldots,c_p$，使得

$$
\sum_{i=1}^p c_i\mathbf v_i=\mathbf v_{p+1}.\tag{2}
$$

为什么要选择**第一次**发生线性相关的位置？因为我们需要保证移除最后一个向量后，剩余的向量已经线性无关，从而能够确定每个系数。

对式 (2) 两侧施加 $A$：

$$
\sum_{i=1}^p c_i\lambda_i\mathbf v_i=\lambda_{p+1}\mathbf v_{p+1}.\tag{3}
$$

用式 (3) 减去 $\lambda_{p+1}$ 倍的式 (2)，得到

$$
\sum_{i=1}^p c_i(\lambda_i-\lambda_{p+1})\mathbf v_i=\mathbf0.
$$

由 $\mathbf v_1,\ldots,\mathbf v_p$ 的线性无关性，

$$
c_i(\lambda_i-\lambda_{p+1})=0,\qquad i=1,\ldots,p.
$$

由于所有特征值两两不同，$\lambda_i-\lambda_{p+1}\ne0$，所以每一个 $c_i=0$。代回式 (2) 得到 $\mathbf v_{p+1}=\mathbf0$，与 Eigenvector 的非零要求矛盾。

故原向量组线性无关。$\square$

## The Difference Between Repeated and Distinct Eigenvalues

这个定理给出的是充分条件，而不是必要条件。

例如 $A=2I_2$，$\mathbf e_1$ 与 $\mathbf e_2$ 都对应特征值 $2$，但它们显然线性无关。反过来，$\mathbf e_1$ 与 $2\mathbf e_1$ 对应相同特征值，却线性相关。

因此，来自不同特征值的特征向量必定线性无关；来自相同特征值的向量，则仍需检查其线性无关性。

更进一步，假设每个 Eigenspace 都选出一组基。能否把这些基直接合并？

设 $\lambda_1,\ldots,\lambda_r$ 两两不同，$\mathbf w_i\in E_{\lambda_i}$，且

$$
\mathbf w_1+\cdots+\mathbf w_r=\mathbf0.
$$

若其中有非零 $\mathbf w_i$，那么只保留所有非零项，它们就是对应不同特征值的特征向量。根据刚证明的定理，这些向量线性无关，不可能以全为 $1$ 的系数相加得到零。故所有 $\mathbf w_i=\mathbf0$。

这意味着来自不同特征空间的基可以安全合并：将一个可能的线性相关关系按特征值分组，各组必须分别为零；组内的基又线性无关，因此所有系数为零。

用后续会遇到的记号表示，这些特征空间的和是 Direct Sum：

$$
E_{\lambda_1}\oplus\cdots\oplus E_{\lambda_r}.
$$

它的维数等于各特征空间维数之和，但不一定等于 $n$。

## What We Gain Without Knowing Any Coordinates

如果一个 $5\times5$ 矩阵已经有五个不同的实特征值，那么每个特征值任选一个非零特征向量，就立刻得到五个线性无关的向量，即 $\mathbb R^5$ 的一组基。

甚至在我们尚未求出这些向量之前，就已经知道这样的基一定存在。

同样，一个 $3\times3$ 矩阵不可能具有四个不同的实特征值：否则它会有四个线性无关的三维向量，与 Dimension 的定义冲突。

但这里还留下一个问题：我们怎样知道矩阵究竟有几个不同的特征值？下一步需要从已知的 $A\mathbf v=\lambda\mathbf v$ 中消去未知的向量，把寻找特征值变成一个只含标量的方程。
