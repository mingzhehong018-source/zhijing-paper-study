# Composition of Transformations

变换复合 · MTH028 / §2.1

**Node ID:** `mth028-composition`

在图像编辑软件里，把一张照片横向拉宽，再旋转 90°，和先旋转 90°、再横向拉宽，得到的是同一张照片吗？

假设我们只考虑坐标变换，不考虑像素插值与裁剪。以原点为中心，横向拉伸的规则是 $(x,y)\mapsto(2x,y)$，逆时针旋转 90° 的规则是 $(x,y)\mapsto(-y,x)$。

追踪照片上的同一个点 $(1,1)$：

$$
\begin{aligned}
(1,1)&\xrightarrow{\text{stretch}}(2,1)\xrightarrow{\text{rotate}}(-1,2),\\
(1,1)&\xrightarrow{\text{rotate}}(-1,1)\xrightarrow{\text{stretch}}(-2,1).
\end{aligned}
$$

两个操作都没有改变，但它们作用的对象变了：第二个操作面对的是第一个操作已经修改过的结果。

如果我们希望把这一串操作保存成一个新的变换，而不是每次都从头做两遍，应该怎样构造它的矩阵？

## One Output Becomes the Next Input

**Definition — Composition of Transformations**

Let $T:\mathbb R^p\to\mathbb R^n$ and $S:\mathbb R^n\to\mathbb R^m$ be transformations. Their composition is the transformation $S\circ T:\mathbb R^p\to\mathbb R^m$ defined by

$$\boxed{(S\circ T)(\mathbf x)=S(T(\mathbf x)).}$$

```text
Input                 Intermediate          Output
R^p  ────── T ──────► R^n ────── S ──────► R^m
  └──────────────── S ∘ T ─────────────────►┘
```

$T$ 的输出空间恰好是 $S$ 的输入空间。这里的维数不是装饰，而是保证两个操作能够接在一起的接口。

从时间顺序看，先执行 $T$，再执行 $S$；但写成函数嵌套时，先执行的函数处在最里面。因此 $S\circ T$ 必须从右向左读。

如果 $T,S$ 都是 Linear Transformations，那么它们的复合仍然是 Linear Transformation。对于任意向量 $\mathbf u,\mathbf v$ 和标量 $a,b$，

$$
\begin{aligned}
(S\circ T)(a\mathbf u+b\mathbf v)
&=S(T(a\mathbf u+b\mathbf v))\\
&=S(aT(\mathbf u)+bT(\mathbf v))\\
&=aS(T(\mathbf u))+bS(T(\mathbf v))\\
&=a(S\circ T)(\mathbf u)+b(S\circ T)(\mathbf v).
\end{aligned}
$$

这意味着，只要每一步都保持线性组合，整条操作链就能被一个 Standard Matrix 完整描述。

## Discovering the Matrix of a Composition

令 $T(\mathbf x)=B\mathbf x$，其中 $B$ 为 $n\times p$ 矩阵；令 $S(\mathbf y)=A\mathbf y$，其中 $A$ 为 $m\times n$ 矩阵。

我们可以不急着计算一般输入，而先问：复合变换如何作用于 Standard Basis Vectors？

对于 $\mathbb R^p$ 中的第 $j$ 个标准基向量 $\mathbf e_j$，

$$T(\mathbf e_j)=B\mathbf e_j=\mathbf b_j,$$

其中 $\mathbf b_j$ 是 $B$ 的第 $j$ 列。接下来由 $S$ 处理这个输出：

$$(S\circ T)(\mathbf e_j)=A\mathbf b_j.$$

而一个线性变换的标准矩阵，正是把所有标准基向量的像依次排列成列。

因此，我们寻找的矩阵只能是

$$\begin{pmatrix}A\mathbf b_1&A\mathbf b_2&\cdots&A\mathbf b_p\end{pmatrix}=AB.$$

**Theorem — Matrix of a Composition**

Let $A\in\mathbb R^{m\times n}$ and $B\in\mathbb R^{n\times p}$. If $S(\mathbf y)=A\mathbf y$ and $T(\mathbf x)=B\mathbf x$, then

$$\boxed{(S\circ T)(\mathbf x)=(AB)\mathbf x\quad\text{for every }\mathbf x\in\mathbb R^p.}$$

还可以直接从 Matrix Multiplication 的列定义证明。把 $\mathbf x=(x_1,\ldots,x_p)^T$ 展开，

$$
\begin{aligned}
A(B\mathbf x)&=A\left(\sum_{j=1}^p x_j\mathbf b_j\right)\\
&=\sum_{j=1}^p x_j A\mathbf b_j\\
&=(AB)\mathbf x.
\end{aligned}
$$

注意中间的 $n$ 对应已经被吸收到新矩阵中的中间空间；$AB$ 有 $m$ 行、$p$ 列，直接将原始输入转成最终输出。

## The Same Operations, a Different Picture

回到照片。令

$$H=\begin{pmatrix}2&0\\0&1\end{pmatrix},\qquad R=\begin{pmatrix}0&-1\\1&0\end{pmatrix}.$$

先拉宽、后旋转的矩阵是

$$RH=\begin{pmatrix}0&-1\\2&0\end{pmatrix}.$$

先旋转、后拉宽则是

$$HR=\begin{pmatrix}0&-2\\1&0\end{pmatrix}.$$

不仅一个点的位置发生变化，整个单位正方形的形状也不同。追踪原来四个顶点即可：

| Original vertex | Stretch then rotate ($RH$) | Rotate then stretch ($HR$) |
|---|---|---|
| $(0,0)$ | $(0,0)$ | $(0,0)$ |
| $(1,0)$ | $(0,2)$ | $(0,1)$ |
| $(0,1)$ | $(-1,0)$ | $(-2,0)$ |
| $(1,1)$ | $(-1,2)$ | $(-2,1)$ |

```text
RH: tall rectangle          HR: wide rectangle
(-1,2) ┌──┐ (0,2)            (-2,1) ┌────┐ (0,1)
       │  │                         └────┘
       │  │                    (-2,0)    (0,0)
(-1,0) └──┘ (0,0)
```

两个矩阵乘积并非永远不相等。例如，若 $H=2I_2$（两个方向都放大两倍），则 $RH=HR=2R$。均匀缩放不会因旋转改变被缩放的方向，所以这两个操作可以互换。

## Composition Across Different Spaces

变换复合并不要求每一步都是平面到平面的变换。假设先把二维数据送入三维空间：

$$T(x,y)=(x,y,x+y),\qquad B=\begin{pmatrix}1&0\\0&1\\1&1\end{pmatrix}.$$

再将三维数据压缩成一个数：

$$S(u,v,w)=u+2v-w,\qquad A=\begin{pmatrix}1&2&-1\end{pmatrix}.$$

直接代入函数可得

$$S(T(x,y))=x+2y-(x+y)=y.$$

矩阵计算也得到

$$AB=\begin{pmatrix}1&2&-1\end{pmatrix}\begin{pmatrix}1&0\\0&1\\1&1\end{pmatrix}=\begin{pmatrix}0&1\end{pmatrix}.$$

$AB$ 是 $1\times2$ 矩阵，恰好描述从 $\mathbb R^2$ 到 $\mathbb R$ 的变换。反过来的 $BA$ 却没有定义：$B$ 需要二维输入，但 $A$ 只提供一维输出。

这个例子也说明，先扩展数据，再压缩数据，并不一定保留全部信息。这里所有第一坐标不同、第二坐标相同的输入，都被复合变换变成同一个数。

矩阵乘积的真正含义由此变得清楚：它把一串相互衔接的线性操作压缩为一个操作。只要关心最终输出，就不必再保存每个中间结果。但要想正确压缩这条链，必须保留操作的顺序以及每一步的输入、输出空间。
