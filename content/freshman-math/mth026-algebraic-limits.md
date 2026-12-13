<!-- node_id: mth026-algebraic-limits -->
MTH026 / Limits and Continuity

# Algebraic Evaluation of Limits

## 代数极限计算

**两个量同时趋于零，并不能决定它们的比值；真正决定结果的是它们各自消失的方式。**

计算下面两个极限时，若直接代入 $x=2$，都会得到 $0/0$：

$$\lim_{x\to2}\frac{x^2-4}{x-2},\qquad \lim_{x\to2}\frac{(x-2)^2}{x-2}.$$

可是，第一个极限为 4，第二个极限为 0。

它们的差别不在于 $x=2$ 时分子、分母分别是多少——这些信息完全一样。差别在于它们接近 0 的方式。

**代数极限计算的核心，是在不改变目标点附近函数值的前提下，重新组织表达式，使原本隐藏的局部行为显现出来。**

## Direct Substitution: When It Really Works

对于多项式

$$p(x)=a_nx^n+a_{n-1}x^{n-1}+\cdots+a_1x+a_0,$$

我们已经知道 $\lim_{x\to c}x=c$。应用 Power Law、Constant Multiple Law 和 Sum Law，就有

$$\begin{aligned}
\lim_{x\to c}p(x)
&=a_nc^n+a_{n-1}c^{n-1}+\cdots+a_1c+a_0\\
&=p(c).
\end{aligned}$$

如果函数是两个多项式的商，$f(x)=p(x)/q(x)$，只要 $q(c)\ne0$，就可以进一步应用 Quotient Law。

**Theorem — Substitution Theorem**

If $f$ is a polynomial function or a rational function defined at $c$, then

$$\boxed{\lim_{x\to c}f(x)=f(c).}$$

For a rational function $f=p/q$, this requires $q(c)\ne0$.

例如，

$$\lim_{x\to3}(4x-5)=4\cdot3-5=7.$$

又如，

$$\lim_{x\to2}\frac{7x^5-10x^4-13x+6}{3x^2-6x-8}.$$

分母在 2 处为 $12-12-8=-8\ne0$，所以可以直接代入：

$$\frac{224-160-26+6}{-8}=\frac{44}{-8}=\boxed{-\frac{11}{2}}.$$

Direct Substitution 并不是所有极限题目的默认定理。它在这里有效，是因为每一个运算都满足 Main Limit Theorem 的条件。

## What Does a Zero Denominator Tell Us?

若 $q(c)=0$，需要区分两个本质不同的情形。

第一种情形：分子不趋向 0，例如

$$\lim_{x\to1}\frac{x^3+3x+7}{(x-1)^2}.$$

分子趋向 11，而分母是趋向 0 的正数。于是，在足够接近 1 时，分子大于 5；对任意给定的 $M>0$，再要求

$$0<|x-1|<\sqrt{\frac5M},$$

就可以得到

$$\frac{x^3+3x+7}{(x-1)^2}>\frac5{(x-1)^2}>M.$$

因此不存在有限极限；后续的 Infinite Limits 中会将这一行为记为趋向 $+\infty$。

注意分母的符号非常重要。若把平方改为一次方 $(x-1)$，那么左侧分母为负、右侧分母为正，两个方向的无界趋势便不再相同。

第二种情形：分子也趋向 0。此时不能直接判断结果。两个正在缩小的量相除，取决于它们缩小的相对方式。

这就是 $0/0$ 未定式真正想告诉我们的信息：必须进一步分析，而不是直接写出 0、1 或 infinity。

## The Permission to Simplify

极限关心的是去心邻域内的函数行为，而不是目标点本身。这个事实使我们可以用一个表达式替换另一个表达式，只要它们在目标点附近（不包括该点）相同。

**Theorem — Equality on a Punctured Neighborhood**

Suppose $f(x)=g(x)$ for all $x$ in some punctured neighborhood of $c$. If $\lim_{x\to c}g(x)=L$, then

$$\boxed{\lim_{x\to c}f(x)=L.}$$

**Proof.** 设两函数在 $0<|x-c|<r$（其中 $r>0$）时相等。对任意 $\varepsilon>0$，因为 $g(x)\to L$，存在 $\delta_g>0$，使得 $0<|x-c|<\delta_g$ 时 $|g(x)-L|<\varepsilon$。

取 $\delta=\min\{r,\delta_g\}$。若 $0<|x-c|<\delta$，则

$$|f(x)-L|=|g(x)-L|<\varepsilon.$$

由定义，$f(x)\to L$。$\square$

例如，函数 $(x^2-4)/(x-2)$ 与 $x+2$ 的定义域不同，但在每个 $x\ne2$ 处取值完全相同。因此两者在 2 处具有相同的极限，即便前者在该点根本没有定义。

我们没有通过约分让 $0/0$ 变得有意义；我们只是找到了一个在所有相关输入上等价、而且更易研究的表达式。

## Factoring: Discovering the Rate of Vanishing

考虑讲义中的例子：

$$\lim_{x\to2}\frac{x^2+3x-10}{x^2+x-6}.$$

直接代入得到 $0/0$。因为分子和分母都是在 2 处取零值的多项式，所以由 Factor Theorem，二者都含有因子 $x-2$。

$$\begin{aligned}
x^2+3x-10&=(x-2)(x+5),\\
x^2+x-6&=(x-2)(x+3).
\end{aligned}$$

在 2 的充分小去心邻域内，$x-2\ne0$、$x+3\ne0$，于是

$$\frac{x^2+3x-10}{x^2+x-6}=\frac{x+5}{x+3}.$$

现在分母的极限为 5，不为零，可以重新使用 Quotient Law：

$$\lim_{x\to2}\frac{x^2+3x-10}{x^2+x-6}=\lim_{x\to2}\frac{x+5}{x+3}=\boxed{\frac75}.$$

为什么一次约分就能解决问题？

如果令 $h=x-2$，原分式其实是

$$\frac{h(7+h)}{h(5+h)}.$$

分子与分母都携带了一个相同的、正在缩小的因子 $h$。消去这个共同尺度后，真正决定比例的是仍然保留下来的两个量 $7+h$ 和 $5+h$。

为了看得更清楚，不妨比较三个分式：

| Expression ($h\ne0$) | Simplification | Limit as $h\to0$ |
|---|---|---|
| $h(7+h)/[h(5+h)]$ | $(7+h)/(5+h)$ | $7/5$ |
| $h^2(7+h)/[h(5+h)]$ | $h(7+h)/(5+h)$ | $0$ |
| $h(7+h)/[h^2(5+h)]$ | $(7+h)/[h(5+h)]$ | No finite two-sided limit |

三个表达式都属于 $0/0$，但分子与分母中 $h$ 的次数不同，最终行为也不同。

更一般地，如果多项式在 $c$ 处分别含有 $m$ 个和 $n$ 个因子 $x-c$，即

$$p(x)=(x-c)^mP(x),\qquad q(x)=(x-c)^nQ(x),$$

其中 $P(c),Q(c)\ne0$，那么在足够小的去心邻域内

$$\frac{p(x)}{q(x)}=(x-c)^{m-n}\frac{P(x)}{Q(x)}.$$

右边的第二个因子趋于非零常数。于是：

- $m>n$：极限为 0。
- $m=n$：极限为 $P(c)/Q(c)$。
- $m<n$：绝对值趋向无穷，不存在有限极限；具体的正负趋势需要结合 $m-n$ 的奇偶性及 $P(c)/Q(c)$ 的符号判断。

这并不是一个额外需要背诵的技巧，而是前面约分过程的自然推广。它让我们能够从零点的重数判断两个多项式在目标点附近的相对变化。

## Rationalization: A Hidden Common Factor

有时候分母含有根号，因子 $x-c$ 并不直接出现在式子里。

例如

$$\lim_{x\to1}\frac{x-1}{\sqrt x-1}.$$

分母趋于 0，但我们无法像处理多项式那样直接分解 $\sqrt x-1$。

此时，注意到

$$(\sqrt x-1)(\sqrt x+1)=x-1.$$

平方差公式揭示了根号表达式与普通因子之间的联系。乘以 Conjugate Expression（共轭表达式）后：

$$\begin{aligned}
\frac{x-1}{\sqrt x-1}
&=\frac{(x-1)(\sqrt x+1)}{(\sqrt x-1)(\sqrt x+1)}\\
&=\frac{(x-1)(\sqrt x+1)}{x-1}\\
&=\sqrt x+1,\qquad x\ge0,\ x\ne1.
\end{aligned}$$

所以

$$\lim_{x\to1}\frac{x-1}{\sqrt x-1}=\lim_{x\to1}(\sqrt x+1)=\boxed2.$$

若根号出现在分子，也可以采取相同思路。例如

$$\lim_{x\to0}\frac{\sqrt{4+x}-2}{x}.$$

乘以分子的共轭式：

$$\begin{aligned}
\frac{\sqrt{4+x}-2}{x}
&=\frac{(4+x)-4}{x(\sqrt{4+x}+2)}\\
&=\frac1{\sqrt{4+x}+2},\qquad x\ge-4,\ x\ne0.
\end{aligned}$$

于是极限为 $1/(2+2)=\boxed{1/4}$。

Rationalization（有理化）的目的并不是一定要消除表达式中所有根号，而是利用平方差让导致未定式的共同因子出现。

## Absolute Values and Piecewise Expressions

另一类困难不是共同因子没有显现，而是表达式根据输入的位置改变了规则。

考虑

$$\lim_{x\to1}\frac{|x-1|}{(x-1)(x+2)}.$$

虽然分子与分母都含有与 $x-1$ 有关的量，但不能在没有检查符号的情况下直接约去 $|x-1|$ 与 $x-1$。

我们需要根据逼近方向展开绝对值：

$$|x-1|=\begin{cases}x-1,&x\ge1,\\-(x-1),&x<1.\end{cases}$$

从右侧接近时，$x-1>0$，所以

$$\lim_{x\to1^+}\frac{|x-1|}{(x-1)(x+2)}=\lim_{x\to1^+}\frac1{x+2}=\frac13.$$

从左侧接近时，$x-1<0$，所以

$$\lim_{x\to1^-}\frac{|x-1|}{(x-1)(x+2)}=\lim_{x\to1^-}\frac{-1}{x+2}=-\frac13.$$

由于左右极限不同，双侧极限不存在。

这里约分没有消除全部问题：符号的差异仍然存在，并且恰好决定了极限是否存在。

对于显式给出的分段函数，也是同一种思想。例如

$$F(x)=\begin{cases}\dfrac{x^2-1}{x-1},&x<1,\\4,&x=1,\\\sqrt{x+3},&x>1.\end{cases}$$

左侧在目标点附近可以约分成 $x+1$，故左极限为 2；右侧可以直接代入，故右极限为 $\sqrt4=2$。

因此

$$\lim_{x\to1}F(x)=2,$$

而 $F(1)=4$ 与极限无关。

## Choosing a Method Before Doing the Algebra

看到一个新的代数极限，先识别真正阻碍计算的结构：

```text
                    先检查局部定义域
                            |
                       尝试直接代入
                ____________|____________
               /            |            \
           运算合法     分母趋于 0     规则随方向改变
               |            |            |
           用极限法则    分子是否也为 0?   分左右讨论
                         /          \
                       是            否
                       |             |
               寻找共同消失因子     判断分母符号
               因式分解 / 有理化     分析无界趋势
                       |
                 重新检查运算条件
```

这里的直接代入必须以已建立的极限法则为依据。如果代入得到未定式，流程就只是提示我们需要更多信息，并没有保证经过某种代数变形一定能获得有限极限。

例如，$\sin x/x$ 在 $x\to0$ 时也是 $0/0$，却不是多项式的共同因子问题。为了研究它，需要新的几何不等式和 Squeeze Theorem。

代数极限计算的价值，不在于熟练地把每一个表达式化简，而在于知道哪些局部信息决定结果、哪些变形能够合法保留这些信息。理解这一点之后，即使直接代入失败，我们也知道下一步应当寻找什么。

<!-- Course alignment: MTH026_Public_Slides_2026-2.pdf, PDF pp. 25–32, 38–39. Comparison of polynomial zero multiplicities is a pedagogical expansion. -->
