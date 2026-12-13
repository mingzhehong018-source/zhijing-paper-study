# Matrix Powers via Diagonalization

*利用对角化计算矩阵幂*

一群学生每天在图书馆和宿舍之间移动。假设当天在图书馆的人，第二天有 $80\%$ 仍在图书馆；当天在宿舍的人，第二天有 $40\%$ 转到图书馆。

如果这个比例规律一直保持不变，十天、一百天之后，图书馆里会有多少人？我们必须把每一天的人数都算出来吗？

用 $\mathbf x_k$ 表示第 $k$ 天两处的人数（或人数的期望值），这个过程可以写为

$$
\mathbf x_{k+1}=T\mathbf x_k,\qquad
T=\begin{pmatrix}0.8&0.4\\0.2&0.6\end{pmatrix}.
$$

这里每一列描述一个出发地点的人如何分配到两个地点。由于两处覆盖了全部学生，每一列的元素之和都是 $1$。

重复应用同一个规则，就有

$$
\mathbf x_1=T\mathbf x_0,\quad
\mathbf x_2=T^2\mathbf x_0,\quad
\ldots,\quad \mathbf x_{100}=T^{100}\mathbf x_0.
$$

这个问题的困难，不在于我们不知道每天发生什么，而在于同一个变化需要被重复非常多次。

矩阵的对角化恰好可以帮助我们找到一种方式，把这一百次变化压缩成几个普通数字的乘方。

## Why Diagonal Matrices Are So Easy to Repeat

普通矩阵的乘法会混合不同坐标的信息。例如

$$
A=\begin{pmatrix}7&2\\-4&1\end{pmatrix}
$$

作用一次，会将输入 $(x,y)$ 变为 $(7x+2y,-4x+y)$。作用第二次时，这两个已经混合的分量又会被重新混合。

直接计算前几次矩阵幂：

$$
A^2=\begin{pmatrix}41&16\\-32&-7\end{pmatrix},\qquad
A^3=\begin{pmatrix}223&98\\-196&-71\end{pmatrix}.
$$

随着幂次增加，直接观察矩阵元素很难发现一般规律。

但若换成一个 Diagonal Matrix，

$$
D=\begin{pmatrix}5&0\\0&3\end{pmatrix},
$$

则两个坐标之间没有相互混合。作用一次，第一个分量乘以 $5$，第二个分量乘以 $3$；作用两次，就分别乘以 $5^2$ 和 $3^2$。

一般地，若

$$
D=\operatorname{diag}(\lambda_1,\ldots,\lambda_n),
$$

则对于任意正整数 $k$，

$$
\boxed{D^k=\operatorname{diag}(\lambda_1^k,\ldots,\lambda_n^k).}
$$

这个结论直接来自对角矩阵的乘法规律：相乘之后依然是对角矩阵，且对应位置的对角元素相乘。

既然对角矩阵如此容易进行重复运算，那么一个可以对角化的普通矩阵，是否也能拥有相同的优势？

## The Cancellation Hidden Inside Matrix Powers

假设 $A=PDP^{-1}$，其中 $P$ 可逆，$D$ 为对角矩阵。我们先计算 $A^2$：

$$
\begin{aligned}
A^2&=(PDP^{-1})(PDP^{-1})\\
&=PD\underbrace{(P^{-1}P)}_{I}DP^{-1}\\
&=PD^2P^{-1}.
\end{aligned}
$$

再乘一次：

$$
A^3=(PD^2P^{-1})(PDP^{-1})=PD^3P^{-1}.
$$

每多作用一次，内部相邻的 $P^{-1}$ 和 $P$ 就抵消一次，最后只留下外侧的一对坐标转换，以及中间累积的对角矩阵幂。

```text
One application:     P D P⁻¹

Two applications:    P D [P⁻¹ P] D P⁻¹
                     P D     I   D P⁻¹

Three applications:  P D [P⁻¹ P] D [P⁻¹ P] D P⁻¹
                     P D         D         D P⁻¹

k applications:      P ───────── Dᵏ ──────── P⁻¹
```

*Figure 1. 代数上的抵消发生在相邻的逆矩阵与原矩阵之间，整个推导只使用 Associativity，没有交换矩阵乘法的顺序。*

**Theorem — Powers of a Diagonalizable Matrix**

Let $A=PDP^{-1}$, where $P$ is invertible and $D=\operatorname{diag}(\lambda_1,\ldots,\lambda_n)$. For every positive integer $k$,

$$
\boxed{A^k=PD^kP^{-1}=P\operatorname{diag}(\lambda_1^k,\ldots,\lambda_n^k)P^{-1}.}
$$

**Proof by Mathematical Induction.** For $k=1$, the equation holds by assumption. Suppose $A^k=PD^kP^{-1}$. Then

$$
A^{k+1}=A^kA=PD^k(P^{-1}P)DP^{-1}=PD^{k+1}P^{-1}.
$$

Therefore the equation holds for every positive integer $k$. $\square$

当 $k=0$ 时，根据 $A^0=D^0=I$ 的定义，公式同样成立。这包括有零特征值的矩阵，此时不需要把某个对角元素解释为 $0^0$。

## Why We Only Change Coordinates Twice

我们也可以不通过矩阵乘法，而从特征向量的角度推导同一个公式。

设 $P=[\mathbf v_1\ \cdots\ \mathbf v_n]$ 的列向量构成 Eigenvector Basis，并满足 $A\mathbf v_i=\lambda_i\mathbf v_i$。

任意向量 $\mathbf x$ 都有唯一的表示

$$
\mathbf x=c_1\mathbf v_1+\cdots+c_n\mathbf v_n.
$$

根据 Linearity，作用一次之后，

$$
A\mathbf x=\lambda_1c_1\mathbf v_1+\cdots+\lambda_nc_n\mathbf v_n.
$$

原来的每个独立特征方向都被保留下来，只是它们的系数发生变化。于是作用 $k$ 次之后，

$$
\boxed{A^k\mathbf x=c_1\lambda_1^k\mathbf v_1+\cdots+c_n\lambda_n^k\mathbf v_n.}
$$

这三个过程分别对应：

```text
Original coordinates       Eigenvector coordinates
          x ─── P⁻¹ ──────► (c₁, …, cₙ)ᵀ
                                      │
                                      │ Dᵏ
                                      ▼
        Aᵏx ◄── P ───────── (λ₁ᵏc₁, …, λₙᵏcₙ)ᵀ
```

*Figure 2. 先把输入拆成特征向量的线性组合，在特征坐标里完成全部重复作用，最后再转换回原来的坐标。*

这说明中间那些 $P^{-1}P$ 的抵消不仅是代数技巧，也代表了我们不必在每一次变换后都返回原坐标系。只要选好了特征向量基，就能在这套基中一直工作，直到所有变化完成。

## Computing a Hundredth Power

回到原始讲义中的矩阵：

$$
A=\begin{pmatrix}7&2\\-4&1\end{pmatrix}.
$$

我们要计算 $A^{100}$，并且希望得到一个精确结果，而非近似的小数。

先找到 eigenvalues：

$$
\begin{aligned}
\det(A-tI)&=(7-t)(1-t)+8\\
&=t^2-8t+15\\
&=(t-5)(t-3).
\end{aligned}
$$

因此 $\lambda_1=5,\lambda_2=3$。两个特征值互不相同，$A$ 可以对角化。

对于 $\lambda_1=5$，

$$
A-5I=\begin{pmatrix}2&2\\-4&-4\end{pmatrix},\qquad x+y=0,
$$

可选 $\mathbf v_1=(1,-1)^T$。

对于 $\lambda_2=3$，

$$
A-3I=\begin{pmatrix}4&2\\-4&-2\end{pmatrix},\qquad 2x+y=0,
$$

可选 $\mathbf v_2=(1,-2)^T$。因此

$$
P=\begin{pmatrix}1&1\\-1&-2\end{pmatrix},\qquad D=\begin{pmatrix}5&0\\0&3\end{pmatrix}.
$$

由于 $\det P=-1$，

$$
P^{-1}=\frac1{-1}\begin{pmatrix}-2&-1\\1&1\end{pmatrix}=\begin{pmatrix}2&1\\-1&-1\end{pmatrix}.
$$

计算任意正整数次幂：

$$
\begin{aligned}
A^k&=\begin{pmatrix}1&1\\-1&-2\end{pmatrix}\begin{pmatrix}5^k&0\\0&3^k\end{pmatrix}\begin{pmatrix}2&1\\-1&-1\end{pmatrix}\\[4pt]
&=\begin{pmatrix}5^k&3^k\\-5^k&-2\cdot3^k\end{pmatrix}\begin{pmatrix}2&1\\-1&-1\end{pmatrix}\\[4pt]
&=\begin{pmatrix}2\cdot5^k-3^k&5^k-3^k\\-2\cdot5^k+2\cdot3^k&-5^k+2\cdot3^k\end{pmatrix}.
\end{aligned}
$$

所以答案为

$$
\boxed{A^{100}=\begin{pmatrix}2\cdot5^{100}-3^{100}&5^{100}-3^{100}\\-2\cdot5^{100}+2\cdot3^{100}&-5^{100}+2\cdot3^{100}\end{pmatrix}.}
$$

这个表达式已经是精确答案，无须把巨大的整数逐位展开。

我们可以用小幂次进行交叉验证。当 $k=2$ 时，$5^2=25,3^2=9$，故

$$
A^2=\begin{pmatrix}50-9&25-9\\-50+18&-25+18\end{pmatrix}=\begin{pmatrix}41&16\\-32&-7\end{pmatrix},
$$

与直接相乘的结果完全一致。

不仅如此，我们得到的还不是一个孤立的 $A^{100}$，而是一个对任意正整数 $k$ 都适用的公式。以后若需要 $A^{1000}$，只需改变指数，不需要重新进行矩阵分解。

## Seeing the Future of a Repeated Process

现在回到文章开头的图书馆问题。

$$
T=\begin{pmatrix}0.8&0.4\\0.2&0.6\end{pmatrix}.
$$

其 Characteristic Polynomial 为

$$
\det(T-tI)=t^2-1.4t+0.4=(t-1)(t-0.4).
$$

这两个特征值分别对应以下特征向量：

$$
\lambda_1=1,\quad \mathbf v_1=\begin{pmatrix}2\\1\end{pmatrix};\qquad
\lambda_2=0.4,\quad \mathbf v_2=\begin{pmatrix}1\\-1\end{pmatrix}.
$$

它们代表两种完全不同的变化模式。

- $\mathbf v_1$：图书馆与宿舍人数保持 $2:1$ 时，第二天的分布完全不变。
- $\mathbf v_2$：它不是一组实际人数（含有负分量），而是一种总人数不变的分布偏差。每经过一天，这种偏差都会缩小为原来的 $0.4$ 倍。

假设有 $300$ 名学生，初始全部在宿舍，即

$$
\mathbf x_0=\begin{pmatrix}0\\300\end{pmatrix}.
$$

在 Eigenvector Basis 中，可以唯一地写为

$$
\mathbf x_0=100\begin{pmatrix}2\\1\end{pmatrix}-200\begin{pmatrix}1\\-1\end{pmatrix}.
$$

所以，第 $k$ 天的分布为

$$
\begin{aligned}
\mathbf x_k=T^k\mathbf x_0
&=100\cdot1^k\begin{pmatrix}2\\1\end{pmatrix}-200\cdot0.4^k\begin{pmatrix}1\\-1\end{pmatrix}\\
&=\begin{pmatrix}200-200(0.4)^k\\100+200(0.4)^k\end{pmatrix}.
\end{aligned}
$$

| Day $k$ | Library | Dormitory |
|---:|---:|---:|
| 0 | 0 | 300 |
| 1 | 120 | 180 |
| 2 | 168 | 132 |
| 3 | 187.2 | 112.8 |
| 5 | 197.952 | 102.048 |
| 10 | 199.97902848 | 100.02097152 |

这里出现小数是因为我们将固定转移比例理解为理想化模型，或独立随机转移下的期望人数；它不是对某一天实际人数的精确预测。

随着 $k\to\infty$，因为 $0.4^k\to0$，

$$
\mathbf x_k\longrightarrow\begin{pmatrix}200\\100\end{pmatrix}.
$$

甚至不需要真的计算第一百次矩阵乘法，我们便知道长期人数分布会接近 $2:1$。

如果初始不是全部在宿舍，而是任意满足 $x_0+y_0=300$ 的分布，其特征坐标依然具有同样的第一个系数：

$$
\begin{pmatrix}x_0\\y_0\end{pmatrix}=100\begin{pmatrix}2\\1\end{pmatrix}+(x_0-200)\begin{pmatrix}1\\-1\end{pmatrix}.
$$

所以初始人数如何分布，只影响逐渐衰减的那部分，最终都趋于相同的平衡。这便是许多 Markov Chain（马尔可夫链）模型中出现的 Stationary Distribution（平稳分布）的一种简单情形。这里的结论来自这个具体矩阵的两个特征值；并非任何转移矩阵都一定具有唯一且可达到的平稳分布。

## What Eigenvalues Tell Us About Repetition

在可对角化的实矩阵中，每个特征方向都独立地受到 $\lambda^k$ 的控制。

| Eigenvalue | Effect of repeated applications |
|---|---|
| $\lambda=0$ | 第一次作用后该分量消失 |
| $0<\lambda<1$ | 分量逐渐衰减至零 |
| $-1<\lambda<0$ | 符号交替，幅度逐渐衰减至零 |
| $\lambda=1$ | 分量保持不变 |
| $\lambda=-1$ | 分量幅度不变，符号逐次反转 |
| $\lambda>1$ | 非零分量幅度持续增长 |
| $\lambda<-1$ | 符号交替，非零分量幅度持续增长 |

因此，如果实矩阵 $A$ 可对角化，且所有特征值都满足 $|\lambda_i|<1$，那么 $D^k\to0$，进而 $A^k=PD^kP^{-1}\to0$。这不是根据几次矩阵乘法猜测趋势，而是每个独立特征方向的极限共同决定的结果。

对于某个特定初始向量，只有其特征坐标中系数非零的方向才会发挥作用。矩阵拥有一个绝对值大于 $1$ 的特征值，并不意味着每一个初始向量都会无限增长。

## How Far Does the Formula Extend?

如果 $A$ 可对角化且可逆，则所有 $\lambda_i\ne0$，所以 $D^{-1}$ 存在。由乘积的逆矩阵公式，

$$
A^{-1}=(PDP^{-1})^{-1}=PD^{-1}P^{-1}.
$$

这表明 $A^{-1}$ 也可对角化，并共享同一套 Eigenvector Basis，只是特征值由 $\lambda_i$ 变为 $1/\lambda_i$。对于任意负整数 $k=-m$（$m>0$），

$$
A^k=(A^{-1})^m=PD^{-m}P^{-1}=PD^kP^{-1}.
$$

如果 $A$ 有零特征值，就无法使用负整数幂，但非负整数幂仍然没有问题。至于非整数幂（例如 $A^{1/2}$），还涉及矩阵平方根的存在性与选择，不能直接把整数次幂公式无条件推广过去。

另外，不能对角化也不等于不能计算矩阵幂。例如

$$
B=\begin{pmatrix}2&1\\0&2\end{pmatrix}
$$

无法找到完整的 Eigenvector Basis。不过令 $N=B-2I$，就有 $N^2=0$。由于 $2I$ 与 $N$ 可交换，Binomial Theorem 给出

$$
B^k=(2I+N)^k=2^kI+k2^{k-1}N
=\begin{pmatrix}2^k&k2^{k-1}\\0&2^k\end{pmatrix},\qquad k\ge1.
$$

额外出现的 $k2^{k-1}$ 正是那部分无法通过特征向量基解耦的剪切效应在反复作用中的积累。这个例子也告诉我们，不能将对角化失败的矩阵强行代入 $PD^kP^{-1}$；普通矩阵幂仍可借助重复平方等方法计算。

## One Final Calculation

讲义最后给出这样一个例子：

$$
C=\begin{pmatrix}4&-3\\2&-1\end{pmatrix},\qquad \text{compute } C^8.
$$

首先，$\det(C-tI)=t^2-3t+2=(t-1)(t-2)$，所以特征值为 $1,2$。

求解两个特征方程：

$$
(C-I)\mathbf x=\mathbf0\iff x=y,
\qquad (C-2I)\mathbf x=\mathbf0\iff 2x=3y.
$$

可分别选取 $(1,1)^T,(3,2)^T$。从而

$$
P=\begin{pmatrix}1&3\\1&2\end{pmatrix},\quad
D=\begin{pmatrix}1&0\\0&2\end{pmatrix},\quad
P^{-1}=\begin{pmatrix}-2&3\\1&-1\end{pmatrix}.
$$

注意方向：$C=PDP^{-1}$，而 $D=P^{-1}CP$。前者用于计算原矩阵的幂，不能将 $P$ 与 $P^{-1}$ 的位置互换。

$$
\begin{aligned}
C^8&=PD^8P^{-1}\\
&=\begin{pmatrix}1&3\\1&2\end{pmatrix}\begin{pmatrix}1&0\\0&256\end{pmatrix}\begin{pmatrix}-2&3\\1&-1\end{pmatrix}\\
&=\begin{pmatrix}1&768\\1&512\end{pmatrix}\begin{pmatrix}-2&3\\1&-1\end{pmatrix}\\
&=\boxed{\begin{pmatrix}766&-765\\510&-509\end{pmatrix}}.
\end{aligned}
$$

可以用 $C^8\mathbf v_1=\mathbf v_1$ 和 $C^8\mathbf v_2=256\mathbf v_2$ 检查答案。两个向量构成一组 basis，所以只要结果在这两个基向量上的作用正确，就在整个空间上正确。

回顾这一章，我们从寻找少数特殊的向量开始，发现了特征空间，又找到能够覆盖整个空间的 Eigenvector Basis。在这一节里，这些原本相当抽象的概念终于给了我们一种预测重复变化的方式。

**对角化不只是在简化一次矩阵乘法，而是在找出重复变化中能够始终保持独立的模式。** 当这些模式被找到后，未来第几次变化的区别，往往只剩下指数的不同。
