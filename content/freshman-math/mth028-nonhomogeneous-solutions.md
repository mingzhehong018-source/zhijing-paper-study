# Solution Sets of Nonhomogeneous Systems

*非齐次方程组解集*

`mth028-nonhomogeneous-solutions` · MTH028 / Section 1.5

假设一个理想化的三声道混音系统按照如下规则输出两个信号：

$$\begin{cases}y_1=x_1+x_3,\\y_2=x_2+x_3.\end{cases}$$

这里 $x_1,x_2,x_3$ 表示三个输入信号在某一时刻的带符号幅值。现在希望输出恰好为 $(5,3)^T$。

最直接的办法是让第三声道保持为零，前两个声道分别输入 5 和 3：

$$\mathbf p=\begin{pmatrix}5\\3\\0\end{pmatrix}.$$

但这不是唯一的选择。如果让第三声道增加 1，同时让前两个声道分别减少 1，两个输出都不会改变。新的输入 $(4,2,1)^T$ 仍然满足要求。

这个变化可以重复任意次，也可以反向进行。令变化量为 $t$，所有输入都可以写成

$$\begin{pmatrix}5-t\\3-t\\t\end{pmatrix}=\begin{pmatrix}5\\3\\0\end{pmatrix}+t\begin{pmatrix}-1\\-1\\1\end{pmatrix},\qquad t\in\mathbb R.$$

第一部分实现了我们想要的输出；第二部分虽然改变了输入，却没有改变输出。

如果将目标输出换成 $(8,2)^T$，我们只需重新寻找一个能够实现目标的起点。那个可以自由调整的方向 $(-1,-1,1)^T$ 依然有效。

为什么两件看似不同的事——实现一个目标，以及在不改变目标的情况下调整输入——能够被分开处理？

## Definition — Nonhomogeneous Linear System

A linear system of the form

$$A\mathbf x=\mathbf b,$$

where $A$ is an $m\times n$ matrix and $\mathbf b\in\mathbb R^m$ is nonzero, is called a **nonhomogeneous linear system**.

The equation $A\mathbf x=\mathbf 0$ is called the **associated homogeneous system**.

Unlike a homogeneous linear system, a nonhomogeneous linear system is not necessarily consistent.

我们不再能够直接把零向量作为解，因为 $A\mathbf 0=\mathbf 0\ne\mathbf b$。首先需要确定目标 $\mathbf b$ 能否由 $A$ 的列向量生成。如果可以，接下来的问题才是：实现同一个目标的所有输入之间，究竟存在什么关系？

## Discovering the Two Parts of a Solution

还记得上一节求解过的齐次方程组吗？现在保留完全相同的 Coefficient Matrix，只修改右侧常数：

$$A=\begin{pmatrix}3&5&-4\\-3&-2&4\\6&1&-8\end{pmatrix},\qquad \mathbf b=\begin{pmatrix}7\\-1\\-4\end{pmatrix}.$$

对增广矩阵进行与齐次系统完全相同的 Row Operations：

$$\left[\begin{array}{rrr|r}3&5&-4&7\\-3&-2&4&-1\\6&1&-8&-4\end{array}\right]
\xrightarrow{\substack{R_2\leftarrow R_2+R_1\\R_3\leftarrow R_3-2R_1}}
\left[\begin{array}{rrr|r}3&5&-4&7\\0&3&0&6\\0&-9&0&-18\end{array}\right].$$

令 $R_3\leftarrow R_3+3R_2$，将第二行除以 3，再消去第一行的第二个元素并将第一行除以 3，得到

$$\left[\begin{array}{rrr|r}1&0&-\frac43&-1\\0&1&0&2\\0&0&0&0\end{array}\right].$$

于是

$$x_1=-1+\frac43x_3,\qquad x_2=2,\qquad x_3\text{ is free}.$$

令 $x_3=t$，将一般解写成一个向量：

$$\mathbf x=\begin{pmatrix}-1+\frac43t\\2\\t\end{pmatrix}.$$

现在将不随 $t$ 变化的部分与随 $t$ 变化的部分分开：

$$\boxed{\mathbf x=\underbrace{\begin{pmatrix}-1\\2\\0\end{pmatrix}}_{\mathbf p}+t\underbrace{\begin{pmatrix}\frac43\\0\\1\end{pmatrix}}_{\mathbf v},\qquad t\in\mathbb R.}$$

检查这两个向量分别扮演的角色。

对于 $\mathbf p$：

$$A\mathbf p=\begin{pmatrix}-3+10\\3-4\\-6+2\end{pmatrix}=\begin{pmatrix}7\\-1\\-4\end{pmatrix}=\mathbf b.$$

因此 $\mathbf p$ 本身就是非齐次系统的一个解，称为 **Particular Solution（特解）**。

而对于 $\mathbf v$：

$$A\mathbf v=\begin{pmatrix}4-4\\-4+4\\8-8\end{pmatrix}=\mathbf 0.$$

它正是上一节 Associated Homogeneous System 的生成方向。

两个系统的 RREF 系数部分完全一致。改变的只有右侧常数，因而原有的自由参数及其对应方向没有改变。

| System | Basic Variables | Parametric Vector Form |
|---|---|---|
| $A\mathbf x=\mathbf 0$ | $x_1=\frac43t,\ x_2=0$ | $\mathbf x=t\mathbf v$ |
| $A\mathbf x=\mathbf b$ | $x_1=-1+\frac43t,\ x_2=2$ | $\mathbf x=\mathbf p+t\mathbf v$ |

这一结构究竟只是消元过程中的巧合，还是所有 Consistent Linear Systems 都具有的性质？

## Theorem — Solution Set of a Nonhomogeneous System

Suppose $A\mathbf x=\mathbf b$ is consistent, and let $\mathbf p$ be any particular solution. Then its solution set consists of exactly the vectors of the form

$$\boxed{\mathbf x=\mathbf p+\mathbf v_h,}$$

where $\mathbf v_h$ is any solution of the associated homogeneous system $A\mathbf x=\mathbf 0$.

Equivalently, if

$$H=\{\mathbf v\in\mathbb R^n:A\mathbf v=\mathbf 0\},$$

then

$$\boxed{\{\mathbf x\in\mathbb R^n:A\mathbf x=\mathbf b\}=\mathbf p+H,}$$

where $\mathbf p+H=\{\mathbf p+\mathbf v:\mathbf v\in H\}$.

### Proof — Why Subtracting Two Solutions Reveals the Freedom

我们希望从一个已知解 $\mathbf p$ 出发，描述所有其他解。最自然的问题是：另一个解 $\mathbf w$ 与 $\mathbf p$ 相差多少？

如果 $A\mathbf w=\mathbf b$ 且 $A\mathbf p=\mathbf b$，两者输出完全相同。因此由矩阵向量乘积的 Linearity，

$$A(\mathbf w-\mathbf p)=A\mathbf w-A\mathbf p=\mathbf b-\mathbf b=\mathbf 0.$$

这一步非常关键。原本依赖目标 $\mathbf b$ 的两个解相减之后，目标消失了，只剩下齐次系统。

令 $\mathbf v_h=\mathbf w-\mathbf p$。我们立即得到

$$\mathbf w=\mathbf p+\mathbf v_h,\qquad A\mathbf v_h=\mathbf 0.$$

这证明了所有非齐次解都可以写成定理中的形式。

但我们还需要确认反过来是否成立：任意一个齐次解加上特解，是否都会成为非齐次解？

设 $A\mathbf v_h=\mathbf 0$，那么

$$A(\mathbf p+\mathbf v_h)=A\mathbf p+A\mathbf v_h=\mathbf b+\mathbf 0=\mathbf b.$$

因此，任何这样的向量都是非齐次系统的解。

两个方向分别保证了没有遗漏原来的解，也没有引入额外的解。于是两个集合完全相等。 $\square$

整个证明不需要知道矩阵的具体元素，也不需要实际进行 Row Reduction。它只使用了两件事：已经存在一个解，以及矩阵向量乘积具有 Linearity。

注意定理的前提是 **Consistent**。若系统没有解，就不存在可供选择的 $\mathbf p$，解集为空集，不能使用上述表示。定理实际上也适用于 $\mathbf b=\mathbf 0$ 的一致系统；对于本节讨论的非齐次情形，$\mathbf p$ 必然非零。

## Translation — What Happens to the Geometry?

用一个二维例子可以直接看见这一定理的几何意义：

$$A=\begin{pmatrix}1&1\end{pmatrix}.$$

对应的齐次系统为 $x_1+x_2=0$，解集是

$$H=\left\{t\begin{pmatrix}1\\-1\end{pmatrix}:t\in\mathbb R\right\}.$$

如果将右侧改为 3，得到 $x_1+x_2=3$。选择 $\mathbf p=(0,3)^T$，那么

$$\mathbf x=\begin{pmatrix}0\\3\end{pmatrix}+t\begin{pmatrix}1\\-1\end{pmatrix},\qquad t\in\mathbb R.$$

对 $H$ 中每一个点都加上同一个向量 $\mathbf p$，整条直线便被平移。其方向没有发生变化。

```text
             x₂
              ↑
    L₃ ╲      ● (0,3)
         ╲    ↑  ╲
           ╲  │    ╲
     H       ╲│      ╲
──────────────O────────● (3,0)──→ x₁
               ╲
                 ╲
```

*示意图：$H$ 为经过原点的 $x_1+x_2=0$；$L_3$ 为经过 $(0,3)$ 与 $(3,0)$ 的平行直线。竖直箭头表示平移向量 $\mathbf p=(0,3)^T$，并非两条直线之间的最短距离。*

同样的道理适用于平面和更高维空间。如果齐次解集是一个经过原点的平面，那么一致的非齐次解集就是这个平面的平移。如果齐次解集只有零向量，那么非齐次解集也只有一个点。

因此，对于固定的 $A$，不同的可达目标 $\mathbf b$ 对应的解集拥有相同的自由方向，但位于不同的位置。如果两个目标不同，它们的解集必不相交，因为一个输入不可能经过同一个矩阵同时产生两个不同的输出。

非齐次解集通常称为一个 **Affine Set（仿射集合）**；这里它具体是齐次解集的平移，而不是经过原点的 Span。若 $\mathbf b\ne\mathbf 0$，它不含原点，也就不可能等于某组向量的 Span。

## Is the Particular Solution Special?

回到刚才三元系统中的特解

$$\mathbf p=\begin{pmatrix}-1\\2\\0\end{pmatrix},\qquad \mathbf v=\begin{pmatrix}\frac43\\0\\1\end{pmatrix}.$$

我们选择 $\mathbf p$，仅仅因为令自由变量等于零最方便。但令自由变量等于 1 同样可以得到一个解：

$$\mathbf p'=\mathbf p+\mathbf v=\begin{pmatrix}\frac13\\2\\1\end{pmatrix}.$$

如果以 $\mathbf p'$ 作为 Particular Solution，那么解集变成

$$\mathbf x=\mathbf p'+s\mathbf v,\qquad s\in\mathbb R.$$

它与原来的表达式是否不同？代入 $\mathbf p'=\mathbf p+\mathbf v$：

$$\mathbf p'+s\mathbf v=\mathbf p+(s+1)\mathbf v.$$

只需要令 $t=s+1$，就恢复原来的表示。由于 $s,t$ 都可以遍历所有实数，两个表达式描述的解集完全相同。

所以 Particular Solution 不一定唯一，也不需要是距离原点最近的解。它只是我们用来描述整个解集的一个参考点。**换一个参考点，并不会改变可以到达的位置。**

## Finding the Whole Solution Set in Practice

考虑讲义中的四元非齐次系统：

$$\begin{cases}x_1+3x_2+x_3+x_4=3,\\2x_1-2x_2+x_3+3x_4=8,\\x_1-5x_2+2x_4=5.\end{cases}$$

先对增广矩阵进行 Row Reduction：

$$\left[\begin{array}{rrrr|r}1&3&1&1&3\\2&-2&1&3&8\\1&-5&0&2&5\end{array}\right]
\xrightarrow{\substack{R_2\leftarrow R_2-2R_1\\R_3\leftarrow R_3-R_1}}
\left[\begin{array}{rrrr|r}1&3&1&1&3\\0&-8&-1&1&2\\0&-8&-1&1&2\end{array}\right].$$

令 $R_3\leftarrow R_3-R_2$、$R_2\leftarrow -\frac18 R_2$、$R_1\leftarrow R_1-3R_2$，得到 RREF：

$$\left[\begin{array}{rrrr|r}1&0&\frac58&\frac{11}8&\frac{15}4\\0&1&\frac18&-\frac18&-\frac14\\0&0&0&0&0\end{array}\right].$$

第二列与第一列是 Pivot Columns；第三、第四列对应 Free Variables。设 $x_3=s,\ x_4=t$，则

$$x_1=\frac{15}4-\frac58s-\frac{11}8t,\qquad x_2=-\frac14-\frac18s+\frac18t.$$

把全部坐标组织成一个向量，再将常数项和两个参数的贡献分离：

$$\boxed{\begin{aligned}\mathbf x&=\underbrace{\begin{pmatrix}\frac{15}4\\-\frac14\\0\\0\end{pmatrix}}_{\mathbf p}
+s\underbrace{\begin{pmatrix}-\frac58\\-\frac18\\1\\0\end{pmatrix}}_{\mathbf u}
+t\underbrace{\begin{pmatrix}-\frac{11}8\\\frac18\\0\\1\end{pmatrix}}_{\mathbf v},\\&\hspace{3cm}s,t\in\mathbb R.\end{aligned}}$$

如何检验自己是否在抄写分数或符号时出错？不要只检查某一组参数，而是直接检查三个固定向量承担的角色：

$$A\mathbf p=\begin{pmatrix}3\\8\\5\end{pmatrix},\qquad A\mathbf u=\mathbf 0,\qquad A\mathbf v=\mathbf 0.$$

例如 $A\mathbf p$ 的第一项是 $15/4-3/4=3$，第二项是 $30/4+2/4=8$，第三项是 $15/4+5/4=5$。而 $A\mathbf u$ 的第一项为 $-5/8-3/8+1=0$，$A\mathbf v$ 的第一项为 $-11/8+3/8+1=0$。其余行同理为零。

因此任意 $s,t$ 都会生成原系统的解；而 RREF 已经说明所有解都由 $s,t$ 确定，所以这个表示既正确又完整。

*讲义核算说明：W4 第 14 页的原始方程对应第一条主元方程右侧为 $15/4$，而该页印为 $13/4$；这里按原始方程重新消元并代回验证，采用 $15/4$。*

## One Method, Three Possible Outcomes

对于任意 $A\mathbf x=\mathbf b$，可先将增广矩阵化为 RREF，检查是否出现 $[0\ \cdots\ 0\mid c]$（$c\ne0$）。如果出现这样的行，说明系统不一致，到此即可确定解集为空。

如果系统一致，就将 Basic Variables 表示成 Free Variables 的函数。把一般解写成向量，将常数项归入 $\mathbf p$，将各参数的系数分别收集成固定向量 $\mathbf v_1,\ldots,\mathbf v_k$，得到

$$\mathbf x=\mathbf p+t_1\mathbf v_1+\cdots+t_k\mathbf v_k,\qquad t_i\in\mathbb R.$$

这就是讲义中求一致系统 Parametric Vector Form 的四个步骤：Row Reduction、Express Basic Variables、Write a Typical Solution、Decompose into Fixed Vectors。

- 不一致：No Solution。
- 一致且没有 Free Variable：Unique Solution，即 $\mathbf p$。
- 一致且至少有一个 Free Variable：Infinitely Many Solutions，即 $\mathbf p+H$。

可以进一步得到一个值得留意的推论：对于固定矩阵 $A$，如果 Associated Homogeneous System 有非零解，那么每一个一致的非齐次系统都会有无穷多个解；如果齐次系统只有零解，那么每一个一致的非齐次系统都会有唯一解。但后一种情形并不保证所有目标 $\mathbf b$ 都可达。

## Which Operations Preserve a Nonhomogeneous Solution Set?

假设 $\mathbf p$ 和 $\mathbf q$ 都满足 $A\mathbf x=\mathbf b$，其中 $\mathbf b\ne\mathbf 0$。它们相加未必仍是解。实际上，

$$A(\mathbf p+\mathbf q)=2\mathbf b\ne\mathbf b.$$

但如果取两个系数 $\alpha,\beta$，则

$$A(\alpha\mathbf p+\beta\mathbf q)=(\alpha+\beta)\mathbf b.$$

所以恰好在 $\alpha+\beta=1$ 时，组合结果仍然满足原方程。

例如 $\frac12\mathbf p+\frac12\mathbf q$ 是两个解的中点，仍然是解。甚至 $2\mathbf p-\mathbf q$ 也依然是解。这与平移后的直线或平面完全吻合：连接两个解的整条直线都属于解集，而不是所有以原点为起点的线性组合都属于解集。

回到开头的混音模型，寻找能够产生目标输出的输入只是第一步。一旦找到它，所有不改变输出的调整都由 $A\mathbf x=\mathbf 0$ 描述。

这一思想不依赖于具体的应用：**特解决定我们如何实现目标，齐次解决定实现目标之后还保留多少自由。**
