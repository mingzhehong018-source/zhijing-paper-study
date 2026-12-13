# Row Reduction Algorithm

*行化简算法*

`mth028-row-reduction` · MTH028 / Section 1.2

**一个可靠的消元算法，不需要猜测最终答案，只需要保证每一步都把尚未整理的矩阵变小，同时不破坏已经取得的结果。**

在简单的二元方程组中，我们很容易判断先消去哪个变量。但当矩阵拥有许多行和列时，依靠直觉选择行变换就不再可靠。

例如，如果一个矩阵的第一列全部为零，应该做什么？如果某一行在消元过程中变为全零行，又应该在哪里寻找下一个 Pivot？如果未知量比方程多，还能否用同一套算法处理？

Row Reduction Algorithm 的设计，就是为了让这些看似不同的情形拥有统一的处理方式。

## Deriving the Forward Phase

设当前正在处理的矩阵部分为

$$\begin{bmatrix}0&2&3&1\\0&0&1&2\\0&4&7&6\end{bmatrix}.$$

我们的目标不是强行让左上角变为 1，而是寻找最左边存在非零元素的列。

第一列全部为零，所以它不能产生 Pivot；第二列有非零元素，因此选取第一行的 2。

若某行在第二列的元素为 $q$，要将它消成零，需要做

$$R_i\leftarrow R_i-\frac q2R_1.$$

第三行的 $q=4$，因此执行 $R_3\leftarrow R_3-2R_1$：

$$\begin{bmatrix}0&2&3&1\\0&0&1&2\\0&0&1&4\end{bmatrix}.$$

此时我们已经获得第一个 Pivot，下面的所有元素都变为零。接下来不需要再处理第一行，只关注剩余两行。

剩余部分的第三列存在非零元素，所以以第二行的 1 为下一个 Pivot，再执行 $R_3\leftarrow R_3-R_2$：

$$\begin{bmatrix}0&2&3&1\\0&0&1&2\\0&0&0&2\end{bmatrix}.$$

最后一行的 Leading Entry 位于第四列。因此 Pivot Columns 为 2、3、4，而不是 1、2、3。

观察这个过程：每当我们确认一个 Pivot，就暂时不再处理它所在的行。这样，每一步都能缩小还需要处理的范围。

**Algorithm — Forward Phase (Gaussian Elimination)**

1. Find the leftmost nonzero column in the remaining submatrix.
2. Select a nonzero entry in that column as a pivot. Interchange rows if necessary to move it to the top of the remaining submatrix.
3. Use row replacement operations to create zeros below the pivot.
4. Ignore the pivot row and the rows above it. Repeat Steps 1–3 on the remaining submatrix until no nonzero rows remain to be processed.

The resulting matrix is in row echelon form (REF).

在查找新 Pivot 时，如果当前列在剩余部分全部为零，就跳过该列，但不要丢弃任何变量列。若某一行全为零，而其下方仍有可用的非零行，应通过行交换将新的 Pivot 移到上面。

## Why Forward Elimination Cannot Destroy an Earlier Pivot

设当前要使用的 Pivot 位于第 $r$ 行、第 $j$ 列。

在进入这一轮之前，第 $r$ 行以及下面的行已经在所有此前的 pivot columns 中变为零，而且在第 $j$ 列以前均为零。

因此，用第 $r$ 行的任意倍数加到下方某行，不会在这些原本为零的位置制造非零元素：

$$0+c\cdot0=0.$$

这一点保证了算法的局部进展可以不断累积：我们不必担心刚刚消除的旧变量在下一轮重新出现。

每轮成功选择 Pivot 后，剩余行数至少减少 1，下一次搜索也只会在更靠右的列中发生。因此，对于一个有限的 $m\times n$ 矩阵，Pivot 的次数至多为 $\min(m,n)$，算法必然在有限步内结束，并形成阶梯形。

## The Backward Phase: Why Start from the Bottom?

REF 已经足以进行 Back Substitution，但如果希望直接从矩阵读出各个变量的关系，还需要清除 Pivot 上方的元素。

对于刚才的 REF：

$$U=\begin{bmatrix}0&2&3&1\\0&0&1&2\\0&0&0&2\end{bmatrix},$$

先将最后一行除以 2，再利用它消除第四列上方的非零元素：

$$\begin{bmatrix}0&2&3&1\\0&0&1&2\\0&0&0&1\end{bmatrix}\longrightarrow\begin{bmatrix}0&2&3&0\\0&0&1&0\\0&0&0&1\end{bmatrix}.$$

现在第三列的 Pivot 为 1，直接执行 $R_1\leftarrow R_1-3R_2$，最后将第一行除以 2：

$$\boxed{\begin{bmatrix}0&1&0&0\\0&0&1&0\\0&0&0&1\end{bmatrix}.}$$

为什么采用从右下到左上的顺序？因为处理某个 Pivot 时，它所在行已经在更靠右的所有 pivot columns 中为零。因此，向上清理这个 Pivot 不会破坏之前已经清理干净的列。

**Algorithm — Backward Phase (Gauss–Jordan Reduction)**

Starting from the rightmost pivot and working upward and to the left, scale each pivot row so that its leading entry is 1, then use row replacements to create zeros above that leading 1.

The resulting matrix is in reduced row echelon form (RREF).

课件将包括两个阶段的整套过程称为 Row Reduction Algorithm。常见术语中，Gaussian Elimination 通常指化到 REF，Gauss–Jordan Elimination 则指进一步化到 RREF。

## A Complete Reduction with Skipped Columns and Row Interchanges

现在完整处理课件的四行五列矩阵：

$$A=\begin{bmatrix}0&-3&-6&4&9\\-1&-2&-1&3&1\\-2&-3&0&3&-1\\1&4&5&-9&-7\end{bmatrix}.$$

### Forward Phase

**First pivot.** 第一列不全为零。为避免分数，可以选择第四行中的 1。交换第一、四行：

$$\xrightarrow{R_1\leftrightarrow R_4}\begin{bmatrix}1&4&5&-9&-7\\-1&-2&-1&3&1\\-2&-3&0&3&-1\\0&-3&-6&4&9\end{bmatrix}.$$

消除第一列下方的非零元素：

$$\xrightarrow{\substack{R_2\leftarrow R_2+R_1\\R_3\leftarrow R_3+2R_1}}\begin{bmatrix}1&4&5&-9&-7\\0&2&4&-6&-6\\0&5&10&-15&-15\\0&-3&-6&4&9\end{bmatrix}.$$

**Second pivot.** 忽略第一行，使用第二行第二列的 2。

$$\begin{aligned}R_3&\leftarrow R_3-\frac52R_2,\\R_4&\leftarrow R_4+\frac32R_2.\end{aligned}$$

第三行的第四个元素为 $-15-(5/2)(-6)=0$，第四行的第四个元素为 $4+(3/2)(-6)=-5$。全部计算后得到

$$\begin{bmatrix}1&4&5&-9&-7\\0&2&4&-6&-6\\0&0&0&0&0\\0&0&0&-5&0\end{bmatrix}.$$

**Third pivot.** 剩余部分的第三列全为零，所以跳过第三列。在第四列找到 $-5$。交换第三、四行，使非零行位于全零行之上：

$$\xrightarrow{R_3\leftrightarrow R_4}\underbrace{\begin{bmatrix}1&4&5&-9&-7\\0&2&4&-6&-6\\0&0&0&-5&0\\0&0&0&0&0\end{bmatrix}}_{\text{REF}}.$$

注意 Pivot Columns 为 1、2、4。现在 Forward Phase 结束。

### Backward Phase

从最右侧的 Pivot 开始。将第三行除以 $-5$：

$$\xrightarrow{R_3\leftarrow -R_3/5}\begin{bmatrix}1&4&5&-9&-7\\0&2&4&-6&-6\\0&0&0&1&0\\0&0&0&0&0\end{bmatrix}.$$

用第三行消除第四列上方的 $-9$ 和 $-6$：

$$\xrightarrow{\substack{R_1\leftarrow R_1+9R_3\\R_2\leftarrow R_2+6R_3}}\begin{bmatrix}1&4&5&0&-7\\0&2&4&0&-6\\0&0&0&1&0\\0&0&0&0&0\end{bmatrix}.$$

将第二行除以 2：

$$\xrightarrow{R_2\leftarrow R_2/2}\begin{bmatrix}1&4&5&0&-7\\0&1&2&0&-3\\0&0&0&1&0\\0&0&0&0&0\end{bmatrix}.$$

最后消除第二列第一行的 4：

$$\xrightarrow{R_1\leftarrow R_1-4R_2}\boxed{\begin{bmatrix}1&0&-3&0&5\\0&1&2&0&-3\\0&0&0&1&0\\0&0&0&0&0\end{bmatrix}.}$$

最后一步中的第三项为 $5-4(2)=-3$，第五项为 $-7-4(-3)=5$。

验证 RREF：全零行在底部；Leading Entries 依次在 1、2、4 列；它们全部为 1，且各自列中其他元素全部为零。

## What If the Matrix Is an Augmented Matrix?

如果上述五列矩阵的第五列是右侧常数列，则最终 RREF 对应

$$\begin{cases}x_1-3x_3=5,\\x_2+2x_3=-3,\\x_4=0.\end{cases}$$

令 $x_3=t$，得到全部解

$$\boxed{(x_1,x_2,x_3,x_4)=(5+3t,-3-2t,t,0),\quad t\in\mathbb R.}$$

可以通过代入原矩阵所代表的四条方程，验证任意 $t$ 都满足原系统。例如第一条左侧为

$$-3(-3-2t)-6t+4(0)=9.$$

其余三条左侧分别为 $1,-1,-7$，也恰好等于各自右端。

如果第五列只是普通的系数列，则同一个 RREF 仍然正确，但不应把第五列误读为常数。Row Reduction 本身可以作用于任意矩阵，并不要求矩阵已经被解释成方程组。

## A Practical Decision: When to Stop

如果我们只想判断一个增广系统是否有解，通常化到 REF 后就可以检查是否存在形如

$$[0\ \cdots\ 0\mid b],\qquad b\ne0$$

的行。一旦出现矛盾，可以停止求解，无需继续化到 RREF。

如果想直接写出所有解，则继续完成 Backward Phase 会更方便。

在手算中，可以优先选择 $1$ 或 $-1$ 作为 Pivot，以减少分数；并保留精确分数而不是过早四舍五入。选择不同的合法 Pivot 数值会影响中间步骤，却不会改变最终的 RREF。

这个算法的力量不只是计算速度。通过逐步固定 Pivot、缩小剩余区域，它把不同规模、不同形状、甚至没有解的线性系统统一到同一个可执行过程中。
