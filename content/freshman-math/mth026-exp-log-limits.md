# Exponential and Logarithmic Limits

*指数与对数极限 · MTH026 / §2.6*

**Node ID:** `mth026-exp-log-limits`

假设一瓶培养液中的微生物数量在理想条件下每经过一个单位时间翻倍，而另一种物质在同样的时间间隔内只剩下一半。先忽略资源、粒子数和测量精度的限制，用连续的正实数模型研究这两种固定比例变化。

第一种每经过一个单位时间数量翻倍，第二种每经过一个单位时间数量减半。

它们分别可以写成

$$f(x)=2^x,\qquad g(x)=2^{-x}.$$

如果持续增长，前者可以超过任何有限数量；如果持续减半，后者永远大于零，却可以小到任意程度。

这两种截然不同的长期行为其实来自同一条函数规律：$2^{-x}=1/2^x$。而对数函数将这个问题倒转过来：要增长到某个规模，我们需要等待多久？

指数与对数的极限，正好让我们从两个方向研究同一种变化。

## The Behavior of an Exponential Function

对于指数函数 $a^x$，底数 $a$ 固定且为正，指数 $x$ 可以取任意实数。先明确有限点的极限。

**Theorem — Limits of Exponential Functions**

Let $a>0$. For every $c\in\mathbb R$,

$$\boxed{\lim_{x\to c}a^x=a^c.}$$

If $a>1$, then

$$\lim_{x\to+\infty}a^x=+\infty,\qquad \lim_{x\to-\infty}a^x=0.$$

If $0<a<1$, then

$$\lim_{x\to+\infty}a^x=0,\qquad \lim_{x\to-\infty}a^x=+\infty.$$

If $a=1$, the function is constant and both limits equal $1$.

讲义将有限点的结论作为基本定理使用。它保证了在指数函数的定义域内，直接代入是合法的。例如 $\lim_{x\to3}2^x=8$。但我们还可以深入看看，为什么无穷远处的行为必须是这样的。

取 $a>1$，令 $a=1+d$，其中 $d>0$。当 $n$ 为正整数时，Bernoulli's Inequality（伯努利不等式）给出

$$(1+d)^n\ge1+nd.$$

不等式可以直接归纳证明：若对 $n$ 成立，则

$$(1+d)^{n+1}\ge(1+nd)(1+d)=1+(n+1)d+nd^2\ge1+(n+1)d.$$

于是 $a^n$ 至少以一个无界的线性下界增长。对于任意大的实数 $x$，取 $n=\lfloor x\rfloor$，即不超过 $x$ 的最大整数。由 $a^x$ 的严格递增性，

$$a^x\ge a^n\ge1+nd\to+\infty.$$

这就解释了 $x\to+\infty$ 时的行为。负无穷方向则可以通过倒数得到：设 $t=-x$，

$$\lim_{x\to-\infty}a^x=\lim_{t\to+\infty}\frac1{a^t}=0.$$

而当 $0<a<1$ 时，$b=1/a>1$，所以 $a^x=b^{-x}$。不必重新证明，两个方向的结果正好互换。

| Base | $x\to-\infty$ | $x=0$ | $x\to+\infty$ |
|---|---:|---:|---:|
| $a>1$ | $0^+$ | $1$ | $+\infty$ |
| $a=1$ | $1$ | $1$ | $1$ |
| $0<a<1$ | $+\infty$ | $1$ | $0^+$ |

$0^+$ 表示函数值从正值趋近零，不是一个新的实数。对于非恒定的指数函数，$y=0$ 是其中一个无穷远方向的 Horizontal Asymptote（水平渐近线），但函数在任何有限输入上都不会等于零。

## Turning the Function Around

指数函数和对数函数的关系是

$$a^x=y\quad\Longleftrightarrow\quad x=\log_a y,$$

其中 $a>0$、$a\ne1$、$y>0$。

指数函数的输入可以是任何实数，输出始终为正；因此它的反函数恰好接受正实数作为输入。反函数的连续性不是一个可以对任意可逆函数无条件使用的结论。在本课程的指数、对数与反三角函数中，真正支持它的是区间上的连续性与严格单调性。

**Theorem — Continuity of Inverse Functions (Interval Version)**

Let $f$ be continuous and strictly monotone on an interval $I$. Then its inverse $f^{-1}:f(I)\to I$ is continuous on its domain (with one-sided continuity at included endpoints).

为什么？设 $f$ 严格递增，$c$ 是 $I$ 的内部点，$y_0=f(c)$。任意取足够小的 $\varepsilon>0$，使 $c-\varepsilon,c+\varepsilon\in I$。则

$$f(c-\varepsilon)<y_0<f(c+\varepsilon).$$

如果 $y\in f(I)$ 足够接近 $y_0$，就必然满足

$$f(c-\varepsilon)<y<f(c+\varepsilon).$$

利用严格递增性反转对应关系，得到

$$c-\varepsilon<f^{-1}(y)<c+\varepsilon.$$

因此 $f^{-1}(y)\to c$。严格递减时不等号方向相反，但仍能得到相同的夹逼。若 $c$ 是定义域内的端点，只需使用区间内部一侧的界。

```text
Input of f:       c−ε          c          c+ε
                   │           │           │
                   ↓ f         ↓ f         ↓ f
Output of f:    f(c−ε)        y₀        f(c+ε)
                              ↑
                     y 被夹在两个界之间
```

这意味着，反函数输入的误差足够小，其输出就必然落在事先指定的范围内。

例如，已知 $\lim_{x\to5}a^x=8$，且 $a>0,a\ne1$。由指数函数有限点的极限，$a^5=8$。于是 $\log_a8=5$，由反函数连续性得到

$$\lim_{x\to8}\log_a x=5.$$

## Limits of Logarithmic Functions

**Theorem — Limits of Logarithmic Functions**

Let $a>0$, $a\ne1$. For every $c>0$,

$$\boxed{\lim_{x\to c}\log_a x=\log_a c.}$$

If $a>1$, then

$$\lim_{x\to+\infty}\log_a x=+\infty,\qquad \lim_{x\to0^+}\log_a x=-\infty.$$

If $0<a<1$, then

$$\lim_{x\to+\infty}\log_a x=-\infty,\qquad \lim_{x\to0^+}\log_a x=+\infty.$$

对数在 $0$ 附近的行为，恰好对应指数函数在负无穷方向上的行为。以底数 $2$ 为例：

| 指数关系 | 等价的对数关系 |
|---|---|
| $2^{-1}=1/2$ | $\log_2(1/2)=-1$ |
| $2^{-10}=1/1024$ | $\log_2(1/1024)=-10$ |
| $2^{-100}=1/2^{100}$ | $\log_2(1/2^{100})=-100$ |

这不是因为对数在零点的值是负无穷，而是因为任意负指数都能通过一个更小的正数实现。$\log_a0$ 没有定义。

若要严格说明 $\log_a x\to-\infty$（$a>1$），只需给任意 $M>0$，令 $0<x<a^{-M}$，便有

$$\log_a x<\log_a(a^{-M})=-M.$$

不论负阈值有多低，总能让 $x$ 足够接近零，使对数低于它。这正是负无穷极限的含义。

类似地，若 $x>a^M$，则 $\log_a x>M$，所以 $\log_a x\to+\infty$ 当 $x\to+\infty$。当底数小于 $1$ 时，利用 $\log_{1/a}x=-\log_ax$ 即可转换结果。

## Natural Exponential and Natural Logarithm

**Definition — Natural Exponential and Natural Logarithm**

The natural exponential function is $\exp(x)=e^x$, where $e\approx2.718281828$. Its inverse is the natural logarithm, denoted by $\ln x=\log_e x$ for $x>0$.

它们满足

$$\ln(e^x)=x\quad(x\in\mathbb R),\qquad e^{\ln x}=x\quad(x>0).$$

由于 $e>1$，上述指数和对数的极限全部适用。

先看两个不需要额外特殊极限的例子。

**Example — Exponential Dominance**

$$\lim_{x\to+\infty}\frac{e^x+e^{-x}}{e^x+1}.$$

分子分母都趋于正无穷，因此不能直接用商法则。观察到 $e^x$ 是共同的增长尺度，将两者同时除以它：

$$\frac{e^x+e^{-x}}{e^x+1}=\frac{1+e^{-2x}}{1+e^{-x}}\to1.$$

**Example — Logarithm Inside a Root**

$$\lim_{x\to0^+}\frac{\ln x}{\sqrt{(\ln x)^2+1}}.$$

这里 $\ln x\to-\infty$。若分母提取 $\ln x$ 的平方，必须保留绝对值：

$$\sqrt{(\ln x)^2+1}=|\ln x|\sqrt{1+\frac1{(\ln x)^2}}.$$

当 $0<x<1$，$|\ln x|=-\ln x$。故

$$\frac{\ln x}{\sqrt{(\ln x)^2+1}}=-\frac1{\sqrt{1+1/(\ln x)^2}}\to-1.$$

这一题的难点不在对数运算，而在辨认内部变量的方向：对数把 $x\to0^+$ 转化成了负无穷问题。

## A Different Kind of Limit

已知指数函数在有限点连续，我们可以直接算出

$$\lim_{x\to0}(1+x)^5=1.$$

那么把固定的指数 $5$ 换成 $1/x$ 呢？

$$\lim_{x\to0}(1+x)^{1/x}.$$

底数确实越来越接近 $1$，但指数的绝对值同时无界增长。有限指数的连续性定理并不保证这种情况下结果仍然是 $1$。

这类 $1^\infty$ 型极限研究的是：一个不断减弱的单次变化，如果不断增加重复次数，最终会积累出怎样的总量？下一篇将从复利出发建立这个极限，并说明自然常数 $e$ 是怎样出现的。

---

*课程依据：MTH026_Public_Slides_2026-4.pdf，PDF pp. 2–6。反函数定理采用带区间及严格单调条件的严谨版本；伯努利不等式论证为教学拓展。*
