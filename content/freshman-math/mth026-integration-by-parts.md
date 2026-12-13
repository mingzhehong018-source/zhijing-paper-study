# Integration by Parts

分部积分法 · MTH026 / Integration

Node ID: `mth026-integration-by-parts`

**Integration by Parts 的力量，不在于直接算出两个函数乘积的积分，而在于把一个难积分换成一个可能更容易的积分。**

在计算 $\int xe^{2x}\,dx$ 时，我们遇到了一个与之前不同的困难。

如果只有 $x$，可以使用 Power Rule；如果只有 $e^{2x}$，可以使用 Exponential Rule。现在两种熟悉的函数乘在了一起，却没有一条基本积分公式能够直接处理它们。

尝试把两个原函数相乘：

$$\frac{x^2}{2}\cdot\frac{e^{2x}}2.$$

对这个结果求导，会得到 $xe^{2x}/2+x^2e^{2x}/2$，而不是 $xe^{2x}$。乘积的求导会产生两项，而不是一项。这正是困难的来源，也恰好是解决问题的线索。

## Reverse the Product Rule

回顾 Product Rule：

$$(uv)'=u'v+uv'.$$

如果我们希望计算的是 $uv'$ 的积分，就把它单独留在等式的一侧：

$$uv'=(uv)'-u'v.$$

对两边积分：

$$\int uv'\,dx=uv-\int u'v\,dx.$$

这里出现了一个很值得注意的交换：原来的被积函数是 $u$ 乘以 $v'$，新被积函数是 $u'$ 乘以 $v$。我们没有消除乘积，而是把求导从一个因子转移给了另一个因子。

**Theorem — Integration by Parts**

Let $u$ and $v$ be continuously differentiable functions on an interval $I$. Then, with $du=u'(x)\,dx$ and $dv=v'(x)\,dx$,

$$\boxed{\int u\,dv=uv-\int v\,du.}$$

Here, the indefinite-integral identity is understood up to an additive constant.

上面的连续可微条件足以保证各项原函数存在。实际运算时，我们选取一个具体的 $v$，最后统一添加积分常数。

从 $\int u\,dv$ 到 $\int v\,du$，并不是每次都能让问题变简单。因此真正需要思考的是：**哪个因子在求导之后会变得更容易处理，哪个因子可以顺利积分？**

## Two Choices, Two Very Different Results

回到最初的积分 $\int xe^{2x}\,dx$。

$x$ 求导之后变成 1；$e^{2x}$ 的原函数仍然是指数函数，只改变了一个常数倍。于是选择

$$\begin{array}{ll}
u=x,&dv=e^{2x}\,dx,\\
du=dx,&v=\tfrac12e^{2x}.
\end{array}$$

代入分部积分公式：

$$\begin{aligned}
\int xe^{2x}\,dx
&=\frac12 xe^{2x}-\frac12\int e^{2x}\,dx\\
&=\boxed{\frac12xe^{2x}-\frac14e^{2x}+C.}
\end{aligned}$$

现在反过来选择 $u=e^{2x}$，$dv=x\,dx$。此时 $du=2e^{2x}\,dx$，$v=x^2/2$，所以

$$\int xe^{2x}\,dx=\frac{x^2e^{2x}}2-\int x^2e^{2x}\,dx.$$

这仍是正确的等式，但新的积分反而多了一次幂。两种选择的差别不在于数学是否正确，而在于问题是否朝着可计算的方向发展。

| 原因 | 第一种选择 | 第二种选择 |
|---|---|---|
| Polynomial 的变化 | $x\to1$ | $x\to x^2/2$ |
| Exponential 的变化 | 积分后保持指数结构 | 求导后保持指数结构 |
| 剩余积分 | $\frac12\int e^{2x}dx$ | $\int x^2e^{2x}dx$ |

## Choosing u and dv — LIPET

讲义给出 LIPET 作为选择 $u$ 的经验规则：

| Priority | Function type | Example |
|---|---|---|
| L | Logarithmic | $\ln x$ |
| I | Inverse Trigonometric | $\arcsin x$ |
| P | Power (Polynomial) | $x^2$ |
| E | Exponential | $e^x$ |
| T | Trigonometric | $\cos x$ |

一般选择排列较靠前的因子为 $u$，其余部分连同 $dx$ 作为 $dv$。讲义也列出 Inverse Trigonometric、Logarithmic、Power、Trigonometric、Exponential 的另一种经验排序；不同排序有时同样有效。

为什么对数函数和反三角函数靠前？它们的导数往往消去原来的函数类型。例如 $(\ln x)'=1/x$、$(\arcsin x)'=1/\sqrt{1-x^2}$。多项式的导数会降低次数。指数函数、正弦和余弦则通常容易积分，并且保持熟悉的结构。

但 LIPET 不是 Theorem。若按照排序选择后 $dv$ 难以积分，或者 $v\,du$ 更复杂，就应重新判断。例如 $\int xe^{x^2}dx$ 虽然也包含幂与指数的乘积，却应优先识别 $d(x^2)=2x\,dx$，用 Substitution 直接得到 $e^{x^2}/2+C$。

## Example — A Product with a Trigonometric Function

求 $\int x\cos x\,dx$。

选择 $u=x$，$dv=\cos x\,dx$；则 $du=dx$，$v=\sin x$。

$$\begin{aligned}
\int x\cos x\,dx
&=x\sin x-\int\sin x\,dx\\
&=x\sin x+\cos x+C.
\end{aligned}$$

最后一个加号值得检查：分部积分公式自带一个减号，而 $\sin x$ 的原函数又是 $-\cos x$，两个负号相消。

验证：

$$\frac{d}{dx}(x\sin x+\cos x)=\sin x+x\cos x-\sin x=x\cos x.$$

## The Hidden Factor of 1

分部积分并不要求原式看起来像两个函数的乘积。考虑 $\int\ln x\,dx$，$x>0$。

单独的 $\ln x$ 不在基本积分公式中，但它求导后变成 $1/x$。怎样才能把这个有用的导数引入积分？可以把 $\ln x$ 写成 $\ln x\cdot1$。

取 $u=\ln x$，$dv=dx$，则 $du=dx/x$，$v=x$。

$$\begin{aligned}
\int\ln x\,dx
&=x\ln x-\int x\cdot\frac1x\,dx\\
&=\boxed{x\ln x-x+C.}
\end{aligned}$$

原函数中出现的 $-x$ 正好抵消 $x\ln x$ 求导时产生的额外常数 1。

同样的构造可以处理反三角函数。求 $\int\arcsin x\,dx$，在 $-1<x<1$ 上取 $u=\arcsin x$，$dv=dx$，得到

$$\begin{aligned}
\int\arcsin x\,dx
&=x\arcsin x-\int\frac{x}{\sqrt{1-x^2}}\,dx.
\end{aligned}$$

剩下的积分只需换元 $w=1-x^2$，$dw=-2x\,dx$：

$$\int\frac{x}{\sqrt{1-x^2}}\,dx=-\frac12\int w^{-1/2}dw=-\sqrt{1-x^2}+C.$$

因此

$$\boxed{\int\arcsin x\,dx=x\arcsin x+\sqrt{1-x^2}+C.}$$

再考虑 $\arctan x$：

$$\begin{aligned}
\int\arctan x\,dx
&=x\arctan x-\int\frac{x}{1+x^2}\,dx\\
&=\boxed{x\arctan x-\frac12\ln(1+x^2)+C.}
\end{aligned}$$

这里 $1+x^2>0$，不需要在对数内添加绝对值。两个反三角公式都可以直接求导验证：额外出现的 $x/\sqrt{1-x^2}$ 或 $x/(1+x^2)$ 正好与第二项的导数抵消。

## Definite Integration by Parts

将 Product Rule 在 $[a,b]$ 上积分，由 Second Fundamental Theorem of Calculus 得到

$$\int_a^b(uv)'\,dx=[uv]_a^b.$$

**Theorem — Integration by Parts for Definite Integrals**

If $u,v\in C^1([a,b])$, then

$$\boxed{\int_a^b uv'\,dx=[uv]_a^b-\int_a^b vu'\,dx.}$$

边界项 $[uv]_a^b=u(b)v(b)-u(a)v(a)$ 是一个数值，不是一个尚未代入上下限的函数。两个积分与边界项必须使用一致的区间。

例如，求 $\int_1^2\ln x\,dx$：

$$\begin{aligned}
\int_1^2\ln x\,dx
&=[x\ln x]_1^2-\int_1^2 1\,dx\\
&=2\ln2-1.
\end{aligned}$$

还有一个几何上的解释。$y=\ln x$ 在 $[1,2]$ 上递增。边长分别为 $2$ 和 $\ln2$ 的矩形，可分成曲线下方的面积和曲线左侧的面积；后一部分为 $\int_0^{\ln2}e^y\,dy=1$。因此曲线下方的面积恰好是 $2\ln2-1$。分部积分公式在这里描述的是同一块矩形如何被两种积分分割。

## What Happened to the Constant?

在选择 $v$ 时，我们通常只取一个原函数。例如 $dv=\cos x\,dx$ 时取 $v=\sin x$，不写 $+K$。

若改用 $v+K$，分部积分公式的右侧额外出现

$$Ku-\int K u'\,dx,$$

它等于一个常数，最终被统一吸收到 $C$ 中。定积分中额外项则严格相消：$K[u]_a^b-K\int_a^b u'\,dx=0$。

所以中途不写积分常数不是忘记它，而是选择一个代表性的原函数来计算。

## The Relationship Between the Integration Rules

Linearity 对应求导的 Linear Rule；Substitution 对应 Chain Rule；Integration by Parts 对应 Product Rule。但这不意味着积分存在直接的乘积或商法则。分部积分提供的是一个新积分与原积分之间的恒等关系，不是对任何乘积都能直接给出答案的公式。

在后续的 Repeated and Cyclic Integration by Parts 中，我们会看到，即便一次分部之后没有直接获得基本积分，这个关系仍然可能成为解决问题的关键。
