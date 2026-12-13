# Transpose and Symmetric Matrices

转置与对称矩阵 · MTH028 / §2.1

**Node ID:** `mth028-transpose`

一张原料消耗表可以从两种方向阅读。假设三种产品需要两种原料，每份产品的用量如下：

| | Bread | Cake | Cookie |
|---|---:|---:|---:|
| Flour | 2 | 3 | 1 |
| Butter | 1 | 2 | 1 |

如果关心每一种原料的使用情况，沿着行阅读很方便；如果关心每一种产品的配方，沿着列阅读则更自然。

把同一张表的行与列交换，所有原始数据都还在，却改变了我们观察它们的方向。

这种操作的用途远比重新排版一张表广泛。它可以让同一个矩阵从“计算资源消耗”的工具，变成“计算单位产品成本”的工具。

## Definition — Transpose

Let $A=(a_{ij})\in\mathbb R^{m\times n}$. The **transpose** of $A$, denoted by $A^T$, is the $n\times m$ matrix whose entries satisfy

$$\boxed{(A^T)_{ij}=a_{ji}.}$$

Every row of $A$ becomes the corresponding column of $A^T$.

例如，

$$A=\begin{pmatrix}2&3&1\\1&2&1\end{pmatrix},\qquad A^T=\begin{pmatrix}2&1\\3&2\\1&1\end{pmatrix}.$$

原来位于第一行第二列的 $3$，现在位于第二行第一列。转置改变的是元素的位置，而不是元素的数值。

从图形上看，可以理解为将矩阵的元素关于 Main Diagonal（主对角线）的位置进行反射。对长方形矩阵，反射之后行数和列数互换。

一个常用的特例是列向量：若 $\mathbf x\in\mathbb R^n$ 被表示为 $n\times1$ 矩阵，则 $\mathbf x^T$ 为 $1\times n$ 的行向量。因而 $\mathbf x^T\mathbf y$ 是两个同维向量的 Dot Product，即 $\sum_i x_i y_i$（作为 $1\times1$ 矩阵与标量自然对应）。

## The Two Directions of the Same Calculation

在开头的配方表里，令订单数量为 $\mathbf x=(4,2,3)^T$，原料需求为

$$A\mathbf x=\begin{pmatrix}17\\11\end{pmatrix}.$$

若面粉和黄油的单位成本分别为 2 元和 5 元，即 $\mathbf p=(2,5)^T$，总成本为

$$\mathbf p^T(A\mathbf x)=2\times17+5\times11=89.$$

也可以先计算三种产品各自的单位成本：

$$A^T\mathbf p=\begin{pmatrix}2&1\\3&2\\1&1\end{pmatrix}\begin{pmatrix}2\\5\end{pmatrix}=\begin{pmatrix}9\\16\\7\end{pmatrix}.$$

再根据订单计算总成本：

$$(A^T\mathbf p)^T\mathbf x=9\times4+16\times2+7\times3=89.$$

第一条路径先合计资源数量，再给资源定价；第二条路径先给产品定价，再合计订单。

```text
Orders x ── A ──► Resource quantities Ax ── price ──► Total cost

Orders x ── unit product costs ────────────────────► Total cost
                         ▲
Resource prices p ── A^T ┘
```

矩阵 $A$ 将产品数量映射到资源数量；$A^T$ 却将资源价格映射到产品价格。这不是把原来的变换撤销，而是沿另一个方向传递权重。

它们满足

$$\mathbf p^T A\mathbf x=(A^T\mathbf p)^T\mathbf x.$$

两边都等于 $\sum_i\sum_j p_i a_{ij}x_j$。从一个方向按资源汇总，从另一个方向按产品汇总，计算的是同一笔费用。

## Properties of the Transpose

**Theorem — Transpose Laws**

For matrices $A,B$ of appropriate sizes and any scalar $r$,

$$\begin{aligned}
(A^T)^T&=A,\\
(A+B)^T&=A^T+B^T,\\
(rA)^T&=rA^T,\\
\boxed{(AB)^T}&=\boxed{B^TA^T}.
\end{aligned}$$

前三条可以直接从元素定义得到：交换索引两次恢复原位置；交换位置与逐项相加、数乘互不影响。

第四条却尤其值得研究。为什么不能写成 $A^TB^T$？

先观察尺寸。若 $A$ 为 $m\times n$，$B$ 为 $n\times p$，则 $(AB)^T$ 为 $p\times m$。右侧只有 $B^TA^T$ 普遍有定义：

$$\underbrace{B^T}_{p\times n}\underbrace{A^T}_{n\times m}\ \longrightarrow\ p\times m.$$

尺寸可以帮助我们发现错误，但它还不是等式成立的证明。

**Proof — Transpose of a Product**

对于 $1\leq i\leq p,\ 1\leq j\leq m$，

$$\begin{aligned}
((AB)^T)_{ij}&=(AB)_{ji}\\
&=\sum_{k=1}^n a_{jk}b_{ki}\\
&=\sum_{k=1}^n (B^T)_{ik}(A^T)_{kj}\\
&=(B^TA^T)_{ij}.
\end{aligned}$$

第三步用到的是实数元素的乘法交换律，而不是矩阵乘法交换律。两个矩阵尺寸相同，且所有对应元素相等，故 $(AB)^T=B^TA^T$。$\square$

通过反复使用这一规则，可以得到

$$(A_1A_2\cdots A_k)^T=A_k^T\cdots A_2^TA_1^T.$$

转置会将整条乘积链的顺序反转。前面的价格计算恰好展示了这种反转的含义：数量从产品走向原料，成本权重从原料传回产品。

## When Swapping Rows and Columns Changes Nothing

某些矩阵转置之后不发生变化。

**Definition — Symmetric and Antisymmetric Matrices**

A real square matrix $S$ is **symmetric** if $S^T=S$. A real square matrix $K$ is **antisymmetric** (or **skew-symmetric**) if $K^T=-K$.

等价地，Symmetric Matrix 满足 $s_{ij}=s_{ji}$；Skew-symmetric Matrix 满足 $k_{ij}=-k_{ji}$。

例如，某三个地点之间的距离可以用下面的矩阵描述：

$$D=\begin{pmatrix}0&3&4\\3&0&5\\4&5&0\end{pmatrix}.$$

在普通欧氏距离下，从地点 $i$ 到 $j$ 的距离与从 $j$ 到 $i$ 的距离相同。因此 $D=D^T$。这里的对称性表达的不是视觉装饰，而是两种方向的关系相同。

Skew-symmetry 则表达方向反转时符号也反转。例如三个人之间的净资金转移，约定 $k_{ij}$ 表示 $i$ 向 $j$ 的净支付额（负数表示净收款），可以得到

$$K=\begin{pmatrix}0&10&-4\\-10&0&6\\4&-6&0\end{pmatrix}.$$

若 $i$ 对 $j$ 净支付 10 元，那么 $j$ 对 $i$ 净支付就是 $-10$ 元。

对于 $K$ 的对角元素，$k_{ii}=-k_{ii}$，所以 $2k_{ii}=0$，从而 $k_{ii}=0$。这解释了为什么实数 Skew-symmetric Matrix 的对角元素必为零。

Diagonal Matrix 一定是 Symmetric Matrix，因为对角线之外全为零。反之不一定，例如上面的距离矩阵。对称与反对称矩阵必须是方阵，因为 $A^T=\pm A$ 要求两者尺寸相同。

## Extracting Symmetry from a Matrix

即使一个方阵本身既不对称也不反对称，我们能否分离出这两种结构？

设 $A=S+K$，其中 $S^T=S$、$K^T=-K$。对等式转置，有

$$A^T=S-K.$$

相加与相减，分别得到

$$\boxed{S=\frac{A+A^T}{2},\qquad K=\frac{A-A^T}{2}.}$$

这不仅给出了唯一可能的分解方式，而且确实可行：由 Transpose Laws 可验证 $S^T=S$、$K^T=-K$，且 $S+K=A$。

例如

$$\begin{pmatrix}2&7\\3&4\end{pmatrix}=\underbrace{\begin{pmatrix}2&5\\5&4\end{pmatrix}}_{\text{Symmetric}}+\underbrace{\begin{pmatrix}0&2\\-2&0\end{pmatrix}}_{\text{Skew-symmetric}}.$$

在每一对相对位置上，平均值 $5$ 表示两个方向共同拥有的部分，而偏离平均值的 $+2,-2$ 表示两方向之间的差异。

还有一类不要求原矩阵是方阵的构造：对任意实矩阵 $A$，$A^TA$ 和 $AA^T$ 都是 Symmetric Matrices，因为

$$(A^TA)^T=A^T(A^T)^T=A^TA.$$

若将 $A$ 的列看成向量，则 $A^TA$ 的第 $(i,j)$ 个元素恰好是第 $i$ 列与第 $j$ 列的 Dot Product。对称性来自 $\mathbf a_i^T\mathbf a_j=\mathbf a_j^T\mathbf a_i$。

## Transpose Is Not an Undo Operation

转置两次可以恢复矩阵本身，并不意味着先用 $A$ 作用于向量、再用 $A^T$，就能恢复原向量。

例如 $A=\operatorname{diag}(2,3)$ 满足 $A^T=A$，但 $A^TA=\operatorname{diag}(4,9)\ne I_2$。转置是交换矩阵的两个索引方向；撤销矩阵对向量的作用，需要另外一个概念——Inverse Matrix。
