# Applications of Monotonicity

*单调性应用 · MTH026 / §4.2*

`mth026-monotonicity-applications`

在没有求出方程的解之前，我们是否能证明它有且只有一个解？在不逐个代入任何数值的情况下，我们又如何证明一个不等式对无穷多个实数都成立？

这两个看起来完全不同的问题，都可以归结为同一件事：确定一个函数相对于某个已知高度的位置。

Monotonicity Theorem 的价值正是在这里。它不仅帮助我们描述图像，还允许我们在不知道函数具体数值的情况下，确定不同输入之间的大小关系。

## How to create the function you need

考虑讲义中的不等式：

$$2\sqrt{x}>3-\frac1x\qquad(x>1).$$

左侧是根式，右侧是有理式。直接比较并不明显。两边各自递增也不足以推出谁更大：比如 $x$ 与 $2x-1$ 在 $x>1$ 时都递增，并且起点相同，但前者增加得更慢。

既然要比较两个表达式，我们可以研究它们的 Difference（差）：

$$f(x)=2\sqrt{x}-\left(3-\frac1x\right)=2\sqrt{x}-3+\frac1x.$$

原目标就变成

$$f(x)>0\qquad(x>1).$$

现在想一想：如果能够找到一个参考点，其函数值已知为零，并且从该点开始函数一直严格递增，那么目标就自动成立了。

很巧，$x=1$ 时两边原本就相等：

$$f(1)=2-3+1=0.$$

这就是 Anchor Point（参考点）。接下来只需研究差值如何变化。

### Proof

Let

$$f(x)=2\sqrt{x}-3+\frac1x,\qquad x\geq1.$$

Then $f$ is continuous on $[1,\infty)$, differentiable on $(1,\infty)$, and $f(1)=0$.

For every $x>1$,

$$\begin{aligned}
f'(x)&=\frac1{\sqrt{x}}-\frac1{x^2}\\
&=\frac{x\sqrt{x}-1}{x^2}>0.
\end{aligned}$$

By the Monotonicity Theorem, $f$ is increasing on $[1,\infty)$. Hence, for every $x>1$,

$$f(x)>f(1)=0.$$

Therefore

$$\boxed{2\sqrt{x}>3-\frac1x\qquad(x>1).}\quad\square$$

原问题中的不等式涉及无穷多个 $x$。这个证明没有尝试验证任何一串样本，而是找到了一个能够覆盖所有 $x>1$ 的顺序关系。

还可以追问：$x>1$ 是不是不等式成立的最大范围？对同一函数在 $0<x<1$ 上求导，可以看到 $x\sqrt{x}-1<0$，所以 $f$ 在 $(0,1]$ 严格递减。由于 $x<1$，仍有 $f(x)>f(1)=0$。

由此得到更强的结论：原不等式对所有 $x>0$ 且 $x\ne1$ 成立，而等号只在 $x=1$ 成立。这里扩展了原题的范围，并不需要创造一个新的方法；只是更完整地利用了差值函数的单调性。

## When the difference is easier than either side

另一个值得研究的例子是

$$\ln x\leq x-1\qquad(x>0).$$

在 $x=1$ 两边相等。将较大的候选表达式减去另一个，构造

$$g(x)=x-1-\ln x.$$

于是 $g(1)=0$，并且

$$g'(x)=1-\frac1x=\frac{x-1}{x}.$$

在 $(0,1)$ 上，$g'(x)<0$；在 $(1,\infty)$ 上，$g'(x)>0$。根据单调性定理，$g$ 在 $(0,1]$ 递减，在 $[1,\infty)$ 递增。

于是两侧都比 $g(1)$ 更高：

$$g(x)\geq g(1)=0,$$

且等号当且仅当 $x=1$。

```text
x           0               1                +∞
g'(x)             −         0          +
g(x)              ↘         0          ↗
                          lowest value
```

从几何上看，$y=x-1$ 是 $y=\ln x$ 在 $(1,0)$ 处的切线，因为 $\ln1=0$ 且 $(\ln x)'|_{x=1}=1$。我们证明了这条切线在整个正半轴上都位于对数曲线的上方（除切点外严格在上方）。

这类不等式经常出现在近似估计中。例如 $\ln(1+t)\leq t$ 对每个 $t>-1$ 成立；即使 $t$ 不足够接近零，右边仍然是一个严格有依据的上界。由局部切线得到全局不等式的更一般机制，将在 Concavity 中进一步解释。

## Existence and uniqueness are different claims

现在考虑方程

$$x^3+2x-5=0.$$

我们并不急着用三次方程求根公式或计算器得到近似数值。先问一个更基本的问题：这个方程究竟有多少个实数解？

**Definition — Zero (Root)**

A number $c$ in the domain of a function $f$ is a zero (or root) of $f$ if $f(c)=0$.

对方程令 $f(x)=x^3+2x-5$，问题等价于研究函数图像与水平轴的交点。

“Exactly one root” 包含两个独立的命题：

- **Existence:** 至少有一个根。
- **Uniqueness:** 至多有一个根。

只证明其中一个，无法得到“恰有一个”的结论。严格单调可以保证至多一个，但它不保证函数一定经过零。例如 $e^x$ 在实数轴上严格递增，却始终为正，没有根。

连续性加上异号的端点值，可以通过 Intermediate Value Theorem 保证至少一个根。但这也不保证唯一。例如 $x^3-x$ 在 $[-2,2]$ 上连续，两个端点异号，却有 $-1,0,1$ 三个根。

因此，两个定理分别提供不同方向的约束。

### Proof — Exactly one real root

Let $f(x)=x^3+2x-5$ for $x\in\mathbb R$.

**Uniqueness.** Since

$$f'(x)=3x^2+2>0\qquad(x\in\mathbb R),$$

$f$ is strictly increasing on $\mathbb R$. If there were two roots $c_1<c_2$, strict monotonicity would imply $0=f(c_1)<f(c_2)=0$, a contradiction. Hence $f$ has at most one real root.

**Existence.** The function is continuous on $[0,2]$, and

$$f(0)=-5<0,\qquad f(2)=7>0.$$

By the Intermediate Value Theorem, there is at least one $c\in(0,2)$ with $f(c)=0$.

Combining existence and uniqueness, $f$ has exactly one real root. $\square$

```text
                          y=f(x), strictly increasing
                             /
 y > 0                      /           ● (2,7)
 y = 0  ──────────────────●────────────────────── x
                        c/
 y < 0          ● (0,-5)/
```

图示中的连续穿越解释存在性，只向上变化解释唯一性。二者结合才排除漏解与多解两种可能。

注意研究的范围：存在性是在 $[0,2]$ 上证明的，而唯一性是在整个实数轴上证明的。因此最终能够宣称全体实数中只有这一个根，而不是仅仅 $[0,2]$ 内只有一个。

## Knowing a root exists before computing it

已经证明根唯一之后，可以更放心地使用数值方法。把最初的区间 $[0,2]$ 从中点开始逐步缩小：

| Tested $x$ | $f(x)$ | New interval containing the root |
|---:|---:|---|
| $1$ | $-2$ | $(1,2)$ |
| $1.5$ | $1.375$ | $(1,1.5)$ |
| $1.25$ | $-0.546875$ | $(1.25,1.5)$ |
| $1.375$ | $0.349609375$ | $(1.25,1.375)$ |

最后一行的函数值直接由 $1.375^3+2(1.375)-5=0.349609375$ 得到。区间长度已经从 $2$ 缩短至 $0.125$。

这种每次取中点、保留异号端点所在半区间的方法称为 **Bisection Method**。连续性保证每个保留区间内仍然有根；严格单调性进一步确保这些区间夹住的是同一个唯一的根。Bisection 本身只需要连续和异号端点即可夹住至少一个根，并不要求函数严格单调。

这是一种值得注意的数学分工：定理先确认问题具有怎样的答案，再由算法寻找答案的近似数值。证明“有且只有一个解”与求出小数点后的若干位是不同任务。

## A reusable way of seeing problems

若要证明 $A(x)>B(x)$，可以研究 $F(x)=A(x)-B(x)$，寻找已知符号的参考点，再分析 $F'$ 的符号。若要证明 $A(x)=B(x)$ 只有一个解，同样可以研究差值函数，分别处理它是否穿过零以及是否可能多次取零。

比如方程 $\ln x+x=2$（$x>0$），令 $H(x)=\ln x+x-2$。由于

$$H'(x)=1/x+1>0,$$

它在整个正半轴严格递增，至多有一个根；又有 $H(1)=-1<0$、$H(2)=\ln2>0$，连续性保证在 $(1,2)$ 内至少有一个根。于是恰有一个正根，即使还不知道它的具体表达式。

并非每个差值函数都具有固定符号的导数。如果导数改变符号，可以将定义域分段研究，或者选择更合适的代数变换；不能在没有确认条件时直接引用单调性定理。

**很多难以直接比较的数学表达式，一旦放进一个函数中，就能转化为对变化方向的研究。** 这不是简单的求导套路，而是一种重新表达问题的能力。
