# Basis for Null Space

*零空间的基* · `mth028-null-space-basis`

有三个麦克风，却只保存两条混音轨道。假设在某一时刻，三个麦克风的信号强度分别是 $x_1,x_2,x_3$（允许正负），混音设备记录

$$y_1=x_1+x_3,\qquad y_2=x_2+x_3.$$

如果把第三个麦克风的信号增加 $t$，同时把前两个分别减少 $t$，记录的两条轨道会有什么变化？

$$\begin{pmatrix}x_1\\x_2\\x_3\end{pmatrix}\longmapsto
\begin{pmatrix}x_1-t\\x_2-t\\x_3+t\end{pmatrix}.$$

两条轨道都完全不变。设备无法察觉这种变化。

这个方向可以写为 $t(-1,-1,1)^T$。事实上，在这个理想化的混音模型里，任何不改变输出的变化都只能是这种形式：设变化量为 $\mathbf h$，那么 $h_1+h_3=h_2+h_3=0$，所以 $\mathbf h=h_3(-1,-1,1)^T$。

我们找到的不仅是一种可能被隐藏的变化，还找到了**生成所有不可察觉变化的一个基本方向**。

当输入变成几十甚至几百个变量，如何系统地找出所有这样的方向？

## From a Solution Set to a Basis

Let $A$ be an $m\times n$ matrix. Recall that the **null space** of $A$ is

$$\operatorname{Nul} A=\{\mathbf x\in\mathbb R^n:A\mathbf x=\mathbf0\}.$$

A **basis for the null space** is a linearly independent set of vectors that spans $\operatorname{Nul}A$.

这里有两个要求：所选的向量能够生成全部齐次解，而且这些向量之间没有冗余。仅仅找到几个满足 $A\mathbf x=0$ 的向量还远远不够。

先研究一个包含两个 Free Variables 的方程组：

$$\begin{cases}x_1+2x_2-x_4=0,\\x_3+3x_4=0.\end{cases}$$

它已经处于 Reduced Row Echelon Form 的形式，$x_1,x_3$ 是 Pivot Variables，$x_2,x_4$ 是 Free Variables。把后者记为 $s,t$：

$$x_1=-2s+t,\quad x_2=s,\quad x_3=-3t,\quad x_4=t.$$

在四个分量中，$s,t$ 同时出现，看起来所有变化都混合在一起。我们能否分别观察每个参数独立变化时发生了什么？

令 $(s,t)=(1,0)$，得到 $\mathbf u=(-2,1,0,0)^T$；令 $(s,t)=(0,1)$，得到 $\mathbf v=(1,0,-3,1)^T$。任意解便是

$$\mathbf x=\begin{pmatrix}-2s+t\\s\\-3t\\t\end{pmatrix}
=s\underbrace{\begin{pmatrix}-2\\1\\0\\0\end{pmatrix}}_{\mathbf u}
+t\underbrace{\begin{pmatrix}1\\0\\-3\\1\end{pmatrix}}_{\mathbf v}.$$

每个向量表示只允许一个自由变量变化时，其他坐标被迫做出的响应。

因此 $\operatorname{Nul}A=\operatorname{Span}\{\mathbf u,\mathbf v\}$。但现在还不能停止：我们需要证明它们 Linearly Independent。

若 $a\mathbf u+b\mathbf v=\mathbf0$，观察第二分量得 $a=0$，观察第四分量得 $b=0$。

注意我们刻意没有观察第一、第三分量。因为第二、第四分量恰好记录了原始自由参数，它们不会被其他参数干扰。

## Why the Free-Variable Method Always Works

设 $R$ 是 $A$ 的 Reduced Row Echelon Form。Elementary Row Operations 保持齐次方程的解集，故 $\operatorname{Nul}A=\operatorname{Nul}R$。

假设非主元列的编号为 $j_1,\ldots,j_k$，对应的自由变量为 $x_{j_1},\ldots,x_{j_k}$。每个主元变量都是自由变量的线性组合，不含常数项。于是整个解可以表示为

$$\mathbf x=t_1\mathbf v_1+\cdots+t_k\mathbf v_k,$$

其中 $\mathbf v_i$ 是将第 $i$ 个自由变量置为 $1$、其他自由变量置为 $0$ 时的解向量。

把 $\mathbf v_1,\ldots,\mathbf v_k$ 按列排列。在自由变量对应的那些行上，它们必然形成一个 Identity Matrix：

$$\begin{array}{c|cccc}
 &\mathbf v_1&\mathbf v_2&\cdots&\mathbf v_k\\\hline
j_1&1&0&\cdots&0\\
j_2&0&1&\cdots&0\\
\vdots&\vdots&\vdots&\ddots&\vdots\\
j_k&0&0&\cdots&1
\end{array}$$

这就是方法背后的保证：

- **Spanning:** Every solution is a linear combination of the constructed vectors, and every such combination is a solution.
- **Linear Independence:** If $\sum_i c_i\mathbf v_i=\mathbf0$, its $j_i$-th component is $c_i$. Hence every $c_i=0$.

**Theorem — Basis from Free Variables**

For a homogeneous system $A\mathbf x=\mathbf0$, the vectors obtained by setting each free variable in turn to $1$ and all other free variables to $0$ form a basis for $\operatorname{Nul}A$.

所谓 Parametric Vector Form 并不是计算结束后的格式要求。它已经将整个解空间分解成了独立的方向。

## A Five-Variable System

考虑讲义中的矩阵

$$A=\begin{pmatrix}-3&6&-1&1&-7\\1&-2&2&3&-1\\2&-4&5&8&-4\end{pmatrix}.$$

交换前两行，再对第二、三行分别执行 $R_2\leftarrow R_2+3R_1$、$R_3\leftarrow R_3-2R_1$：

$$A\sim\begin{pmatrix}1&-2&2&3&-1\\0&0&5&10&-10\\0&0&1&2&-2\end{pmatrix}.$$

交换后两行，消去第三行及第一行第三列的非零元素：

$$\sim\begin{pmatrix}1&-2&0&-1&3\\0&0&1&2&-2\\0&0&0&0&0\end{pmatrix}.$$

这里 $x_2,x_4,x_5$ 可以自由选择，而

$$x_1=2x_2+x_4-3x_5,\qquad x_3=-2x_4+2x_5.$$

分别收集三个自由变量的系数：

$$\mathbf x=x_2\underbrace{\begin{pmatrix}2\\1\\0\\0\\0\end{pmatrix}}_{\mathbf u}
+x_4\underbrace{\begin{pmatrix}1\\0\\-2\\1\\0\end{pmatrix}}_{\mathbf v}
+x_5\underbrace{\begin{pmatrix}-3\\0\\2\\0\\1\end{pmatrix}}_{\mathbf w}.$$

$$\boxed{\mathcal B=\{\mathbf u,\mathbf v,\mathbf w\}}$$

这三个向量均在 $\mathbb R^5$ 中，而不是 $\mathbb R^3$。三条方程约束五个输入坐标，解向量仍然必须有五个分量。

如果怀疑消元有误，可以把基向量代入原矩阵。比如

$$A\mathbf v=\begin{pmatrix}-3+2+1\\1-4+3\\2-10+8\end{pmatrix}=\mathbf0.$$

同理 $A\mathbf u=A\mathbf w=\mathbf0$。再利用第二、第四、第五分量检查独立性，即可确认这确实是所求的基。

## Can We Choose Different Directions?

自由变量法产生了一组特别容易计算的基，却没有要求所有基都长成这个样子。

在上例中，取

$$\mathbf u'=\mathbf u,\quad\mathbf v'=\mathbf v+\mathbf w,\quad\mathbf w'=\mathbf v-\mathbf w.$$

新的向量可以用旧基表示，反过来又有

$$\mathbf v=\tfrac12(\mathbf v'+\mathbf w'),\qquad
\mathbf w=\tfrac12(\mathbf v'-\mathbf w').$$

因此它们张成同一个空间。若 $a\mathbf u'+b\mathbf v'+c\mathbf w'=0$，则

$$a\mathbf u+(b+c)\mathbf v+(b-c)\mathbf w=0.$$

旧基独立，所以 $a=b+c=b-c=0$，即 $a=b=c=0$。新的一组向量也是基。

这说明自由变量法发现的是一种便利的坐标选择，而非空间唯一可能的方向。

## The Two Extreme Cases

如果所有列都是 Pivot Columns，那么齐次系统没有自由变量，只有零解。此时 $\operatorname{Nul}A=\{\mathbf0\}$，其基是空集 $\varnothing$，不是 $\{\mathbf0\}$；零向量本身不可能属于线性无关集。

如果 $A$ 是零矩阵，所有变量都自由。自由变量法自然给出 $\mathbb R^n$ 的 Standard Basis。

最后回到混音问题。设 $A\mathbf x=\mathbf y$ 有一个已知解 $\mathbf x_0$，那么其他所有能产生同样输出的信号，都可写成

$$\mathbf x=\mathbf x_0+\mathbf h,\qquad \mathbf h\in\operatorname{Nul}A.$$

因为 $A(\mathbf x-\mathbf x_0)=0$，反过来也成立。零空间的基不仅告诉我们哪些变化不会被设备发现，还给出所有可能的原信号之间究竟可以怎样变化。非齐次解集是这个空间的平移，一般并不是子空间本身。
