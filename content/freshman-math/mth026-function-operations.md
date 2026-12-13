# Algebraic Operations on Functions

*函数代数运算 · MTH026 / §1.6*

**Node ID:** `mth026-function-operations`

**函数运算不只是对几个数值进行计算，而是把随同一变量变化的多个量组合成新的数量关系。**

我们已经知道函数可以把一个输入变成一个输出。现在试着把整个函数当成可以参与加减乘除的对象。

设某款产品售出 $q$ 件时，总收入为 $R(q)=30q$，总成本为 $C(q)=120+10q$。两个函数各自描述一个随销量变化的量。利润并不需要另行测量，因为在每个给定的销量下，收入减去成本就已经决定了利润：

$$P(q)=R(q)-C(q)=20q-120.$$

在这个简单模型中，$q$ 是非负整数。我们对所有合法的 $q$ 执行同一种减法，便产生了一个新的函数。

## Pointwise Operations

**Definition — Algebraic Operations on Functions**

Let $f$ and $g$ be real-valued functions, and let $D=D(f)\cap D(g)$. The sum, difference, product and quotient are defined pointwise by

$$\begin{aligned}
(f+g)(x)&=f(x)+g(x),\\
(f-g)(x)&=f(x)-g(x),\\
(fg)(x)&=f(x)g(x),\\
\left(\frac fg\right)(x)&=\frac{f(x)}{g(x)}.
\end{aligned}$$

The first three operations are defined on $D$; the quotient is defined on $\{x\in D:g(x)\ne0\}$. If the relevant set is empty, there is no resulting function on a nonempty real domain under the course's convention.

**Pointwise（逐点）** 的意思是：固定同一个 $x$，分别求两个函数的值，再对这两个数进行运算。

例如 $f(x)=x^2,\ g(x)=2x-1$：

| $x$ | $f(x)$ | $g(x)$ | $(f+g)(x)$ | $(fg)(x)$ |
|---:|---:|---:|---:|---:|
| 0 | 0 | -1 | -1 | 0 |
| 1 | 1 | 1 | 2 | 1 |
| 2 | 4 | 3 | 7 | 12 |

因此 $(f+g)(x)=x^2+2x-1$，而 $(fg)(x)=2x^3-x^2$。新公式其实是在压缩一整张逐点运算表。

对于正整数 $n$，函数的幂定义为

$$f^n(x)=[f(x)]^n,\quad x\in D(f).$$

若 $n$ 为负整数，还必须排除 $f(x)=0$ 的输入。这里的幂是逐点乘方，而不是重复应用函数。例如 $f(x)=x+1$ 时，

$$[f(x)]^2=(x+1)^2,\qquad f(f(x))=x+2.$$

后一种操作称为 Composition，稍后独立讨论。为避免歧义，本文用 $(f\circ f)(x)$ 表示复合。

## Why the Domain Is an Intersection

令

$$f(x)=\sqrt{x+1},\qquad g(x)=\sqrt{3-x}.$$

$f$ 的定义域为 $[-1,+\infty)$，$g$ 的定义域为 $(-\infty,3]$。

在 $x=4$ 时，$f(4)=\sqrt5$ 有意义，但 $g(4)=\sqrt{-1}$ 在实数范围内没有意义。既然其中一个数都不存在，便无法执行两个函数值的加法。

所以 $f+g$、$f-g$、$fg$ 的自然运算定义域都是

$$[-1,+\infty)\cap(-\infty,3]=[-1,3].$$

而 $f/g$ 还要排除 $g(x)=0$ 的位置 $x=3$，于是

$$D(f/g)=[-1,3).$$

| Input | $x<-1$ | $x=-1$ | $-1<x<3$ | $x=3$ | $x>3$ |
|---|---|---|---|---|---|
| $f$ exists | no | yes | yes | yes | yes |
| $g$ exists | yes | yes | yes | yes | no |
| $f+g$ exists | no | yes | yes | yes | no |
| $f/g$ exists | no | yes | yes | no | no |

可见定义域取交集不是人为规定的计算套路，而是执行运算的必要条件。

## Can Simplification Restore a Missing Input?

设

$$f(x)=x^2-1,\qquad g(x)=x-1.$$

那么

$$\left(\frac fg\right)(x)=\frac{(x-1)(x+1)}{x-1}=x+1.$$

如果我们只看最后一个式子，会认为它的定义域是整个 $\mathbb R$。但原始商函数在 $x=1$ 处涉及 $0/0$，因此其定义域是 $\mathbb R\setminus\{1\}$。

严格的化简应该写为

$$\left(\frac fg\right)(x)=x+1,\qquad x\ne1.$$

这个例子具有几何意义：商函数的图像是一条直线，但缺少 $(1,2)$ 这个点。

```text
 y
 4 |                  / 
 3 |              /
 2 |          ○        missing (1,2)
 1 |      /
 0 |  /------------------> x
        0   1   2
```

如果重新定义一个 $h:\mathbb R\to\mathbb R,\ h(x)=x+1$，它与原商函数在共同定义域上取值完全相同，但不是同一个函数：$h(1)=2$，而商函数在那里没有定义。

甚至零也不能消除非法的输入。例如 $0\cdot(1/x)$ 的结果在 $x\ne0$ 时等于 0，却不代表 $x=0$ 时已经合法。

这个区别在后面计算 $\lim_{x\to1}(x^2-1)/(x-1)$ 时极其重要。我们可以研究缺失点周围的趋势，并得到 2；却不能因此宣称原表达式在 1 的值为 2。

## Does Ordinary Algebra Still Work?

因为函数运算最终是每个点上的实数运算，所以在相同的公共定义域上，实数加法、乘法的许多性质会自然继承给函数。

例如对任意 $x\in D(f)\cap D(g)\cap D(h)$，

$$\begin{aligned}
[f(g+h)](x)&=f(x)[g(x)+h(x)]\\
&=f(x)g(x)+f(x)h(x)\\
&=(fg+fh)(x).
\end{aligned}$$

两侧在公共定义域上相等，这就是 Distributive Law（分配律）。函数可以作为代数对象来操作，而不需要知道每个函数的具体公式。

但涉及除法的恒等式必须检查各侧的定义域。例如 $f/f$ 只在 $f(x)\ne0$ 的定义域中等于 1，不一定等于定义在整个实数集上的常数函数 1。

## Two Operations That May Look Alike

比较 $f(x)=x^2$ 和 $g(x)=x+1$ 的乘积与复合：

$$\begin{aligned}
(fg)(x)&=x^2(x+1),\\
(f\circ g)(x)&=f(g(x))=(x+1)^2.
\end{aligned}$$

它们在 $x=2$ 的结果分别为 12 和 9。

乘积是同一个输入分成两条路径，最后将两个输出相乘；复合则是前一个输出进入后一个函数。

```text
Product:                   Composition:
       f(x) ─┐
 x ──┬─ f    × ── output   x ── g ── f ── output
     └─ g    │                  g(x)   f(g(x))
       g(x) ─┘
```

两者的定义域限制也不同：乘积要求两个函数都能直接接受 $x$；复合要求外层函数能够接受内层函数的输出。

## From Simple Rules to New Models

回到开头的收入和成本。除了利润，我们还可以构造每件产品的平均成本：

$$A(q)=\frac{C(q)}q=10+\frac{120}{q},\qquad q\in\mathbb Z,\ q>0.$$

这里 $q=0$ 时总成本仍有意义，但平均每件的成本没有意义。随着销量增加，固定成本 120 被分摊到更多产品，平均成本逐渐接近 10，却始终大于 10。

运算不仅制造了一个新公式，还制造了一个新的问题和新的定义域：利润、平均成本和原始收入函数描述的是不同的对象。

后续微积分研究的极限、导数与积分，都会把函数视作能够参与运算的整体。今天的关键习惯是：在每一次运算中，同时追踪输出表达式和它成立的输入集合。

<!-- Source: MTH026_Public_Slides_2026-1.pdf, PDF p. 5; examples, algebraic identities and domain reasoning are pedagogical extensions. -->
