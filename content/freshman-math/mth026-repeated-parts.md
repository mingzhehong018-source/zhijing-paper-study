# Repeated and Cyclic Integration by Parts

重复与循环分部积分 · MTH026 / Integration

Node ID: `mth026-repeated-parts`

**重复计算有时让问题逐步变简单，有时则把我们带回原点；只要带回了一个新的有效等式，回到原点也可能足以解出答案。**

有两种积分，第一次使用 Integration by Parts 之后，都会留下一个还没有算出来的积分：

$$\int x^2\sin x\,dx,\qquad \int e^x\sin x\,dx.$$

但它们接下来的变化非常不同。

对于第一个积分，每做一次分部积分，多项式的次数就下降一次。最终，多项式会消失，剩下一个基本三角函数的积分。

对于第二个积分，指数函数始终保持指数结构，三角函数则在正弦与余弦之间不断转换。经过两次分部积分，竟然又遇到了最初的积分。

如果计算过程回到了起点，是不是意味着我们做了无用功？

关键是：回到起点时，我们已经获得了一个原先不知道的等式。这个等式有可能足以确定答案。

## Repeated Integration by Parts — A Finite Descent

先处理第一种情形。设

$$I=\int x^2\sin x\,dx.$$

上节课发现，把多项式选作 $u$ 通常很有效，因为它的导数次数更低。于是取

$$\begin{array}{ll}
u=x^2,&dv=\sin x\,dx,\\
du=2x\,dx,&v=-\cos x.
\end{array}$$

第一次分部积分给出

$$I=-x^2\cos x+2\int x\cos x\,dx.$$

原来的 $x^2$ 已经变成了 $x$。不过，$\int x\cos x\,dx$ 仍然不是一个基本积分。对它再次采用相同的选择原则：

$$\begin{array}{ll}
u=x,&dv=\cos x\,dx,\\
du=dx,&v=\sin x.
\end{array}$$

因此

$$\begin{aligned}
\int x\cos x\,dx
&=x\sin x-\int\sin x\,dx\\
&=x\sin x+\cos x+C_1.
\end{aligned}$$

代回原来的关系，整理积分常数：

$$\boxed{\int x^2\sin x\,dx=-x^2\cos x+2x\sin x+2\cos x+C.}$$

为什么这一次一定可以停下来？并不是因为两次分部积分通常就够了，而是因为我们一直在对多项式求导。一个二次多项式求导两次后成为常数，继续求导就变为零。

```text
x² sin x
   │  transfer differentiation to x²
   ▼
x cos x
   │  transfer differentiation to x
   ▼
sin x  ── basic integration ──►  -cos x
```

图中只展示每一步剩余的积分结构，系数与边界乘积项仍需保留在完整计算中。

直接验证最终答案：

$$\begin{aligned}
(-x^2\cos x+2x\sin x+2\cos x)'
&=-2x\cos x+x^2\sin x\\
&\quad+2\sin x+2x\cos x-2\sin x\\
&=x^2\sin x.
\end{aligned}$$

除了目标项，其余项恰好成对抵消。这就是反复使用 Product Rule 的结果。

## Organizing the Repetition

若遇到 $\int x^3e^x\,dx$，仍然可以一行一行地使用分部积分。但有没有办法提前看见整个计算过程？

一边记录 $x^3$ 的连续导数，另一边记录 $e^x$ 的连续原函数：

| Sign | Successive derivatives | Successive antiderivatives |
|---|---|---|
| $+$ | $x^3$ | $e^x$ |
| $-$ | $3x^2$ | $e^x$ |
| $+$ | $6x$ | $e^x$ |
| $-$ | $6$ | $e^x$ |
|  | $0$ |  |

将同一行的两个函数相乘，并按符号相加，得到

$$\boxed{\int x^3e^x\,dx=e^x(x^3-3x^2+6x-6)+C.}$$

这种写法通常称为 Tabular Integration（表格分部积分）。它不是一条独立的积分法则，只是帮助我们记录每一次分部积分产生的乘积项。

可以进一步解释它为什么成立。设 $P$ 是次数为 $m$ 的多项式，$V_1'=g$，$V_{j+1}'=V_j$，这些原函数均选取一个具体代表。连续应用分部积分可得

$$\begin{aligned}
\int P(x)g(x)\,dx
&=PV_1-P'V_2+P''V_3-\cdots\\
&\quad+(-1)^mP^{(m)}V_{m+1}+C.
\end{aligned}$$

因为 $P^{(m+1)}=0$，最后的剩余积分消失了。若函数并不是多项式，或者连续原函数本身很难求出，就不能机械地使用这个有限表格。

## Cyclic Integration by Parts — When the Integral Returns

现在考虑

$$\int e^x\sin x\,dx.$$

为了避免在代数运算中混淆任意积分常数，先把问题改写成两个确定的 Accumulation Functions：

$$I(x)=\int_0^x e^t\sin t\,dt,\qquad J(x)=\int_0^x e^t\cos t\,dt.$$

对 $I$ 使用分部积分，取 $u=\sin t$、$dv=e^t\,dt$：

$$\begin{aligned}
I(x)&=[e^t\sin t]_0^x-\int_0^x e^t\cos t\,dt\\
&=e^x\sin x-J(x).
\end{aligned}$$

为了得到 $I$，我们只需要知道 $J$。但 $J$ 看起来并不比 $I$ 更简单。再试一次分部积分，取 $u=\cos t$、$dv=e^t\,dt$：

$$\begin{aligned}
J(x)&=[e^t\cos t]_0^x+\int_0^x e^t\sin t\,dt\\
&=e^x\cos x-1+I(x).
\end{aligned}$$

原积分重新出现了。与上一种方法不同，这一次没有任何函数的次数持续降低。

但请把两次计算看作两条关于未知量的方程：

$$\begin{cases}
I+J=e^x\sin x,\\
-I+J=e^x\cos x-1.
\end{cases}$$

相减消去 $J$：

$$2I=e^x\sin x-e^x\cos x+1.$$

所以

$$I(x)=\frac{e^x}{2}(\sin x-\cos x)+\frac12.$$

由于 $I'(x)=e^x\sin x$，再允许任意积分常数，得到一般原函数：

$$\boxed{\int e^x\sin x\,dx=\frac{e^x}{2}(\sin x-\cos x)+C.}$$

同理，从两条方程相加可得

$$\boxed{\int e^x\cos x\,dx=\frac{e^x}{2}(\sin x+\cos x)+C.}$$

这两种函数的原函数彼此关联。回到原积分不是失败，而是把一个微积分问题转化成了可以求解的代数问题。

## Why Reversing the Choice Can Undo the Work

假设在第一步得到 $I=e^x\sin x-J$（此处为方便观察，暂时略去常数），却在计算 $J$ 时改选 $u=e^x$、$dv=\cos x\,dx$。那么

$$J=e^x\sin x-I.$$

代入第一步只会得到 $I=I$。这是一条恒等式，不提供新信息。

也就是说，仅仅让原积分重新出现还不够。必须出现一个能解出原积分的方程，而不是把之前的步骤原封不动地逆转。

在本题中，两次都选择三角函数作为 $u$ 是一种有效路径。两次都选择指数函数作为 $u$ 也有效：

$$\begin{aligned}
\int e^x\sin x\,dx&=-e^x\cos x+\int e^x\cos x\,dx,\\
\int e^x\cos x\,dx&=e^x\sin x-\int e^x\sin x\,dx.
\end{aligned}$$

选择一致的原函数代表并整理常数后，同样得到 $2I=e^x(\sin x-\cos x)$（相差常数），答案不变。

## A Structural Explanation

为什么 $e^x\sin x$ 与 $e^x\cos x$ 会组成循环？观察它们的导数：

$$\begin{aligned}
(e^x\sin x)'&=e^x\sin x+e^x\cos x,\\
(e^x\cos x)'&=e^x\cos x-e^x\sin x.
\end{aligned}$$

每一次求导，结果都没有超出这两个函数的线性组合。因此，我们甚至可以不做分部积分，直接猜测原函数具有形式

$$F(x)=Ae^x\sin x+Be^x\cos x.$$

求导并整理：

$$F'(x)=(A-B)e^x\sin x+(A+B)e^x\cos x.$$

要求 $F'=e^x\sin x$，必须有

$$A-B=1,\qquad A+B=0.$$

所以 $A=1/2$，$B=-1/2$，得到完全相同的结果。这里的系数方程成立是因为 $\sin x$ 与 $\cos x$ 在整个实数轴上线性无关（例如代入 $x=0,\pi/2$ 即可验证）。

这个思路可以推广到 $\int e^{ax}\sin(bx)\,dx$。当 $a^2+b^2>0$ 时，尝试 $F=e^{ax}(A\sin bx+B\cos bx)$，只要令

$$aA-bB=1,\qquad bA+aB=0,$$

就能保证 $F'=e^{ax}\sin bx$。解出

$$\boxed{\int e^{ax}\sin(bx)\,dx=\frac{e^{ax}(a\sin bx-b\cos bx)}{a^2+b^2}+C.}$$

当 $b=0$ 时被积函数本身为零，公式也给出常数；当 $a=b=0$ 时直接积分得到常数即可。

## Example — Calculating a Definite Integral Without Starting Again

计算 $\int_0^\pi e^x\sin x\,dx$。

使用已经建立的原函数：

$$\begin{aligned}
\int_0^\pi e^x\sin x\,dx
&=\left[\frac{e^x}{2}(\sin x-\cos x)\right]_0^\pi\\
&=\frac{e^\pi}{2}-\left(-\frac12\right)\\
&=\boxed{\frac{e^\pi+1}{2}}.
\end{aligned}$$

被积函数在 $[0,\pi]$ 上非负，所以答案为正，符合有向面积的解释。

面对多次分部积分，可以观察计算过程中真正发生的变化：如果某个量（如多项式次数）不断降低，就追踪它直到终止；如果函数在有限几种结构之间循环，就尝试利用所得关系建立方程。若既没有简化也没有形成可解关系，就应重新考虑积分方法，而不是无限重复。
