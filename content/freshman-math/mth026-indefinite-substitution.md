# Substitution for Indefinite Integrals

*不定积分换元法*  
Node ID: `mth026-indefinite-substitution`

有些积分看起来复杂，并不是因为它包含了复杂的运算，而是因为我们正在使用一个不合适的变量描述它。

试着比较两个问题：

$$
\int u^{30}\,du,\qquad
\int (x^4+3x)^{30}(4x^3+3)\,dx.
$$

第一个问题几乎可以立刻回答。第二个问题如果按照多项式展开的思路，可能要处理许多高次项。然而，当我们把 $x^4+3x$ 看作一个整体，便会发现它旁边的 $4x^3+3$ 恰好是这个整体的导数。

这不是巧合。它告诉我们：第二个积分其实就是第一个积分经过变量变换后的样子。

## Reading the Chain Rule Backwards

我们已经知道，若 $F'(u)=f(u)$，则 Chain Rule 给出

$$
\frac{d}{dx}F(g(x))=f(g(x))g'(x).
$$

正向求导时，复合函数会产生两个因子：外层函数的导数，以及内层函数的导数。现在把这条公式从右向左读。

如果被积函数中能够辨认出 $f(g(x))g'(x)$，那么原函数应当具有 $F(g(x))$ 的形式。

**Theorem — Substitution Rule for Indefinite Integrals**

Let $I$ and $J$ be intervals, let $g:I\to J$ be differentiable, and let $F$ be an antiderivative of $f$ on $J$. Then

$$
\boxed{\int f(g(x))g'(x)\,dx=F(g(x))+C}
$$

on $I$, where $C$ is an arbitrary constant.

**Proof.** By the Chain Rule,

$$
\frac{d}{dx}[F(g(x))+C]
=F'(g(x))g'(x)=f(g(x))g'(x).
$$

Thus $F\circ g$ is an antiderivative of the integrand. Since any two antiderivatives on an interval differ by a constant, the displayed family contains all antiderivatives on $I$. $\square$

定理的关键不是找一个看上去复杂的部分，然后把它改名为 $u$。真正重要的是：改名以后，能不能同时处理原来积分中的其余因子。

## Why Must We Transform the Differential?

令 $u=g(x)$。对于一个给定的输入变化 $dx$，Differential（微分）定义为

$$
du=g'(x)\,dx.
$$

这里的 $du$ 描述 $g$ 对输入变化的线性响应。若 $x$ 实际增加 $h$，则实际变化量为 $g(x+h)-g(x)=g'(x)h+o(h)$，而微分是在 $dx=h$ 时的线性部分。两者一般不完全相等。

换元积分的记号正好把 Chain Rule 产生的两个因子重新组合：

$$
\int \underbrace{f(g(x))}_{f(u)}\underbrace{g'(x)\,dx}_{du}
=\int f(u)\,du=F(u)+C=F(g(x))+C.
$$

```text
        original variable x
                 │
             u = g(x)
                 ↓
        f(g(x)) · g′(x) dx
           │          │
           f(u)       du
           └────┬─────┘
              ∫f(u)du
                 │
             F(u)+C
                 ↓  substitute back
             F(g(x))+C
```

这条公式的严谨依据是前面的 Chain Rule 证明，而不是把导数符号机械地当成普通分数约分。因此，即使 $g'(x)$ 在某些点等于零，只要定理的条件满足，换元仍可成立。例如 $u=x^2$ 的代换并不要求在整个实数轴上存在反函数。

回到开头的问题，设

$$
u=x^4+3x,\qquad du=(4x^3+3)dx.
$$

于是

$$
\begin{aligned}
\int(x^4+3x)^{30}(4x^3+3)dx
&=\int u^{30}du\\
&=\frac{u^{31}}{31}+C\\
&=\boxed{\frac{(x^4+3x)^{31}}{31}+C}.
\end{aligned}
$$

我们没有展开任何高次项。所有原本复杂的内部结构，都由一个新变量完整保留了下来。

## Generalized Power Rule

把 Substitution Rule 中的外层函数取为 $f(u)=u^r$，便可以得到幂函数积分的复合版本。

**Theorem — Generalized Power Rule**

Let $g$ be differentiable and let $r\in\mathbb R$, $r\ne-1$. On any interval where the relevant powers and derivatives are defined,

$$
\boxed{\int [g(x)]^r g'(x)\,dx=\frac{[g(x)]^{r+1}}{r+1}+C.}
$$

For arbitrary real $r$, the condition $g(x)>0$ is sufficient for the power formulas to apply.

这条公式将 Basic Power Rule 中的 $x$ 替换成了一个函数 $g(x)$，但不能忘记额外的 $g'(x)$。

例如 $\int \sin^{10}x\cos x\,dx$，虽然十次幂作用在三角函数上，但令 $u=\sin x$，便有 $du=\cos x\,dx$，从而

$$
\int \sin^{10}x\cos x\,dx
=\int u^{10}du=\frac{u^{11}}{11}+C
=\frac{\sin^{11}x}{11}+C.
$$

如果内层导数只差一个常数，也可以通过 Linearity 补齐。比如

$$
\int(x^3+6x)^5(6x^2+12)\,dx.
$$

由于 $u=x^3+6x$，$du=(3x^2+6)dx$，原积分中的第二个因子恰好是 $2du$，因此

$$
\begin{aligned}
\int(x^3+6x)^5(6x^2+12)dx
&=2\int u^5du\\
&=\frac{u^6}{3}+C\\
&=\frac{(x^3+6x)^6}{3}+C.
\end{aligned}
$$

如果差的不是常数，就不能采用同样的处理方式。考虑 $\int 2x\cos(x^3)dx$。选择 $u=x^3$ 时，$du=3x^2dx$，而不是 $2x\,dx$。多出来的变量因子必须另行表达并处理；不能将它丢掉。这个选择未必能把积分变得更简单。

## The Logarithmic Pattern

当外层幂次为 $-1$，广义幂法则失效，但基本积分公式告诉我们 $\int du/u=\ln|u|+C$。

因此在 $g(x)\ne0$ 的区间上，

$$
\boxed{\int\frac{g'(x)}{g(x)}dx=\ln|g(x)|+C.}
$$

这条公式的识别方式是从分母出发：检查分子是不是分母的导数，或者是它的常数倍。

例如

$$
\int\frac{x}{10-x^2}dx.
$$

分母的导数是 $-2x$，正好与分子相差常数 $-2$。令 $u=10-x^2$，则

$$
\begin{aligned}
 du&=-2x\,dx,\\
\int\frac{x}{10-x^2}dx
&=-\frac12\int\frac{du}{u}\\
&=\boxed{-\frac12\ln|10-x^2|+C}.
\end{aligned}
$$

必须保留绝对值，因为在 $|x|>\sqrt{10}$ 时，$10-x^2$ 为负。公式在由 $\pm\sqrt{10}$ 分隔出的三个区间上分别成立，每个区间可以有不同的积分常数。

## A Linear Change of Variable

有时我们看不见明显的内层导数，因为它只是常数。

**Corollary — Linear Substitution**

If $F'=f$ and $a\ne0$, then on an interval where the composition is defined,

$$
\boxed{\int f(ax+b)dx=\frac1aF(ax+b)+C.}
$$

Let $u=ax+b$. Since $du=a\,dx$, substitution gives $\int f(ax+b)dx=(1/a)\int f(u)du$. $\square$

为什么必须除以 $a$？以 $\sin(3x)$ 为例，内部角度相对于 $x$ 的变化速度是 3 倍。若直接写 $-\cos(3x)$，求导结果也是目标的 3 倍。除以 3 是为了抵消这个变化速度：

$$
\int \sin(3x)dx=-\frac13\cos(3x)+C,
\qquad
\int e^{-2x}dx=-\frac12e^{-2x}+C.
$$

线性换元也能把不同尺度下的函数恢复成标准形式。例如

$$
\int\frac{3\,dx}{\sqrt{5-9x^2}}.
$$

令 $u=3x$，则 $du=3dx$，于是

$$
\int\frac{du}{\sqrt{5-u^2}}
=\arcsin\frac{u}{\sqrt5}+C
=\boxed{\arcsin\frac{3x}{\sqrt5}+C},
$$

其中 $|x|<\sqrt5/3$。

一般地，取 $a>0$，令 $u=x/a$，则 $dx=a\,du$，且 $\sqrt{a^2-x^2}=a\sqrt{1-u^2}$。因此

$$
\int\frac{dx}{\sqrt{a^2-x^2}}=\int\frac{du}{\sqrt{1-u^2}}=\arcsin(x/a)+C,
$$

在 $(-a,a)$ 上成立。而

$$
\int\frac{dx}{a^2+x^2}=\frac1a\int\frac{du}{1+u^2}=\frac1a\arctan(x/a)+C.
$$

同样是缩放，前者的根号产生一个 $a$，与 $dx$ 中的 $a$ 抵消；后者的分母产生 $a^2$，所以最终留下 $1/a$。

## The Choice of Variable Is the Real Problem

比较下面两个积分：

$$
I_1=\int\frac{dx}{1+3x^2},\qquad
I_2=\int\frac{x\,dx}{1+3x^2}.
$$

它们拥有完全相同的分母。我们能不能使用同一种换元？

对于 $I_1$，若取 $u=1+3x^2$，则 $du=6x\,dx$，而分子没有 $x$。强行使用这个变量，会产生额外的表达式。换一个方向：把分母改写为 $1+(\sqrt3x)^2$，令 $u=\sqrt3x$，得到熟悉的 inverse trigonometric form：

$$
I_1=\frac1{\sqrt3}\int\frac{du}{1+u^2}
=\boxed{\frac1{\sqrt3}\arctan(\sqrt3x)+C}.
$$

对于 $I_2$，分子恰好提供了分母导数所需的 $x$，于是选择 $v=1+3x^2$，$dv=6x\,dx$：

$$
I_2=\frac16\int\frac{dv}{v}
=\boxed{\frac16\ln(1+3x^2)+C}.
$$

这里 $1+3x^2>0$，可以去掉绝对值。

这两道题的差别不在于记住了两种代换，而在于学会同时观察被积函数与微分。一个合适的 $u$ 必须让 **整个积分** 变成更容易识别的形式，而不是只让其中一个括号变短。

再看一个需要从分母以外寻找内层函数的例子：

$$
\int\frac{6e^{1/x}}{x^2}dx.
$$

指数是 $1/x$，其导数 $-1/x^2$ 恰好藏在指数函数的外面。令 $u=1/x$，则 $du=-dx/x^2$：

$$
\int\frac{6e^{1/x}}{x^2}dx=-6\int e^u du=-6e^{1/x}+C,
$$

在 $x>0$ 或 $x<0$ 的区间上分别成立。求导检查：$(-6)e^{1/x}(-1/x^2)=6e^{1/x}/x^2$。

对 $\int x/\cos^2(x^2)\,dx$，取 $u=x^2$ 得 $du=2x\,dx$，原式为 $\frac12\int\sec^2u\,du=\frac12\tan(x^2)+C$。若积分为 $\int a^{\tan t}\sec^2t\,dt$，则 $u=\tan t$ 给出 $a^{\tan t}/\ln a+C$（$a>0, a\ne1$；$a=1$ 时为 $\tan t+C$）。均须限制在相应三角函数有定义的区间。

这些代换背后是相同的识别机制。下面列出一些常见 Differential Formulas，便于在积分中辨认内层导数：

| Differential | Equivalent expression |
|---|---|
| $d(ax+b)$ | $a\,dx$ |
| $d(x^2)$ | $2x\,dx$ |
| $d(1/x)$ | $-dx/x^2$ |
| $d(\sqrt{x})$ | $dx/(2\sqrt{x})$, $x>0$ |
| $d(\ln x)$ | $dx/x$, $x>0$ |
| $d(e^x)$ | $e^x dx$ |
| $d(\cos x)$ | $-\sin x\,dx$ |
| $d(\sin x)$ | $\cos x\,dx$ |
| $d(\tan x)$ | $\sec^2 x\,dx$ |
| $d(\arctan x)$ | $dx/(1+x^2)$ |

## Different Substitutions, One Family of Answers

最后来看一个容易引起困惑的问题：

$$
\int\sin x\cos x\,dx.
$$

取 $u=\sin x$，得到

$$
\int u\,du=\frac12\sin^2x+C_1.
$$

也可以先利用 double-angle identity：$\sin x\cos x=\frac12\sin 2x$。取 $v=2x$，得到

$$
\frac14\int\sin v\,dv=-\frac14\cos 2x+C_2.
$$

两个答案的函数形式明显不同。可是

$$
\frac12\sin^2x=\frac14(1-\cos 2x)=-\frac14\cos 2x+\frac14.
$$

所以两者只差 $1/4$，令 $C_2=C_1+1/4$ 就能得到完全相同的函数族。这恰好是上一节 General Antiderivative Theorem 的体现。

换元可以有多条路线，但只要计算正确，它们最终必须恢复同一种变化规律。

在寻找代换时，值得先问的不是“哪个公式可以套进去”，而是“哪一种变量能让原来彼此关联的因子变成一个整体？”如果暂时看不到这样的关系，可以先通过代数变形显露它。下一篇将研究这样的准备工作。
