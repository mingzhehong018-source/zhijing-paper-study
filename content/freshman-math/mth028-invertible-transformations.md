# Invertible Linear Transformations

可逆线性变换 · MTH028 / §2.3

**Node ID:** `mth028-invertible-transformations`

想象你正在制作一段二维动画。原始画面先被拉伸，再被剪切，然后被旋转。只要每一步都可以逆转，程序便可以让所有点精确地回到原来的位置。

但如果其中某一步把整个平面压缩到一条直线上，情况就不同了：许多不同的点会重合。即使随后施加再复杂的旋转或拉伸，也无法仅从重合后的坐标判断这些点原先在哪里。

在理想的连续坐标模型中，决定一个线性变换能否被撤销的，不是它把图形改变了多少，而是它是否保存了区分所有原始输入所需的信息。真实数字图像还会受到像素采样、舍入等因素的影响，本节只研究精确的数学变换。

## What Does It Mean to Reverse a Transformation?

设 $T:\mathbb R^n\to\mathbb R^n$ 是一个 Linear Transformation。它把输入 $\mathbf x$ 送到输出 $T(\mathbf x)$。

我们希望找到一个函数 $S$，能够对这些输出执行反向操作。

**Definition — Invertible Linear Transformation**

A linear transformation $T:\mathbb R^n\to\mathbb R^n$ is invertible if there exists a function $S:\mathbb R^n\to\mathbb R^n$ such that

$$S(T(\mathbf x))=\mathbf x\qquad\text{for every }\mathbf x\in\mathbb R^n,$$

and

$$T(S(\mathbf y))=\mathbf y\qquad\text{for every }\mathbf y\in\mathbb R^n.$$

The function $S$ is called the inverse of $T$ and is denoted by $T^{-1}$.

这两个等式分别要求两种完整的往返过程：

```text
原输入 x ──── T ────▶ T(x)
    x    ◀─── S ───── T(x)

目标 y   ──── S ────▶ S(y)
    y    ◀─── T ───── S(y)
```

第一种往返要求原输入能够被准确恢复。第二种往返要求每个可能的输出都能找到合法的来源。

若 $S(T(\mathbf u))=\mathbf u$ 对所有 $\mathbf u$ 成立，那么 $T(\mathbf u)=T(\mathbf v)$ 必然推出 $\mathbf u=\mathbf v$。所以 $T$ 必须 one-to-one。

若 $T(S(\mathbf y))=\mathbf y$ 对所有 $\mathbf y$ 成立，那么每个 $\mathbf y$ 都至少有一个原像 $S(\mathbf y)$。所以 $T$ 必须 onto。

反过来，若 $T$ 既是 one-to-one 又是 onto，那么对每个 $\mathbf y$，都恰好存在一个满足 $T(\mathbf x)=\mathbf y$ 的 $\mathbf x$。把这个唯一的 $\mathbf x$ 定义为 $S(\mathbf y)$，就得到一个满足上述两个等式的逆函数。

这里定义中只要求 $S$ 是一个 function，而没有要求它也是 linear。我们能否证明线性结构在反向过程中也会被保留下来？

## Theorem — Invertibility and the Standard Matrix

Let $T:\mathbb R^n\to\mathbb R^n$ be a linear transformation with standard matrix $A$. Then $T$ is invertible if and only if $A$ is invertible. In that case, the inverse function is unique and is given by

$$\boxed{T^{-1}(\mathbf y)=A^{-1}\mathbf y.}$$

In particular, $T^{-1}$ is itself a linear transformation.

### From the Transformation to the Matrix

假设 $T$ 可逆，存在满足定义的函数 $S$。对每个 $\mathbf b\in\mathbb R^n$，我们知道

$$T(S(\mathbf b))=\mathbf b.$$

由于 $T(\mathbf x)=A\mathbf x$，取 $\mathbf x=S(\mathbf b)$ 就有

$$A\mathbf x=\mathbf b.$$

也就是说，$A\mathbf x=\mathbf b$ 对所有 $\mathbf b$ 都有解。由 Invertible Matrix Theorem，$A$ 可逆。

注意，这一步并未提前假定 $S$ 是线性变换，也未假定它拥有标准矩阵。我们只使用了逆函数的定义。

### From the Matrix to the Transformation

反过来，假设 $A$ 可逆。构造函数 $S(\mathbf y)=A^{-1}\mathbf y$，并验证两个往返等式：

$$S(T(\mathbf x))=A^{-1}A\mathbf x=\mathbf x,$$

$$T(S(\mathbf y))=AA^{-1}\mathbf y=\mathbf y.$$

因此 $T$ 可逆。

为了确认唯一性，假设另一个函数 $U$ 也是 $T$ 的逆。对任意 $\mathbf y$，

$$U(\mathbf y)=U(T(S(\mathbf y)))=S(\mathbf y).$$

故 $U=S$。又因为 $S$ 是一个矩阵变换，所以它是线性的。证毕。

## A Deformed Coordinate Grid

考虑一个先水平剪切、再纵向缩放的变换：

$$T(x,y)=(x+y,2y).$$

从标准基向量的像出发：

$$T(\mathbf e_1)=\begin{pmatrix}1\\0\end{pmatrix},\qquad T(\mathbf e_2)=\begin{pmatrix}1\\2\end{pmatrix}.$$

因此

$$A=\begin{pmatrix}1&1\\0&2\end{pmatrix},\qquad A^{-1}=\begin{pmatrix}1&-1/2\\0&1/2\end{pmatrix}.$$

下图以顶点坐标表示单位正方形经过变换后得到的平行四边形：

```text
原单位正方形                    T 的像（平行四边形）
(0,1) ┌─────┐ (1,1)            (1,2) ┌─────┐ (2,2)
      │     │                      ╱     ╱
      │     │        ── T ──▶     ╱     ╱
(0,0) └─────┘ (1,0)       (0,0) └─────┘ (1,0)
```

给定变换后的点 $(u,v)$，逆矩阵直接恢复原坐标：

$$T^{-1}(u,v)=\left(u-\frac v2,\frac v2\right).$$

这个公式也可以从几何步骤得到。先将高度 $v$ 除以 2，得到原来的 $y$；再从水平坐标 $u$ 中减去 $y$，得到原来的 $x$。撤销操作的顺序与原操作相反。

例如 $(2,3)$ 被映射到 $(5,6)$；而 $T^{-1}(5,6)=(5-3,3)=(2,3)$。

这里图形发生了明显改变，却没有任何信息被丢失。恢复并不要求图形在变换中保持长度、角度或面积。

## Why the Inverse Must Preserve Linear Combinations

除了借助逆矩阵，我们还可以直接从 Linear Transformation 的性质看出逆函数为什么必然线性。

假设 $T$ 可逆，取任意两个输出向量 $\mathbf u,\mathbf v$ 和任意实数 $a,b$。由于

$$T(T^{-1}(\mathbf u))=\mathbf u,\qquad T(T^{-1}(\mathbf v))=\mathbf v,$$

线性性告诉我们

$$T\big(aT^{-1}(\mathbf u)+bT^{-1}(\mathbf v)\big)=a\mathbf u+b\mathbf v.$$

而 $a\mathbf u+b\mathbf v$ 只有一个原像。因此这个原像只能是

$$\boxed{T^{-1}(a\mathbf u+b\mathbf v)=aT^{-1}(\mathbf u)+bT^{-1}(\mathbf v).}$$

这一证明揭示了逆变换保持线性组合的原因：如果原变换保持线性组合，而且每个输出有唯一来源，那么反向的对应关系也必然保持线性组合。

## What Cannot Be Recovered?

考虑投影

$$P:\mathbb R^2\to\mathbb R^2,\qquad P(x,y)=(x,0).$$

所有具有同样横坐标的点都会重合。例如 $P(2,1)=P(2,9)=(2,0)$。一个函数 $S$ 不可能同时满足 $S(2,0)=(2,1)$ 和 $S(2,0)=(2,9)$，所以不存在逆函数。

另一个角度也能看到同样的结论：$(0,1)$ 根本不在 $P$ 的 range 内。矩阵

$$\begin{pmatrix}1&0\\0&0\end{pmatrix}$$

只有一个主元，因此不满足 Invertible Matrix Theorem 的任何等价条件。

如果把陪域改为 $x$ 轴，投影虽然变成 onto，却依然不是 one-to-one。只有进一步将定义域也限制为 $x$ 轴时，它才变成该直线上的恒等变换。改变映射的定义域或陪域，是在讨论一个新的映射，而不是让原投影自动获得逆函数。

最后，若在 $P$ 之后再做任何线性变换 $Q$，依然有

$$Q(P(2,1))=Q(P(2,9)).$$

已经重合的输入不能仅靠处理共同的输出重新分开。

对于 $T:\mathbb R^n\to\mathbb R^n$，我们现在可以自由地在四种语言之间切换：标准矩阵可逆、每个输入可以恢复、每个输出具有唯一原像、逆函数也是线性变换。它们描述的是同一种完整的可逆结构。

*Course reference: W6-W7 (Ch2.1-2.3), PDF pp. 54–55.*
