# Pivot Positions and Columns

*主元位置与主元列*

`mth028-pivots` · MTH028 / Section 1.2

**矩阵中的关键位置并不取决于某个数字最初是不是零，而取决于消除已经掌握的信息之后，哪里还存在新的信息。**

观察这个矩阵：

$$A=\begin{bmatrix}0&2&4\\1&3&5\\2&6&10\end{bmatrix}.$$

左上角是零。如果我们直接根据原矩阵的非零元素寻找关键位置，很容易认为第一行的第二个元素 2 才是第一个关键元素。

但只要交换前两行，再消除第三行中的第一列元素，就得到

$$A\sim\begin{bmatrix}1&3&5\\0&2&4\\0&0&0\end{bmatrix}.$$

继续化简：

$$\xrightarrow{R_2\leftarrow R_2/2}\begin{bmatrix}1&3&5\\0&1&2\\0&0&0\end{bmatrix}\xrightarrow{R_1\leftarrow R_1-3R_2}\begin{bmatrix}1&0&-1\\0&1&2\\0&0&0\end{bmatrix}.$$

现在，我们看到两个 Leading 1，分别位于 $(1,1)$ 和 $(2,2)$。

这两个位置才是原矩阵的 Pivot Positions。

值得注意的是，原矩阵的 $(1,1)$ 位置原本为零。一个位置可以是 Pivot Position，却并不要求它原来的元素非零。

这就是为什么要区分位置、列与实际用于消元的数值。

## Three Objects That Look Similar

**Definition — Pivot Position**

A pivot position in a matrix $A$ is a location in $A$ that corresponds to a leading 1 in the reduced row echelon form of $A$.

**Definition — Pivot Column**

A pivot column of a matrix $A$ is a column of $A$ that contains a pivot position.

**Definition — Pivot**

A pivot is a nonzero entry in a pivot position of a matrix during row reduction, used to create zeros in its column by elementary row operations.

在文章开头的例子中：

| Object | Result |
|---|---|
| Pivot Positions | $(1,1),(2,2)$ |
| Pivot Columns | Columns 1 and 2 of the original matrix $A$ |
| Pivots used in the displayed reduction | $1,2$ |
| Leading 1s in RREF | $1,1$ |

原矩阵的主元列是

$$\begin{bmatrix}0\\1\\2\end{bmatrix},\qquad\begin{bmatrix}2\\3\\6\end{bmatrix},$$

不是 RREF 中的前两列 $\begin{bmatrix}1\\0\\0\end{bmatrix}$ 与 $\begin{bmatrix}0\\1\\0\end{bmatrix}$。RREF 提供的是列号；如果题目要求原矩阵的列向量，则需要回到原矩阵读取。

## How a Pivot Column Is Discovered

为什么有些列能够提供新的 Pivot，而有些列只能被跳过？

考虑课件中的矩阵（暂时将五列全部视为普通矩阵的列）：

$$A=\begin{bmatrix}0&-3&-6&4&9\\-1&-2&-1&3&1\\-2&-3&0&3&-1\\1&4&5&-9&-7\end{bmatrix}.$$

第一列不是全零列，但第一行第一列为零。为了使用第一列，选择第四行中的 1，交换 $R_1,R_4$：

$$\begin{bmatrix}\boxed{1}&4&5&-9&-7\\-1&-2&-1&3&1\\-2&-3&0&3&-1\\0&-3&-6&4&9\end{bmatrix}.$$

第一个 Pivot 为 1，位置为 $(1,1)$。

消除下方第一列的非零元素，执行 $R_2\leftarrow R_2+R_1$，$R_3\leftarrow R_3+2R_1$：

$$\begin{bmatrix}1&4&5&-9&-7\\0&\boxed{2}&4&-6&-6\\0&5&10&-15&-15\\0&-3&-6&4&9\end{bmatrix}.$$

现在剩余三行中的最左侧非零列是第二列。以 2 为 Pivot，执行

$$R_3\leftarrow R_3-\frac52R_2,\qquad R_4\leftarrow R_4+\frac32R_2.$$

得到

$$\begin{bmatrix}1&4&5&-9&-7\\0&2&4&-6&-6\\0&0&0&0&0\\0&0&0&-5&0\end{bmatrix}.$$

仔细观察第三列：它并不是整个矩阵的全零列。第一、二行在第三列仍有非零元素 5 和 4。

但在**尚未处理的第三、四行**中，第三列全部为零。我们已经无法在第三列发现新的 Leading Entry，因此必须跳过第三列。

第四列则不同，最后一行有非零元素 $-5$。交换 $R_3,R_4$，得到 REF：

$$U=\begin{bmatrix}\boxed{1}&4&5&-9&-7\\0&\boxed{2}&4&-6&-6\\0&0&0&\boxed{-5}&0\\0&0&0&0&0\end{bmatrix}.$$

从这个 REF 就能够确定：

$$\boxed{\text{Pivot Positions: }(1,1),(2,2),(3,4).}$$

$$\boxed{\text{Pivot Columns: }1,2,4.}$$

本次消元所用的 Pivots 为 $1,2,-5$。如果题目要求指出原矩阵中的 Pivot Positions，可以把位置标回原矩阵：

$$A=\begin{bmatrix}\boxed{0}&-3&-6&4&9\\-1&\boxed{-2}&-1&3&1\\-2&-3&0&\boxed{3}&-1\\1&4&5&-9&-7\end{bmatrix}.$$

这些被框出的原始元素是 $0,-2,3$，而不是实际用于消元的 $1,2,-5$。这正是课件提醒不要混淆的地方。

## Why the Third Column Has No Pivot

我们可以进一步研究刚才被跳过的第三列。

将 $A$ 的前四列依次记作 $\mathbf a_1,\mathbf a_2,\mathbf a_3,\mathbf a_4$。比较前三列的原始数值：

$$\mathbf a_1=\begin{bmatrix}0\\-1\\-2\\1\end{bmatrix},\quad\mathbf a_2=\begin{bmatrix}-3\\-2\\-3\\4\end{bmatrix},\quad\mathbf a_3=\begin{bmatrix}-6\\-1\\0\\5\end{bmatrix}.$$

实际上有

$$\boxed{\mathbf a_3=-3\mathbf a_1+2\mathbf a_2.}$$

逐项验证：$0-6=-6$，$3-4=-1$，$6-6=0$，$-3+8=5$。

这条关系不是从几何图形中猜出的。刚才的 REF 已经透露出它：第三列的前两项为 5、4，寻找数 $s,t$ 使它等于前两列的组合：

$$\begin{cases}s+4t=5,\\2t=4.\end{cases}$$

所以 $t=2,s=-3$。

为什么这一关系能够从 REF 传回原矩阵？因为同一次行变换对每一列使用同一种加法、数乘或交换规则。若某列等于其他列的固定系数之和，执行行变换后这个关系仍成立；再使用逆变换，关系也能够反向恢复。

我们由此得到一个有价值的预告：没有 Pivot 的列并不一定是零列；它可能只是没有提供前面列尚未提供的新方向。后续 Linear Combinations 与 Linear Independence 将使这一思想更加严格。

## Why Pivot Positions Do Not Depend on the Chosen Path

我们已经知道 RREF 唯一，因此通过 RREF 确定的 Pivot Positions 自然唯一。

但课件还告诉我们：甚至不必把矩阵继续化简到 RREF，在任意 REF 中观察 Leading Entries 就足够了。

为什么？

设 $U$ 已经是一个 REF，Leading Entries 位于

$$(1,j_1),(2,j_2),\ldots,(r,j_r),\qquad j_1<\cdots<j_r.$$

从最右侧的 Leading Entry 开始向上清理。首先将它所在行缩放到 Leading Entry 为 1，然后用这一行消除该列上方的元素。

由于这一行在 $j_r$ 之前全部为零，所以清除上方元素时，不会改变任何更靠左的 Leading Entry。继续对 $j_{r-1},j_{r-2},\ldots$ 做相同操作，也不会改变它们原本的起始列。

最后得到 RREF，而 Leading Entries 的位置始终不变。

既然 RREF 唯一，任何 REF 中的 Leading Entries 都必须在相同位置。可变的是具体消元所用的数，不变的是这些关键列号与位置。

例如，矩阵

$$B=\begin{bmatrix}2&4\\3&6\end{bmatrix}$$

可以直接用 2 作 Pivot，也可以交换两行用 3 作 Pivot。两条路径分别得到

$$\begin{bmatrix}2&4\\0&0\end{bmatrix},\qquad\begin{bmatrix}3&6\\0&0\end{bmatrix},$$

但 Pivot Position 都只有 $(1,1)$。

## The Rightmost Column Requires Special Attention

如果把一个矩阵解释成 Augmented Matrix，就需要区分系数列和最右侧常数列。

例如

$$\left[\begin{array}{rr|r}1&2&3\\0&0&5\end{array}\right]$$

有两个 Pivot Positions：$(1,1)$ 与 $(2,3)$。但第三列不是第三个未知量的系数，它是右侧常数列。第二行表达的是 $0=5$，所以原系统无解。

因此，不能看到两个 Pivots 就断言两个未知量都能确定。需要先理解每一列在问题中的角色。

Pivot 将成为一个非常高效的结构指标：我们不必把所有数值都计算出来，就能够定位哪些列有关键作用、哪些未知量仍然自由，以及何时系统出现矛盾。
