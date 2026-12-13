# Continuity of Elementary Functions

*初等函数连续性 · MTH026 / §2.7*

**Node ID:** `mth026-continuity-rules`

**连续性可以在运算中传递：如果基本部件具有连续性，就有机会仅凭构造规则判断整个复杂函数的连续性。**

我们已经知道，验证一个函数在 $c$ 处连续，需要确认它的实际取值与极限一致。但如果每遇到一个复杂函数，都要从极限的定义开始证明，微积分的计算将变得异常繁琐。

例如，面对

$$F(x)=\frac{\ln(1+x^2)+\cos(x^3)}{2+\sin x},$$

是否需要为每一个可能的 $x$ 单独证明一次连续性？

不用。这个表达式虽然复杂，却只是若干简单函数通过有限次运算连接起来的结果。只要每个组成部分都连续，而且连接方式不会引入非法的操作，我们就能直接保证整个函数的连续性。

**连续性不仅是一种需要逐点检验的性质，也是一种能够通过函数构造传递的性质。**

## The Building Blocks

前面几节的极限定理已经为我们完成了许多工作。因为连续性的条件正是

$$\lim_{x\to c}f(x)=f(c),$$

所以只要知道某类函数可以通过直接代入求极限，就已经知道它们连续。

**Theorem — Continuity of Familiar Functions**

- Every polynomial function is continuous on $\mathbb R$.
- Every rational function is continuous at every point of its domain.
- The absolute value function is continuous on $\mathbb R$.
- An odd root function is continuous on $\mathbb R$. An even root function is continuous on $(0,\infty)$ and right-continuous at $0$.
- Exponential, logarithmic, trigonometric and inverse trigonometric functions are continuous on the interiors of their natural domains, with one-sided continuity at included interval endpoints.

这些结论不是独立的事实清单。多项式的结论来自常数、恒等函数及有限代数运算的极限；有理函数需要额外排除分母为零的位置；三角函数和指数函数的直接代入定理已经在前面建立；对数及反三角函数则利用连续严格单调函数的反函数连续性。

例如 $\arcsin x$ 来自 $\sin x$ 在 $[-\pi/2,\pi/2]$ 上的限制，因此它在 $(-1,1)$ 内连续，并在 $-1$ 处右连续、在 $1$ 处左连续。端点处没有定义域外的函数值供我们考察，故只需要考虑区间内的逼近方向。

## Continuity Survives Algebraic Operations

**Theorem — Continuity under Function Operations**

Let $f$ and $g$ be continuous at $c$, let $k$ be a real constant, and let $n$ be a positive integer. Then the functions

$$kf,\quad f+g,\quad f-g,\quad fg,\quad f^n$$

are continuous at $c$. The quotient $f/g$ is continuous at $c$ provided $g(c)\ne0$. The function $\sqrt[n]{f}$ is continuous at $c$ if $n$ is odd, or if $n$ is even and $f(c)>0$.

For even $n$ and $f(c)=0$, continuity still holds relative to the natural domain of $\sqrt[n]{f}$; two-sided continuity in an open interval requires the root to be defined throughout some neighborhood of $c$.

为什么这些运算可以保留连续性？以乘法为例，由极限乘法法则，

$$\begin{aligned}
\lim_{x\to c}(fg)(x)
&=\lim_{x\to c}f(x)\cdot\lim_{x\to c}g(x)\\
&=f(c)g(c)\\
&=(fg)(c).
\end{aligned}$$

最后一个等号说明极限与实际函数值相同。加法、减法、常数倍与正整数幂的证明完全类似。

而对商，只有当 $g(c)\ne0$ 时才能使用商法则。这个条件还保证由局部保号性可知，$g(x)$ 在 $c$ 附近不会突然等于零。

对于偶次根式，若 $f(c)>0$，局部保号性同样保证 $f(x)>0$ 在附近成立；若 $f(c)=0$，就需要认真检查定义域。例如 $\sqrt{x^2}=|x|$ 在零点两侧均有定义且连续，而 $\sqrt{x}$ 在零点只能从右侧考察。

因此，这些限制不是可以忽略的技术细节，而是在防止新的函数构造离开实数范围或产生除零操作。

## Composition: Passing a Limit Through a Function

如果一个连续函数的输出又成为另一个连续函数的输入，连续性是否仍然能够保留？

假设 $g(x)\to L$。外层函数 $f$ 在 $L$ 连续意味着，$g(x)$ 越接近 $L$，$f(g(x))$ 就越接近 $f(L)$。

```text
Input                Inner function             Outer function
  x ─────────── g ──────── g(x) ─────── f ─────── f(g(x))
  │                         │                        │
  ↓ x→c                     ↓ → L                    ↓ → f(L)
  c                         L                        f(L)
```

**Theorem — Composite Limit Theorem**

Suppose that $\lim_{x\to c}g(x)=L$ and that $f$ is continuous at $L$. If $g(x)$ lies in the domain of $f$ for all relevant $x$ sufficiently close to $c$, then

$$\boxed{\lim_{x\to c}f(g(x))=f(L)=f\left(\lim_{x\to c}g(x)\right).}$$

In particular, if $g$ is continuous at $c$, and $f$ is continuous at $g(c)$, then $f\circ g$ is continuous at $c$.

证明的核心是连续性的误差传递。任给输出误差 $\varepsilon>0$，由于 $f$ 在 $L$ 连续，存在一个输入误差范围 $\eta>0$，使得

$$|u-L|<\eta\implies |f(u)-f(L)|<\varepsilon$$

（其中 $u$ 属于 $f$ 的定义域）。而 $g(x)\to L$ 又保证存在 $\delta>0$，使

$$0<|x-c|<\delta\implies |g(x)-L|<\eta.$$

将 $u=g(x)$ 代入第一条蕴含，就得到 $|f(g(x))-f(L)|<\varepsilon$。复合极限成立。

注意：一般版本只要求内层函数有极限，不要求 $g(c)$ 存在或等于 $L$。这比“两个连续函数的复合仍然连续”更强。

例如

$$\lim_{x\to0}\sin\left(\frac{\sin x}{x}\right)=\sin\left(\lim_{x\to0}\frac{\sin x}{x}\right)=\sin1.$$

内层在零点没有定义，却有极限 $1$；外层正弦在 $1$ 连续，所以复合极限依然能够计算。

## Variable Substitution and the Missing Condition

变量替换（Method of Variable Substitution）常把 $u=g(x)$ 写在极限表达式中。但需要区分两种情况。

当外层 $f$ 在 $L$ 连续时，我们只要确认 $u\to L$ 并且复合有定义，就可以使用上面的定理，哪怕内层有时恰好等于 $L$。

如果只知道 $\lim_{u\to L}f(u)=A$，而不知道 $f(L)$，通常还要确认 $g(x)\ne L$ 在相关去心邻域内成立（或 $f(L)=A$）。因为普通极限不检查 $u=L$ 本身。

看看一个反例：

$$f(u)=\begin{cases}0,&u\ne0,\\1,&u=0,\end{cases}\qquad g(x)=0.$$

虽然 $g(x)\to0$ 且 $\lim_{u\to0}f(u)=0$，但 $f(g(x))=1$ 对每个 $x$ 成立，所以复合极限是 $1$，不是 $0$。

这里失败的原因不是换元技巧不够熟练，而是外层函数在内层可能到达的那个点不连续。

现在看正确使用的两个例子。由第二重要极限和对数连续性，

$$\lim_{x\to0}\frac{\ln(1+x)}x=\lim_{x\to0}\ln[(1+x)^{1/x}]=\ln e=1.$$

令 $t=e^x-1$，当 $x\to0$ 时 $t\to0$，且 $x\ne0$ 保证 $t\ne0$。因此

$$\lim_{x\to0}\frac{e^x-1}x=\lim_{t\to0}\frac{t}{\ln(1+t)}=1.$$

这两条极限揭示了 $e^x-1$ 和 $\ln(1+x)$ 在零点附近都与 $x$ 渐近等价。

## Continuity of Variable Powers

对于变底数、变指数的表达式，复合定理还能提供一个有用的推论。

**Corollary — Limits of Variable Powers**

If $f(x)\to a>0$ and $g(x)\to b\in\mathbb R$, then

$$\lim_{x\to c}f(x)^{g(x)}=a^b.$$

The real-valued power is defined for positive bases, which is guaranteed sufficiently close to $c$ by $a>0$.

利用指数与对数互逆关系，

$$f(x)^{g(x)}=\exp[g(x)\ln f(x)].$$

由于 $\ln f(x)\to\ln a$，内层乘积趋于 $b\ln a$，再由指数函数连续性，原极限为 $e^{b\ln a}=a^b$。

注意 $a=1$、$b$ 无穷大不属于这个推论。此时需要第二重要极限。例如

$$\begin{aligned}
\lim_{x\to0}(1+x)^{2/\sin x}
&=\lim_{x\to0}\left[(1+x)^{1/x}\right]^{2x/\sin x}\\
&=e^2.
\end{aligned}$$

因为新的底数趋于 $e>0$，新的指数趋于 $2$，才满足推论条件。

## The Domain Is Where We Look First

回到开头的复杂函数。它的分子由多项式、对数、余弦及加法构成：$1+x^2\ge1$，所以对数始终有定义。分母 $2+\sin x\ge1$，永远不为零。

因此整个函数在 $\mathbb R$ 连续。若要求 $x\to0$ 时的极限，可以直接代入：

$$\lim_{x\to0}\frac{\ln(1+x^2)+\cos(x^3)}{2+\sin x}=\frac{0+1}{2+0}=\frac12.$$

**Theorem — Continuity of Elementary Functions**

Every elementary function is continuous at each point of its natural domain, with continuity understood relative to that domain; at an included endpoint of a domain interval, continuity is one-sided.

在本课程中，Elementary Function（初等函数）由基本初等函数经过有限次允许的代数运算和复合构成。连续性定理意味着我们可以先寻找定义域，再判断哪些点需要额外研究，而不是在所有实数上重复计算。

例如讲义中的函数

$$F(x)=\frac{\sin x}{x(1-x)}.$$

分子分母都是连续函数，分母仅在 $x=0,1$ 为零。因此它在三个开区间 $(-\infty,0)$、$(0,1)$、$(1,\infty)$ 内连续。两个缺失点分别是什么性质？

在 $x=0$ 附近，

$$\lim_{x\to0}F(x)=\lim_{x\to0}\frac{\sin x}{x}\cdot\frac1{1-x}=1.$$

这是 Removable Discontinuity（可去间断），补定义 $F(0)=1$ 就能连续延拓。

在 $x=1$ 附近，$\sin x/x\to\sin1>0$，而 $1/(1-x)$ 在左右两侧分别趋于正无穷与负无穷。因此

$$\lim_{x\to1^-}F(x)=+\infty,\qquad\lim_{x\to1^+}F(x)=-\infty.$$

这是 Nonremovable Discontinuity（不可去间断）。两处都出现分母为零，却具有完全不同的行为。定义域能够定位需要检查的地方，但不能代替极限对间断类型的判断。

## From a Point to an Interval

连续性原本是一个局部概念。要把它扩展到整个区间，还需要处理区间的端点。

**Definition — One-Sided and Interval Continuity**

A function is right-continuous at $a$ if $\lim_{x\to a^+}f(x)=f(a)$, and left-continuous at $b$ if $\lim_{x\to b^-}f(x)=f(b)$.

A function is continuous on $(a,b)$ if it is continuous at every point in that open interval. It is continuous on $[a,b]$ if it is continuous on $(a,b)$, right-continuous at $a$, and left-continuous at $b$.

```text
     a                   interior                   b
     ●──────────────────────────────────────────────●
     →                ← x →                         ←
  from right          both sides                 from left
```

例如 $f(x)=\sqrt{1-x^2}$ 在 $[-1,1]$ 连续。内部 $1-x^2>0$，复合连续性可用；端点处根号内趋于零，所以

$$\lim_{x\to-1^+}f(x)=0=f(-1),\qquad\lim_{x\to1^-}f(x)=0=f(1).$$

尽管函数不能在这个区间之外取实数值，它仍然在整个闭区间上连续。

还要区别“在定义域上连续”与“在某个指定区间上连续”。例如 $1/x$ 在它的自然定义域 $\mathbb R\setminus\{0\}$ 上连续，但不能说它在 $[-1,1]$ 上连续，因为它甚至没有在整个闭区间上定义。

至此，我们已经能够利用函数的构造方式保证局部及区间连续性。接下来更值得研究的问题是：如果一个函数在完整的区间上连续，那么仅仅知道它在两个端点的取值，能否推断出中间某个位置一定发生了什么？这正是 Intermediate Value Theorem 的出发点。

---

*课程依据：MTH026_Public_Slides_2026-4.pdf，PDF pp. 21–32。补充了复合极限的定义域条件、换元反例与端点连续性的说明。*
