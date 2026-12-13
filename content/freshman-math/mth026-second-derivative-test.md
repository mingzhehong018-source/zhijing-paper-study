# Second Derivative Test

*二阶导数判别法 · MTH026 / §4.3*

`mth026-second-derivative-test`

**在驻点处，若二阶导数严格为正或负，局部曲线的弯曲方向就足以帮助我们判定它是谷底还是峰顶。**

First Derivative Test 要求我们研究一个候选点两侧的导数符号。但如果某个函数的导数十分复杂，解出它的零点之后，再逐段确定导数的符号，可能比寻找零点本身还困难。

有没有办法在驻点处只计算一个数，就判断这个点是不是局部极值？

我们不妨从最简单的两条曲线开始：

$$f(x)=x^2,\qquad g(x)=-x^2.$$

二者在零点的导数均为零，切线都是水平的。但 $f$ 的二阶导数为 $2$，$g$ 的二阶导数为 $-2$。

这意味着，向右经过零点时，第一条曲线的斜率由负转正，第二条曲线的斜率由正转负。

如果只知道某个一般函数在驻点的二阶导数为正，是否也能保证它附近的斜率具有类似的行为？

## Theorem — Second Derivative Test

Let $f'$ and $f''$ exist at every point of an open interval containing $c$, and suppose that $f'(c)=0$.

- If $f''(c)>0$, then $f(c)$ is a strict local minimum value.
- If $f''(c)<0$, then $f(c)$ is a strict local maximum value.

定理的起点必须是 stationary point（驻点）。例如 $f(x)=e^x$，处处有 $f''(x)>0$，却没有局部最小值，因为 $f'(x)$ 从来不等于零。

还有一个细节：定理只要求在 $c$ 处计算二阶导数的符号。它并没有假设 $f''$ 连续，也没有要求我们先证明整个邻域的二阶导数都是正数或负数。

所以，单凭「二阶导数为正，曲线是杯形」虽然可以帮助想象，却还不是这个定理的一般证明。我们需要回到二阶导数的定义，寻找它怎样控制一阶导数的局部符号。

## Recovering the Missing Sign Information

First Derivative Test 需要的是 $f'(x)$ 在 $c$ 的左右两侧的符号。我们已知的是 $f'(c)=0$ 以及 $f''(c)$ 的符号。

将二阶导数写成极限：

$$f''(c)=\lim_{x\to c}\frac{f'(x)-f'(c)}{x-c}.$$

由于 $f'(c)=0$，

$$\boxed{f''(c)=\lim_{x\to c}\frac{f'(x)}{x-c}.}$$

这个表达式是证明的关键。它把我们想知道的 $f'(x)$ 与一个符号容易判断的量 $x-c$ 联系了起来。

假设 $f''(c)=L>0$。由 Local Sign Preservation（局部保号性），当 $x$ 足够接近 $c$ 且 $x\ne c$ 时，差商必须保持正号。

为什么？取 $\varepsilon=L/2$，根据极限定义，存在 $\delta>0$，使得 $0<|x-c|<\delta$ 时，

$$\left|\frac{f'(x)}{x-c}-L\right|<\frac L2.$$

因此

$$\frac{f'(x)}{x-c}>\frac L2>0.$$

一个正的商意味着分子与分母同号，于是我们不需要直接求解 $f'(x)>0$ 或 $f'(x)<0$，就能恢复所需的符号。

| Position | Sign of $x-c$ | Sign of $f'(x)/(x-c)$ | Sign of $f'(x)$ |
|---|:---:|:---:|:---:|
| $c-\delta<x<c$ | − | + | − |
| $c<x<c+\delta$ | + | + | + |

由 First Derivative Test，$f(c)$ 为严格局部最小值。

对于 $f''(c)<0$，同样由 Local Sign Preservation 得到差商为负。分子与分母异号：左侧导数为正，右侧导数为负，于是 $f(c)$ 为严格局部最大值。$\square$

```text
                   c                            c
 f''(c) > 0        ●          f''(c) < 0        ●
 f'          −−−−  0  ++++     f'         ++++  0  −−−−
 f              ↘     ↗        f             ↗     ↘
                 minimum                      maximum
```

这个证明还告诉我们，实际上只要 $f'$ 在 $c$ 附近存在、$f''(c)$ 存在且非零，就足以获得结论；并不一定需要 $f''$ 在整个邻域存在。上面的正式定理保留了本课程讲义采用的较强条件。

## A Shortcut That Saves Real Work

再看讲义中已经用一阶导数判别法处理过的函数：

$$f(x)=\frac13x^3-x^2-3x+4.$$

其一阶和二阶导数为

$$f'(x)=x^2-2x-3=(x+1)(x-3),\qquad f''(x)=2x-2.$$

由 $f'(x)=0$ 得 $x=-1,3$。

但这次，我们不必构造覆盖整个实数轴的导数符号表，只需代入两个驻点：

$$f''(-1)=-4<0,\qquad f''(3)=4>0.$$

因此

$$\boxed{f(-1)=\frac{17}{3}\text{ is a local maximum},\qquad f(3)=-5\text{ is a local minimum}.}$$

这两个极值仍然不是全局极值，因为该三次函数在两端分别趋于负无穷和正无穷。Second Derivative Test 提高了判别效率，却没有扩大结论的适用范围。

再独立看一例：

$$g(x)=x^3-3x^2+2.$$

$$g'(x)=3x(x-2),\qquad g''(x)=6x-6.$$

| Stationary point | Second derivative | Value | Classification |
|---:|---:|---:|---|
| $0$ | $-6$ | $2$ | Local maximum |
| $2$ | $6$ | $-2$ | Local minimum |

这里 $g''(1)=0$，但 $g'(1)=-3$，所以 $1$ 并不是驻点，也不应当作为 Second Derivative Test 的输入。它是凹凸性改变的位置，而非极值候选点。

## When the Second Derivative Says Nothing

如果在驻点 $c$ 处发现 $f''(c)=0$，为什么不能直接断定它不是极值点？

把刚才证明所依赖的式子重新写一遍：

$$\lim_{x\to c}\frac{f'(x)}{x-c}=0.$$

趋于零的量可能来自正侧，可能来自负侧，也可能反复改变符号。Local Sign Preservation 只对非零极限提供确定的局部符号。

因此，真正失效的是我们推断导数符号的能力，而不是极值本身。下面三个函数在零点具有完全相同的一阶、二阶导数：

| Function | $f'(0)$ | $f''(0)$ | Behavior near $0$ |
|---|---:|---:|---|
| $x^4$ | $0$ | $0$ | Strict minimum |
| $-x^4$ | $0$ | $0$ | Strict maximum |
| $x^3$ | $0$ | $0$ | Neither |

为什么它们的结果不同？因为 $x^4>0$、$-x^4<0$ 对一切非零 $x$ 成立，而 $x^3$ 在零点两侧的符号不同。

这些直接的函数值比较完成了二阶导数无法完成的判断。也可以回到 First Derivative Test：$4x^3$ 从负变正，$-4x^3$ 从正变负，而 $3x^2$ 始终为正（$x\ne0$）。

如果遇到二阶导数不存在的驻点，同样不能用此定理。例如 $h(x)=|x|^{3/2}$，$h'(0)=0$，但 $h''(0)$ 不存在；由于 $h(x)>h(0)=0$ 对非零 $x$ 成立，零点仍然是严格最小值。

## Why a Quadratic Curve Is Often Enough

我们可以从另一个角度理解定理。设 $f$ 在 $c$ 处为驻点，并令 $A=f''(c)\ne0$。对于足够小的非零 $t$，由导数定义，

$$f'(c+t)=At+t\,\eta(t),\qquad\eta(t)\to0.$$

于是驻点附近的一阶导数与直线 $At$ 十分接近。这种近似具有足够强的符号信息，因为误差项 $t\eta(t)$ 相对于 $At$ 越来越小。

还可以进一步估计函数值。对任意小的 $\varepsilon>0$，在足够小的范围内，$|\eta(t)|<\varepsilon$。定义

$$R(t)=f(c+t)-f(c)-\frac A2t^2.$$

有 $R(0)=0$ 且 $|R'(t)|<\varepsilon|t|$（$t\ne0$）。根据 Mean Value Theorem，在 $0$ 与 $t$ 之间存在 $\xi$ 使

$$|R(t)|=|R'(\xi)t|\le\varepsilon t^2.$$

由于 $\varepsilon$ 可以任意小，误差与 $t^2$ 的比值趋于零。也就是说，

$$f(c+t)=f(c)+\frac{f''(c)}2t^2+R(t),\qquad \frac{R(t)}{t^2}\to0.$$

这说明驻点附近最主要的变化可以由一个二次函数刻画。若 $A>0$，选择 $\varepsilon<A/2$，主项就能压过误差，使 $f(c+t)-f(c)>0$；若 $A<0$，同理得到负值。

这一思想后来会出现在 Taylor Approximation 中。这里无需预先掌握 Taylor's Theorem，我们已经从二阶导数的定义解释了为什么一个非零的二阶导数足以决定驻点附近的行为。

## Choosing Between Two Tests

| First Derivative Test | Second Derivative Test |
|---|---|
| 检查候选点两侧的导数符号 | 在驻点代入二阶导数 |
| 可以处理原函数连续的奇异点 | 要求驻点及二阶导数存在 |
| 同时获得附近的升降方向 | 非零二阶导数时快速判别 |
| 固定符号条件不满足时可能失效 | 二阶导数为零时无结论 |

两个方法并不是互相替代的独立规则。Second Derivative Test 的本质，是在适当的条件下利用一个极限，恢复 First Derivative Test 所需要的邻域信息。

我们省略了逐点计算，却没有省略证明极值所需要的逻辑。

*Course reference: MTH026 Public Slides 2026-8, PDF pp. 11–14, 31. 局部保号性详细证明、条件辨析和二次近似为教学延伸。*
