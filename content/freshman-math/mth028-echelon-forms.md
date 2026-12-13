# Echelon Forms

*阶梯形与简化阶梯形*

`mth028-echelon-forms` · MTH028 / Section 1.2

**好的方程排列，应当让每一条尚未处理的信息，都比上一条更接近一个可以直接确定的未知量。**

下面两个增广矩阵描述同一个线性系统：

$$\left[\begin{array}{rrr|r}1&-2&1&0\\0&2&-8&8\\5&0&-5&10\end{array}\right]
\sim
\left[\begin{array}{rrr|r}1&-2&1&0\\0&1&-4&4\\0&0&30&-30\end{array}\right].$$

右侧的矩阵更容易求解，不是因为它包含更少的数学信息，而是因为非零元素的排列发生了变化。

第一行可能涉及三个未知量，第二行只涉及后两个，第三行只涉及最后一个。我们可以从底部开始逐层恢复未知量：$x_3=-1$，$x_2=4+4x_3=0$，$x_1=2x_2-x_3=1$。

这种逐层缩小待处理范围的形状，就是 Row Echelon Form 的思想。

## What Makes a Staircase?

并非所有矩阵都能化成严格的三角形。例如，矩阵可能有五列、三行，也可能存在全零列或全零行。真正具有普遍意义的结构不是三角形本身，而是每一条非零行的起始位置。

**Definition — Leading Entry**

The leading entry of a nonzero row is its leftmost nonzero entry.

例如 $(0,0,-3,2)$ 的 Leading Entry 是 $-3$，位置在第三列。全零行没有 Leading Entry。

**Definition — Row Echelon Form (REF)**

A rectangular matrix is in row echelon form if it satisfies all of the following conditions:

1. All nonzero rows are above any rows of all zeros.
2. Each leading entry of a row is in a column strictly to the right of the leading entry of the row above it.
3. All entries in a column below a leading entry are zeros.

第三条实际上也可以从前两条推出，但明确写出它可以帮助我们在消元时直接识别目标：让每个 leading entry 下方全部为零。

这里用方框表示 Leading Entries，用 $*$ 表示可以为任意实数的元素：

$$\begin{bmatrix}
\boxed{2}&*&*&*&*\\
0&0&\boxed{-3}&*&*\\
0&0&0&0&\boxed{4}\\
0&0&0&0&0
\end{bmatrix}.$$

三个非零行的起始列依次为 $1,3,5$。阶梯允许跨过某些列，Leading Entry 不要求等于 1，也不要求沿着主对角线排列。

为什么全零行要放在底部？因为它们没有任何新的约束。如果把一条全零行夹在两条非零行之间，就会破坏这种逐层读取信息的排列方式。

## From REF to RREF: Is the Staircase Enough?

考虑已经处于 REF 的增广矩阵：

$$\left[\begin{array}{rrr|r}2&4&-2&6\\0&3&6&9\end{array}\right].$$

它表示

$$\begin{cases}2x_1+4x_2-2x_3=6,\\3x_2+6x_3=9.\end{cases}$$

令 $x_3=t$。我们可以从第二式得到 $x_2=3-2t$，再代回第一式求 $x_1=-3+5t$。

但如果希望直接从每一行读出结果，就还需要消除 Leading Entry 上方的元素，并让每个 Leading Entry 等于 1。

先把两行分别除以 2 和 3：

$$\left[\begin{array}{rrr|r}1&2&-1&3\\0&1&2&3\end{array}\right].$$

然后执行 $R_1\leftarrow R_1-2R_2$：

$$\left[\begin{array}{rrr|r}1&0&-5&-3\\0&1&2&3\end{array}\right].$$

此时每条非零行都只有一个由 Leading Entry 对应的变量，其他部分只涉及尚未被确定的变量 $x_3$。无需代回另一行，就能直接读取

$$x_1=-3+5t,\qquad x_2=3-2t,\qquad x_3=t.$$

**Definition — Reduced Row Echelon Form (RREF)**

A matrix is in reduced row echelon form if it is in row echelon form and satisfies the following additional conditions:

4. The leading entry in each nonzero row is 1.
5. Each leading 1 is the only nonzero entry in its column.

于是，RREF 是比 REF 更严格的形态：不仅 Leading Entry 下方全为零，上方也必须为零。

$$\underbrace{\begin{bmatrix}2&4&-2\\0&3&6\end{bmatrix}}_{\text{REF}}
\quad\longrightarrow\quad
\underbrace{\begin{bmatrix}1&0&-5\\0&1&2\end{bmatrix}}_{\text{RREF}}.$$

注意：第三列仍然存在非零元素。RREF 只要求 leading columns 中除了 Leading 1 以外的元素为零，不是要求每列都恰好有一个非零元素。

## Learn to Recognize the Shape, Not the Numbers

逐个判断课件中的五个矩阵：

$$A=\begin{bmatrix}1&1&1\\0&1&0\\0&0&1\end{bmatrix},\qquad B=\begin{bmatrix}1&-1&-2\\0&7&6\\0&0&0\end{bmatrix}.$$

$A$ 的 Leading Entries 依次位于第 1、2、3 列，下方都为零，所以是 REF。但第二列和第三列的 Leading 1 上方含有非零元素，因此不是 RREF。

$B$ 的非零行位于全零行之上，Leading Entries 依次位于第 1、2 列，所以也是 REF。第二个 Leading Entry 为 7，不是 1，因此不是 RREF。

$$C=\begin{bmatrix}1&2&5\\0&0&3\\0&0&2\end{bmatrix},\qquad D=\begin{bmatrix}1&0\\1&2\end{bmatrix}.$$

$C$ 的第二、第三行都从第三列开始，没有形成向右移动的阶梯。$D$ 的两个 Leading Entries 都在第一列。二者均不是 REF，也不是 RREF。

$$E=\begin{bmatrix}1&-1&-2\end{bmatrix}.$$

$E$ 只有一条非零行，Leading Entry 为 1，而且第一列中没有其他元素。因此它既是 REF，也是 RREF。

零矩阵同样既是 REF 又是 RREF，因为没有非零行违反任何一条条件。不要因为没有看到阶梯或 Leading 1 就误判它。

## Why Can Different Paths Lead to the Same Final Form?

考虑

$$M=\begin{bmatrix}1&2\\2&5\end{bmatrix}.$$

执行 $R_2\leftarrow R_2-2R_1$，得到一个 REF：

$$U=\begin{bmatrix}1&2\\0&1\end{bmatrix}.$$

如果再将第二行乘以 3，得到另一个 REF：

$$V=\begin{bmatrix}1&2\\0&3\end{bmatrix}.$$

$U$ 和 $V$ 都与 $M$ 行等价，形态却不同。REF 不唯一。

但无论从 $U$ 还是 $V$ 继续进行化简，最终都会得到

$$\begin{bmatrix}1&0\\0&1\end{bmatrix}.$$

**Theorem — Uniqueness of the Reduced Echelon Form**

Each matrix is row equivalent to one and only one reduced row echelon matrix.

课件给出了这个结论。存在性将由 Row Reduction Algorithm 的构造保证。这里进一步解释唯一性为什么成立，而不是仅仅观察几个例子。

### Why Uniqueness Holds

对一个矩阵而言，用它的各行乘上任意实数后相加，可以得到一系列新的行向量。由于 Elementary Row Operations 可逆，行变换前后能够通过这种方式组合得到的行向量集合完全相同。

现在设 $U,V$ 是两个与同一矩阵行等价的 RREF。记 $U$ 的非零行的 leading columns 为

$$j_1<j_2<\cdots<j_r.$$

任取 $U$ 的非零行的一种非零系数组合，选择其中系数不为零的最靠上的一行，记为第 $k$ 行。它在 $j_k$ 列以前全部为零；它下面的行在这一列以及更早的列也全部为零。因此，组合结果的 Leading Entry 必然位于 $j_k$ 列。

反过来，每个 $j_k$ 都能通过直接选择第 $k$ 行而出现。

所以，所有非零行组合可能出现的 Leading Entry 列号，恰好是 $j_1,\ldots,j_r$。由于 $U,V$ 能组合出相同的行向量集合，两者的这些列号必然相同，非零行数也相同。

接着比较 $U,V$ 的第 $k$ 行。两者在所有这些 leading columns 中具有完全一样的元素：在 $j_k$ 处为 1，其他 leading columns 处为 0。

因此，它们的差在所有 leading columns 中都是零。这个差仍然属于两者共同的行组合集合。

但刚刚已经证明，任何非零的行组合都必须在某个 leading column 出现自己的 Leading Entry。因此这个差不可能非零，只能是零行。

由此 $U,V$ 的每一条非零行都完全相同，剩余行也同为零行，故 $U=V$。$\blacksquare$

这个证明说明：RREF 之所以唯一，不是因为消元的操作顺序必须固定，而是因为可逆行变换保留的数学信息已经足以决定最终形式。

## Which Form Do We Need?

对于增广矩阵，REF 已经能够揭示一个系统是否出现矛盾、哪些未知量能够由其他未知量确定。RREF 则把这些依赖关系直接展示出来，避免额外的 Back Substitution（回代）。

如果只是判断有无解，继续化简到 RREF 未必必要；如果要直接写出所有解，RREF 通常更方便。

下一节将研究这些阶梯的拐点本身：为什么不同的消元过程虽然可以产生不同的 REF，却始终保留相同的关键位置？
