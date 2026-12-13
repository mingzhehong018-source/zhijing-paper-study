# Rank and Rank-Nullity

*秩与秩零化度关系* · `mth028-rank`

假设一个调查系统收集三个地区的销售数据 $x_1,x_2,x_3$，却只公开两项统计量：前两个地区的合计，以及后两个地区的合计。

$$y_1=x_1+x_2,\qquad y_2=x_2+x_3.$$

如果你知道 $y_1=100,y_2=80$，能否恢复三个地区各自的销售额？

即使没有测量误差，也无法唯一恢复。设 $x_2=t$，则

$$\mathbf x=\begin{pmatrix}100-t\\t\\80-t\end{pmatrix}=\begin{pmatrix}100\\0\\80\end{pmatrix}+t\begin{pmatrix}-1\\1\\-1\end{pmatrix}.$$

若销售额要求非负，则 $0\le t\le80$，仍然存在许多可能。但数学上先研究允许任意实数输入的线性模型。

这里有三种输入自由度，输出却只能识别两个独立的量；剩余一个自由方向完全隐藏在统计结果背后。

如果再发布一项统计量 $y_3=y_1+y_2$，隐藏的方向会减少吗？不会，因为第三项没有提供任何独立的新信息。

**Rank 衡量的正是线性变换能够呈现多少个独立的输出方向，而 Nullity 衡量它无法区分多少个输入方向。** 两者之间存在一个精确的守恒关系。

## Definition — Rank

The **rank** of an $m\times n$ matrix $A$ is the dimension of its column space:

$$\boxed{\operatorname{rank}A=\dim(\operatorname{Col}A).}$$

The **nullity** of $A$ is the dimension of its null space:

$$\operatorname{nullity}A=\dim(\operatorname{Nul}A).$$

对于矩阵变换 $T:\mathbb R^n\to\mathbb R^m$，$T(\mathbf x)=A\mathbf x$，这两个数字研究的是不同的空间：

- Rank：$\operatorname{Range}T=\operatorname{Col}A\subseteq\mathbb R^m$ 的维数。
- Nullity：$\ker T=\operatorname{Nul}A\subseteq\mathbb R^n$ 的维数。

在调查例子中，

$$A=\begin{pmatrix}1&1&0\\0&1&1\end{pmatrix}.$$

第一、第三列是 $\mathbb R^2$ 的标准基，故整个列空间为 $\mathbb R^2$，Rank 为 $2$。解齐次方程得到

$$\operatorname{Nul}A=\operatorname{Span}\left\{\begin{pmatrix}-1\\1\\-1\end{pmatrix}\right\},$$

故 Nullity 为 $1$。

加入 $y_3$ 相当于添加第一行与第二行的和，新的输出为 $(y_1,y_2,y_1+y_2)^T$，虽然被记录成三个数字，但依然位于二维平面中，Rank 仍然是 $2$。

可见 Rank 不是输出数字的数量，也不是非零元素的数量，而是输出空间内部独立方向的数量。

## One Row Reduction, Two Dimensions

我们在寻找 Column Space 的基时已经知道：原矩阵的 Pivot Columns 构成其一组基。因此 Rank 就是主元列的数量。

另一方面，寻找 Null Space 的基时，每个 Free Variable 会生成一个基向量。这些基向量的自由变量分量组成 Identity Matrix，所以它们的独立性得到保证。

如果矩阵共有 $n$ 列，其中 $r$ 列为主元列，那么剩下 $n-r$ 列正好是非主元列。由此得到：

$$\dim(\operatorname{Col}A)=r,\qquad \dim(\operatorname{Nul}A)=n-r.$$

这不是两种恰好得出相似数字的方法，而是在对同一组列编号进行互补的分类。

```text
                   n input variables
        ┌─────────────────────────────────┐
        │ pivot variables │ free variables │
        └─────────────────────────────────┘
                  r              n-r
                  ↓               ↓
          dim(Col A)       dim(Nul A)
```

## Theorem — Rank-Nullity Theorem

If $A$ is an $m\times n$ matrix, then

$$\boxed{\operatorname{rank}A+\dim(\operatorname{Nul}A)=n.}$$

**Proof.** Let $r$ be the number of pivot columns of $A$. By the Pivot Column Theorem, $\operatorname{Col}A$ has a basis consisting of $r$ vectors, so $\operatorname{rank}A=r$.

The homogeneous system $A\mathbf x=\mathbf0$ has $n-r$ free variables. The basis constructed from these free variables contains exactly $n-r$ vectors, so $\dim(\operatorname{Nul}A)=n-r$.

Adding these two equalities gives $r+(n-r)=n$. $\square$

右侧一定是列数 $n$，而不是行数 $m$。因为被分配的是输入的自由度：变换能够独立呈现的部分，加上被隐藏的部分，恰好对应输入空间的全部维数。

## Reading the Same Matrix in Two Ways

取讲义中的矩阵

$$A=\begin{pmatrix}2&5&-3&-4&8\\0&-3&2&5&-7\\0&-6&4&14&-20\\0&-9&6&5&-6\end{pmatrix}.$$

执行 $R_3\leftarrow R_3-2R_2$、$R_4\leftarrow R_4-3R_2$，得到

$$\begin{pmatrix}2&5&-3&-4&8\\0&-3&2&5&-7\\0&0&0&4&-6\\0&0&0&-10&15\end{pmatrix}.$$

最后 $R_4\leftarrow R_4+\frac52R_3$：

$$A\sim\begin{pmatrix}2&5&-3&-4&8\\0&-3&2&5&-7\\0&0&0&4&-6\\0&0&0&0&0\end{pmatrix}.$$

主元在第 $1,2,4$ 列，所以

$$\operatorname{rank}A=3.$$

原矩阵的第一、第二、第四列构成一组列空间的基：

$$\mathcal B_{\operatorname{Col}A}=\left\{\begin{pmatrix}2\\0\\0\\0\end{pmatrix},\begin{pmatrix}5\\-3\\-6\\-9\end{pmatrix},\begin{pmatrix}-4\\5\\14\\5\end{pmatrix}\right\}.$$

现在把同一个阶梯形矩阵看成齐次方程组的系数矩阵。第三、第五个变量自由，令 $x_3=s,x_5=t$，则

$$4x_4-6t=0\implies x_4=\frac32t,$$

$$-3x_2+2s+5x_4-7t=0\implies x_2=\frac23s+\frac16t,$$

$$2x_1+5x_2-3s-4x_4+8t=0\implies x_1=-\frac16s-\frac{17}{12}t.$$

所以

$$\mathbf x=s\begin{pmatrix}-1/6\\2/3\\1\\0\\0\end{pmatrix}+t\begin{pmatrix}-17/12\\1/6\\0\\3/2\\1\end{pmatrix}.$$

两个基向量的第三、第五分量分别为 $(1,0)$ 与 $(0,1)$，保证线性无关，因此 $\dim(\operatorname{Nul}A)=2$。

$$\boxed{3+2=5.}$$

注意这里列空间是 $\mathbb R^4$ 的三维子空间，零空间是 $\mathbb R^5$ 的二维子空间。它们通常不是同一个环境中的两个互补子空间，不能简单地把 Col 与 Nul 中的向量相加。

## The Geometry Behind the Counting

如果把矩阵变换看作将原空间压缩为一个输出空间，Rank-Nullity 说明了每个输入方向的角色。

例如，$T:\mathbb R^3\to\mathbb R^2$ 定义为 $T(x,y,z)=(x,y)$。输出完整保留 $x,y$，却完全忽略 $z$。其 Rank 为 $2$，Nullity 为 $1$。更一般的变换不一定沿标准坐标轴压缩，但依然满足相同的维数关系。

事实上，可以选择一组零空间基 $\mathbf k_1,\ldots,\mathbf k_{n-r}$，再取原矩阵主元列对应的标准输入向量 $\mathbf e_{j_1},\ldots,\mathbf e_{j_r}$。这两组输入向量合起来构成 $\mathbb R^n$ 的一组基：若它们的线性组合为零，应用 $A$ 后，零空间向量全部消失，只剩独立的主元列的组合，于是标准输入向量的系数全为零；再由零空间基的独立性得到其他系数也为零。它们共有 $n$ 个向量，又能张成整个输入空间：任取 $\mathbf x$，其输出可由主元列表示，从 $\mathbf x$ 减去相应的标准输入向量组合，就得到零空间中的向量。

这是一种比计数更具体的理解：可以选取一套输入基，使其中 $r$ 个方向负责生成独立输出，其他 $n-r$ 个方向在变换下完全消失。这里的方向是人为选定的一组基，不是唯一的分解方式。

## How Much Can a Matrix Possibly Retain?

每个主元必须占用不同的行与列，因此

$$0\le \operatorname{rank}A\le\min(m,n).$$

再结合 Rank-Nullity：

$$\max(0,n-m)\le\dim(\operatorname{Nul}A)\le n.$$

这两个不等式能够在不进行任何矩阵计算的情况下判断某些情形是否可能。

例如，一个 $7\times9$ 矩阵的零空间维数为 $2$，那么 Rank 必须为 $9-2=7$。这没有违反行数上限，确实可能，例如 $[I_7\ 0_{7\times2}]$。

而一个 $6\times9$ 矩阵不可能有二维零空间。否则 Rank 必须为 $7$，但六行矩阵至多拥有六个主元。其 Nullity 至少为 $9-6=3$。

这个限制并不取决于具体矩阵的数值。只要输入维数大于输出维数，就一定存在非零输入被映射为零，无论我们怎样设计这个线性变换。

反过来，如果矩阵是零矩阵，Rank 为 $0$，Nullity 为 $n$；如果每一列都是主元列，Rank 为 $n$，Nullity 为 $0$。

Rank-Nullity 并不表示线性变换保存了多少比特的信息，而是一个关于实向量空间自由度的精确结论。它揭示了线性压缩的基本限制：**当独立的输出方向减少时，无法从输出中区分的输入方向必然增加。**
