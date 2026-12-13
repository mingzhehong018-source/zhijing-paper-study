# Substitution for Definite Integrals

定积分换元法 · MTH026 / Integration

Node ID: `mth026-definite-substitution`

假设你沿一条路记录每个位置的某种密度，后来改用另一套距离坐标。原来的起点和终点也必须在新坐标中重新标记；否则计算的就不再是同一段路。

当我们将

$$\int_0^1\frac{x+1}{(x^2+2x+6)^2}\,dx$$

中的 $x^2+2x+6$ 换成 $u$，分母立即变成简单的 $u^2$。

但这里有一个看似不起眼的问题：原来积分的范围是 0 到 1。换元以后，我们是否仍然应该从 0 积分到 1？

如果把 $u$ 看成一个纯粹替代复杂表达式的字母，似乎可以保留上下限。然而，$x=0$ 对应的 $u$ 实际上是 6，$x=1$ 对应的是 9。新的积分不是在原来的数轴上计算同一段长度，而是在另一套变量坐标中描述同一个累积过程。

**换元不只是改变公式的写法，它还改变了我们衡量区间的方式。**

## Three Changes, One Integral

在不定积分换元法中，我们已经利用 Chain Rule 的逆向结构：当 $u=g(x)$ 时，$du=g'(x)\,dx$。

现在多了两个端点。当 $x$ 走过区间 $[a,b]$，相应的 $u$ 从 $g(a)$ 变化至 $g(b)$。这两个数不一定等于原来的 $a,b$，甚至不一定按从小到大的顺序排列。

**Theorem — Substitution Rule for Definite Integrals**

Let $g$ have a continuous derivative on $[a,b]$, and let $f$ be continuous on the range of $g$ on $[a,b]$. Then

$$\boxed{\int_a^b f(g(x))g'(x)\,dx=\int_{g(a)}^{g(b)}f(u)\,du.}$$

The integral on the right is oriented: if $g(b)<g(a)$, its limits remain in that order.

三个对象必须协同改变：

| Original integral | Transformed integral |
| --- | --- |
| Integrand: $f(g(x))$ | $f(u)$ |
| Differential: $g'(x)\,dx$ | $du$ |
| Limits: $x=a,b$ | $u=g(a),g(b)$ |

### Proof — Why Are the Endpoints Enough?

因为 $f$ 在 $g$ 的值域上连续，根据 First Fundamental Theorem of Calculus，存在原函数 $F$ 满足 $F'=f$。由 Chain Rule，

$$\frac{d}{dx}F(g(x))=f(g(x))g'(x).$$

再利用 Second Fundamental Theorem of Calculus：

$$\begin{aligned}\int_a^b f(g(x))g'(x)\,dx&=[F(g(x))]_a^b\\&=F(g(b))-F(g(a))\\&=[F(u)]_{g(a)}^{g(b)}\\&=\int_{g(a)}^{g(b)}f(u)\,du.\end{aligned}$$

这就证明了换元定理。$\square$

证明值得注意的地方是：我们没有要求能够解出 $x=g^{-1}(u)$，也没有要求 $g$ 单调。只要 integrand 具有所要求的复合函数和导数结构，就可以使用该公式。稍后会看到为什么。

## Example — The Limits Travel with the Variable

回到开头的积分。选择

$$u=x^2+2x+6,\qquad du=2(x+1)\,dx.$$

因为 integrand 中只有 $(x+1)\,dx$，需要补偿系数：

$$(x+1)\,dx=\frac12du.$$

再记录端点的对应关系：

```text
x:     0  ---------------------->  1
       |                            |
       v                            v
u:     6  ---------------------->  9
```

因此

$$\begin{aligned}I&=\int_0^1\frac{x+1}{(x^2+2x+6)^2}\,dx\\&=\frac12\int_6^9u^{-2}\,du\\&=\left[-\frac1{2u}\right]_6^9\\&=-\frac1{18}+\frac1{12}\\&=\boxed{\frac1{36}}.\end{aligned}$$

注意，最后的答案是一个确定的数值。既然已经使用 $u$ 的上下限，便不需要换回 $x$，也不需要添加积分常数 $C$。

如果使用不定积分换元法，也完全可以先得到

$$-\frac1{2(x^2+2x+6)}+C,$$

然后再代入原来的 $x$ 上下限 0 和 1。两条路径都正确，但不能把其中一条路径的变量和另一条路径的上下限混用。

## What Happens When the New Variable Moves Backwards?

考虑

$$I=\int_0^{\pi/2}\sin x\cos^2x\,dx.$$

这里选择 $u=\cos x$，因为 $du=-\sin x\,dx$。

当 $x$ 从 0 增加到 $\pi/2$ 时，$u$ 从 1 **减少**到 0：

$$I=-\int_1^0u^2\,du=\int_0^1u^2\,du=\boxed{\frac13}.$$

我们没有手动把新上限改成较大的数，也没有为保持正面积而随意给微分加绝对值。两个负号的来源不同：一个来自 $du=-\sin x\,dx$，另一个来自积分方向反转。

可以通过符号快速检查答案。原 integrand 在整个区间上非负，因此结果不能为负数。这种检查不能代替推导，却能帮助发现符号错误。

## Does Substitution Require a One-to-One Function?

这是定积分换元比坐标变换的直观解释更深的一处。

考虑

$$I=\int_{-1}^2 2x e^{x^2}\,dx.$$

令 $u=x^2$。原来的 $x$ 从 $-1$ 到 2，而新的 $u$ 先从 1 减少到 0，再从 0 增加到 4。

```text
x:      -1 --------- 0 --------- 2
          \          |          /
u:         1 ------> 0 ------> 4
           backward     forward
```

$g(x)=x^2$ 在整个区间上不是 one-to-one，但它满足定理的假设，所以仍然可以直接写出

$$I=\int_1^4 e^u\,du=e^4-e.$$

如果不放心，可以把原积分在 0 处分开：

$$\begin{aligned}I&=\int_{-1}^0 2xe^{x^2}\,dx+\int_0^2 2xe^{x^2}\,dx\\&=\int_1^0e^u\,du+\int_0^4e^u\,du\\&=\int_1^4e^u\,du.\end{aligned}$$

中间重复经过的 $u$ 区间 $[0,1]$，一次反向经过，一次正向经过，贡献相互抵消。这正是有向累积的特点。

但是，如果改为

$$\int_{-1}^2 |2x|e^{x^2}\,dx,$$

负半轴的贡献不再为负，两段需要分别计算，答案成为 $(e-1)+(e^4-1)$，而非 $e^4-e$。

因此，“只换上下限”并不是普遍适用于任何 integrand 的技巧。其根本条件是匹配 $f(g(x))g'(x)$ 的结构。如果反过来采用 $x=\phi(u)$ 并借助反函数改写一个任意积分，就必须确保选取了正确的单调分支并处理全部区间。

## Recognizing a Substitution in Different Forms

### Square roots

求

$$\int_{\pi^2/9}^{\pi^2/4}\frac{\cos\sqrt x}{\sqrt x}\,dx.$$

根号既出现在余弦内部，又出现在分母。这提示我们选择 $u=\sqrt x$。

由于积分区间在正半轴，$x=u^2$ 且 $u>0$，于是 $dx=2u\,du$。端点分别是 $u=\pi/3,\pi/2$。

$$\begin{aligned}I&=\int_{\pi/3}^{\pi/2}\frac{\cos u}{u}\cdot 2u\,du\\&=2[\sin u]_{\pi/3}^{\pi/2}\\&=2\left(1-\frac{\sqrt3}{2}\right)\\&=\boxed{2-\sqrt3}.\end{aligned}$$

也可以从 $du=\frac1{2\sqrt x}dx$ 出发，结果一致。选择哪种微分写法，取决于哪一种能更清楚地消去原变量。

### An integrand that vanishes at an endpoint

求

$$\int_2^5 t\sqrt{t^2-4}\,dt.$$

令 $u=t^2-4$，则 $du=2t\,dt$。两个端点映射为 0 和 21。

$$\begin{aligned}I&=\frac12\int_0^{21}\sqrt u\,du\\&=\left[\frac13u^{3/2}\right]_0^{21}\\&=\boxed{7\sqrt{21}}.\end{aligned}$$

$\sqrt u$ 在 0 处连续，这已经满足换元定理的条件；并不要求外层函数在每个点都可微。我们使用的是 $f$ 的连续性和原函数的可微性。

## Two Equally Valid Routes

以

$$J=\int_0^{\pi/4}\sin^3(2x)\cos(2x)\,dx$$

为例，令 $u=\sin(2x)$，则 $du=2\cos(2x)\,dx$。

**Route A — Change the limits immediately.**

$$J=\frac12\int_0^1u^3\,du=\frac18.$$

**Route B — Find an antiderivative in the original variable.**

$$\int\sin^3(2x)\cos(2x)\,dx=\frac{u^4}{8}+C=\frac{\sin^4(2x)}8+C.$$

再使用原上下限：

$$J=\left[\frac{\sin^4(2x)}8\right]_0^{\pi/4}=\frac18.$$

两者的区别只在什么时候处理端点。如果中途写下 $[u^4/8]_0^{\pi/4}$，就把两个不同坐标中的端点混在了一起。

## Choosing the New Variable

换元的目的不是尽可能找一个复杂的表达式，而是减少剩余的结构。

例如

$$\int_1^e\frac{(\ln x)^4}{x}\,dx.$$

选择 $u=\ln x$ 后，$du=dx/x$，而 $u$ 的区间为 $[0,1]$，整个被积表达式变成 $u^4\,du$：

$$\int_1^e\frac{(\ln x)^4}{x}\,dx=\int_0^1u^4\,du=\frac15.$$

若只看到四次幂而令 $u=x^4$，原来的对数并不会自然消失，反而会引入新的表达式。一个好换元应该让被积函数和微分一起简化。

线性变换也是如此。对于

$$\int_0^2\frac{dx}{4+x^2},$$

将 $u=x/2$、$dx=2du$ 以及 $4+x^2=4(1+u^2)$ 一起代入，得到

$$\frac12\int_0^1\frac{du}{1+u^2}=\frac12[\arctan u]_0^1=\boxed{\frac\pi8}.$$

这个过程也说明：即使原式没有明显写出内部函数的导数，常数因子仍可以通过调整系数处理。

最终检查一个换元是否完成，不是看有没有写出 $u=$，而是看新的 integral 是否只含一种积分变量、是否具有正确的微分因子、是否使用与变量匹配的端点。

定积分的数值没有改变。改变的是描述同一个累积量的坐标。
