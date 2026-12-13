# Elementary Functions

*初等函数 · MTH026 / §1.6*

**Node ID:** `mth026-elementary-functions`

**复杂的函数不一定需要全新的规则：有限次基本运算就能构造出无数种不同的函数。**

想象你在设计一个小游戏：角色沿着水平方向匀速前进，同时上下起伏。在一个简化模型里，经过 $t$ 个时间单位，角色的横坐标是 $t$，纵坐标是 $\sin t$。如果游戏需要实时显示它与出发点的直线距离，该怎样写出计算规则？

由勾股定理，这个距离为 $\sqrt{t^2+\sin^2 t}$。看似复杂的运动模型，实际上由平方、正弦、加法和开平方几个熟悉的部件拼接起来。

将自变量统一记为 $x$，再比较下面三个表达式：

$$x^5-3x+1,\qquad \frac{e^x-e^{-x}}2,\qquad \sqrt{x^2+\sin^2 x}.$$

第一个只使用加法和乘方，第二个涉及指数函数，第三个混合了三角函数与根式。然而，它们都可以通过有限次简单的运算，从一组基础函数构造出来。

这就像我们只需要有限种拼装规则，便能产生数量几乎不可穷尽的结构。

初等函数的重要性不在于它们都“简单”，而在于复杂表达式可以拆解成我们已经认识的部件。

## The Basic Building Blocks

课程采用以下 **Basic Elementary Functions**（基本初等函数）：

| Family | General form | Typical real domain |
|---|---|---|
| Constant | $f(x)=k,\ k\in\mathbb R$ | $\mathbb R$ |
| Power | $f(x)=x^r,\ r\in\mathbb R$ | Depends on $r$ |
| Exponential | $f(x)=a^x,\ a>0,\ a\ne1$ | $\mathbb R$ |
| Logarithmic | $f(x)=\log_a x,\ a>0,\ a\ne1$ | $(0,+\infty)$ |
| Trigonometric | $\sin x,\cos x,\tan x,\cot x,\sec x,\csc x$ | Depends on the function |
| Inverse trigonometric | $\arcsin x,\arccos x,\arctan x$ | $[-1,1],[-1,1],\mathbb R$ respectively |

Identity Function $f(x)=x$ 是 $r=1$ 的幂函数；常数函数则不随输入改变。每类函数的详细性质将在相应知识点展开。

这里尤其值得区分 **Power Function** 与 **Exponential Function**：$x^3$ 的底数在变，指数固定；$3^x$ 的底数固定，指数在变。两者都含有乘方，却描述不同的变化机制。

幂函数的定义域依指数而定。例如 $x^2$ 在整个实数集上有定义，$x^{-2}$ 排除 0，$x^{1/2}$ 要求非负，$x^{-1/2}$ 要求严格为正；$x^{1/3}$ 可用实立方根定义于整个实数集。对于任意实指数 $r$，正实数上的统一定义是 $x^r=e^{r\ln x}$；是否可以在零或负数处定义，还需看具体指数及采用的实幂约定。

## A Catalog of Algebraic Functions

从最简单的 $x$ 和常数出发，只用有限次加、减、乘运算，就可以构造多项式。

**Definition — Polynomial Function**

A polynomial function has the form

$$p(x)=a_nx^n+a_{n-1}x^{n-1}+\cdots+a_1x+a_0,$$

where $n$ is a nonnegative integer and all coefficients are real. If $a_n\ne0$, its degree is $n$.

零多项式的次数通常不定义。所有实系数多项式均在 $\mathbb R$ 上有定义。

常见的 Linear Function $ax+b$（$a\ne0$ 时次数为 1）以及 Quadratic Function $ax^2+bx+c$（$a\ne0$）都是多项式。

引入除法，就得到新的函数类型。

**Definition — Rational Function**

A rational function is a quotient of two polynomial functions,

$$r(x)=\frac{p(x)}{q(x)},$$

where $q$ is not the zero polynomial and the natural domain consists of all real $x$ for which $q(x)\ne0$.

例如 $(x^2+1)/(x-2)$ 是有理函数，定义域排除 2。它并不是多项式，因为除法无法在 $x=2$ 处进行。

引入根式之后，还能构造 $\sqrt{1+x^2}$、$(x+2)\sqrt{x}/(\sqrt[3]x+x^2-1)$ 等 Algebraic Functions（代数函数）。

一般地，代数函数满足某个非零多项式关系 $P(x,f(x))=0$，其中 $P$ 是两个变量的实系数多项式。例如 $y=\sqrt{1+x^2}$ 满足 $y^2-1-x^2=0$。这一定义是帮助辨别术语的补充；本课程此处主要讨论通过有限次代数运算与开方构造的常见例子。

非代数函数称为 **Transcendental Functions**，典型例子是指数、对数和三角函数。一般的代数函数与可用有限根式表达的函数并非完全同一概念；不能把所有代数函数都默认具有简单根式公式。

## What Makes a Function Elementary?

**Definition — Elementary Function**

In the convention used in this course, an elementary function is a function obtained from basic elementary functions by finitely many operations of addition, subtraction, multiplication, division, and composition, on the domain where the resulting expression is defined.

其中“有限次”很重要。函数的表达式可以很长，只要在有限步骤内完成构造，仍然可以是初等函数。

考虑课件里的例子

$$F(x)=x\arcsin x+2\ln(1-x).$$

它可以拆成如下两条计算路径：

```text
                    ┌─ arcsin ─┐
x ──────────────────┴─ multiply by x ─┐
                                      ├─ add ─ F(x)
x ── 1 - x ── ln ── multiply by 2 ─────┘
```

第一条路径要求 $-1\leq x\leq1$；第二条路径要求 $1-x>0$，即 $x<1$。所以最终定义域为 $[-1,1)$。

这种结构让复杂的公式不再是一团符号，而成为一棵有方向的计算树。求导时，我们会从树的外层逐步使用 Sum Rule、Product Rule 和 Chain Rule，分别处理加法、乘法及复合。

## A Function Can Have More Than One Representation

如果按照定义，绝对值函数 $|x|$ 看起来并不在基础函数列表里。它通常以两段公式给出：

$$|x|=\begin{cases}x,&x\geq0,\\-x,&x<0.\end{cases}$$

那么，它是否属于初等函数？

观察平方的结果永远非负，而算术平方根也永远非负，所以

$$\boxed{|x|=\sqrt{x^2},\quad x\in\mathbb R.}$$

右侧是两个幂函数的复合：先平方，再取平方根。二者在整个实数集上的取值相同。因此 $|x|$ 的确是初等函数。

我们不应根据函数的表面写法决定它是否初等，而应寻找是否存在符合定义的有限构造。这也说明，使用分段形式描述的函数未必就不是初等函数；反之，仅仅能写出一个符号，并不保证它属于初等函数。

再看一个容易被陌生符号吓到的函数：

$$\sinh x=\frac{e^x-e^{-x}}2.$$

即使还没学习 Hyperbolic Functions（双曲函数），也可以判断它是初等函数：因为它只涉及指数函数的复合、减法和除以非零常数。这里只利用构造关系，不需要提前掌握双曲函数的其他性质。

## The Difference Between a Formula and a Construction

观察这两个函数：

$$A(x)=\frac{x^2-1}{x-1},\qquad B(x)=x+1.$$

它们都是初等函数，但定义域不一样。初等函数的运算和复合仍然必须遵循每一个中间步骤的合法性。约分后的表达式与原表达式在 $x\ne1$ 时相等，却不能替原函数补上 $x=1$ 的值。

对于更复杂的构造，例如

$$H(x)=\sqrt{\ln(x+2)},$$

第一层要求 $x+2>0$，第二层要求 $\ln(x+2)\geq0$。自然对数严格递增且 $\ln1=0$，因此第二个条件等价于 $x+2\geq1$，并自动满足第一个条件。最终定义域为 $[-1,+\infty)$。

这里并不是机械地将对数函数与平方根函数的原定义域取交集，而是按实际计算顺序传播限制。

## Why Finitely Many Operations Matter

“初等”并不表示函数在所有位置光滑，也不表示它一定容易计算。绝对值在原点有尖角；有理函数可能有缺失点；含多层复合的表达式可能相当复杂。

但有限构造带来一个重要优势：如果我们了解基本部件的性质，再知道这些性质如何在运算中传递，就有机会研究大量复杂函数，而不必为每个函数重新发明一套理论。

例如，后续将学到：初等函数在其自然定义域内连续（相对于该定义域）。这是基础函数的连续性与有限次运算、复合的连续性共同产生的结论，而不是 Elementary Function 一词本身的定义。

有限的基本规则能够生成无限多种函数；而微积分真正强大的地方，在于它能够利用这种构造结构，研究这些函数如何变化。

<!-- Source: MTH026_Public_Slides_2026-1.pdf, PDF pp. 37–38; general algebraic-function distinction, domain analysis and structural explanation are supplemental. -->
