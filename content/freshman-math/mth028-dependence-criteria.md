# Characterization of Linear Dependence

线性相关判据 · MTH028 / §1.7

当你把一支铅笔放在桌面上，可以沿它的方向画出一条直线。再放第二支不平行的铅笔，两种方向的组合可以到达整个桌面。第三支铅笔即使指向一个全新的角度，也不会再创造一个新的运动范围。

这并不是说三支铅笔中必然有两支平行。事实上，三个方向完全可以两两不同。Linear Dependence 所关心的是**一个方向是否可以由一组方向合作构造出来**，而不是两两之间是否相似。

我们已经知道，判断线性相关可以通过求解

$$c_1\mathbf v_1+\cdots+c_p\mathbf v_p=\mathbf 0$$

寻找非平凡解。但在很多情况下，理解这个式子的结构，比真正执行消元更加有用。

## One Vector, Two Vectors, Three Vectors

对只有一个向量的组，相关性要求存在 $c\ne0$ 使得 $c\mathbf v=\mathbf 0$。两边除以 $c$，可知 $\mathbf v=\mathbf 0$。反过来，零向量满足 $1\mathbf 0=\mathbf 0$。

因此，单向量组无关当且仅当该向量非零。

两个向量则需要检查 $a\mathbf u+b\mathbf v=\mathbf 0$ 是否存在不全为零的 $a,b$。若 $a\ne0$，有 $\mathbf u=-\frac ba\mathbf v$；若 $a=0$，则 $b\ne0$，从而 $\mathbf v=\mathbf 0=0\mathbf u$。

**Theorem — Dependence of Two Vectors**

Two vectors are linearly dependent if and only if at least one is a scalar multiple of the other.

逆向也很直接：如果 $\mathbf u=t\mathbf v$，就有 $\mathbf u-t\mathbf v=\mathbf 0$，其中第一个系数是 $1$。该结论包含零向量的情况；不能只比较坐标比值，因为分母可能为零。

在几何上，两个向量相关意味着它们都能落在某条经过原点的直线上。

但是三个向量不再适用这个“两两比较”的想法。看下面的例子：

$$\mathbf u=(1,0,0)^T,\quad \mathbf v=(0,1,0)^T,\quad \mathbf w=(1,1,0)^T.$$

```
             y
             ↑
       v     │        w
       ●─────┼────────● (1,1)
       ↑     │      ↗
       │     │    ╱
       O─────┴────────● → x
                     u
```

上图表示 $z=0$ 平面内的三个向量：没有两条箭头共线，但 $\mathbf w=\mathbf u+\mathbf v$。第三个向量落在前两个向量张成的平面内。若把 $\mathbf w$ 换为 $(1,1,1)^T$，它就具有前两个向量无论如何组合都无法产生的非零第三坐标，三个向量变为无关。

由此可以发现：两个无关向量提供一个平面，而第三个向量是否带来新方向，取决于它是否仍在这个平面内。

## The General Characterization

**Theorem — Characterization of Linear Dependence**

An indexed collection $S=(\mathbf v_1,\ldots,\mathbf v_p)$ of two or more vectors is linearly dependent if and only if at least one vector in $S$ is a linear combination of the others. Furthermore, if $S$ is linearly dependent and $\mathbf v_1\ne\mathbf 0$, then some $\mathbf v_j$ with $j>1$ is a linear combination of its preceding vectors.

### Discovering the Proof

先假设已经发现了一个可以被其他向量构造的向量：

$$\mathbf v_j=\sum_{i\ne j}a_i\mathbf v_i.$$

移项得到 $\sum_{i\ne j}a_i\mathbf v_i-\mathbf v_j=\mathbf 0$。第 $j$ 个系数是 $-1$，所以这必然是一个非平凡的相关关系。

反过来，若已经知道 $\sum_{i=1}^pc_i\mathbf v_i=\mathbf 0$，其中系数不全为零，就一定能找到某个 $j$ 满足 $c_j\ne0$。把这一项单独留下：

$$\mathbf v_j=-\sum_{i\ne j}\frac{c_i}{c_j}\mathbf v_i.$$

到这里，两个方向均已证明。

更进一步，我们能否保证某个向量只依赖排在它前面的向量，而不必使用之后的向量？关键在于 $j$ 的选择。取满足 $c_j\ne0$ 的**最大下标**，则之后所有系数都为零，因而

$$\boxed{\mathbf v_j=-\sum_{i=1}^{j-1}\frac{c_i}{c_j}\mathbf v_i.}$$

若 $\mathbf v_1\ne\mathbf 0$，这个 $j$ 不可能等于 $1$，否则非零系数 $c_1$ 将满足 $c_1\mathbf v_1=\mathbf 0$。因此 $j>1$，结论成立。

“最大下标”在证明中不是为了简化记号，而是为了主动消除后面的项，使一个存在性结论变成可以按顺序理解的结论：在逐个加入向量的过程中，至少有一次加入没有扩大 Span。

## Which Vectors Are Redundant?

考虑

$$\mathbf v_1=(1,0,0)^T,\quad\mathbf v_2=(2,0,0)^T,\quad\mathbf v_3=(0,1,0)^T.$$

这一组相关，因为 $\mathbf v_2=2\mathbf v_1$。但不能由此断言每个向量都可以删除。第三个向量的第二坐标为 $1$，前两个向量的第二坐标都为 $0$，所以第三个向量无法由其余两个构造。

若删除 $\mathbf v_2$，Span 不变；若删除 $\mathbf v_3$，原先的平面会缩小成一条直线。

相关性描述的是整个向量组存在冗余，不是每一个成员都冗余。顺序也只影响我们把哪一个向量视为后来加入的冗余项，不影响向量组本身是否相关。

## Two Fast Tests, and Why They Work

**Theorem — More Vectors Than Entries**

Any collection of $p$ vectors in $\mathbb R^n$ is linearly dependent whenever $p>n$.

把这些向量排成 $n\times p$ 矩阵。每一行至多有一个主元，所以最多有 $n$ 个主元列。当 $p>n$ 时，必然有自由变量，从而齐次系统存在非平凡解。这就是为什么在三维空间里，无论如何选取四个向量，它们一定相关。

注意逆命题不成立：即使 $p\le n$，向量组依然可能相关，例如 $\mathbb R^3$ 中的 $(1,0,0)^T$ 与 $(2,0,0)^T$。数量限制告诉我们独立性可能达到的上限，不保证一定达到。

**Theorem — The Zero Vector Test**

Any collection containing the zero vector is linearly dependent.

如果 $\mathbf v_j=\mathbf 0$，取第 $j$ 个系数为 $1$、其他系数为 $0$，即得到非平凡解。这个证明也说明为何零向量不提供任何新方向。

### Inspect Before Calculating

| Vector collection | Conclusion | Reason |
|---|---|---|
| Five vectors in $\mathbb R^4$ | Dependent | More columns than possible pivots |
| $(3,1)^T,(6,2)^T$ | Dependent | Second vector is twice the first |
| $(1,0)^T,(1,1)^T$ | Independent | Neither is a scalar multiple of the other |
| Two nonzero vectors in $\mathbb R^3$ | Undetermined | Need their actual relationship |

这些判据可以让我们不必为每个例子写出增广矩阵；但如果快速判据没有决定结果，就应回到齐次方程的定义。

## What Happens When We Add or Remove Vectors?

若较小的向量组已经相关，那么在加入任意新向量后，原先的相关关系仍然成立，只需给新增向量的系数设为零。因此：

**Theorem — Subcollections and Supercollections**

Every subcollection of a linearly independent collection is linearly independent. Every collection containing a linearly dependent subcollection is linearly dependent.

第一句话是第二句话的 Contrapositive（逆否命题）。如果一个较大的组无关，它就不可能包含一个相关的小组。

再看一个值得细想的例子。设 $\mathbf x_1,\mathbf x_2,\mathbf x_3$ 本身线性无关，定义

$$\mathbf y_1=\mathbf x_2-\mathbf x_1,\quad\mathbf y_2=\mathbf x_3-\mathbf x_2,\quad\mathbf y_3=\mathbf x_3-\mathbf x_1.$$

新向量组会继承原组的无关性吗？

这里根本不用知道原向量的坐标。沿 $\mathbf y_1$ 再沿 $\mathbf y_2$，中间的 $\mathbf x_2$ 被抵消，得到 $\mathbf y_3$：

$$\mathbf y_1+\mathbf y_2-\mathbf y_3=\mathbf 0.$$

所以新组相关，甚至不需要原组无关这一条件。若确实使用原组的无关性，则一般关系

$$(-c_1-c_3)\mathbf x_1+(c_1-c_2)\mathbf x_2+(c_2+c_3)\mathbf x_3=\mathbf 0$$

要求三个系数都为零，解得 $(c_1,c_2,c_3)=t(1,1,-1)$。我们因此不仅知道有冗余，还找到了所有相关关系。

线性相关不是数一数向量，或者观察它们是否两两平行。它是在判断：每一次加入的向量，究竟扩大了可达范围，还是仅仅为已经可达的位置提供了另一条路径。
