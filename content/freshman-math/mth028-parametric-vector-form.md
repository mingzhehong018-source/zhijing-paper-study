# Parametric Vector Form

*参数向量形式*

`mth028-parametric-vector-form` · MTH028 / Section 1.5

**参数向量形式把无穷多个解压缩成少量自由参数与固定方向，不再需要逐个列举答案。**

上一节的齐次系统中，我们得到了下面的关系：

$$x_1=\frac43x_3,\qquad x_2=0,\qquad x_3\in\mathbb R.$$

它已经足够用来计算任何一个解。例如选择 $x_3=3$，便得到 $(4,0,3)^T$。

但如果我们希望理解整个 Solution Set，而不只是其中一个解，还有一种更有力量的写法：

$$\begin{pmatrix}x_1\\x_2\\x_3\end{pmatrix}
=\begin{pmatrix}\frac43x_3\\0\\x_3\end{pmatrix}
=x_3\begin{pmatrix}\frac43\\0\\1\end{pmatrix}.$$

原来的三个坐标，现在被组织成一个固定向量与一个任意系数的乘积。

这不只是提取公因式。它让我们看见：虽然解有无穷多个，但所有解都沿着同一个方向分布。

**Parametric Vector Form 的意义，是把逐个坐标的约束，转化成生成整个解集的规则。**

## From Equations to Directions

为了把自由选择与原来的变量符号区分开，我们可以用 Parameter $t$ 表示 $x_3$：

$$\boxed{\mathbf x=t\mathbf v,\qquad
\mathbf v=\begin{pmatrix}\frac43\\0\\1\end{pmatrix},\quad t\in\mathbb R.}$$

这个表达式的每一部分都有明确的作用：

- $\mathbf v$ is a fixed direction vector（固定的方向向量）。
- $t$ is a free parameter（可以任意选取的参数）。
- $t\mathbf v$ is a particular vector in the solution set（解集中的一个具体向量）。

改变参数，得到不同的解：

| $t$ | $\mathbf x=t\mathbf v$ |
|---:|---|
| −3 | $(-4,0,-3)^T$ |
| 0 | $(0,0,0)^T$ |
| 1 | $(4/3,0,1)^T$ |
| 3 | $(4,0,3)^T$ |

由于第二个坐标始终为零，可以将这条三维直线画在 $x_1x_3$ 平面上。

```text
              x₃
               ↑                 ● (4,3)
               │              ╱
               │           ╱
               │        ╱
               │     ╱
───────────────O────────────────────→ x₁
            ╱  │
         ╱     │
      ●        │
   (-4,-3)     │
```

*几何示意：所有解的第二个坐标均为 0，直线方向为 $(4,0,3)^T$。图未按比例绘制。*

根据 Span 的定义，解集也就是

$$\operatorname{Span}\left\{\begin{pmatrix}\frac43\\0\\1\end{pmatrix}\right\}.$$

这里需要分清楚：$\mathbf x=t\mathbf v$ 是一个 Parametric Vector Equation，它描述解集中的一般元素；而 $\operatorname{Span}\{\mathbf v\}$ 是由这些元素组成的集合。

## What If Two Variables Are Free?

考虑讲义中的单个方程：

$$10x_1-3x_2-2x_3=0.$$

只有一条约束，却有三个未知量。可以把 $x_1$ 表示为

$$x_1=\frac3{10}x_2+\frac15x_3.$$

而 $x_2$、$x_3$ 都可以自由选择。

令 $x_2=s,\ x_3=t$。得到一般解

$$\mathbf x=\begin{pmatrix}\frac3{10}s+\frac15t\\s\\t\end{pmatrix}.$$

我们希望像之前一样，找出固定的生成向量。

关键是分别观察两个参数的贡献。假设 $t=0$，只改变 $s$：

$$\mathbf x=\begin{pmatrix}\frac3{10}s\\s\\0\end{pmatrix}=s\begin{pmatrix}\frac3{10}\\1\\0\end{pmatrix}.$$

假设 $s=0$，只改变 $t$：

$$\mathbf x=\begin{pmatrix}\frac15t\\0\\t\end{pmatrix}=t\begin{pmatrix}\frac15\\0\\1\end{pmatrix}.$$

如果两个参数同时变化，由于原表达式是线性的，它们的贡献只需要相加：

$$\boxed{\mathbf x=s\underbrace{\begin{pmatrix}\frac3{10}\\1\\0\end{pmatrix}}_{\mathbf u}+t\underbrace{\begin{pmatrix}\frac15\\0\\1\end{pmatrix}}_{\mathbf v},\qquad s,t\in\mathbb R.}$$

这两个方向分别描述一种基本变化：

| Parameter change | $\Delta x_1$ | $\Delta x_2$ | $\Delta x_3$ |
|---|---:|---:|---:|
| $s$ increases by 1 | $3/10$ | 1 | 0 |
| $t$ increases by 1 | $1/5$ | 0 | 1 |

为什么 $x_1$ 也需要改变？因为每增加一个自由变量，都需要调整 Basic Variable 来保持原方程成立。固定向量 $\mathbf u,\mathbf v$ 记录的恰好是这种联动关系。

检查它们确实都是解：

$$10\left(\frac3{10}\right)-3=0,\qquad 10\left(\frac15\right)-2=0.$$

而且它们不互为 Scalar Multiples：$\mathbf u$ 的第二个坐标为 1，$\mathbf v$ 的第二个坐标为 0，且 $\mathbf v$ 非零。

因此两个向量张成一个经过原点的平面：

$$\boxed{\{\mathbf x\in\mathbb R^3:10x_1-3x_2-2x_3=0\}=\operatorname{Span}\{\mathbf u,\mathbf v\}.}$$

这次，我们不仅知道平面满足什么方程，还知道如何从原点出发，通过两个方向到达平面上的任意位置。

## Definition — Parametric Vector Form

A solution set is written in **parametric vector form** when its general solution is expressed explicitly as a vector depending on free scalar parameters, using fixed vectors as the coefficients of those parameters.

For a homogeneous linear system with $p$ free variables, this form is

$$\boxed{\mathbf x=t_1\mathbf v_1+\cdots+t_p\mathbf v_p,\qquad t_1,\ldots,t_p\in\mathbb R,}$$

where $\mathbf v_1,\ldots,\mathbf v_p$ are fixed vectors.

如果只有 Trivial Solution，就不需要任何自由参数，解集为 $\{\mathbf 0\}=\operatorname{Span}\{\mathbf 0\}$。对于非齐次系统，这种表示还可能包含一个固定的 Particular Solution，下一节将说明它的来源。

## Discovering a General Construction

我们已经看过一个自由变量和两个自由变量的情形。现在不妨直接从任意齐次系统的 RREF 出发。

假设有 $n$ 个变量，其中 $p$ 个是 Free Variables，分别命名为 $t_1,\ldots,t_p$。其余 Basic Variables 可以表示为这些参数的线性组合。

对于某个 Basic Variable $x_i$，假如它对应的方程为

$$x_i+r_{i1}t_1+\cdots+r_{ip}t_p=0,$$

那么

$$x_i=-r_{i1}t_1-\cdots-r_{ip}t_p.$$

所有变量都可以由参数表示，没有独立的常数项，因为系统是 Homogeneous。

于是，每个参数在各个坐标中的系数可以收集到一个向量中：

$$\mathbf x=t_1\mathbf v_1+\cdots+t_p\mathbf v_p.$$

我们甚至不必直接抄写每个系数。可以这样构造 $\mathbf v_j$：令第 $j$ 个自由参数为 1，其余自由参数为 0，求出对应的解向量。

为什么这一方法总是有效？

在这个选择下，原来的表达式中只有 $t_j\mathbf v_j$ 被保留，而且 $t_j=1$，所以得到的恰好是 $\mathbf v_j$。这个向量不是猜出来的，而是从原系统中取出的一个真实解。

## Why Does This Describe the Entire Solution Set?

**Theorem — Span of the Homogeneous Solution Set**

The solution set of a homogeneous linear system $A\mathbf x=\mathbf 0$ can be expressed as the span of suitable vectors in $\mathbb R^n$.

**Proof.** 若没有 Free Variables，则解集为 $\{\mathbf 0\}$，结论显然成立。否则，按上述方法从 RREF 构造 $\mathbf v_1,\ldots,\mathbf v_p$。

**Every solution belongs to the span.** 任何解都有一组具体的自由参数取值。由于 Basic Variables 完全由这些参数确定，收集各参数的系数后，该解必可写成

$$\mathbf x=\sum_{j=1}^pt_j\mathbf v_j.$$

所以每个解都属于 $\operatorname{Span}\{\mathbf v_1,\ldots,\mathbf v_p\}$。

**Every vector in the span is a solution.** 构造过程保证 $A\mathbf v_j=\mathbf 0$。因此，任意实数 $c_1,\ldots,c_p$ 都满足

$$A\left(\sum_{j=1}^pc_j\mathbf v_j\right)=\sum_{j=1}^pc_jA\mathbf v_j=\mathbf 0.$$

所以整个 Span 都包含在原解集中。

两个方向合在一起，就证明了解集与 Span 完全相等。 $\square$

这里有一个容易忽略的区别：随便找几个解向量，只能保证它们生成的 Span 是 Solution Set 的子集。要保证没有遗漏任何解，必须说明任意自由参数的取值都可以通过这些向量表达。

## Reading Directions from RREF

考虑一个已经化成 RREF 的齐次系统：

$$\left[\begin{array}{rrrrr|r}1&2&0&-1&3&0\\0&0&1&4&-2&0\end{array}\right].$$

这里主元位于第 1 列与第 3 列，而不是连续的前两列。因此

$$x_1=-2x_2+x_4-3x_5,\qquad x_3=-4x_4+2x_5.$$

令 $x_2=s,\ x_4=t,\ x_5=u$。保留原来的坐标顺序：

$$\begin{aligned}\mathbf x&=\begin{pmatrix}-2s+t-3u\\s\\-4t+2u\\t\\u\end{pmatrix}\\
&=s\begin{pmatrix}-2\\1\\0\\0\\0\end{pmatrix}
+t\begin{pmatrix}1\\0\\-4\\1\\0\end{pmatrix}
+u\begin{pmatrix}-3\\0\\2\\0\\1\end{pmatrix},\qquad s,t,u\in\mathbb R.
\end{aligned}$$

请观察三个方向向量的第 2、4、5 个坐标：它们依次是 $(1,0,0)$、$(0,1,0)$ 和 $(0,0,1)$。这不是巧合，而是因为构造每个方向时，只将对应的一个 Free Variable 设为 1。

例如，目标解若取 $s=2,t=-1,u=1$，就得到

$$\mathbf x=(-8,2,6,-1,1)^T.$$

验证第一条方程：$-8+2(2)-(-1)+3(1)=0$；第二条：$6+4(-1)-2(1)=0$。

更重要的是，我们甚至不需要能够想象五维空间。参数表达式已经准确地记录了三种能够独立选择的变化方式。

## Is the Parametric Representation Unique?

同一条直线可以写成

$$\mathbf x=t\begin{pmatrix}\frac43\\0\\1\end{pmatrix},\quad t\in\mathbb R,$$

也可以写成

$$\mathbf x=s\begin{pmatrix}4\\0\\3\end{pmatrix},\quad s\in\mathbb R.$$

因为 $t=3s$，当 $s$ 遍历所有实数时，$t$ 也遍历所有实数。两个表示生成完全相同的向量集合。

不要把参数的名字、生成向量的具体长度与解集本身混淆。Parametric Vector Form 可以有不同写法；从 RREF 直接构造的形式特别方便，因为自由参数就是相应自由变量的坐标值，每个解在这套参数化中都有唯一的参数取值。

最后值得留意的是：所有齐次解集都包含原点，而它们的参数式里没有固定的起始向量。下一节我们将改变方程右侧的零向量，看看同样的生成方向能否保留下来。
