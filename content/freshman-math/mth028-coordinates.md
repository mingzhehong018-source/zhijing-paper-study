# Coordinate Vectors

*基下坐标* · `mth028-coordinates`

录音软件有时不直接保存左、右声道的信号，而是使用两种不同的信号成分：两声道的平均值与半差。这是一种称为 Mid/Side 的表示方式（实际设备也可能采用其他归一化约定）。

例如，同一时刻的左右声道数值为 $L=6,R=2$。如果改用平均值和半差来记录，就得到

$$M=\frac{L+R}{2}=4,\qquad S=\frac{L-R}{2}=2.$$

我们没有删除任何信息，因为

$$L=M+S,\qquad R=M-S.$$

同一个信号原本用 $(6,2)$ 表示，现在用 $(4,2)$ 表示。数字发生了变化，信号本身却没有变化。

为什么能够用两组不同的数字准确描述同一个对象？什么条件保证我们可以毫无歧义地在它们之间来回转换？这就是 **Coordinate Vectors（坐标向量）** 所研究的问题。

## A Basis Is a Language for Vectors

在 $\mathbb R^2$ 中，我们习惯于将 $\mathbf x=(6,2)^T$ 理解为横向走六个单位，再纵向走两个单位。但这已经隐含了一个选择：横向与纵向分别由 Standard Basis 的两个向量确定。

$$\mathbf x=6\begin{pmatrix}1\\0\end{pmatrix}+2\begin{pmatrix}0\\1\end{pmatrix}.$$

现在选取另一组方向：

$$\mathbf b_1=\begin{pmatrix}1\\1\end{pmatrix},\qquad \mathbf b_2=\begin{pmatrix}1\\-1\end{pmatrix}.$$

第一种方向代表两个声道共同增加，第二种代表一个增加、另一个减少。它们线性无关，又能张成整个 $\mathbb R^2$，因此构成一组基。

同一个向量也可以表示为

$$\mathbf x=4\mathbf b_1+2\mathbf b_2.$$

从几何上看，下面两种走法到达的是同一个终点：

$$\begin{array}{ccc}
(0,0)&\xrightarrow{6\mathbf e_1}&(6,0)\xrightarrow{2\mathbf e_2}(6,2)\\[5pt]
(0,0)&\xrightarrow{4\mathbf b_1}&(4,4)\xrightarrow{2\mathbf b_2}(6,2)
\end{array}$$

基向量规定了可以沿什么方向移动、每一步有多长；坐标则规定每个方向分别使用多少倍。

因此，Coordinate Vector 并不一定就是原向量的分量。它是一份依赖于所选基的生成说明。

## Why the Representation Is Unique

设 $H$ 是 $\mathbb R^n$ 的一个子空间，$\mathcal B=(\mathbf b_1,\ldots,\mathbf b_p)$ 是它的一组有序基。对于任意 $\mathbf x\in H$，基的 Spanning Property 保证存在一组系数，使得

$$\mathbf x=c_1\mathbf b_1+\cdots+c_p\mathbf b_p.$$

但仅仅存在还不够。如果不同的系数也能表示同一个向量，那么坐标就无法唯一确定。

假设还有另一组表示：

$$\mathbf x=d_1\mathbf b_1+\cdots+d_p\mathbf b_p.$$

把两种表示相减：

$$\mathbf0=(c_1-d_1)\mathbf b_1+\cdots+(c_p-d_p)\mathbf b_p.$$

由于基向量 Linearly Independent，只有所有系数为零时才可能得到零向量。因此

$$c_i-d_i=0\quad(i=1,\ldots,p).$$

也就是说，两组表示完全相同。

**Theorem — Unique Representation in a Basis**

If $\mathcal B=(\mathbf b_1,\ldots,\mathbf b_p)$ is a basis for a subspace $H$, then every $\mathbf x\in H$ can be written uniquely as a linear combination of the vectors in $\mathcal B$.

这里可以看到 Basis 的两个条件各自承担了什么职责：Span 保证每个向量都能被描述，Linear Independence 保证描述不会产生歧义。

## Definition — Coordinate Vector

Let $\mathcal B=(\mathbf b_1,\ldots,\mathbf b_p)$ be an ordered basis for a subspace $H$ of $\mathbb R^n$. If $\mathbf x\in H$ is represented by

$$\mathbf x=c_1\mathbf b_1+\cdots+c_p\mathbf b_p,$$

then the **coordinate vector of $\mathbf x$ relative to $\mathcal B$** is

$$\boxed{[\mathbf x]_{\mathcal B}=\begin{pmatrix}c_1\\\vdots\\c_p\end{pmatrix}\in\mathbb R^p.}$$

注意基的顺序。如果把 $\mathbf b_1$ 与 $\mathbf b_2$ 交换，坐标中的对应分量也必须交换。对于前面的声道例子，基为 $(\mathbf b_1,\mathbf b_2)$ 时坐标是 $(4,2)^T$，改为 $(\mathbf b_2,\mathbf b_1)$ 时就是 $(2,4)^T$。

## Two Directions of Conversion

将基向量按列排成矩阵

$$P_{\mathcal B}=\begin{pmatrix}\mathbf b_1&\cdots&\mathbf b_p\end{pmatrix}\in\mathbb R^{n\times p}.$$

定义中的线性组合就变成了矩阵乘法：

$$\boxed{\mathbf x=P_{\mathcal B}[\mathbf x]_{\mathcal B}.}$$

从基下坐标还原原向量，只需要做矩阵乘法。反过来，从原向量求基下坐标，需要求解

$$P_{\mathcal B}\mathbf c=\mathbf x.$$

若 $\mathbf x\in H$，这个方程必然有唯一解；若 $\mathbf x\notin H$，则无解。

例如，讲义给出

$$\mathbf b_1=\begin{pmatrix}1\\-2\\-2\end{pmatrix},\quad\mathbf b_2=\begin{pmatrix}-3\\0\\1\end{pmatrix},\quad\mathbf b_3=\begin{pmatrix}4\\1\\-1\end{pmatrix},\qquad [\mathbf x]_{\mathcal B}=\begin{pmatrix}2\\3\\4\end{pmatrix}.$$

恢复原向量：

$$\mathbf x=\begin{pmatrix}1&-3&4\\-2&0&1\\-2&1&-1\end{pmatrix}\begin{pmatrix}2\\3\\4\end{pmatrix}=\begin{pmatrix}9\\0\\-5\end{pmatrix}.$$

如果 $H=\mathbb R^n$，基矩阵是可逆方阵，因此可直接写成 $[\mathbf x]_{\mathcal B}=P_{\mathcal B}^{-1}\mathbf x$。但一般子空间的基矩阵可能是矩形矩阵，不能随意写 $P_{\mathcal B}^{-1}$；求解方程的方法仍然有效。

## One Vector, Two Bases on a Plane

下面研究讲义中的三维空间例子：

$$\mathbf v_1=\begin{pmatrix}3\\6\\2\end{pmatrix},\quad \mathbf v_2=\begin{pmatrix}-1\\0\\1\end{pmatrix},\quad \mathbf x=\begin{pmatrix}3\\12\\7\end{pmatrix}.$$

$\mathbf v_1,\mathbf v_2$ 互不成比例，因此构成平面 $H=\operatorname{Span}\{\mathbf v_1,\mathbf v_2\}$ 的一组基 $\mathcal B_1$。

要求 $[\mathbf x]_{\mathcal B_1}$，我们需要判断是否存在 $c_1,c_2$ 满足

$$c_1\mathbf v_1+c_2\mathbf v_2=\mathbf x.$$

第二分量给出 $6c_1=12$，即 $c_1=2$；第一分量给出 $3c_1-c_2=3$，所以 $c_2=3$。第三分量也满足 $2c_1+c_2=7$，因此三条方程相容。

$$[\mathbf x]_{\mathcal B_1}=\begin{pmatrix}2\\3\end{pmatrix}.$$

现在换一组基向量：

$$\mathbf u_1=\begin{pmatrix}3\\6\\2\end{pmatrix}=\mathbf v_1,\qquad \mathbf u_2=\begin{pmatrix}1\\6\\4\end{pmatrix}=\mathbf v_1+2\mathbf v_2.$$

由于 $\mathbf v_2=(\mathbf u_2-\mathbf u_1)/2$，两组向量张成相同的平面。又因为 $\mathbf u_1,\mathbf u_2$ 不成比例，它们构成另一组基 $\mathcal B_2$。

我们甚至不用再重新求解整个三元系统，直接改写先前的表达式：

$$\begin{aligned}
\mathbf x&=2\mathbf v_1+3\mathbf v_2\\
&=2\mathbf u_1+\tfrac32(\mathbf u_2-\mathbf u_1)\\
&=\tfrac12\mathbf u_1+\tfrac32\mathbf u_2.
\end{aligned}$$

因此

$$\boxed{[\mathbf x]_{\mathcal B_2}=\begin{pmatrix}1/2\\3/2\end{pmatrix}.}$$

同一个三维向量可以用两种不同的二维坐标表示。它从未离开原平面，我们只是更换了描述它的方式。

## Isomorphism — When Spaces Behave the Same

刚才的例子还有一个更深的含义。虽然 $H$ 中的向量有三个分量，但每个向量只需要两个基下坐标就能完整描述。$H$ 和 $\mathbb R^2$ 是不同的集合，却拥有相同的线性结构。

定义映射 $C_{\mathcal B}:H\to\mathbb R^p$：

$$C_{\mathcal B}(\mathbf x)=[\mathbf x]_{\mathcal B}.$$

**Definition — Isomorphism**

An isomorphism between vector spaces is a bijective linear transformation.

这个坐标映射为什么是 Isomorphism？

首先，每一组实数坐标 $(c_1,\ldots,c_p)^T$ 都对应 $H$ 中的向量 $\sum c_i\mathbf b_i$，所以它是 Onto。其次，两向量如果拥有完全相同的基下坐标，就能由相同的线性组合恢复，因而必然相等，所以它是 One-to-One。

还需要检查它保留线性运算。若 $\mathbf x=\sum c_i\mathbf b_i$、$\mathbf y=\sum d_i\mathbf b_i$，那么

$$\alpha\mathbf x+\beta\mathbf y=\sum_{i=1}^p(\alpha c_i+\beta d_i)\mathbf b_i.$$

由坐标表示的唯一性，

$$C_{\mathcal B}(\alpha\mathbf x+\beta\mathbf y)=\alpha C_{\mathcal B}(\mathbf x)+\beta C_{\mathcal B}(\mathbf y).$$

因此 $H$ is isomorphic to $\mathbb R^p$。

这并不意味着 $H=\mathbb R^p$，也不保证坐标映射保留长度或角度。例如，声道例子里的 $(1,1)^T$ 长度为 $\sqrt2$，在新基下坐标为 $(1,0)^T$，其欧氏长度为 $1$。Isomorphism 保留的是向量加法、数乘及由它们决定的线性关系，而不必保留几何度量。

选基的意义不只是换一组数字。它让我们能够把一个嵌在高维空间中的子空间，转化为更简单的坐标空间来研究，而不丢失任何线性信息。
