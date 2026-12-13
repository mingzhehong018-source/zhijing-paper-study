# Invertible Matrix Theorem

可逆矩阵定理 · MTH028 / §2.3

**Node ID:** `mth028-invertible-matrix-theorem`

**对于方阵，不丢失输入信息、覆盖整个输出空间、拥有逆矩阵，是同一件事的不同数学表达。**

此前我们从很多不同角度研究了矩阵：消元时关注 pivots，解齐次方程时关注 free variables，研究列向量时关注 Linear Independence 与 Span，研究映射时关注 One-to-one 与 Onto，求逆时则关注是否能撤销一个变换。

这些概念看似属于不同章节。但对于方阵，它们最终会指向同一个数学事实。

例如，一个 $3\times3$ 矩阵如果能把三个独立的坐标方向保留下来，它的输出就一定能够覆盖整个 $\mathbb R^3$；如果有一个非零方向被压缩为零，不仅会出现无法区分的输入，还必然出现永远无法到达的输出。

为什么「不丢失方向」和「不遗漏输出」会是同一件事？答案藏在主元的数量里。

## The Hidden Counting Argument

设 $A$ 是 $m\times n$ 矩阵，$T:\mathbb R^n\to\mathbb R^m$ 由 $T(\mathbf x)=A\mathbf x$ 定义。记 $p$ 为 $A$ 的 pivot positions 的数量。

回顾两个已经学过的判据：

- $T$ is one-to-one 当且仅当 $A$ 的每一列都有主元，即 $p=n$。
- $T$ is onto 当且仅当 $A$ 的每一行都有主元，即 $p=m$。

每个主元占据不同的行和不同的列，因而 $p\leq\min(m,n)$。一般而言，$p=m$ 与 $p=n$ 并不等价。

但如果 $m=n$，两个条件就变成了同一个条件：$p=n$。

```text
                  n pivot positions
                 /                 \
        every column                every row
             ↓                          ↓
     no free variables           every b is reachable
             ↓                          ↓
          one-to-one                   onto
```

这不是两个偶然同时成立的定理。方阵的行数和列数相等，把原本不同的两个计数要求连接了起来。

## Theorem — Invertible Matrix Theorem

Let $A$ be an $n\times n$ matrix, with columns $\mathbf a_1,\ldots,\mathbf a_n$. The following statements are equivalent:

| Label | Equivalent statement |
|---|---|
| (a) | $A$ is invertible. |
| (b) | $A$ is row equivalent to $I_n$. |
| (c) | $A$ has $n$ pivot columns. |
| (d) | $A\mathbf x=\mathbf 0$ has only the trivial solution. |
| (e) | The columns of $A$ are linearly independent. |
| (f) | The linear transformation $\mathbf x\mapsto A\mathbf x$ is one-to-one. |
| (g) | $A\mathbf x=\mathbf b$ has a solution for every $\mathbf b\in\mathbb R^n$. |
| (h) | The columns of $A$ span $\mathbb R^n$. |
| (i) | The linear transformation $\mathbf x\mapsto A\mathbf x$ is onto $\mathbb R^n$. |
| (j) | There exists an $n\times n$ matrix $C$ such that $CA=I_n$. |
| (k) | There exists an $n\times n$ matrix $D$ such that $AD=I_n$. |
| (l) | $A^T$ is invertible. |

这里的 equivalent 意味着：只要其中一个条件成立，其余全部成立；只要其中一个不成立，其余也全部不成立。

我们不需要记忆 $12\times11$ 条蕴含关系。只需要搭建一张所有节点都互相连通的逻辑网络。

## Reconstructing the Proof Network

### 1. From Elimination to the Inverse

前一节已经证明了

$$\text{(a)}\iff\text{(b)}.$$

而方阵的 Reduced Row Echelon Form 是 $I_n$ 当且仅当它有 $n$ 个主元，因此

$$\text{(b)}\iff\text{(c)}.$$

这两个关系构成整个网络的核心：只要能够确定主元数，就可以确定可逆性。

### 2. The Input Side — Uniqueness

当 $A$ 有 $n$ 个 pivot columns 时，齐次方程 $A\mathbf x=\mathbf0$ 没有自由变量，只能有零解。反过来，如果少了一个主元列，就会出现自由变量，从而可以构造非零解。因此 (c) 与 (d) 等价。

又因为

$$A\mathbf x=x_1\mathbf a_1+\cdots+x_n\mathbf a_n,$$

(d) 正是列向量线性无关的定义，所以 (d) 与 (e) 等价。

为了把它与 one-to-one 联系起来，假设 $A\mathbf u=A\mathbf v$。那么

$$A(\mathbf u-\mathbf v)=\mathbf 0.$$

若 (d) 成立，则 $\mathbf u-\mathbf v=\mathbf0$，两个输入必相等。反过来，如果映射 one-to-one，那么 $A\mathbf x=A\mathbf0$ 就要求 $\mathbf x=\mathbf0$。

于是有

$$\text{(c)}\iff\text{(d)}\iff\text{(e)},\qquad\text{(d)}\iff\text{(f)}.$$

这三个条件分别使用方程、向量和函数的语言，描述的却是同一种结构：不同输入不能发生碰撞。

### 3. The Output Side — Existence

$A\mathbf x=\mathbf b$ 对所有 $\mathbf b\in\mathbb R^n$ 都有解，当且仅当每个向量都能写成 $A$ 的列向量的线性组合。这个陈述就是 Span 的定义，也是 Onto 的定义。

$$\text{(g)}\iff\text{(h)}\iff\text{(i)}.$$

而 (g) 等价于每行都有主元，因为没有主元的行意味着可以选择某些右端向量，让化简后的方程出现 $0=1$ 一类矛盾。

由于 $A$ 是方阵，「每行都有主元」等价于 $n$ 个 pivot columns，故

$$\text{(g)}\iff\text{(c)}.$$

至此，存在性与唯一性都连接到了同一个主元条件。

### 4. Why a One-sided Inverse Is Enough

最初定义逆矩阵时要求两个等式同时成立。现在可以研究一个更强的结论：如果只找到满足一边等式的矩阵，会怎么样？

若 $A$ 可逆，取 $C=D=A^{-1}$，则 (j) 与 (k) 都成立。

反过来，假设 $CA=I_n$。对任意满足 $A\mathbf x=\mathbf0$ 的向量，左乘 $C$ 得

$$\mathbf x=CA\mathbf x=C\mathbf0=\mathbf0.$$

故 (j) $\Rightarrow$ (d)，从而 $A$ 可逆。

若 $AD=I_n$，对任意 $\mathbf b$，取 $\mathbf x=D\mathbf b$，则

$$A\mathbf x=AD\mathbf b=\mathbf b.$$

故 (k) $\Rightarrow$ (g)，同样推出 $A$ 可逆。

一旦知道 $A^{-1}$ 存在，就能从 $CA=I_n$ 右乘 $A^{-1}$ 得 $C=A^{-1}$，从 $AD=I_n$ 左乘 $A^{-1}$ 得 $D=A^{-1}$。两侧的逆必须是同一个矩阵。

### 5. Transposition

我们已经证明，可逆矩阵的转置也可逆，并且

$$(A^T)^{-1}=(A^{-1})^T.$$

若 $A^T$ 可逆，再次取转置，利用 $(A^T)^T=A$，即可推出 $A$ 可逆。因此 (a) $\iff$ (l)。

至此，全部十二个条件都通过已证明的路径连接到 (a)。证毕。

## One Test, Twelve Conclusions

考虑矩阵

$$A=\begin{pmatrix}1&0&-2\\3&1&-2\\-5&-1&9\end{pmatrix}.$$

执行 $R_2\leftarrow R_2-3R_1$、$R_3\leftarrow R_3+5R_1$：

$$A\sim\begin{pmatrix}1&0&-2\\0&1&4\\0&-1&-1\end{pmatrix}\sim\begin{pmatrix}1&0&-2\\0&1&4\\0&0&3\end{pmatrix},$$

最后一步是 $R_3\leftarrow R_3+R_2$。我们看到三个主元，因此 (c) 成立。

虽然尚未计算 $A^{-1}$，我们却已经知道：逆矩阵存在；任何右端向量都有唯一对应的解；列向量既线性无关又张成 $\mathbb R^3$；对应的线性变换既是单射又是满射。

反过来，设

$$M=\begin{pmatrix}1&2&3\\0&1&1\\1&3&4\end{pmatrix}.$$

由于第三列等于前两列之和，(e) 不成立。因此 $M$ 不可逆，不需要再计算其逆。

进一步，$M(1,1,-1)^T=\mathbf0$ 揭示了一个丢失的方向。又因为第三行等于第一行与第二行之和，任何可达到的 $\mathbf b$ 必须满足 $b_3=b_1+b_2$。例如 $(0,0,1)^T$ 不可能是输出。

两种现象同时出现：有些输出对应很多输入，有些输出完全没有输入。只要一个非零方向消失，对于方阵而言，就必须付出输出范围缩小的代价。

## The Square-Matrix Boundary

不要把这套定理原样套用到非方阵。设

$$U=\begin{pmatrix}1&0\\0&1\\0&0\end{pmatrix},\qquad V=\begin{pmatrix}1&0&0\\0&1&0\end{pmatrix}.$$

$U:\mathbb R^2\to\mathbb R^3$ 对应的映射是 one-to-one，却不是 onto；$V:\mathbb R^3\to\mathbb R^2$ 是 onto，却不是 one-to-one。

而且

$$VU=I_2,\qquad UV=\begin{pmatrix}1&0&0\\0&1&0\\0&0&0\end{pmatrix}\ne I_3.$$

这里一个等式成立不意味着另一个成立，因为它们涉及不同的空间。也不要把 “maps into $\mathbb R^n$” 误读为 “maps onto $\mathbb R^n$”：前者只描述输出属于哪个集合，后者要求每个目标都有来源。

对于方阵，Invertible Matrix Theorem 最有价值的并不是让我们背下十二条结论，而是允许我们在它们之间选择最容易验证的一条。发现一个列相关关系，或者发现一个非零齐次解，就足以否定整组条件；发现完整的主元结构，就足以确认整组条件。

*Course reference: W6-W7 (Ch2.1-2.3), PDF pp. 46–53, 56.*
