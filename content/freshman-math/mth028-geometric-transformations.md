# Geometric Linear Transformations

几何线性变换 · MTH028 / §1.9

**Node ID:** `mth028-geometric-transformations`

在图像编辑软件里，把一张照片旋转 $30^\circ$，并不需要为照片上的每个像素单独制定一条规则。如果把旋转中心设为坐标原点，只要知道原来朝右和朝上的两个单位方向旋转到了哪里，整个平面的新坐标就已经确定了。

为什么两个方向能够决定一整张图像？更有意思的是，仅凭一个小小的 $2\times2$ matrix，我们能不能看出图像是被镜像、旋转，还是被拉长了？

## Reading a Transformation from a Unit Square

设 $T:\mathbb R^2\to\mathbb R^2$ is a linear transformation，并令

$$
\mathbf e_1=\begin{pmatrix}1\\0\end{pmatrix},\qquad
\mathbf e_2=\begin{pmatrix}0\\1\end{pmatrix}.
$$

任意点 $(x,y)$ 对应的位置向量都可以写成 $x\mathbf e_1+y\mathbf e_2$。由 Linearity，

$$
T(x\mathbf e_1+y\mathbf e_2)=xT(\mathbf e_1)+yT(\mathbf e_2).
$$

因此 Standard Matrix 为

$$A=[\,T(\mathbf e_1)\quad T(\mathbf e_2)\,].$$

我们不妨在平面上画出一个单位正方形，并给四个顶点命名：

```text
        y
        ↑
 Q(0,1) ●──────● P(1,1)
        │      │
        │      │
 O(0,0) ●──────● E(1,0) → x
```

设 $\mathbf u=T(\mathbf e_1)$、$\mathbf v=T(\mathbf e_2)$。四个顶点的像分别为

$$O\mapsto\mathbf 0,\quad E\mapsto\mathbf u,\quad Q\mapsto\mathbf v,\quad P\mapsto\mathbf u+\mathbf v.$$

实际上，正方形内的全部点组成集合

$$S=\{s\mathbf e_1+t\mathbf e_2:0\le s,t\le1\}.$$

变换以后便得到

$$T(S)=\{s\mathbf u+t\mathbf v:0\le s,t\le1\}.$$

这说明，线性变换将单位正方形变为由两列向量张成的平行四边形。如果两列线性相关，图形也可能退化为线段；若两列都为零，则缩为一个点。

这里的图形不是额外附在矩阵上的解释。**矩阵的两列，本身就是变换后正方形的两条有向边。**

## Reflection — 改变哪些方向？

**Definition — Reflection in a Line through the Origin**

A reflection in a line through the origin fixes the component of a vector parallel to the line and reverses its component perpendicular to the line.

先考虑关于 $x$-axis 的反射。点到横轴的水平位置保持不变，而竖直方向反转：

$$T(x,y)=(x,-y).$$

观察两个标准基向量：

$$T(\mathbf e_1)=\begin{pmatrix}1\\0\end{pmatrix},\qquad T(\mathbf e_2)=\begin{pmatrix}0\\-1\end{pmatrix}.$$

把它们作为列放入矩阵，立即得到

$$A=\begin{pmatrix}1&0\\0&-1\end{pmatrix}.$$

此时正方形被翻到横轴下方，原来朝上的边变成朝下的边。

```text
       y
       ↑
       ●────●  原图像
       │    │
 ──────O────E────→ x
       │    │
       ●────●  反射后
```

关于其他直线的反射也不需要重新记忆一套矩阵。只需要追踪 $\mathbf e_1$ 与 $\mathbf e_2$。

例如关于直线 $y=x$ 的反射，会把横轴上的单位向量变为竖轴上的单位向量，反之亦然。所以 $T(x,y)=(y,x)$。关于 $y=-x$ 的反射，则是 $\mathbf e_1\mapsto-\mathbf e_2$，$\mathbf e_2\mapsto-\mathbf e_1$，故 $T(x,y)=(-y,-x)$。

| Reflection | Coordinate rule | Standard matrix |
|---|---|---|
| $x$-axis | $(x,-y)$ | $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$ |
| $y$-axis | $(-x,y)$ | $\begin{pmatrix}-1&0\\0&1\end{pmatrix}$ |
| $y=x$ | $(y,x)$ | $\begin{pmatrix}0&1\\1&0\end{pmatrix}$ |
| $y=-x$ | $(-y,-x)$ | $\begin{pmatrix}0&-1\\-1&0\end{pmatrix}$ |
| Origin (point reflection) | $(-x,-y)$ | $\begin{pmatrix}-1&0\\0&-1\end{pmatrix}$ |

最后一种称为 Point Reflection（中心对称），并不是关于某条直线的镜面反射。它将所有非零位置向量反向，等价于绕原点旋转 $180^\circ$。

这里列出的映射都是线性的，因为它们都可以写成矩阵乘向量的形式。

### 从特殊镜面到任意方向

如果镜面与横轴夹角为 $\alpha$，怎样构造它的矩阵？

取沿镜面的单位向量 $\mathbf d=(\cos\alpha,\sin\alpha)^T$。任意向量 $\mathbf x$ 沿镜面的分量为 $(\mathbf x\cdot\mathbf d)\mathbf d$，剩余部分垂直于镜面。反射保留前者、反转后者，因此

$$
\begin{aligned}
T(\mathbf x)&=(\mathbf x\cdot\mathbf d)\mathbf d-[\mathbf x-(\mathbf x\cdot\mathbf d)\mathbf d]\\
&=2(\mathbf x\cdot\mathbf d)\mathbf d-\mathbf x.
\end{aligned}
$$

代入两个标准基向量，并利用倍角公式，可以得到

$$
A=\begin{pmatrix}
2\cos^2\alpha-1 & 2\sin\alpha\cos\alpha\\
2\sin\alpha\cos\alpha & 2\sin^2\alpha-1
\end{pmatrix}
=\begin{pmatrix}\cos 2\alpha&\sin 2\alpha\\\sin 2\alpha&-\cos 2\alpha\end{pmatrix}.
$$

为什么出现的是两倍角？因为一个方向与镜面相差多少角度，反射后就在镜面另一侧相差同样的角度。以原来朝右的 $\mathbf e_1$ 为例，它从方向角 $0$ 变到 $2\alpha$。

当 $\alpha=\pi/4$ 时，上式恰好退回关于 $y=x$ 的反射矩阵。特殊矩阵不再是孤立的记忆，而是同一个几何机制在不同方向的表现。

## Rotation — 旋转矩阵为什么有一个负号？

**Definition — Rotation about the Origin**

A rotation about the origin through an angle $\theta$ maps every vector to a vector of the same length whose direction is turned by $\theta$, with positive angles measured counterclockwise.

为了得到旋转矩阵，先让 $\mathbf e_1$ 在单位圆上逆时针移动 $\theta$，它的新坐标是

$$R_\theta(\mathbf e_1)=\begin{pmatrix}\cos\theta\\\sin\theta\end{pmatrix}.$$

$\mathbf e_2$ 最初的方向角不是 $0$，而是 $\pi/2$。旋转相同的角度后，

$$
R_\theta(\mathbf e_2)=\begin{pmatrix}\cos(\theta+\pi/2)\\\sin(\theta+\pi/2)\end{pmatrix}=\begin{pmatrix}-\sin\theta\\\cos\theta\end{pmatrix}.
$$

第二列中的负号来自这个原本就存在的 $90^\circ$ 方向差，而不是任意的符号约定。

不过，单凭两个基向量的像，还不能在未证明线性的情况下断言这就是整个旋转的规则。我们可以直接验证。

任取非零向量 $\mathbf x=(r\cos\varphi,r\sin\varphi)^T$，其中 $r=\|\mathbf x\|$。旋转后的坐标由和角公式给出：

$$
\begin{aligned}
R_\theta(\mathbf x)
&=\begin{pmatrix}r\cos(\varphi+\theta)\\r\sin(\varphi+\theta)\end{pmatrix}\\
&=\begin{pmatrix}x\cos\theta-y\sin\theta\\x\sin\theta+y\cos\theta\end{pmatrix}\\
&=\boxed{\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}}.
\end{aligned}
$$

原点也满足该式，因此旋转确实是 Matrix Transformation，进而是 Linear Transformation。

对于任意向量，平方长度满足

$$
(x\cos\theta-y\sin\theta)^2+(x\sin\theta+y\cos\theta)^2=x^2+y^2.
$$

交叉项抵消，这从代数上解释了为什么旋转不会改变长度。

### Example — A quarter turn

逆时针旋转 $90^\circ$ 时，

$$R_{\pi/2}=\begin{pmatrix}0&-1\\1&0\end{pmatrix},\qquad (x,y)\mapsto(-y,x).$$

例如 $(2,1)^T$ 变成 $(-1,2)^T$，长度仍是 $\sqrt5$。

正方形的两个基本方向也同时旋转：

```text
                y
     P' ●──────● E'=(0,1)    (左上方为新正方形)
        │      │
        │      │
        ●──────O────────→ x
      (-1,0)
```

图中左上角坐标为 $(-1,1)$，即原顶点 $(1,1)$ 的像；左下角 $(-1,0)$ 是原顶点 $Q$ 的像。

如果把负号放错位置，写成 $\begin{pmatrix}0&1\\-1&0\end{pmatrix}$，得到的便是顺时针 $90^\circ$，而不是所要求的逆时针旋转。

## Scaling — 保持形状，还是改变比例？

**Definition — Uniform Scaling**

For a real number $r\ge0$, the transformation $T(\mathbf x)=r\mathbf x$ is called a contraction when $0\le r\le1$, and a dilation when $r>1$.

两条单位边都乘以同一个 $r$，所以

$$A=\begin{pmatrix}r&0\\0&r\end{pmatrix}.$$

当 $r>0$ 时，单位正方形仍是正方形，边长由 $1$ 变为 $r$，面积变为 $r^2$。$r=1$ 不发生改变；$r=0$ 时所有点都被压到原点。如果允许 $r<0$，则除了按 $|r|$ 缩放，还会有一次中心对称，不能把它只理解为保持方向的缩放。

对于 Directional Scaling（单方向缩放），横向与纵向的比例可以不同。

$$T(x,y)=(ax,by),\qquad A=\begin{pmatrix}a&0\\0&b\end{pmatrix}.$$

| Operation | Standard matrix | Image of the unit square |
|---|---|---|
| Vertical contraction ($0<k<1$) | $\begin{pmatrix}1&0\\0&k\end{pmatrix}$ | 宽 $1$、高 $k$ |
| Vertical expansion ($k>1$) | $\begin{pmatrix}1&0\\0&k\end{pmatrix}$ | 宽 $1$、高 $k$ |
| Horizontal contraction ($0<k<1$) | $\begin{pmatrix}k&0\\0&1\end{pmatrix}$ | 宽 $k$、高 $1$ |
| Horizontal expansion ($k>1$) | $\begin{pmatrix}k&0\\0&1\end{pmatrix}$ | 宽 $k$、高 $1$ |

例如，把一张图像的宽度扩大两倍、高度缩小一半，会得到

$$A=\begin{pmatrix}2&0\\0&1/2\end{pmatrix}.$$

原来的正方形变为宽 $2$、高 $1/2$ 的矩形。面积没有变化，但形状明显改变了。面积保持与长度保持并不是一回事。

当 $b$ 逐渐从 $1$ 减小到 $0$，矩形不断变薄，最终落在横轴上。这时矩阵 $\begin{pmatrix}1&0\\0&0\end{pmatrix}$ 恰好就是前面学过的 Projection onto the $x$-axis。投影可以视为将某个方向完全压缩的极端情况。

## What a Linear Transformation Cannot Do

并不是图像编辑中的每个操作都是线性变换。例如，把整个图像向右平移两个单位：

$$T(x,y)=(x+2,y).$$

虽然这个变换仍保持形状与长度，但 $T(0,0)=(2,0)\ne(0,0)$，违反了线性变换必须满足的 $T(\mathbf0)=\mathbf0$。它不能由一个 $2\times2$ matrix 直接表示为 $A\mathbf x$。

同样，绕非原点 $\mathbf c$ 的旋转一般是 $R_\theta(\mathbf x-\mathbf c)+\mathbf c$，并不等于 $R_\theta\mathbf x$。本节的几何矩阵都以原点为固定中心。

## Read the Columns, Reconstruct the Picture

考虑三个矩阵：

$$
A=\begin{pmatrix}0&1\\1&0\end{pmatrix},\qquad B=\begin{pmatrix}0&-1\\1&0\end{pmatrix},\qquad C=\begin{pmatrix}2&0\\0&1/2\end{pmatrix}.
$$

$A$ 和 $B$ 的第一列相同，都把朝右的方向变成朝上的方向。但 $A$ 将原来朝上的方向变为朝右，$B$ 却将其变为朝左。因此前者是关于 $y=x$ 的反射，后者是逆时针旋转 $90^\circ$。$C$ 的两个方向不变，长度分别扩大和缩小。

只看一个向量的变化，可能完全无法区分两个不同的线性变换；看完两列之后，整个平面的变化已经确定。

这正是 Standard Matrix 在几何中的价值：它用两条有向边记录了一套作用于无穷多个点的规则。
