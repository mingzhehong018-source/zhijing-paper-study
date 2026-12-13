# One-to-one Mappings

单射 · MTH028 / §1.9

**Node ID:** `mth028-one-to-one`

一张黑白照片中的某个灰色像素，原来是什么颜色？假设我们采用一种简单的灰度转换，将红、绿、蓝三个分量取平均：

$$G(r,g,b)=\frac{r+g+b}{3}.$$

纯红色 $(255,0,0)$ 与纯绿色 $(0,255,0)$ 都变成灰度 $85$。仅仅知道这个灰度值，已经无法准确判断原来的颜色。

这里的问题不是算力不足：即使有无限快的计算机，也不能从同一个数字中凭空找回已经丢失的信息。实际的灰度算法还涉及不同权重、取整等细节；这里用理想化的实数线性模型，研究信息为什么会在变换中变得不可区分。

与 Onto Mapping 关心的“目标是否可以达到”不同，One-to-one Mapping（单射）关心的是：**不同的输入，能否始终被输出区分开来？**

## Definition — One-to-one Mapping (Injection)

A mapping $T:\mathbb R^n\to\mathbb R^m$ is one-to-one (injective) if every vector in the codomain is the image of at most one vector in the domain.

Equivalently,

$$\boxed{T(\mathbf u)=T(\mathbf v)\ \Longrightarrow\ \mathbf u=\mathbf v}$$

for all $\mathbf u,\mathbf v\in\mathbb R^n$.

也可以写成逆否形式：

$$\mathbf u\ne\mathbf v\ \Longrightarrow\ T(\mathbf u)\ne T(\mathbf v).$$

因此单射不允许两个不同的输入相撞到同一个输出。

这里的关键词是 **at most one**。对于一个不在 Range 中的目标，原像的数量是 $0$；这仍然符合单射的定义。

例如，映射

$$T:\mathbb R\to\mathbb R^2,\qquad T(t)=(t,2t)$$

不能产生 $(1,0)$，但每一个能够产生的输出 $(t,2t)$ 都唯一确定输入 $t$。它不是 onto，却是 one-to-one。

换句话说，单射不是要求每一个目标都有解，而是要求任何有解的目标不会有第二个解。

## How Can We Check Infinitely Many Pairs of Inputs?

若直接按定义检查单射，就要比较任意两组输入 $\mathbf u,\mathbf v$。即使只研究二维平面，这也似乎是一项无法完成的工作。

但线性变换有一项非线性变换一般不具备的能力：它保持差向量。

$$T(\mathbf u-\mathbf v)=T(\mathbf u)-T(\mathbf v).$$

这使我们能用一个向量同时记录两个输入之间的区别。

回到灰度例子。两个不同的颜色 $\mathbf u=(255,0,0)^T$、$\mathbf v=(0,255,0)^T$，它们的差为

$$\mathbf d=\mathbf u-\mathbf v=(255,-255,0)^T\ne\mathbf0.$$

灰度转换却给出

$$G(\mathbf d)=\frac{255-255+0}{3}=0.$$

也就是说，输入之间确实存在区别，但这个区别经过变换以后消失了。

反过来，假如我们发现某个非零方向 $\mathbf d$ 满足 $T(\mathbf d)=\mathbf0$，会发生什么？对于任意 $\mathbf x$，

$$T(\mathbf x+\mathbf d)=T(\mathbf x)+T(\mathbf d)=T(\mathbf x).$$

所以，只要沿这个方向改变输入，输出就保持不变。一次发现，就能解释无穷多次输入碰撞。

这便给出了检验单射的自然思路：不需要逐个检查所有输出的原像，只需要研究哪些输入会被映射到零向量。

## Theorem — Criterion for Injectivity

Let $T:\mathbb R^n\to\mathbb R^m$ be a linear transformation. Then $T$ is one-to-one if and only if the equation

$$T(\mathbf x)=\mathbf0$$

has only the trivial solution $\mathbf x=\mathbf0$.

### Proof

**Necessity ($\Rightarrow$).** Suppose $T$ is one-to-one.

由于 $T$ 是线性的，$T(\mathbf0)=\mathbf0$。如果还有某个非零向量 $\mathbf d$ 满足 $T(\mathbf d)=\mathbf0$，那么 $T(\mathbf d)=T(\mathbf0)$，与单射矛盾。

因此 $T(\mathbf x)=\mathbf0$ 只有零解。

**Sufficiency ($\Leftarrow$).** Suppose $T(\mathbf x)=\mathbf0$ has only the trivial solution.

为了证明单射，任取 $\mathbf u,\mathbf v$，假设

$$T(\mathbf u)=T(\mathbf v).$$

利用 Linearity，

$$T(\mathbf u-\mathbf v)=T(\mathbf u)-T(\mathbf v)=\mathbf0.$$

按照已知条件，唯一能映射到零向量的输入是零向量，因此

$$\mathbf u-\mathbf v=\mathbf0\quad\Longrightarrow\quad\mathbf u=\mathbf v.$$

这正是单射的定义。$\blacksquare$

为什么只研究零向量就够了？因为在一个线性世界中，任意两点的碰撞都可以通过相减搬到原点；任意被压成零的方向，也可以通过相加搬到其他输入位置。零输出的原像记录了所有可能发生的信息丢失。

这个定理必须依赖 Linearity。例如 $f(x)=x^2$ 满足 $f(x)=0$ 只有 $x=0$ 一个实数解，但 $f(1)=f(-1)$，所以它不是单射。

## From Injectivity to Linear Independence

设 $A=[\mathbf a_1\ \cdots\ \mathbf a_n]$ 是 $T$ 的 Standard Matrix，则

$$T(\mathbf x)=\mathbf0\quad\Longleftrightarrow\quad A\mathbf x=\mathbf0$$

也就是

$$x_1\mathbf a_1+\cdots+x_n\mathbf a_n=\mathbf0.$$

如果列向量 Linearly Dependent（线性相关），就存在一组不全为零的系数，使这个线性组合等于零。这组系数组成的向量正是一个被消失的输入方向。

如果列向量 Linearly Independent（线性无关），等式成立时所有系数必须为零。此时不存在任何非零输入方向会被消除，因而没有两个不同的输入能够产生相同的输出。

**Theorem — Matrix Criteria for Injectivity**

Let $T:\mathbb R^n\to\mathbb R^m$ be linear with standard matrix $A$. The following statements are equivalent:

1. $T$ is one-to-one.
2. $A\mathbf x=\mathbf0$ has only the trivial solution.
3. The columns of $A$ are linearly independent.
4. $A$ has a pivot position in every column.

第四条来自齐次方程的求解机制：如果每一列都有主元，就没有 Free Variables，而齐次方程总有零解，因此唯一解为零。如果有自由变量，可以将其中一个设为 $1$，其余设为 $0$，再回代求出主元变量，从而构造非零解。

这里要特别区分满射与单射的主元条件：满射要求 every row；单射要求 every column。前者关注输出方向是否足够，后者关注输入变量是否存在可以自由改变而不影响输出的组合。

## Example — More Outputs, but Not All Outputs

考虑课件中的映射

$$T:\mathbb R^2\to\mathbb R^3,\qquad T(x_1,x_2)=\begin{pmatrix}3x_1+x_2\\5x_1+7x_2\\x_1+3x_2\end{pmatrix}.$$

它的标准矩阵为

$$A=\begin{pmatrix}3&1\\5&7\\1&3\end{pmatrix}.$$

判断它是否为单射。对于 $A\mathbf x=\mathbf0$，可以用第三行消去第一、二行的 $x_1$。具体地，先交换第一、三行，再进行消元：

$$\begin{pmatrix}3&1\\5&7\\1&3\end{pmatrix}\sim\begin{pmatrix}1&3\\5&7\\3&1\end{pmatrix}\sim\begin{pmatrix}1&3\\0&-8\\0&-8\end{pmatrix}\sim\begin{pmatrix}1&3\\0&-8\\0&0\end{pmatrix}.$$

两列都有主元，所以 $x_2=0$、$x_1=0$。因此 $T$ 是 one-to-one。

然而，三行中只有两行有主元，因此它不是 onto $\mathbb R^3$。

仔细看输出的三个分量，实际上存在一个约束：

$$b_2-b_1=2b_3.$$

这是因为

$$(5x_1+7x_2)-(3x_1+x_2)=2(x_1+3x_2).$$

所以目标 $(0,0,1)^T$ 无法达到。不过一旦目标确实能够达到，输入就唯一确定。这就像将一张二维平面嵌入三维空间：没有折叠，也没有覆盖整个三维空间。

## Example — A Lost Direction in a Surjective Map

考虑

$$T:\mathbb R^3\to\mathbb R^2,\qquad T(x,y,z)=(x+z,y+z).$$

它是满射：任意目标 $(a,b)$ 都可以由输入 $(a,b,0)$ 实现。

但它是单射吗？求解

$$\begin{cases}x+z=0,\\y+z=0\end{cases}\qquad\Longrightarrow\qquad (x,y,z)=t(-1,-1,1).$$

只要 $t\ne0$，就得到非零解。因此它不是单射。

更进一步，目标 $(a,b)$ 的所有原像为

$$\begin{pmatrix}a\\b\\0\end{pmatrix}+t\begin{pmatrix}-1\\-1\\1\end{pmatrix},\qquad t\in\mathbb R.$$

所有目标的原像都是沿同一个方向的直线：

```text
输入空间 R³                      输出空间 R²

   直线 L₁（相同方向） ────── T ─────→  ● b₁
   直线 L₂（相同方向） ────── T ─────→  ● b₂
   直线 L₃（相同方向） ────── T ─────→  ● b₃

一整条直线上的不同输入会得到同一输出。
```

不是恰好某一对输入发生了碰撞，而是存在一个始终无法从输出辨别的方向。

## Dimension Limits and the Two Independent Questions

设 $A$ 的尺寸为 $m\times n$。主元个数不可能超过行数 $m$。因此当 $n>m$ 时，至少有一列无主元，必存在非零解。

$$\boxed{T\text{ is one-to-one}\ \Longrightarrow\ n\le m.}$$

这是线性变换的维数限制，不是对所有映射的结论；而且 $n\le m$ 也只是一项必要条件。例如零变换即使从 $\mathbb R^2$ 到 $\mathbb R^3$，仍然不是单射。

现在可以用四个简单映射区分 Existence 与 Uniqueness：

| Mapping | Onto? | One-to-one? |
|---|---|---|
| $(x,y)\mapsto(x,y)$，$\mathbb R^2\to\mathbb R^2$ | Yes | Yes |
| $(x,y)\mapsto x$，$\mathbb R^2\to\mathbb R$ | Yes | No |
| $x\mapsto(x,0)$，$\mathbb R\to\mathbb R^2$ | No | Yes |
| $(x,y)\mapsto(x,0)$，$\mathbb R^2\to\mathbb R^2$ | No | No |

当一个映射既 onto 又 one-to-one 时，称为 Bijective（双射）。每个陪域中的目标都有且仅有一个原像。对于线性变换 $\mathbb R^n\to\mathbb R^m$，这必然要求 $n=m$；对于方阵，every row has a pivot 和 every column has a pivot 也彼此等价。

因此，对于线性系统 $A\mathbf x=\mathbf b$，两个最根本的问题终于有了清晰的分工：满射保证任意目标存在解，单射保证已有的解不会重复。二者共同决定了输出能否完整、唯一地反推出输入。
