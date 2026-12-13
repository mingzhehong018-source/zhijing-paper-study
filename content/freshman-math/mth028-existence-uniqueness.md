# Existence and Uniqueness Theorem

*存在唯一性定理*

`mth028-existence-uniqueness` · MTH028 / Section 1.2

**求解方程组并不是只寻找数值；我们还需要分清信息是彼此矛盾、足以唯一确定未知量，还是仍然留下自由选择的空间。**

我们可以把下面三个增广矩阵看成同一次消元过程的三种可能结局。它们只在最后一行有所不同。

$$
\left[\begin{array}{rrr|r}1&3&-5&1\\0&2&1&4\\0&0&0&1\end{array}\right],\qquad
\left[\begin{array}{rrr|r}1&3&-5&1\\0&2&1&4\\0&0&3&1\end{array}\right],\qquad
\left[\begin{array}{rrr|r}1&3&-5&1\\0&2&1&4\\0&0&0&0\end{array}\right].
$$

第一种结局要求 $0=1$；第二种结局直接确定 $x_3$；第三种结局什么也没有告诉我们。

也就是说，消元之后，一条方程可能成为无法满足的矛盾，也可能成为决定一个未知量的信息，还可能彻底失去约束作用。**存在性（Existence）与唯一性（Uniqueness）研究的，正是这些不同的信息怎样决定整个解集。**

## Reading the Last Column

此前我们学习了如何将矩阵整理成 Echelon Form（阶梯形）。现在先不急着算出所有未知数，而只问：有没有至少一组未知数满足全部方程？

假设一个含 $n$ 个未知量的系统的增广矩阵，经过行化简后出现

$$[\,0\quad 0\quad\cdots\quad 0\mid d\,],\qquad d\ne0.$$

这一行并不是在说某个未知量等于 $d$，而是在说

$$0x_1+0x_2+\cdots+0x_n=d.$$

无论怎样选择未知量，左边都为零。于是系统必定 Inconsistent（不一致）。

在 Echelon Form 中，这一行的 Leading Entry 就位于最右侧，即增广列。因此可以不把矩阵翻译回方程，就直接读出矛盾：**最右侧是 Pivot Column，说明系统无解。**

反过来，如果没有这样的行，我们是否真的能保证有解？这里不能只凭“没有发现矛盾”作判断，而需要构造一个解。

考虑任意一个没有矛盾行的 Echelon Form。将所有 Free Variables（自由变量）暂时设为零。从最下面一条非零方程开始，它的 Leading Entry 非零，且其右侧的变量都已经被指定。我们可以解出这一行的 Basic Variable（基本变量）。再向上一行移动，重复同样的过程。

每一个基本变量都能在这个过程中被确定；全零行表示 $0=0$，不增加限制。因此，最终得到一组满足全部方程的数值。Row Operations 保持解集不变，所以这也是原系统的一个解。

这就证明了：不存在矛盾行不仅是有解的必要条件，也是充分条件。

## Why Only Three Outcomes?

**Theorem — Existence and Uniqueness Theorem**

A linear system is consistent if and only if the rightmost column of its augmented matrix is not a pivot column, equivalently, if and only if an echelon form of the augmented matrix contains no row of the form

$$[\,0\quad\cdots\quad 0\mid d\,],\qquad d\ne0.$$

If the system is consistent, then it has a unique solution when there are no free variables, and infinitely many solutions when there is at least one free variable (over $\mathbb R$).

第一部分的理由已经找到。接下来要解释，为什么只要有一个自由变量，就一定有无穷多解，而不可能恰好有两个、三个或者十个解。

将一个 Consistent System 化为 RREF。设共有 $r$ 个基本变量和 $n-r$ 个自由变量。每一条非零方程都形如

$$x_{j_i}+\sum_{k\in F}\alpha_{ik}x_k=\beta_i,$$

其中 $F$ 是自由变量的下标集合，$j_i$ 是这一行对应的基本变量下标。由于每个 Pivot 在自己的列中是唯一的非零元素，等式中不会再出现其他基本变量。

于是

$$x_{j_i}=\beta_i-\sum_{k\in F}\alpha_{ik}x_k.$$

如果 $F$ 为空，所有变量的值都已确定，而且只有一种选择。

如果 $F$ 非空，任选其中一个自由变量 $x_k=t$，其他自由变量设为零。对于每一个 $t\in\mathbb R$，上述公式都给出一个合法解。两个不同的 $t$ 必然给出不同的解，因为它们在第 $k$ 个坐标上就不同。

实数有无穷多个，因此解也有无穷多个。$\square$

请留意论证的次序：**首先保证整个系统 Consistent，然后才讨论自由变量。** 一个无解系统也可能有非主元的系数列，但那些变量并不能产生真正的解。

```text
Augmented matrix [A | b]
             |
          reduce to REF
             |
     contradiction row?
        /           \
      Yes            No
       |              |
  No solution     free variable?
                   /         \
                  No         Yes
                   |          |
                Unique     Infinitely many
```

对于存在性和唯一性判定，只需 REF；若要直接读出参数化解集，再继续化为 RREF。

## A Parameter Can Change the Nature of a System

考虑课件中的系统：

$$\begin{cases}
x+2y-3z=4,\\
3x-y+5z=2,\\
4x+y+(a^2-14)z=a+2.
\end{cases}$$

这里 $a$ 是预先给定的实参数，$x,y,z$ 才是未知量。我们要寻找不同的 $a$ 如何改变解的存在与数量。

如果直接将 $a$ 当作普通数字进行消元，很容易在某一步除以一个可能为零的式子。更可靠的办法是尽量先使用对所有 $a$ 都合法的行变换。

$$\left[\begin{array}{rrr|r}1&2&-3&4\\3&-1&5&2\\4&1&a^2-14&a+2\end{array}\right].$$

先作 $R_2\leftarrow R_2-3R_1$，再作 $R_3\leftarrow R_3-4R_1$：

$$\sim\left[\begin{array}{rrr|r}1&2&-3&4\\0&-7&14&-10\\0&-7&a^2-2&a-14\end{array}\right].$$

最后 $R_3\leftarrow R_3-R_2$，得到

$$\sim\left[\begin{array}{rrr|r}1&2&-3&4\\0&-7&14&-10\\0&0&a^2-16&a-4\end{array}\right].$$

所有的不确定性现在集中在最后一行：

$$(a^2-16)z=a-4.$$

这里最值得注意的是，$a^2-16=(a-4)(a+4)$。如果直接约掉 $a-4$，得到 $(a+4)z=1$，就会丢失 $a=4$ 时的全部解。因此必须在约分前分类。

- 当 $a\ne\pm4$ 时，最后一行的 $z$ 系数非零，三个变量都是 Basic Variables，系统有唯一解。
- 当 $a=-4$ 时，最后一行成为 $0=-8$，系统无解。
- 当 $a=4$ 时，最后一行成为 $0=0$，$z$ 是自由变量，系统有无穷多解。

不仅可以判断数量，还可以完整恢复解。对于 $a\ne\pm4$，

$$z=\frac{1}{a+4},\qquad y=\frac{10}{7}+2z,\qquad x=\frac87-z.$$

对于 $a=4$，令 $z=t$，则

$$x=\frac87-t,\qquad y=\frac{10}{7}+2t,\qquad z=t,\quad t\in\mathbb R.$$

有趣的是，当 $a$ 从其他值趋近于 $4$ 时，唯一解的 $z$ 坐标趋于 $1/8$；但当 $a$ 真正等于 $4$ 时，$z$ 却可以取任意实数。**系数的微小变化可以让一个原本确定的变量失去约束。** 极限选出的一个点并不等于参数恰好取临界值时的整个解集。

另一个常见情形是 $[\begin{smallmatrix}1&k&\mid&-4\\-6&8&\mid&2\end{smallmatrix}]$。用 $R_2\leftarrow R_2+6R_1$ 得到最后一行 $(8+6k)x_2=-22$。所以系统一致当且仅当 $k\ne-4/3$。而若最后一行是 $0=5+2k$（例如课件中的第二个二元系统），则一致反而要求 $k=-5/2$。不能仅看参数是否导致一个系数为零，还必须检查右边发生了什么。

## One Coefficient Matrix, Two Observations

现在考虑两个系统：

$$\begin{cases}2x_1+x_2=3,\\4x_1+3x_2=5,\end{cases}\qquad
\begin{cases}2y_1+y_2=-1,\\4y_1+3y_2=1.\end{cases}$$

它们的 Coefficient Matrix 完全相同，只是右侧不同。消元过程中为了消去系数而选择的倍数与行交换，与右侧常数无关。因此可以让两个右端同时接受相同的操作：

$$\left[\begin{array}{rr|rr}2&1&3&-1\\4&3&5&1\end{array}\right]
\xrightarrow{R_2\leftarrow R_2-2R_1}
\left[\begin{array}{rr|rr}2&1&3&-1\\0&1&-1&3\end{array}\right]
\xrightarrow{R_1\leftarrow R_1-R_2}
\left[\begin{array}{rr|rr}2&0&4&-4\\0&1&-1&3\end{array}\right]
\sim\left[\begin{array}{rr|rr}1&0&2&-2\\0&1&-1&3\end{array}\right].$$

第一条右端给出 $(x_1,x_2)=(2,-1)$，第二条给出 $(y_1,y_2)=(-2,3)$。

竖线之后的两列是两个独立问题，并不是两个新未知量。应按每个右端分别判断一致性；此例左侧已经是单位矩阵，所以两个问题均有唯一解。这个技巧将成为以后同时求解多个右端、构造 Inverse Matrix 的基础。

## What the Pivots Tell Us

整个定理最精简的阅读方式是：先检查增广列，再检查系数列。

增广列出现 Pivot，说明观测结果与已有系数关系不相容；增广列没有 Pivot 时，系数矩阵中没有 Pivot 的列，则标记着尚未被确定的自由变量。

因此，“有几个方程”不是决定解的数量的可靠指标。真正决定解集的是消元以后仍然存在的有效约束，以及这些约束是否互相冲突。
