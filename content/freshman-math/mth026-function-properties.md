# Parity and Piecewise Functions

*奇偶性与分段函数 · MTH026 / §1.5*

**Node ID:** `mth026-function-properties`

**对称性让我们从一半的信息重建另一半，关键在于输入反向时，输出保持不变还是随之反向。**

站在路口，向东走 2 米和向西走 2 米，你离路口的距离完全相同，但沿东西方向的有符号位移却恰好相反。

同样是把方向反过来，有些信息保持不变，有些信息随之反向。如果一个函数也遵循这样的规律，那么只知道它右半边的图像，是否就已经知道了左半边？

对于 $y=x^2$，右侧的点 $(2,4)$ 对应左侧的 $(-2,4)$；对于 $y=x^3$，它的右侧点 $(2,8)$ 则对应左侧的 $(-2,-8)$。

两种函数都具有对称性，但是它们保存的信息不同：前者在输入反向时保持输出不变，后者在输入反向时让输出也反向。

## What Happens When the Input Changes Sign?

**Definition — Even and Odd Functions**

Let $f:D\to\mathbb R$, where $D$ is symmetric about the origin (that is, $x\in D$ implies $-x\in D$).

- $f$ is **even** if $f(-x)=f(x)$ for every $x\in D$.
- $f$ is **odd** if $f(-x)=-f(x)$ for every $x\in D$.

定义域对称并不是一个可忽略的附加条件。$f(x)=x^2$ 若仅定义在 $[0,2]$ 上，就不是 even function，因为对于 $x=1$，$f(-1)$ 不存在。

### From Algebra to Geometry

若 $(a,b)$ 在函数图像上，那么 $b=f(a)$。

对于偶函数，$f(-a)=b$，故 $(-a,b)$ 也在图像上。两个点关于 $y$ 轴对称。

对于奇函数，$f(-a)=-b$，故 $(-a,-b)$ 也在图像上。两个点关于原点对称（旋转 $180^\circ$）。

| $x$ | $x^2$ | $x^3$ |
|---:|---:|---:|
| -2 | 4 | -8 |
| -1 | 1 | -1 |
| 0 | 0 | 0 |
| 1 | 1 | 1 |
| 2 | 4 | 8 |

若奇函数在 0 有定义，则

$$f(0)=f(-0)=-f(0)\implies f(0)=0.$$

但奇函数不一定在 0 有定义。例如 $1/x$ 在 $\mathbb R\setminus\{0\}$ 上就是奇函数。所以准确的结论是：若原点属于定义域，则奇函数的图像经过原点。

零函数在对称定义域上既是奇函数又是偶函数。它同时满足两个等式。一般函数也可能两者都不是，例如 $x^2+x$。

## Recognizing Parity in a Complicated Expression

课件中的例子：

$$f(x)=\frac{x^3+3x}{x^4-3x^2+4}.$$

从式子看，分子由奇数次幂构成，分母由偶数次幂和常数组成。但先不要直接判断，必须检查定义域。

$$x^4-3x^2+4=(x^2-3/2)^2+7/4>0.$$

所以 $D(f)=\mathbb R$，关于原点对称。接着代入 $-x$：

$$f(-x)=\frac{-x^3-3x}{x^4-3x^2+4}=-f(x).$$

因此 $f$ 是奇函数。

这种判别的价值在于：即使表达式十分复杂，我们也不需要计算大量坐标点就能知道图像的一半。对称性把未知部分转化成已知部分。

## Discovering the Even and Odd Parts

如果 $f(x)=x^2+x$ 既不是奇函数也不是偶函数，是否意味着对称性完全没有用了？

试着同时观察正反两个输入的结果：

$$f(x)=x^2+x,\qquad f(-x)=x^2-x.$$

取平均，反向后改变符号的部分被抵消：

$$\frac{f(x)+f(-x)}2=x^2.$$

取半差，不改变符号的部分被抵消：

$$\frac{f(x)-f(-x)}2=x.$$

这不是多项式的巧合。对于任何定义域关于原点对称的函数，都能采用相同构造。

**Theorem — Even–Odd Decomposition**

Every real-valued function on a symmetric domain can be uniquely expressed as the sum of an even function and an odd function on that domain.

Define

$$E(x)=\frac{f(x)+f(-x)}2,\qquad O(x)=\frac{f(x)-f(-x)}2.$$

**Proof.** Direct substitution gives

$$E(-x)=E(x),\qquad O(-x)=-O(x),\qquad E(x)+O(x)=f(x).$$

为证明唯一性，假设 $f=E_1+O_1$，其中 $E_1$ 偶、$O_1$ 奇。那么 $f(-x)=E_1(x)-O_1(x)$。两式相加和相减立即得到 $E_1=E$ 和 $O_1=O$。$\square$

这告诉我们，即使一个函数整体上没有明显的对称性，仍可以分离出两种不同的对称成分。后续在对称区间积分时，奇函数的正负贡献会抵消；这个分解因此不仅是图像技巧，也是简化计算的思想。

## When One Formula Is Not Enough

回到开头的路口。如果用 $x$ 表示有符号的位移，那么离路口的距离就是 $|x|$。距离对方向反转保持不变，所以它是偶函数。但当我们实际计算距离时，向东和向西需要使用不同的表达式：

$$|x|=\begin{cases}x,&x\geq0,\\-x,&x<0.\end{cases}$$

**Definition — Piecewise-Defined Function**

A piecewise-defined function is a function specified by different expressions on different parts of its domain, with exactly one output assigned to each input.

不同表达式不是不同的函数对象；只要每个输入都得到唯一输出，它们就共同定义了一个函数。通常选择互不重叠的区间作为各段，避免交界点产生冲突。若区间重叠，两条规则必须在重叠处给出相同输出。

### Absolute Value Function

$|x|$ 是 $x$ 到原点的距离。负输入 $x$ 的距离为 $-x>0$，不是说绝对值会产生负数。更一般地，$|x-a|$ 是实数轴上 $x$ 与 $a$ 的距离。

例如 $|x-3|\leq2$ 表示距离 3 不超过 2 的所有位置，即 $1\leq x\leq5$。绝对值同时是一种运算和一种描述邻域的语言。

### Sign Function

$$\operatorname{sgn}(x)=\begin{cases}1,&x>0,\\0,&x=0,\\-1,&x<0.\end{cases}$$

它忽略输入的大小，只保留方向。对于任意实数 $x$，

$$x=\operatorname{sgn}(x)|x|.$$

符号函数是奇函数，绝对值是偶函数。二者相乘恢复原来的数。

### Greatest Integer Function (Floor Function)

$$\lfloor x\rfloor=\max\{n\in\mathbb Z:n\leq x\}.$$

它选出不大于 $x$ 的最大整数。等价地，

$$\lfloor x\rfloor=n\iff n\leq x<n+1,\qquad n\in\mathbb Z.$$

| Input | -1.2 | -0.2 | 0 | 0.9 | 1 | 1.9 |
|---|---:|---:|---:|---:|---:|---:|
| Floor | -2 | -1 | 0 | 0 | 1 | 1 |

对于负数，Floor 并不是简单去掉小数部分。$-1$ 大于 $-1.2$，因此不符合定义。

阶梯图示（每段左端包含，右端排除）：

```text
 y
 2 |                        ●────○
 1 |                 ●──────○
 0 |          ●──────○
-1 |   ●──────○
   +---|------|------|------|-----> x
      -1      0      1      2
```

Floor 既非奇也非偶：取 $x=0.2$，$\lfloor x\rfloor=0$，$\lfloor-x\rfloor=-1$，既不等于 0，也不等于其相反数。

## The Boundary Is Part of the Rule

假设某段计费规则是前 10 分钟免费，此后每分钟 2 元（按实际经过时间连续计费）。令 $t\geq0$ 表示分钟数，则

$$C(t)=\begin{cases}0,&0\leq t\leq10,\\2(t-10),&t>10.\end{cases}$$

在 $t=10$ 处，两段计算表达式都给出 0。因此可以把等号分配给任何一段而不改变函数值。

但对于 Floor，在整数 $n$ 处，左侧那一级给出 $n-1$，右侧那一级给出 $n$，等号属于哪一段会直接决定 $f(n)$。

分段函数让我们第一次看到：公式的不同部分可能各自很简单，但交界处仍然需要独立研究。两段规则在一个点附近究竟如何衔接，将成为 One-Sided Limits 和 Continuity 的核心问题。

<!-- Source: MTH026_Public_Slides_2026-1.pdf, PDF pp. 31–33; even–odd decomposition and modeling example are pedagogical extensions. -->
