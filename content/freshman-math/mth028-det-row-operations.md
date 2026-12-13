# Determinants and Row Operations

*行列式与行变换* · `mth028-det-row-operations`

我们已经知道，三角矩阵的行列式只需要将主对角元素相乘。那么，如果一个矩阵不是三角矩阵，为什么不先把它消元成三角矩阵？

这听起来几乎是现成的办法，但有一个危险：**Row Reduction 会保留线性方程组的解集，却不一定保留行列式的数值。**

例如，下面三个矩阵都与 $I_2$ 行等价：

$$
\begin{array}{c|c|c}
\text{Replacement}&\text{Interchange}&\text{Scaling}\\[3pt]
\begin{pmatrix}1&0\\3&1\end{pmatrix}&
\begin{pmatrix}0&1\\1&0\end{pmatrix}&
\begin{pmatrix}1&0\\0&3\end{pmatrix}\\[5pt]
\det=1&\det=-1&\det=3
\end{array}
$$

它们都拥有两个独立的行，却对应不同的行列式。要借助消元计算，我们需要知道每一步究竟改变了什么，以及如何找回原来的数值。

## Three Operations, Three Effects

**Theorem — The Change of Determinant under Row Operations**

Let $A$ be a square matrix and let $B$ be obtained from $A$ by one row operation.

1. If one row of $A$ is multiplied by a scalar $k$, then $\det B=k\det A$.
2. If two distinct rows of $A$ are interchanged, then $\det B=-\det A$.
3. If a multiple of one row of $A$ is added to a different row, then $\det B=\det A$.

通常 Elementary Row Operation 中的 Scaling 要求 $k\ne0$，因为我们需要能够撤销操作。第一条行列式等式在 $k=0$ 时也成立，但那不再是可逆的初等行变换。

从二维几何上可以理解这三条规则。把两行分别视为平行四边形的两条边向量。将一条边拉长 $k$ 倍，会将有向面积乘以 $k$；交换两条边，会反转方向而不改变面积大小；将一条边加上另一条边的倍数，改变的是平行四边形的倾斜程度，而不是底和高。

例如固定 $\mathbf r_1=(2,0)$，将 $\mathbf r_2=(1,2)$ 替换为 $\mathbf r_2+\mathbf r_1=(3,2)$：

```text
Before                       After
   (1,2)-----(3,2)             (3,2)-----(5,2)
    /         /                /         /
   /         /                /         /
 (0,0)----(2,0)            (0,0)----(2,0)
```

两者的底长均为 2，高均为 2，行列式均为 4。这个图说明了几何直觉；以下证明则解释为什么任意阶数都满足同样的规则。

## Why Do the Rules Hold?

### Scaling

假设第 $i$ 行乘以 $k$。沿这一行展开，所有 Cofactors 都不变，因为它们的计算恰好删除了被修改的这一行。

$$\det B=\sum_j(ka_{ij})C_{ij}=k\sum_j a_{ij}C_{ij}=k\det A.$$

这也说明，如果整个 $n\times n$ 矩阵都乘以 $k$，就相当于每一行分别贡献一个因子 $k$：

$$\boxed{\det(kA)=k^n\det A.}$$

不要把矩阵乘以 $k$ 与某一行乘以 $k$ 混为一谈。

### Interchange

先考虑相邻的第 $i$ 行与第 $i+1$ 行互换。

对原矩阵沿第 $i$ 行展开；对新矩阵沿第 $i+1$ 行展开。两次选中的行元素完全相同，删除这一行和同一列后，所剩矩阵也完全相同。

唯一不同的是 Cofactor 的符号：

$$(-1)^{i+1+j}=-(-1)^{i+j}.$$

因此所有项同时变号，行列式变为原来的相反数。

对于不相邻的第 $p$ 行与第 $q$ 行（$p<q$），可以先用 $q-p$ 次相邻交换将第 $p$ 行移到第 $q$ 行的位置，再用 $q-p-1$ 次相邻交换将原第 $q$ 行移回第 $p$ 行的位置。其他行的相对位置恢复原样。

总次数 $2(q-p)-1$ 是奇数，所以最终也只改变一个负号。

一个重要推论：如果两行完全相同，交换它们后矩阵没有改变，但行列式应该变号。因此

$$\det A=-\det A\quad\Longrightarrow\quad \det A=0.$$

### Replacement

现在令 $B$ 由操作 $R_i\leftarrow R_i+kR_\ell$ 得到，其中 $i\ne\ell$。

沿第 $i$ 行展开时，Cofactors 仍然没有变化，于是

$$\begin{aligned}
\det B&=\sum_j(a_{ij}+ka_{\ell j})C_{ij}\\
&=\det A+k\sum_j a_{\ell j}C_{ij}.
\end{aligned}$$

第二个求和究竟是什么？它正是将原矩阵第 $i$ 行完全替换成第 $\ell$ 行所得到的行列式。

但那个矩阵包含两条相同行，因此其行列式为零。

$$\boxed{\det B=\det A+k\cdot0=\det A.}$$

这三个证明还有一个共同的思想：沿被修改的那一行展开时，其余行所提供的信息被保存在不变的 Cofactors 中。

## A Determinant Ledger

如果我们对 $A$ 做了一系列行变换，最终得到 Echelon Form $U$，其中进行了 $s$ 次行交换，并将若干行分别乘以非零数 $k_1,\ldots,k_t$，那么

$$\det U=(-1)^s(k_1\cdots k_t)\det A.$$

因为方阵的 Echelon Form 是上三角矩阵，我们得到

$$\boxed{\det A=\frac{(-1)^s\prod_{i=1}^n u_{ii}}{\prod_{j=1}^t k_j}.}$$

这可以看作一本行变换账簿：每次 Replacement 不记账，每次 Interchange 记一个负号，每次 Scaling 记一个倍率。最后将这些影响撤销，就能恢复原矩阵的行列式。

特别地，我们没有必要把主元全部变成 1，也没有必要把主元上方的元素全部变成 0。行阶梯形已经足够。

## Example — A Pivot That Requires a Swap

$$A=\begin{pmatrix}1&-4&2\\-2&8&-9\\-1&7&0\end{pmatrix}.$$

先用第一行消去下方元素：

$$\begin{aligned}
R_2&\leftarrow R_2+2R_1,\\
R_3&\leftarrow R_3+R_1.
\end{aligned}$$

得到

$$B=\begin{pmatrix}1&-4&2\\0&0&-5\\0&3&2\end{pmatrix},\qquad \det B=\det A.$$

为了得到行阶梯形，交换第二、第三行：

$$U=\begin{pmatrix}1&-4&2\\0&3&2\\0&0&-5\end{pmatrix}.$$

于是

$$\det U=1\cdot3\cdot(-5)=-15.$$

交换改变了一个负号，因此 $\det A=-\det U=15$。

## Example — When Scaling Makes Elimination Easier

计算

$$M=\begin{pmatrix}2&-8&6&8\\3&-9&5&10\\-3&0&1&-2\\1&-4&0&6\end{pmatrix}.$$

第一行乘以 $\frac12$，其余步骤尽量只使用 Replacement：

$$M\xrightarrow{R_1\leftarrow R_1/2}
\begin{pmatrix}1&-4&3&4\\3&-9&5&10\\-3&0&1&-2\\1&-4&0&6\end{pmatrix}.$$

记新矩阵为 $M_1$。此时 $\det M_1=\frac12\det M$。

对第二、第三、第四行分别减去第一行的 3 倍、加上第一行的 3 倍、减去第一行：

$$M_1\longrightarrow\begin{pmatrix}1&-4&3&4\\0&3&-4&-2\\0&-12&10&10\\0&0&-3&2\end{pmatrix}.$$

然后依次进行 $R_3\leftarrow R_3+4R_2$ 与 $R_4\leftarrow R_4-\frac12R_3$：

$$\begin{pmatrix}1&-4&3&4\\0&3&-4&-2\\0&0&-6&2\\0&0&-3&2\end{pmatrix}
\longrightarrow
U=\begin{pmatrix}1&-4&3&4\\0&3&-4&-2\\0&0&-6&2\\0&0&0&1\end{pmatrix}.$$

所有这些 Replacement 都不影响行列式。因此

$$\det U=-18,\qquad \det M=2\det U=\boxed{-36}.$$

注意最终乘的是 2，不是 $\frac12$。因为我们在恢复原矩阵的数值，而不是再次执行第一步操作。

## When Is Each Method Better?

对于稀疏矩阵，一次合适的 Cofactor Expansion 可能立即降低问题规模；对于一般的稠密矩阵，消元法不需要反复复制大量子矩阵，运算量通常小得多。两者也可以结合，例如先通过一次 Replacement 创造几个零，再沿稀疏行展开。

行变换允许我们主动改变矩阵的外观，同时精确追踪一个量。更关键的是，每次可逆行变换只会将行列式乘以一个非零数。因此无论数值如何变化，原行列式是否为零始终不会改变。这将成为下一篇证明 Determinants and Invertibility 的关键。
