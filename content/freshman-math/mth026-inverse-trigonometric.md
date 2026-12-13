<!-- node_id: mth026-inverse-trigonometric -->
MTH026 / Functions

# Inverse Trigonometric Functions

## 反三角函数

假设有人告诉你，一个旋转方向的纵坐标是 $1/2$。你能够由此知道它转了多少角度吗？

$$\sin\frac\pi6=\sin\frac{5\pi}6=\sin\frac{13\pi}6=\frac12.$$

第一个角度只转了很小一段，第二个角度已经经过圆的最高点，第三个角度甚至已经转完了一圈。它们却留下了相同的纵坐标。

**反三角函数并不能恢复被周期性丢失的信息。它所做的，是从许多具有相同三角函数值的角度中，选取一个唯一的代表。**

## Choosing a Principal Interval

回忆 Inverse Function 的存在条件：原函数必须是 one-to-one，即不同的输入不能产生相同的输出。

整个 sine 函数显然不满足这一条件。但是如果只保留 $[-\pi/2,\pi/2]$ 上的一段图像，就会发现两个重要事实：

- sine 在此区间严格递增，所以任意一个输出只对应一个输入。
- 这段图像的值域仍然是整个 $[-1,1]$，所以并没有丢掉任何可能的 sine 值。

这样，我们无需保留所有原始角度，也能为每一种可能的输出建立唯一的反向对应关系。

| $\theta$ | $-\pi/2$ | $-\pi/6$ | $0$ | $\pi/6$ | $\pi/2$ |
|---|---:|---:|---:|---:|---:|
| $\sin\theta$ | −1 | −1/2 | 0 | 1/2 | 1 |

这条被选中的区间称为 Principal Interval（主值区间）。选择其他覆盖完整值域且严格单调的分支也可以构造某种反函数，但数学上采用统一的标准分支。

**Definition — Inverse Sine Function**

The inverse sine function, denoted by $\arcsin x$ or $\sin^{-1}x$, is the inverse of sine restricted to $[-\pi/2,\pi/2]$:

$$\boxed{y=\arcsin x\iff \sin y=x,\quad -\frac\pi2\le y\le\frac\pi2.}$$

这里的 $x$ 不再是角度，而是一个纵坐标；$y$ 才是所求的角度。

cosine 的标准分支选在 $[0,\pi]$，因为它从 1 严格下降至 −1。tangent 的标准分支选在 $(-\pi/2,\pi/2)$，因为它严格递增并取遍全部实数。

**Definition — Inverse Cosine Function**

The inverse cosine function, denoted by $\arccos x$ or $\cos^{-1}x$, is the inverse of cosine restricted to $[0,\pi]$:

$$\boxed{y=\arccos x\iff \cos y=x,\quad 0\le y\le\pi.}$$

**Definition — Inverse Tangent Function**

The inverse tangent function, denoted by $\arctan x$ or $\tan^{-1}x$, is the inverse of tangent restricted to $(-\pi/2,\pi/2)$:

$$\boxed{y=\arctan x\iff \tan y=x,\quad -\frac\pi2<y<\frac\pi2.}$$

## What the Inverse Graph Remembers

原函数图像上的点 $(a,b)$，在反函数图像上变成 $(b,a)$。所以只要把选定分支关于直线 $y=x$ 反射，就得到了反函数的图像。

| Function | Domain | Range | Monotonicity | Parity |
|---|---|---|---|---|
| $\arcsin x$ | $[-1,1]$ | $[-\pi/2,\pi/2]$ | Increasing | Odd |
| $\arccos x$ | $[-1,1]$ | $[0,\pi]$ | Decreasing | Neither |
| $\arctan x$ | $\mathbb R$ | $(-\pi/2,\pi/2)$ | Increasing | Odd |

例如 $\arcsin(-1)=-\pi/2$、$\arcsin 0=0$、$\arcsin1=\pi/2$；而 $\arccos(-1)=\pi$、$\arccos0=\pi/2$、$\arccos1=0$。

对 arctan，输入可以任意大，但输出总在 $-\pi/2$ 与 $\pi/2$ 之间。直线的斜率越来越大，方向越来越接近竖直，却不能通过任何有限斜率真正达到竖直。

关于奇偶性，也可以从定义推出。若 $y=\arcsin x$，则 $\sin(-y)=-x$，且 $-y$ 仍在主值区间。因此唯一性保证

$$\arcsin(-x)=-\arcsin x.$$

同理，$\arctan(-x)=-\arctan x$。

对于 cosine，主值区间不是关于 0 对称的，而是关于 $\pi/2$ 对称。若 $y=\arccos x$，则 $\cos(\pi-y)=-x$ 且 $\pi-y\in[0,\pi]$，所以

$$\arccos(-x)=\pi-\arccos x.$$

## Cancellation Is Directional

反函数可以消去原函数，但对三角函数而言，消去的方向至关重要。

对每个 $x\in[-1,1]$，$\arcsin x$ 本来就是一个 sine 值为 $x$ 的角。因此

$$\sin(\arcsin x)=x.$$

然而，反过来计算 $\arcsin(\sin x)$ 时，sine 可能已经丢失了原来的角度信息。

例如：

$$\arcsin\left(\sin\frac{5\pi}6\right)=\arcsin\frac12=\frac\pi6\ne\frac{5\pi}6.$$

**Theorem — Cancellation Formulas**

$$\begin{aligned}
\sin(\arcsin x)&=x && (|x|\le1),\\
\cos(\arccos x)&=x && (|x|\le1),\\
\tan(\arctan x)&=x && (x\in\mathbb R).
\end{aligned}$$

In the reverse order, the following identities hold exactly on the corresponding principal intervals:

$$\begin{aligned}
\arcsin(\sin\theta)&=\theta && (-\pi/2\le\theta\le\pi/2),\\
\arccos(\cos\theta)&=\theta && (0\le\theta\le\pi),\\
\arctan(\tan\theta)&=\theta && (-\pi/2<\theta<\pi/2).
\end{aligned}$$

在主值区间之外，应先找一个与原角度具有相同三角函数值、但位于主值区间的角。

例如，计算 $\arcsin(\sin(9\pi/7))$。由于

$$\sin\frac{9\pi}7=\sin\left(\pi+\frac{2\pi}7\right)=-\sin\frac{2\pi}7=\sin\left(-\frac{2\pi}7\right),$$

且 $-2\pi/7\in[-\pi/2,\pi/2]$，所以答案是

$$\boxed{-\frac{2\pi}7}.$$

类似地，$\arccos(\cos(4\pi/3))=2\pi/3$，而 $\arctan(\tan(3\pi/4))=-\pi/4$。

这也说明为什么 $\arcsin(1/2)=\pi/6$ 不能直接作为方程 $\sin\theta=1/2$ 的全部解。原方程的解是

$$\theta=\frac\pi6+2k\pi\quad\text{or}\quad\theta=\frac{5\pi}6+2k\pi,\qquad k\in\mathbb Z.$$

反函数提供主值，而周期性与对称性负责还原其他解。

## Recovering Other Coordinates Without Knowing the Angle

有时我们并不需要求出角度本身。例如，如何计算 $\sin(\arccos x)$？

先设 $\theta=\arccos x$，那么我们已经知道 $\cos\theta=x$，尽管不知道 $\theta$ 的具体大小。

利用单位圆方程，

$$\sin^2\theta=1-x^2.$$

数学上有两个平方根的候选值，但 $\theta\in[0,\pi]$，对应的点在单位圆上半部，因此 $\sin\theta\ge0$。正是主值区间提供了决定符号的额外信息：

$$\boxed{\sin(\arccos x)=\sqrt{1-x^2},\qquad |x|\le1.}$$

注意，当 $x<0$ 时，角度位于第二象限。若只画第一象限的直角三角形，把所有边长都当作正数，就可能失去正确的坐标符号。单位圆方法没有这个问题。

类似地，令 $\theta=\arcsin x$，有 $\sin\theta=x$ 且 $\cos\theta\ge0$，所以

$$\boxed{\cos(\arcsin x)=\sqrt{1-x^2},\qquad |x|\le1.}$$

再设 $\alpha=\arctan x$。根据 $1+\tan^2\alpha=\sec^2\alpha$，

$$\sec^2\alpha=1+x^2.$$

因为 $-\pi/2<\alpha<\pi/2$，$\cos\alpha>0$，从而

$$\boxed{\sec(\arctan x)=\sqrt{1+x^2},\qquad x\in\mathbb R.}$$

这三个公式的核心不是机械地开平方，而是先利用恒等式找出大小，再利用主值区间确定符号。

## Worked Examples — Using What We Already Know

**Example 1.** 求 $\arccos(-1/2)$。

$\cos(\pi/3)=1/2$，由单位圆对称性，$\cos(2\pi/3)=-1/2$。因为 $2\pi/3$ 在 $[0,\pi]$ 内，所求主值为 $2\pi/3$。

**Example 2.** 求 $\cos(2\arcsin(-2/3))$。

令 $\theta=\arcsin(-2/3)$。虽然这个角没有一个容易辨认的特殊角度表达式，但我们知道 $\sin\theta=-2/3$。选择恰好只涉及 sine 的倍角公式：

$$\cos2\theta=1-2\sin^2\theta=1-2\cdot\frac49=\boxed{\frac19}.$$

**Example 3.** 求 $\tan(2\arctan(1/3))$。

令 $\theta=\arctan(1/3)$，则 $\tan\theta=1/3$。由加角公式（分母 $1-1/9\ne0$），

$$\tan2\theta=\frac{2\tan\theta}{1-\tan^2\theta}=\frac{2/3}{8/9}=\boxed{\frac34}.$$

## A Notation That Can Mislead

$\sin^{-1}x$ 表示 inverse sine，并不是 $(\sin x)^{-1}$。后者是 reciprocal，即 $\csc x$。

例如

$$\sin^{-1}\frac12=\frac\pi6,$$

而 $1/\sin(1/2)$ 是另外一个完全不同的数（这里的 $1/2$ 是弧度）。两种记号的输入含义甚至不同：前者输入一个比例，后者输入一个角度。

反三角函数的真正价值，不在于它们总能给出漂亮的特殊角答案，而在于它们让原本存在歧义的反向关系成为严格定义的函数。以后在微积分中，我们才能研究这些反向关系怎样随输入变化。

<!-- Course alignment: MTH026_Public_Slides_2026-1.pdf, PDF pp. 20–28, 45–46. -->
