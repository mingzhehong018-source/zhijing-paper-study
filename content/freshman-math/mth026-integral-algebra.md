# Algebraic Preparation for Integration

*积分前的代数变形*  
Node ID: `mth026-integral-algebra`

**有些复杂积分并不需要新的积分公式，只需要把被积函数重新组织成已经认识的形状。**

例如，面对

$$
\int\frac{x^2-x}{x+1}\,dx,
$$

我们可能尝试令 $u=x+1$，也可能在分式里寻找 Logarithmic Rule。但是这个被积函数最值得注意的地方，其实是分子的次数比分母高。

当 $x$ 很大时，$x^2-x$ 大致像 $x^2$，$x+1$ 大致像 $x$，所以整个分式大致像 $x$。

能否把这个藏在分式里的多项式部分精确地分离出来？如果可以，复杂的积分也许就能变成几条已经认识的基本积分公式。

## Polynomial Long Division — Revealing the Polynomial Part

先回忆整数除法中的结构：

$$
17=5\times3+2,\qquad \frac{17}{5}=3+\frac25.
$$

除法将原来的分数分离成一个整数和一个更简单的余数部分。多项式也可以进行类似的操作。

**Theorem — Polynomial Division Algorithm**

Let $P(x)$ and $Q(x)$ be polynomials with $Q\not\equiv0$. There exist unique polynomials $S(x)$ and $R(x)$ such that

$$
P(x)=Q(x)S(x)+R(x),
$$

where $R=0$ or $\deg R<\deg Q$.

Consequently, wherever $Q(x)\ne0$,

$$
\boxed{\frac{P(x)}{Q(x)}=S(x)+\frac{R(x)}{Q(x)}.}
$$

$S$ is the quotient and $R$ is the remainder.

这个算法的核心不是试图一次猜出整个商，而是每次消去当前余式的最高次项，使剩下的多项式次数不断降低。次数不能无限下降，因此算法最终停止。唯一性也来自次数：若 $QS_1+R_1=QS_2+R_2$，则 $Q(S_1-S_2)=R_2-R_1$。若 $S_1\ne S_2$，左边次数至少为 $\deg Q$，右边却低于 $\deg Q$，矛盾。因此商相同，余数也相同。

当 $\deg P\geq\deg Q$ 时，这个有理函数被称为 Improper Rational Function。这个 improper 指的是分子、分母的次数关系，与之后可能学习的 Improper Integral（反常积分）不是同一个概念。

回到原来的分式。我们希望使用 $(x+1)S(x)$ 逐步消去 $x^2-x$。

第一个最高次项是 $x^2$，而分母的最高次项是 $x$，所以商的第一项应当是 $x$。

$$
x^2-x-x(x+1)=-2x.
$$

现在剩下 $-2x$。为了消去它，商的下一项应当是 $-2$。

$$
-2x-(-2)(x+1)=2.
$$

余数 2 的次数是零，小于分母的次数 1，因此停止。

```text
               x - 2
          ______________
  x + 1  )  x² - x + 0
            x² + x
            -------
                -2x + 0
                -2x - 2
                -------
                      2
```

于是

$$
x^2-x=(x+1)(x-2)+2,
$$

也就是

$$
\frac{x^2-x}{x+1}=x-2+\frac2{x+1},\qquad x\ne-1.
$$

现在再积分：

$$
\begin{aligned}
\int\frac{x^2-x}{x+1}dx
&=\int(x-2)dx+2\int\frac{dx}{x+1}\\
&=\boxed{\frac{x^2}{2}-2x+2\ln|x+1|+C}.
\end{aligned}
$$

这条公式在 $(-\infty,-1)$ 与 $(-1,\infty)$ 上分别成立。检验时，求导得到 $x-2+2/(x+1)$，再通分便能回到原式。

原本的一个分式，现在变成两个不同的数学结构：一个多项式部分，以及一个能够使用对数积分公式的余数部分。

### What If the Remainder Is More Complicated?

考虑

$$
\int\frac{x^3+2x^2+4x+1}{x^2+1}dx.
$$

先做长除法：

$$
\begin{aligned}
x^3+2x^2+4x+1&=x(x^2+1)+(2x^2+3x+1)\\
&=(x+2)(x^2+1)+(3x-1).
\end{aligned}
$$

因此

$$
\frac{x^3+2x^2+4x+1}{x^2+1}=x+2+\frac{3x-1}{x^2+1}.
$$

与上一个例子不同，这次余数不是常数。可是 $3x-1$ 仍然可以拆成两项：$3x$ 能匹配分母导数 $2x$，而 $-1$ 可以匹配 $1/(1+x^2)$ 的标准形式。

$$
\begin{aligned}
\int\frac{x^3+2x^2+4x+1}{x^2+1}dx
&=\int(x+2)dx+\frac32\int\frac{2x}{x^2+1}dx-\int\frac{dx}{x^2+1}\\
&=\boxed{\frac{x^2}{2}+2x+\frac32\ln(1+x^2)-\arctan x+C}.
\end{aligned}
$$

这个例子展示了一个重要的顺序：先通过 Polynomial Division 去除不必要的高次结构，再判断剩下的部分是否能通过换元或者基本公式处理。

长除法并不保证所有余数积分都立即可解，它只是完成了一次有明确目标的简化。

## Completing the Square — Finding the Standard Quadratic

接下来考虑另一种困难：

$$
\int\frac7{x^2-6x+25}dx.
$$

如果我们看到分母是二次多项式，可能会想起两种熟悉的公式：

$$
\int\frac{dx}{x^2+a^2}=\frac1a\arctan\frac xa+C,
\qquad
\int\frac{g'(x)}{g(x)}dx=\ln|g(x)|+C.
$$

原积分的分子是常数，不包含分母导数 $2x-6$，因此对数形式不能直接使用。而第一个公式似乎又缺少 $-6x$ 这一项。

这时值得研究的不是怎么积分，而是 $x^2-6x+25$ 究竟是什么形状。

因为

$$
(x-3)^2=x^2-6x+9,
$$

我们可以在原式中同时加减 9：

$$
x^2-6x+25=(x-3)^2+16=(x-3)^2+4^2.
$$

在这个形式中，原本的二次项和一次项被组合成一个平方项。抛物线的最低点在 $x=3$，最小值是 16。将坐标原点移动到 $x=3$，原来的函数就变成以零为中心的标准二次结构。

令 $u=x-3$，$du=dx$，于是

$$
\begin{aligned}
\int\frac7{x^2-6x+25}dx
&=7\int\frac{du}{u^2+4^2}\\
&=\frac74\arctan\frac u4+C\\
&=\boxed{\frac74\arctan\frac{x-3}{4}+C}.
\end{aligned}
$$

**Completing the square** 并没有近似或改变原来的函数，只是将它写在一个更适合观察的坐标系中。

一般地，当 $a\ne0$ 时，

$$
\begin{aligned}
ax^2+bx+c
&=a\left[x^2+\frac ba x+\frac ca\right]\\
&=a\left[\left(x+\frac b{2a}\right)^2+\frac{4ac-b^2}{4a^2}\right].
\end{aligned}
$$

如果 $4ac-b^2>0$，令 $u=x+b/(2a)$，$k=\sqrt{4ac-b^2}/(2|a|)>0$，便有

$$
\int\frac{dx}{ax^2+bx+c}
=\frac1a\int\frac{du}{u^2+k^2}
=\boxed{\frac1{ak}\arctan\frac{u}{k}+C}.
$$

这个推导也说明，不能因为分母是二次函数就一律使用 arctangent。决定标准形式的是配方后的常数项符号。

| Expression | Completed square | Integration structure |
|---|---|---|
| $x^2-6x+25$ | $(x-3)^2+16$ | Arctangent |
| $x^2-6x+9$ | $(x-3)^2$ | Power Rule |
| $x^2-6x+5$ | $(x-3)^2-4$ | Factored denominator; logarithmic forms after decomposition |

例如第二行的倒数积分为 $-1/(x-3)+C$，不是反三角函数。第三行有两个零点 $1,5$，因此必须在不经过零点的区间上处理；而第一行不存在实数零点。

## Discovering the Missing Numerator

配方与换元还可以结合使用。考虑

$$
\int\frac{2x+1}{x^2-6x+25}dx.
$$

这里分子既不是常数，也不完全等于分母的导数。是否一定要寻找新的积分法？

设 $Q(x)=x^2-6x+25$，则 $Q'(x)=2x-6$。我们希望分子包含 $Q'$，所以让它主动出现：

$$
2x+1=(2x-6)+7=Q'(x)+7.
$$

于是

$$
\begin{aligned}
\int\frac{2x+1}{Q(x)}dx
&=\int\frac{Q'(x)}{Q(x)}dx+\int\frac7{Q(x)}dx\\
&=\boxed{\ln(x^2-6x+25)+\frac74\arctan\frac{x-3}{4}+C}.
\end{aligned}
$$

由于 $Q(x)\ge16>0$，对数不必写绝对值。第一个积分由 Substitution 解决，第二个积分正是前面完成平方的例子。

这一观察可以推广。对于 $Q(x)=ax^2+bx+c$，$a\ne0$，任意一次式 $mx+n$ 均可写成

$$
mx+n=\frac{m}{2a}(2ax+b)+\left(n-\frac{mb}{2a}\right).
$$

因此

$$
\int\frac{mx+n}{Q(x)}dx
=\frac{m}{2a}\ln|Q(x)|+\left(n-\frac{mb}{2a}\right)\int\frac{dx}{Q(x)},
$$

其中右侧的积分常数统一归入最后的 $C$。剩余的倒数积分再根据配方所得形式处理。

这种做法比盲目拆分分子更有方向感：我们先确定希望获得什么数学结构，再倒推应该怎样改写表达式。

## A Small Warning About Simplification

代数变形必须保留原来的定义域。例如

$$
\frac{x^2-1}{x-1}=x+1\qquad(x\ne1).
$$

虽然化简后的 $x+1$ 在整个实数轴上都有定义，但原式在 $x=1$ 不存在。因而原式的原函数是 $x^2/2+x+C$，分别定义在 $(-\infty,1)$ 和 $(1,\infty)$ 上，两个常数可以独立选择。

另一个常见错误是将分母的加法拆开：

$$
\frac1{u^2+4}\ne\frac1{u^2}+\frac14.
$$

积分的 Linearity 适用于被积函数的和，而不允许随意改变一个分式内部的运算。

长除法是通过多项式次数揭示结构；配方是通过移动中心揭示结构；分子重组是通过寻找导数揭示结构。它们没有创造新的积分公式，而是帮助我们找到原本已经存在于表达式中的公式。
