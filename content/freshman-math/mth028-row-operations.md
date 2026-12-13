# Elementary Row Operations

*初等行变换*

`mth028-row-operations` · MTH028 / Section 1.1

**消元不是删除信息，而是重新组织信息，使原本混合在一起的未知量能够被分别观察。**

在解线性方程组时，我们早已习惯将一条方程乘上某个数，再加到另一条方程上。但是这种操作究竟为什么可靠？为什么可以改变方程，却不改变答案？

考虑

$$\begin{cases}x+2y=7,\\3x+5y=19.\end{cases}$$

如果想单独确定 $y$，就需要让两条方程中 $x$ 的贡献恰好抵消。

第二式减去第一式的三倍：

$$(3x+5y)-3(x+2y)=19-21,$$

得到 $-y=-2$，所以 $y=2$。第一式再给出 $x=3$。

我们可以把这次消元直接写在 Augmented Matrix 上：

$$\left[\begin{array}{rr|r}1&2&7\\3&5&19\end{array}\right]
\xrightarrow{R_2\leftarrow R_2-3R_1}
\left[\begin{array}{rr|r}1&2&7\\0&-1&-2\end{array}\right].$$

这里的 $R_i$ 表示当前矩阵的第 $i$ 行。新的第二行不再含有 $x$，因为我们主动构造了一条只与 $y$ 有关的信息。

## Discovering the Three Operations

要对任意规模的方程组进行消元，至少需要处理三种困难。

### 1. Replacement — 消除不需要的系数

假设第 $i$ 行和第 $j$ 行在某一列的元素分别是 $q$ 和 $p$，其中 $p\ne0$。我们想消除第 $i$ 行的 $q$，同时保留第 $j$ 行。

寻找一个数 $c$，使得

$$q+cp=0.$$

解得 $c=-q/p$，于是所需操作为

$$\boxed{R_i\leftarrow R_i-\frac qp R_j.}$$

乘数并非凭感觉选择，而是由希望制造的零决定。

### 2. Interchange — 找到可以使用的非零系数

如果矩阵左上角恰好为零，是否意味着无法消元？

例如

$$\left[\begin{array}{rr|r}0&2&8\\3&1&7\end{array}\right].$$

第一行无法用来消除第二行的 $x_1$，因为第一行没有 $x_1$。但第二行有。只需交换两条方程的顺序：

$$\xrightarrow{R_1\leftrightarrow R_2}\left[\begin{array}{rr|r}3&1&7\\0&2&8\end{array}\right].$$

方程必须同时成立，但并不规定哪条方程必须先写。

### 3. Scaling — 让系数变成容易读取的形式

如果有一条方程 $3x_1=12$，则两边同时除以 3，得到 $x_1=4$。

在矩阵语言中，这是

$$R_i\leftarrow \frac13R_i.$$

但如果乘以零，原本的 $3x_1=12$ 就变成 $0=0$，关于 $x_1$ 的信息全部消失。因此乘数必须非零。

**Definition — Elementary Row Operations**

The three elementary row operations on a matrix are:

1. **Row Replacement:** Replace one row by the sum of itself and a scalar multiple of another row, $R_i\leftarrow R_i+cR_j$, where $i\ne j$.
2. **Row Interchange:** Interchange two rows, $R_i\leftrightarrow R_j$.
3. **Row Scaling:** Multiply every entry of a row by a nonzero scalar, $R_i\leftarrow cR_i$, where $c\ne0$.

Every operation acts on the entire row, including the right-hand-side entry if the matrix is augmented.

## Why These Operations Preserve Solutions

真正关键的性质是 Reversibility（可逆性）。

| Operation | Inverse operation |
|---|---|
| $R_i\leftarrow R_i+cR_j$ | $R_i\leftarrow R_i-cR_j$ |
| $R_i\leftrightarrow R_j$ | $R_i\leftrightarrow R_j$ |
| $R_i\leftarrow cR_i$ | $R_i\leftarrow (1/c)R_i$ |

例如，原来的第 $i$ 条方程为 $L_i(\mathbf x)=b_i$，第 $j$ 条为 $L_j(\mathbf x)=b_j$，其中 $L_i,L_j$ 表示各自左侧的线性表达式。

执行 Replacement 后，第 $i$ 条方程变成

$$L_i(\mathbf x)+cL_j(\mathbf x)=b_i+cb_j.$$

原系统的任意解必然满足新方程，所以没有丢失原有解。

反过来，新系统中仍然保留 $L_j(\mathbf x)=b_j$。从新方程减去它的 $c$ 倍，便恢复了 $L_i(\mathbf x)=b_i$。因此新系统的任意解也是原系统的解。

这两个方向都成立，才保证我们没有增加额外解。

**Definition — Row Equivalence**

Two matrices $A$ and $B$ are row equivalent if there is a finite sequence of elementary row operations that transforms $A$ into $B$. We write $A\sim B$.

**Theorem — Preservation of Solution Sets**

If the augmented matrices of two linear systems in the same ordered variables are row equivalent, then the two systems have exactly the same solution set.

**Proof.** Each elementary row operation on an augmented matrix is a reversible transformation of its associated system. Replacement preserves both directions of implication, as shown above. Interchange changes only the order of equations. Scaling by a nonzero scalar preserves equivalence because division by that scalar recovers the original equation. Thus each operation preserves the solution set. A finite sequence of such operations preserves it as well. $\blacksquare$

## Follow the Information Through a Three-Variable System

现在完整求解课件中的系统：

$$\begin{cases}x_1-2x_2+x_3=0,\\2x_2-8x_3=8,\\5x_1-5x_3=10.\end{cases}$$

写成增广矩阵：

$$\left[\begin{array}{rrr|r}1&-2&1&0\\0&2&-8&8\\5&0&-5&10\end{array}\right].$$

第一行可以帮助我们消除下方的 $x_1$。第三行的第一项是 5，所以减去第一行的五倍：

$$\xrightarrow{R_3\leftarrow R_3-5R_1}
\left[\begin{array}{rrr|r}1&-2&1&0\\0&2&-8&8\\0&10&-10&10\end{array}\right].$$

第三条方程现在成为 $10x_2-10x_3=10$，不再涉及 $x_1$。

接下来让第二行的首个非零系数变为 1：

$$\xrightarrow{R_2\leftarrow R_2/2}
\left[\begin{array}{rrr|r}1&-2&1&0\\0&1&-4&4\\0&10&-10&10\end{array}\right].$$

第三行减去新的第二行的十倍：

$$\xrightarrow{R_3\leftarrow R_3-10R_2}
\left[\begin{array}{rrr|r}1&-2&1&0\\0&1&-4&4\\0&0&30&-30\end{array}\right].$$

注意第三行的第三项为 $-10-10(-4)=30$，常数项为 $10-10(4)=-30$。

现在我们已经单独确定 $x_3=-1$。接着将第三行除以 30，并利用它消除上方的 $x_3$：

$$\xrightarrow{R_3\leftarrow R_3/30}
\left[\begin{array}{rrr|r}1&-2&1&0\\0&1&-4&4\\0&0&1&-1\end{array}\right]$$

$$\xrightarrow{\substack{R_1\leftarrow R_1-R_3\\R_2\leftarrow R_2+4R_3}}
\left[\begin{array}{rrr|r}1&-2&0&1\\0&1&0&0\\0&0&1&-1\end{array}\right].$$

最后消除第一行中的 $x_2$：

$$\xrightarrow{R_1\leftarrow R_1+2R_2}
\left[\begin{array}{rrr|r}1&0&0&1\\0&1&0&0\\0&0&1&-1\end{array}\right].$$

于是直接读取

$$\boxed{(x_1,x_2,x_3)=(1,0,-1).}$$

验证原式：$1-2(0)-1=0$，$2(0)-8(-1)=8$，$5(1)-5(-1)=10$。每条原始方程都成立。

仔细回看整个过程，我们首先让下方方程涉及的未知量越来越少，再利用已经确定的未知量清理上方方程。这不是随机试算，而是一种可以推广的顺序。

## Reversible Does Not Mean Commutative

虽然每种初等行变换都可逆，但不同操作的先后顺序一般不能交换。

用最简单的矩阵观察这一点：

$$M=\begin{bmatrix}1&0\\0&1\end{bmatrix}.$$

先做 $R_1\leftarrow R_1+R_2$，再做 $R_2\leftarrow2R_2$：

$$M\longrightarrow\begin{bmatrix}1&1\\0&1\end{bmatrix}\longrightarrow\begin{bmatrix}1&1\\0&2\end{bmatrix}.$$

如果反过来：

$$M\longrightarrow\begin{bmatrix}1&0\\0&2\end{bmatrix}\longrightarrow\begin{bmatrix}1&2\\0&2\end{bmatrix}.$$

结果不同。这是因为第二次操作使用的是第一次操作之后的当前行，而不是最初矩阵中的行。

还有一个常见陷阱：$R_i\leftarrow R_i+cR_i$ 不是定义中的 Replacement。它等价于 Scaling by $1+c$；当 $c=-1$ 时整行被抹去，操作不可逆。

## What Should We Aim For?

前面的例子最终出现了左侧为单位阵的增广矩阵，但并非所有系统都可以化成这种形状。某些系统会出现全零行，某些变量无法被单独确定，还有些系统会出现 $0=5$ 这样的矛盾。

因此，下一步需要寻找一种对所有矩阵都适用、容易读取结构的目标形态，而不只是要求左侧变成对角线上的 1。

这就是 Echelon Form 和 Row Reduction Algorithm 的出发点：只使用可逆变换，把原本隐藏在许多约束中的信息整理成清晰的层级。
