<!-- node_id: mth026-one-sided-limits -->
MTH026 / Limits and Continuity

# One-Sided Limits

## 单侧极限

**即使接近的是同一个位置，从不同方向观察，结果也未必趋向同一个值。**

在一个假设的网店促销中，订单原价不足 100 元时照原价付款，达到 100 元时立减 20 元。先忽略分币限制，把原价看成可以连续变化的实数。

原价是 99.99 元时，应付 99.99 元；原价是 100.01 元时，应付 80.01 元。两个原价只差 0.02 元，应付金额却相差近 20 元。

若原价越来越接近 100 元，从不足 100 元的一侧观察，应付金额趋近 100 元；从超过 100 元的一侧观察，应付金额趋近 80 元。为什么逼近的是同一个原价，结果却有两种不同的趋势？

为了隔离这个现象中的数学结构，先考虑一个更简单的函数

$$f(x)=\frac{x}{|x|},\qquad x\ne0.$$

当 $x$ 为负数时，$|x|=-x$，因此 $f(x)=-1$；当 $x$ 为正数时，$|x|=x$，因此 $f(x)=1$。

```text
 y
 1                    ○══════════════
 0  ──────────────────┼──────────────→ x
−1  ══════════════════○
                      0
```

无论从哪一侧接近原点，函数值其实都十分稳定。问题在于，两个方向稳定在不同的数值上。

如果我们仅仅说「极限不存在」，就会丢掉函数在每一侧都表现出确定趋势的信息。Single-sided approach 的作用正是保留这些信息。

## Definition — Left-Hand and Right-Hand Limits

**Definition — Left-Hand Limit**

We write

$$\lim_{x\to c^-}f(x)=L$$

if $f(x)$ approaches $L$ as $x$ approaches $c$ through values strictly less than $c$.

**Definition — Right-Hand Limit**

We write

$$\lim_{x\to c^+}f(x)=L$$

if $f(x)$ approaches $L$ as $x$ approaches $c$ through values strictly greater than $c$.

符号 $c^-$ 与 $c^+$ 描述的是输入 $x$ 的位置，而不是输出 $f(x)$ 的正负，也不是输出正在从上方还是下方逼近极限值。

例如，考察 $f(x)=-x$ 在 $c=0$ 附近的行为：

| Approach | $x$ | $f(x)$ |
|---|---:|---:|
| Left | −0.01 | 0.01 |
| Right | 0.01 | −0.01 |

从左侧逼近时，输出反而为正；从右侧逼近时，输出反而为负。但两个方向的输出都趋近于 0。

用正数 $h$ 表示与目标位置的距离，可以更清楚地写出两种方向：

$$\lim_{x\to c^-}f(x)=\lim_{h\to0^+}f(c-h),$$

$$\lim_{x\to c^+}f(x)=\lim_{h\to0^+}f(c+h).$$

这样，我们可以始终令 $h>0$，只通过加减号区分逼近方向。

## How Two Local Statements Become One

为什么判断双侧极限时，需要同时检查左右两个方向？

在 Concept of a Limit 中，极限要求：任何足够接近 $c$、但不等于 $c$ 的输入，都应使输出接近同一个 $L$。

现在将这些输入分为两类：

$$x<c\qquad\text{or}\qquad x>c.$$

没有第三种可能，因为 $x=c$ 被排除在极限考察之外。因此，只要两个类别中的所有足够接近的输入都能满足相同的要求，整个去心邻域就能满足这一要求。

**Theorem — One-Sided Limit Criterion**

Suppose $f$ is defined on a punctured neighborhood of $c$. Then the finite two-sided limit exists and equals $L$ if and only if both one-sided limits exist and equal $L$:

$$\boxed{\lim_{x\to c}f(x)=L\iff\lim_{x\to c^-}f(x)=\lim_{x\to c^+}f(x)=L.}$$

### Proof — Constructing a Common Neighborhood

若双侧极限为 $L$，则对于任意 $\varepsilon>0$，存在一个 $\delta>0$，使得

$$0<|x-c|<\delta\implies |f(x)-L|<\varepsilon.$$

特别地，该条件对 $c-\delta<x<c$ 与 $c<x<c+\delta$ 分别成立，所以两个单侧极限均为 $L$。

反过来，假设两个单侧极限都是 $L$。

对任意给定的 $\varepsilon>0$，左侧极限提供一个距离 $\delta_->0$，满足

$$c-\delta_-<x<c\implies |f(x)-L|<\varepsilon.$$

右侧极限也提供一个距离 $\delta_+>0$，满足

$$c<x<c+\delta_+\implies |f(x)-L|<\varepsilon.$$

但左右两边允许的距离不一定相同。为了同时保证两侧，我们选择较短的那一个：

$$\boxed{\delta=\min\{\delta_-,\delta_+\}.}$$

```text
左侧允许区间      c                      右侧允许区间
      ○═══════════○══════════════════════════○
       c−δ₋       c                           c+δ₊
      ○═══════════○═══════════○
             两侧共同可用的距离 δ
```

于是，若 $0<|x-c|<\delta$，则不论 $x<c$ 还是 $x>c$，都满足对应的单侧条件，因而 $|f(x)-L|<\varepsilon$。

由极限定义，双侧极限为 $L$。$\square$

这个证明解释了一个重要细节：左右两边接近极限的速度可以完全不同，只要它们的最终目标相同，就可以通过选择一个共同的足够小的邻域将两者统一起来。

## Reading Piecewise Functions at a Boundary

分段函数特别适合用单侧极限研究，因为不同方向可能遵循不同的计算规则。

考虑

$$f(x)=\begin{cases}-x^2+4,&x\le-1,\\-3x,&x>-1.\end{cases}$$

我们想求 $\lim_{x\to-1}f(x)$。

从左侧靠近 −1 的输入都使用第一条规则，因此

$$\lim_{x\to-1^-}f(x)=\lim_{x\to-1^-}(-x^2+4)=3.$$

从右侧靠近 −1 的输入都使用第二条规则，因此

$$\lim_{x\to-1^+}f(x)=\lim_{x\to-1^+}(-3x)=3.$$

左右极限相同，故

$$\boxed{\lim_{x\to-1}f(x)=3.}$$

注意第一条规则是否包含 $x=-1$，对左极限的计算没有影响。真正重要的是 −1 左边那些点遵循什么规则。

我们可以将函数值在 −1 处改成 10，两侧极限仍然为 3。稍后学习 Continuity 时，才需要进一步要求函数值与极限相同。

## When the Same Formula Behaves Differently on Each Side

即使没有显式的分段定义，某些表达式也会随逼近方向而改变。

例如

$$g(x)=\frac{|x-2|}{x-2},\qquad x\ne2.$$

从左侧逼近 2 时，$x-2<0$，故

$$\frac{|x-2|}{x-2}=\frac{-(x-2)}{x-2}=-1.$$

从右侧逼近时，$x-2>0$，故

$$\frac{|x-2|}{x-2}=1.$$

因此

$$\lim_{x\to2^-}g(x)=-1,\qquad \lim_{x\to2^+}g(x)=1,$$

双侧极限不存在。

有一个容易忽略的区别：绝对值本身只要求结果非负，但在对绝对值表达式进行代数化简时，我们必须知道内部量的符号。这种符号信息往往恰好由逼近方向提供。

## Matching Two Sides by Design

设

$$F(x)=\begin{cases}a(x-1)+2,&x<2,\\100,&x=2,\\x^2-b,&x>2.\end{cases}$$

我们希望 $\lim_{x\to2}F(x)=5$。怎样选择 $a,b$？

这个问题无需关心孤立的函数值 100。只需保证两条分支都趋近 5：

$$\begin{aligned}
\lim_{x\to2^-}F(x)&=a+2=5,\\
\lim_{x\to2^+}F(x)&=4-b=5.
\end{aligned}$$

因此 $a=3$、$b=-1$。

验证：第一条规则变为 $3x-1$，在 2 附近趋向 5；第三条规则变为 $x^2+1$，同样趋向 5。因此双侧极限确实为 5，虽然 $F(2)=100$。

如果再要求 $F$ 在 2 连续，才需要将这个孤立函数值改为 5。

这揭示了分段函数设计中的两层约束：先让两侧的趋势相互匹配，再决定交界点本身如何取值。

## When Only One Direction Is Available

考察 $f(x)=\sqrt x$ 的自然定义域 $[0,\infty)$。

在 $x=0$ 左边没有实数范围内的函数值，但在右边可以无限接近 0。因此

$$\lim_{x\to0^+}\sqrt x=0.$$

在课程的双侧邻域约定下，不讨论一个并不存在的左侧逼近过程；此处应写明右极限。更一般的相对于定义域的极限定义也可以将这个端点极限记为 $\lim_{x\to0,\,x\in[0,\infty)}\sqrt x=0$。两种约定的差别来自允许输入怎样接近，而不是计算出了两个不同的数。

这也与跳跃不同：跳跃的两个方向都有合法输入，却趋向不同的值；端点只允许其中一个方向。

此外，单侧极限也未必存在。例如 $\sin(1/x)$ 在 0 的右侧仍然无限振荡。不能因为限定了方向，就保证所有输出存在一个确定目标。

---

单侧极限提供了一种拆解局部行为的方法。双侧极限要求所有允许的方向给出一致结果，而左右极限让我们能够先分别理解每个方向，最终判断这些结果是否能够合并。

在后续的 Infinite Limits、Continuity 和 Differentiability 中，这种思路将反复出现：一个位置上的全局部性质，有时必须由不同方向上的行为共同决定。

<!-- Course alignment: MTH026_Public_Slides_2026-2.pdf, PDF pp. 18–19, 38. Common-neighborhood proof and relative-domain clarification are pedagogical expansions. -->
