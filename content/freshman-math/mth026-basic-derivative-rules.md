<!-- node_id: mth026-basic-derivative-rules -->
# Basic Derivative Rules and Linearity

基本求导与线性性 · MTH026 / §3.3

**如果一个复杂函数是由若干简单函数相加而成的，我们可以先理解每个组成部分的变化，再把这些变化重新组合起来。**

假设我们要计算

$$f'(x),\qquad f(x)=3x^5-2x^3+7x-10.$$

按照 Derivative 的定义，完全可以从 $f(x+h)-f(x)$ 开始，展开两个高次幂，整理整个表达式，再取极限。

但如果下一个函数的最高次数变成一百，我们是否还要重新展开一次？

真正值得研究的不是如何把这一次计算做得更快，而是能不能从定义出发，找到一种适用于所有多项式的计算方式。它需要解决两个问题：一个单独的幂函数怎样求导？不同函数组合起来之后，导数之间又存在什么关系？

## The Simplest Building Blocks

先从两种最简单的函数出发。

**Theorem — Constant Function Rule**

If $f(x)=k$ for some constant $k\in\mathbb R$, then

$$\boxed{f'(x)=0.}$$

**Proof.** By the definition of the derivative,

$$f'(x)=\lim_{h\to0}\frac{k-k}{h}=0.\qquad\square$$

常数函数无论取什么高度，其图像始终是一条水平直线。导数记录变化而非高度，所以所有常数函数的导数都相同。

**Theorem — Identity Function Rule**

If $f(x)=x$, then

$$\boxed{f'(x)=1.}$$

**Proof.**

$$f'(x)=\lim_{h\to0}\frac{(x+h)-x}{h}=1.\qquad\square$$

Identity Function（恒等函数）不改变输入，输入增加多少，输出就增加多少。因此它的变化率恒为 $1$。

这两个结果已经给出了求导运算的两个基本行为：它消去不变的部分，保留输入本身的单位变化率。

## Discovering the Power Rule

接下来研究 $f(x)=x^n$，其中 $n$ 是正整数。

为了理解导数中的系数 $n$ 到底从何而来，暂时不要背诵公式。把 $x^n$ 看成 $n$ 个相同因子的乘积：

$$x^n=\underbrace{x\cdot x\cdots x}_{n\text{ factors}}.$$

当 $x$ 增加 $h$，每一个因子都变成了 $x+h$。例如在 $n=3$ 时，

$$\begin{aligned}
(x+h)^3&=(x+h)(x+h)(x+h)\\
&=x^3+3x^2h+3xh^2+h^3.
\end{aligned}$$

观察系数 $3$：它来自三个不同位置都可以贡献一次 $h$。

$$\underbrace{h\cdot x\cdot x}_{\text{first factor}}+\underbrace{x\cdot h\cdot x}_{\text{second factor}}+\underbrace{x\cdot x\cdot h}_{\text{third factor}}=3x^2h.$$

而同时选择两个或三个 $h$，得到的都是 $h^2$ 或 $h^3$ 的项。计算导数时，先除以 $h$，然后取 $h\to0$ 的极限，这些高次项都会消失。

对于一般的 $n$，恰好选择一次 $h$ 有 $n$ 种可能，每一种贡献 $x^{n-1}h$。于是我们已经可以预见，最终保留下来的系数将是 $nx^{n-1}$。

这个系数不是偶然的代数巧合，而是在数：**有多少个因子能够各自贡献一次一阶变化？**

### Theorem — Power Rule for Positive Integers

For every positive integer $n$ and every $x\in\mathbb R$,

$$\boxed{\frac{d}{dx}x^n=nx^{n-1}.}$$

For $n=1$, the derivative is identically $1$, including at $x=0$.

**Proof.** The case $n=1$ follows from the Identity Function Rule. Let $n\ge2$. By the Binomial Theorem,

$$ (x+h)^n=x^n+nx^{n-1}h+\sum_{k=2}^{n}\binom nk x^{n-k}h^k.$$

这里零次幂表示常数多项式 $1$。

For $h\ne0$,

$$\frac{(x+h)^n-x^n}{h}=nx^{n-1}+\sum_{k=2}^{n}\binom nk x^{n-k}h^{k-1}.$$

Since $k-1\ge1$ for every term in the finite sum, each such term tends to zero as $h\to0$. Hence

$$\lim_{h\to0}\frac{(x+h)^n-x^n}{h}=nx^{n-1}.\qquad\square$$

例如，$D_x(x^{100})=100x^{99}$。我们无需再展开一百次方，因为刚才的证明已经同时覆盖了所有正整数幂。

## What About Negative and Fractional Powers?

负整数幂也能从定义直接推导。令 $m$ 为正整数，$x\ne0$，则

$$\begin{aligned}
D_x(x^{-m})&=\lim_{h\to0}\frac{1/(x+h)^m-1/x^m}{h}\\
&=\lim_{h\to0}\frac{-1}{(x+h)^mx^m}\cdot\frac{(x+h)^m-x^m}{h}\\
&=-\frac{mx^{m-1}}{x^{2m}}\\
&=-mx^{-m-1}.
\end{aligned}$$

其中 $h$ 取充分小的非零值，保证 $x+h\ne0$。第二个因子的极限已经由正整数幂的证明给出。

对于 $n=0$，函数 $x^0$ 若视为常数函数 $1$，导数恒为 $0$；不必在 $x=0$ 处使用含 $x^{-1}$ 的公式。

那么，指数不是整数时呢？例如 $f(x)=\sqrt{x}$。当 $x>0$ 时，

$$\begin{aligned}
f'(x)&=\lim_{h\to0}\frac{\sqrt{x+h}-\sqrt{x}}{h}\\
&=\lim_{h\to0}\frac{1}{\sqrt{x+h}+\sqrt{x}}\\
&=\frac{1}{2\sqrt{x}}\\
&=\frac12x^{-1/2}.
\end{aligned}$$

这次结果又符合 $rx^{r-1}$ 的形式。它提示我们，Power Rule 可能远不止适用于整数。

事实上，之后将利用 Exponential and Logarithmic Derivatives 证明：对任意实指数 $r$，在 $x>0$ 时有

$$D_x(x^r)=rx^{r-1}.$$

但在这里不能把二项式定理的有限展开直接应用于任意实数指数，也不能忽视定义域。$x^{-2}$ 在 $0$ 处没有定义；$\sqrt{x}$ 在 $0$ 处有定义，但其右差商 $1/\sqrt h$ 趋向正无穷，因而没有有限的右导数。

## Why Can We Differentiate a Sum Term by Term?

考虑两个可导函数 $f$ 与 $g$。当 $x$ 变成 $x+h$ 时，函数 $f+g$ 的变化量恰好等于两部分各自的变化量之和：

$$\begin{aligned}
&(f+g)(x+h)-(f+g)(x)\\
&=[f(x+h)-f(x)]+[g(x+h)-g(x)].
\end{aligned}$$

这不是近似关系，而是对每个允许的 $h$ 都成立的精确等式。因此我们可以将差商拆开，分别研究它们的极限。

**Theorem — Sum, Difference and Constant Multiple Rules**

If $f$ and $g$ are differentiable at $x$ and $a,b\in\mathbb R$ are constants, then $af+bg$ is differentiable at $x$ and

$$\boxed{D_x(af+bg)=aD_xf+bD_xg.}$$

**Proof.** By the definition of the derivative and the Limit Laws,

$$\begin{aligned}
D_x(af+bg)&=\lim_{h\to0}\frac{a[f(x+h)-f(x)]+b[g(x+h)-g(x)]}{h}\\
&=a\lim_{h\to0}\frac{f(x+h)-f(x)}h+b\lim_{h\to0}\frac{g(x+h)-g(x)}h\\
&=af'(x)+bg'(x).\qquad\square
\end{aligned}$$

取 $a=b=1$ 得到 Sum Rule；取 $a=1,b=-1$ 得到 Difference Rule；取 $b=0$ 得到 Constant Multiple Rule。

这三条公式不是互相独立的记忆负担，而是同一个数学性质的不同表现。

## Differentiation as a Linear Operator

**Definition — Operator and Linear Operator**

An operator is a mapping that assigns a mathematical object to another mathematical object. An operator $L$ between vector spaces is linear if, for every admissible pair $f,g$ and scalar $a$,

$$L(f+g)=L(f)+L(g),\qquad L(af)=aL(f).$$

例如，取固定区间 $I$，让 $D_x$ 将定义在 $I$ 上的可导函数映射到其导函数。它的输入和输出都是函数，而不是单个数字。

```text
     f ────────── D_x ─────────→ f'
     g ────────── D_x ─────────→ g'
     af + bg ──── D_x ─────────→ af' + bg'
```

由刚才的证明，Differentiation 是一个 **Linear Operator（线性算子）**。

这种线性性并不是所有作用在函数上的运算都拥有的。比如 Reciprocal Operator $R(f)=1/f$，在非零常数函数上就可以看到

$$R(1+1)=\frac12,\qquad R(1)+R(1)=2.$$

两者不相等，所以倒数运算不满足线性性。

Linear Operator 也不意味着原函数或导函数一定是直线。例如对三次函数求导得到二次函数，仍然完全符合算子的线性性。这里的“线性”描述的是求导运算与函数加法、数乘之间的关系，而不是某一条函数图像的形状。

## A Polynomial Without Expanding Any Powers

现在可以解决开头的问题：

$$f(x)=3x^5-2x^3+7x-10.$$

先利用 Linearity，将整个函数拆成四个部分，再分别运用已经证明的基本规则：

$$\begin{aligned}
f'(x)&=3D_x(x^5)-2D_x(x^3)+7D_x(x)-D_x(10)\\
&=3\cdot5x^4-2\cdot3x^2+7\cdot1-0\\
&=\boxed{15x^4-6x^2+7}.
\end{aligned}$$

一般地，对于多项式

$$P(x)=a_0+\sum_{k=1}^{n}a_kx^k,$$

有

$$\boxed{P'(x)=\sum_{k=1}^{n}ka_kx^{k-1}.}$$

每个单项式的求导规则负责局部计算，Linearity 负责把这些局部结果组合起来。注意这是有限和；能否对无穷级数逐项求导还需要额外条件。

### Applying the Rules to a Tangent Line

求 $y=1/x$ 在 $x=2$ 处的切线。由负整数幂规则，

$$f'(x)=-x^{-2},\qquad f'(2)=-\frac14.$$

而曲线经过的目标点为 $(2,1/2)$，所以切线方程是

$$y-\frac12=-\frac14(x-2),$$

即

$$\boxed{x+4y-4=0.}$$

这与直接利用差商求切线完全等价，但如今我们可以直接调用已经证明的通用规则。

## What Does Differentiation Forget?

比较两个函数：

$$p(x)=x^3+2x+5,\qquad q(x)=x^3+2x-100.$$

它们的图像相差 $105$ 个单位的竖直平移，却有完全相同的导数：

$$p'(x)=q'(x)=3x^2+2.$$

这说明求导保留了变化信息，却丢失了绝对高度。之后学习 Antiderivatives 时，我们将看到这个事实为什么会产生一个任意常数 $C$。

不过，线性性也有明确的边界。若将两个函数相乘，变化量并不等于各自变化量的乘积。例如 $(x\cdot x)'=2x$，但 $x'\cdot x'=1$。

我们已经掌握了如何拆解加法与数乘。要理解乘法和除法如何传递变化，则需要新的数学结构：Product Rule 与 Quotient Rule。
