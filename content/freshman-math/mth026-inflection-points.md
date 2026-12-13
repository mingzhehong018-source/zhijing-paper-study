# Inflection Points

*拐点 · MTH026 / §4.2*

`mth026-inflection-points`

一种新产品被人们接受时，累计用户数可能经历这样的过程：最初只有少数人了解，传播速度越来越快；后来大部分潜在用户都已加入，新增速度开始下降。

有趣的是，累计人数可以始终增加。即使增长速度已经开始放缓，用户总数也不必出现任何下降。

用一个理想化模型观察这个过程：

$$N(t)=\frac{1000}{1+e^{-t}},\qquad t\in\mathbb R.$$

$t=0$ 表示模型选取的某个参考时刻，不是产品上线时刻。几个模型预测值如下：

| $t$ | −2 | −1 | 0 | 1 | 2 |
|---:|---:|---:|---:|---:|---:|
| $N(t)$（约） | 119 | 269 | 500 | 731 | 881 |
| 到下一时刻的增量（约） | 150 | 231 | 231 | 150 | — |

数值始终在增长，但增量的趋势发生了变化。能否在连续模型中精确找到这种转折发生的时刻？

## A Turning Point of a Different Kind

此前我们使用 Concavity 描述导函数的单调性。函数从 concave up 变为 concave down，意味着原本递增的斜率开始递减。反过来也可以。

**Definition — Inflection Point**

Let $c$ be an interior point of the domain of $f$, with $f$ defined on an interval around $c$, and let $f$ be continuous at $c$. The point $(c,f(c))$ is an **inflection point** if $f$ is concave up on one side of $c$ and concave down on the other side, on sufficiently small adjacent open intervals.

定义要求两件事同时成立：曲线在 $c$ 处连续，且其两侧的凹凸性确实相反。它并没有要求 $f'(c)=0$，甚至没有要求 $f'(c)$ 存在。

| Point | What changes? |
|---|---|
| Local maximum/minimum（常见情形） | 函数从上升转下降，或从下降转上升 |
| Inflection point | 斜率从递增转递减，或从递减转递增 |

例如 $f(x)=x^3$ 在整个实轴上严格递增，但 $f''(x)=6x$ 在零点左负右正，因此 $(0,0)$ 是拐点，却不是极值点。

相反，$g(x)=x^2$ 在零点取得最小值，二阶导数始终为 $2$，没有任何凹凸性改变。

## Why Do We Look for $f''(x)=0$?

在一个常见的光滑情形下，$f'$ 在拐点附近先递增再递减，或者先递减再递增。如果 $f'$ 在 $c$ 可导，则 $f'$ 在 $c$ 连续，两侧的单调性意味着它在 $c$ 取得局部极值。

现在可以把 Fermat's Theorem（可导内部极值点的导数为零）应用于 $f'$，而不是 $f$：

$$\boxed{f''(c)=0.}$$

因此，只要拐点处的二阶导数存在，它就必须为零。若二阶导数不存在，也可能发生凹凸性改变。

这就是讲义所使用的候选点方法：

$$f''(c)=0\quad\text{or}\quad f''(c)\ \text{does not exist}.$$

但这是寻找候选点的条件，不是确认拐点的条件。我们真正需要验证的仍是定义中的凹凸性改变。

## Three Candidates, Three Different Outcomes

### A zero that changes concavity

对于 $f(x)=x^3+2$，

$$f''(x)=6x.$$

在 $(-\infty,0)$ 上二阶导数为负，函数 concave down；在 $(0,\infty)$ 上二阶导数为正，函数 concave up。由于 $f$ 在零点连续，拐点为 $(0,2)$。

### A zero that changes nothing

对于 $g(x)=x^4$，

$$g''(x)=12x^2.$$

虽然 $g''(0)=0$，但两侧均为正。实际上 $g'(x)=4x^3$ 在整个实轴上严格递增，函数一直 concave up。因此 $(0,0)$ 不是拐点。

### A change with no second derivative

讲义中的函数

$$F(x)=x^{1/3}+2$$

在整个实轴上连续。对 $x\ne0$，

$$F'(x)=\frac1{3x^{2/3}},\qquad F''(x)=-\frac2{9x^{5/3}}.$$

对于负数 $x$，$x^{5/3}=(\sqrt[3]{x})^5<0$，所以 $F''(x)>0$；对于正数 $x$，$F''(x)<0$。

因此，零点左侧 concave up，右侧 concave down。虽然 $F'(0)$ 不存在（差商趋于正无穷），$F$ 却在零点连续，所以

$$\boxed{(0,2)\text{ is an inflection point}.}$$

三个例子的结构可以压缩为一张符号图：

| Function | Left of 0 | $f''(0)$ | Right of 0 | Inflection? |
|---|---|---|---|---|
| $x^3+2$ | down | 0 | up | Yes |
| $x^4$ | up | 0 | up | No |
| $x^{1/3}+2$ | up | DNE | down | Yes |

DNE 表示 does not exist。表中的左右两列描述的是区间性质，而非单个采样点的性质。

## Why Continuity Cannot Be Ignored

再看 $h(x)=1/x$。

$$h''(x)=\frac2{x^3}.$$

零点左侧二阶导数为负，右侧二阶导数为正。符号的确改变了，但 $h(0)$ 不存在，所以根本没有一个 $(0,h(0))$ 可以称为拐点。

即使人为规定 $h(0)=0$，也无法补救，因为修改后的函数在零点仍不连续。两段互不连接的曲线具有相反的凹凸性，并不等于一条连续曲线在此发生转折。

## A Curve with Several Inflection Points

对于

$$g(x)=\frac{x}{1+x^2},$$

前一节点已经得到

$$g''(x)=\frac{2x(x-\sqrt3)(x+\sqrt3)}{(1+x^2)^3}.$$

分母始终为正，三个分界点分别为 $-\sqrt3,0,\sqrt3$。从左到右的符号为

```text
        -√3            0             √3
  −−−−−−  |  ++++++++  |  −−−−−−−−  |  ++++++
   down       up           down          up
```

每个分界点都发生符号改变，而函数在整条实轴上连续。所以三个拐点全部成立。

代回原函数：

$$g(-\sqrt3)=-\frac{\sqrt3}{4},\quad g(0)=0,\quad g(\sqrt3)=\frac{\sqrt3}{4}.$$

$$\boxed{\left(-\sqrt3,-\frac{\sqrt3}{4}\right),\ (0,0),\ \left(\sqrt3,\frac{\sqrt3}{4}\right).}$$

最终应报告坐标 $(c,f(c))$，不只写 $c$。这个例子也提醒我们：一个函数可以同时具有多个极值点和多个拐点，两者的位置不必重合。

## Finding the Moment of Fastest Growth

回到开头的用户增长模型。为了让推导更清楚，定义用户占潜在总人数的比例

$$p(t)=\frac{N(t)}{1000}=\frac1{1+e^{-t}}.$$

直接求导，

$$p'(t)=\frac{e^{-t}}{(1+e^{-t})^2}=p(t)(1-p(t)).$$

这个表达式非常有意思：增长率同时取决于已经加入的比例 $p$ 和尚未加入的比例 $1-p$。这是模型假设所表达的机制，并不意味着真实产品一定遵守这种规律。

因为 $0<p<1$，所以 $p'>0$，累计人数始终增长。再次求导：

$$\begin{aligned}
p''(t)&=p'(t)(1-2p(t))\\
&=p(t)(1-p(t))(1-2p(t)).
\end{aligned}$$

前两个因子始终为正，所以凹凸性由 $1-2p(t)$ 决定。

当 $p<1/2$ 时，$p''>0$；当 $p>1/2$ 时，$p''<0$。而 $p(0)=1/2$，因此累计人数曲线的拐点恰好是 $(0,500)$。

此刻增长率也达到最大：

$$N'(t)=1000p(1-p)=250-1000(p-1/2)^2\le250.$$

这里的单位为每个模型时间单位内的人数变化率。等号在 $p=1/2$ 成立。

在这个模型中，用户数达到一半并不是「增长结束」，而是增长率由增至减的分界线。对于一般函数，也只有在相应凹凸性转换方向和可导性条件成立时，拐点才可以解释为变化率的局部最大或最小位置。

Inflection Point 让我们发现一种容易被总量掩盖的变化：**数值还可以沿原来的方向运动，但运动的方式已经改变。**

*Course reference: MTH026 Public Slides 2026-7, PDF pp. 36–38, 40–41. 用户增长模型及相关推导为教学延伸。*
