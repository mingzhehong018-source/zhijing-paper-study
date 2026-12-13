# Limits at Infinity

*无穷远处的极限 · MTH026 / §2.4*

**Node ID:** `mth026-limits-at-infinity`

一家印刷厂接到订单。假设每一批印刷都需要 500 元的固定准备成本，而每增加一本书，需要额外支付 3 元。印刷 $x$ 本书时，平均成本为

$$A(x)=\frac{500+3x}{x}=3+\frac{500}{x}.$$

| 印刷数量 $x$ | 平均成本（元/本） |
|---:|---:|
| 100 | 8 |
| 1,000 | 3.5 |
| 10,000 | 3.05 |
| 100,000 | 3.005 |

在这个简化的成本模型里，无论印多少本书，平均成本始终大于 3 元。但只要印刷数量足够多，平均成本就可以任意接近 3 元。

3 元并不是某一次印刷实现的平均成本，而是长期规模扩大后，固定成本被不断摊薄所留下的结果。

这正是 Limits at Infinity 所研究的现象：**当输入不再被任何有限范围限制，哪些因素仍然能够影响输出？**

## Definition — Limit at Infinity

Let $f$ be defined for all sufficiently large positive real numbers. We say that $f(x)$ tends to $L$ as $x$ tends to positive infinity, written

$$\lim_{x\to+\infty}f(x)=L,$$

if for every $\varepsilon>0$ there exists $M>0$ such that

$$x>M\implies |f(x)-L|<\varepsilon.$$

Similarly, if $f$ is defined for all sufficiently large negative real numbers, then

$$\lim_{x\to-\infty}f(x)=L$$

means that for every $\varepsilon>0$ there exists $M>0$ such that

$$x<-M\implies |f(x)-L|<\varepsilon.$$

与有限点处的极限相比，这里的输入条件由一个越来越小的邻域变成了数轴上越来越远的尾部（Tail）。

```text
x → a:           ─────(──○──)─────         靠近某个有限点
x → +∞:          ──────────M══════▶        超过某个阈值
x → −∞:          ◀══════−M─────────        位于某个阈值左侧
```

无穷大不是一个能够代入函数的实数。我们不会计算 $f(\infty)$；我们是在讨论所有足够远的输入是否能同时满足给定的输出精度要求。

例如对于印刷模型，如果希望平均成本距离 3 元小于 0.01 元，则

$$\frac{500}{x}<0.01\quad\Longleftrightarrow\quad x>50,000.$$

若要求任意精度 $\varepsilon>0$，只需取 $M=500/\varepsilon$。模型本身只接受正整数数量，但其公式可以自然延伸到正实数，并满足上述定义。

## The Disappearing Building Blocks

对于任意正整数 $k$，都有

$$\boxed{\lim_{x\to+\infty}\frac1{x^k}=\lim_{x\to-\infty}\frac1{x^k}=0.}$$

理由很简单：

$$\left|\frac1{x^k}\right|=\frac1{|x|^k}.$$

给定 $\varepsilon>0$，取 $M=\varepsilon^{-1/k}$。只要 $|x|>M$，就有 $1/|x|^k<\varepsilon$。

对于负无穷远，奇数次幂的倒数从负的一侧趋于零，偶数次幂则从正的一侧趋于零。方向不同，最终极限却相同。

Main Limit Theorem 和 Squeeze Theorem 仍然适用于无穷远极限。证明的核心没有改变：只需把有限点邻域中的多个 $\delta$ 改为尾部中的多个阈值 $M$，并选择其中最大的阈值，让所有估计在同一段尾部内成立。

## Seeing Which Terms Matter: Rational Functions

考虑讲义中的函数

$$f(x)=\frac{x}{1+x^2}.$$

当 $x$ 很大时，分子和分母都很大。凭借符号 $\infty/\infty$ 无法判断比值，因为它没有告诉我们谁增长得更快。

我们可以将整个分式的分子与分母同时除以 $x^2$：

$$\frac{x}{1+x^2}=\frac{1/x}{1+1/x^2},\qquad x\ne0.$$

原函数没有被近似，也没有丢掉任何项。只是改变了观察尺度，使得无法直接比较的两个大数变成了可以利用极限定理处理的小数。

$$\lim_{x\to\pm\infty}\frac{x}{1+x^2}=\frac{0}{1+0}=0.$$

同样的思路可以推广。对于多项式

$$P(x)=a_mx^m+a_{m-1}x^{m-1}+\cdots+a_0,\quad a_m\ne0,$$

提取其 Leading Term（最高次项）中的幂：

$$\frac{P(x)}{x^m}=a_m+\frac{a_{m-1}}x+\cdots+\frac{a_0}{x^m}\to a_m.$$

这就是为什么最高次项在无穷远处占主导地位。低次项未必变小，但**它们相对于最高次幂的比例**趋于零。

例如 $1000x$ 与 $x^2$ 比较时，在 $x=10$ 处前者大得多；在 $x=10^6$ 处，前者仅为后者的 $0.001$ 倍。最高次项的优势不是对每一个输入都成立，而是无穷远处的最终行为。

**Theorem — Leading-Term Rule for Rational Functions**

Let $P,Q$ be nonzero polynomials of degrees $m,n$, with leading coefficients $a_m,b_n$, respectively. Then as $x\to+\infty$ or $x\to-\infty$:

- If $m<n$, then $P(x)/Q(x)\to0$.
- If $m=n$, then $P(x)/Q(x)\to a_m/b_n$.
- If $m>n$, then $|P(x)/Q(x)|\to+\infty$; its eventual sign is the sign of $(a_m/b_n)x^{m-n}$.

**Derivation.** 对足够大的 $|x|$，

$$\frac{P(x)}{Q(x)}=x^{m-n}\frac{P(x)/x^m}{Q(x)/x^n}.$$

右边最后一个分式趋于非零常数 $a_m/b_n$。由于它的分母最终远离零，商法则可以安全使用。剩下的行为取决于 $x^{m-n}$：负指数趋零，零指数恒为 1，正指数的绝对值无限增大。在最后一种情况，由 Local Sign Preservation，系数比值最终与其非零极限同号，并且其绝对值有固定正下界，所以乘积的绝对值也无限增大。

例如

$$\lim_{x\to-\infty}\frac{2x^3}{1+x^3}=\lim_{x\to-\infty}\frac2{1+1/x^3}=2.$$

但若考察 $(-2x^3+1)/(x^2+4)$，最高次项之比为 $-2x$，所以右端趋于 $-\infty$，左端趋于 $+\infty$。只有在次数相等时，两个方向才必定给出相同的非零有限极限。

## The Information Lost in a Leading Term

仅仅知道最高次项，有时仍不足以确定极限。

考虑

$$\sqrt{x^2+2x}-x,\qquad x\to+\infty.$$

两个部分都与 $x$ 同阶，直接把平方根近似为 $x$，似乎得到 0。但是这样的近似恰好抹去了两个大数之间的微小差别。

例如 $x=100$ 时，$\sqrt{10200}-100\approx0.99505$，它并没有接近 0。

要保留差值信息，就需要使用 Rationalization（有理化）。乘以共轭式：

$$\begin{aligned}
\sqrt{x^2+2x}-x
&=\frac{(x^2+2x)-x^2}{\sqrt{x^2+2x}+x}\\
&=\frac{2x}{\sqrt{x^2+2x}+x}\\
&=\frac2{\sqrt{1+2/x}+1}\quad(x>0).
\end{aligned}$$

因此

$$\boxed{\lim_{x\to+\infty}(\sqrt{x^2+2x}-x)=1.}$$

这次变形先完成精确的相消，再通过适当的尺度提取，让原本被两个大数遮蔽的有限差值显现出来。

更一般地，对固定实数 $b$，当 $x\to+\infty$ 时，根式最终有定义，并且

$$\sqrt{x^2+bx}-x=\frac{b}{\sqrt{1+b/x}+1}\to\frac b2.$$

同样是两个各自趋于无穷大的量，它们的差可以趋于任意实数（只需改变 $b$），也可以发散。因此 $\infty-\infty$ 是 Indeterminate Form（未定式），而不是零。

## The Left Side Is Not a Mirror Copy

计算根式极限时，需要特别注意

$$\sqrt{x^2}=|x|=\begin{cases}x,&x\ge0,\\-x,&x<0.\end{cases}$$

例如

$$\frac{\sqrt{x^2+1}}x=\frac{|x|}{x}\sqrt{1+\frac1{x^2}}.$$

当 $x\to+\infty$，$|x|/x=1$；当 $x\to-\infty$，$|x|/x=-1$。故

$$\lim_{x\to+\infty}\frac{\sqrt{x^2+1}}x=1,\qquad
\lim_{x\to-\infty}\frac{\sqrt{x^2+1}}x=-1.$$

错误地把 $\sqrt{x^2}$ 始终写成 $x$，就会丢失左端的负号。

再回到前面的有理化例子：当 $x\to-\infty$ 时，$\sqrt{x^2+2x}$ 与 $-x$ 同阶，而不是与 $x$ 同阶。事实上，对于 $x<-2$，

$$\sqrt{x^2+2x}-x\ge -x\to+\infty.$$

两个方向的结论完全不同。

## What an Infinite Input Does Not Guarantee

有些函数在无穷远处不会接近任何确定的有限数。例如 $\sin x$ 一直在 $[-1,1]$ 之间振荡。取 $x=\pi/2+2n\pi$ 与 $x=3\pi/2+2n\pi$，这两组任意大的输入分别给出 1 和 $-1$，无法落进共同的任意小误差带。

所以，无穷远处的极限并不是“把输入取得很大”之后必然出现的结果。它描述的是整个尾部的共同趋势：过去发生了多少变化并不重要，关键是能否找到一个阈值，使之后所有输入都满足同一精度要求。

---
*课程依据：Week 3 PDF pp. 2–10, 38–41。次数比较和一般化有理化为讲义方法的教学展开。*
