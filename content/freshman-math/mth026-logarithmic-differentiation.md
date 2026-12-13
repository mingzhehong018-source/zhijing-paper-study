<!-- node_id: mth026-logarithmic-differentiation -->
# Logarithmic Differentiation

*对数求导法 · MTH026 · §3.7, §3.9*

**当乘积、商或变化的指数使求导变得复杂时，对数可以先改变运算的结构，再让我们用已经掌握的规则研究变化。**

我们已经学会了两种看起来十分相似的函数的求导：

$$\frac{d}{dx}x^3=3x^2,\qquad \frac{d}{dx}3^x=3^x\ln3.$$

第一个函数中，底数在改变，指数保持不变；第二个函数中，底数保持不变，指数在改变。

那么，如果底数和指数都在改变呢？

$$y=x^x,\qquad x>0.$$

使用 Power Rule，似乎应该得到 $x\cdot x^{x-1}=x^x$；使用 Exponential Rule，又似乎应该得到 $x^x\ln x$。但这两个答案都忽略了另一处 $x$ 的变化。

我们需要一种方法，把同时发生的两种变化都考虑进去。与其直接处理这个变化中的幂，不如先寻找一个更容易求导、又能保留全部信息的表达式。

## Finding a Different Representation

Logarithm 有一个极为重要的性质：它可以改变表达式中运算的层次。

对于 $a,b>0$ 和任意实数 $r$，

$$\begin{aligned}
\ln(ab)&=\ln a+\ln b,\\
\ln(a/b)&=\ln a-\ln b,\\
\ln(a^r)&=r\ln a.
\end{aligned}$$

这三个等式不仅是计算对数的规则，还可以帮助我们把复杂的求导任务拆解成更简单的任务。

例如，原来的函数 $y=x^x$ 满足

$$\ln y=x\ln x.$$

右边不再是一个底数和指数同时变化的幂，而变成两个函数的乘积，我们已经知道如何处理。

两边对 $x$ 求导。注意 $y=y(x)$，左边应用 Chain Rule，右边应用 Product Rule：

$$\frac{y'}{y}=\ln x+x\frac1x=\ln x+1.$$

最后乘回 $y$，再恢复原函数：

$$\boxed{y'=x^x(\ln x+1).}$$

现在重新观察最开始的两个猜测：

$$y'=\underbrace{x^x}_{\text{change of base}}+\underbrace{x^x\ln x}_{\text{change of exponent}}.$$

两个猜测恰好各自捕捉到了一种变化所贡献的一阶项。错误不是在于它们完全没有道理，而在于它们都把一个仍然在变化的量当成了常数。

还可以用另一种方式验证。根据实数幂的定义，$x^x=e^{x\ln x}$，所以

$$\frac{d}{dx}e^{x\ln x}=e^{x\ln x}(\ln x+1)=x^x(\ln x+1).$$

两条计算路径完全一致。

## Definition — Logarithmic Differentiation

Logarithmic differentiation is a method of finding the derivative of a function by taking the natural logarithm of its expression (or its absolute value where the function is nonzero), differentiating implicitly, and then solving for the original derivative.

若 $y=f(x)>0$，则

$$\ln y=\ln f(x),\qquad \frac{y'}y=\frac{d}{dx}\ln f(x).$$

所以

$$\boxed{f'(x)=f(x)\frac{d}{dx}\ln f(x).}$$

更一般地，在 $f$ 可导且 $f(x)\ne0$ 的地方，

$$\boxed{\frac{d}{dx}\ln|f(x)|=\frac{f'(x)}{f(x)}.}$$

为什么绝对值不会在右边额外留下符号？当 $f(x)>0$ 时直接使用 Chain Rule；当 $f(x)<0$ 时，连续性保证在该点附近仍然为负，因此

$$\frac{d}{dx}\ln(-f(x))=\frac{-f'(x)}{-f(x)}=\frac{f'(x)}{f(x)}.$$

这个公式保证我们不必为了使用对数求导，强行把所有原函数限制为正值。但若函数等于零，$\ln|f(x)|$ 本身便没有定义，需要另作处理。

## What Does the Logarithm Extract?

假设两家公司在某个时刻的收入分别为 100 万和 1000 万，收入增加的瞬时速度分别为每年 10 万和 100 万。两者的绝对变化率相差十倍，但相对于当前收入，它们的增长速度完全相同：

$$\frac{10}{100}=\frac{100}{1000}=0.1\ \text{year}^{-1}.$$

这种量叫作 Relative Rate of Change（相对变化率）。对于一个正的函数 $f$，

$$\begin{aligned}
\lim_{h\to0}\frac{[f(x+h)-f(x)]/f(x)}{h}
&=\frac{f'(x)}{f(x)}\\
&=(\ln f(x))'.
\end{aligned}$$

也就是说，对数函数的导数恰好提取了原函数的相对变化率，而不是绝对变化率。

这可以解释为什么乘积在对数求导中会如此简单。设 $y=u(x)v(x)$，且 $u,v$ 非零，则由 Product Rule，

$$\frac{y'}y=\frac{u'v+uv'}{uv}=\frac{u'}u+\frac{v'}v.$$

**两个量相乘，它们的瞬时相对变化率相加。**

从有限增量的角度也能看出原因。如果 $u$ 增加 $a$ 的比例，$v$ 增加 $b$ 的比例，则其乘积的相对增量为

$$(1+a)(1+b)-1=a+b+ab.$$

当 $a,b$ 都是一阶小量时，交叉项 $ab$ 比一阶项更快趋于零。因此，求导之后只保留两个相对变化率的和。对数求导只是让这个规律更容易被直接看见。

## The Variable-Exponent Power Rule

**Theorem — Differentiation of a Variable Power**

Let $u$ and $v$ be differentiable real-valued functions on an interval, with $u(x)>0$. Then $y=u(x)^{v(x)}$ is differentiable, and

$$\boxed{y'=u^v\left(v'\ln u+v\frac{u'}u\right).}$$

**Proof.** Since $u>0$, we have $y>0$ and

$$\ln y=v\ln u.$$

Differentiating both sides with respect to $x$ gives

$$\frac{y'}y=v'\ln u+v\frac{u'}u.$$

Multiplying by $y=u^v$ proves the formula. $\square$

这个公式实际上统一了之前的两个规则：

- 若 $v=r$ 是常数，$v'=0$，则 $(u^r)'=ru^{r-1}u'$。
- 若 $u=a>0$ 是常数，$u'=0$，则 $(a^v)'=a^v\ln a\,v'$。

当底数与指数都在变化时，两项都必须保留。

### Example — A Trigonometric Exponent

求 $y=(x^2+1)^{\sin x}$ 的导数。底数在全体实数上严格为正，因而可以取自然对数：

$$\ln y=\sin x\ln(x^2+1).$$

求导得到

$$\frac{y'}y=\cos x\ln(x^2+1)+\sin x\frac{2x}{x^2+1}.$$

所以

$$\boxed{y'=(x^2+1)^{\sin x}\left[\cos x\ln(x^2+1)+\frac{2x\sin x}{x^2+1}\right].}$$

例如在 $x=0$ 时，底数为 $1$，指数为 $0$，于是两个贡献项都为零，$y'(0)=0$。但原函数并不是常函数。再一次，某点没有一阶变化，不意味着附近完全没有变化。

## When Products and Quotients Become Long

设

$$y=\frac{(x^2+1)^3e^{2x}}{(x+2)^4},\qquad x\ne-2.$$

直接使用 Quotient Rule，会产生分子、分母的导数；分子的求导又需要 Product Rule 与 Chain Rule。如果表达式继续增加几个因子，书写量会迅速增长。

而这里 $y>0$。取对数后，

$$\ln y=3\ln(x^2+1)+2x-4\ln|x+2|.$$

每一个因子都变成了一个可以独立求导的项：

$$\frac{y'}y=\frac{6x}{x^2+1}+2-\frac4{x+2}.$$

因此

$$\boxed{y'=\frac{(x^2+1)^3e^{2x}}{(x+2)^4}\left(\frac{6x}{x^2+1}+2-\frac4{x+2}\right).}$$

这里没有必要将结果重新展开成一个很长的分式。保留乘积形式能够直接看出各个因子对相对变化率的贡献。

更一般地，若 $f=\prod_{i=1}^n u_i$ 且各个因子均非零，则

$$\frac{f'}f=\sum_{i=1}^n\frac{u_i'}{u_i}.$$

分母中的因子对应减号，常数幂对应系数。这并没有改变 Product Rule，而是提供了一种在复杂表达式中更容易实施的组织方式。

## Example — Radicals, Fractions and Domain Restrictions

讲义中的例子是

$$y=\frac{\sqrt{1-x^2}}{(x+1)^{2/3}}.$$

先确定定义域。分子要求 $-1\le x\le1$，分母要求 $x\ne-1$，所以原函数定义域为 $(-1,1]$。但在 $x=1$ 时函数值为零，无法取对数。我们先处理 $-1<x<1$。

$$\ln y=\frac12\ln(1-x^2)-\frac23\ln(x+1).$$

在这个区间内 $x+1>0$，故绝对值可以省略。对两边求导：

$$\frac{y'}y=-\frac{x}{1-x^2}-\frac{2}{3(x+1)}.$$

代回原函数：

$$\boxed{y'=\frac{\sqrt{1-x^2}}{(x+1)^{2/3}}\left(-\frac{x}{1-x^2}-\frac{2}{3(x+1)}\right).}$$

也可以先将原函数化为

$$y=(1-x)^{1/2}(1+x)^{-1/6},\qquad -1<x<1,$$

从而得到更简单的相对变化率

$$\frac{y'}y=-\frac1{2(1-x)}-\frac1{6(1+x)}.$$

两种表达式等价，因为通分后都等于 $-(x+2)/[3(1-x^2)]$。这说明，在正式求导之前，先观察原表达式能否简化，往往比直接套用规则更有价值。

对于端点 $x=1$，对数法无法使用，但这并不是说我们可以直接断言原函数不可导。应回到单侧差商：

$$\frac{y(x)-y(1)}{x-1}=-\frac{(1+x)^{-1/6}}{\sqrt{1-x}}\longrightarrow-\infty\quad(x\to1^-).$$

因此该点没有有限左导数。

## A Zero Is Not Necessarily a Problem for the Original Function

考虑 $f(x)=x(x-1)$。对于 $x\ne0,1$，

$$\ln|f(x)|=\ln|x|+\ln|x-1|,$$

$$f'(x)=x(x-1)\left(\frac1x+\frac1{x-1}\right)=2x-1.$$

但我们不能把 $x=0$ 或 $1$ 直接代入中间带分母的表达式。对数求导在这两点不合法。

原函数却完全可以求导，因为 $f(x)=x^2-x$ 是多项式，所以 $f'(0)=-1$，$f'(1)=1$。

这个例子区分了两种不同的限制：一种是原函数的可导性，另一种是我们选择的计算方法的适用范围。后者不应该被误认为前者。

因此，当表达式是简单的和差，或者在所求点上等于零时，普通求导可能比对数求导更自然。当表达式含有大量乘积、商、幂，或者底数与指数同时变化时，Logarithmic Differentiation 的优势才真正显现。

对数求导的思想并不是「多取一次对数」，而是主动更换表达问题的方式：让原本彼此耦合的乘法结构变成相加的局部贡献，再将相对变化率还原为原函数的绝对变化率。
