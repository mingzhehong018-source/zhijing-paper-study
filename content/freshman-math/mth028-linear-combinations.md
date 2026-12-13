# Linear Combinations

*线性组合*

`mth028-linear-combinations` · MTH028 / Section 1.3

**线性组合让我们从少数已知方向构造新的对象，也让我们反过来研究一个对象能否由这些方向生成。**

假设你在一张游戏地图上控制角色，只能沿两个预设方向移动，但每次可以任意调整移动量，包括反向移动。把这两个方向画成平面上的箭头：

$$\mathbf v_1=\begin{bmatrix}-1\\1\end{bmatrix},\qquad\mathbf v_2=\begin{bmatrix}2\\1\end{bmatrix}.$$

如果我们只能沿着这两个方向移动，而每个方向的移动距离可以自由选择，那么到达某个位置之后，我们就可以用“两次移动分别进行了多少倍”来描述这个位置。

例如，先沿着 $\mathbf v_1$ 移动两倍，再沿着 $\mathbf v_2$ 移动三倍，最终得到

$$2\mathbf v_1+3\mathbf v_2=\begin{bmatrix}-2\\2\end{bmatrix}+\begin{bmatrix}6\\3\end{bmatrix}=\begin{bmatrix}4\\5\end{bmatrix}.$$

我们用两个已经知道的对象，构造出了一个新对象。现在可以继续问一个反过来的问题：**如果只知道最后得到的向量，能否恢复当初使用的两种成分？**

这两个方向的思考，共同构成 Linear Combination 的核心。

## Definition — Linear Combination

Given vectors $\mathbf v_1,\ldots,\mathbf v_p\in\mathbb R^n$ and scalars $c_1,\ldots,c_p\in\mathbb R$, the vector

$$\boxed{\mathbf y=c_1\mathbf v_1+c_2\mathbf v_2+\cdots+c_p\mathbf v_p}$$

is called a linear combination of $\mathbf v_1,\ldots,\mathbf v_p$, with weights (or coefficients) $c_1,\ldots,c_p$.

这里每一个 Weight（权重）都对应一个完整向量，而不是单独对应向量中的某个坐标。把同一个向量的某些坐标乘以 2、其他坐标乘以 3，不是这里所说的 Scalar Multiplication。

例如，对同一组 $\mathbf v_1,\mathbf v_2$，

$$3\mathbf v_1-\mathbf v_2=\begin{bmatrix}-5\\2\end{bmatrix},\qquad \frac12\mathbf v_1+0\mathbf v_2=\begin{bmatrix}-1/2\\1/2\end{bmatrix}.$$

系数可以为负数、分数或零；也不要求系数之和等于 1。因此 Linear Combination 不等同于加权平均。加权平均通常额外要求非负权重且总和为 1，而线性组合不受这种限制。

对于任意一组向量，把所有权重设为零，总能生成 $\mathbf0$；只保留第 $i$ 个权重，就能生成 $\mathbf v_i$ 的任意倍数。即使所有给定向量都非零，这两条结论也成立。

## A Grid Built from Vectors

我们习惯把平面的位置写成 $(x,y)$，这实际上是因为通常使用两个基本方向 $(1,0)$ 与 $(0,1)$。现在暂时使用另一组方向：

$$\mathbf v_1=(-1,1)^T,\qquad \mathbf v_2=(2,1)^T.$$

如果以整数倍为间隔，沿着两种方向分别画出平行网格线，得到的不是普通的方格，而是一组斜着的平行四边形。每一个网格交点都可以标记一对权重 $(c_1,c_2)$。

下面列出其中一小块网格。每个单元格显示的是实际位置 $(x,y)$，行列的标签则显示生成它的权重。

| $c_1\backslash c_2$ | $-1$ | $0$ | $1$ | $2$ |
|---:|---:|---:|---:|---:|
| $2$ | $(-4,1)$ | $(-2,2)$ | $(0,3)$ | $(2,4)$ |
| $1$ | $(-3,0)$ | $(-1,1)$ | $(1,2)$ | $(3,3)$ |
| $0$ | $(-2,-1)$ | $(0,0)$ | $(2,1)$ | $(4,2)$ |
| $-1$ | $(-1,-2)$ | $(1,-1)$ | $(3,0)$ | $(5,1)$ |

固定 $c_1$，改变 $c_2$，位置沿 $\mathbf v_2$ 方向变化；固定 $c_2$，改变 $c_1$，位置沿 $\mathbf v_1$ 方向变化。这就是斜网格的构造方式。

整数网格只是帮助我们看清方向；实际上权重可以取任意实数，所以向量也可以位于网格交点之间。

对于任意目标位置 $(x,y)$，我们可以写出

$$\begin{bmatrix}x\\y\end{bmatrix}=c_1\begin{bmatrix}-1\\1\end{bmatrix}+c_2\begin{bmatrix}2\\1\end{bmatrix}.$$

比较两个坐标：

$$-c_1+2c_2=x,\qquad c_1+c_2=y.$$

消元得到

$$c_1=\frac{2y-x}{3},\qquad c_2=\frac{x+y}{3}.$$

对每个 $(x,y)$，都存在这组权重。比如 $(1,1)$ 不在上面的整数网格交点上，但可以写成

$$\frac13\mathbf v_1+\frac23\mathbf v_2=\begin{bmatrix}1\\1\end{bmatrix}.$$

因此，这两个基本方向实际上可以生成整个平面，并且每个位置只有一组对应的权重。这也是之后 Change of Basis（换基）思想的一个雏形：同一个向量可以用不同的基本方向来描述。

但是，如果把 $\mathbf v_2$ 改成 $2\mathbf v_1$，情况就完全不同了：

$$c_1\mathbf v_1+c_2(2\mathbf v_1)=(c_1+2c_2)\mathbf v_1.$$

此时所有生成结果都在同一条直线上。而对于直线上的任意目标 $t\mathbf v_1$，取 $c_2=s$、$c_1=t-2s$，就有无穷多种生成方式。

所以，构造一个向量和恢复它的生成权重，是两个不同的问题。后一个问题可能没有解，也可能有多个解。

## From a Vector Equation to a Linear System

考虑课件中的向量：

$$\mathbf v_1=\begin{bmatrix}1\\-2\\-5\end{bmatrix},\quad \mathbf v_2=\begin{bmatrix}2\\5\\6\end{bmatrix},\quad \mathbf b=\begin{bmatrix}7\\4\\-3\end{bmatrix}.$$

我们不知道应当选什么权重，甚至不知道是否存在这样的权重。于是提出 Vector Equation（向量方程）：

$$x_1\mathbf v_1+x_2\mathbf v_2=\mathbf b.$$

根据 Vector Equality，两个向量相等当且仅当每个对应坐标都相等。于是上面的一个向量等式可以拆成三个标量方程：

$$\begin{cases}x_1+2x_2=7,\\-2x_1+5x_2=4,\\-5x_1+6x_2=-3.\end{cases}$$

这正是上一章研究过的 Linear System。把系数和右端写成增广矩阵：

$$\left[\begin{array}{rr|r}1&2&7\\-2&5&4\\-5&6&-3\end{array}\right]
\xrightarrow{\substack{R_2\leftarrow R_2+2R_1\\R_3\leftarrow R_3+5R_1}}
\left[\begin{array}{rr|r}1&2&7\\0&9&18\\0&16&32\end{array}\right].$$

第二行给出 $x_2=2$，第三行也给出相同的结果。继续消元：

$$\sim\left[\begin{array}{rr|r}1&2&7\\0&1&2\\0&0&0\end{array}\right]
\sim\left[\begin{array}{rr|r}1&0&3\\0&1&2\\0&0&0\end{array}\right].$$

因此 $x_1=3,x_2=2$。代回向量形式验证：

$$3\begin{bmatrix}1\\-2\\-5\end{bmatrix}+2\begin{bmatrix}2\\5\\6\end{bmatrix}=\begin{bmatrix}3+4\\-6+10\\-15+12\end{bmatrix}=\begin{bmatrix}7\\4\\-3\end{bmatrix}.$$

现在我们不仅知道 $\mathbf b$ 是这两个向量的 Linear Combination，还知道恰好是怎样的组合。

## Why the Vectors Become Columns

观察刚才的增广矩阵：

$$\left[\begin{array}{rr|r}1&2&7\\-2&5&4\\-5&6&-3\end{array}\right]=[\,\mathbf v_1\quad\mathbf v_2\mid\mathbf b\,].$$

为什么两个生成向量会成为矩阵的两列，而不是两行？因为 $x_1$ 乘在整个 $\mathbf v_1$ 上。它对三个坐标的系数依次为 $1,-2,-5$，正好构成第一列。第二个权重同理。

更一般地，若有 $p$ 个 $\mathbb R^n$ 中的向量，那么未知权重有 $p$ 个，而目标向量的 $n$ 个坐标产生 $n$ 条标量方程。相应增广矩阵的尺寸就是 $n\times(p+1)$。

**Theorem — Vector Equation and Linear System**

Let $\mathbf v_1,\ldots,\mathbf v_p,\mathbf b\in\mathbb R^n$. The vector equation

$$x_1\mathbf v_1+\cdots+x_p\mathbf v_p=\mathbf b$$

has the same solution set as the linear system with augmented matrix $[\,\mathbf v_1\ \cdots\ \mathbf v_p\mid\mathbf b\,]$.

理由是：对每一组权重，向量等式成立当且仅当每个对应坐标的标量等式同时成立。这是一个双向的逻辑等价，而非近似或简写。

## A Slightly Different Target

假如刚才的目标只改变最后一个坐标，变成

$$\widetilde{\mathbf b}=\begin{bmatrix}7\\4\\-2\end{bmatrix},$$

会发生什么？

前两个坐标仍然要求 $x_1=3,x_2=2$，而这组权重生成的第三个坐标必然是 $-3$，不可能是 $-2$。

用完全相同的行变换，也能读出这一点：

$$\left[\begin{array}{rr|r}1&2&7\\-2&5&4\\-5&6&-2\end{array}\right]\sim\left[\begin{array}{rr|r}1&2&7\\0&1&2\\0&0&1\end{array}\right].$$

最后一行 $0=1$，意味着不存在任何权重可以生成新目标。

这也使我们看到了一个比求解更有意思的问题。三个坐标不能任意指定：有了前两个坐标，第三个坐标已经受到生成规则的限制。那么，如果让所有权重自由变化，这些向量究竟能够生成哪些目标？

这个问题的答案不是某一个向量，而是一个集合——Span。
