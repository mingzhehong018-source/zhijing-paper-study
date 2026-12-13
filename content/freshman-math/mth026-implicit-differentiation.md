<!-- node_id: mth026-implicit-differentiation -->
# Implicit Differentiation

*隐函数求导 · MTH026 · §3.7*

**知道两个变量必须始终满足什么关系，有时就已经足以知道它们如何变化，并不需要先把其中一个解出来。**

设想你在一个半径为 5 的圆上移动。现在你经过点 $(3,4)$，沿圆周继续前进。如果横坐标稍微增加，纵坐标必须怎样改变，才能保证你没有离开圆？

圆的方程非常简洁：

$$x^2+y^2=25.$$

如果要把整个圆写成 $y=f(x)$，却遇到了困难：同一个 $x$ 通常对应两个不同的 $y$。我们不得不把圆分成上下两个半圆：

$$y=\sqrt{25-x^2},\qquad y=-\sqrt{25-x^2}.$$

在 $(3,4)$ 附近我们选择上半圆，当然可以先求出这个根式的导数。但圆本身并不需要知道我们选择了哪个根式：只要位置始终满足距离条件，它就限定了我们能够运动的方向。

能否直接从这个距离条件找到切线？

## Explicit and Implicit Functions

**Definition — Explicit and Implicit Functions**

A function is given explicitly when the dependent variable is expressed directly in terms of the independent variable, in the form $y=f(x)$.

A relation $F(x,y)=0$ defines $y$ implicitly as a function of $x$ on an interval if it determines a unique real value of $y$ for each $x$ in that interval (within the chosen range of $y$).

Explicit Function（显函数）的典型例子是 $y=\sqrt{25-x^2}$，Implicit Function（隐函数）的典型例子是讲义中的关系

$$y^3+7y-x^3=0.$$

这里不是说 $y$ 无法确定。事实上，令 $G(y)=y^3+7y$。它连续、严格递增，且当 $y\to\pm\infty$ 时分别趋于 $\pm\infty$。因此对每一个实数 $x$，方程 $G(y)=x^3$ 都恰好有一个实数解。

但这个解并没有以一个方便的 $y=f(x)$ 形式呈现。解三次方程和计算该函数的导数，是两件不同的事情；前者困难，不意味着后者也困难。

另一个需要区分的事实是：并非每个二元方程都在整个定义范围内确定唯一的函数。圆有两条分支，但在 $(3,4)$ 附近，上半圆可以单独被看作 $x$ 的可导函数。下面的求导始终针对这样的局部分支。

## Discovering the Method — Differentiate the Constraint

回到圆上的点 $(3,4)$。假设我们将横坐标从 $3$ 改为 $3+h$，相应的纵坐标从 $4$ 改为 $4+k$。因为新点仍然在圆上，

$$(3+h)^2+(4+k)^2=25.$$

减去原来的等式 $3^2+4^2=25$，得到

$$6h+8k+h^2+k^2=0.$$

这是一条关于两个增量的精确约束。若我们研究的是可导分支，那么 $k/h$ 有有限极限；因此除以 $h\ne0$ 后，

$$6+8\frac{k}{h}+h+\frac{k}{h}k=0.$$

当 $h\to0$，由连续性 $k\to0$，最后两项都趋于零。于是

$$6+8\lim_{h\to0}\frac{k}{h}=0.$$

也就是说，

$$\boxed{y'(3)=-\frac34.}$$

刚才我们做的事情，是把原来关于**位置**的约束变成关于**变化率**的约束。两者各自满足不同的等式：

$$\underbrace{x^2+y^2=25}_{\text{Position constraint}}\qquad\longrightarrow\qquad\underbrace{2x+2y\,y'=0}_{\text{Rate constraint}}.$$

第二个等式其实可以直接通过求导得到。把原式完整写为

$$x^2+[y(x)]^2=25.$$

对 $x$ 求导，应用 Chain Rule：

$$2x+2y(x)y'(x)=0.$$

于是，在 $y\ne0$ 的可导分支上，

$$\boxed{\frac{dy}{dx}=-\frac{x}{y}.}$$

注意 $y^2$ 的导数不是 $2y$，而是 $2y\,y'$。我们并不是对 $y$ 求导，而是对 $x$ 求导；$y$ 本身会随着 $x$ 改变。

在 $(3,4)$ 处切线为

$$y-4=-\frac34(x-3),\qquad\boxed{3x+4y=25.}$$

在圆的另一条分支上的 $(3,-4)$，相同的导数公式却给出 $3/4$。同一个隐式表达式保存了两条曲线分支的切线信息，真正的斜率由当前点决定。

```text
                 y
                 ↑
                 │      ╲ tangent at (3,4)
                 │   .---●---.
                 │  /   ╱     \
                 │ │  ╱ radius │
        ─────────┼─O───────────┼──→ x
                 │ │           │
                 │  \         /
                 │   '-------'
```

示意图：半径方向为 $(3,4)$，切线方向可取 $(4,-3)$。两者的内积 $3\cdot4+4\cdot(-3)=0$，与圆的切线垂直于半径这一几何事实吻合。

## Implicit Differentiation

**Method — Implicit Differentiation**

To find the derivative of a differentiable function defined implicitly by an equation, differentiate both sides with respect to the independent variable, treating the dependent variable as a function of that variable. Then solve the resulting equation for the desired derivative wherever this is possible.

这个方法依赖的是：如果两个可导函数在一个区间内始终相等，它们的导数也相等。隐函数求导没有创造新的求导规则，而是重新组织已知的 Chain Rule、Product Rule 和 Linear Rule。

例如，在以下各项中，$y=y(x)$：

| Expression | Derivative with respect to $x$ |
|---|---|
| $y^3$ | $3y^2y'$ |
| $xy$ | $y+xy'$ |
| $xy^2$ | $y^2+2xyy'$ |
| $\cos(xy)$ | $-\sin(xy)(y+xy')$ |
| $\ln|y|$ | $y'/y$（$y\ne0$） |

每一个含 $y$ 的表达式都必须考虑其对 $x$ 的依赖。尤其是 $xy$，两个因子都会变化，不能只求其中一个的导数。

## Example — A Derivative Without Solving a Cubic

考虑原来难以显式求解的方程

$$y^3+7y=x^3.$$

对两边关于 $x$ 求导：

$$3y^2y'+7y'=3x^2.$$

提取未知的 $y'$：

$$(3y^2+7)y'=3x^2.$$

因此

$$\boxed{y'=\frac{3x^2}{3y^2+7}.}$$

这个结果依然含 $y$，完全没有问题。$y$ 是由原方程确定的函数值，只不过没有被显式写出来。

例如，点 $(2,1)$ 满足 $1^3+7=2^3=8$，因此

$$y'(2)=\frac{12}{10}=\frac65.$$

在该点附近，$x$ 增加 $0.01$ 时，$y$ 大约增加 $0.012$。我们获得了足够准确的局部变化信息，却始终没有求解三次方程。

实际上 $G'(y)=3y^2+7>0$，结合之前学习的 Inverse Function Theorem，可知 $y=G^{-1}(x^3)$ 处处可导，因此这里的求导有明确的存在性保证。

## Example — Find a Tangent Line Before Finding the Whole Derivative

原讲义给出下面的曲线：

$$y^3-xy^2+\cos(xy)=2.$$

求它在 $(0,1)$ 处的切线。首先验证 $1^3-0+\cos0=2$，所以该点确实位于曲线上。

把方程逐项求导：

$$3y^2y'-(y^2+2xyy')-\sin(xy)(y+xy')=0.$$

将所有带 $y'$ 的项收集到一起：

$$[3y^2-2xy-x\sin(xy)]y'=y^2+y\sin(xy).$$

如果我们想研究整条可导分支，可以继续得到

$$\boxed{y'=\frac{y^2+y\sin(xy)}{3y^2-2xy-x\sin(xy)}}$$

其中分母必须非零。

但如果问题只关心 $(0,1)$，根本不需要进行这一步复杂整理。求导之后立刻代入当前坐标：

$$3y'-1-0=0,\qquad y'=\frac13.$$

因此切线为

$$\boxed{y=1+\frac{x}{3}.}$$

这揭示了隐函数求导中特别有用的一点：当原方程复杂时，**先保留导数作为未知量，求导以后再代入具体点**，往往比先寻找通用导数公式更简单。

## When the Equation Cannot Be Solved for a Finite Slope

圆的公式 $y'=-x/y$ 在 $(5,0)$ 处没有意义。回到未除法的原式：

$$2x+2yy'=0.$$

如果存在经过 $(5,0)$ 的有限导数分支，那么代入会得到 $10+0\cdot y'=0$，这是矛盾的。所以那里不能用普通的有限 $dy/dx$ 描述切线。

但圆的切线并没有消失，它是一条竖直线：$x=5$。如果改用 $y$ 作为局部自变量，令 $x=x(y)$，则

$$2x\frac{dx}{dy}+2y=0,\qquad \frac{dx}{dy}=-\frac{y}{x}.$$

在 $(5,0)$ 处 $dx/dy=0$，这恰好意味着切线没有水平方向的一阶变化。

然而，不能机械地认为隐式导数公式分母为零就一定存在竖直切线。考察

$$y^2=x^2.$$

求导得到 $2yy'=2x$。在原点，两边都为零，只剩下 $0=0$。这个等式无法决定 $y'$；原关系包含 $y=x$ 与 $y=-x$ 两条相交直线，它们分别有斜率 $1$ 与 $-1$。

因此，求导后的等式可能是确定斜率的充分信息，也可能不是。隐式求导本身不证明局部函数存在、唯一或可导；我们应先确认所研究的分支，或在结论中明确假设它可导。

## A Further Derivative

隐式得到的一阶导数依然可以继续求导，但不能忘记其中的 $y$ 仍是函数。

在圆的 $y\ne0$ 分支上，由 $2x+2yy'=0$ 再求一次导数：

$$2+2(y')^2+2yy''=0.$$

于是

$$y''=-\frac{1+(y')^2}{y}=-\frac{1+x^2/y^2}{y}=-\frac{x^2+y^2}{y^3}.$$

利用原始约束 $x^2+y^2=25$，得到

$$\boxed{y''=-\frac{25}{y^3}.}$$

上半圆的 $y>0$，所以 $y''<0$；下半圆的 $y<0$，所以 $y''>0$。这与上下半圆不同的弯曲方向一致，也展示了原方程如何帮助化简导数。

隐函数求导的核心不是一种绕过代数求解的技巧，而是一个关于约束的观察：当多个量必须共同满足某个关系时，它们的局部变化也不能彼此独立。接下来研究 Related Rates 时，我们将让这些量共同依赖时间，从同一思想中计算真实运动的速度。
