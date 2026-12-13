# Elementary Matrices

初等矩阵 · MTH028 / §2.2

**Node ID:** `mth028-elementary-matrices`

**把一次行操作写成矩阵，就能把一连串消元变成可以组合、记录和撤销的线性运算。**

当我们对一个矩阵执行 Row Reduction 时，通常会在旁边写下诸如 $R_2\leftarrow R_2-3R_1$ 的指令。这些符号告诉我们怎样改变矩阵，但它们本身还不是矩阵。

既然矩阵乘法可以表达旋转、投影和各种线性变换，那么一次简单的行操作能不能也由一个矩阵表达？如果可以，一连串消元就不再只是写在纸边的操作记录，而是一个能够被相乘、被保存、甚至被逆转的数学对象。

## Discovering the Matrix of a Row Operation

设 $A$ 有三行，暂时不关心它有多少列：

$$A=\begin{pmatrix}—\mathbf r_1—\\—\mathbf r_2—\\—\mathbf r_3—\end{pmatrix},$$

其中 $\mathbf r_i$ 表示第 $i$ 个 row vector。我们希望保留前两行，将第三行替换为 $\mathbf r_3-4\mathbf r_1$。

矩阵乘法的行视角正好给出所需工具：$EA$ 的第 $i$ 行是 $A$ 的各行按 $E$ 第 $i$ 行的系数所作的线性组合。于是直接写出每一行的组合规则：

$$E=\begin{pmatrix}1&0&0\\0&1&0\\-4&0&1\end{pmatrix}.$$

$$EA=\begin{pmatrix}—\mathbf r_1—\\—\mathbf r_2—\\—(\mathbf r_3-4\mathbf r_1)—\end{pmatrix}.$$

这个 $E$ 只记录操作规则，不依赖 $A$ 的具体内容。换一个有三行的矩阵，同一个 $E$ 仍然执行相同的操作。

而且，$E$ 本身恰好可以通过对 $I_3$ 执行 $R_3\leftarrow R_3-4R_1$ 得到。

这不是巧合。若一个矩阵 $E$ 能对任何三行矩阵执行该规则，那么让输入取 $I_3$，就有 $EI_3=E$。因此，操作在单位矩阵上留下的结果，就是表示该操作的矩阵。

## Definition — Elementary Matrix

An elementary matrix is a square matrix obtained by performing a single elementary row operation on an identity matrix.

如果原矩阵是 $m\times n$，行操作所对应的 Elementary Matrix 的尺寸为 $m\times m$。它由行数决定，而不是由列数决定。

三种 Elementary Row Operations 分别对应三种可逆矩阵。下面以三行矩阵为例：

| Row operation | Elementary matrix $E$ | Reverse operation |
|---|---|---|
| $R_1\leftrightarrow R_2$ | $\begin{pmatrix}0&1&0\\1&0&0\\0&0&1\end{pmatrix}$ | $R_1\leftrightarrow R_2$ |
| $R_3\leftarrow 5R_3$ | $\begin{pmatrix}1&0&0\\0&1&0\\0&0&5\end{pmatrix}$ | $R_3\leftarrow R_3/5$ |
| $R_3\leftarrow R_3-4R_1$ | $\begin{pmatrix}1&0&0\\0&1&0\\-4&0&1\end{pmatrix}$ | $R_3\leftarrow R_3+4R_1$ |

注意 Row Scaling 的倍数必须非零；Row Replacement 的来源行与目标行必须不同。否则操作可能丢失信息，无法恢复原矩阵。

**Theorem — Left Multiplication by Elementary Matrices**

Let $A$ be an $m\times n$ matrix. If an elementary row operation transforms $A$ into $B$, and the same operation transforms $I_m$ into $E$, then $B=EA$.

为什么这个结论覆盖所有情况？可以从列视角再看一次：对 $A$ 的一行做操作，实际上是在同时修改每一列的相应坐标。对单个列向量而言，这是一个线性变换，标准矩阵恰好是各标准基向量的变换结果，即操作后的 $I_m$。所以对每一列 $\mathbf a_j$ 的结果是 $E\mathbf a_j$，全部排列起来正好是 $EA$。

## A Small Experiment: The Same Operation on Different Data

取

$$A=\begin{pmatrix}2&1\\4&5\\3&7\end{pmatrix},\qquad E=\begin{pmatrix}1&0&0\\-2&1&0\\0&0&1\end{pmatrix}.$$

这里 $E$ 对应 $R_2\leftarrow R_2-2R_1$。直接消元与矩阵乘法给出同样结果：

$$EA=\begin{pmatrix}2&1\\0&3\\3&7\end{pmatrix}.$$

注意 $A$ 是 $3\times2$，而 $E$ 是 $3\times3$。无论右侧有两列、十列，还是还有若干增广列，$E$ 都能对它们同时实施这项行操作。

如果接下来再做 $R_2\leftarrow R_2/3$，记其初等矩阵为 $F=\operatorname{diag}(1,1/3,1)$，最终结果就是

$$F(EA)=(FE)A.$$

第一步 $E$ 在最右侧，第二步 $F$ 在其左侧。这与此前 Composition of Transformations 的顺序完全一致。

## Why Every Elementary Matrix Is Invertible

**Theorem — Inverse of an Elementary Matrix**

Every elementary matrix $E$ is invertible. Its inverse $E^{-1}$ is the elementary matrix corresponding to the reverse row operation.

证明不需要计算 determinant（行列式）。每一种合法行操作都存在反向操作：交换两次回到原状；乘以非零数 $k$ 再乘以 $1/k$ 回到原状；向一行加上另一行的 $k$ 倍，再减去同一行的 $k$ 倍回到原状。

记反向操作的矩阵为 $F$。因为从 $I_m$ 出发，先执行 $E$ 再执行 $F$ 得到 $I_m$，所以 $FE=I_m$；相反顺序也得到 $EF=I_m$。由逆矩阵的定义，$F=E^{-1}$。

例如

$$\begin{pmatrix}1&0&0\\0&1&0\\-4&0&1\end{pmatrix}^{-1}=\begin{pmatrix}1&0&0\\0&1&0\\4&0&1\end{pmatrix}.$$

这也解释了为什么初等行操作不会改变线性方程组的解集：

$$A\mathbf x=\mathbf b\quad\Longleftrightarrow\quad EA\mathbf x=E\mathbf b.$$

左到右乘 $E$，右到左乘 $E^{-1}$。只要对系数和右端项做同一操作，原方程和新方程就携带完全等价的约束。

## Left versus Right: Which Object Is Being Mixed?

假设 $A$ 是 $m\times n$ 矩阵。左乘 $m\times m$ 矩阵会混合它的 rows；右乘 $n\times n$ 矩阵则会混合它的 columns。

看一个容易混淆的例子。取

$$E=\begin{pmatrix}1&0\\3&1\end{pmatrix},\qquad A=\begin{pmatrix}1&2\\4&5\end{pmatrix}.$$

$$EA=\begin{pmatrix}1&2\\7&11\end{pmatrix},\qquad AE=\begin{pmatrix}7&2\\19&5\end{pmatrix}.$$

左乘时执行 $R_2\leftarrow R_2+3R_1$，右乘同一个 $E$ 时却执行 $C_1\leftarrow C_1+3C_2$。

要让右乘执行 $C_2\leftarrow C_2+3C_1$，应该取

$$E'=\begin{pmatrix}1&3\\0&1\end{pmatrix}=E^T.$$

为什么目标和来源交换了？因为在 $EA$ 中，$E$ 的第二行决定第二行怎样形成；而在 $AE$ 中，$E$ 的第一列决定第一列怎样形成。

一般地，若某个初等列操作将 $I_n$ 变为 $F$，对 $m\times n$ 的 $A$ 实施该操作所得结果就是 $AF$。此处的单位矩阵是 $I_n$，不是 $I_m$。

我们不能像使用行操作那样，直接对 $[A\mid\mathbf b]$ 的系数列随意做列操作并宣称未知量保持不变。右乘得到 $AF\mathbf y=\mathbf b$ 时，对应的原未知量是 $\mathbf x=F\mathbf y$。

## From Instructions to an Algebraic Record

如果连续执行 $p$ 次行操作，所得到的新矩阵为

$$B=E_pE_{p-1}\cdots E_1A.$$

即使不再保留每一步的中间矩阵，只要保留这个乘积，就知道整个过程如何作用于其他具有同样行数的矩阵。

如果这些操作恰好把方阵 $A$ 化成 $I_n$，那么这个乘积与 $A^{-1}$ 有什么关系？这正是下一节寻找一般矩阵的逆的出发点。

*Course reference: W6-W7 (Ch2.1-2.3), PDF pp. 34–38. For right multiplication the identity size is $n$, as required by the matrix dimensions.*
