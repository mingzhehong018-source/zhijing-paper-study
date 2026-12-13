# Limits of Sequences

*数列极限 · MTH026 / §2.4*

**Node ID:** `mth026-sequence-limits`

想象你正在观看一段不断来回摆动的动画。动画每秒恰好完成一次完整摆动，而你每隔一秒截图一次。

如果每次都在相同的相位截图，那么你看到的每一张照片都可能完全相同。实际运动没有停止，但由这些截图组成的序列却可以保持不变。

这揭示了数列与连续变量函数之间一个值得注意的区别：**我们研究的不是所有时刻的行为，而是被自然数编号的一系列取值。** 有时，仅仅改变观察方式，就会改变我们能够看到的极限。

## Definition — Sequence

A real sequence is a function from the set of positive integers to the real numbers:

$$a:\mathbb Z^+\to\mathbb R,\qquad n\mapsto a_n.$$

We denote a sequence by $(a_n)_{n\ge1}$, or simply $(a_n)$.

这里的 $a_n$ 是第 $n$ 项，$n$ 是编号。与一般实变量函数不同，$a_{1.5}$ 并没有在这个定义中被赋予意义。

例如

$$0,\frac12,\frac23,\frac34,\frac45,\ldots$$

可以表示成

$$a_n=\frac{n-1}{n}=1-\frac1n,\qquad n\ge1.$$

并非所有数列都必须由一个简单的显式公式给出，也可以通过递推关系定义。例如 $b_1=1$，$b_{n+1}=b_n/2$，依次确定 $1,1/2,1/4,\ldots$。

我们关注的是当编号不断增大时，整个数列最终具有怎样的行为，而不是要求它的前几项呈现某种固定形状。

## What Does It Mean to Approach a Number?

观察数列 $a_n=1-1/n$：

| $n$ | $a_n$ | 与 1 的距离 |
|---:|---:|---:|
| 1 | 0 | 1 |
| 2 | 0.5 | 0.5 |
| 10 | 0.9 | 0.1 |
| 100 | 0.99 | 0.01 |
| 1000 | 0.999 | 0.001 |

它永远不会到达 1。但是只要给出任意正的精度要求，我们都可以找到一个编号，使之后所有项与 1 的距离小于这个精度。

如果要求误差严格小于 $0.01$，就必须有 $1/n<0.01$，即 $n>100$。从第 101 项开始，所有后续项都满足要求。

我们并不是寻找一项足够接近 1，而是寻找一个从此之后不再离开目标误差带的位置。

**Definition — Convergence of a Sequence**

A sequence $(a_n)$ converges to a real number $L$, written

$$\lim_{n\to\infty}a_n=L,$$

if for every $\varepsilon>0$ there exists a positive integer $N$ such that

$$\boxed{n\ge N\implies |a_n-L|<\varepsilon.}$$

A sequence that does not converge to any finite real number is called divergent.

这里的 $N$ 可以依赖 $\varepsilon$。精度要求越严格，往往需要在数列中走得越远。但是一旦超过合适的 $N$，所有项都必须符合要求。

### A Complete Proof from the Definition

Prove that $a_n=1-1/n\to1$.

Given $\varepsilon>0$, choose

$$N=\left\lfloor\frac1\varepsilon\right\rfloor+1,$$

where $\lfloor t\rfloor$ denotes the greatest integer not exceeding $t$.

Then $N>1/\varepsilon$. For every integer $n\ge N$,

$$|a_n-1|=\frac1n\le\frac1N<\varepsilon.$$

Hence $\lim_{n\to\infty}a_n=1$. $\square$

为什么要加 1？因为定义要求严格小于 $\varepsilon$。若恰好 $1/\varepsilon$ 是整数，直接取那个整数可能只能保证误差等于 $\varepsilon$。

## Convergence Is About the Entire Tail

下面三个数列都很容易计算，但它们的长期行为并不相同。

$$a_n=\frac{(-1)^n}{n},\qquad b_n=(-1)^n,\qquad c_n=n^2+1.$$

| $n$ | $a_n$ | $b_n$ | $c_n$ |
|---:|---:|---:|---:|
| 1 | $-1$ | $-1$ | 2 |
| 2 | $1/2$ | 1 | 5 |
| 3 | $-1/3$ | $-1$ | 10 |
| 4 | $1/4$ | 1 | 17 |
| 5 | $-1/5$ | $-1$ | 26 |

第一个数列在零的两侧交替出现，但振荡幅度为 $1/n$。因为 $|a_n|=1/n\to0$，所以 $a_n\to0$。收敛不需要每一步都向同一个方向移动。

第二个数列始终在 1 和 $-1$ 之间交替。假设它趋向某个 $L$，取 $\varepsilon=1/2$，则足够靠后的奇数项与偶数项必须同时落在 $(L-1/2,L+1/2)$ 中。但这个区间长度为 1，不可能同时包含相距 2 的两个数。矛盾。所以 $b_n$ 发散。

第三个数列不断增大。对任意正阈值 $M$，只需 $n>\sqrt M$，便有 $n^2+1>M$。它不是有限收敛，而是 Divergence to Positive Infinity，记作 $c_n\to+\infty$。

发散并不只有无限增长这一种方式；有界的振荡也可以发散。相反，振荡本身也不排斥收敛，关键在于振荡幅度是否消失。

## From Continuous Input to Integer Input

我们已经可以计算许多 $x\to+\infty$ 的函数极限。能否将那些结论直接用于数列？

**Theorem — Function Limit Implies Sequence Limit**

Let $f$ be defined on a real interval $(M_0,+\infty)$ and let $a_n=f(n)$ for all sufficiently large integers $n$. If

$$\lim_{x\to+\infty}f(x)=L,$$

then

$$\boxed{\lim_{n\to\infty}a_n=L.}$$

**Proof.** Given $\varepsilon>0$, the function limit provides a real threshold $M$ such that $|f(x)-L|<\varepsilon$ for all sufficiently large real $x>M$. Choose a positive integer $N$ greater than $M$ and large enough that $a_n=f(n)$ for $n\ge N$. Every integer $n\ge N$ is among the real inputs already covered by the estimate. Thus $|a_n-L|<\varepsilon$, proving convergence. $\square$

函数极限保证了所有足够大的实数输入。自然数输入只是其中的一部分，所以它们自然继承这一保证。

例如

$$\begin{aligned}
\lim_{n\to\infty}\frac{3n^2+1}{2n^2-n}
&=\lim_{n\to\infty}\frac{3+1/n^2}{2-1/n}\\
&=\frac32.
\end{aligned}$$

这里既可以直接使用数列的极限运算法则，也可以先求对应的实变量函数极限，再利用上述定理。

## Why the Reverse Direction Fails

回到截图动画的想法。考虑连续变量函数

$$f(x)=\sin(2\pi x).$$

它在每一个整数处的值都是 0。因此数列 $a_n=f(n)$ 恒为 0，并且 $a_n\to0$。

但在 $x=n+1/4$ 时，$f(x)=1$；在 $x=n+3/4$ 时，$f(x)=-1$。这两种情况会在任意大的实数输入处出现，所以 $f(x)$ 在无穷远处没有极限。

```text
  x:        n       n+1/4    n+1/2    n+3/4     n+1
  f(x):     0         1         0        −1        0
            ●                                      ●
          采样点                                  采样点
```

所有整数采样点都相同，并不能说明它们之间的函数行为也相同。

所以

$$\lim_{x\to+\infty}f(x)=L\implies\lim_{n\to\infty}f(n)=L,$$

但反向推论一般不成立。

这个区别也提醒我们：如果对应的实变量函数极限不存在，不能立刻断定数列发散。数列只保留了整数处的行为，还需要单独研究。

## Limit Laws and Squeezing for Sequences

**Theorem — Main Limit Laws for Sequences**

If $a_n\to A$ and $b_n\to B$ with $A,B\in\mathbb R$, then

$$\begin{aligned}
a_n\pm b_n&\to A\pm B,\\
c a_n&\to cA\quad(c\in\mathbb R),\\
a_nb_n&\to AB,\\
\frac{a_n}{b_n}&\to\frac AB\quad(B\ne0).
\end{aligned}$$

Positive integer powers and real roots obey the corresponding Main Limit Theorem under their usual domain conditions. For even roots, the input terms must be nonnegative eventually.

这些运算法则同样要求各自的有限极限存在。若 $B\ne0$，则从某一项起 $b_n$ 必定与零保持一定距离，因而商最终有定义。

**Theorem — Squeeze Theorem for Sequences**

If $a_n\le b_n\le c_n$ for all sufficiently large $n$, and $a_n\to L$ and $c_n\to L$, then $b_n\to L$.

证明与函数版本相同。给定 $\varepsilon>0$，两个边界分别存在满足精度的起始编号 $N_1,N_2$；令 $N$ 不小于它们，并且不小于原不等式开始成立的编号。当 $n\ge N$ 时，便有

$$L-\varepsilon<a_n\le b_n\le c_n<L+\varepsilon.$$

例如，对于 $u_n=(2+\sin n)/n$，尽管 $\sin n$ 本身不必先求极限，我们知道

$$0\le\frac1n\le u_n\le\frac3n.$$

两边趋于零，于是 $u_n\to0$。

## A Finite Change Cannot Alter the Limit

如果把数列前一百万项全部替换为任意实数，而保持后面所有项不变，极限会发生变化吗？

不会。因为给定任意精度，只需让定义中的 $N$ 同时超过原来的精度阈值和被修改的最后一个编号，就可以保证新的整个尾部与旧数列相同。

这意味着一个看似离谱的起始值不能否定收敛，一个看似平稳的有限开头也不能证明收敛。

数列极限真正关心的是这样一种稳定性：对于任意给定的精度，是否存在一个位置，之后的所有项都遵循同一个目标。后续学习 Infinite Series 时，我们将把逐步累加得到的 Partial Sums 本身看成一个数列，再利用这一概念决定无穷多个数的总和是否存在。

---
*课程依据：Week 3 PDF pp. 11–13（Sequences, Limits of Sequences, Proposition）；严格定义、反向推论反例及尾部论证为教学展开。*
