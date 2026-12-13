<!-- node_id: mth026-inverse-trig-derivatives -->
# Inverse Trigonometric Derivatives

反三角函数求导 · MTH026 / §3.10

假设我们通过一个测量装置记录单位圆上某个点的高度 $h$，再由这个高度反推出它所对应的角度 $\theta$。如果高度从 $0.1$ 增加到 $0.11$，角度只会发生很小的变化；如果高度从 $0.98$ 增加到 $0.99$，角度的变化却会明显增大。

为什么同样是 $0.01$ 的高度增量，在接近圆的最高点时，会对应更大的角度增量？

反三角函数的导数正是对这种现象的定量描述。它告诉我们的不是角度本身，而是从测量结果反推角度时，角度对微小输入变化的敏感程度。

## First Decide Which Angle We Mean

在学习反函数时，我们已经知道：反函数必须能够从一个输出唯一地恢复一个输入。但是三角函数具有周期性。例如，

$$\sin\frac\pi6=\sin\frac{5\pi}6=\frac12.$$

如果把 Sine Function 的定义域设为整个实数轴，给定 $1/2$ 时就无法确定原来的角度。

因此，我们需要选取一个合适的区间，使原三角函数在该区间严格单调，同时覆盖它的全部值域。

**Definition — Principal Branches of Inverse Trigonometric Functions**

The inverse sine, inverse cosine, and inverse tangent functions are the inverses of the corresponding trigonometric functions restricted to the following intervals:

| Function | Restricted domain of the original function | Domain of the inverse | Principal range of the inverse |
|---|---|---|---|
| $\arcsin x=\sin^{-1}x$ | $[-\pi/2,\pi/2]$ | $[-1,1]$ | $[-\pi/2,\pi/2]$ |
| $\arccos x=\cos^{-1}x$ | $[0,\pi]$ | $[-1,1]$ | $[0,\pi]$ |
| $\arctan x=\tan^{-1}x$ | $(-\pi/2,\pi/2)$ | $\mathbb R$ | $(-\pi/2,\pi/2)$ |

例如

$$\arcsin\frac12=\frac\pi6,$$

而不是 $5\pi/6$，因为后者不在 Principal Range（主值范围）内。

主值范围并不只是为了确定答案应该落在哪里。在接下来的求导过程中，它将直接决定平方根前的正负号。

还要注意：$\sin^{-1}x$ 是 inverse sine 的记号，而不是 $1/\sin x$。后者是 Cosecant Function（余割函数），写作 $\csc x$。这里用 $\arcsin$、$\arccos$、$\arctan$ 可以避免这种符号歧义。

下文中的角度全部采用 Radians（弧度）。

## Discovering the Derivative of Arcsine

令

$$y=\arcsin x.$$

我们希望知道 $dy/dx$，但 $\arcsin x$ 的显式形式似乎没有提供任何便于计算的代数表达式。

相比之下，反过来写就容易得多：

$$x=\sin y,\qquad -\frac\pi2\le y\le\frac\pi2.$$

我们已经知道原三角函数的导数：

$$\frac{dx}{dy}=\cos y.$$

当 $-1<x<1$ 时，对应的 $y$ 位于 $(-\pi/2,\pi/2)$ 内部，此时 $\cos y>0$。根据 Inverse Function Theorem，反函数在这些点一定可导，而且

$$\frac{dy}{dx}=\frac1{\cos y}.$$

现在我们得到了一个关于 $y$ 的导数表达式。但原函数是关于 $x$ 的，因此还需要把 $\cos y$ 用 $x$ 表示。

根据 Pythagorean Identity，

$$\cos^2 y=1-\sin^2 y=1-x^2.$$

这时不能直接断定 $\cos y=\sqrt{1-x^2}$，因为一般而言，平方后我们丢失了符号信息：

$$\cos y=\pm\sqrt{1-x^2}.$$

我们必须回到 $y$ 的主值范围。由于 $y\in(-\pi/2,\pi/2)$，余弦始终为正，所以

$$\cos y=\sqrt{1-x^2}.$$

于是得到

$$\boxed{\frac{d}{dx}\arcsin x=\frac1{\sqrt{1-x^2}},\qquad -1<x<1.}$$

整个证明中没有直接对复杂的反三角函数进行极限运算。我们先利用熟悉的原函数求导，再通过主值范围将导数转换为原来的自变量。

## The Geometry Behind the Square Root

刚才公式中的 $\sqrt{1-x^2}$ 并不是偶然出现的代数结构。

在单位圆的右半部分，令 $\theta=\arcsin x$。此时圆上对应的点为

$$P=(\cos\theta,\sin\theta)=(\sqrt{1-x^2},x).$$

下面以 $x>0$ 为例，图中水平投影长度就是 $\sqrt{1-x^2}$：

```text
                          (0,1)
                            ●
                            │ .-´`-.
                   (0,x)    ●──────────● P
                            │          │
                         x  │        / │
                            │      /   │ radius = 1 (OP)
                            │ θ  /     │
                            O──────────●────────→ horizontal
                            └─ sqrt(1-x²) ─┘
```

更准确地说，沿圆周改变角度时，竖直坐标的瞬时变化率为

$$\frac{dx}{d\theta}=\cos\theta=\sqrt{1-x^2}.$$

越接近圆的顶部，水平投影越短，竖直坐标随角度的变化也就越缓慢。现在我们反过来，由高度恢复角度，这个很小的正数就变成了分母：

$$\frac{d\theta}{dx}=\frac1{\sqrt{1-x^2}}.$$

| Height $x$ | Angle $\arcsin x$ (degrees, for illustration) | Derivative (radians per unit height) |
|---:|---:|---:|
| 0 | $0^\circ$ | 1.0000 |
| 0.5 | $30^\circ$ | 1.1547 |
| 0.9 | $64.158^\circ$ | 2.2942 |
| 0.99 | $81.890^\circ$ | 7.0888 |
| 0.999 | $87.437^\circ$ | 22.3663 |

这就解释了开头的测量现象。

在 $x=0.1$ 附近，若高度增加 $0.01$，一阶近似给出的角度增量为

$$\Delta\theta\approx\frac{0.01}{\sqrt{1-0.1^2}}\approx0.01005\ \mathrm{rad}.$$

在 $x=0.98$ 附近，同样的高度增量则对应

$$\Delta\theta\approx\frac{0.01}{\sqrt{1-0.98^2}}\approx0.05025\ \mathrm{rad}.$$

后者的一阶估计约为前者的五倍。实际从 $0.98$ 到 $0.99$ 的角度增量约为 $0.05873$ 弧度，因为在接近端点时，导数本身变化得也很快。一阶近似需要结合输入增量的尺度理解。

## Why Arccosine Has a Negative Derivative

令

$$y=\arccos x.$$

这一次，反过来写为

$$x=\cos y,\qquad 0\le y\le\pi.$$

对于 $-1<x<1$，对应的 $y\in(0,\pi)$，于是 $\sin y>0$。

原函数的导数为

$$\frac{dx}{dy}=-\sin y\ne0.$$

利用反函数求导定理，

$$\frac{dy}{dx}=-\frac1{\sin y}.$$

又因为 $\sin y>0$，所以

$$\sin y=\sqrt{1-\cos^2y}=\sqrt{1-x^2}.$$

最终得到

$$\boxed{\frac{d}{dx}\arccos x=-\frac1{\sqrt{1-x^2}},\qquad -1<x<1.}$$

为什么这两个公式恰好只差一个负号？

因为在各自的主值范围内，Inverse Sine 与 Inverse Cosine 满足一个精确的关系：

$$\arcsin x+\arccos x=\frac\pi2.$$

要证明这个关系，令 $\alpha=\arcsin x$，那么 $\pi/2-\alpha\in[0,\pi]$，并且

$$\cos\left(\frac\pi2-\alpha\right)=\sin\alpha=x.$$

根据主值的唯一性，$\arccos x=\pi/2-\alpha$。

因此在 $(-1,1)$ 内，两边求导自然得到

$$D_x\arccos x=-D_x\arcsin x.$$

两条曲线的变化彼此抵消：一个角度增加时，另一个角度必须等量减少，才能保持它们的和恒为 $\pi/2$。

## Arctangent: A Different Geometry, A Different Sensitivity

与正弦、余弦不同，Tangent Function 在主值区间内的输出可以是任意实数。因此 $\arctan x$ 的定义域没有 $[-1,1]$ 的限制。

令

$$y=\arctan x,\qquad -\frac\pi2<y<\frac\pi2.$$

则 $x=\tan y$。原函数的导数是

$$\frac{dx}{dy}=\sec^2y=1+\tan^2y.$$

它始终大于零，所以反函数在所有实数 $x$ 处可导。根据 Inverse Function Theorem，

$$\frac{dy}{dx}=\frac1{1+\tan^2y}=\frac1{1+x^2}.$$

即

$$\boxed{\frac{d}{dx}\arctan x=\frac1{1+x^2},\qquad x\in\mathbb R.}$$

观察这个公式：$\arctan$ 的导数始终为正，最大值是原点处的 $1$，当 $|x|$ 不断增大时，导数反而越来越小。

可以把 $x$ 理解为一条直线的斜率，而 $\arctan x$ 则是直线与正水平轴之间、位于 $(-\pi/2,\pi/2)$ 的角度。

当斜率从 $0$ 变为 $1$，角度从 $0^\circ$ 变为 $45^\circ$；当斜率从 $100$ 变为 $101$，角度的变化却只有约 $0.00567^\circ$。

| Slope $x$ | Angle $\arctan x$ (degrees) | Derivative (radians per unit slope) |
|---:|---:|---:|
| 0 | 0 | 1 |
| 1 | 45 | 0.5 |
| 10 | 84.289 | 0.009901 |
| 100 | 89.427 | 0.000100 |

```text
Same horizontal run = 1

     /                 │ /  nearly vertical
    / slope 1          │/   slope 100 or 101
   /                   /
  / 45°               /  about 89.4°
 O──────────         O──────────
```

越接近竖直方向，继续增加斜率所带来的角度变化越小。这与 $\arcsin$ 在端点附近的敏感性恰好形成鲜明对比。

## Theorem — Derivatives of Inverse Trigonometric Functions

For angles measured in radians,

$$\boxed{\begin{aligned}
D_x\arcsin x&=\frac1{\sqrt{1-x^2}},&& -1<x<1,\\
D_x\arccos x&=-\frac1{\sqrt{1-x^2}},&& -1<x<1,\\
D_x\arctan x&=\frac1{1+x^2},&& x\in\mathbb R.
\end{aligned}}$$

上面三个公式已经分别证明。它们都来自同一个反函数求导定理，只是原三角函数的导数与主值范围不同。

## Defined Does Not Mean Differentiable

Inverse Sine 在 $x=1$ 处有定义：$\arcsin1=\pi/2$。那么为什么导数公式不包含 $x=1$？

除了这一点是定义域端点，实际上它连有限的左导数都没有。

取 $t>0$ 且 $t\to0$，令 $x=\cos t$。那么

$$\arcsin x=\frac\pi2-t.$$

于是 $x=1$ 处的左差商为

$$\begin{aligned}
\frac{\arcsin x-\arcsin1}{x-1}
&=\frac{-t}{\cos t-1}\\
&=\frac{t}{1-\cos t}\\
&=\frac{t}{2\sin^2(t/2)}\\
&=\frac2t\left(\frac{t/2}{\sin(t/2)}\right)^2.
\end{aligned}$$

利用 First Important Limit，最后的括号趋于 $1$，而 $2/t\to+\infty$。所以左差商趋于正无穷。

这说明 $\arcsin$ 在 $x=1$ 处虽然连续，却没有有限的左导数。由于 $\arcsin(-x)=-\arcsin x$，在 $x=-1$ 处同样没有有限右导数。再由 $\arccos x=\pi/2-\arcsin x$，可知 $\arccos$ 在两个端点的相应一侧差商趋于负无穷。

这一事实与原三角函数在对应角度处的水平切线完全一致：反射之后会成为竖直切线，而不是一个拥有有限斜率的普通切线。

## When an Inverse Trigonometric Function Is Composed with Another Function

若 $u(x)$ 可导，且处于相应的导数定义域内，则 Chain Rule 给出

$$\begin{aligned}
D_x\arcsin u(x)&=\frac{u'(x)}{\sqrt{1-u(x)^2}},&& |u(x)|<1,\\
D_x\arccos u(x)&=-\frac{u'(x)}{\sqrt{1-u(x)^2}},&& |u(x)|<1,\\
D_x\arctan u(x)&=\frac{u'(x)}{1+u(x)^2}.&&
\end{aligned}$$

**Example — Inverse sine of a scaled input.**

设 $y=\arcsin(2x)$。原函数的定义域为 $[-1/2,1/2]$。在内部，

$$\boxed{y'=\frac2{\sqrt{1-4x^2}},\qquad |x|<\frac12.}$$

分子中的 $2$ 来源于内层函数 $2x$ 的导数。

**Example — Inverse cosine of a quadratic expression.**

设 $y=\arccos(x^2)$。定义域为 $[-1,1]$，在 $|x|<1$ 时，

$$\boxed{y'=-\frac{2x}{\sqrt{1-x^4}}.}$$

分母不是 $\sqrt{1-x^2}$，而是 $\sqrt{1-(x^2)^2}$。因为反余弦实际接收的整个输入是 $x^2$。

**Example — A tangent inverse with a reciprocal input.**

设 $y=\arctan(1/x)$，其中 $x\ne0$。

$$\begin{aligned}
y'&=\frac{-1/x^2}{1+1/x^2}\\
&=-\frac1{1+x^2}.
\end{aligned}$$

化简后的公式在 $x=0$ 看起来也有定义，但原函数在该点没有定义，而且左右极限分别为 $-\pi/2$ 与 $\pi/2$，不能通过简化导数来消除原函数的间断。

## A Composition That Is Not Always the Identity

从反函数的名称出发，我们可能会认为

$$\arcsin(\sin x)=x$$

对所有 $x$ 都成立。

但这是不正确的。例如

$$\arcsin\left(\sin\frac{5\pi}6\right)=\frac\pi6\ne\frac{5\pi}6.$$

如果直接对 $\arcsin(\sin x)$ 求导，在 $\cos x\ne0$ 时我们得到

$$\begin{aligned}
\frac{d}{dx}\arcsin(\sin x)
&=\frac{\cos x}{\sqrt{1-\sin^2x}}\\
&=\frac{\cos x}{\sqrt{\cos^2x}}\\
&=\frac{\cos x}{|\cos x|}.
\end{aligned}$$

它不是恒等于 $1$，而是在 $\cos x>0$ 时等于 $1$，在 $\cos x<0$ 时等于 $-1$。

这是因为 Principal Range 要求反正弦的输出总被折回 $[-\pi/2,\pi/2]$。例如在 $[0,2\pi]$ 上，

$$\arcsin(\sin x)=\begin{cases}
x,&0\le x\le\pi/2,\\
\pi-x,&\pi/2\le x\le3\pi/2,\\
x-2\pi,&3\pi/2\le x\le2\pi.
\end{cases}$$

```text
 value
  π/2        ●
            / \
  0   ●────/───\──────/────●
                \    /
 -π/2            \──●
      0     π/2   π  3π/2  2π     x
      rising      falling   rising
```

图示仅表示折线结构，精确位置以分段公式为准。在 $x=\pi/2$ 与 $3\pi/2$ 处，左右斜率不同，函数有尖角。这些尖角不是原来的正弦函数具有的，而是主值折回过程产生的。

这个例子把反三角函数求导中的两个核心条件联系起来：首先必须理解所取的反函数分支，其次必须正确处理由该分支决定的符号。尤其不能把 $\sqrt{\cos^2x}$ 无条件写成 $\cos x$。

从 $\arcsin$ 的端点敏感性、$\arccos$ 的反向变化，到 $\arctan$ 对大斜率的压缩，三个公式本质上都在回答同一个问题：**当我们逆转一个三角关系时，原来局部的变化规律将如何改变？**
