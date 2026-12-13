# Projection and Shear

投影与剪切 · MTH028 / §1.8

同一张纸可以被拍成一张有透视感的照片，也可以被放在扫描仪上，记录它在玻璃平面上的形状。如果只研究平行投影，不考虑透视和光学畸变，我们可以用一个线性变换来描述其中的空间关系。

更值得注意的是：变换后的图形与原图形不同，并不一定意味着原来的信息已经丢失。

我们将研究两种矩阵作用。Projection（投影）可以让一个空间的某些方向彻底消失；Shear（剪切）可以让图形明显变形，却仍然保留足够的信息去恢复原图形。比较这两种作用，可以让我们真正看见矩阵在做什么。

## Projection — Making a Direction Disappear

设 $P:\mathbb R^3\to\mathbb R^3$ 由下列矩阵给出：

$$
P(\mathbf x)=A\mathbf x,\qquad A=\begin{pmatrix}1&0&0\\0&1&0\\0&0&0\end{pmatrix}.
$$

对任意输入，

$$P\begin{pmatrix}x\\y\\z\end{pmatrix}=\begin{pmatrix}x\\y\\0\end{pmatrix}.$$

这里的 $P$ 将一个点沿与 $xy$-plane 垂直的方向移动到该平面上。第一、第二坐标被保留，第三坐标被完全抹去。

**Definition — Orthogonal Projection onto the $xy$-Plane**

The orthogonal projection onto the $xy$-plane in $\mathbb R^3$ is the transformation that maps each vector $(x,y,z)^T$ to $(x,y,0)^T$.

```
                  ● Q=(x,y,z)
                  │
                  │ perpendicular to plane
           _______↓________
          /       ● Q'    /
         /    (x,y,0)    /
        /_______________/     xy-plane
```

为什么这个投影可以通过如此简单的矩阵实现？不妨把输入拆成两部分：

$$\mathbf x=\underbrace{\begin{pmatrix}x\\y\\0\end{pmatrix}}_{\text{parallel to the plane}}+\underbrace{\begin{pmatrix}0\\0\\z\end{pmatrix}}_{\text{perpendicular to the plane}}.$$

投影保留第一部分，把第二部分变成零向量。于是 $P(\mathbf x)$ 正好等于第一部分。

这里的矩阵变换具有两个鲜明的性质：

- 平面上的每个点都保持不动：$P((x,y,0)^T)$仍为 $(x,y,0)^T$。
- 平行于 $z$ 轴的所有位移都会消失：$P((0,0,z)^T)=\mathbf 0$。

通过列向量也可以看到这一点：前两列为 $(1,0,0)^T,(0,1,0)^T$，第三列为零，所以 Range 恰好是 $xy$-plane，而不是整个陪域 $\mathbb R^3$。

### Why a Second Projection Changes Nothing

如果第一次投影已经把点放到平面上，第二次投影还会产生变化吗？

$$P(P((x,y,z)^T))=P((x,y,0)^T)=(x,y,0)^T.$$

也就是 $P(P(\mathbf x))=P(\mathbf x)$。这种性质叫 **Idempotence（幂等性）**。它表达的不是“投影没有作用”，而是“完成第一次投影后，输出已经位于不再受该投影改变的集合中”。

我们以后学习 Matrix Multiplication 时，可以把这个关系写成 $A^2=A$。注意这里的 $A$ 并不是 Identity Matrix。

### Can We Reconstruct the Original Point?

假设只知道投影结果是 $(2,3,0)^T$。所有可能的原点构成

$$\{(2,3,t)^T:t\in\mathbb R\}.$$

没有任何方法仅凭这份输出找回原来的第三坐标，因为所有这些输入都产生完全相同的结果。投影造成的损失是变换本身的数学性质，并非计算精度的问题。

## Shear — Sliding Each Horizontal Layer

现在观察一个完全不同的矩阵：

$$S=\begin{pmatrix}1&3\\0&1\end{pmatrix}.$$

它定义的变换 $T:\mathbb R^2\to\mathbb R^2$ 为

$$\boxed{T\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}x+3y\\y\end{pmatrix}.}$$

想象一叠纸片，每张纸片代表一个固定高度 $y$。我们让每张纸片水平滑动，滑动距离为 $3y$：

- $y=0$ 的一层不动；
- $y=1$ 的一层向右移动 $3$；
- $y=2$ 的一层向右移动 $6$；
- $y=-1$ 的一层向左移动 $3$。

这就是 **Horizontal Shear（水平剪切）**。一般形式为

$$S_k(x,y)=(x+ky,y),\qquad k\in\mathbb R.$$

高度决定水平移动量，所以它不是简单地把所有点平移相同距离。

## Watching a Square Become a Parallelogram

考虑边长为 $2$ 的正方形 $Q$，其顶点为 $(0,0),(2,0),(0,2),(2,2)$。将它们分别代入变换：

| Original point | Image under $T$ |
|---|---|
| $(0,0)$ | $(0,0)$ |
| $(2,0)$ | $(2,0)$ |
| $(0,2)$ | $(6,2)$ |
| $(2,2)$ | $(8,2)$ |

```
Before                          After
 y                               y
 ↑                               ↑
 2 ●────●                        2 │           ●────●
   │    │                          │        ╱     ╱
   │    │                          │     ╱     ╱
 0 O────●──→ x                   0 O────●─────────────→ x
   0    2                          0    2      6    8
```

示意图不按严格比例绘制。仅仅计算四个顶点，如何确定整个正方形的像，而不是只有四个孤立的点？

原正方形中的每一个点都可以写成

$$\mathbf x=s\begin{pmatrix}2\\0\end{pmatrix}+t\begin{pmatrix}0\\2\end{pmatrix},\qquad 0\le s,t\le1.$$

由于 $T$ 是线性变换，

$$T(\mathbf x)=s\begin{pmatrix}2\\0\end{pmatrix}+t\begin{pmatrix}6\\2\end{pmatrix},\qquad 0\le s,t\le1.$$

这个集合恰好是由 $(2,0)^T$ 和 $(6,2)^T$ 两条边围成的整个平行四边形。所以线性组合的保持不仅描述了四个顶点，也描述了边和内部的每一个点。

### What Changes, and What Remains?

原正方形的竖直边长是 $2$，剪切后这一条边长变为 $\sqrt{6^2+2^2}=\sqrt{40}$。原来的直角也不再是直角。

但底边仍为 $2$，垂直高度仍为 $2$，所以面积仍为 $4$。对一般水平剪切也是如此：每条水平截面的长度没有改变，高度也没有改变。对于这里的平行四边形，底乘高就能直接解释面积保持。这是针对剪切的特殊性质，并不是所有线性变换共有的性质。

## Can Shear Be Undone?

若输出为 $(u,v)^T$，则

$$u=x+3y,\qquad v=y.$$

第二个方程直接告诉我们 $y=v$，再代回第一个方程便得到 $x=u-3v$。

因此对任何输出都可以唯一恢复输入：

$$\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}u-3v\\v\end{pmatrix}.$$

反向剪切的系数恰好是 $-3$。例如，$T((2,1)^T)=(5,1)^T$，反向剪切把 $(5,1)^T$ 变回 $(2,1)^T$。图形虽然发生了显著变化，却没有发生不可恢复的信息丢失。

## Two Kinds of Change

| Property | Projection onto $xy$-plane | Horizontal shear in $\mathbb R^2$ |
|---|---|---|
| Effect | Removes the vertical coordinate | Slides horizontal layers |
| Fixed vectors | All vectors on the plane | All vectors on the $x$-axis (for $k\ne0$) |
| Range | A plane in $\mathbb R^3$ | All of $\mathbb R^2$ |
| Recovery | Generally impossible | Unique for every output |

这两种变换都保持向量的加法和数乘，都固定原点。它们的区别不在于“是否线性”，而在于变换是否让不同的输入变得无法区分。

从矩阵的列读出各基本方向的变化，就能理解这种差别：投影直接把一个方向变为零；剪切则改变一个方向，却仍让两个基本方向保持无关。接下来，我们可以反过来利用各基本方向的变化，构造出描述整个变换的矩阵。
