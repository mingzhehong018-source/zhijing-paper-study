import {p,m,callout,proof,table,section as s} from './lesson-types';
import {linearLesson as L} from './mth107-authoring';
const t=String.raw;
export const linearMetricFoundationLessons=[
L('dot-product','手里提着重物水平走路，为什么在理想力学模型里，向上的支撑力对水平位移做功为零？点积只统计力在位移方向上的贡献。它把“两个向量有多少同向成分”变成一个数。',[108,109],[
 s('work','Only the contribution along the displacement counts','先看一个方向上的贡献','物理动机需要明确的理想模型。',
  p('对恒定力F与位移d，机械功为F·d。竖直力与水平位移垂直，所以这份力的机械功为零；这不表示人体不消耗能量。人体生理消耗和这个机械量不是同一个概念。'),
  p('如果力斜着作用，沿位移的分量贡献功，垂直分量不贡献。数学上，点积把方向对齐与各自尺度一起记录；负值表示沿相反方向贡献。')),
 s('definition','A scalar built from matching coordinates','点积输出一个数','先固定实数坐标与欧氏度量。',
  callout('Real dot product',t`For $u,v\in\mathbb R^n$, define $u\cdot v=\sum_{j=1}^n u_jv_j$. The Euclidean norm is $\|u\|=\sqrt{u\cdot u}$. The dot product is symmetric, bilinear and positive definite.`),
  p('对应项相乘再相加，结果是标量，不是一个逐项相乘后的向量。正定说的是u·u≥0，且只有u=0时为零，不是说任意u·v都为正。')),
 s('example','Read signs, lengths and aligned components','一组数字看清三个角色','点积不是未经归一化的相似度。',
  m(t`u=(3,4),\quad v=(2,0),\quad u\cdot v=6,\quad \|u\|=5,\quad \|v\|=2.`),
  p('u在横轴上的有向分量是3，v的长度是2，所以点积为3×2。把v换成(−2,0)，结果为−6；换成(0,0)，则为0，但零向量没有可供定义夹角的方向。'),
  p('u·u=25而不是5，因此点积本身不是长度。放大任意一方也会放大点积，比较纯方向时需再除以双方长度。')),
 s('positive','Why does zero self-product force the zero vector?','平方和不能相互抵消','这是实数正性的作用。',
  proof('Positive definiteness of the real dot product',t`Let $u=(u_1,\ldots,u_n)\in\mathbb R^n$.`,'Show u·u≥0, with equality iff u=0.',[
   {title:'Write the self-product as a sum of squares',body:t`$u\cdot u=\sum_j u_j^2\ge0$.`,why:'每一项实数平方都非负。'},
   {title:'Analyse equality term by term',body:'If the sum is zero, no term can be positive; hence every uⱼ²=0 and every uⱼ=0. Conversely the zero vector has zero self-product.',why:'非负项之间不可能靠正负抵消得到零。'}
  ],'The formula detects precisely the zero vector.')),
 s('coordinates','The coordinate formula carries a hidden choice of geometry','换坐标时不能丢掉度量','任意基下的坐标未必能直接逐项相乘。',
  p('在实平面取b₁=(1,0)、b₂=(1,1)。b₁的坐标是(1,0)，b₂的坐标是(0,1)，两列坐标逐项相乘得0，但实际b₁·b₂=1。任意基的坐标轴不一定垂直，也不一定单位长。'),
  p('标准正交基允许原封不动地使用坐标点积；一般基则需要同时记录基之间的内积。不能因为写出了两个数字列，就默认它们对应标准欧氏坐标。')),
 s('next','The same mechanism can measure functions','从箭头走向抽象对象','可叠加的对象也可以配上比较规则。',
  p('把连续函数f、g的逐点乘积积分，也能形成一种内积；把不同坐标赋予正权重，则改变各方向的尺度。这些都保留“组合可以展开、自己与自己比较得到非负量”的骨架。'),
  p('复数中直接使用平方和却会失败：1²+i²=0，而(1,i)不是零。下一篇会解释为什么必须引入共轭。'))
],['实点积把对应坐标的乘积加总，输出标量。','u·u测长度平方；u·v的正负还反映方向关系。','坐标公式依赖度量，任意基坐标不能直接冒充标准正交坐标。'],['complex-inner-product','inner-product','orthogonality'],14),

L('complex-inner-product','用复数描述振动时，乘上i只改变相位，不该把一个非零信号的长度变成零。但若照搬实数平方和，(1,i)的“长度平方”恰好为零。共轭修复的正是这个问题。',[109,111],[
 s('failure','A nonzero vector must not acquire zero length','普通平方会出现虚假的抵消','先让旧公式暴露问题。',
  m(t`1^2+i^2=0,\qquad 1\overline1+i\overline i=1+i(-i)=2.`),
  p('复数平方可以为负数或非实数，不能直接承担非负长度平方。z乘自己的共轭等于|z|²；于是每个坐标重新贡献一个非负实数。')),
 s('definition','Conjugate the second input in this course','本课程第一变量线性','另一种约定也常见，公式必须成套使用。',
  callout('Standard complex inner product',t`For $u,v\in\mathbb C^n$, $\langle u,v\rangle=\sum_j u_j\overline{v_j}$. It is linear in u, conjugate-linear in v, and $\langle u,v\rangle=\overline{\langle v,u\rangle}$.`),
  m(t`\langle au+bw,v\rangle=a\langle u,v\rangle+b\langle w,v\rangle,\qquad \langle u,av\rangle=\overline a\langle u,v\rangle.`),
  p('很多软件和教材把第二变量定义为线性。那不是错误，但交换约定后，投影系数与矩阵表达也要相应交换。本站统一跟随讲义。')),
 s('worked','Order changes a complex value by conjugation','两边顺序不一定相等','不要在展开中悄悄漏掉共轭。',
  p(t`取u=(1,i)、v=(1,1)。有⟨u,v⟩=1+i，而⟨v,u⟩=1−i。u的长度为√2。另有⟨iu,v⟩=i(1+i)=−1+i，但⟨u,iv⟩=−i(1+i)=1−i。`),
  p('乘在第一个输入上的i直接提出；乘在第二个输入上的i要变成−i。这份区别会决定后面“减掉多少个方向”是否真的留下垂直残差。')),
 s('positivity','Conjugation makes every self-product real and positive','为何这个修复有效？','验证零长度的唯一性。',
  proof('Positive definiteness over complex coordinates',t`Let $u\in\mathbb C^n$.`,'Show the conjugated formula gives a nonnegative real self-product.',[
   {title:'Reduce each coordinate to a modulus square',body:t`Writing $u_j=a_j+ib_j$ gives $u_j\overline{u_j}=a_j^2+b_j^2=|u_j|^2$.`,why:'共轭改变虚部符号，乘法中的虚部相消。'},
   {title:'Sum nonnegative real terms',body:t`$\langle u,u\rangle=\sum_j|u_j|^2\ge0$, and equality forces all aⱼ,bⱼ to vanish.`,why:'只有每个复数坐标都为零，整份长度平方才为零。'}
  ],'The induced norm is a genuine nonnegative size.')),
 s('phase','Phase changes preserve length but can change an inner product','相位与长度可以分开','保长度不表示每个比较值都不变。',
  m(t`\|au\|=|a|\|u\|,\qquad \langle au,av\rangle=|a|^2\langle u,v\rangle.`),
  p('当|a|=1时，给两个输入同时乘同一相位会保住内积。只给一方乘相位，一般改变内积的复相位；相应的长度仍不变。'),
  p('这是一份代数结论，不需要把每个复向量都想成真实空间中的箭头夹角。实数角度公式不能直接代入一个非实内积。')),
 s('projection','The convention fixes the projection coefficient','先把一个系数算对','单位方向上的残差必须内积为零。',
  p(t`若⟨e,e⟩=1，要令u−ce与e正交，计算⟨u−ce,e⟩=⟨u,e⟩−c。因此c=⟨u,e⟩。若误写成⟨e,u⟩，复数情形一般无法消掉残差。`),
  p(t`例如C中取e=1、u=i，正确系数是i。用⟨1,i⟩=−i会留下2i，并不正交于1。这个一维例子足以检查整套约定。`))
],['共轭使自身内积成为非负实数平方和。','本课程第一变量线性，第二变量共轭线性。','单位向量上的投影系数为⟨u,e⟩，不能在复数中随意交换顺序。'],['inner-product','orthonormal-basis','adjoint'],15),

L('inner-product','两组数据算不算接近，取决于你把哪些差异看得更重。同一张平面可以有不同的距离与垂直关系；内积是在已有线性结构上，明确加上一套可展开、可比较的几何。',[111,113],[
 s('choice','Geometry is extra structure on a vector space','加法没有规定什么叫垂直','同一组对象可以配上不同的尺度。',
  p('向量空间只规定如何叠加与缩放，不自带长度和角度。在R²上，标准点积把两个坐标同等对待；加权规则x₁y₁+4x₂y₂则把第二方向的同样位移测得更长。选择度量要先说明研究对象和单位。')),
 s('axioms','Three linked requirements define an inner product','不是任意打分函数','以下约定同时适用于实数与复数。',
  callout('Inner product',t`Let F be R or C. An inner product on an F-vector space V is a map $\langle\cdot,\cdot\rangle:V\times V\to F$ that is linear in the first variable, conjugate symmetric, and positive definite: $\langle v,v\rangle\in\mathbb R_{\ge0}$ with equality iff v=0.`),
  p('实数共轭不改变数，故对称性与第一变量线性推出第二变量线性。仅有双线性并不保证对称；仅有共轭双线性也不等于已经满足共轭对称与正定。')),
 s('weights','Positive weights change perpendicularity','同一对向量可以换一种几何关系','有数值例子才能看清结构的改变。',
  p(t`在R²定义⟨x,y⟩=x₁y₁+4x₂y₂。u=(2,1)、v=(2,−1)的标准点积为3，加权内积却为4−4=0。它们在新度量下正交。`),
  p('权重为正保证自内积为零只能是零向量。若把第二权重改成0，(0,1)会有零长度；改成−1，(0,1)会有负的自内积。两者都不能构成这里的内积。')),
 s('functions','Functions can also carry a geometry','连续函数的不同也能测量','函数空间上的正定需要一个理由。',
  m(t`\langle f,g\rangle=\int_{-1}^1 f(x)\overline{g(x)}\,dx,\qquad f,g\in C([-1,1],\mathbb F).`),
  proof('Definiteness of the integral inner product','Let f be continuous on [−1,1].',t`If $\int_{-1}^1|f(x)|^2\,dx=0$, show f=0.`,[
   {title:'Assume there is a nonzero value',body:'If |f(x₀)|>0, continuity gives an interval of positive length inside [−1,1] on which |f| stays above a positive constant.',why:'端点也有单侧区间；连续性把一个非零点扩展成一小段非零贡献。'},
   {title:'Contradict the zero integral',body:'The integral of |f|² over that interval is strictly positive, contradicting the assumed zero integral.',why:'非负积分不会被别处抵消。'}
  ],'The continuous function must vanish identically.'),
  p('若允许任意逐点函数，一个只在单点非零的函数可有零积分，却不等于零函数。需要改变函数类或按几乎处处相等取等价类；不能原样套用正定证明。')),
 s('zero','The axioms force zero comparisons and second-variable rules','定义能推出什么？','不需要再额外规定零内积。',
  m(t`\langle0,v\rangle=0,\quad \langle v,0\rangle=0,\quad \langle u,av+bw\rangle=\overline a\langle u,v\rangle+\overline b\langle u,w\rangle.`),
  p('第一式用第一变量的0倍缩放；第二式用共轭对称；第三式先交换到第一变量展开，再共轭回来。每一项规则都从已选约定推得，不能把共轭当装饰符号。')),
 s('structure','Keep linear structure and metric structure separate','线性同构不自动保几何','接下来每个结论都依赖已经选好的内积。',
  p('可逆线性变换可以把圆拉成椭圆，保留线性组合却改变长度角度。只有额外保内积的变换才保住这套几何。正交、范数、正交补和最近点都必须相对于明确的内积来谈。'))
],['内积是附加于向量空间的几何结构，不由线性运算唯一决定。','检验需同时落实线性、共轭对称和正定。','函数积分能给出内积，但正定依赖函数类或所用等价关系。'],['norm','orthogonality','orthogonal-matrix'],16),

L('norm','从A到B有多远，可以转化成“从零出发，走完B−A这份变化有多大”。范数把对象的大小变成距离；内积诱导的范数，还让这种大小遵守一套特别强的几何规律。',[113,114],[
 s('difference','Measure a separation by translating it to zero','大小与距离是两种不同输入','一个向量测大小，两个向量先作差。',
  callout('Induced norm and distance',t`In a real or complex inner product space, define $\|v\|=\sqrt{\langle v,v\rangle}$ and $d(u,v)=\|u-v\|$. A norm satisfies positivity/definiteness, $\|av\|=|a|\|v\|$, and the triangle inequality.`),
  p('||u||比较u与原点，d(u,v)比较u与v。u与v可以同样大却相距很远，例如实线上1和−1长度相同、距离为2。')),
 s('worked','A metric changes what counts as a short error','同样的差在不同度量下大小不同','先确认使用哪份内积。',
  p(t`标准实平面中||(3,4)||=5。若内积为x₁y₁+4x₂y₂，同一向量的长度改成√73。相应地，第二坐标误差1的代价等于第一坐标误差2的代价。`),
  p('这不是把坐标记录改写一下就自然发生，而是实际改变了度量。数据坐标有不同单位时，直接用未缩放的欧氏距离也隐含了一种权重选择。')),
 s('homogeneous','Why does scaling multiply length by a modulus?','负号与相位不会产生负长度','复数缩放也有统一公式。',
  proof('Absolute homogeneity of the induced norm','Let a∈F and v∈V.',t`Prove $\|av\|=|a|\|v\|$.`,[
   {title:'Use both scalar rules',body:t`$\|av\|^2=\langle av,av\rangle=a\overline a\langle v,v\rangle=|a|^2\|v\|^2$.`,why:'两个变量各提出一次系数，第二次要共轭。'},
   {title:'Take the nonnegative square root',body:t`Both norms are nonnegative, so $\|av\|=|a|\|v\|$.`,why:'正平方根消除了a为负或为复数时的符号歧义。'}
  ],'The length scales with the magnitude of the scalar.')),
 s('triangle','Why the induced size is really a norm','三角不等式还需要证明','不要从定义平方根就跳过关键条件。',
  p('正定给出长度非负且仅零向量长度为零；上面的证明给出缩放规律。剩下的三角不等式将在Cauchy–Schwarz之后由展开||u+v||²证明。这里的“范数”资格并非仅靠取平方根自动成立。'),
  p('由三角不等式还能得到反三角不等式：| ||u||−||v|| |≤||u−v||。它说对象改变很少时，大小不可能突变得更多。')),
 s('parallelogram','Inner-product norms have an extra fingerprint','不是每种范数都来自内积','平行四边形恒等式提供一个检验。',
  m(t`\|u+v\|^2+\|u-v\|^2=2\|u\|^2+2\|v\|^2.`),
  p('把两项展开，相反符号的交叉项正好相消。||x||₁=Σ|xⱼ|也是范数，但在R²取u=(1,0)、v=(0,1)，左边为4+4=8，右边为4。因此该范数不能由某个内积诱导。')),
 s('distance','A norm gives translation-invariant distance','坐标原点移动不改变间隔','距离公理由范数性质逐条传来。',
  p('d(u,v)≥0，等于0当且仅当u=v；交换两点得到v−u=−(u−v)，长度不变；u−w=(u−v)+(v−w)给出距离三角不等式。'),
  m(t`d(u+a,v+a)=\|(u+a)-(v+a)\|=d(u,v).`),
  p('对连续函数，积分内积诱导的长度测整体平方量；它一般不等于最大幅度。不同的范数回答不同的“误差有多大”。'))
],['内积诱导大小||v||，作差后诱导距离d(u,v)。','复数缩放以模长改变范数，三角不等式由Cauchy–Schwarz保证。','内积范数满足平行四边形恒等式，普通范数未必满足。'],['cauchy-schwarz','angles','pythagoras'],15)
];
