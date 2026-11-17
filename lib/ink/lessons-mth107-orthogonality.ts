import {p,m,callout,proof,table,section as s} from './lesson-types';
import {linearLesson as L} from './mth107-authoring';
const t=String.raw;
export const linearOrthogonalityLessons=[
L('orthogonality','两段变化叠在一起，为什么有时会互相加强，有时却各算各的？在内积几何里，正交表示相互比较的交叉贡献恰好为零；它比“没有重复方向”要求更强。',[115,118],[
 s('definition','Zero interaction in the chosen inner product','正交先是一条等式','二维直角只是它的一种表现。',
  callout('Orthogonality',t`Vectors u,v in an inner product space are orthogonal, written $u\perp v$, if $\langle u,v\rangle=0$. Subsets U,W are orthogonal if every u∈U is orthogonal to every w∈W.`),
  p('共轭对称保证u⊥v与v⊥u等价。零向量与所有向量正交；但它没有方向，因此“夹角90度”的口头说法不能原样涵盖零向量。')),
 s('example','Orthogonality can occur between whole functions','没有画成箭头仍可正交','逐点乘积不必处处为零。',
  m(t`\langle1,x\rangle=\int_{-1}^1x\,dx=0.`),
  p('常数函数1与函数x在这份积分内积下正交。它们在很多点都同时非零，却因为正负贡献积分后抵消而整体正交。正交不等于“两个函数不重叠”，更不是逐点乘积恒为零。')),
 s('independent','Nonzero perpendicular vectors cannot duplicate a direction','正交为何比无关更强？','零向量例外必须留下。',
  proof('A nonzero orthogonal finite family is independent',t`Let $v_1,\ldots,v_k$ be pairwise orthogonal and nonzero.`, 'Show the family is linearly independent.',[
   {title:'Start with a zero combination',body:t`Suppose $\sum_i a_iv_i=0$. Taking inner product with vⱼ in the second slot gives $a_j\langle v_j,v_j\rangle=0$.`,why:'所有i≠j的交叉项因正交而消失。'},
   {title:'Use nonzero lengths',body:t`Since $\langle v_j,v_j\rangle>0$, every aⱼ=0.`,why:'非零条件允许除以自内积；零向量做不到。'}
  ],'Every finite zero relation is trivial.'),
  p('反向不成立：(1,0)与(1,1)无关，标准点积却为1。无关只排除线性冗余，正交额外规定几何关系。')),
 s('span','Checking generators checks a whole subspace','不必逐个检查无穷多对象','正交会沿线性组合传播。',
  p(t`若w与u₁,…,uₖ都正交，则对u=Σcⱼuⱼ，⟨w,u⟩=Σ共轭(cⱼ)⟨w,uⱼ⟩=0。因此w与它们的span正交。`),
  p('这里第二变量展开会带共轭，但零乘任何系数仍为零。检查“垂直整个子空间”时，生成族就够；不能只与子空间中某个随手选的向量比较。')),
 s('metric','Perpendicularity depends on how lengths are measured','度量改变，正交也会改变','不要把图上的角度当独立依据。',
  p('标准点积下(1,1)与(1,−1)正交；若改用x₁y₁+4x₂y₂，内积变为−3。代数上的无关性没有改变，几何上的正交性却改变了。'),
  p('在概率中，中心化随机变量的内积可取协方差；正交对应不相关。只有另加条件才可能推出独立，不能把向量的线性无关、随机独立与不相关混成一种概念。')),
 s('next','Orthogonality removes the cross-term in squared length','为什么它能简化近似问题？','展开一个平方就能看见价值。',
  m(t`\|u+v\|^2=\|u\|^2+\|v\|^2+2\operatorname{Re}\langle u,v\rangle.`),
  p('正交让最后一项完全消失。下一篇的勾股定理以及后面的最小二乘证明，都在使用这个“没有交叉项”的结构。'))
],['正交是相对于指定内积的零比较。','非零正交族必无关，但无关不保证正交。','与生成族全部正交即可与其span正交；零向量要单独留意。'],['pythagoras','orthonormal-family','orthogonal-complement'],14),

L('pythagoras','把一份误差拆成两个互相垂直的部分，总误差平方就可以分别记账。正交投影能证明自己“最好”，靠的并不是一张垂线图，而是这条无法被抵消的平方和。',[116,117],[
 s('expansion','The familiar right triangle is an algebraic identity','勾股定理不只属于三角形','先展开，再看哪个条件消去了什么。',
  m(t`\|u+v\|^2=\langle u+v,u+v\rangle=\|u\|^2+\|v\|^2+2\operatorname{Re}\langle u,v\rangle.`),
  p('交叉项来自⟨u,v⟩与⟨v,u⟩，两者互为共轭，相加得到实部的两倍。实空间中Re可以去掉。')),
 s('theorem','Perpendicular contributions add in squares','正式结论与适用范围','实、复内积空间都成立。',
  callout('Pythagorean theorem',t`If u⊥v, then $\|u+v\|^2=\|u\|^2+\|v\|^2$. More generally, for a finite pairwise orthogonal family $(v_j)$, $\|\sum_jv_j\|^2=\sum_j\|v_j\|^2$.`),
  proof('Pythagoras for a finite orthogonal sum','Let v₁,…,vₖ be pairwise orthogonal.',t`Compute $\|\sum_jv_j\|^2$.`,[
   {title:'Expand both slots',body:t`$\|\sum_jv_j\|^2=\sum_i\sum_j\langle v_i,v_j\rangle$.`,why:'有限和允许逐项展开，无需任何级数收敛假设。'},
   {title:'Remove all off-diagonal terms',body:t`Orthogonality leaves only $\sum_j\langle v_j,v_j\rangle=\sum_j\|v_j\|^2$.`,why:'i≠j的每一项都精确为零。'}
  ],'The squared size separates into nonnegative individual contributions.')),
 s('worked','A function example with no drawn right angle','函数也有勾股记账','使用同一份积分度量。',
  p(t`在[−1,1]的积分内积下，1与x正交。故||1+x||²=||1||²+||x||²=2+2/3=8/3。直接积分(1+x)²得到相同结果，线性项2x在对称区间积分为零。`),
  p('这里平方量是积分，不是函数在某一点的高度，也不是最大值。先确认“长度”的定义，熟悉的公式才有正确对象。')),
 s('converse','The converse changes between real and complex spaces','复空间不能从平方和反推正交','实部为零弱于复数本身为零。',
  p('实内积空间中，若两项勾股等式成立，则交叉项2⟨u,v⟩=0，故u⊥v。复空间里只能推出Re⟨u,v⟩=0。'),
  m(t`u=1,\quad v=i\quad\text{in }\mathbb C:\qquad |1+i|^2=2=|1|^2+|i|^2,\quad \langle1,i\rangle=-i\ne0.`),
  p('因此“等式成立当且仅当正交”需要加实空间条件；正向结论在复空间依旧没有问题。')),
 s('best','The nearest-point proof is one use of the same identity','为什么垂直误差无法用内部移动缩小？','把额外移动单独记一笔非负账。',
  p('若v=p+r，p在允许子空间U里，r⊥U，则对任意u∈U，v−u=r+(p−u)且两项正交。'),
  m(t`\|v-u\|^2=\|r\|^2+\|p-u\|^2\ge\|r\|^2.`),
  p('只有u=p时第二笔为零。最近性与唯一性同时出现；这里没有需要背诵的优化技巧，只是一份正交平方和。')),
 s('boundaries','Finite orthogonal sums do not justify infinite series','不要把有限展开默默变成无穷展开','无限和需要额外的收敛与空间条件。',
  p('对每个有限部分和可以用勾股定理，但要谈无限级数的总和，需要证明向量级数收敛，并明确极限是否仍在空间内。正交并不自动给予任意无穷组合的存在。'))
],['勾股定理来自正交消除全部交叉项。','复空间里的两项平方和等式仅保证内积实部为零，不能反推正交。','最近点证明把误差拆成固定垂直残差和额外非负平方量。'],['cauchy-schwarz','orthogonal-projection','orthogonal-decomposition'],14),

L('cauchy-schwarz','与一份模板的匹配值，能不能大到超过信号自身的大小？Cauchy–Schwarz给出一道硬上限：内积里的匹配程度，不可能超过双方长度的乘积。扣掉模板方向后，剩下的长度平方不能为负。',[119,120],[
 s('meaning','Separate scale from directional agreement','一个上界同时控制长度与匹配','相似度解释要先除去规模。',
  callout('Cauchy–Schwarz inequality',t`For all u,v in a real or complex inner product space, $|\langle u,v\rangle|\le\|u\|\|v\|$. Equality holds iff u,v are linearly dependent (including the zero cases).`),
  p('固定模板v以后，放大u会同时放大内积和长度，上界保持一致。归一化后|⟨u,v⟩|/(||u||||v||)≤1才是在去除尺度后比较方向；任一向量为零时这个比值无定义。')),
 s('residual','Subtract the part aligned with one direction','为什么会想到减去一个倍数？','选择使残差垂直的那个系数。',
  m(t`c=\frac{\langle u,v\rangle}{\|v\|^2},\qquad r=u-cv,\qquad \langle r,v\rangle=0\quad(v\ne0).`),
  p('u=cv+r分成模板方向与垂直残差。两部分平方量相加等于原平方量，因此模板方向不可能比整个对象拥有更多平方量。这就是不等式的核心。')),
 s('proof','A nonnegative residual proves the bound and equality case','完整证明只用一次勾股','先处理零，再合法地除以长度。',
  proof('Cauchy–Schwarz with the equality condition','Let u,v belong to an inner product space.',t`Prove $|\langle u,v\rangle|\le\|u\|\|v\|$ and characterise equality.`,[
   {title:'Separate the zero case',body:'If v=0, both sides are zero and the pair is dependent. Otherwise define c and r as in the previous section.',why:'避免除以零；含零的二元族本就线性相关。'},
   {title:'Apply Pythagoras to u=cv+r',body:t`$\|u\|^2=|c|^2\|v\|^2+\|r\|^2=|\langle u,v\rangle|^2/\|v\|^2+\|r\|^2$.`,why:'r⊥v，也正交于cv，范数齐次性处理系数。'},
   {title:'Drop only a nonnegative term',body:t`Since $\|r\|^2\ge0$, multiply by $\|v\|^2$ and take nonnegative square roots to obtain the inequality.`,why:'乘的量为正，方向不变。'},
   {title:'Trace equality',body:'Equality holds exactly when r=0, equivalently u=cv. Together with the zero case, this is precisely linear dependence.',why:'唯一放宽之处是丢掉残差平方；它为零才不会严格变小。'}
  ],'The bound and its exact equality case follow from the same decomposition.')),
 s('example','Equality means a shared line, not identical vectors','方向完全对齐可以相反或带相位','绝对值会隐藏方向的符号。',
  p(t`实向量u=(3,4)、v=(2,0)有|⟨u,v⟩|=6<10。若v=−2u，则绝对内积=2||u||²，达到等号，但两者方向相反。复空间里v=iu也达到等号。`),
  p('因此等号条件是线性相关，不是u=v，也不是一定同向。这个区别会在三角不等式的等号条件里变得重要。')),
 s('signals','The integral version compares whole signals','从坐标求和走到连续信号','同一个定理无需重新猜测。',
  m(t`\left|\int_{-1}^1 f(x)\overline{g(x)}\,dx\right|^2\le\left(\int_{-1}^1|f|^2\right)\left(\int_{-1}^1|g|^2\right).`),
  p('在连续函数空间里，两边都是已定义的内积量。等号要求两个函数作为空间中的对象线性相关，即一份是另一份的固定倍数；系数不能随着x变化。')),
 s('next','This bound makes angles and norm geometry possible','它支撑后面的几何定义','不是为了背一个孤立不等式。',
  p('实空间的归一化内积落在[−1,1]，才能用arccos定义角度；展开||u+v||²再限制交叉项，才能证明三角不等式。方向、距离与近似问题都由此连成同一份结构。'))
],['内积绝对值受双方长度乘积控制。','扣去一维投影，非负残差同时给出不等式和等号条件。','等号等价于线性相关，未必相等或同向。'],['angles','orthogonal-projection','norm'],17),

L('angles','走两段路的总路程，不会比起点到终点的直线距离更短。把“路段”换成抽象向量，三角不等式仍成立；内积让这份直觉有了不依赖图画的证明。',[120,122],[
 s('angle','An angle needs two nonzero real directions','归一化先消除长度差异','零向量没有夹角。',
  callout('Angle in a real inner product space',t`For nonzero u,v in a real inner product space, define $\theta\in[0,\pi]$ by $\cos\theta=\langle u,v\rangle/(\|u\|\|v\|)$. Cauchy–Schwarz ensures that the ratio lies in [−1,1].`),
  p('内积为正对应锐角，为零对应直角，为负对应钝角。非零同向向量角度0，反向角度π。分母非零与实空间条件是定义的一部分。')),
 s('example','A direction can stay fixed while its size changes','用一个数值读懂归一化','点积大小本身不能直接当角度。',
  p(t`对u=(1,1)、v=(1,0)，归一化内积为1/√2，故夹角π/4。将u放大100倍，点积也放大100倍，但归一化结果和夹角均不变。`),
  p('在复空间中，内积可以是i等非实数，不能直接塞进这个实数arccos定义。某些应用会另定义角度概念，但要明确采用哪一种。')),
 s('triangle','A detour cannot shorten the induced distance','实与复都成立的范数结论','证明使用内积实部的上界。',
  callout('Triangle inequality',t`For any u,v in a real or complex inner product space, $\|u+v\|\le\|u\|+\|v\|$.`),
  proof('Triangle inequality from Cauchy–Schwarz','Let u,v belong to an inner product space.',t`Prove $\|u+v\|\le\|u\|+\|v\|$.`,[
   {title:'Expand the squared norm',body:t`$\|u+v\|^2=\|u\|^2+\|v\|^2+2\operatorname{Re}\langle u,v\rangle$.`,why:'共轭交叉项相加成为实部的两倍。'},
   {title:'Bound the cross contribution',body:t`$\operatorname{Re}\langle u,v\rangle\le|\langle u,v\rangle|\le\|u\|\|v\|$.`,why:'先用复数实部不超过模，再用Cauchy–Schwarz。'},
   {title:'Recognise a square',body:t`Thus $\|u+v\|^2\le(\|u\|+\|v\|)^2$. Taking nonnegative square roots proves the claim.`,why:'两侧都非负，因此开方保序。'}
  ],'The induced size satisfies the final norm axiom.')),
 s('equality','Equality requires alignment without cancellation','为什么线性相关还不够？','两个放宽步骤必须同时取等。',
  p('若u、v均非零，三角不等式取等当且仅当它们为非负实倍数关系。Cauchy–Schwarz取等只给出相关；还需要内积为非负实数，排除反向和不同复相位。'),
  p(t`u=1、v=−1达到Cauchy–Schwarz等号，却有|u+v|=0<2。u=1、v=i也相关（在C上），但|1+i|=√2<2。`)),
 s('reverse','Small vector changes limit size changes','反三角不等式控制稳定性','同一结论从两边各用一次。',
  m(t`\big|\|u\|-\|v\|\big|\le\|u-v\|.`),
  p('由u=(u−v)+v得||u||−||v||≤||u−v||；交换u、v得到相反差的上界，合并即绝对值结论。测量误差若按该范数不超过ε，测得的大小与真实大小之差也不超过ε。')),
 s('cosine','The cosine law retains the missing cross-term','勾股是余弦定理的特殊情形','它们并不是三套互不相干的公式。',
  m(t`\|u-v\|^2=\|u\|^2+\|v\|^2-2\|u\|\|v\|\cos\theta\quad(\mathbb R,\ u,v\ne0).`),
  p('夹角为π/2时，交叉项为零，回到勾股；夹角为0时，相减抵消最多。三条几何规律都从同一次内积展开得到。'))
],['实空间非零向量可用归一化内积定义夹角。','三角不等式在实、复内积空间都成立，由Cauchy–Schwarz推出。','三角取等要求非负实倍数关系，单有线性相关不够。'],['orthonormal-family','orthogonal-decomposition','norm'],16)
];
