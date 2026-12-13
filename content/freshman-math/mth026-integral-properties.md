# Properties of Definite Integrals

*定积分的性质*  
Node ID: `mth026-integral-properties`

有时，数学问题真正需要的并不是一个精确数值，而是一个可靠的判断。

例如，假设某个设备在十分钟内的功率始终处于 100 W 至 150 W 之间。即使不知道功率在每一秒如何变化，我们也能断定，这十分钟的耗电量不可能超过一台始终以 150 W 运行的设备，也不可能低于一台始终以 100 W 运行的设备。

$$
60\,000\ \mathrm J\leq E\leq90\,000\ \mathrm J.
$$

这不是近似，而是严格的范围保证。要获得这种信息，我们不必先解出积分。

前面我们通过 Riemann Sums 定义了 Definite Integral，并理解了有向面积。现在我们要研究：即使积分尚未算出，它与其他积分之间已经存在什么关系？

## Interval Additivity — Cutting an Accumulation into Pieces

对同一条曲线，考虑从 $a$ 到 $c$ 的累积。如果在中间插入一个分界点 $b$，原来的累积不应因此改变。

**Theorem — Interval Additive Property**

If $f$ is integrable on an interval containing $a,b,c$, then

$$
\boxed{\int_a^c f(x)\,dx=\int_a^b f(x)\,dx+\int_b^c f(x)\,dx.}
$$

The identity holds regardless of the order of $a,b,c$.

先考虑 $a<b<c$。为了从定义中理解这条性质，可以分别在 $[a,b]$ 和 $[b,c]$ 上选择分割 $P_1,P_2$，再把它们合并成 $[a,c]$ 的一个分割 $P$。

```text
 a                  b                     c
 ├───┬───┬───┬─────┼─────┬──────┬───┬────┤
 └────── P₁ ───────┘└──────── P₂ ─────────┘
 └──────────────────── P ─────────────────┘
```

合并后的 Riemann Sum 恰好等于原来两个和式相加：

$$
S(P,f)=S(P_1,f)+S(P_2,f).
$$

当两个分割的 mesh 同时趋于零时，合并分割的 mesh 也趋于零，因为

$$
\|P\|=\max(\|P_1\|,\|P_2\|).
$$

由可积性，三个和式分别趋向对应的积分。对等式两侧取极限，就得到区间可加性。

这说明区间可加性并不是仅适用于图像在横轴上方的面积规则。即使一部分矩形带有负号，和式仍然可以分成两段。

### Why Can the Splitting Point Lie Outside the Interval?

假设 $a<c<b$。如果先从 $a$ 累积到 $b$，就比目标多走了一段 $[c,b]$。只要再减掉这段即可：

$$
\int_a^b f=\int_a^c f+\int_c^b f.
$$

移项并利用反向积分的定义 $\int_b^c f=-\int_c^b f$，得到

$$
\int_a^c f=\int_a^b f+\int_b^c f.
$$

其他顺序也可以通过交换端点的符号和已排序的情形得到；重合端点对应零积分。

例如，即使不知道 $f$ 的表达式，只知道

$$
\int_0^3 f(x)\,dx=8,\qquad \int_1^3 f(x)\,dx=5,
$$

仍然可以推断

$$
\int_0^1 f(x)\,dx=8-5=3.
$$

区间可加性让我们能够从已知的累积量恢复某一段未知的累积量，而无需重新了解整条曲线。

### Worked Example — A Change of Formula

计算 $\int_{-1}^{2}|x|\,dx$。

绝对值函数在零点改变表达式：

$$
|x|=\begin{cases}-x,&x<0,\\x,&x\geq0.\end{cases}
$$

不必要求一个公式同时处理两侧。分开后，每一段都是三角形：

$$
\begin{aligned}
\int_{-1}^{2}|x|\,dx
&=\int_{-1}^0(-x)\,dx+\int_0^2x\,dx\\
&=\frac12\cdot1\cdot1+\frac12\cdot2\cdot2\\
&=\boxed{\frac52}.
\end{aligned}
$$

值得保留的策略是：当函数在某处改变表达式，或者局部具有不同几何结构时，应当优先考虑在哪里切开积分区间。

## Linearity — Adding Heights Instead of Intervals

区间可加性保持函数不变，拆分的是横向区间。Linearity 则保持区间不变，拆分的是函数本身。

**Theorem — Linearity of the Definite Integral**

Let $f$ and $g$ be integrable on $[a,b]$ and let $\alpha,\beta\in\mathbb R$. Then $\alpha f+\beta g$ is integrable and

$$
\boxed{\int_a^b(\alpha f(x)+\beta g(x))\,dx
=\alpha\int_a^b f(x)\,dx+\beta\int_a^b g(x)\,dx.}
$$

In particular, for a constant $k$,

$$
\int_a^b k\,dx=k(b-a).
$$

为什么求和与积分的顺序可以交换？选择同一个带取样点的分割，对应的和式满足

$$
\begin{aligned}
S(P,\alpha f+\beta g)
&=\sum_i[\alpha f(\xi_i)+\beta g(\xi_i)]\Delta x_i\\
&=\alpha\sum_i f(\xi_i)\Delta x_i+\beta\sum_i g(\xi_i)\Delta x_i.
\end{aligned}
$$

右边两个和式都具有与分割及取样无关的极限。因此左边也有这样的极限。由极限的四则运算得到所需结论。

对常数函数，每一个矩形都使用相同高度 $k$，所以所有和式直接等于 $k\sum_i\Delta x_i=k(b-a)$，甚至不需要取极限才能得到数值。

例如，已知 $\int_0^2 f=3$、$\int_0^2 g=-1$，则

$$
\int_0^2(2f-3g+4)\,dx=2(3)-3(-1)+4(2)=17.
$$

注意：这里常数项的积分不是 $4$，而是 $4$ 乘以区间长度 $2$。

Linearity 只允许把加法、减法和常数倍搬到积分外面。一般不能这样处理乘积。比如在 $[0,1]$ 上，$f=g=1$ 时两侧偶然相等，但令 $f=g=x$，则

$$
\int_0^1 x^2\,dx=\frac13\ne\frac14=\left(\int_0^1x\,dx\right)^2.
$$

左边的 $1/3$ 可以由前面学习的平方函数 Riemann Sum 得到，右边来自三角形面积。

## Comparison — Knowing Which Integral Is Larger

**Theorem — Comparison Property**

Let $a<b$. If $f$ and $g$ are integrable on $[a,b]$ and $f(x)\leq g(x)$ for every $x\in[a,b]$, then

$$
\boxed{\int_a^b f(x)\,dx\leq\int_a^b g(x)\,dx.}
$$

这里不要求 $f$ 或 $g$ 为正。真正起作用的是每个子区间的宽度都为正，因此

$$
f(\xi_i)\Delta x_i\leq g(\xi_i)\Delta x_i.
$$

求和后不等式依然成立，再取极限即可。

也可以从刚建立的线性性理解：因为 $g-f\geq0$，其所有 Riemann Sums 非负，因此积分非负，于是

$$
0\leq\int_a^b(g-f)=\int_a^b g-\int_a^b f.
$$

这个结论只保证非严格不等式。对于连续函数，如果在某个点有 $f(x_0)<g(x_0)$，连续性会使这种差距延伸到一段正长度的小区间，从而使积分严格不等。若不要求连续，单点差异则可能根本不影响积分。

**Example — Comparing Without Computing**

在 $[0,1]$ 上（角度采用弧度），有

$$
\sin x\leq x\leq\tan x.
$$

因此

$$
\int_0^1\sin x\,dx\leq\frac12\leq\int_0^1\tan x\,dx.
$$

中间的 $1/2$ 只是三角形面积。我们没有求出两侧积分，却已知道它们的相对大小。

如果上下限交换呢？乘上负号之后，不等式方向随之反转。这是 Comparison Property 要求 $a<b$ 的原因。

## Boundedness — Building the Simplest Possible Bounds

比较两个未知函数仍然可能很困难。我们可否用最容易积分的函数代替它们？

常数函数正是合适的选择。若整个区间上 $m\leq f(x)\leq M$，把曲线夹在两条水平线之间即可。

**Theorem — Boundedness Property**

Let $a<b$, and let $f$ be integrable on $[a,b]$. If $m\leq f(x)\leq M$ for all $x\in[a,b]$, then

$$
\boxed{m(b-a)\leq\int_a^b f(x)\,dx\leq M(b-a).}
$$

```text
 y
 M ├───────────────────── upper bound
   │      ╭───╮
   │ ╭────╯   ╰─╮   ╭──  f(x)
 m ├───────────────────── lower bound
   └── a ─────────── b ── x
```

图示中的 $m,M$ 不一定是实际最小值和最大值，只需是真实的上下界。若函数连续，则 Extreme Value Theorem 保证我们可以选到最紧的常数上下界。

证明只需要将 Comparison Property 应用于 $m\leq f\leq M$，并计算两侧常数积分。

例如在 $[0,\pi/2]$ 上有 $0\leq\sin x\leq1$，因此

$$
0\leq\int_0^{\pi/2}\sin x\,dx\leq\frac\pi2.
$$

### How Can We Make a Bound More Informative?

考虑 $I=\int_0^2\frac{1}{1+x^2}\,dx$。在整个区间上，函数介于 $1/5$ 与 $1$，所以

$$
\frac25\leq I\leq2.
$$

这个区间比较宽。问题出在我们让每一处都使用全局最极端的高度。

既然可以切分积分区间，不妨分别对 $[0,1]$ 和 $[1,2]$ 估计。函数在非负半轴递减，因此

$$
\frac12\leq\int_0^1\frac{dx}{1+x^2}\leq1,
\qquad
\frac15\leq\int_1^2\frac{dx}{1+x^2}\leq\frac12.
$$

相加得到

$$
\boxed{\frac7{10}\leq I\leq\frac32.}
$$

新范围更紧。这里实际组合了两种性质：先用区间可加性把问题拆开，再用每段更有针对性的上下界估计。

继续细分，就回到了 Area by Approximation 中的内外接矩形思想。对于连续函数，局部上下界的差会随分割变细而缩小。

## A Consequence — Controlling Accumulated Error

假设我们用简单函数 $g$ 近似复杂函数 $f$，并已知在整个区间上

$$
|f(x)-g(x)|\leq\varepsilon.
$$

这意味着 $-\varepsilon\leq f-g\leq\varepsilon$。结合 Boundedness 和 Linearity，得到

$$
\boxed{\left|\int_a^b f(x)\,dx-\int_a^b g(x)\,dx\right|\leq\varepsilon(b-a).}
$$

例如，一台设备的功率模型在 600 秒内的逐时误差始终不超过 $2$ W，那么使用模型得到的总能量误差就不超过 $1200$ J。无须知道误差每一刻的具体符号，也能给出保证。

后面证明 First Fundamental Theorem of Calculus 时，我们将使用这一思想的局部版本：当区间很短、函数变化很小时，积分除以区间长度，就被夹在两个越来越接近的高度之间。

这组性质真正赋予我们的能力，不仅是变换积分式，而是在没有得到精确答案以前，就知道答案必须遵守什么约束。
