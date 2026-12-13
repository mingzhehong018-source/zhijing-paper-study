# Exponential and Logarithmic Functions

*指数与对数函数 · MTH026 / §1.7*

**Node ID:** `mth026-exponential-log`

**指数函数把相同的时间间隔转化为相同的变化倍数，而对数让我们从变化倍数反推出所需的时间。**

假设两款小游戏都给了你 100 点初始积分，并且你暂时不消费积分。第一款游戏每回合奖励固定的 20 点；第二款游戏每回合奖励当前积分的 20%（为便于研究，允许积分取小数）。

第一回合，两种奖励完全相同。如果你打算攒到 200 点再兑换奖励，你会选择哪一种规则？它们什么时候会拉开差距？

把每回合看作一个时间单位，两种积分规则正好对应两种不同的增长过程：

| Time $t$ | Fixed increment | Fixed proportion |
|---:|---:|---:|
| 0 | 100 | 100 |
| 1 | 120 | 120 |
| 2 | 140 | 144 |
| 3 | 160 | 172.8 |
| 4 | 180 | 207.36 |

第一步的增加完全一样，但下一步已经不同。因为第一种增长只依赖过去的时间，第二种增长还依赖已经累积起来的数量。

线性模型用加法积累变化，指数模型用乘法积累变化：

$$L(t)=100+20t,\qquad E(t)=100(1.2)^t.$$

这里最值得观察的不是“指数增长更快”，而是 **指数函数把相同的时间间隔转化为相同的比例变化**。对数函数则反向寻找：要完成这样的比例变化，需要经过多少时间？

## From Repeated Multiplication to a Function

**Definition — Exponential Function**

For a real constant $a>0$, $a\ne1$, the exponential function with base $a$ is

$$f(x)=a^x,\qquad x\in\mathbb R.$$

Its domain is $\mathbb R$ and its range is $(0,+\infty)$.

对正整数 $n$，$a^n$ 是 $n$ 个 $a$ 相乘。为了使指数运算能够一致地扩展到其他输入，我们希望保留基本关系

$$a^{x+y}=a^xa^y.$$

由于 $a^1=a$，若令 $y=0$，这个等式要求 $a^0=1$；若令 $y=-x$，它要求 $a^{-x}=1/a^x$。

分数指数也可以从相同要求获得。例如 $(a^{1/2})^2=a$，取正根便有 $a^{1/2}=\sqrt a$；一般地，对 $n\in\mathbb N$、$m\in\mathbb Z$，$a^{m/n}=\sqrt[n]{a^m}$。

无理数指数通过连续扩展定义，使得有理指数逼近任意实指数时，相应的函数值也具有确定的极限。严格的实指数构造需要后续极限理论，这里使用课件中的标准实指数函数及其性质。

为什么要求 $a>0$？如果 $a<0$，例如 $a=-2$，则 $(-2)^{1/2}$ 在实数范围内没有定义，不能产生定义域为整个实数集的指数函数。若 $a=0$，负指数需要除以零。若 $a=1$，$1^x=1$ 是常数函数，不能建立后面需要的反函数。

## The Base Determines the Direction

当 $a>1$ 时，$a^x$ 严格递增；当 $0<a<1$ 时，$a^x$ 严格递减。

考察两个互为倒数的底数：

| $x$ | -2 | -1 | 0 | 1 | 2 |
|---|---:|---:|---:|---:|---:|
| $2^x$ | 1/4 | 1/2 | 1 | 2 | 4 |
| $(1/2)^x$ | 4 | 2 | 1 | 1/2 | 1/4 |

两个图像都经过 $(0,1)$，且始终位于 $x$ 轴上方。由于 $(1/2)^x=2^{-x}$，它们关于 $y$ 轴对称。对于底数 2，左侧无限接近 0，右侧无限增长；对于底数 $1/2$，这两个方向交换。

用指数运算法则可以解释单调性：若 $x_2>x_1$，则 $h=x_2-x_1>0$，

$$\frac{a^{x_2}}{a^{x_1}}=a^h.$$

当 $a>1$ 时，正指数 $a^h>1$，所以 $a^{x_2}>a^{x_1}$；当 $0<a<1$ 时，$a^h<1$，所以不等式反向。

更一般地，对任意固定步长 $h$，有

$$\boxed{\frac{a^{x+h}}{a^x}=a^h.}$$

比例与起始位置 $x$ 无关。假设一种物质每过 3 小时剩下一半，那么连续的指数模型可以写成

$$Q(t)=Q_0\left(\frac12\right)^{t/3}.$$

不论从第 1 小时还是第 10 小时开始观察，接下来 3 小时内剩余量都会变为原来的一半。这是模型中的固定比例特征，不是所有现实衰减过程都必须遵循的规律。

## The Laws of Exponents

**Theorem — Exponent Laws**

For $a,b>0$ and $u,v\in\mathbb R$,

$$\begin{aligned}
a^0&=1,&a^{-u}&=\frac1{a^u},\\
a^ua^v&=a^{u+v},&\frac{a^u}{a^v}&=a^{u-v},\\
(a^u)^v&=a^{uv},&(ab)^u&=a^ub^u,\\
(a/b)^u&=a^u/b^u.
\end{aligned}$$

这些运算不是彼此无关的记忆条目。它们反映了乘法结构，例如 $(a^u)^v$ 是在一次指数变化之后再进行乘方，所以指数相乘；$a^ua^v$ 则是将相同底数的两次乘法贡献结合起来，所以指数相加。

注意 $a^u+a^v$ 并没有相同的合并法则。比如 $2^2+2^3=12$，并不等于 $2^{2+3}=32$。

## Reversing the Exponential Process

假设增长量由 100 变为 200，每个时间单位增长 20%。如果我们想知道何时达到 200，需要求解

$$100(1.2)^t=200\iff (1.2)^t=2.$$

未知量出现在指数位置，普通的开平方或开立方不能直接给出答案。我们需要一种撤销指数运算的函数。

因为 $a^x$ 严格单调且值域是 $(0,+\infty)$，它在该值域上存在反函数。

**Definition — Logarithmic Function**

For $a>0$, $a\ne1$, the logarithmic function with base $a$ is the inverse of the exponential function $a^x$:

$$\boxed{y=\log_a x\iff a^y=x,\quad x>0.}$$

Its domain is $(0,+\infty)$ and its range is $\mathbb R$.

因此 $\log_2 8=3$ 的意思不是某种新的算术符号，而是“2 需要被提升到什么指数，才会产生 8？”

反函数的消去关系为

$$\log_a(a^x)=x\quad(x\in\mathbb R),$$

$$a^{\log_a x}=x\quad(x>0).$$

由于 $a^0=1$，有 $\log_a1=0$。由于 $a^1=a$，有 $\log_a a=1$。对于 $a>1$，对数函数严格递增；对于 $0<a<1$，它严格递减。原函数与反函数的单调方向相同。

| Exponential graph $y=2^x$ | Logarithmic graph $y=\log_2 x$ |
|---|---|
| $(-1,1/2)$ | $(1/2,-1)$ |
| $(0,1)$ | $(1,0)$ |
| $(1,2)$ | $(2,1)$ |
| $(2,4)$ | $(4,2)$ |

两图关于 $y=x$ 对称。指数图像以 $y=0$ 为水平渐近线的一端，对应对数图像以 $x=0$ 为垂直渐近线的一端。这将与后续 Limits at Infinity 和 Infinite Limits 联系起来。

## Why Logarithms Turn Multiplication into Addition

设 $p=\log_a u$，$q=\log_a v$，其中 $u,v>0$。根据对数的定义，

$$u=a^p,\qquad v=a^q.$$

于是 $uv=a^pa^q=a^{p+q}$。由指数的唯一性可知

$$\boxed{\log_a(uv)=\log_a u+\log_a v.}$$

因此对数将乘法转化成加法，并不是人为规定的规则，而是指数运算本身的结构经过反向观察后产生的结果。

同样地，

$$\frac uv=a^{p-q},\qquad u^r=(a^p)^r=a^{pr},$$

所以得到其余两条主要法则。

**Theorem — Logarithm Laws**

For $a>0$, $a\ne1$, $u,v>0$ and $r\in\mathbb R$,

$$\begin{aligned}
\log_a(uv)&=\log_a u+\log_a v,\\
\log_a(u/v)&=\log_a u-\log_a v,\\
\log_a(u^r)&=r\log_a u.
\end{aligned}$$

在实际计算时，条件不能被遗忘。比如 $\ln(x^2)$ 在 $x\ne0$ 时有定义，但 $2\ln x$ 只在 $x>0$ 时有定义。因此在完整自然定义域上正确的写法是

$$\ln(x^2)=2\ln|x|,\qquad x\ne0.$$

对数也不能拆分加法：$\log_2(2+2)=2$，而 $\log_2 2+\log_2 2=2$ 恰巧相等；换成 $2+4$，左侧为 $\log_2 6$，右侧为 3，就不相等了。单个例子的巧合不能成为一般法则。

## Changing the Base: Measuring the Same Ratio in Different Units

$\log_2 8=3$，$\log_4 8=3/2$。二者回答的都是产生同一个数 8 所需要的指数，只不过选用了不同底数作为度量单位。

我们能否直接在这两种单位之间换算？

**Theorem — Change of Base Formula**

For $a,c>0$, $a\ne1$, $c\ne1$, and $b>0$,

$$\boxed{\log_c b=\frac{\log_a b}{\log_a c}.}$$

**Proof.** Put $t=\log_c b$. Then $c^t=b$. Taking $\log_a$ on both sides gives

$$t\log_a c=\log_a b.$$

Since $c\ne1$, $\log_a c\ne0$. Dividing by this quantity proves the formula. $\square$

取常用底数 $e$（自然常数，约为 2.71828），得到

$$\log_a b=\frac{\ln b}{\ln a}.$$

其中 $\ln x=\log_e x$ 称为 **Natural Logarithm**。Common Logarithm 是 $\log_{10}x$，有时记为 $\lg x$；不同教材的 $\log x$ 可能代表不同底数，应按照上下文确定。自然常数 $e$ 的极限构造将在后续独立学习。

现在回到翻倍问题：

$$t=\log_{1.2}2=\frac{\ln2}{\ln1.2}\approx3.802.$$

若连续使用指数模型，大约经过 3.802 个时间单位翻倍；若原过程只在整数时刻更新，则第一次达到或超过 200 是第 4 个时间单位。数学计算必须与模型允许的时间定义域一致。

同样，物质的半衰期模型中，若希望剩余量变为初始量的四分之一，解

$$(1/2)^{t/3}=1/4=(1/2)^2$$

便得到 $t=6$ 小时。若要求其他比例，对数提供了统一的逆向计算方法。

指数函数把等量的输入增量变成等比例的输出变化；对数函数则把输出的比例变化重新翻译成输入的差值：

$$\log_a y_2-\log_a y_1=\log_a\frac{y_2}{y_1},\qquad y_1,y_2>0.$$

这两个函数因此并不是各自独立的公式集合，而是描述同一种乘法变化的两个方向。一个用时间或指数预测结果，另一个从结果恢复完成变化所需的指数。

<!-- Source: MTH026_Public_Slides_2026-1.pdf, PDF pp. 39–41; MTH026_Public_Slides_2026-4.pdf, PDF p. 2. Modeling examples and construction motivation are pedagogical extensions. -->
