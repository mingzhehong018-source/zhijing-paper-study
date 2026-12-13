**当我们改变研究对象的边界，一些原本改变物体运动的力，就会成为系统内部重新分配动量的方式。**

想象你和一位朋友分别穿着冰鞋，站在近似光滑的冰面上。

你们原本都保持静止。

现在，你伸手推了一下朋友。

朋友向后滑去，而你也开始向相反的方向运动。

忽略冰面对两人产生的水平摩擦力。两人通过相互作用获得方向相反的动量。

对于你的朋友来说，他从静止变成了运动，是因为你对他施加了力。

对于你来说，你从静止变成了运动，是因为朋友同时对你施加了反作用力。

但如果我们不再分别观察两个人，而是把你们看作一个整体，就会出现一个新的问题：

这个整体的运动发生了怎样的变化？

两个人都获得了动量，是否意味着你们共同拥有的总动量增加了？

要回答这个问题，首先需要改变我们研究物理问题的方式。

## Choosing the System

*研究对象不一定是一个物体。*

在之前学习牛顿第二定律时，我们经常选择某一个物体，对它进行受力分析。

但当多个物体发生相互作用时，我们还可以将它们组合起来，作为一个整体研究。

**Definition — System and Surroundings**

A system is a collection of objects selected for physical analysis. Everything outside the system belongs to its surroundings.

系统（System）是我们为了研究某个物理问题而选定的一个或多个物体。系统之外的其他物体属于外界（Surroundings）。

假设光滑水平轨道上有两辆小车 A 和 B，A 正在追上前方的 B，并即将发生碰撞。

我们至少有三种选择。

整个物理过程没有改变。

小车之间的相互作用也没有改变。

改变的只是我们选择研究哪些物体。

这说明，判断一个力究竟是内力还是外力，并不能只看这个力本身，而必须先确定系统的边界。

## Definition — Internal and External Forces

**Internal Force（内力）**

A force exerted by one member of a system on another member of the same system.

系统内部一个物体对另一个物体施加的力。

**External Force（外力）**

A force exerted on a member of a system by an object outside that system.

系统外部物体对系统内部物体施加的力。

例如，当我们选择两辆小车组成系统时：

| 作用力 | 分类 |
|--------|--------|
| A 对 B 的碰撞力 | 内力 |
| B 对 A 的碰撞力 | 内力 |
| 地球对小车的重力 | 外力 |
| 轨道对小车的支持力 | 外力 |
| 轨道对小车的摩擦力 | 外力 |

外力并不意味着一定会改变系统的总动量。

如果重力与支持力相互平衡，它们虽然都是外力，却没有产生净的竖直冲量。

所以，真正重要的不是系统是否受到任何外力，而是这些外力共同产生了怎样的作用。

## Why Internal Forces Cancel

*两个物体都受到力，为什么整体却可以不发生动量变化？*

根据牛顿第三定律，在任意一个时刻，A 对 B 的力与 B 对 A 的力大小相等、方向相反。

记作

\[
\mathbf F_{A\to B}=-\mathbf F_{B\to A}.
\]

注意，这两个力分别作用在不同的物体上。

因此，当我们单独研究小车 A 时，不能把它们抵消掉；研究小车 B 时也一样。

但是，当我们研究 A 与 B 组成的系统时，这两个力都作用在系统内部。

在相同的时间间隔内，它们产生的冲量也必然大小相等、方向相反：

\[
\boxed{\mathbf I_{A\to B}
=-\mathbf I_{B\to A}}.
\]

这一关系不要求碰撞力保持恒定。

即使碰撞过程中力不断变化，由于每一个时刻的作用力与反作用力都成对出现，整个过程中累积的冲量也必然成对抵消。



![系统、内力与外冲量 · 图 1](/physics/figures/HS-PHY-07-04-01.svg)



两个力–时间图像关于时间轴对称，带符号面积之和为零。J 表示其中一个冲量分量的大小。

如果 A 对 B 产生一个向右的冲量，那么 B 就同时对 A 产生一个大小相同、方向向左的冲量。

从单个物体的角度看，这些力能够显著改变各自的动量。

从整个系统的角度看，它们却不能使总动量发生变化。

**内力可以改变动量在系统内部的分配，却不能单独改变系统的总动量。**

## From Individual Momentum to System Momentum

现在我们可以建立一个适用于整体的物理量。

**Definition — Total Momentum**

The total momentum of a system is the vector sum of the momenta of all objects in the system.

\[
\boxed{\mathbf P=\mathbf p_1+\mathbf p_2+\cdots+\mathbf p_n}.
\]

这里用大写的 \(\mathbf P\) 表示系统总动量，用小写的 \(\mathbf p\) 表示单个物体的动量。

对于两个物体组成的系统：

\[
\mathbf P=m_A\mathbf v_A+m_B\mathbf v_B.
\]

分别对小车 A 和 B 使用动量定理。

对于 A：

\[
\Delta\mathbf p_A
=\mathbf I_{B\to A}
+\mathbf I_{\mathrm{ext},A}.
\]

对于 B：

\[
\Delta\mathbf p_B
=\mathbf I_{A\to B}
+\mathbf I_{\mathrm{ext},B}.
\]

其中，\(\mathbf I_{\mathrm{ext},A}\) 和 \(\mathbf I_{\mathrm{ext},B}\) 分别表示外界对两辆小车施加的总冲量。

将两个等式相加：

\[
\begin{aligned}
\Delta\mathbf p_A+\Delta\mathbf p_B
={}&\mathbf I_{B\to A}
+\mathbf I_{A\to B}\\
&+\mathbf I_{\mathrm{ext},A}
+\mathbf I_{\mathrm{ext},B}.
\end{aligned}
\]

根据刚才得到的关系，前两个内力冲量相互抵消。

于是：

\[
\Delta\mathbf P
=\mathbf I_{\mathrm{ext},A}
+\mathbf I_{\mathrm{ext},B}.
\]

推广至由多个固定成员组成的经典质点系统，每一对内力冲量同样相互抵消。

最终得到：

### Theorem — Impulse–Momentum Theorem for a System

The change in the total momentum of a system equals the net external impulse acting on it.

\[
\boxed{\Delta\mathbf P=\mathbf I_{\mathrm{ext}}}.
\]

其中，\(\mathbf I_{\mathrm{ext}}\) 表示系统在所研究时间段内受到的所有外力冲量的矢量和。

这个结论非常有价值。

假设一个系统内部有一千个物体，每个物体都可能与其他物体发生复杂的相互作用。

如果我们只关心系统总动量的变化，那么甚至不需要知道这些内力究竟有多大。

所有内部相互作用的冲量，在计算总动量时都会成对消失。

我们只需要研究系统与外界之间发生了怎样的作用。

## Returning to the Ice

现在回到最开始冰面上的两个人。

假设你的质量为 60 kg，朋友的质量为 40 kg。

推开之前，两个人都保持静止。

假设在推开的过程中，你对朋友产生了一个方向向右、大小为 60 N·s 的冲量。

忽略水平方向的外力冲量。

那么朋友获得的动量为

\[
p_B=+60\ \mathrm{kg\cdot m/s}.
\]

根据牛顿第三定律，你获得的动量为

\[
p_A=-60\ \mathrm{kg\cdot m/s}.
\]

因此两个人的速度分别为

\[
v_A=\frac{-60}{60}=-1\ \mathrm{m/s},
\]

\[
v_B=\frac{60}{40}=1.5\ \mathrm{m/s}.
\]



![系统、内力与外冲量 · 图 2](/physics/figures/HS-PHY-07-04-02.svg)



两人的动量大小相同，但由于质量不同，速率并不相同。箭头表示动量。

尽管两个人都从静止变成了运动，系统的总动量却仍然为

\[
P=-60+60=0.
\]

你可能会想到一个问题：两个人都获得了动能，那么这些动能来自哪里？

它们来自人体内部化学能等形式能量的转化。

总动量没有增加，并不意味着系统的总动能也不能增加。

内力冲量之所以能够抵消，是因为作用力与反作用力经历相同的时间。

但内力所做的功不一定抵消，因为不同物体可以发生不同方向、不同大小的位移。

因此，动量与动能在系统内部遵循的是不同的变化规律。

## When Changing the Boundary Changes the Answer

现在想象你不再推朋友，而是推冰场旁一面固定的墙。

结果，你仍然会向后滑动。

如果只选择你作为研究对象，那么墙壁对你的作用力属于外力。

它产生了一个外冲量，使你的动量发生变化。

如果把你和墙壁都纳入系统，墙壁与地面之间的作用仍可能是外力。

只有进一步将与墙壁相连的地球纳入系统，才可以在忽略其他外部作用的条件下，用内部动量交换解释整个过程。

地球也会获得与人体动量变化相对应的反向动量，只是因为地球的质量极大，其速度变化极其微小。

这就是为什么我们通常察觉不到地球的运动变化。

所以，在分析物理问题时，扩大系统范围有时能够揭示原本看不到的规律。

但也不意味着系统越大越好。

研究范围扩大之后，可能出现更多未知物理量，反而使计算失去便利。

真正好的系统选择，是既能够简化问题，又能够保留我们关心的物理信息。

## Think Further — 地面会改变结论吗？

两个人原本静止在地面上，相互推开。

在推开的过程中，地面对两个人的水平摩擦冲量分别为向右 8 N·s 和向左 3 N·s。

如果将两个人作为系统，他们的总动量是否仍然为零？

取向右为正方向。

内部推力产生的冲量相互抵消，但外力的总冲量为

\[
I_{\mathrm{ext}}=8-3=5\ \mathrm{N\cdot s}.
\]

因此：

\[
P_f-P_i=5\ \mathrm{kg\cdot m/s}.
\]

由于初始总动量为零，所以

\[
\boxed{P_f=5\ \mathrm{kg\cdot m/s}}.
\]

两人最终的总动量方向向右。

这说明，仅仅知道两个物体之间具有相互作用力，并不足以判断总动量是否守恒。

我们必须先确定系统，再检查外冲量。

**物理学有时不需要解决系统内部的每一个细节。只要找到正确的研究边界，就能够从整体上理解复杂的运动。**
