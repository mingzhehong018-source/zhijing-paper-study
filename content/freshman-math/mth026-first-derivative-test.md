# First Derivative Test

*一阶导数判别法 · MTH026 / §4.3*

`mth026-first-derivative-test`

为什么同样是水平切线，有时出现在峰顶，有时出现在谷底，有时却什么都不是？

将三个函数放在一起：

$$f(x)=-x^2,\qquad g(x)=x^2,\qquad h(x)=x^3.$$

它们都经过原点，且 $f'(0)=g'(0)=h'(0)=0$。

但在零点左侧和右侧，它们的导数完全不同：

| Function | $x<0$ | At $0$ | $x>0$ |
|---|:---:|:---:|:---:|
| $-x^2$ | $+$ | $0$ | $-$ |
| $x^2$ | $-$ | $0$ | $+$ |
| $x^3$ | $+$ | $0$ | $+$ |

仅凭驻点的导数值，我们无法区分这三个函数。真正能区分它们的，是这个点前后发生了什么。

First Derivative Test 的关键，就是把「看一个点」变成「看这个点两侧的导数符号」。

## Why the Signs Decide

假设 $f$ 在 $c$ 附近连续，在 $c$ 左右两侧可导。我们希望证明 $f(c)$ 是局部最大值，按照定义，需要找到 $c$ 附近的一个范围，使得其他点的函数值均不超过 $f(c)$。

如果左侧满足 $f'(x)>0$，函数就一路递增到 $c$；如果右侧满足 $f'(x)<0$，函数就从 $c$ 开始递减。这样，来自两侧的比较便指向了同一个结论：$f(c)$ 比附近的其他值都大。

```text
             Local maximum              Local minimum
                  c                          c
   f' :      +    |    −            −        |        +
   f  :      ↗    ●    ↘            ↘        ●        ↗
```

如果两侧导数符号始终相同，函数会沿着同一个方向经过 $c$。此时一个侧面给出比 $f(c)$ 更大的值，另一个侧面给出比它更小的值，因此它既不是局部最大值，也不是局部最小值。

**Theorem — First Derivative Test**

Let $f$ be continuous on an open interval $(a,b)$ containing a stationary or singular point $c$, and differentiable on $(a,c)$ and $(c,b)$.

1. If $f'(x)>0$ on $(a,c)$ and $f'(x)<0$ on $(c,b)$, then $f(c)$ is a strict local maximum value.
2. If $f'(x)<0$ on $(a,c)$ and $f'(x)>0$ on $(c,b)$, then $f(c)$ is a strict local minimum value.
3. If $f'$ is strictly positive on both sides of $c$, or strictly negative on both sides, then $f(c)$ is not a local extreme value.

### Proof — From the Monotonicity Theorem

For case 1, choose any $x\in(a,c)$. The function is continuous on $[x,c]$ and differentiable on $(x,c)$. Since $f'>0$ on $(x,c)$, the Monotonicity Theorem gives $f(x)<f(c)$.

Similarly, for any $y\in(c,b)$, the Monotonicity Theorem applied on $[c,y]$ gives $f(y)<f(c)$, since $f'<0$ on $(c,y)$.

Consequently,

$$f(x)<f(c)\quad\text{for every }x\in(a,b)\setminus\{c\},$$

which proves that $f(c)$ is a strict local maximum. Case 2 follows by reversing the inequalities. In case 3, the same reasoning yields $f(x)<f(c)<f(y)$ when both signs are positive, and the reverse inequalities when both signs are negative. Thus neither type of local extremum occurs. $\square$

证明中并没有使用 $f'(c)$ 的具体数值，甚至不要求它存在。我们真正需要的是函数在 $c$ 处连续，以及两边的变化方向。

## Constructing a Sign Chart

使用这个定理时，一个高效的思考顺序是：先找可能改变导数符号的位置，再判断它们分出的区间。

以讲义中的函数为例：

$$f(x)=\frac13x^3-x^2-3x+4,\qquad x\in\mathbb R.$$

求导并因式分解：

$$f'(x)=x^2-2x-3=(x+1)(x-3).$$

由于它是多项式，导数处处存在且连续。零点为 $-1,3$，并且除了这两点，导数不会为零。所以它在每个分出的区间上保持固定的符号。

| Interval | $x+1$ | $x-3$ | $f'(x)$ | $f$ |
|---|:---:|:---:|:---:|---|
| $(-\infty,-1)$ | − | − | + | Increasing |
| $(-1,3)$ | + | − | − | Decreasing |
| $(3,\infty)$ | + | + | + | Increasing |

从表中可以直接读取：在 $-1$ 处，$+\to-$；在 $3$ 处，$-\to+$。所以 $-1$ 是 local maximum point，$3$ 是 local minimum point。

代回原函数，得到

$$\boxed{f(-1)=\frac{17}{3}\quad\text{(local maximum)},\qquad f(3)=-5\quad\text{(local minimum)}.}$$

为何每个区间可以只取一个测试点？例如取 $x=0$，计算 $f'(0)=-3$，就能判断 $(-1,3)$ 的全部符号？因为这里 $f'$ 连续且在该区间没有零点。如果它从负变正，根据 Intermediate Value Theorem，途中一定经过零，与已找到全部零点的事实矛盾。

一般情况下，必须有理由保证区间内符号不变；不能仅凭有限次试值断言所有点都具有该符号。即使某些导数不连续，导数仍具有 Darboux Property（介值性），但此处的例子不需要依赖这一更深入的定理。

## A Peak or Valley Without a Derivative

考虑讲义中另一个函数

$$g(x)=(\sin x)^{2/3},\qquad -\frac\pi6<x<\frac{2\pi}3.$$

这里 $u^{2/3}=(\sqrt[3]{u})^2$，所以即使 $\sin x<0$，函数仍是实数且非负。

在 $\sin x\ne0$ 的位置，Chain Rule 给出

$$g'(x)=\frac{2\cos x}{3(\sin x)^{1/3}}.$$

当 $x=\pi/2$ 时，分子为零而分母非零，所以这是 stationary point。$x=0$ 则是 singular point：由于 $\sin h/h\to1$，

$$\frac{g(h)-g(0)}{h}=\left(\frac{\sin h}{h}\right)^{2/3}\frac{|h|^{2/3}}{h}.$$

当 $h\to0^+$ 时，这个差商趋于 $+\infty$；当 $h\to0^-$ 时趋于 $-\infty$。所以有限导数不存在，但原函数在此连续。

| Interval | $(-\pi/6,0)$ | $(0,\pi/2)$ | $(\pi/2,2\pi/3)$ |
|---|:---:|:---:|:---:|
| $\cos x$ | + | + | − |
| $(\sin x)^{1/3}$ | − | + | + |
| $g'$ | − | + | − |

因此

$$\boxed{g(0)=0\text{ is a local minimum},\qquad g(\pi/2)=1\text{ is a local maximum}.}$$

事实上，由 $0\le(\sin x)^{2/3}\le1$，它们还是全局极值。这个全局结论来自对整个定义域的额外验证，而不是单靠局部判别法。

## Why a Zero Does Not Always Mean a Sign Change

对 $h(x)=x^4-4x^3$，

$$h'(x)=4x^2(x-3).$$

两个驻点为 $0,3$。因子 $x^2$ 在零点两侧都为正，不会因为跨过零点改变符号；因子 $x-3$ 在跨过 $3$ 时则会改变符号。

```text
                  0                  3
 h'      −−−−−−   0   −−−−−−−−−−−   0   +++++++
 h           ↘          ↘               ↗
             no extremum               min
```

因此 $x=0$ 不是极值点，而 $x=3$ 是局部最小值的位置，$h(3)=81-108=-27$。

这提供了一个实用的代数视角：若连续导数在候选点附近可写成 $(x-c)^m k(x)$，其中 $m$ 是正整数，$k$ 连续且 $k(c)\ne0$，那么 $m$ 的奇偶性决定导数是否变号。奇数次因子变号，偶数次因子不变号。其余因子的符号再决定变化方向。

## What If the Test Cannot Decide?

First Derivative Test 是充分条件，不是局部极值的唯一判别方式。对于常值区间，普通 local extrema 可以存在，但导数在两侧均为零，不符合定理中的严格符号条件。

甚至严格局部极值也未必满足定理的固定符号假设。考虑稍微复杂一点的例子（只需理解其目的）：

$$r(x)=\begin{cases}x^2(2+\sin(1/x)),&x\ne0,\\0,&x=0.\end{cases}$$

因为 $2+\sin(1/x)\ge1$，所以 $r(x)\ge x^2>0$ 对所有 $x\ne0$ 成立。零点因此是严格局部最小值。但对于 $x\ne0$，

$$r'(x)=2x(2+\sin(1/x))-\cos(1/x).$$

在正半轴任意靠近零点的范围内，取 $x_n=1/(2n\pi)$ 与 $y_n=1/((2n+1)\pi)$，其导数分别为 $4x_n-1$（充分大的 $n$ 时为负）和 $4y_n+1$（为正）。所以零点右侧不存在一个固定导数符号的邻域，标准判别法无法直接使用，但最小值仍然存在。

我们不需要为了使用某个定理，强行让所有函数符合它的条件。如果条件不成立，可以回到局部极值的原始不等式。

First Derivative Test 的力量来自它保留了候选点两侧的信息。下一节点的 Second Derivative Test 将进一步追问：在光滑的驻点附近，能否只利用一个二阶导数值，就恢复这些信息？

*Course reference: MTH026 Public Slides 2026-8, PDF pp. 6–10, 31. 判别法证明、因子奇偶性及振荡反例为教学延伸。*
