<!-- node_id: mth026-product-quotient -->
# Product and Quotient Rules

乘积与商的求导 · MTH026 / §3.3

**当两个彼此变化的量相乘时，结果的变化来自两个方向：第一个量的改变，以及第二个量的改变。**

假设某企业目前每月出售 $q=1000$ 件商品，每件售价 $p=100$ 元。随着月份推进，在某个时刻，销量以每月 $50$ 件的局部速率增加，而售价以每月 $2$ 元的局部速率下降。

收入 $R=pq$ 正在增加还是减少？

销量的增长带来更多收入，价格的下降带来更少收入。但不能只比较 $50$ 与 $2$，它们甚至具有不同的单位。也不能把这两个变化率相乘：收入变化并不是由两个新增部分的乘积决定的。

要解决这个问题，首先需要研究乘积的真实变化是怎样构成的。

## Where Does the Change of a Product Come From?

设 $u=f(x)$，$v=g(x)$，并令 $P=uv$。当 $x$ 增加 $h$ 时，$u$ 和 $v$ 分别产生增量 $\Delta u$ 和 $\Delta v$。

新的乘积是

$$P+\Delta P=(u+\Delta u)(v+\Delta v).$$

因此

$$\boxed{\Delta P=v\Delta u+u\Delta v+\Delta u\Delta v.}$$

如果把乘积想象成一个长方形的面积，对于正的边长和正的增量，这三个部分具有直观的几何意义。

```text
                 u               Δu
          ┌──────────────────┬────────┐
      Δv  │      u·Δv        │ Δu·Δv  │
          ├──────────────────┼────────┤
          │                  │        │
       v  │        uv        │ v·Δu   │
          │                  │        │
          └──────────────────┴────────┘
```

原来的面积 $uv$ 不属于新增部分。新增面积由两条狭长区域和一个小角落组成。即使两个量为负或增量为负，上面的代数等式仍然成立。

现在考虑一个足够小的输入增量 $h$。如果 $f$ 和 $g$ 在 $x$ 处可导，那么

$$\frac{\Delta u}{h}\to f'(x),\qquad \frac{\Delta v}{h}\to g'(x).$$

也就是说，两个增量都具有有限的一阶变化率。

将精确的面积变化公式除以 $h$，得到

$$\frac{\Delta P}{h}=v\frac{\Delta u}{h}+u\frac{\Delta v}{h}+\frac{\Delta u}{h}\Delta v.$$

前两项将各自保留一个变化率，而最后一项是一个有限趋近的差商与一个趋近于零的增量的乘积。

由于可导函数必连续，$\Delta v\to0$，所以最后一项趋于零。

Product Rule 就这样自然出现了。

## Theorem — Product Rule

If $f$ and $g$ are differentiable at $x$, then their product $fg$ is differentiable at $x$ and

$$\boxed{(fg)'(x)=f'(x)g(x)+f(x)g'(x).}$$

**Proof.** Set $\Delta u=f(x+h)-f(x)$ and $\Delta v=g(x+h)-g(x)$. For $h\ne0$,

$$\frac{(fg)(x+h)-(fg)(x)}h=g(x)\frac{\Delta u}h+f(x)\frac{\Delta v}h+\frac{\Delta u}h\Delta v.$$

Differentiability implies that $\Delta u/h\to f'(x)$, $\Delta v/h\to g'(x)$ and $\Delta v\to0$. Taking the limit gives

$$\begin{aligned}
(fg)'(x)&=g(x)f'(x)+f(x)g'(x)+f'(x)\cdot0\\
&=f'(x)g(x)+f(x)g'(x).\qquad\square
\end{aligned}$$

这个结论与 Sum Rule 有一个关键区别：乘积的导数不仅取决于两个函数的变化率，还取决于它们当前的函数值。

例如，$f$ 与 $f+100$ 有相同的导数，但将它们分别与 $g$ 相乘，导数之差会变成 $100g'$。原本对单独求导不重要的绝对高度，一旦参与乘法，就可能影响整体的变化。

## Return to the Revenue Problem

将开头的销售模型写为时间的函数：

$$R(t)=p(t)q(t).$$

由 Product Rule，

$$R'(t)=p'(t)q(t)+p(t)q'(t).$$

在所讨论的时刻，代入 $p=100$、$q=1000$、$p'=-2$、$q'=50$：

$$\begin{aligned}
R'&=(-2)\cdot1000+100\cdot50\\
&=-2000+5000\\
&=\boxed{3000\ \text{元/月}}.
\end{aligned}$$

这里的 $R$ 是以元计量的当月收入指标，时间以月计量；$R'$ 表示这个指标随时间的局部变化率，而不是当月收入本身。

价格下降的影响取决于当前出售了多少商品；销量增加的影响取决于当前每件商品价值多少。两项贡献合计后，收入仍在增长。

如果实际经过一个月后，售价恰好下降 $2$ 元、销量恰好增加 $50$ 件，则收入的精确增量为

$$98\cdot1050-100\cdot1000=2900\ \text{元}.$$

比一阶估计的 $3000$ 元少 $100$ 元。这正是乘积增量公式中被一阶近似忽略的 $\Delta p\Delta q=(-2)\cdot50$。导数给出的局部变化率，与有限时间后的精确变化量，仍然是不同的概念。

## When There Are More Than Two Factors

Product Rule 可以重复应用。例如，若 $f,g,k$ 都可导，

$$\begin{aligned}
(fgk)'&=[(fg)k]'\\
&=(fg)'k+fgk'\\
&=f'gk+fg'k+fgk'.
\end{aligned}$$

每一项只有一个因子被求导，其余因子保持原值。

这也解释了为什么 $(x^n)'=nx^{n-1}$：对 $n$ 个相同因子逐一求导，会出现 $n$ 个相同的 $x^{n-1}$。

例如

$$y=(x^2+1)(x^3-2x)$$

的导数是

$$\begin{aligned}
y'&=2x(x^3-2x)+(x^2+1)(3x^2-2)\\
&=\boxed{5x^4-3x^2-2}.
\end{aligned}$$

也可以先展开原式 $y=x^5-x^3-2x$ 再求导，两条路径必须得到相同结果。这提供了一个检验计算的简单方式。

## The Reciprocal — Why Does the Sign Reverse?

乘法中，两个正因子的增长通常都会推动乘积增长。但如果一个量出现在分母中，它的作用方向会发生改变。

令 $r(x)=1/g(x)$，其中 $g$ 在 $x$ 处可导且 $g(x)\ne0$。

当 $x$ 改变时，倒数的变化量为

$$\frac1{g(x+h)}-\frac1{g(x)}=-\frac{g(x+h)-g(x)}{g(x+h)g(x)}.$$

注意右边的负号来自通分，而不是记忆规则。由于 $g$ 在 $x$ 处可导，所以它连续。又因 $g(x)\ne0$，对充分小的 $h$，$g(x+h)$ 也非零。

**Theorem — Reciprocal Rule**

If $g$ is differentiable at $x$ and $g(x)\ne0$, then

$$\boxed{\left(\frac1g\right)'(x)=-\frac{g'(x)}{g(x)^2}.}$$

**Proof.** Dividing the preceding identity by $h$ and taking limits,

$$\begin{aligned}
\left(\frac1g\right)'(x)&=\lim_{h\to0}\left[-\frac1{g(x+h)g(x)}\cdot\frac{g(x+h)-g(x)}h\right]\\
&=-\frac{g'(x)}{g(x)^2}.\qquad\square
\end{aligned}$$

平方分母意味着：当分母的绝对值很小时，倒数可能对分母的变化非常敏感。例如 $y=1/x$，在 $x=1$ 处斜率为 $-1$，在 $x=0.1$ 处斜率为 $-100$。

这里的巨大变化率不是因为输入变化得更多，而是倒数函数本身在接近零时拥有很高的局部敏感性。

## Theorem — Quotient Rule

If $f$ and $g$ are differentiable at $x$ and $g(x)\ne0$, then $f/g$ is differentiable at $x$ and

$$\boxed{\left(\frac fg\right)'(x)=\frac{f'(x)g(x)-f(x)g'(x)}{g(x)^2}.}$$

**Proof.** Rewrite division as multiplication by a reciprocal:

$$\frac fg=f\cdot\frac1g.$$

By the Product Rule and Reciprocal Rule,

$$\begin{aligned}
\left(\frac fg\right)'&=f'\frac1g+f\left(-\frac{g'}{g^2}\right)\\
&=\frac{f'g-fg'}{g^2}.\qquad\square
\end{aligned}$$

如此，Quotient Rule 不需要被当成一条独立而复杂的公式记忆。它其实就是 Product Rule 与 Reciprocal Rule 的组合。

## Choosing an Equivalent Representation

求

$$y=\frac{x^2+1}{x-1},\qquad x\ne1$$

的导数。按照 Quotient Rule，

$$\begin{aligned}
y'&=\frac{2x(x-1)-(x^2+1)}{(x-1)^2}\\
&=\boxed{\frac{x^2-2x-1}{(x-1)^2}}.
\end{aligned}$$

不过，通过 Polynomial Division，可以将原函数改写成

$$y=x+1+\frac2{x-1}.$$

应用基本求导与 Reciprocal Rule，得到

$$y'=1-\frac2{(x-1)^2}=\frac{x^2-2x-1}{(x-1)^2}.$$

两种解法一样正确，第二种形式却让导数的性质更容易观察：当 $x$ 远离 $1$ 时，导数趋向 $1$；当 $x$ 接近 $1$ 时，导数趋向负无穷。

代数变形并不只是缩短计算，它还能暴露原表达式中隐藏的变化结构。

需要注意，化简不能擅自扩大原函数的定义域。例如

$$\frac{x^2-1}{x-1}=x+1\qquad(x\ne1).$$

它的导数在 $x\ne1$ 时等于 $1$，但原函数在 $x=1$ 处仍未定义，不能直接声称其在 $1$ 处可导。如果另行定义 $f(1)=2$，才得到一个可在该点求导的新函数。

## When Both Quantities Increase, What Happens to Their Ratio?

比值在现实中经常被用来衡量一种效率。例如，若 $f(t)$ 为正的产出，$g(t)$ 为正的投入，则 $E(t)=f(t)/g(t)$ 可以表示单位投入的产出。

产出上升是否必然意味着效率上升？如果投入也在上升，答案取决于两者的 **Relative Rate of Change（相对变化率）**。

将 Quotient Rule 改写：

$$\begin{aligned}
\frac{E'}E&=\frac{(f'g-fg')/g^2}{f/g}\\
&=\frac{f'}f-\frac{g'}g.
\end{aligned}$$

因此对于正的 $f,g$，

$$\boxed{E'>0\quad\Longleftrightarrow\quad\frac{f'}f>\frac{g'}g.}$$

例如，某系统目前的产出为 $200$ 单位，投入为 $100$ 单位，产出变化率为 $10$ 单位/天，投入变化率为 $8$ 单位/天。两者都在增长，但

$$\frac{f'}f=5\%\text{/day},\qquad\frac{g'}g=8\%\text{/day}.$$

所以效率的变化率为

$$E'=2(0.05-0.08)=-0.06\ \text{/day}.$$

这揭示了一个仅观察绝对增量可能看不到的事实：一个系统的产出可以增长，而效率同时下降。

Product Rule 与 Quotient Rule 最值得理解的，不只是符号如何排列。它们告诉我们，当若干变化的量彼此组合时，整体的变化究竟由哪些局部贡献决定。
