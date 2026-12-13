<!-- node_id: mth026-differentiability -->
# Differentiability and Continuity

可导性与连续性 · MTH026 / §3.2

**一个函数可以在某一点不断裂，却仍然无法在这一点确定唯一的局部变化率。**

假设你在设计一段过山车轨道的侧视轮廓。两段轨道接在同一个位置，车就不会遇到空间上的断口。但如果连接处突然形成一个尖角，行进方向仍然会突然改变。

只考虑接缝附近的理想二维几何模型，暂时不讨论真实轨道的曲率、速度和安全要求。设想我们要把两段曲线接在一起：左边是一段直线，右边是一段抛物线。

$$f(x)=\begin{cases}mx+b,&x<2,\\x^2,&x\ge2.\end{cases}$$

如果只是希望它们在 $x=2$ 处接起来，我们需要

$$2m+b=4.$$

满足这个方程的直线有无穷多条。例如 $y=4$、$y=2x$、$y=4x-4$ 都经过 $(2,4)$。

但如果还要求接合处没有突然改变方向的尖角，这些直线是否都合适？

这个问题让我们看到 Continuity 与 Differentiability 所施加的两种不同约束：一个约束函数值，一个约束函数值如何改变。

## Two Limits, Two Questions

**Definition — Continuity at a Point**

A function $f$ is continuous at $c$ if $f(c)$ is defined and

$$\lim_{x\to c}f(x)=f(c).$$

**Definition — Differentiability at a Point**

A function $f$ is differentiable at an interior point $c$ of its domain if the limit

$$f'(c)=\lim_{h\to0}\frac{f(c+h)-f(c)}{h}$$

exists as a finite real number.

为了比较这两个定义，不妨写成同一组变量：

$$\Delta x=h,\qquad\Delta y=f(c+h)-f(c).$$

连续性要求 $\Delta y\to0$；可导性要求 $\Delta y/\Delta x$ 趋向某一个有限实数。

两者有什么差别？考虑 $h=0.01$ 与 $h=0.0001$ 时，下列三种可能的变化量：

| $\Delta y$ | $\Delta y/\Delta x$（$h=0.01$） | $\Delta y/\Delta x$（$h=0.0001$） |
|---|---:|---:|
| $2h$ | $2$ | $2$ |
| $h^2$ | $0.01$ | $0.0001$ |
| $\sqrt{|h|}$ | $10$ | $100$ |

这三种变化量都随着 $h\to0$ 趋近于零。但第三种变化量相对于输入而言变得越来越大，不能建立有限的局部变化率。

所以，知道函数值变化得越来越小，与知道它以怎样的比例缩小，是两件不同的事。

## Theorem — Differentiability Implies Continuity

If $f$ is differentiable at $c$, then $f$ is continuous at $c$.

$$\boxed{\text{Differentiable at }c\ \Longrightarrow\ \text{Continuous at }c.}$$

### Discovering the Proof

已知 $\Delta y/\Delta x$ 有有限极限，目标却是证明 $\Delta y\to0$。两个式子之间只差一个因子 $\Delta x$，因此最自然的构造就是把差商乘回这个因子。

**Proof.** Since $f$ is differentiable at $c$,

$$\lim_{h\to0}\frac{f(c+h)-f(c)}{h}=f'(c)\in\mathbb R.$$

For $h\ne0$,

$$f(c+h)-f(c)=\frac{f(c+h)-f(c)}{h}\cdot h.$$

Taking limits and using the Product Law of Limits gives

$$\begin{aligned}
\lim_{h\to0}[f(c+h)-f(c)]
&=f'(c)\cdot0\\
&=0.
\end{aligned}$$

Hence $\lim_{h\to0}f(c+h)=f(c)$. Therefore $f$ is continuous at $c$. $\square$

这个证明并没有假设 $f$ 已经连续。恰恰相反，它利用可导性保证差商有有限极限，从而证明函数值不能突然跳跃。

定理的 Contrapositive（逆否命题）也很实用：

$$\boxed{\text{Not continuous at }c\ \Longrightarrow\ \text{Not differentiable at }c.}$$

发现一个不连续点，就无需再费力计算这个点的导数。

## Why the Converse Fails

如果一个函数在某一点连续，它是否一定可导？我们需要寻找的反例，应当让函数值正常靠近，但差商无法趋近一个有限数字。

### A Corner — Different Directions

取 $f(x)=|x|$。它在原点处连续，因为 $|x|\to0=f(0)$。但左右差商分别为

$$\begin{aligned}
f'_-(0)&=\lim_{h\to0^-}\frac{|h|}{h}=-1,\\
f'_+(0)&=\lim_{h\to0^+}\frac{|h|}{h}=1.
\end{aligned}$$

```text
       y
       ↑
   \   │   /
    \  │  /
     \ │ /
───────●────────→ x
 slope -1  slope +1
```

这就是 **Corner（尖角）**：左边和右边都各自有稳定的斜率，却不是同一个斜率。完整导函数是

$$f'(x)=\begin{cases}-1,&x<0,\\1,&x>0,\end{cases}$$

而 $f'(0)$ 不存在。

### A Vertical Tangent — Infinite Slope

考虑 $g(x)=\sqrt[3]{x}$。它也在原点处连续。

$$\frac{g(h)-g(0)}h=\frac{1}{|h|^{2/3}}\to+\infty.$$

这一次，左右两边的割线具有相同的极限方向——竖直方向。但差商并没有有限实数极限，因此 $g'(0)$ 不存在。

### Oscillation — No Stable Direction

还可以有更隐蔽的情况。令

$$p(x)=\begin{cases}x\sin(1/x),&x\ne0,\\0,&x=0.\end{cases}$$

因为 $|x\sin(1/x)|\le|x|$，由 Squeeze Theorem，$p(x)\to0$。所以 $p$ 在原点连续。

但

$$\frac{p(h)-p(0)}{h}=\sin(1/h).$$

当 $h\to0$ 时，这个比值不断在 $-1$ 与 $1$ 之间振荡。例如沿着 $h_n=1/(2n\pi+\pi/2)$ 逼近，差商始终等于 $1$；沿着 $k_n=1/(2n\pi+3\pi/2)$ 逼近，差商始终等于 $-1$。因此极限不存在。

连续但不可导并不只有尖角一种情况。根本原因是：没有形成有限且唯一的局部变化率。

## Joining Two Pieces

回到开头的接合问题。

$$f(x)=\begin{cases}mx+b,&x<2,\\x^2,&x\ge2.\end{cases}$$

我们希望 $f$ 在整个实数轴上可导。两个表达式在各自的内部都可导，因此唯一需要处理的是连接点 $x=2$。

首先，利用 Differentiability Implies Continuity，我们知道

$$2m+b=4.\tag{1}$$

接下来直接计算左右差商。

当 $h<0$ 时，利用式 (1)，

$$\frac{f(2+h)-f(2)}h=\frac{2m+b+mh-4}{h}=m.$$

当 $h>0$ 时，

$$\frac{f(2+h)-f(2)}h=\frac{(2+h)^2-4}{h}=4+h\to4.$$

左右导数必须相等，所以

$$m=4.\tag{2}$$

联立得到

$$\boxed{m=4,\quad b=-4.}$$

观察这两个条件如何分别解决问题：

| Constraint | What it fixes |
|---|---|
| $2m+b=4$ | 两条曲线在同一个位置接合 |
| $m=4$ | 接合处拥有相同的局部斜率 |

最后需要验证充分性，而不只是列出必要条件。代入结果后，左右差商都趋于 $4$，所以 $f'(2)=4$；其余点原本就可导。因此这个选择确实让 $f$ 在整个 $\mathbb R$ 上可导。

对一般的分段函数，可以先检查连接点的实际函数值与左右极限，然后从同一个实际函数值计算两侧 Difference Quotients。只有两个有限 One-Sided Derivatives 相等，才有该点处的导数。不能仅比较两段公式在连接点的形式导数：如果函数值不匹配，差商会包含一个除以 $h$ 的跳跃项。

## A Formula That Changes at One Point

另一个更有意思的分段函数是讲义中的

$$f(x)=\begin{cases}\dfrac{1-\cos x}{x},&x\ne0,\\0,&x=0.\end{cases}$$

这里分式原本在零点没有定义，增加一个函数值使它成为定义在整个实数轴上的函数。新增的点是否可导，不能由分式公式直接回答。

先处理 $x\ne0$。利用后续将学习的 Quotient Rule 和 Trigonometric Derivatives，

$$f'(x)=\frac{x\sin x+\cos x-1}{x^2}.$$

对 $x=0$，必须回到导数定义：

$$\begin{aligned}
f'(0)&=\lim_{h\to0}\frac{f(h)-f(0)}h\\
&=\lim_{h\to0}\frac{1-\cos h}{h^2}\\
&=\lim_{h\to0}\frac{\sin^2h}{h^2(1+\cos h)}\\
&=\lim_{h\to0}\left(\frac{\sin h}{h}\right)^2\frac1{1+\cos h}\\
&=\frac12.
\end{aligned}$$

因此完整答案是

$$\boxed{f'(x)=\begin{cases}\dfrac{x\sin x+\cos x-1}{x^2},&x\ne0,\\\frac12,&x=0.\end{cases}}$$

进一步问：这一次，导函数本身在零点是否连续？

将非零点的导函数拆成两个熟悉的极限：

$$f'(x)=\frac{\sin x}{x}-\frac{1-\cos x}{x^2}.$$

第一项趋于 $1$，第二项趋于 $1/2$（刚刚已经证明）。所以

$$\lim_{x\to0}f'(x)=\frac12=f'(0).$$

这个例子中的 $f'$ 确实连续，但这并不是可导的必然结果。可导只保证原函数连续；**Continuously Differentiable（连续可导）**还额外要求导函数连续。

## Reading the Graph of a Derivative

原函数图像的高度不能直接告诉我们导函数图像的高度。导函数记录的是切线的斜率。

例如，考虑 $f(x)=x^3-3x$。由基本求导规则（下一节点将证明），$f'(x)=3x^2-3$。

| $x$ | $f(x)$ | $f'(x)$ | 原曲线的局部方向 |
|---:|---:|---:|---|
| $-2$ | $-2$ | $9$ | 向右上方 |
| $-1$ | $2$ | $0$ | 水平 |
| $0$ | $0$ | $-3$ | 向右下方 |
| $1$ | $-2$ | $0$ | 水平 |
| $2$ | $2$ | $9$ | 向右上方 |

从这个对应关系，可以看出 $f'$ 的图像是一条在 $x=\pm1$ 与横轴相交的抛物线。原曲线在这些位置具有水平切线；原曲线向下倾斜时，导函数位于横轴下方。

如果两条曲线中一条有水平切线，另一条在相应的横坐标处等于零，就获得了辨认原函数与导函数的线索。还需要进一步检查斜率的正负与数值是否一致，而不是凭形状猜测。

连续性回答的是“我们能否沿着曲线接近这个点而到达正确的函数值？”可导性回答的是“当我们接近这个点时，能否用唯一的有限斜率描述它的局部方向？”

后一种要求自然包含前一种，却远远不止前一种。
