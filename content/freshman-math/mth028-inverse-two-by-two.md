# Inverse of a 2 by 2 Matrix

二阶矩阵求逆 · MTH028 / §2.2

**Node ID:** `mth028-inverse-two-by-two`

假设有两种商品，单价分别为 $x,y$。第一张小票买了 2 件第一种商品和 3 件第二种商品，共 16 元；第二张小票买了 1 件第一种商品和 2 件第二种商品，共 10 元。忽略折扣与其他费用。

$$\begin{cases}2x+3y=16,\\x+2y=10.\end{cases}$$

只凭两张小票，就能恢复两个商品的单价。

现在把第二张小票换成购买 4 件第一种商品和 6 件第二种商品，总计 32 元。我们同样拥有两张小票、两个方程、两个未知数，但第二张小票没有提供任何新的独立信息。单价不再能够被唯一确定。

两种情形的差异，究竟能否只通过系数判断，而不用先尝试求出单价？

我们要寻找的，是一个能够判定二阶矩阵是否可逆，同时在可逆时直接构造逆矩阵的数值。

## Discovering the Critical Quantity

设

$$A=\begin{pmatrix}a&b\\c&d\end{pmatrix}.$$

矩阵 $A$ 将未知输入 $(x,y)^T$ 变成输出 $(u,v)^T$，即

$$\begin{cases}ax+by=u,\\cx+dy=v.\end{cases}$$

我们想反过来：给定任意 $u,v$，能够唯一恢复 $x,y$。

为了单独得到 $x$，将第一式乘以 $d$，第二式乘以 $b$，再相减：

$$\begin{aligned}
d(ax+by)-b(cx+dy)&=du-bv,\\
(ad-bc)x&=du-bv.
\end{aligned}$$

类似地，为了得到 $y$，将第二式乘以 $a$，第一式乘以 $c$，再相减：

$$\begin{aligned}
a(cx+dy)-c(ax+by)&=av-cu,\\
(ad-bc)y&=av-cu.
\end{aligned}$$

我们在两次消元中遇到了同一个系数：

$$\Delta=ad-bc.$$

如果 $\Delta\ne0$，就可以将两式分别除以 $\Delta$，得到

$$x=\frac{du-bv}{\Delta},\qquad y=\frac{-cu+av}{\Delta}.$$

写成矩阵形式：

$$\begin{pmatrix}x\\y\end{pmatrix}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}\begin{pmatrix}u\\v\end{pmatrix}.$$

这已经给出了我们所需要的恢复规则。

通常背诵二阶矩阵求逆公式时，会记住“交换主对角线元素、改变副对角线元素的符号、再除以 $ad-bc$”。但现在每一步都有来源：$d,-b$ 是消去 $y$ 时使用的两个系数，$-c,a$ 是消去 $x$ 时使用的两个系数，而 $ad-bc$ 是两次消元之后剩下的公共系数。

## Theorem — Inverse of a 2 by 2 Matrix

Let

$$A=\begin{pmatrix}a&b\\c&d\end{pmatrix},\qquad a,b,c,d\in\mathbb R.$$

Then $A$ is invertible if and only if $ad-bc\ne0$. If $ad-bc\ne0$, its inverse is given by

$$\boxed{A^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}.}$$

The quantity

$$\boxed{\det(A)=ad-bc}$$

is called the **determinant** of the $2\times2$ matrix $A$.

这里仅定义二阶矩阵的 Determinant。一般 $n\times n$ 矩阵的行列式理论会在后面的课程中建立，我们暂时不借用它的任何定理。

刚才的消元解释了公式从何而来，但要完整证明定理，还需要处理两个问题：公式确实满足双侧逆的要求吗？当 $ad-bc=0$ 时，是公式失效，还是根本不存在逆矩阵？

## Proof — When the Determinant Is Nonzero

令

$$B=\begin{pmatrix}d&-b\\-c&a\end{pmatrix}.$$

这是刚才消元得到的系数矩阵。计算

$$AB=\begin{pmatrix}ad-bc&-ab+ab\\cd-dc&-cb+da\end{pmatrix}=\Delta I_2.$$

另一种乘积的顺序也有

$$BA=\begin{pmatrix}da-bc&db-bd\\-ca+ac&-cb+ad\end{pmatrix}=\Delta I_2.$$

当 $\Delta\ne0$ 时，令 $C=\frac1\Delta B$，则

$$AC=\frac1\Delta AB=I_2,\qquad CA=\frac1\Delta BA=I_2.$$

由 Invertible Matrix 的定义与逆矩阵唯一性，$A^{-1}=C$。$\square$

我们没有假设 $A$ 本身已经可逆，而是先构造一个候选矩阵，再验证它满足定义。

## Proof — When the Determinant Is Zero

如果 $\Delta=0$，上述公式中不能除以 $\Delta$。然而，仅凭“这个公式不能用”，并不能证明不存在其他形式的逆矩阵。

真正的障碍是什么？

前面已经知道，只要找到一个非零向量 $\mathbf z$ 满足 $A\mathbf z=\mathbf0$，$A$ 就不可能可逆。

我们试着直接构造这个方向。

若第一行 $(a,b)$ 不是零行，取

$$\mathbf z=\begin{pmatrix}-b\\a\end{pmatrix}\ne\mathbf0.$$

这个向量被第一行送到零，因为 $a(-b)+ba=0$。第二行的作用为 $c(-b)+da=ad-bc=0$。所以

$$A\mathbf z=\begin{pmatrix}0\\\Delta\end{pmatrix}=\mathbf0.$$

如果第一行是零行，但第二行 $(c,d)$ 不是零行，则改取 $\mathbf z=(-d,c)^T\ne\mathbf0$；此时 $A\mathbf z=\mathbf0$ 同样成立。

如果两行都是零行，则任何非零向量都满足 $A\mathbf z=\mathbf0$。

因此，只要 $\Delta=0$，无论矩阵中的哪些元素为零，我们总能找到一个被 $A$ 消除的非零方向。若逆矩阵存在，那么

$$\mathbf z=A^{-1}A\mathbf z=A^{-1}\mathbf0=\mathbf0,$$

矛盾。所以 $A$ 不可逆。$\square$

至此，定理的两个方向都得到了证明。

## What Does the Determinant Detect?

标准矩阵的两列分别是两个标准基向量的像。当这两列位于同一条过原点的直线上（包括某一列为零的情况）时，整个二维空间会被压缩到一条直线或一个点。不同输入就可能产生相同输出。

当 $ad-bc\ne0$ 时，两列线性无关；当 $ad-bc=0$ 时，两列线性相关。这也可以从刚才的证明看出：零行列式使 $A\mathbf z=\mathbf0$ 存在非零解，而非零行列式保证方程只有零解。

从几何上看，两个基向量的像所张成的平行四边形面积为 $|ad-bc|$。例如，$A=\begin{pmatrix}2&1\\0&t\end{pmatrix}$ 将单位正方形的两条邻边变成 $(2,0)^T$ 与 $(1,t)^T$，面积就是底边 $2$ 乘以高 $|t|$，即 $2|t|=|\det A|$。

| $t$ | Image of first basis vector | Image of second basis vector | Area | Invertibility |
|---:|---|---|---:|---|
| $1$ | $(2,0)$ | $(1,1)$ | $2$ | Invertible |
| $0.1$ | $(2,0)$ | $(1,0.1)$ | $0.2$ | Invertible |
| $0$ | $(2,0)$ | $(1,0)$ | $0$ | Singular |
| $-1$ | $(2,0)$ | $(1,-1)$ | $2$ | Invertible |

面积为零对应真正的维度塌缩。负的 determinant 并不代表不可逆，它只表示相对于原单位正方形的方向发生反转。

## Recovering the Prices

回到开头的两张小票：

$$A=\begin{pmatrix}2&3\\1&2\end{pmatrix},\qquad \det(A)=4-3=1.$$

因此

$$A^{-1}=\begin{pmatrix}2&-3\\-1&2\end{pmatrix}.$$

将两张小票的金额写成向量，

$$\begin{pmatrix}x\\y\end{pmatrix}=A^{-1}\begin{pmatrix}16\\10\end{pmatrix}=\begin{pmatrix}32-30\\-16+20\end{pmatrix}=\begin{pmatrix}2\\4\end{pmatrix}.$$

两种商品单价分别为 2 元和 4 元。代回两张小票即可检查：$2\cdot2+3\cdot4=16$，$2+2\cdot4=10$。

如果第二张小票换成购买 4 件和 6 件的情况，系数矩阵变成

$$A'=\begin{pmatrix}2&3\\4&6\end{pmatrix},\qquad \det(A')=12-12=0.$$

两式本质上是同一个约束。即使要求两个单价都为正，$(2,4)$ 与 $(5,2)$ 仍然都是合法解。这说明没有一种固定的逆矩阵可以根据金额唯一恢复价格。

## Near Zero Is Not the Same as Zero

考虑一族矩阵

$$A_\varepsilon=\begin{pmatrix}1&1\\1&1+\varepsilon\end{pmatrix}.$$

它的行列式为 $\varepsilon$。只要 $\varepsilon\ne0$，它在精确数学意义下就是可逆的。

但若输出为 $(u,v)$，则由两个方程相减得到

$$y=\frac{v-u}{\varepsilon}.$$

当 $\varepsilon=0.001$ 时，若 $v$ 的测量误差为 $0.01$ 而 $u$ 不变，恢复出的 $y$ 就会产生 $10$ 的误差。小小的输入测量误差，可能经过逆变换后被大幅放大。

这不是说每一个行列式数值小的矩阵都一定具有很差的相对数值稳定性——行列式大小也受整体缩放影响。这个例子具体说明的是：当两个方程几乎提供相同的信息时，即使尚未完全失去可逆性，恢复数据也可能非常敏感。

二阶矩阵的求逆公式由两个方程的消元自然产生；其分母 $ad-bc$ 不只决定公式是否可用，更揭示两条独立的信息通道是否真的能够恢复两个未知量。
