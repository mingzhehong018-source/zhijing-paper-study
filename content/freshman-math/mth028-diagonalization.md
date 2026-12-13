# The Diagonalization Theorem

*对角化定理*

**有时候，问题本身并不复杂，只是我们选择了一个使它显得复杂的观察方式。**

想象有两间大小相同的房间，初始温度分别为 30°C 和 10°C。在一个理想化的热交换模型中，假设两间房间具有相同热容量，不与外界交换热量，每经过一段时间，温度按照下列规则更新：

$$
\begin{cases}
x'=\frac34x+\frac14y,\\[3pt]
y'=\frac14x+\frac34y.
\end{cases}
$$

连续进行几次热交换：

| Step | Room A (°C) | Room B (°C) |
|---:|---:|---:|
| 0 | 30 | 10 |
| 1 | 25 | 15 |
| 2 | 22.5 | 17.5 |
| 3 | 21.25 | 18.75 |
| 4 | 20.625 | 19.375 |

如果想知道第 100 次交换之后的温度，当然可以重复计算 100 次。

但仔细观察会发现，有两件事情始终在发生：两间房间的平均温度一直保持在 20°C，而温度差每次都缩小为原来的一半。

如果我们不再分别研究两间房间的温度，而是研究它们的**平均温度与温度差**，整个系统突然变得非常简单。

房间没有改变，热交换规则没有改变。改变的只是我们描述系统的方式。

这正是对角化的核心思想。

## Finding a Better Coordinate System

将刚才的热交换规则写成矩阵形式：

$$
A=\begin{pmatrix}\frac34&\frac14\\\frac14&\frac34\end{pmatrix},\qquad
\mathbf v=\begin{pmatrix}x\\y\end{pmatrix}.
$$

在 Standard Basis 下，每一个坐标的新值都受到两个旧坐标的影响，因此计算过程存在相互耦合。

但如果我们选择另外两种方向：

$$
\mathbf p_1=\begin{pmatrix}1\\1\end{pmatrix},\qquad
\mathbf p_2=\begin{pmatrix}1\\-1\end{pmatrix},
$$

就会发现

$$
A\mathbf p_1=\mathbf p_1,\qquad A\mathbf p_2=\frac12\mathbf p_2.
$$

第一种方向表示两间房间共同具有的温度成分，第二种方向表示它们之间的差异成分。经过矩阵变换之后，这两个方向没有相互混合，只是分别乘上了自己的倍率。

这正是之前学过的 Eigenvectors 和 Eigenvalues。

但我们以前研究特征向量，主要是在寻找矩阵作用下的特殊方向。现在我们有了一个更加重要的问题：

**如果这些特殊方向足够多，能够组成整个空间的一组基，那么是否可以用它们重新描述所有向量？**

在这个例子中，答案是肯定的。任意向量都可以唯一写成

$$
\begin{pmatrix}x\\y\end{pmatrix}
=\underbrace{\frac{x+y}{2}}_{c_1}\begin{pmatrix}1\\1\end{pmatrix}
+\underbrace{\frac{x-y}{2}}_{c_2}\begin{pmatrix}1\\-1\end{pmatrix}.
$$

这里 $c_1$ 是平均温度，$c_2$ 是半温差。两个系数完全决定原向量，而且分别满足

$$
c_1'=c_1,\qquad c_2'=\frac12 c_2.
$$

原本相互耦合的两个更新方程，变成了两个独立的标量方程。

## Definition — Diagonalization

A matrix $A\in\mathbb R^{n\times n}$ is **diagonalizable over $\mathbb R$** if there exists an invertible real matrix $P$ and a real diagonal matrix $D$ such that

$$
\boxed{P^{-1}AP=D.}
$$

Equivalently,

$$
\boxed{A=PDP^{-1}.}
$$

其中，$A$ 是原坐标系统下的变换矩阵；$P$ 的列向量组成一组新的基；$P^{-1}$ 将原坐标转换为新坐标；$D$ 描述同一个线性变换在新坐标系统中的作用。

对角化不是把原来的矩阵随意修改成对角矩阵，也不是删除所有非对角元素。它是在寻找一套坐标系统，使原本相互混合的线性变换能够表现为各个坐标的独立缩放。

## Why Must P Consist of Eigenvectors?

假设我们希望找到一组新基

$$
P=(\mathbf p_1,\mathbf p_2,\ldots,\mathbf p_n)
$$

使得

$$
P^{-1}AP=\begin{pmatrix}\lambda_1&&0\\&\ddots&\\0&&\lambda_n\end{pmatrix}=D.
$$

两边左乘 $P$，得到

$$
AP=PD.
$$

现在分别观察两边的列。左侧的 $A$ 对 $P$ 的每一列施加线性变换；右侧的对角矩阵只对 $P$ 的每一列施加独立的缩放。

$$
\begin{aligned}
AP&=(A\mathbf p_1,\ldots,A\mathbf p_n),\\
PD&=(\lambda_1\mathbf p_1,\ldots,\lambda_n\mathbf p_n).
\end{aligned}
$$

因此，矩阵等式成立，当且仅当每一列都满足

$$
A\mathbf p_i=\lambda_i\mathbf p_i,\qquad i=1,\ldots,n.
$$

而 $P$ 必须可逆，意味着它的每一列都是非零向量，并且全部列向量线性无关。

这恰好就是我们正在寻找的特征向量基。

## Theorem — The Diagonalization Theorem

An $n\times n$ real matrix $A$ is diagonalizable over $\mathbb R$ if and only if $A$ has $n$ linearly independent real eigenvectors.

More precisely, for an invertible matrix $P=(\mathbf p_1,\ldots,\mathbf p_n)$ and a diagonal matrix $D=\operatorname{diag}(\lambda_1,\ldots,\lambda_n)$,

$$
A=PDP^{-1}\iff A\mathbf p_i=\lambda_i\mathbf p_i\quad(i=1,\ldots,n).
$$

**Proof.**

($\Rightarrow$) 若 $A=PDP^{-1}$，则 $AP=PD$。逐列读取等式，得到 $A\mathbf p_i=\lambda_i\mathbf p_i$。因为 $P$ 可逆，$\mathbf p_1,\ldots,\mathbf p_n$ 都非零且线性无关。因此它们是 $n$ 个线性无关的特征向量。

($\Leftarrow$) 若 $A$ 具有 $n$ 个线性无关的特征向量 $\mathbf p_i$，令 $P$ 以这些向量为列，并将各自对应的特征值按相同顺序放入 $D$。于是

$$
AP=(\lambda_1\mathbf p_1,\ldots,\lambda_n\mathbf p_n)=PD.
$$

线性无关保证 $P$ 可逆，故右乘 $P^{-1}$ 得 $A=PDP^{-1}$。$\square$

这组由特征向量组成的基称为 **Eigenvector Basis**。

特征向量不是对角化过程中碰巧有用的工具。它们恰好是我们想寻找的、不会彼此混合的坐标方向。

## Three Steps of the Same Transformation

回到最初的热交换模型。选择

$$
P=\begin{pmatrix}1&1\\1&-1\end{pmatrix},\qquad
P^{-1}=\frac12\begin{pmatrix}1&1\\1&-1\end{pmatrix},\qquad
D=\begin{pmatrix}1&0\\0&\frac12\end{pmatrix}.
$$

注意 $D$ 中的 $1$ 对应 $P$ 的第一列，$\frac12$ 对应第二列。

整个热交换可以理解为三个连续的操作：

$$
\underbrace{\begin{pmatrix}30\\10\end{pmatrix}}_{\text{original}}
\xrightarrow{P^{-1}}
\underbrace{\begin{pmatrix}20\\10\end{pmatrix}}_{\text{new coordinates}}
\xrightarrow{D}
\underbrace{\begin{pmatrix}20\\5\end{pmatrix}}_{\text{scaled}}
\xrightarrow{P}
\underbrace{\begin{pmatrix}25\\15\end{pmatrix}}_{\text{result}}.
$$

从右向左阅读 $A=PDP^{-1}$，就能够理解每个矩阵的职责：先换一种语言描述原向量，在新语言中完成简单的缩放，再把结果翻译回原来的坐标。

我们还可以直接验证

$$
PDP^{-1}=\frac12\begin{pmatrix}1&\frac12\\1&-\frac12\end{pmatrix}\begin{pmatrix}1&1\\1&-1\end{pmatrix}
=\begin{pmatrix}\frac34&\frac14\\\frac14&\frac34\end{pmatrix}.
$$

## The Power of the New Coordinates

在新坐标中，共同温度成分一直保持不变，差异成分每次减半。因此经过 $k$ 次热交换之后，

$$
c_{1,k}=20,\qquad c_{2,k}=10\left(\frac12\right)^k.
$$

再通过 $P$ 返回原来的坐标：

$$
\begin{pmatrix}x_k\\y_k\end{pmatrix}
=\begin{pmatrix}20+10\cdot 2^{-k}\\20-10\cdot 2^{-k}\end{pmatrix}.
$$

我们甚至不需要实际计算第 100 次热交换，就已经知道长期会发生什么：由于 $2^{-k}\to0$，两间房间都趋向 20°C。

这正是利用对角化研究重复矩阵作用的思想。矩阵幂公式及其完整计算将在专门节点中展开。

## When a Better Coordinate System Does Not Exist

并非所有矩阵都能够找到这样一套理想的坐标系统。

考虑两个具有完全相同特征值的矩阵：

$$
I=\begin{pmatrix}1&0\\0&1\end{pmatrix},\qquad
J=\begin{pmatrix}1&1\\0&1\end{pmatrix}.
$$

两者的 Characteristic Polynomial 都是 $(t-1)^2$。

对于 $I$，每一个非零向量都是特征向量，因此可以轻松找到一组特征向量基。

对于 $J$，求解

$$
(J-I)\mathbf v=\begin{pmatrix}0&1\\0&0\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}=\mathbf0
$$

得到 $y=0$。它的 Eigenspace 为

$$
E_1=\operatorname{Span}\left\{\begin{pmatrix}1\\0\end{pmatrix}\right\}.
$$

只有一个独立的特征方向，无法组成二维空间的一组基。因此 $J$ 不可对角化。

这说明，特征值重复出现并不是失败的直接原因。真正的问题是，它有没有提供足够多的独立特征向量。

此外，“足够多”必须在指定的数域中理解。本课程主要讨论实对角化；一个实矩阵没有实特征值时，就不能在实数域找到特征向量基。复数域可能给出不同的结论，属于课程范围之外的延伸。

## What Has Actually Changed?

回顾这整件事，我们从来没有改变原本的线性变换。$A$ 和 $D$ 是同一个变换在不同基底下的两种矩阵表示。

我们只是寻找了一种更容易理解它的语言。

在原来的语言中，各个坐标相互影响；在特征向量构成的语言中，各个成分独立变化。这种思想远不止用于矩阵运算。分离复杂系统中彼此耦合的成分，也是研究动力系统、微分方程和许多数值计算问题的重要方式。

不过，对角化本身不保证长期稳定，也不要求新基正交；长期行为仍取决于特征值的大小和初始向量在各个特征方向上的成分。

**对角化不是让一个复杂对象变成另一个简单对象，而是找到足够好的视角，看清它原本就具有的结构。**
