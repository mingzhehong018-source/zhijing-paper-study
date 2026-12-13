# Matrix Addition and Scalar Multiplication

矩阵加法与数乘 · MTH028 / §2.1

**Node ID:** `mth028-matrix-addition`

拍摄同一个场景时，如果两张照片受到不同的噪声干扰，将它们对应位置的像素取平均，有时就能得到一张更加清晰的图像。

假设某个位置真实的灰度值为 $100$，两次测量分别得到 $92$ 与 $108$，取平均恰好恢复了原来的数值。当然，误差并不总是如此幸运地抵消，但我们至少需要一种能够把两张完整图像逐位置相加、再统一缩放的数学运算。

对于大小相同、位置对齐的灰度图像，可以用两个矩阵 $A,B$ 记录像素值。平均图像便可以写成

$$\frac12(A+B).$$

这个表达式看起来与普通数字的运算几乎没有区别。不过，矩阵的行列记录着结构：哪些量可以对应相加？改变一个矩阵的所有系数又意味着什么？

## A Matrix Has a Shape

在进入运算之前，我们先把矩阵作为一个完整的数学对象来看待。

一个 $m\times n$ real matrix 记作

$$A=\begin{pmatrix}a_{11}&a_{12}&\cdots&a_{1n}\\a_{21}&a_{22}&\cdots&a_{2n}\\\vdots&\vdots&\ddots&\vdots\\a_{m1}&a_{m2}&\cdots&a_{mn}\end{pmatrix}=[a_{ij}].$$

第一个下标 $i$ 表示 Row（行），第二个下标 $j$ 表示 Column（列）。所有这样的实矩阵组成的集合记为 $M_{m\times n}(\mathbb R)$，也常简写为 $M_{m\times n}$。

**Definition — Matrix Equality**

Two matrices are equal if and only if they have the same size and their corresponding entries are equal.

具体而言，当 $A,B\in M_{m\times n}(\mathbb R)$ 时，

$$A=B\quad\Longleftrightarrow\quad a_{ij}=b_{ij}\quad\text{for all }i,j.$$

例如，

$$\begin{pmatrix}1&2\\3&4\end{pmatrix}\ne\begin{pmatrix}1&2&3&4\end{pmatrix}.$$

虽然包含同样的四个数字，但它们的形状不同，不能看成相同的矩阵。如果作为线性变换，前者接收两个坐标、产生两个坐标，后者则接收四个坐标、产生一个坐标。

同理，交换两个元素的位置通常也会改变矩阵。矩阵不是一个无序的数字集合，行和列都具有确定的含义。

## Special Matrices — Diagonal and Zero

矩阵中有一些位置和结构会反复出现。

**Definition — Main Diagonal and Diagonal Matrix**

The main diagonal of an $m\times n$ matrix consists of the entries $a_{ii}$ for $1\le i\le\min(m,n)$. A diagonal matrix is a square matrix in which every off-diagonal entry is zero.

例如，对于

$$A=\begin{pmatrix}1&2&3\\4&5&6\end{pmatrix},$$

main diagonal（主对角线）上的元素是 $1,5$。矩形矩阵也有主对角线，但按照本课程的定义，Diagonal Matrix 必须是方阵。

$$D=\begin{pmatrix}2&0&0\\0&0&0\\0&0&-3\end{pmatrix}$$

就是一个 $3\times3$ diagonal matrix。主对角线上的元素可以为零，也可以是负数；要求为零的是非对角线上的元素。

为什么对角矩阵值得单独命名？把它乘在向量上就能看出原因：

$$D\begin{pmatrix}x\\y\\z\end{pmatrix}=\begin{pmatrix}2x\\0\\-3z\end{pmatrix}.$$

每个输入坐标只影响对应位置的输出。不同方向不会发生混合：第一个方向放大两倍，第二个方向消失，第三个方向反转并放大三倍。这与前面学过的 Directional Scaling 有着直接联系。

Identity Matrix（单位矩阵）$I_n$ 是主对角线全为 $1$ 的特殊对角矩阵，对任何 $\mathbf x\in\mathbb R^n$ 都有 $I_n\mathbf x=\mathbf x$。

**Definition — Zero Matrix**

An $m\times n$ matrix whose entries are all zero is called a zero matrix, denoted by $0_{m\times n}$ (or simply $0$ when the size is clear).

零矩阵可以是任意尺寸。例如

$$0_{2\times3}=\begin{pmatrix}0&0&0\\0&0&0\end{pmatrix}.$$

$0_{2\times3}$ 与 $0_{3\times2}$ 并不相等，因为矩阵的尺寸仍然是其定义的一部分。一个方形零矩阵也是对角矩阵。

## Addition — 为什么必须逐位置相加？

假设一个矩阵的每一列代表一种输入方向产生的输出。现在我们有两个 Linear Transformations：

$$T_A(\mathbf x)=A\mathbf x,\qquad T_B(\mathbf x)=B\mathbf x,$$

其中 $A,B$ 都是 $m\times n$ matrices。

希望构造一个新变换：对同一个输入，分别计算两个变换的结果，再将结果相加。

$$T(\mathbf x)=T_A(\mathbf x)+T_B(\mathbf x).$$

设 $A=[\mathbf a_1\ \cdots\ \mathbf a_n]$，$B=[\mathbf b_1\ \cdots\ \mathbf b_n]$。根据矩阵乘向量的列解释，

$$\begin{aligned}T(\mathbf x)&=\sum_{j=1}^{n}x_j\mathbf a_j+\sum_{j=1}^{n}x_j\mathbf b_j\\&=\sum_{j=1}^{n}x_j(\mathbf a_j+\mathbf b_j).\end{aligned}$$

因此，要用单个矩阵表示这个新变换，就应该把两个矩阵的对应列相加。列向量相加又等价于对应元素相加。

这让矩阵加法的规则不再只是一个约定：它恰好记录了两个线性变换在同一个输入上的叠加效果。

**Definition — Matrix Addition**

If $A=[a_{ij}]$ and $B=[b_{ij}]$ are both $m\times n$ matrices, then their sum is the $m\times n$ matrix given by

$$\boxed{A+B=[a_{ij}+b_{ij}].}$$

例如，

$$\begin{aligned}
\begin{pmatrix}4&0&5\\-1&3&2\end{pmatrix}+\begin{pmatrix}1&1&1\\3&5&7\end{pmatrix}
&=\begin{pmatrix}4+1&0+1&5+1\\-1+3&3+5&2+7\end{pmatrix}\\&=\begin{pmatrix}5&1&6\\2&8&9\end{pmatrix}.
\end{aligned}$$

注意两个矩阵必须具有相同的尺寸。$2\times3$ 与 $3\times2$ 的矩阵虽然都含有六个元素，却不能直接相加。标准矩阵代数中也没有自动补零或者广播（broadcasting）的约定。

在现实建模中，还需确认对应位置具有相同的含义和可相加的单位。同样大小的两张照片，如果物体的位置没有对齐，逐位置平均就可能产生重影。这并不妨碍数学运算本身有定义，但会影响它作为模型的意义。

## Scalar Multiplication — 一次改变整条线性规则

**Definition — Scalar Multiplication**

If $r\in\mathbb R$ is a scalar and $A=[a_{ij}]$ is an $m\times n$ matrix, then the scalar multiple of $A$ by $r$ is

$$\boxed{rA=[ra_{ij}].}$$

数乘不会改变矩阵的尺寸，它同时缩放矩阵的所有元素，也就是缩放所有列向量。对于固定的输入，

$$(rA)\mathbf x=r(A\mathbf x).$$

因此，$rA$ 表示先按原来的变换 $A$ 产生输出，再将整个输出乘以 $r$。

比如，

$$2\begin{pmatrix}1&1&1\\3&5&7\end{pmatrix}=\begin{pmatrix}2&2&2\\6&10&14\end{pmatrix}.$$

取 $r=-1$，得到 Additive Inverse（加法逆元）$-A=(-1)A$。矩阵减法由此定义为

$$A-B=A+(-1)B.$$

以上一节的 $A,B$ 为例，

$$A-2B=\begin{pmatrix}4-2&0-2&5-2\\-1-6&3-10&2-14\end{pmatrix}=\begin{pmatrix}2&-2&3\\-7&-7&-12\end{pmatrix}.$$

这里的 $2B$ 不应理解为把矩阵中的某个特殊位置乘以 $2$，也不应该改变其行数或者列数。

## Why the Familiar Algebraic Laws Survive

**Theorem — Properties of Matrix Addition and Scalar Multiplication**

Let $A,B,C$ be matrices of the same size, and let $r,s\in\mathbb R$. Then

| Property | Identity |
|---|---|
| Commutativity of addition | $A+B=B+A$ |
| Associativity of addition | $(A+B)+C=A+(B+C)$ |
| Additive identity | $A+0=A$ |
| Distributivity over matrix addition | $r(A+B)=rA+rB$ |
| Distributivity over scalar addition | $(r+s)A=rA+sA$ |
| Compatibility of scalar multiplication | $r(sA)=(rs)A$ |

此外，由定义立即得到 $A+(-A)=0$、$1A=A$ 和 $0A=0$。

这些性质为什么成立？矩阵作为整体有行、列结构，但 Addition 和 Scalar Multiplication 都是在每一个固定位置独立完成的。因此只需检验任意位置 $(i,j)$ 上的元素，便能证明整个矩阵相等。

例如，证明 $r(A+B)=rA+rB$：

$$\begin{aligned}
[r(A+B)]_{ij}&=r(a_{ij}+b_{ij})\\&=ra_{ij}+rb_{ij}\\&=[rA+rB]_{ij}.
\end{aligned}$$

两边尺寸相同，且所有对应元素相等，由 Matrix Equality 得到结论。

同样，

$$[(A+B)+C]_{ij}=(a_{ij}+b_{ij})+c_{ij}=a_{ij}+(b_{ij}+c_{ij})=[A+(B+C)]_{ij}.$$

其他等式也分别来自实数的交换律、零元性质、分配律和结合律。

这是一种很重要的证明方式：**想证明两个矩阵相等，可以把问题缩小到任意一个位置，证明两边该位置的元素相同。** 不需要穷举具体元素，也不需要为矩阵重新证明实数的运算定律。

## A Linear Combination of Whole Matrices

现在回到照片平均的问题。考虑两张已经对齐的微型灰度图：

$$A=\begin{pmatrix}92&158\\34&210\end{pmatrix},\qquad B=\begin{pmatrix}108&142\\46&190\end{pmatrix}.$$

逐位置平均后，

$$\frac12A+\frac12B=\begin{pmatrix}100&150\\40&200\end{pmatrix}.$$

如果两张照片的质量不一样，也可以赋予它们不同的权重。例如更信任 $A$，令 $C=0.75A+0.25B$，得到

$$C=\begin{pmatrix}96&154\\37&205\end{pmatrix}.$$

这些运算都属于同一个更一般的形式。

**Definition — Linear Combination of Matrices**

A linear combination of matrices $A_1,\ldots,A_k$ of the same size is a matrix of the form

$$c_1A_1+c_2A_2+\cdots+c_kA_k,$$

where $c_1,\ldots,c_k$ are scalars.

如果这些矩阵表示线性变换，那么对任意输入都有

$$\left(\sum_{j=1}^kc_jA_j\right)\mathbf x=\sum_{j=1}^kc_j(A_j\mathbf x).$$

这个式子说明，我们可以对整个线性规则进行组合，就像之前对向量进行线性组合一样。对于照片平均而言，权重非负且总和为 $1$，每个输出像素会位于原像素值的范围内；但一般的矩阵线性组合并不需要这样的权重限制。

最后要区分一种非常容易混淆的操作。$A+B$ 是让两个矩阵作用于同一个输入，再合并输出。如果希望先让 $B$ 作用一次，再将其输出交给 $A$ 继续处理，逐位置相加就不再适用。我们需要的是下一节所研究的 Matrix Multiplication。
