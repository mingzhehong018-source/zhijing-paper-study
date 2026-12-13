# Cofactor Expansion

*代数余子式展开* · `mth028-cofactor-expansion`

**行列式的数值不依赖于选择哪一行或哪一列展开，而聪明的选择却可能让计算量大幅下降。**

假设要计算下面这个五阶行列式：

$$
\det A=\begin{vmatrix}
3&-7&8&9&-6\\
0&2&-5&7&3\\
0&0&1&5&0\\
0&0&2&4&-1\\
0&0&0&-2&0
\end{vmatrix}.
$$

如果坚持按照 Recursive Definition 从第一行展开，我们一开始就要处理五个四阶行列式。每个四阶行列式又可能分成四个三阶行列式。

然而，观察第一列：只有一个非零元素。

如果允许沿第一列展开，五个四阶行列式就会立即减少到一个。随后剩下的矩阵又有一列只有一个非零元素。

这不仅是一个计算技巧，也提出了一个值得解释的问题：**既然行列式的定义指定了第一行，为什么从其他行或列出发也能得到同一个数？**

## The Freedom to Choose

回忆：对于 $n\times n$ 方阵 $A=(a_{ij})$，$A_{ij}$ 是删去第 $i$ 行、第 $j$ 列后得到的矩阵，而

$$C_{ij}=(-1)^{i+j}\det A_{ij}.$$

**Theorem — Cofactor Expansion**

Let $A$ be an $n\times n$ matrix with $n\ge2$. The determinant of $A$ can be computed by a cofactor expansion across any row or down any column of $A$.

Across row $i$:

$$\boxed{\det A=\sum_{j=1}^{n}a_{ij}C_{ij}.}$$

Down column $j$:

$$\boxed{\det A=\sum_{i=1}^{n}a_{ij}C_{ij}.}$$

沿某一行展开时，行指标 $i$ 固定，列指标 $j$ 变化；沿某一列展开时恰好相反。

注意，位置符号始终由原来的行列指标决定，而不是从所选的行或列重新以正号开始。

$$
\begin{pmatrix}
+&-&+&-\\
-&+&-&+\\
+&-&+&-\\
-&+&-&+
\end{pmatrix}
$$

例如第二行的第一个位置是负号，第三列的第二个位置也是负号。删行删列之后，在更小的矩阵中继续展开时，则按新矩阵的局部指标计算符号。

## Why All Roads Lead to the Same Number

先看三阶行列式完全展开后的六项：

$$\det A=aei+bfg+cdh-afh-bdi-ceg,\qquad A=\begin{pmatrix}a&b&c\\d&e&f\\g&h&i\end{pmatrix}.$$

每个乘积都恰好从每一行、每一列取一个元素。我们按照第一行的元素分组，就得到

$$a(ei-fh)-b(di-fg)+c(dh-eg).$$

如果改为按照第二行的元素分组，则得到

$$-d(bi-ch)+e(ai-cg)-f(ah-bg).$$

这正是第二行的 Cofactor Expansion。两种算法不是产生了不同的项，而是把同样的六项进行了不同的分组。

这一想法可以推广。下面的论证只使用递归定义；不需要预先接受更高阶的行列式性质。

### A Proof by Regrouping

在 $n$ 阶行列式中，一个完整乘积可写成

$$a_{1,\sigma(1)}a_{2,\sigma(2)}\cdots a_{n,\sigma(n)},$$

其中 $(\sigma(1),\ldots,\sigma(n))$ 是 $1,\ldots,n$ 的一个排列，即每个列指标恰好出现一次。

为什么递归定义展开后正好产生所有这样的乘积？第一行选定某一列后，这一列随即被删除；下一行只能在剩余列中选择。直到最后一行，所有列都恰好使用一次。

还需要解释每项的符号。称排列中满足 $p<q$ 而 $\sigma(p)>\sigma(q)$ 的一对位置为一个 Inversion（逆序）。每次从剩余列中选择第 $k$ 列时，前面仍有 $k-1$ 个尚未选择的较小列指标，因此新增 $k-1$ 个逆序；递归展开赋予的符号 $(-1)^{1+k}$ 恰好等于 $(-1)^{k-1}$。

于是，每个完整乘积的符号等于 $(-1)^{N}$，其中 $N$ 是该排列的逆序总数。这也解释了为什么三阶展开恰好有六项。

现在固定一个位置 $(i,j)$，将所有包含 $a_{ij}$ 的乘积放在一起。删除这个位置后，剩余选择正好对应 $A_{ij}$ 的全部展开项。

设在第 $i$ 行之前，有 $t$ 个已选择的列指标小于 $j$。涉及被删除位置的逆序有两类：

- 在它之前而列指标大于 $j$ 的，有 $i-1-t$ 个；
- 在它之后而列指标小于 $j$ 的，有 $j-1-t$ 个。

总数是 $i+j-2-2t$，与 $i+j$ 奇偶性相同。删除该位置不会改变其余位置之间的相对次序，因此这组乘积的总贡献恰好是

$$a_{ij}(-1)^{i+j}\det A_{ij}=a_{ij}C_{ij}.$$

每个完整乘积在第 $i$ 行恰好取一个元素，因此按固定行分组便得到行展开公式；每个完整乘积在第 $j$ 列也恰好取一个元素，因此按固定列分组便得到列展开公式。$\square$

这证明了我们拥有的不是若干偶然一致的计算方法，而是同一个量的不同表达方式。

## Choose the Sparse Row or Column

考虑讲义中的矩阵

$$B=\begin{pmatrix}1&5&0\\2&4&-1\\0&-2&0\end{pmatrix}.$$

如果沿第二列展开，三个元素都不为零；如果沿第三行展开，则只有中间一项需要计算：

$$\begin{aligned}
\det B&=0C_{31}+(-2)C_{32}+0C_{33}\\
&=(-2)(-1)^{3+2}\begin{vmatrix}1&0\\2&-1\end{vmatrix}\\
&=2(-1)=-2.
\end{aligned}$$

也可以沿第三列计算：

$$\det B=(-1)(-1)^{2+3}\begin{vmatrix}1&5\\0&-2\end{vmatrix}=-2.$$

这两种路线都只需要计算一个二阶行列式。

回到开头的五阶矩阵。沿第一列展开之后，再对剩余四阶矩阵沿第一列展开：

$$\begin{aligned}
\det A&=3\begin{vmatrix}2&-5&7&3\\0&1&5&0\\0&2&4&-1\\0&0&-2&0\end{vmatrix}\\
&=3\cdot2\begin{vmatrix}1&5&0\\2&4&-1\\0&-2&0\end{vmatrix}\\
&=3\cdot2\cdot(-2)=-12.
\end{aligned}$$

整个五阶问题最终只剩一个二阶行列式。这里真正省力的不是矩阵阶数降低，而是每次降阶时没有产生多条非零分支。

如果一整行或一整列都是零，沿它展开，每项都为零，立刻得到 $\det A=0$。

## The Extreme Case: Triangular Matrices

**Theorem — Determinant of a Triangular Matrix**

If $A$ is an $n\times n$ upper or lower triangular matrix, then its determinant equals the product of its main diagonal entries:

$$\boxed{\det A=a_{11}a_{22}\cdots a_{nn}.}$$

为什么所有非对角元素都不影响结果？以 Upper Triangular Matrix 为例：

$$\begin{vmatrix}a&b&c&d\\0&e&f&g\\0&0&h&i\\0&0&0&j\end{vmatrix}
=a\begin{vmatrix}e&f&g\\0&h&i\\0&0&j\end{vmatrix}
=ae\begin{vmatrix}h&i\\0&j\end{vmatrix}=aehj.$$

沿第一列展开后，剩余矩阵仍然是上三角矩阵，因而可以反复进行相同操作，直到一阶矩阵。这就是一般情形的归纳证明。对于 Lower Triangular Matrix，改用第一行即可。$\square$

例如

$$\begin{vmatrix}3&5&-6&4\\0&-2&3&-3\\0&0&1&5\\0&0&0&3\end{vmatrix}=3(-2)(1)(3)=-18.$$

主对角线乘积规则只直接适用于三角矩阵，不能推广到任意方阵。例如 $\begin{pmatrix}0&1\\1&0\end{pmatrix}$ 的主对角元素都是零，但行列式是 $-1$。

## A Final Choice

计算

$$D=\begin{pmatrix}4&0&-7&3&-5\\0&0&2&0&0\\7&3&-6&4&-8\\0&0&5&2&-3\\0&0&9&0&2\end{pmatrix}.$$

先观察哪一列只有一个非零元素；不要急于从第一行开始。

<details>
<summary>展开计算</summary>

沿第二列展开，唯一的贡献来自位置 $(3,2)$，符号为负：

$$\begin{aligned}
\det D&=-3\begin{vmatrix}4&-7&3&-5\\0&2&0&0\\0&5&2&-3\\0&9&0&2\end{vmatrix}\\
&=-3\cdot4\begin{vmatrix}2&0&0\\5&2&-3\\9&0&2\end{vmatrix}\\
&=-3\cdot4\cdot2\begin{vmatrix}2&-3\\0&2\end{vmatrix}=-96.
\end{aligned}$$

最后一个三阶矩阵不是三角矩阵，仍需一次展开才能得到结果。也可以在四阶矩阵的第二行先展开，直接得到三角矩阵。

</details>

当矩阵没有足够多的零时，Cofactor Expansion 仍可能非常昂贵。与其被动寻找零元素，为什么不主动通过 Row Operations 创造零元素？下一节将研究这些操作究竟会怎样改变行列式。
