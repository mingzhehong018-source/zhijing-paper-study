# Limits of Trigonometric Functions

*三角函数极限 · MTH026 / §2.5*

**Node ID:** `mth026-trig-limits`

**三角函数的连续性，意味着角度的微小变化能够传递为坐标的微小变化；这个直觉需要数学证明。**

把单位圆上的一点转动一个很小的角度，它的横坐标和纵坐标会发生多大变化？

这件事看起来很自然：角度变化很小，点的坐标也应该变化很小。但正弦和余弦不是多项式，我们不能直接借用多项式的极限法则。必须先证明，角度的逼近确实能够传递到坐标的逼近。

一旦证明这一点，六种三角函数在各自定义域内的极限就不再需要逐个猜测。

## A Small Rotation Near Zero

在单位圆（Unit Circle）上，角度 $h$ 对应的点为

$$P=(\cos h,\sin h).$$

角度采用弧度（Radians）。当 $0<h<\pi/2$ 时，从 $A=(1,0)$ 沿圆弧走到 $P$ 的长度正好是 $h$。令 $B=(\cos h,0)$。

```text
       y
       ↑
       │           P •
       │          ╱  │ ╲  arc AP
       │         ╱   │  ╲
       │        ╱    │   ╲
       │     h ╱     │    ╲
       O─────────────B─────A──→ x
                     BP = sin h
```

*图为示意。$OP=OA=1$，竖直线段 $BP$ 的长度为 $\sin h$。*

$BP$ 是弦 $AP$ 的直角投影，所以它不会比弦长；弦又不会比圆弧长。因此

$$0<\sin h<h.$$

这就是我们需要的几何信息。对于负角度，由 $\sin(-h)=-\sin h$，得到同一个绝对值约束：

$$|\sin h|\le |h|\qquad (|h|<\pi/2).$$

或者写成

$$-|h|\le \sin h\le |h|.$$

两侧在 $h\to0$ 时都趋于零。根据 Squeeze Theorem（夹逼定理），

$$\boxed{\lim_{h\to0}\sin h=0.}$$

这不是把 $h=0$ 直接代入所得的结论。恰恰相反，它证明了直接代入在这里是合法的。

再看余弦。由于小角度对应单位圆的右半部分，当 $|h|<\pi/2$ 时，$\cos h>0$，故

$$\cos h=\sqrt{1-\sin^2h}.$$

现在可以使用已经建立的根式与幂的极限运算法则：

$$\lim_{h\to0}\cos h=\sqrt{1-0^2}=1.$$

于是，零角度附近的两项基础极限都已得到：

$$\boxed{\lim_{h\to0}\sin h=0,\qquad \lim_{h\to0}\cos h=1.}$$

注意取正平方根的理由。恒等式 $\cos^2 h=1-\sin^2 h$ 本身只能决定绝对值，不能在任意角度上决定余弦的符号。

## Moving the Result to Any Angle

假设角度现在不是从零开始，而是从一个固定的 $c$ 开始转动。令

$$h=t-c.$$

当 $t\to c$ 时，$h\to0$，并且 $t=c+h$。利用 Angle Addition Formula（和角公式）：

$$\sin t=\sin c\cos h+\cos c\sin h.$$

这里 $c$ 固定，变化的只有 $h$。于是

$$\begin{aligned}
\lim_{t\to c}\sin t
&=\sin c\lim_{h\to0}\cos h+\cos c\lim_{h\to0}\sin h\\
&=\sin c\cdot1+\cos c\cdot0\\
&=\sin c.
\end{aligned}$$

余弦同理：

$$\begin{aligned}
\lim_{t\to c}\cos t
&=\lim_{h\to0}(\cos c\cos h-\sin c\sin h)\\
&=\cos c\cdot1-\sin c\cdot0=\cos c.
\end{aligned}$$

这一步的思想比结论本身更值得记住：我们不必在单位圆的每个位置重新证明一次。和角公式把任意位置附近的变化转换为原点附近的小角度变化。

实际上，对所有实数 $c$，还可以通过和差化积得到

$$|\sin(c+h)-\sin c|=2\left|\cos(c+h/2)\sin(h/2)\right|\le |h|$$

（当 $h$ 足够小时）。因此无论当前角度是多少，小角度扰动造成的纵坐标误差都不超过角度误差。余弦有同样的估计。这提供了一个更具体的认识：三角函数的坐标变化是受到控制的。

## From Two Functions to Six

其余四种三角函数并不是四个独立的极限难题。它们都能用正弦、余弦与商表示。

例如

$$\lim_{t\to c}\tan t=\lim_{t\to c}\frac{\sin t}{\cos t}=\frac{\sin c}{\cos c}=\tan c,$$

条件是 $\cos c\ne0$。这正是正切函数在 $c$ 有定义的条件。

**Theorem — Limits of Trigonometric Functions (Substitution Theorem)**

For every trigonometric function $F$ and every real number $c$ in its domain,

$$\boxed{\lim_{t\to c}F(t)=F(c).}$$

| Function | Limit as $t\to c$ | Condition |
|---|---|---|
| $\sin t$ | $\sin c$ | All $c\in\mathbb R$ |
| $\cos t$ | $\cos c$ | All $c\in\mathbb R$ |
| $\tan t$ | $\tan c$ | $\cos c\ne0$ |
| $\cot t$ | $\cot c$ | $\sin c\ne0$ |
| $\sec t$ | $\sec c$ | $\cos c\ne0$ |
| $\csc t$ | $\csc c$ | $\sin c\ne0$ |

后面三项分别由 $\cot t=\cos t/\sin t$、$\sec t=1/\cos t$、$\csc t=1/\sin t$ 和 Quotient Law（商法则）得出。

## When Substitution Works — and When It Stops

考虑讲义中的表达式：

$$\lim_{t\to0}\frac{t^2\cos t}{t+1}.$$

每个组成部分都有有限极限，分母的极限为 $1\ne0$，因此

$$\lim_{t\to0}\frac{t^2\cos t}{t+1}=\frac{0^2\cdot1}{1}=0.$$

另一个例子是

$$\lim_{x\to\pi/4}\frac{1+\sin x}{\cos x}=\frac{1+\sqrt2/2}{\sqrt2/2}=\sqrt2+1.$$

直接代入是一条定理的应用，不是一种碰运气的计算技巧。我们知道每个子函数的极限存在，才能把它们组合起来。

现在改变一点条件：让 $x\to\pi/2$，考察 $\tan x$。

分子 $\sin x\to1$，分母 $\cos x\to0$。此时商法则不能使用。但是原来的三角函数极限依然有价值，它告诉我们分子在附近始终为正且远离零。再结合余弦在两侧的符号：

| Approach | $\sin x$ | $\cos x$ | $\tan x$ |
|---|---|---|---|
| $x\to(\pi/2)^-$ | $\to1$ | $\to0^+$ | $\to+\infty$ |
| $x\to(\pi/2)^+$ | $\to1$ | $\to0^-$ | $\to-\infty$ |

双侧极限不存在。不能因为图像在这个位置有垂直渐近线，就不分方向地写成 $+\infty$。

还有一种更微妙的情况：

$$\lim_{x\to0}\frac{\sin x}{x}.$$

我们已经严格知道分子和分母都趋于零，却还不知道二者趋于零的相对速度。$0/0$ 并不是答案。若把分子换为 $x^2$，比值趋于零；换为 $2x$，比值趋于二。仅凭两个极限是零，无法区分它们。

三角函数的直接代入定理回答了“坐标会趋向哪里”，却没有回答“坐标以怎样的速度趋向那里”。这正是 First Important Limit（第一重要极限）所要研究的问题。

---

*课程依据：MTH026_Public_Slides_2026-3.pdf，PDF pp. 24–26, 42–43。小扰动估计为教学拓展。*
