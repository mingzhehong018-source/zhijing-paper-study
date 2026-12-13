# Local Extrema

*局部极值 · MTH026 / §4.3*

`mth026-local-extrema`

一个人站在山顶，能够确定自己比周围的人都站得更高。但仅凭这样的观察，他能否断定自己站在整个山脉的最高处？

不能。因为「周围没有更高的地方」与「任何地方都没有更高的地方」是两个不同的判断。

在微积分中，这个区别决定了我们怎样理解 Maximum 和 Minimum：一个点的优越性究竟是相对于整个定义域，还是仅相对于它附近的点？

## The Mathematics of “Nearby”

设函数 $f$ 的定义域为 $S$。为了讨论 $c\in S$ 附近的函数值，我们不必规定一个固定大小的范围，只需要存在一个包含 $c$ 的足够小的开区间。

**Definition — Local Extrema**

Let $f:S\to\mathbb R$ and $c\in S$.

- $f(c)$ is a **local maximum value** of $f$ if there exists an open interval $(a,b)$ containing $c$ such that $f(c)\ge f(x)$ for every $x\in(a,b)\cap S$.
- $f(c)$ is a **local minimum value** of $f$ if there exists an open interval $(a,b)$ containing $c$ such that $f(c)\le f(x)$ for every $x\in(a,b)\cap S$.
- A **local extreme value** is either a local maximum value or a local minimum value.

用更对称的形式，可以把 local maximum 的条件写成

$$\exists\delta>0,\quad\forall x\in S:\quad |x-c|<\delta\ \Longrightarrow\ f(x)\le f(c).$$

Local minimum 只需把最后一个不等号反向。这里的 $\delta$ 可以非常小；一旦找到一个合适的范围，就已经证明了局部极值的存在。

对比此前学过的 Global Maximum：

$$\forall x\in S,\quad f(x)\le f(c).$$

它没有「足够靠近 $c$」这个限制。

因此，global maximum 一定是 local maximum，global minimum 一定是 local minimum。反向推理却不成立。局部极值描述的是一个点与其邻域的关系，而不是它在整个函数值集合中的排名。

注意 $c$ 是 local extreme point（极值所在的自变量位置），$f(c)$ 是 local extreme value（极值）。若要求邻域内所有其他点都严格低于或严格高于 $f(c)$，则称为 **strict local extremum**。本课程普通局部极值的定义允许相等。

## One Curve, Several Different Answers

考虑函数

$$f(x)=\frac13x^3-x^2-3x+4,\qquad x\in\mathbb R.$$

它的导数为

$$f'(x)=x^2-2x-3=(x+1)(x-3).$$

利用已经学过的导数与单调性的关系：

```text
                  -1                   3
 x  ───────────────●───────────────────●───────────────→
 f'         +                 −                 +
 f          ↗     peak        ↘      valley     ↗
```

函数先严格递增，再严格递减，最后又严格递增。

在 $-1$ 附近，函数从两侧接近该点时，函数值都低于 $f(-1)$，所以

$$f(-1)=-\frac13-1+3+4=\frac{17}{3}$$

是 local maximum value。

在 $3$ 附近，函数从两侧接近该点时，函数值都高于 $f(3)$，所以

$$f(3)=9-9-9+4=-5$$

是 local minimum value。

但看看更远处：

$$f(6)=72-36-18+4=22>\frac{17}{3},$$

$$f(-6)=-72-36+18+4=-86<-5.$$

两个局部极值都不是全局极值。实际上，由最高次项的支配作用，

$$\lim_{x\to\infty}f(x)=+\infty,\qquad \lim_{x\to-\infty}f(x)=-\infty.$$

因此整个函数没有 global maximum，也没有 global minimum。

假如我们只改变定义域，把同一个函数限制在 $[-1,3]$ 上，情况就完全不同了。在这个区间上函数严格递减，$f(-1)=17/3$ 和 $f(3)=-5$ 分别成为全局最大值和最小值。

公式没有改变，函数值也没有改变，但允许比较的对象改变了，极值的性质随之改变。**Extremum 必须相对于一个明确的定义域来讨论。**

## Can an Endpoint Be a Local Maximum?

这一点很容易被「山顶」的图像误导。考虑

$$g(x)=x,\qquad x\in[0,1].$$

整条曲线没有转弯，却有一个 global minimum $g(0)=0$ 和一个 global maximum $g(1)=1$。

它们也是 local extrema。以 $c=1$ 为例，取 $\delta=0.1$，真正参与比较的不是整个 $(0.9,1.1)$，而是

$$(0.9,1.1)\cap[0,1]=(0.9,1].$$

这个集合中的每一个点都满足 $g(x)\le g(1)$，所以右端点是 local maximum。左端点同理。

为什么定义中专门使用 $(a,b)\cap S$？正是为了使比较只涉及函数实际存在的点，而不是定义域之外的假想点。

本课程讲义采用包含端点局部极值的约定。有些教材把 local extrema 限定在内部点，使用其他教材时需要辨认这种定义差别。

## Where Are Local Extrema Allowed to Occur?

如果一个内部点 $c$ 是局部最大值的位置，那么当 $h$ 足够小时，$f(c+h)-f(c)\le0$。把同一个不等式除以两种符号的 $h$：

$$\begin{cases}
\dfrac{f(c+h)-f(c)}{h}\le0,& h>0,\\[6pt]
\dfrac{f(c+h)-f(c)}{h}\ge0,& h<0.
\end{cases}$$

如果导数存在，左右极限必须相等。一个数既不大于零，又不小于零，只能是零。因此 $f'(c)=0$。局部最小值的证明类似。

**Theorem — Fermat's Theorem (Interior Local Extrema)**

If $f$ has a local extremum at an interior point $c$ of its domain and $f$ is differentiable at $c$, then $f'(c)=0$.

这也解释了为什么前面的端点 $g'(1)$ 可以不具有水平切线：定义域只在端点的一侧提供比较对象，双侧差商的约束并不存在。

对于定义在区间上的函数，课程中的 Critical Point Theorem 因而给出三类可能的位置：

| Candidate type | Condition | Example |
|---|---|---|
| Endpoint | 属于定义域的端点 | $x$ on $[0,1]$ at $1$ |
| Stationary point | $f'(c)=0$ | $x^2$ at $0$ |
| Singular point | 内部点属于定义域，但 $f'(c)$ 不存在 | $|x|$ at $0$ |

例如 $|x|$ 在零点的左右导数分别为 $-1,1$，并不相等，但 $|x|\ge0$ 直接证明了它是 local minimum。奇异点不能因为求导失败而被漏掉。

同时，critical point 只是候选。例如 $x^3$ 在 $0$ 处满足 $f'(0)=0$，却在零点两侧分别取负值与正值，零点不是局部极值。

## What If the Top Is Flat?

考虑定义在整个实轴上的函数

$$q(x)=\begin{cases}
x,&x<0,\\
0,&0\le x\le1,\\
x-1,&x>1.
\end{cases}$$

```text
                 x=0             x=1
 q increasing  ↗  ●───────────────●  ↗ increasing
                       constant
```

它在 $[0,1]$ 上是一段水平线，整个函数非减，但不是严格递增。任取 $c\in(0,1)$，只要选取足够小的邻域使它完全落在 $[0,1]$ 内，邻域中的函数值就全部等于零。

因此，在普通的非严格定义下，$q(c)=0$ 同时是 local maximum value 和 local minimum value！它却既不是 global maximum，也不是 global minimum。

这并不矛盾。「至少和附近所有点一样高」与「至少和附近所有点一样低」可以同时为真。若使用 strict local extremum，则这段平坦区域的内部点两者都不是。

可见「由升转降」只是识别严格局部最大值的一种常用充分条件，而不是普通局部最大值的定义本身。

## From Candidates to Conclusions

局部极值的定义通过不等式进行比较。Critical Point Theorem 则大幅缩小了寻找极值的位置，但并不负责判断每个候选点的身份。

接下来要学的 First Derivative Test 会研究候选点两侧函数的升降方向，Second Derivative Test 则研究驻点附近的斜率变化。它们都是用更容易计算的导数信息去证明同一件事：附近是否还存在比当前位置更高或更低的选择。

局部与全局之间的距离也将成为开区间最值和 Optimization 的重要问题。一个点附近无法继续改善，并不等于所有可能的选择都不如它。

*Course reference: MTH026 Public Slides 2026-8, PDF pp. 2–5. 多项式取值比较、平坦区间及 Fermat's Theorem 推导为教学延伸。*
