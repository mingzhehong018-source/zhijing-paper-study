# Matrix Multiplication

矩阵乘法 · MTH028 / §2.1

**Node ID:** `mth028-matrix-multiplication`

一家小型面包工坊生产两种产品。每一份产品需要一定数量的面粉和黄油：

| 每份用量（g） | 面包 | 曲奇 |
|---|---:|---:|
| 面粉 | 100 | 30 |
| 黄油 | 20 | 15 |

把这些配方写成矩阵

$$A=\begin{pmatrix}100&30\\20&15\end{pmatrix}.$$

如果当天收到 $4$ 份面包与 $6$ 份曲奇的订单，总原料需求是

$$A\begin{pmatrix}4\\6\end{pmatrix}=\begin{pmatrix}580\\170\end{pmatrix}.$$

现在工坊想一次性计算三天的原料需求。三天的订单分别记录在下面这个矩阵中：

$$B=\begin{pmatrix}4&2&5\\6&8&1\end{pmatrix}.$$

$B$ 的每一列代表一天的订单。我们不想每一天都单独写一遍 $A\mathbf x$，而是希望通过一个统一的表达式得到三天的结果。

结果应当也是一个矩阵：两行分别表示面粉与黄油，三列分别表示三天。它正是 $AB$。

为什么矩阵乘法不是把对应位置的元素相乘？从这个问题开始，乘法的规则几乎可以自行推导出来。

## Discovering the Column Definition

设

$$A=[\,\mathbf a_1\quad\cdots\quad\mathbf a_n\,]\in M_{m\times n}(\mathbb R),$$

以及

$$B=[\,\mathbf b_1\quad\cdots\quad\mathbf b_p\,]\in M_{n\times p}(\mathbb R).$$

我们已经会计算 $A\mathbf b_j$：它是 $A$ 的列向量的线性组合，而系数来自 $\mathbf b_j$。

既然 $B$ 的每一列都可以作为 $A$ 的输入，那么就依次计算

$$A\mathbf b_1,\quad A\mathbf b_2,\quad\ldots,\quad A\mathbf b_p,$$

然后将这些输出作为新的列向量放回一个矩阵。

**Definition — Matrix Multiplication**

If $A$ is an $m\times n$ matrix and $B=[\mathbf b_1\ \cdots\ \mathbf b_p]$ is an $n\times p$ matrix, then the product $AB$ is the $m\times p$ matrix defined by

$$\boxed{AB=[\,A\mathbf b_1\quad A\mathbf b_2\quad\cdots\quad A\mathbf b_p\,].}$$

这称为 Column Definition（列定义）。$B$ 有几列，$AB$ 就有几列；每一列都来自 $A$ 对相应输入向量的作用。

以面包工坊为例，

$$\begin{aligned}
AB&=\begin{pmatrix}100&30\\20&15\end{pmatrix}\begin{pmatrix}4&2&5\\6&8&1\end{pmatrix}\\&=\left[\,A\begin{pmatrix}4\\6\end{pmatrix}\quad A\begin{pmatrix}2\\8\end{pmatrix}\quad A\begin{pmatrix}5\\1\end{pmatrix}\,\right]\\&=\begin{pmatrix}580&440&530\\170&160&115\end{pmatrix}.
\end{aligned}$$

结果的第 $2$ 列告诉我们第二天需要面粉 $440$ g、黄油 $160$ g。矩阵乘法一次处理了所有的输入，但并没有改变每个输入各自对应的含义。

## Why the Inner Dimensions Must Match

一般而言，$A$ 的每一列有 $m$ 个分量，而 $A$ 总共有 $n$ 列。因此要计算 $A\mathbf v$，输入 $\mathbf v$ 必须有 $n$ 个分量，为这 $n$ 个列向量分别提供系数。

对于 $AB$，$B$ 的每一列正是这样的输入。因而 $B$ 的行数必须等于 $A$ 的列数。

```text
              A               B                AB
          ┌────────┐      ┌────────┐      ┌────────┐
          │        │      │        │      │        │
     m    │        │  n   │        │  = m │        │
          └────────┘      └────────┘      └────────┘
               n               p               p

             (m × n)        (n × p)         (m × p)
                   └────────┘
                      必须相等
```

$$\boxed{(m\times n)(n\times p)\longrightarrow m\times p.}$$

记忆“内侧相同，外侧保留”很方便，但不应忘记它的来源：内侧的 $n$ 是输入所需的坐标数，外侧的 $m$ 是每个输出的长度，$p$ 是输入的组数。

例如 $A$ 为 $2\times3$、$B$ 为 $3\times4$ 时，$AB$ 为 $2\times4$，而 $BA$ 不存在，因为其内侧尺寸分别是 $4$ 与 $2$。

因此，$AB$ 有定义甚至不意味着 $BA$ 也有定义。即使两种乘积都存在，也不能仅凭普通数字乘法的经验认为它们相等。

## The Row-Column Rule — 一条公式的来历

Column Definition 已经完整定义了矩阵乘法，不过，当我们只关心乘积的某一个元素时，不必把整列向量全部算出来。

设 $C=AB=[c_{ij}]$。因为 $C$ 的第 $j$ 列是

$$A\mathbf b_j=b_{1j}\mathbf a_1+b_{2j}\mathbf a_2+\cdots+b_{nj}\mathbf a_n,$$

所以取这一列的第 $i$ 个分量，就得到

$$c_{ij}=a_{i1}b_{1j}+a_{i2}b_{2j}+\cdots+a_{in}b_{nj}.$$

**Theorem — Row-Column Rule for Matrix Multiplication**

If $A=[a_{ik}]$ is an $m\times n$ matrix and $B=[b_{kj}]$ is an $n\times p$ matrix, then the $(i,j)$-entry of $AB$ is the sum of the products of corresponding entries in row $i$ of $A$ and column $j$ of $B$:

$$\boxed{(AB)_{ij}=\sum_{k=1}^n a_{ik}b_{kj}.}$$

这个公式可以从三个下标理解：$i$ 决定想要哪一个输出分量，$j$ 决定正在处理哪一组输入，$k$ 则遍历所有参与计算的输入坐标。

例如 $c_{23}$ 对应的是第 $2$ 行与第 $3$ 列，而不是 $A$ 和 $B$ 各自的第 $(2,3)$ 个元素。

回到配方问题，$c_{23}$ 表示第三天的黄油总需求。为了求出它，我们自然应该取黄油配方 $(20,15)$ 与第三天订单 $(5,1)^T$，计算

$$c_{23}=20\cdot5+15\cdot1=115.$$

这就是 Row-Column Rule 的现实含义：把所有能对某个输出产生贡献的输入项加在一起。

## Worked Example — Two Ways to Compute the Same Product

取课件中的矩阵

$$A=\begin{pmatrix}2&3\\1&-5\end{pmatrix},\qquad B=\begin{pmatrix}4&3&6\\1&-2&3\end{pmatrix}.$$

先判断尺寸：$(2\times2)(2\times3)$，因此结果为 $2\times3$。

### Method 1 — Column Combinations

$A$ 有两列，分别记作

$$\mathbf a_1=\begin{pmatrix}2\\1\end{pmatrix},\qquad \mathbf a_2=\begin{pmatrix}3\\-5\end{pmatrix}.$$

$B$ 的三列提供三组不同的权重：

$$\begin{aligned}
A\mathbf b_1&=4\mathbf a_1+\mathbf a_2=\begin{pmatrix}11\\-1\end{pmatrix},\\
A\mathbf b_2&=3\mathbf a_1-2\mathbf a_2=\begin{pmatrix}0\\13\end{pmatrix},\\
A\mathbf b_3&=6\mathbf a_1+3\mathbf a_2=\begin{pmatrix}21\\-9\end{pmatrix}.
\end{aligned}$$

将结果按原来的顺序排列，得到

$$AB=\begin{pmatrix}11&0&21\\-1&13&-9\end{pmatrix}.$$

### Method 2 — Row-Column Products

直接使用行列规则：

$$\begin{aligned}AB&=\begin{pmatrix}2\cdot4+3\cdot1&2\cdot3+3\cdot(-2)&2\cdot6+3\cdot3\\1\cdot4-5\cdot1&1\cdot3-5\cdot(-2)&1\cdot6-5\cdot3\end{pmatrix}\\&=\begin{pmatrix}11&0&21\\-1&13&-9\end{pmatrix}.\end{aligned}$$

两个方法得到相同的结果。它们并不是两个互不相关的算法：第一个计算完整的输出向量，第二个从输出向量中取出所需的分量。

例如第二列的第一个元素为零，意味着 $3\mathbf a_1-2\mathbf a_2$ 在第一个坐标上的贡献恰好抵消，而不是因为 $A$ 或 $B$ 有一个对应位置为零。

## Why Not Multiply Corresponding Entries?

两个同样大小的矩阵当然可以定义另一种逐元素的乘法，称为 Hadamard Product（逐元素乘积）。然而它并不是本课程所说的 Matrix Multiplication。

考虑

$$A=\begin{pmatrix}1&1\\0&1\end{pmatrix},\qquad I=\begin{pmatrix}1&0\\0&1\end{pmatrix}.$$

按照列定义，

$$AI=[\,A\mathbf e_1\quad A\mathbf e_2\,]=A.$$

因为 $I$ 的两列正是标准基向量，把它们输入 $A$ 就能恢复 $A$ 的全部列。

可是如果逐元素相乘，就会得到

$$A\circ I=\begin{pmatrix}1&0\\0&1\end{pmatrix}\ne A.$$

这个操作丢掉了原来位于右上角的系数。作为线性变换，$A$ 原本把 $(x,y)$ 变成 $(x+y,y)$；逐元素相乘却消除了这种坐标之间的影响。

所以区别不只是“考试公式不同”：矩阵乘法允许不同输入方向的贡献汇聚到同一输出，而逐元素乘积只是对对应数字进行局部操作。两者研究的是不同的问题。

## Reading a Product by Rows and Columns

矩阵乘积还隐藏着两条十分有用的结构关系。记 $\operatorname{col}_j(A)$ 为 $A$ 的第 $j$ 列，$\operatorname{row}_i(A)$ 为第 $i$ 行。

根据定义，

$$\boxed{\operatorname{col}_j(AB)=A\operatorname{col}_j(B).}$$

所以，$AB$ 的每一列都是 $A$ 的列向量的线性组合。

从 Row-Column Rule 出发，还可以得到对称的行观察：

$$\boxed{\operatorname{row}_i(AB)=\operatorname{row}_i(A)B.}$$

更具体地说，若 $A$ 第 $i$ 行是 $(a_{i1},\ldots,a_{in})$，那么

$$\operatorname{row}_i(AB)=\sum_{k=1}^n a_{ik}\operatorname{row}_k(B).$$

因此 $AB$ 的每一行又是 $B$ 的行向量的线性组合。

为什么同一个矩阵既可以用 $A$ 的列来解释，又可以用 $B$ 的行来解释？因为乘积中的每个元素都汇集了 $n$ 项贡献。我们可以把同一批贡献沿列方向组织，也可以沿行方向组织。

### A Useful Prediction Without Computing the Product

如果 $A$ 的每一列都位于平面中的同一条直线上，那么 $AB$ 的每一列也必定位于这条直线上，无论 $B$ 如何选取（只要尺寸允许相乘）。原因在于直线上向量的线性组合仍然在这条直线上。

例如

$$A=\begin{pmatrix}1&2\\3&6\end{pmatrix}.$$

$A$ 的两列都与 $(1,3)^T$ 同方向。对于任意两维向量 $(s,t)^T$，

$$A\begin{pmatrix}s\\t\end{pmatrix}=(s+2t)\begin{pmatrix}1\\3\end{pmatrix}.$$

所以无论选择多少组输入组成 $B$，都不可能让 $AB$ 的某一列脱离这条直线。乘法不会为 $A$ 凭空创造新的输出方向。

这使矩阵乘法与前面学习的 Span、Onto Mapping 产生了联系：乘积的输出方向受到左侧矩阵的限制。

## One Step Further

我们现在可以把多组输入放入 $B$，通过 $AB$ 一次求出全部输出。但如果 $B$ 本身也是一个 Linear Transformation 呢？

此时 $B$ 的列不是随意准备的几组输入，而是某个变换对标准基向量的作用结果。$A$ 再作用于这些列，就记录了两个变换依次作用后的新结果。

这就是下一节 Composition of Transformations 所要建立的联系：矩阵乘法不仅是一种批量计算方法，更是描述一连串线性变换的自然运算。
