<!-- node_id: mth026-exp-log-derivatives -->
# Exponential and Logarithmic Derivatives

指数对数求导 · MTH026 / §3.9

**为什么自然指数函数 $e^x$ 的变化率，恰好等于它自己的函数值？**

在我们已经学过的函数中，求导通常意味着某种改变：$x^3$ 变成 $3x^2$，$\sin x$ 变成 $\cos x$。然而，指数函数 $e^x$ 在求导之后，仍然是原来的函数：

$$\frac{d}{dx}e^x=e^x.$$

这个公式很容易记住，却并不容易真正理解。指数增长为何拥有这种性质？更进一步，为什么是底数 $e$，而不是 $2$ 或 $10$？

要回答这些问题，我们先研究指数函数的反函数。Logarithm 将原本难以处理的乘法变化转化为加法变化，而这恰好使导数的定义变得可以计算。

## Logarithms Measure Proportional Change

假设两个量分别从 $1$ 增长到 $2$、从 $100$ 增长到 $101$。它们的绝对增量都是 $1$，但第一个量增加了一倍，第二个量只增加了 $1\%$。

Natural Logarithm（自然对数）会对这两种变化给出不同的判断：

$$\ln2-\ln1=\ln2\approx0.6931,$$

$$\ln101-\ln100=\ln(1.01)\approx0.00995.$$

原因是对数的变化量不仅取决于新增了多少，还取决于原来的量有多大：

$$\boxed{\ln(x+h)-\ln x=\ln\left(1+\frac hx\right).}$$

其中 $h/x$ 正是 Relative Change（相对变化量）。只要相对变化量相同，对数的增量就完全相同，而不论原来的 $x$ 是 $1$ 还是 $100$。

| Initial value $x$ | Increment $h$ | Relative change $h/x$ | Logarithmic increment |
|---:|---:|---:|---:|
| 1 | 0.01 | 0.01 | $\ln 1.01$ |
| 10 | 0.10 | 0.01 | $\ln 1.01$ |
| 100 | 1.00 | 0.01 | $\ln 1.01$ |

现在，我们可以尝试从这个关系直接推导对数的导数。

## Discovering the Derivative of the Natural Logarithm

设 $x>0$。根据 Derivative 的定义，

$$\begin{aligned}
\frac{d}{dx}\ln x
&=\lim_{h\to0}\frac{\ln(x+h)-\ln x}{h}\\
&=\lim_{h\to0}\frac1h\ln\left(1+\frac hx\right).
\end{aligned}$$

表达式中反复出现 $h/x$，因此自然地令

$$u=\frac hx,\qquad h=xu.$$

由于 $x$ 是固定的正数，当 $h\to0$ 时 $u\to0$。于是

$$\frac{d}{dx}\ln x=\frac1x\lim_{u\to0}\frac{\ln(1+u)}u.$$

这一步非常重要：我们将一个随 $x$ 改变的差商分解成了两个部分。

- $1/x$：取决于我们从多大的初始值开始。
- $\displaystyle\lim_{u\to0}\frac{\ln(1+u)}u$：完全不取决于 $x$ 的常数。

这个常数是什么？利用对数的幂法则，

$$\frac{\ln(1+u)}u=\ln\left((1+u)^{1/u}\right),\qquad u\ne0,\quad 1+u>0.$$

在学习 Second Important Limit 时，我们已经认识了常数 $e$：

$$\lim_{u\to0}(1+u)^{1/u}=e.$$

由于 $\ln$ 在 $e>0$ 处连续，

$$\lim_{u\to0}\ln\left((1+u)^{1/u}\right)=\ln e=1.$$

所以，

$$\boxed{\frac{d}{dx}\ln x=\frac1x,\qquad x>0.}$$

这就是从导数定义推导出来的完整结果。这里用到了之前学习的极限与对数的连续性，而没有预先假设对数可导。

它还给出了一个极有用的局部近似：

$$\ln(1+u)=u+o(u)\qquad(u\to0),$$

其中 $o(u)$ 表示除以 $u$ 后趋于零的误差。例如 $\ln1.01\approx0.01$，精确值约为 $0.00995033$。因此，小幅度的相对变化可以近似用对数增量表示。

在 $x=1$ 时，$\ln x$ 的切线斜率是 $1$。当 $x$ 变为 $10$，斜率降为 $0.1$。同样一个绝对增量，对一个已经很大的数所产生的对数变化更小。这正是刚才观察到的相对变化机制。

## Reversing the Logarithm

现在我们已知 $\ln x$ 的导数。由于 Exponential Function 是 Natural Logarithm 的反函数，我们可以利用 Inverse Function Theorem 得到一个新的结论，而不必重新处理指数函数的差商。

令

$$y=e^x\quad\Longleftrightarrow\quad x=\ln y.$$

对数函数在 $(0,\infty)$ 上严格递增，其导数 $1/y$ 始终不为零。因此反函数求导定理保证 $e^x$ 在整个实数轴上可导，而且

$$\frac{dy}{dx}=\frac1{dx/dy}=\frac1{1/y}=y=e^x.$$

于是

$$\boxed{\frac{d}{dx}e^x=e^x.}$$

```text
Natural logarithm                 Natural exponential
    y ── ln ──→ x                  x ── exp ──→ y
  local rate: 1/y                    local rate: y
                  (1/y) × y = 1
```

在对应点 $(y,x)$ 与 $(x,y)$ 上，一个函数的局部压缩程度，正好是另一个函数的局部放大程度的倒数。

特别地，在 $x=0$ 处，$e^0=1$，其斜率也是 $1$。在 $x=2$ 处，函数值为 $e^2$，斜率同样为 $e^2$。

## Why Every Exponential Function Grows Proportionally to Itself

刚刚我们得出了一个特殊底数的导数。是否其他指数函数也有类似性质？

设 $a>0$，考虑 $f(x)=a^x$。任意实数指数下都有

$$a^x=e^{x\ln a}.$$

利用 Chain Rule：

$$\begin{aligned}
\frac{d}{dx}a^x
&=\frac{d}{dx}e^{x\ln a}\\
&=e^{x\ln a}\cdot\ln a\\
&=\boxed{a^x\ln a}.
\end{aligned}$$

由于 $a^x>0$，我们可以再除以函数值：

$$\boxed{\frac{f'(x)}{f(x)}=\ln a.}$$

左边称为 Relative Rate of Change（相对变化率）。它不是每增加一个单位 $x$ 时函数值增加多少，而是函数此刻的瞬时变化率相对于自身大小的比例。

这揭示了指数函数共同的结构：尽管函数值与绝对变化率可以不断改变，相对变化率却始终是常数。

| Base $a$ | $f(0)$ | $f'(0)$ | Relative rate $f'/f$ |
|---|---:|---:|---:|
| $1/2$ | 1 | $-0.6931$ | $-0.6931$ |
| $1$ | 1 | 0 | 0 |
| $2$ | 1 | $0.6931$ | $0.6931$ |
| $e$ | 1 | 1 | 1 |
| $10$ | 1 | $2.3026$ | $2.3026$ |

所有这些曲线都经过 $(0,1)$，但它们在该点具有不同的斜率。其中只有 $a=e$ 时，$\ln a=1$，于是函数值与导数完全相等。

这就是 $e$ 的特殊性：**它是唯一使指数函数的相对变化率等于 $1$ 的正底数。**

## The Derivative of a Logarithm with Any Base

如果指数函数的底数改变，它的反函数也会改变。设

$$y=\log_a x,\qquad a>0,\quad a\ne1,\quad x>0.$$

那么 $a^y=x$。两边取自然对数，

$$y\ln a=\ln x,$$

因此得到 Change of Base Formula：

$$\log_a x=\frac{\ln x}{\ln a}.$$

分母是一个非零常数，于是由 Constant Multiple Rule，

$$\boxed{\frac{d}{dx}\log_a x=\frac1{x\ln a}.}$$

当 $a>1$ 时，$\ln a>0$，导数为正；当 $0<a<1$ 时，$\ln a<0$，导数为负。这与对数函数的单调性完全一致。

注意 $a=1$ 的情况：$1^x$ 是常数函数，导数为零，但它没有反函数，因此 $\log_1 x$ 根本没有定义。

**Theorem — Derivatives of Exponential and Logarithmic Functions**

For $x>0$,

$$\frac{d}{dx}\ln x=\frac1x,\qquad \frac{d}{dx}\log_a x=\frac1{x\ln a}\quad(a>0,\ a\ne1).$$

For every real $x$,

$$\frac{d}{dx}e^x=e^x,\qquad \frac{d}{dx}a^x=a^x\ln a\quad(a>0).$$

这些公式并不是四个互不相关的结论，而是从一个重要极限、一个反函数关系以及底数变换中依次产生的。

## When the Input Is Itself a Function

结合 Chain Rule，对于可导函数 $u(x)$，

$$\begin{aligned}
\frac{d}{dx}\ln u(x)&=\frac{u'(x)}{u(x)} &&(u(x)>0),\\
\frac{d}{dx}e^{u(x)}&=e^{u(x)}u'(x),\\
\frac{d}{dx}\log_a u(x)&=\frac{u'(x)}{u(x)\ln a} &&(u(x)>0),\\
\frac{d}{dx}a^{u(x)}&=a^{u(x)}\ln a\cdot u'(x).
\end{aligned}$$

例如，考虑两个不同的函数：

$$f(x)=\ln(1+x^2),\qquad g(x)=e^{-x^2}.$$

它们的内层函数分别是 $1+x^2$ 与 $-x^2$，因此

$$f'(x)=\frac{2x}{1+x^2},\qquad g'(x)=-2xe^{-x^2}.$$

两者的定义域都是 $\mathbb R$，因为 $1+x^2$ 始终为正，而指数函数的输入可以是任意实数。

再来看一个一般底数的复合函数：

$$y=2^{\sin x}.$$

指数的外层导数贡献 $2^{\sin x}\ln2$，内层导数贡献 $\cos x$，所以

$$\boxed{y'=2^{\sin x}\ln2\cos x.}$$

这些例子中，容易遗忘的不是指数或对数本身的公式，而是中间变量如何随着 $x$ 改变。

## Why the Absolute Value Does Not Leave an Extra Minus Sign

$\ln x$ 只对正数有定义。然而，我们经常遇到一个在整个非零实数轴上定义的函数：

$$F(x)=\ln|x|.$$

根据绝对值的定义，

$$F(x)=\begin{cases}\ln x,&x>0,\\\ln(-x),&x<0.\end{cases}$$

对第一部分求导，$F'(x)=1/x$。

对第二部分应用 Chain Rule：

$$F'(x)=\frac1{-x}\cdot(-1)=\frac1x.$$

所以两个分支居然给出完全相同的公式：

$$\boxed{\frac{d}{dx}\ln|x|=\frac1x,\qquad x\ne0.}$$

不要把它误写成 $1/|x|$。例如在 $x=-2$ 处，导数为 $-1/2$，不是 $1/2$。当负数向零移动时，其绝对值减小，对数值也减小，负斜率才符合实际变化方向。

进一步，若 $u$ 在某点可导且 $u(x)\ne0$，则

$$\boxed{\frac{d}{dx}\ln|u(x)|=\frac{u'(x)}{u(x)}.}$$

例如

$$\frac{d}{dx}\ln|x^2-4|=\frac{2x}{x^2-4},\qquad x\ne\pm2.$$

这个公式可以在三个不同的定义域区间上成立，却不能使原函数在 $\pm2$ 处突然拥有定义。

## A Growth Law Hidden in the Derivative

设某个理想化模型的数量为

$$P(t)=500\cdot2^{t/3},$$

其中 $t$ 以小时为单位。它每经过三个小时翻倍，但这并不意味着每小时增加固定数量。

求导：

$$P'(t)=500\cdot2^{t/3}\cdot\frac{\ln2}{3}=\frac{\ln2}{3}P(t).$$

因此

$$\frac{P'(t)}{P(t)}=\frac{\ln2}{3}\approx0.23105\ \mathrm{h}^{-1}.$$

在 $t=0$ 时，$P'(0)\approx115.52$ 单位/小时；在 $t=3$ 时，$P'(3)\approx231.05$ 单位/小时。绝对变化率翻倍，但相对变化率不变。

这里的 $23.105\%$ 每小时是瞬时相对变化率，而不是一小时的实际增长比例。一小时的精确增长比例应当为 $2^{1/3}-1\approx25.99\%$。

如果对数量取自然对数，

$$\ln P(t)=\ln500+\frac{\ln2}{3}t,$$

原来弯曲的指数增长就变成了一条直线。

从这一点看，指数与对数的导数描述了同一个数学机制的两个方向：指数函数将恒定的相对变化率转化为不断改变的绝对变化；自然对数则将这种相对变化重新转化为普通的一阶变化。之后的 Logarithmic Differentiation 与 Differential Equations 都会继续使用这一关系。
