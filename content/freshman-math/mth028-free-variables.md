# Basic and Free Variables

*基本变量与自由变量*

`mth028-free-variables` · MTH028 / Section 1.2

**当一个线性方程组无法唯一确定所有未知量时，求解并没有失败。我们仍然可以精确地描述：哪些量可以自由选择，以及其余的量必须如何响应这些选择。**

考虑两个约束：

$$\begin{cases}x_1-8x_3=-3,\\x_2-x_3=-1.\end{cases}$$

它们分别确定了 $x_1$ 与 $x_2$ 和 $x_3$ 之间的关系，却没有直接规定 $x_3$ 应该取什么值。

我们可以任意选择一个 $x_3$，然后由两条方程确定其他两个未知量：

$$x_1=-3+8x_3,\qquad x_2=-1+x_3.$$

| Choice of $x_3$ | Resulting $x_1$ | Resulting $x_2$ |
|---:|---:|---:|
| -1 | -11 | -2 |
| 0 | -3 | -1 |
| 1 | 5 | 0 |
| 2 | 13 | 1 |

这些不是互相竞争的候选答案。每一组数都满足原方程，而且 $x_3$ 不必局限于表格中的整数。

如果只找到其中一组数，就不能算是完整求解。我们真正希望获得的是一条规则，能够生成所有可能的解，同时保证不会生成任何错误的解。

## Reading Freedom from a Matrix

上述方程的 Augmented Matrix 已经处于 RREF：

$$\left[\begin{array}{rrr|r}\boxed{1}&0&-8&-3\\0&\boxed{1}&-1&-1\end{array}\right].$$

第一列和第二列是 Pivot Columns。第三列虽然不全为零，却没有 Pivot。

**Definition — Basic Variables and Free Variables**

The variables corresponding to pivot columns of the coefficient matrix are called basic variables. The variables corresponding to nonpivot columns are called free variables.

本例中，$x_1,x_2$ 是 Basic Variables，而 $x_3$ 是 Free Variable。

对于一个 consistent linear system，基本变量由方程约束决定，自由变量可以在标量域中任意取值。注意最后这个描述需要 **consistency**：如果系统本身存在矛盾，即使存在非主元系数列，也不能任意选出一个解。

为什么 RREF 中的 Pivot 可以直接告诉我们哪些变量能够自由选择？

在 RREF 中，每个 Leading 1 所在列的其他元素全部为零。因此每条非零方程都只包含一个对应的 Basic Variable，再加上一些 Free Variables。只要把自由变量的值代入，该行的基本变量就被唯一确定。

这使得所有基本变量都能同时确定，不需要反复猜测或调整自由变量。

## A Parametric Description Is an Exact Answer

令 $x_3=t$，其中 $t\in\mathbb R$。原系统的解可以写成

$$\boxed{\begin{cases}x_1=-3+8t,\\x_2=-1+t,\\x_3=t,\end{cases}\quad t\in\mathbb R.}$$

这称为 **Parametric Description of the Solution Set**。

**Definition — Parametric Description**

A parametric description of a solution set expresses its elements in terms of one or more parameters whose allowed values generate exactly the solutions of the system.

为了确认这个描述是完整的，需要证明两个方向。

首先，对任意实数 $t$，代入原方程：

$$(-3+8t)-8t=-3,\qquad (-1+t)-t=-1.$$

因此这个公式产生的每一组数都是解。

反过来，任意一个原系统的解 $(a,b,c)$ 必须满足

$$a=-3+8c,\qquad b=-1+c.$$

取 $t=c$，就会得到 $(a,b,c)$。因此任何原有解都没有被遗漏。

这两个方向说明，我们不是找到了一部分解，而是得到了完整的 Solution Set。

## What Does One Free Variable Look Like?

将解的三个坐标分别拆开：

$$\begin{pmatrix}x_1\\x_2\\x_3\end{pmatrix}=\begin{pmatrix}-3\\-1\\0\end{pmatrix}+t\begin{pmatrix}8\\1\\1\end{pmatrix}.$$

当 $t$ 增加 1 时，三个坐标分别增加 8、1、1。无论从哪个解出发，这种变化都不破坏原有方程。

于是解集是一条经过 $(-3,-1,0)$、方向为 $(8,1,1)$ 的直线。这也正是两个原始方程所对应平面的交线。

自由变量并不意味着每个坐标都可以任意变化。若我们把 $x_3$ 增加 1，却不相应改变 $x_1,x_2$，就会离开解集。真正自由的是选择一个参数，其他坐标则必须遵从既定的约束关系。

更进一步，我们也可以选择 $x_1$ 作为几何上的参数，因为 $x_1=-3+8t$ 是可逆关系。但按照固定变量顺序进行行化简时，通常以非主元列对应的 Free Variables 作为标准参数。这样不必临时寻找其他参数，也能确保每个参数可以独立取值。

## Two Independent Choices: A Five-Variable System

现在研究课件中的例子：

$$\left[\begin{array}{rrrrr|r}1&6&2&-5&-2&-4\\0&0&2&-8&-1&3\\0&0&0&0&1&7\end{array}\right].$$

它已经是 REF，但还不是 RREF。Leading Entries 位于第 1、3、5 列。

因此，Basic Variables 为 $x_1,x_3,x_5$，Free Variables 为 $x_2,x_4$。

在开始计算之前，已经知道这个系统中有两个独立的参数。但我们还需要找出其余变量如何依赖它们。

先从第三行的 $x_5=7$ 开始。为了消除上方的 $x_5$，执行

$$R_1\leftarrow R_1+2R_3,\qquad R_2\leftarrow R_2+R_3.$$

得到

$$\left[\begin{array}{rrrrr|r}1&6&2&-5&0&10\\0&0&2&-8&0&10\\0&0&0&0&1&7\end{array}\right].$$

第二行除以 2：

$$\left[\begin{array}{rrrrr|r}1&6&2&-5&0&10\\0&0&1&-4&0&5\\0&0&0&0&1&7\end{array}\right].$$

最后执行 $R_1\leftarrow R_1-2R_2$，得到 RREF：

$$\left[\begin{array}{rrrrr|r}\boxed{1}&6&0&3&0&0\\0&0&\boxed{1}&-4&0&5\\0&0&0&0&\boxed{1}&7\end{array}\right].$$

恢复方程：

$$\begin{cases}x_1+6x_2+3x_4=0,\\x_3-4x_4=5,\\x_5=7.\end{cases}$$

这里第三行完全不依赖其他变量，所以 $x_5$ 是固定的 Basic Variable。并非所有 Basic Variables 都必须随着 Free Variables 的变化而变化。

现在令 $x_2=s,x_4=t$，将基本变量单独写出：

$$\boxed{\begin{cases}x_1=-6s-3t,\\x_2=s,\\x_3=5+4t,\\x_4=t,\\x_5=7,\end{cases}\quad s,t\in\mathbb R.}$$

这个答案有两个参数，每个都可以在整个实数范围内独立选择。例如，$s=1,t=2$ 时得到

$$(-12,1,13,2,7).$$

代入原始增广矩阵对应的方程：

$$\begin{aligned}-12+6(1)+2(13)-5(2)-2(7)&=-4,\\2(13)-8(2)-7&=3,\\7&=7.\end{aligned}$$

所有方程都成立。

如果希望观察每个参数究竟控制什么，可以将整个解写成

$$\begin{pmatrix}0\\0\\5\\0\\7\end{pmatrix}+s\begin{pmatrix}-6\\1\\0\\0\\0\end{pmatrix}+t\begin{pmatrix}-3\\0\\4\\1\\0\end{pmatrix}.$$

增加 $s$ 只改变前两个坐标；增加 $t$ 则改变第一、三、四个坐标。两种变化可以独立组合，而且不改变原方程左侧的结果。

这里的解集虽然位于五维空间中，却只有两个独立变化方向。后续的 Parametric Vector Form 将进一步研究这种表示方法。

## Counting What Remains Undetermined

设一个 consistent linear system 有 $n$ 个未知量，其系数矩阵有 $r$ 个 Pivot Columns。

每一个系数列恰好对应一个未知量，每个未知量要么是 Basic Variable，要么是 Free Variable。所以

$$\boxed{\text{Number of free variables}=n-r.}$$

当 $n-r=0$ 时，所有变量都是 Basic Variables，RREF 会直接确定每个变量的值，系统只有一个解。

当 $n-r>0$ 时，至少存在一个可以任意变化的 Free Variable。由于参数本身就是解的某个坐标，不同的参数值必然产生不同的解。因此系统有无穷多个解。

注意这里的 $r$ 不是原矩阵的非零元素数，也不是原方程条数，而是行化简后能够找到的 Pivot Columns 数量。

### Why Consistency Must Come First

考虑

$$\left[\begin{array}{rrr|r}1&0&2&4\\0&0&0&1\end{array}\right].$$

从系数列看，$x_2,x_3$ 不对应 Pivot Columns。但最后一行要求 $0=1$，所以无论如何选择它们，都不能产生任何解。

这说明：**自由变量提供的是一致系统中的自由度，而不是对矛盾的豁免。**

## Freedom Is Information Too

在一个有唯一解的系统中，我们能够报告未知量的确切值。但在一个有无穷多解的系统中，我们依然能够获得十分精确的信息：哪些坐标可以选择、哪些坐标依赖于它们，以及这种依赖关系的具体形式。

例如，$x_5=7$ 是一条确定的信息；$x_3=5+4t$ 是一条确定的关系；而 $t$ 可以任意取值，则准确地刻画了现有方程无法限制的部分。

线性代数并不要求每个问题最终都给出唯一的数字答案。它要求我们完整描述现有约束能够确定的内容，以及不能确定的内容。
