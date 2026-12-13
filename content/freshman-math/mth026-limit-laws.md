<!-- node_id: mth026-limit-laws -->
MTH026 / Limits and Continuity

# Main Limit Theorem

## 极限运算法则

**Limit Laws 让我们从简单部件的极限推断复杂表达式的极限，但这种推断只有在相应条件满足时才可靠。**

假设我们已经知道两个函数的极限：

$$\lim_{x\to c}f(x)=A,\qquad \lim_{x\to c}g(x)=B.$$

现在把它们相加、相乘，或者用其中一个除以另一个。我们是否可以不再研究原来的函数，直接对两个极限值进行相应运算？

通常可以，但并不总是如此。

例如，下面两个分式的分子、分母在 $x\to0$ 时都趋向 0：

$$\frac{x}{x},\qquad \frac{x^2}{x}.$$

然而第一个分式在 $x\ne0$ 时恒等于 1，第二个分式则等于 $x$，所以它们的极限分别是 1 和 0。

同样的两个极限值，经过同一种运算，却没有产生相同的结果。这说明，知道各部分的极限，未必保留了计算整体极限所需的全部信息。

Main Limit Theorem 的任务，正是确定哪些情况下我们可以放心地先取极限，再进行运算。

## Main Limit Theorem

**Theorem — Main Limit Theorem**

Let $k\in\mathbb R$ be a constant, $n$ be a positive integer, and suppose that $f$ and $g$ have finite limits $A$ and $B$, respectively, as $x\to c$. Then the following limit laws hold wherever the indicated expressions are defined near $c$.

| Limit Law | Formula |
|---|---|
| Constant Law | $\lim_{x\to c}k=k$ |
| Identity Law | $\lim_{x\to c}x=c$ |
| Constant Multiple Law | $\lim_{x\to c}kf(x)=kA$ |
| Sum Law | $\lim_{x\to c}[f(x)+g(x)]=A+B$ |
| Difference Law | $\lim_{x\to c}[f(x)-g(x)]=A-B$ |
| Product Law | $\lim_{x\to c}f(x)g(x)=AB$ |
| Quotient Law | $\lim_{x\to c}\dfrac{f(x)}{g(x)}=\dfrac AB$, provided $B\ne0$ |
| Power Law | $\lim_{x\to c}[f(x)]^n=A^n$ |
| Root Law | $\lim_{x\to c}\sqrt[n]{f(x)}=\sqrt[n]A$; for even $n$, the lecture states the sufficient condition $A>0$ |

The same laws apply to one-sided limits under the corresponding assumptions.

关于 Root Law，偶次根号还需要关注实数定义域。当 $A>0$ 时，$f(x)$ 在足够靠近 $c$ 的位置也必为正，所以根号可以正常定义。若 $A=0$ 且 $f(x)$ 在所考察的邻域内非负，偶次根号的极限仍为 0；这是讲义条件的一个自然延伸。若 $f(x)$ 只在一侧非负，则要按合法的逼近方向研究。

这些法则看似是一张需要背诵的公式表，实际上它们都源于一个共同的结构：**当每个组成部分的误差都足够小时，整体运算的误差也能被控制。**

## How Errors Travel Through Addition

将两个函数的值分别写成

$$f(x)=A+u(x),\qquad g(x)=B+v(x),$$

其中 $u(x)$、$v(x)$ 表示各自与极限值的偏差。根据已知条件，它们都可以被控制得任意接近 0。

相加得到

$$f(x)+g(x)=A+B+u(x)+v(x).$$

我们希望整体接近 $A+B$，因此只需要控制总误差 $u(x)+v(x)$。利用 Triangle Inequality，

$$|(f(x)+g(x))-(A+B)|\le |f(x)-A|+|g(x)-B|.$$

如果允许整体误差小于 $\varepsilon$，就可以给两个组成部分各分配 $\varepsilon/2$ 的误差额度。

由于 $f(x)\to A$，存在 $\delta_f>0$，使得

$$0<|x-c|<\delta_f\implies |f(x)-A|<\frac\varepsilon2.$$

同样，存在 $\delta_g>0$，使得

$$0<|x-c|<\delta_g\implies |g(x)-B|<\frac\varepsilon2.$$

只要取 $\delta=\min\{\delta_f,\delta_g\}$，两个条件就会同时成立。因此

$$|(f(x)+g(x))-(A+B)|<\frac\varepsilon2+\frac\varepsilon2=\varepsilon.$$

这就是 Sum Law 的证明。

Constant Law 和 Identity Law 也可以直接由定义得到：前者误差恒为 0，后者误差就是 $|x-c|$。常数倍只会将误差乘以 $|k|$；当 $k\ne0$ 时令原误差小于 $\varepsilon/|k|$ 即可，而 $k=0$ 时结果恒为 0。Difference Law 则可以视为把第二个函数乘以 −1 后再相加。

## Why Multiplication Needs a Bound

乘法比加法稍微复杂。仍然写出两个误差：

$$\begin{aligned}
f(x)g(x)&=(A+u(x))(B+v(x))\\
&=AB+Av(x)+Bu(x)+u(x)v(x).
\end{aligned}$$

除了两个原有误差的影响，还多出了一个误差与误差相乘的项。

但这些项能够一起变小：$A,B$ 是固定的有限实数，而两个误差都趋向 0。

如果我们希望把这层直觉写成严谨的证明，可以采用一个更容易估计的分解：

$$f(x)g(x)-AB=f(x)(g(x)-B)+B(f(x)-A).$$

因此

$$|f(x)g(x)-AB|\le |f(x)|\,|g(x)-B|+|B|\,|f(x)-A|.$$

此时出现了一个新的问题：$f(x)$ 本身仍在变化。我们能否用一个固定数限制它的大小？

因为 $f(x)\to A$，只要输入足够接近 $c$，就有 $|f(x)-A|<1$。于是

$$|f(x)|\le |A|+|f(x)-A|<|A|+1.$$

令 $M=|A|+1$、$N=|B|+1$。继续缩小邻域，使得

$$|g(x)-B|<\frac\varepsilon{2M},\qquad |f(x)-A|<\frac\varepsilon{2N}.$$

在满足以上三个条件的共同邻域内，

$$|f(x)g(x)-AB|<\frac\varepsilon2+\frac\varepsilon2=\varepsilon.$$

所以 $\lim_{x\to c}f(x)g(x)=AB$。$\square$

这个证明还揭示了一个可以独立使用的事实：具有有限极限的函数，在目标点的某个足够小的去心邻域内必然有界。

Power Law 则由 Product Law 反复应用得到。例如，$f(x)^3$ 可以拆成三个相同函数的乘积，其极限为 $A^3$。一般的正整数次幂以相同的方式推出。

## Why Division Is Different

为什么 Quotient Law 特意要求分母的极限 $B\ne0$？

从倒数开始研究：

$$\left|\frac1{g(x)}-\frac1B\right|=\frac{|g(x)-B|}{|g(x)|\,|B|}.$$

分子趋近于 0，但如果分母同时变得非常小，原本很小的误差就可能被大幅放大。

当 $B\ne0$ 时，我们可以先要求

$$|g(x)-B|<\frac{|B|}{2}.$$

由反三角不等式，

$$|g(x)|\ge |B|-|g(x)-B|>\frac{|B|}{2}>0.$$

这不仅保证倒数有定义，还使误差的放大程度受到一个固定常数的限制：

$$\left|\frac1{g(x)}-\frac1B\right|<\frac{2}{|B|^2}|g(x)-B|.$$

进一步要求 $|g(x)-B|<\varepsilon|B|^2/2$，即可使倒数误差小于 $\varepsilon$。

因此

$$\lim_{x\to c}\frac1{g(x)}=\frac1B.$$

再应用 Product Law：

$$\lim_{x\to c}\frac{f(x)}{g(x)}=A\cdot\frac1B=\frac AB.$$

分母不趋向 0 的条件并不是技术性的附注，而是防止误差被无限放大的关键。

如果分母趋向 0，这种固定的误差控制就失效了。比如：

| Expression | Numerator limit | Denominator limit | Behavior as $x\to0$ |
|---|---:|---:|---|
| $x/x$ | 0 | 0 | 1 |
| $x^2/x$ | 0 | 0 | 0 |
| $x/x^2$ | 0 | 0 | No finite two-sided limit |

可见，$0/0$ 不是一种极限值，而是一种 Indeterminate Form（未定式）：目前掌握的局部信息不足以决定结果。

## The Root Law and the Role of Sign

以平方根为例。假设 $f(x)\to A>0$，我们需要说明 $\sqrt{f(x)}\to\sqrt A$。

直接估计平方根之差不太方便，但我们可以将其有理化：

$$|\sqrt{f(x)}-\sqrt A|=\frac{|f(x)-A|}{\sqrt{f(x)}+\sqrt A}\le\frac{|f(x)-A|}{\sqrt A}.$$

由于 $\sqrt A>0$ 是固定的数，右侧能够被控制得任意小。

若 $A=0$，且 $f(x)\ge0$，则不能使用上述以 $\sqrt A$ 为分母的估计，但只需控制 $0\le f(x)<\varepsilon^2$，即可推出 $\sqrt{f(x)}<\varepsilon$。

更一般的 $n$ 次根号规律来自根函数在合法定义域内的连续性；这部分会在 Continuity of Elementary Functions 中再次建立联系。对偶次根号，定义域不能被代数运算忽略；对奇次根号，负数也可以作为合法输入。

## Worked Examples — Evaluating the Structure

**Example 1.** 求

$$\lim_{x\to4}\frac{\sqrt{x^2+9}}x.$$

先观察分母的极限为 4，不为零；根号内部的极限为 $4^2+9=25>0$。因此每一层运算都满足相应法则的条件：

$$\begin{aligned}
\lim_{x\to4}\frac{\sqrt{x^2+9}}x
&=\frac{\lim_{x\to4}\sqrt{x^2+9}}{\lim_{x\to4}x}\\
&=\frac{\sqrt{\lim_{x\to4}(x^2+9)}}4\\
&=\frac{\sqrt{(\lim_{x\to4}x)^2+9}}4\\
&=\frac{\sqrt{25}}4=\boxed{\frac54}.
\end{aligned}$$

**Example 2.** 若 $\lim_{x\to3}f(x)=4$，$\lim_{x\to3}g(x)=8$，求

$$\lim_{x\to3}f(x)^2\sqrt[3]{g(x)}.$$

我们甚至不需要知道两个函数的具体表达式。因为乘积、正整数次幂与立方根的极限法则均可使用，所以

$$\begin{aligned}
\lim_{x\to3}f(x)^2\sqrt[3]{g(x)}
&=\left(\lim_{x\to3}f(x)\right)^2\sqrt[3]{\lim_{x\to3}g(x)}\\
&=4^2\cdot2=\boxed{32}.
\end{aligned}$$

这正是极限运算法则带来的简化：一个复杂的函数只要能被拆解成具有已知极限的组成部分，许多内部细节便不再重要。

## The Limits of the Limit Laws

还需要注意：这些定理是充分条件，而不是反向的等价条件。

例如 $f(x)=1/x$、$g(x)=-1/x$ 在 $x\to0$ 时都没有有限极限，但是

$$f(x)+g(x)=0\qquad(x\ne0),$$

所以整体的极限为 0。

这并不违背 Sum Law，因为该定理的前提并不成立。某个组成部分没有有限极限，只意味着不能直接使用该法则，并不意味着整个表达式一定没有极限。

在下一节中，我们将学习当直接使用法则失败时，怎样通过代数变形恢复那些原本被表达式隐藏的局部信息。

<!-- Course alignment: MTH026_Public_Slides_2026-2.pdf, PDF pp. 11, 20–24. Error-control proofs and boundary clarification are pedagogical expansions. -->
