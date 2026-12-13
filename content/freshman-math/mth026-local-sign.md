# Local Sign Preservation

*局部保号性 · MTH026 / §2.3*

**Node ID:** `mth026-local-sign`

一家工厂正在调整某个生产参数 $x$。在目标设置 $a$ 附近，单位利润 $f(x)$ 逐渐接近 2 元。即使不知道每一次调整后的确切利润，我们仍可以作出一个可靠的判断：只要调整得足够接近目标设置，生产就一定是盈利的。

如果利润趋近的是 0 元，情况却完全不同。误差再小，也可能使利润落在零的任何一侧。

**极限值与判断边界之间的距离，决定了一个判断能否抵抗足够小的扰动。** 局部保号性就是这一思想最简单的数学形式。

## Theorem — Local Sign Preservation

Let $f:D\to\mathbb R$, let $a$ be an accumulation point of $D$, and suppose that $\lim_{x\to a}f(x)=L$. If $L>0$, there exists $\delta>0$ such that

$$\forall x\in D,\quad 0<|x-a|<\delta\implies f(x)>0.$$

If $L<0$, there exists $\delta>0$ such that

$$\forall x\in D,\quad 0<|x-a|<\delta\implies f(x)<0.$$

Accumulation Point（聚点）在这里表示：无论在 $a$ 周围取多小的范围，总有不同于 $a$ 的合法输入。它确保我们确实能够从定义域中不断接近 $a$。

定理中的 Local 指的是存在一个统一的小邻域，在这个范围内所有合法的去心输入都满足结论，而不是偶尔找到一个与极限同号的函数值。

## How Far Can the Error Band Extend?

由极限的定义，对于任意 $\varepsilon>0$，总能找到一个足够小的 $\delta>0$，使得在去心邻域内

$$|f(x)-L|<\varepsilon.$$

换句话说，函数值被限制在一个以 $L$ 为中心的开区间内：

$$L-\varepsilon<f(x)<L+\varepsilon.$$

我们要做的不是计算出每个 $f(x)$，而是设计这个区间，使它完全落在零的右侧。

假设 $L>0$，只要 $L-\varepsilon\geq0$，整个开区间就都是正数。于是任何 $0<\varepsilon\leq L$ 都可以完成任务。但若希望同时保证函数值与零之间还有固定距离，就可以选取更小的误差，例如

$$\boxed{\varepsilon=\frac L2.}$$

以下为 $L=2$ 时的输出误差带（示意）：

```text
            0        1        2        3        4
────────────┼────────┼────────┼────────┼────────┼──▶ y
                     (────────●────────)
                    L/2       L       3L/2
```

我们不是先猜输入应该靠得多近，而是先确定输出需要多准确，再由极限的定义获得输入范围。这种从目标反推误差的思路，会反复出现在分析学的证明中。

### Proof

Suppose $L>0$. Choose $\varepsilon=L/2$. By the definition of a limit, there exists $\delta>0$ such that for all $x\in D$ with $0<|x-a|<\delta$,

$$|f(x)-L|<\frac L2.$$

Consequently,

$$f(x)>L-\frac L2=\frac L2>0.$$

If $L<0$, apply the positive case to $-f$, since $\lim_{x\to a}[-f(x)]=-L>0$. Then $-f(x)>0$ and hence $f(x)<0$ in a sufficiently small punctured neighborhood. $\square$

注意证明还给出了一个比同号更强的结果。令 $L\ne0$，取 $\varepsilon=|L|/2$，利用反三角不等式便有

$$|f(x)|\ge |L|-|f(x)-L|>\frac{|L|}{2}.$$

函数不仅没有到达零，而且与零之间存在统一的正距离。

## Local Does Not Mean Everywhere

考虑

$$f(x)=\begin{cases}2-3x,&x\ne0,\\-5,&x=0.\end{cases}$$

当 $x\to0$ 时，$f(x)\to2$。取 $\varepsilon=1$，我们希望

$$|(2-3x)-2|=3|x|<1.$$

因此 $\delta=1/3$ 就足够了。当 $0<|x|<1/3$ 时，必有 $f(x)>1$。

| 输入 | $f(x)$ | 是否受这次局部保证约束？ |
|---|---:|---|
| $-0.2$ | $2.6$ | 是 |
| $0$ | $-5$ | 否，中心点被排除 |
| $0.2$ | $1.4$ | 是 |
| $1$ | $-1$ | 否，距离太远 |

如果定理真的要求 $f(a)$ 也为正，这个例子就会成为反例。事实上，极限从来没有要求中心点的真实取值与周围趋势一致。只有额外具备 Continuity（连续性）时，才可以把中心点也包含在同号保证中。

## Can We Reverse the Implication?

如果附近的函数值都为正，那么极限是不是也一定为正？

尝试构造一个始终为正、却与零越来越近的函数。$f(x)=x^2$ 恰好满足：

$$x\ne0\implies x^2>0,\qquad \lim_{x\to0}x^2=0.$$

所以严格不等式在取极限时可能退化为等号。然而，它不能反转方向。

**Theorem — Order Preservation of Limits**

Suppose $f(x)\to L$ and $g(x)\to K$ as $x\to a$. If $f(x)\le g(x)$ for all admissible $x$ sufficiently close to, but different from, $a$, then $L\le K$.

**Proof.** Assume instead that $L>K$. By the Main Limit Theorem,

$$\lim_{x\to a}[f(x)-g(x)]=L-K>0.$$

Local Sign Preservation gives $f(x)-g(x)>0$ throughout a sufficiently small punctured neighborhood, contradicting the given inequality. Since $a$ is an accumulation point of the common domain, that neighborhood contains admissible inputs. Thus $L\le K$. $\square$

这里的 $f,g$ 默认在共同的去心定义域中讨论极限。

由此得到三个容易混淆的结论：

| 已知（在足够小的去心邻域） | 能够推出 |
|---|---|
| $f(x)>0$，且 $f(x)\to L$ | $L\ge0$，不一定 $L>0$ |
| $f(x)>g(x)$，且两极限存在 | $L\ge K$，不一定 $L>K$ |
| $f(x)>C>0$，$C$ 为固定常数 | $L\ge C>0$ |

第三行与第一行的区别，是它多了一个固定的正下界。若下界随 $x$ 趋向零，严格正性就可能在极限中消失。

反过来，极限为零时也没有符号信息：$x^2,-x^2,x$ 分别在原点的去心邻域中为正、为负、两侧异号，却全部趋于零。

## Why Division Needs More Than a Nonzero Denominator

假设 $g(x)\to K\ne0$。我们在 Quotient Law（商法则）中知道

$$\lim_{x\to a}\frac{1}{g(x)}=\frac1K.$$

但为什么一定要求 $K\ne0$？

仅仅要求附近的 $g(x)\ne0$ 是不够的。$g(x)=x$ 在 $x\ne0$ 时始终非零，倒数却可以无限增大。真正需要的是分母统一地远离零。

利用前面的估计，在足够小的去心邻域内，$|g(x)|>|K|/2$。因此

$$\begin{aligned}
\left|\frac1{g(x)}-\frac1K\right|
&=\frac{|g(x)-K|}{|g(x)||K|}\\
&\le \frac{2}{|K|^2}|g(x)-K|.
\end{aligned}$$

现在右边的常数不会随着 $x$ 变化，而误差 $|g(x)-K|$ 趋于零。故倒数的误差也趋于零。严格来说，给定目标误差 $\eta>0$，只要同时使原误差小于 $|K|/2$ 和 $\eta|K|^2/2$，便能保证倒数误差小于 $\eta$。

这个推导使商法则的条件不再是一条需要死记的规定，而是一个控制误差所必需的安全余量。

## Beyond the Zero Boundary

如果我们关心的不是正负，而是 $f(x)$ 能否超过某个阈值 $T$，同样可以对 $f(x)-T$ 使用保号性。

若 $L>T$，则 $f(x)-T\to L-T>0$，所以在足够靠近 $a$ 时一定有 $f(x)>T$。若 $L=T$，就不能仅凭极限作出同样判断。

前面利润的例子只是这个机制在 $T=0$ 时的应用。局部保号性真正提供的能力，是把严格的极限不等式转化为附近所有输入都遵守的不等式。

---
*课程依据：MTH026 Public Slides Week 2，PDF p. 33（Sign-Preserving Property of Limits）；证明及倒数误差控制为教学展开。*
