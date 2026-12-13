# Squeeze Theorem

*夹逼定理 · MTH026 / §2.3*

**Node ID:** `mth026-squeeze-theorem`

**即使一个函数不断振荡，只要它始终被夹在两个趋向同一数值的函数之间，它的极限也就被确定了。**

一个振荡的函数，怎样才能拥有极限？

考虑 $\cos(1/x)$。当 $x$ 越来越接近 0，$1/x$ 就越来越大，余弦函数在 $-1$ 和 $1$ 之间越来越频繁地摆动。它无法选定一个最终趋近的数值。

现在只做一件事：把每个函数值乘以 $x$。

$$g(x)=x\cos\frac1x.$$

振荡仍然存在，频率也没有变慢。然而，这一次整个函数会趋于零。

我们并不需要预测下一次振荡出现在什么位置。因为无论余弦函数怎样变化，它都不能逃离某个正在收缩的范围。

## What We Can Know Without Knowing the Exact Value

由三角函数的取值范围，

$$-1\le\cos\frac1x\le1.$$

如果直接把整个不等式乘以 $x$，需要分别讨论 $x>0$ 和 $x<0$，因为乘以负数会改变不等号方向。一个更自然的方式是先控制绝对值：

$$\left|x\cos\frac1x\right|=|x|\left|\cos\frac1x\right|\le |x|.$$

于是

$$-|x|\le x\cos\frac1x\le |x|.$$

在任意合法输入上，我们都知道振荡的最大可能幅度。随着 $x\to0$，两个边界 $-|x|$ 和 $|x|$ 同时趋向零。

| 距离原点的距离 $|x|$ | 不论振荡相位如何，$g(x)$ 的取值范围 |
|---:|---|
| $0.1$ | $[-0.1,0.1]$ |
| $0.01$ | $[-0.01,0.01]$ |
| $0.001$ | $[-0.001,0.001]$ |

```text
                      y
         \            │            /   upper: |x|
          \    ·~·    │   ·~·    /
           \      ~·  │ ·~      /
────────────\─────────○────────/──────── x
            /     ·~  │ ~·     \
           /   ~·     │    ·~   \
          /           │          \     lower: −|x|
```

示意：上、下界在原点汇合；中间函数即使振荡，也必须被限制在两条边界之间。示意线条不代表具体的振荡周期。

如果上下边界都进入任意小的目标误差带，那么夹在中间的函数也没有别的地方可去。这就是 Squeeze Theorem（又称 Sandwich Theorem）。

## Theorem — Squeeze Theorem

Let $f,g,h$ be real-valued functions on a common domain having $a$ as an accumulation point. Suppose that

$$f(x)\le g(x)\le h(x)$$

for all $x$ sufficiently close to $a$, except possibly at $a$. If

$$\lim_{x\to a}f(x)=\lim_{x\to a}h(x)=L,$$

then

$$\boxed{\lim_{x\to a}g(x)=L.}$$

这个定理的特殊之处在于，我们不需要预先知道中间函数 $g$ 的极限存在。恰恰是两个边界拥有共同的极限，迫使中间函数也拥有同一个极限。

如果只知道 $f\to L_1$、$h\to L_2$ 且 $L_1\ne L_2$，就没有这种强制力。例如 $-1\le\cos(1/x)\le1$，但两条边界的极限分别为 $-1$ 和 $1$，所以不能推出中间函数收敛。

### Proof — One Neighborhood for Both Bounds

Given any $\varepsilon>0$, since $f(x)\to L$, there exists $\delta_1>0$ such that

$$0<|x-a|<\delta_1\implies L-\varepsilon<f(x)<L+\varepsilon.$$

Since $h(x)\to L$, there exists $\delta_2>0$ such that

$$0<|x-a|<\delta_2\implies L-\varepsilon<h(x)<L+\varepsilon.$$

Let $\delta_0>0$ be a radius on which the given inequalities hold, and choose

$$\delta=\min\{\delta_0,\delta_1,\delta_2\}.$$

For every admissible $x$ with $0<|x-a|<\delta$,

$$L-\varepsilon<f(x)\le g(x)\le h(x)<L+\varepsilon.$$

Hence $|g(x)-L|<\varepsilon$. By the definition of a limit, $g(x)\to L$. $\square$

为什么取最小的 $\delta$？因为上下界可能以完全不同的速度接近 $L$。我们必须找到一个两条边界已经同时满足精度要求、并且原不等式仍然成立的范围，而不是分别在两个不同范围里得出结论。

回到开头，利用 $-|x|\to0$ 和 $|x|\to0$，立刻得到

$$\lim_{x\to0}x\cos\frac1x=0.$$

## How to Discover Useful Bounds

夹逼定理的难点通常不是使用定理，而是发现边界。直接试图求中间函数的极限没有进展时，可以反过来问：为了得到目标极限，我只需要控制什么？

假设目标是证明 $g(x)\to L$。我们真正关心的不是 $g(x)$ 本身的精确表达式，而是误差

$$|g(x)-L|.$$

如果能够找到一个简单的非负函数 $r(x)$，满足

$$0\le |g(x)-L|\le r(x),\qquad r(x)\to0,$$

便有

$$L-r(x)\le g(x)\le L+r(x).$$

两个边界自动具有共同的极限 $L$。这可以解释夹逼法中一个非常有用的推论。

**Corollary — Absolute-Value Criterion**

$$\lim_{x\to a}u(x)=0\quad\Longleftrightarrow\quad\lim_{x\to a}|u(x)|=0.$$

正向结论直接来自极限定义，因为 $||u(x)|-0|=|u(x)-0|$。反向可由 $-|u(x)|\le u(x)\le |u(x)|$ 和夹逼定理获得。于是我们只需控制误差的大小，不需要追踪误差究竟为正还是负。

**Definition — Bounded Function**

A function $v:D\to\mathbb R$ is bounded on $D$ if there exists a constant $M>0$ such that $|v(x)|\le M$ for all $x\in D$.

如果 $v$ 仅在 $a$ 附近满足这个条件，就称它 locally bounded near $a$。一个函数有界不等于它有极限；开头的余弦振荡就是反例。

**Corollary — Vanishing Factor Times a Bounded Factor**

If $u(x)\to0$ as $x\to a$ and $v$ is bounded in a punctured neighborhood of $a$, then $u(x)v(x)\to0$.

证明只需要一个估计：

$$0\le|u(x)v(x)|\le M|u(x)|\to0.$$

与 Product Law 不同，这里不需要 $v(x)$ 自己收敛。它只要不能无限放大那个正在消失的因子即可。

为什么一定要有界？取 $u(x)=x$ 和 $v(x)=1/x$，前者趋于零，但后者在原点附近无界，其乘积恒为 1。

## An Unfamiliar Limit Becomes Familiar

考虑

$$\lim_{x\to0}\frac{x^2\sin(1/x)}{1+x^2}.$$

分子中的 $\sin(1/x)$ 不存在极限，所以不能直接把每一项的极限相乘。但我们知道

$$0\le\left|\frac{x^2\sin(1/x)}{1+x^2}\right|\le \frac{x^2}{1+x^2}\le x^2.$$

最右侧趋于零，所以所求极限为零。

这个过程没有计算出任何一次振荡的真实值。我们消除了不需要知道的信息，只保留最重要的误差上界。

## The Same Idea Far Away

夹逼不是只用于有限点。考虑 $x\to+\infty$ 时的函数

$$g(x)=\frac{\sin x}{x}.$$

对于 $x>0$，

$$-\frac1x\le\frac{\sin x}{x}\le\frac1x.$$

随着 $x$ 无限制增大，两个边界都趋于零，因此 $\sin x/x\to0$。若 $x\to-\infty$，利用绝对值估计 $|\sin x/x|\le1/|x|$ 可得同样结论。

有趣的是，把 $x$ 改为趋向 0 后，这个结论不再能由同一个估计得到：$1/|x|$ 不会缩小，反而会增大。这时候必须寻找更精细的边界。

例如讲义给出了如下在原点附近成立的不等式（此处先将不等式作为已知条件）：

$$1-\frac{x^2}{6}\le\frac{\sin x}{x}\le1,\qquad x\ne0.$$

于是两个边界共同趋于 1，从而

$$\lim_{x\to0}\frac{\sin x}{x}=1.$$

后续 First Important Limit 将通过单位圆的几何关系建立适合证明这一结论的上下界，而不需要事先知道正弦函数的导数。

**夹逼定理不是要求我们知道一个复杂对象的所有变化，而是让我们理解：只要误差的最大可能范围本身趋于零，就已经拥有足够的信息来确定极限。**

---
*课程依据：Week 2 PDF pp. 34–35；Week 3 PDF pp. 34–36, 41（夹逼及其推论）。无穷远夹逼同时参考 Week 3 PDF p. 39。*
