# Critical Point Theorem

*临界点定理 · MTH026 / §4.1*

`mth026-critical-points`

在一条没有标注任何高度的曲线上寻找最高点，似乎需要把每个位置的高度都计算一遍。一个区间里有无限多个点，这个任务如何才能完成？

先试着排除那些不可能成为最高点的位置。

如果一个位置位于曲线的光滑上坡处，向右移动一点就能找到更高的点；如果它位于光滑下坡处，向左移动一点就能找到更高的点。这样的地方不可能是整条曲线的最高点。

那么，剩下的地方有什么共同特征？

```text
Endpoint             Stationary point         Singular point
      ● max                ● max                    ● max
     /                   /   \                     /\
    /                   /     \                   /  \
   /                   /       \                 /    \
```

三种不同的情形：向更高处移动的方向被区间边界挡住；曲线在内部变得水平；或者曲线在内部出现尖角，无法用一个有限的导数描述。

这三类位置构成了最值搜索的候选集合。

## Definition — Critical Points

Let $f:I\to\mathbb R$ be defined on an interval $I$.

- An **endpoint** is a boundary point of $I$ that belongs to $I$.
- A **stationary point** is an interior point $c\in I$ at which $f'(c)=0$.
- A **singular point** is an interior point $c\in I$ at which $f'(c)$ does not exist.

Under the convention of this course, these three kinds of points are collectively called **critical points** of $f$ on $I$.

注意，本课程采用包含端点的 Critical Points 定义；有些教材只把驻点与奇异点称为 critical points，并另列端点。做本课程题目时应遵守当前约定。

驻点与奇异点首先必须是定义域中的内部点。比如 $f(x)=1/x$ 的 $x=0$ 不在定义域中，因此不是奇异点。一个开区间的端点虽然是边界，却不能成为函数取得最值的位置，因为在那里没有函数值。

## Discovering the necessary condition

假设 $f$ 的全局最大值在内部点 $c$ 取得。我们甚至还不需要看它的图像，仅仅从最大值定义就能得到

$$f(x)-f(c)\leq0\qquad(x\in I).$$

这是关于高度的信息，而我们的目标是关于斜率的信息。将高度差除以水平距离：

$$\frac{f(x)-f(c)}{x-c}.$$

关键恰恰出现在分母的符号上：

当 $x<c$ 时，分母为负，商必须非负；当 $x>c$ 时，分母为正，商必须非正。

| Approach | Numerator | Denominator | Difference quotient |
|---|---|---|---|
| $x\to c^-$ | $\leq0$ | $<0$ | $\geq0$ |
| $x\to c^+$ | $\leq0$ | $>0$ | $\leq0$ |

若导数存在，这两种方向必须趋向同一个有限数。它既不能小于零，又不能大于零，唯一可能就是零。

这个推导没有假设最大点两侧的曲线一定先升后降。曲线可以有任意复杂的波动，只要它始终不超过 $f(c)$，结论便成立。

## Theorem — Critical Point Theorem

Let $f$ be defined on an interval $I$ and let $c\in I$. If $f(c)$ is a global maximum or a global minimum of $f$ on $I$, then $c$ is a critical point of $f$ on $I$.

That is, $c$ is an endpoint, a stationary point, or a singular point.

**Proof.** If $c$ is an endpoint or $f'(c)$ does not exist at an interior point, the conclusion follows directly from the definition. Otherwise, $c$ is interior and $f'(c)$ exists.

Suppose first that $f(c)$ is the maximum value. For sufficiently small $h\ne0$, $c+h\in I$, and

$$f(c+h)-f(c)\leq0.$$

Consequently,

$$\begin{aligned}
\frac{f(c+h)-f(c)}h&\geq0 &&(h<0),\\
\frac{f(c+h)-f(c)}h&\leq0 &&(h>0).
\end{aligned}$$

Taking the left-hand and right-hand limits and using the existence of $f'(c)$ gives

$$f'(c)\geq0,\qquad f'(c)\leq0.$$

Hence $f'(c)=0$. If $f(c)$ is the minimum value, the two inequalities are reversed, again yielding $f'(c)=0$. Therefore $c$ is stationary. $\square$

这条定理与前面的 Max-Min Existence Theorem 有不同的条件。它并不要求 $I$ 是闭区间，也不要求 $f$ 在整个区间连续：只要某个全局最值已经被取得，就能对取得的位置进行分类。

实际上，上面的证明只用到了 $c$ 附近的比较，所以未来学习 Local Extrema 时，完全相同的思想仍然适用。

## How to locate the candidates

讲义例子：在 $[-1/2,2]$ 上寻找 $f(x)=-2x^3+3x^2$ 的所有 critical points。

首先两个端点 $-1/2$ 和 $2$ 都是候选点，无须检验导数。由于 $f$ 是多项式，内部不存在奇异点。寻找驻点：

$$f'(x)=-6x^2+6x=6x(1-x).$$

令 $f'(x)=0$ 得到 $x=0,1$，两者均位于区间内部。

所以完整候选集合为

$$C=\left\{-\frac12,0,1,2\right\}.$$

若把定义域改为 $[1/2,2]$，驻点 $0$ 就应被排除，并且左端点也改变了；这再次说明临界点取决于函数和所研究的区间，而非仅由代数公式决定。

现在换成 $g(x)=x^{2/3}$，区间为 $[-1,2]$。对 $x\ne0$，

$$g'(x)=\frac{2}{3\sqrt[3]x}.$$

导数不会等于零。如果只解 $g'(x)=0$，就会错过最重要的位置 $x=0$。

要严格判断它是不是奇异点，可以回到导数定义：

$$\frac{g(h)-g(0)}h=\frac{|h|^{2/3}}h=\begin{cases}h^{-1/3},&h>0,\\-(-h)^{-1/3},&h<0.\end{cases}$$

两侧分别趋向正无穷和负无穷，有限导数不存在。因为 $g(0)=0$ 确实有定义，所以 $0$ 是奇异点。完整候选集合为 $\{-1,0,2\}$。

## The logical direction matters

Critical Point Theorem 的结构是

$$\text{Extreme value attained at }c\ \Longrightarrow\ c\text{ is critical}.$$

可不可以反过来？观察 $p(x)=x^3$。它满足 $p'(0)=0$，但在 $0$ 左边有负值，右边有正值，所以 $p(0)=0$ 既不是最大值也不是最小值，甚至不是局部极值。

奇异点也可能不是极值点：$q(x)=\sqrt[3]x$ 在 $0$ 的差商是 $|h|^{-2/3}$，趋于正无穷而非有限导数；但 $q$ 从负值经过零到正值，仍然严格增加。

端点也未必是全局最值的位置。例如 $\sin x$ 在 $[0,2\pi]$ 两端均取 $0$，而内部能够取到 $1$ 与 $-1$。

因此三类候选点都可能失败。定理给出的只是 Necessary Condition（必要条件），它允许我们排除所有非临界点，却不能保证留下的点一定是最值。

甚至候选点也未必有限：常值函数在整个内部区间上导数都为零，每个点都是驻点。实际计算中，要根据函数结构进一步判断，而不是机械地期待一张有限表格。

**临界点定理真正节省的工作，不是替我们选出最好的点，而是严格说明哪些点根本不必考虑。**
