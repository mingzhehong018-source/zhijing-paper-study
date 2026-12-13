<!-- node_id: mth026-related-rates -->
# Related Rates

*相关变化率 · MTH026 · §3.8*

一只气球以恒定的速度向天空升起。站在地面上的观察者发现，气球与自己的距离也在不断增加。

如果气球每秒上升 8 英尺，那么观察者与气球之间的距离，也是每秒增加 8 英尺吗？

想象气球刚离开地面的一刻。如果观察者站得很远，气球向上移动一小段距离，几乎没有改变两者之间的直线距离。但当气球飞得很高时，它每上升一段距离，观察者与它之间的距离便会增加接近相同的长度。

气球的上升速度始终没有改变，但另一种距离的增长速度却不断改变。

这不是因为气球突然加速，而是因为两个距离之间的几何关系发生了改变。Related Rates 研究的正是这样的现象：**一个量的变化，如何通过量与量之间的约束，传递给另一个量？**

## A Distance We Cannot Measure Directly

考虑讲义中的情景：观察者与气球的起飞位置相距 150 ft（英尺），气球竖直上升，速度为 8 ft/s。求气球高度为 50 ft 时，气球与观察者之间的距离的瞬时变化率。

首先，不妨把视线、地面和高度画成一个直角三角形。

```text
                                      B(t) 气球
                                       ● ↑ dh/dt = 8
                                    ╱  │
                                 ╱     │
                      s(t)    ╱        │ h(t)
                           ╱           │
                        ╱              │
  观察者 O             ●───────────────┘
                       ←── 150 ft ───→
```

这里存在两个随时间变化的长度：

- $h(t)$：气球距离地面的高度。
- $s(t)$：观察者与气球之间的直线距离。

水平距离始终是 150 ft，由 Pythagorean Theorem 得到

$$s(t)^2=h(t)^2+150^2.$$

这不是仅在气球高度为 50 ft 时成立的方程，而是在整个运动过程中始终成立的约束。

既然等式对每个时刻都成立，那么等式两边的时间导数也必须相等。应用 Chain Rule：

$$2s\frac{ds}{dt}=2h\frac{dh}{dt}.$$

于是

$$\boxed{\frac{ds}{dt}=\frac{h}{s}\frac{dh}{dt}.}$$

这条关系揭示了上升速度如何转换为距离的增长速度：中间存在一个由当前几何形状决定的倍率 $h/s$。

现在才代入题目所指定的时刻。当 $h=50$ 时，

$$s=\sqrt{150^2+50^2}=50\sqrt{10}.$$

因此

$$\frac{ds}{dt}=\frac{50}{50\sqrt{10}}\cdot8=\boxed{\frac8{\sqrt{10}}\ \mathrm{ft/s}}\approx2.53\ \mathrm{ft/s}.$$

注意，这个速度明显小于气球的上升速度。

## Why the Geometry Changes the Rate

刚才的结果还可以写成

$$\frac{ds}{dt}=8\frac{h}{\sqrt{150^2+h^2}}.$$

固定上升速度，改变气球的高度，可以得到：

| Height $h$ (ft) | Geometric factor $h/s$ | Distance rate $ds/dt$ (ft/s) |
|---:|---:|---:|
| 0 | 0 | 0 |
| 50 | 0.316 | 2.530 |
| 150 | 0.707 | 5.657 |
| 300 | 0.894 | 7.155 |
| 1500 | 0.995 | 7.960 |

当 $h\to+\infty$ 时，

$$\frac{h}{\sqrt{150^2+h^2}}=\frac1{\sqrt{1+(150/h)^2}}\to1.$$

因此距离增长速度从 0 逐渐接近 8 ft/s。这与开头的直觉完全一致。

还可以从角度理解这一结果。若 $\alpha$ 表示观察者视线与水平地面的夹角，那么 $\sin\alpha=h/s$，所以

$$\frac{ds}{dt}=8\sin\alpha.$$

气球虽然始终竖直运动，但只有沿视线方向的速度分量，才直接增加它与观察者的距离。气球越高，视线越接近竖直方向，竖直速度就有越大比例转化为距离增长速度。

这就是导数在几何关系中的作用：几何形状决定当前变化如何传递，而不是简单地给所有变化赋予相同速度。

## Related Rates — The Mathematical Structure

**Definition — Related Rates Problem**

A related rates problem is a problem in which two or more quantities vary with time, and the rate of change of one quantity is determined from the known rates of other quantities using a relation that holds throughout the motion.

如果一个关系可以写成 $y=f(x)$，且 $x=x(t)$，那么

$$y(t)=f(x(t)).$$

根据 Chain Rule，

$$\boxed{\frac{dy}{dt}=f'(x)\frac{dx}{dt}.}$$

其中 $f'(x)$ 描述在当前状态下，$y$ 对 $x$ 的敏感程度；$dx/dt$ 描述 $x$ 随时间变化的速度。

许多问题不必先将关系整理为显函数。如果两个量满足隐式约束，例如 $x(t)^2+y(t)^2=C$，且 $C$ 为常数，那么直接使用 Implicit Differentiation 即可：

$$2x\frac{dx}{dt}+2y\frac{dy}{dt}=0.$$

这也说明了 Related Rates 与 Implicit Differentiation 的区别与联系。前者要解决的是具有时间依赖性的建模问题；后者为处理其中的约束提供求导工具。

真正的困难往往不是微分运算，而是寻找一个正确的、在整个运动过程中成立的关系。

## A Tank That Fills at a Constant Rate but Rises at a Changing Rate

一个倒立的圆锥形水箱，高 12 ft，顶部半径为 6 ft。水以恒定流量 $8\ \mathrm{ft^3/min}$ 注入。问水深达到 4 ft 时，水面上升的速度是多少？

如果你曾经向尖底漏斗或锥形容器中倒水，可能会观察到：同样一杯水，倒在空容器底部时，水面上升得很多；倒在已经接近装满的容器中时，水面上升得却很少。

水的体积增加速度相同，水面高度的增加速度并不相同。

```text
             ←─── 6 ft ───→
            ┌──────┬──────┐  顶部
             \     │     /   ↑
              \    │    /    │ 12 ft
               \   │   /     │
                \~~┼~~/ 水面 │
                 \←r→/ ↑     │
                  \│/  │ h   │
                   V   ↓     ↓
                  锥尖
```

设 $V(t)$ 为水的体积，$h(t)$ 为水深，$r(t)$ 为水面的半径。已知

$$\frac{dV}{dt}=8\ \mathrm{ft^3/min},$$

目标是当 $h=4$ 时求 $dh/dt$。

圆锥体积为

$$V=\frac13\pi r^2h.$$

如果现在直接求导，会得到

$$\frac{dV}{dt}=\frac\pi3\left(2rh\frac{dr}{dt}+r^2\frac{dh}{dt}\right).$$

这个等式虽然正确，却包含两个未知的变化率 $dr/dt$ 和 $dh/dt$。我们只有一个方程，还无法求出答案。

缺少的信息在哪里？观察水体的侧面与整个水箱的侧面：两个直角三角形相似。所以对每一个非零水深，

$$\frac rh=\frac6{12}=\frac12,$$

即 $r=h/2$。水面半径不是一个可以独立改变的变量，而是被水深决定的。

将这条约束代入体积公式，消去 $r$：

$$V=\frac13\pi\left(\frac h2\right)^2h=\frac\pi{12}h^3.$$

对时间求导：

$$\frac{dV}{dt}=\frac\pi4h^2\frac{dh}{dt}.$$

当 $h=4$、$dV/dt=8$ 时，

$$8=\frac\pi4\cdot16\frac{dh}{dt},$$

因此

$$\boxed{\frac{dh}{dt}=\frac2\pi\ \mathrm{ft/min}}\approx0.637\ \mathrm{ft/min}.$$

此时 $r=2$ ft。如果把它错误地视为常数，再对 $V=\pi r^2h/3$ 求导，就会得到三倍于正确答案的高度变化率，因为这忽略了水面在上升时还会向四周扩张。

## Discovering a More General Principle

水箱例子中出现的系数

$$\frac\pi4h^2$$

恰好等于水面的横截面积：

$$A(h)=\pi r^2=\frac\pi4h^2.$$

因此我们可以将刚才的导数写成一个非常具有几何意义的式子：

$$\boxed{\frac{dV}{dt}=A(h)\frac{dh}{dt}.}$$

为什么会是这样的形式？当水面上升一小段高度 $\Delta h$ 时，新增加的水体是一层很薄的截锥。随着 $\Delta h$ 趋于零，这一薄层的体积越来越接近

$$\Delta V\approx A(h)\Delta h.$$

除以 $\Delta t$ 并取极限，便得到上述公式。对具有连续横截面积的固定容器，这个关系同样适用；以后在学习 Definite Integral 时，会得到它的更一般的解释。

现在如果流量固定为 $Q>0$，则

$$\frac{dh}{dt}=\frac{Q}{A(h)}.$$

这意味着：同样的进水速度下，容器的截面积越大，水面上升越慢。

在圆锥水箱中，$A(h)\propto h^2$，因此 $dh/dt\propto 1/h^2$。水深翻倍，上升速度变成原来的四分之一。

| Water depth (ft) | Surface area (ft²) | Rise rate (ft/min) |
|---:|---:|---:|
| 2 | $\pi$ | $8/\pi$ |
| 4 | $4\pi$ | $2/\pi$ |
| 8 | $16\pi$ | $1/(2\pi)$ |

当 $h\to0^+$ 时，理想模型给出的上升速度趋于无穷，因为锥尖处的横截面积趋于零。这是模型的边界行为，并不意味着真实水箱中的水面能够以无限速度运动。

## Related Rates Are Not Always Lengths

一位观察者站在高 250 ft 的悬崖边，用望远镜观察一艘正向崖底驶来的船。船以 20 ft/s 的速度接近。问船距崖底 250 ft 时，望远镜视线与竖直向下方向之间的夹角 $\theta$ 的变化率。

```text
  望远镜 T ●
           │╲
           │θ ╲
   250 ft  │    ╲
           │      ╲
      崖底 └────────● 船  ← 接近悬崖
             x(t)
```

定义 $x(t)$ 为船与崖底的水平距离。船在接近崖底，因此距离在减小：

$$\frac{dx}{dt}=-20\ \mathrm{ft/s}.$$

注意这里的 $\theta$ 是从竖直方向量起的角，而不是从水平方向量起的俯角。三角关系为

$$\tan\theta=\frac{x}{250}.$$

两边对时间求导（角度用 radian 表示）：

$$\sec^2\theta\frac{d\theta}{dt}=\frac1{250}\frac{dx}{dt}.$$

当 $x=250$ 时，$\tan\theta=1$，所以 $\theta=\pi/4$，且 $\sec^2\theta=2$。

因此

$$2\frac{d\theta}{dt}=-\frac{20}{250},$$

$$\boxed{\frac{d\theta}{dt}=-\frac1{25}\ \mathrm{rad/s}=-0.04\ \mathrm{rad/s}.}$$

负号说明这个夹角正在缩小。若另一个人将角度定义为从水平线向下量起的俯角 $\phi$，则

$$\phi=\frac\pi2-\theta,$$

从而 $d\phi/dt=+0.04$ rad/s。同一运动得到了符号相反的两个答案，并没有矛盾：它们描述的是两个不同定义的角。

进一步利用 $\sec^2\theta=1+\tan^2\theta$，还可以写出

$$\frac{d\theta}{dt}=\frac{250}{250^2+x^2}\frac{dx}{dt}.$$

当船的速度保持不变时，船越接近崖底，望远镜需要旋转得越快。远处与近处的物体具有不同的角速度，这一现象也与摄像头追踪、视线控制中的几何关系相通。

## Why We Substitute the State After Differentiation

几乎所有 Related Rates 问题都会给出一个特定时刻的状态，例如「高度为 50 ft 时」或「水深为 4 ft 时」。

这些数值只在目标时刻成立，并不是在整个运动过程中成立的恒等式。假设我们在圆锥水箱问题中一开始就把 $h=4$ 代入

$$V(t)=\frac\pi{12}h(t)^3,$$

便会得到一个固定数字 $V=16\pi/3$。如果再对时间求导，就会错误地得到 $dV/dt=0$。

这是因为我们在求导之前已经删除了时间依赖关系。

真正可以提前代入的是**始终不变的参数**，例如水箱总高度 12 ft、顶部半径 6 ft、观察者与气球起飞点的水平距离 150 ft。水深、距离、瞬时角度都只是当前的状态，必须保留为变量直到求导完成。

一个实用的建模顺序是：

1. **Define time-dependent variables.** 写清楚每个量代表什么、是否依赖 $t$，并画出对运动过程都有效的图。
2. **Identify given and desired rates.** 区分已知的变化率、目标变化率与目标时刻的状态；确定变化率的符号。
3. **Find the constraints.** 利用几何、代数或物理关系建立恒等式，必要时先消去多余变量。
4. **Differentiate with respect to time.** 对每个变化的量应用 Chain Rule。
5. **Evaluate at the specified instant.** 代入该时刻的数值，求解目标变化率，并检查单位和方向。

## From Rates to Prediction

考虑一个简化模型：圆形水面上的波纹半径以 $0.5$ m/s 的恒定速度增加。求半径为 3 m 时圆形区域面积的增长率。

设 $r=r(t)$，$A=A(t)$。由

$$A=\pi r^2$$

得到

$$\frac{dA}{dt}=2\pi r\frac{dr}{dt}.$$

在 $r=3$ 时，

$$\boxed{\frac{dA}{dt}=3\pi\ \mathrm{m^2/s}.}$$

这里的 $2\pi r$ 正是圆周长。半径增加一小段距离，相当于沿整个圆周新增一条很薄的环带。它的面积近似为圆周长乘以环带宽度。

回想圆锥水箱：水深增加一点，增加的体积由截面积决定；在这里，半径增加一点，增加的面积由圆周长决定。两者都是用几何上的局部尺度，将一种变化率转换为另一种变化率。

Related Rates 的价值由此显现：即使只能够直接测量某个量的变化，只要知道它与其他量之间的关系，就可以推断那些更难直接测量的变化。我们不一定需要完整的运动函数，也不需要预测整个未来过程；当前状态、已知变化率和有效约束，已经足以确定许多瞬时变化。
