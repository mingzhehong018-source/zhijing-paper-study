# Powers of a Matrix

矩阵幂 · MTH028 / §2.1

**Node ID:** `mth028-matrix-powers`

假设一座城市有 100 辆共享单车，分布在校园与商业区。为了观察长期的车辆分布，我们建立一个简化模型：每天，校园有 20% 的车辆转移到商业区，商业区有 30% 的车辆转移到校园，其余车辆留在原处。比例每天不变，不增加或减少车辆；暂时允许用小数表示模型中的车辆数量。

如果今天的分布为 $(80,20)$，明天会是多少？一周后呢？一百天之后呢？

令 $\mathbf v_k=(x_k,y_k)^T$ 表示第 $k$ 天两地的车辆数量。一天的变化可以写成

$$\mathbf v_{k+1}=A\mathbf v_k,\qquad A=\begin{pmatrix}0.8&0.3\\0.2&0.7\end{pmatrix}.$$

第一列表示校园车辆的去向，第二列表示商业区车辆的去向。

$$\mathbf v_1=A\mathbf v_0=\begin{pmatrix}70\\30\end{pmatrix},\qquad \mathbf v_2=A\mathbf v_1=\begin{pmatrix}65\\35\end{pmatrix}.$$

每天使用的矩阵是同一个 $A$，但输入始终是前一天的输出。这种不断重复的作用能否用一个紧凑的表达式表示？

## Definition — Matrix Powers

Let $A$ be an $n\times n$ matrix. For a positive integer $k$, the $k$-th power of $A$ is defined by

$$A^k=\underbrace{AA\cdots A}_{k\text{ factors}},$$

and the zeroth power is defined by

$$\boxed{A^0=I_n.}$$

Equivalently, the powers are defined recursively by $A^{k+1}=AA^k$ for $k\geq0$.

为什么必须是方阵？如果 $A$ 为 $m\times n$，它将 $n$ 维输入变成 $m$ 维输出。要把输出再次交给同一个矩阵，需要 $m=n$。

为什么零次幂不是 Zero Matrix？因为零次作用的含义是“还没有改变输入”，而不是“把输入消灭”。

$$A^0\mathbf x=I_n\mathbf x=\mathbf x.$$

对任意方阵（包括零矩阵），这个约定都适用。在矩阵幂的语境下，它描述空乘积的单位元。至于负整数幂，必须先建立 Inverse Matrix 的概念，并且仅对可逆矩阵定义。

## From One Step to Many Steps

前面学过，矩阵乘积描述 Linear Transformations 的复合。因此

$$A^2\mathbf x=A(A\mathbf x),\qquad A^3\mathbf x=A(A(A\mathbf x)).$$

如果某个系统每一步都遵循 $\mathbf v_{k+1}=A\mathbf v_k$，那么

$$\boxed{\mathbf v_k=A^k\mathbf v_0.}$$

这个结论可以通过 Mathematical Induction 得到：当 $k=0$ 时，$\mathbf v_0=A^0\mathbf v_0$；假设第 $k$ 步成立，则

$$\mathbf v_{k+1}=A\mathbf v_k=A(A^k\mathbf v_0)=A^{k+1}\mathbf v_0.$$

因此，它对所有非负整数 $k$ 都成立。

注意 $A^k$ 并不是把每个元素各自取 $k$ 次幂。例如，上述车辆模型中

$$A^2=\begin{pmatrix}0.8&0.3\\0.2&0.7\end{pmatrix}\begin{pmatrix}0.8&0.3\\0.2&0.7\end{pmatrix}=\begin{pmatrix}0.70&0.45\\0.30&0.55\end{pmatrix}.$$

其中左上角的 $0.70=0.8\times0.8+0.3\times0.2$，有明确的意义：一辆原先在校园的车，两天后仍然在校园，有两条可能的路径。

```text
Day 0        Day 1        Day 2
              Campus
            ↗ 0.8  ↘ 0.8
Campus                     Campus
            ↘ 0.2  ↗ 0.3
              Business
```

第一条路径连续两天留在校园，第二条路径先离开、再回来。模型中这两条路径的比例相加，正好给出两步变换的对应系数。元素逐个平方会漏掉第二条路径，也就不再描述原系统的两次作用。

## Exponent Laws — When Order Stops Being a Problem

**Theorem — Laws of Nonnegative Integer Powers**

Let $A$ be a square matrix and let $r,s$ be nonnegative integers. Then

$$A^rA^s=A^sA^r=A^{r+s},\qquad (A^r)^s=A^{rs}.$$

原因是，乘积 $A^rA^s$ 只不过将 $r$ 个 $A$ 和 $s$ 个 $A$ 接在一起。结合律允许我们去掉括号；总共有 $r+s$ 个同样的因数。第二个等式则把含 $r$ 个 $A$ 的乘积重复 $s$ 次。指数为零时，由单位矩阵的性质也可直接验证。

矩阵乘法一般不满足交换律，但**同一个矩阵的不同幂一定彼此交换**。

不能把这个结论误用到两个不同的矩阵上。例如，对同尺寸方阵，

$$(AB)^2=ABAB,$$

不一定等于 $A^2B^2=AABB$。如果 $AB=BA$，才可以利用交换关系推出 $(AB)^k=A^kB^k$。

## Looking Inside a Repeated Transformation

回到共享单车。直接计算 $A^{100}$ 并不是唯一的办法。我们可以先观察每一次变化中，哪些数量保持不变。

$$\begin{aligned}
x_{k+1}&=0.8x_k+0.3y_k,\\
y_{k+1}&=0.2x_k+0.7y_k.
\end{aligned}$$

将两式相加：

$$x_{k+1}+y_{k+1}=x_k+y_k=100.$$

总车辆数是一个 Invariant（不变量）。于是 $y_k=100-x_k$，原本两个相互联系的方程可以化为一个：

$$x_{k+1}=0.8x_k+0.3(100-x_k)=0.5x_k+30.$$

假设分布已经稳定，即 $x_{k+1}=x_k=x_*$，那么

$$x_*=0.5x_*+30\implies x_*=60.$$

但我们还不知道车辆如何接近这一分布。把稳定值 $60$ 从递推式两边减去：

$$x_{k+1}-60=0.5(x_k-60).$$

这揭示了一个比直接乘矩阵更简单的规律：与稳定分布的差距每天减半。因此，从 $(80,20)^T$ 出发，

$$\boxed{\mathbf v_k=\begin{pmatrix}60+20\cdot 2^{-k}\\40-20\cdot 2^{-k}\end{pmatrix}.}$$

| Day $k$ | Campus | Business | Campus deviation from 60 |
|---:|---:|---:|---:|
| 0 | 80 | 20 | 20 |
| 1 | 70 | 30 | 10 |
| 2 | 65 | 35 | 5 |
| 3 | 62.5 | 37.5 | 2.5 |
| 6 | 60.3125 | 39.6875 | 0.3125 |
| $k\to\infty$ | $60$ | $40$ | $0$ |

如果要求的不只是这一组初始数据，而是整个矩阵 $A^k$，也可以沿着同样的思路：将初始总数记为 $s=x_0+y_0$，则 $x_*=0.6s$，且 $x_k-0.6s=2^{-k}(x_0-0.6s)$。展开两个坐标，就能读出

$$A^k=\begin{pmatrix}0.6+0.4\cdot2^{-k}&0.6-0.6\cdot2^{-k}\\0.4-0.4\cdot2^{-k}&0.4+0.6\cdot2^{-k}\end{pmatrix}.$$

该表达式在 $k=0$ 时确实为 $I_2$，在 $k=1$ 时回到 $A$。这里没有使用尚未学过的 Diagonalization，只是从原始递推关系中找出了不变的总量和逐步衰减的差异。

## Repetition Does Not Always Lead to Stability

观察上述例子，很容易产生一种印象：矩阵反复作用最终会稳定下来。但稳定性来自具体矩阵，不来自幂运算本身。

- 若 $A=2I_2$，则 $A^k=2^kI_2$，所有非零向量的长度指数增长。
- 若 $R=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$，则 $R^2=-I_2$，$R^3=-R$，$R^4=I_2$。非零向量每次旋转 90°，四步回到原位，而不是收敛。
- 若 $P=\begin{pmatrix}1&0\\0&0\end{pmatrix}$，则 $P^2=P$，第一次投影后再做多少次都没有新的变化。

同一种代数操作，可以描述增长、衰减、周期与保持不变。矩阵幂让我们把研究对象从一次变换推进到连续多次变换；接下来更深的问题，是如何从矩阵本身读出这些长期行为。
