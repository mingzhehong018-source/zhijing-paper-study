import {p,m,callout,table,proof,visual,section,type DeepLesson} from './lesson-types';
const t=String.raw;
export const linearLessons:DeepLesson[]=[
{id:'la-basis',lead:'同一支箭头完全没动，为什么坐标能从(3,2)变成(5/2,1/2)？坐标不是向量自身的名字，而是你选择哪几种方向来描述它。',minutes:24,sourcePages:[48,50],sourceRefs:['Definition 2.4.18; Remarks 2.4.19–20; Examples 2.4.21–23 · printed p.48','Lemma 2.4.26; Corollary 2.4.27 · printed p.49','Definition 2.4.28; Theorem 2.4.30 · printed p.50','Teaching example: fixed vector (3,2), rotated orthonormal coordinates and a dependent frame; original explanations and proofs'],sections:[
section('same-vector','The vector stays; the description changes','向量没动，描述方式变了','先固定对象，再改变用于拼出它的方向。',
p('在平面里固定v=(3,2)。若方向取e₁=(1,0)、e₂=(0,1)，你会说“沿第一方向走3份，再沿第二方向走2份”。若改用b₁=(1,1)、b₂=(1,−1)，同一个终点却变成另一份配方：'),
m(t`v=(3,2)=3e_1+2e_2=\frac52b_1+\frac12b_2.`),
p('变的是两种方向各用多少，没变的是合成后的向量。你可以把它理解为换了一套地面上的方向标记，而没有搬动地点。要让这种描述可靠，两件事都不能少：所有目标都拼得出，而且每个目标的配方唯一。'),
p('下面用长度为1的旋转基演示同一原则；开头那组长度为√2的基，将在后面的具体计算中求出(5/2,1/2)。'),visual('linear-basis')),
section('definition','A basis guarantees existence and uniqueness','基同时解决能表达与不含糊','生成负责存在，线性无关负责唯一。',
callout('Basis',t`Let V be a vector space over a fixed field $\mathbb F$. A basis is a family of vectors that is both spanning and linearly independent. For a finite ordered basis $\mathcal B=(b_1,\ldots,b_n)$, every $v\in V$ has a unique expression $v=\sum_{i=1}^n c_ib_i$.`),
table(['Condition','What it provides','What it does not alone provide'],[['Spanning','Every target has a representation','The coefficients may not be unique'],['Linear independence','Representations, when they exist, are unique','Some targets may be unreachable'],['Both','Every target has exactly one representation','The basis itself need not be unique']]),
p('讲义把基定义为family。有限基有顺序，交换两个基向量会交换坐标分量。必须同时固定空间V与标量域；不能只给一串向量就判断它是不是基。')),
section('why-unique','Why two different recipes would reveal redundancy','两份配方为什么暴露冗余','把同一个目标的两份表示相减，问题就回到零。',
proof('A finite basis is equivalent to unique representation',t`Let $\mathcal B=(b_1,\ldots,b_n)$ be a finite family in a vector space V over $\mathbb F$.`,'Prove that B is a basis iff every vector in V has exactly one coefficient tuple in B.',[
{title:'Spanning supplies a representation',body:t`If B is a basis, its span is V. Thus for every $v\in V$ at least one tuple $(c_1,\ldots,c_n)$ satisfies $v=\sum c_ib_i$.`,why:'这里仅使用生成性，暂时没有得到唯一。'},
{title:'Subtract two representations',body:t`If $v=\sum c_ib_i=\sum d_ib_i$, then $0=\sum(c_i-d_i)b_i$. Independence gives $c_i-d_i=0$ for every i.`,why:'差系数描述一条抵消成零的关系；独立性排除了非零关系。'},
{title:'Recover spanning in the reverse direction',body:'Suppose every vector has a unique coefficient tuple. Existence for all v says precisely that B spans V.',why:'反向也要分别恢复定义里的两个要求。'},
{title:'Recover independence from the zero vector',body:t`The zero tuple represents $0_V$. If $\sum a_ib_i=0_V$, uniqueness of the representation of $0_V$ forces every $a_i=0$.`,why:'零向量已经有一份全零配方，其他配方只能与它相同。'}
], 'The family spans V and is independent exactly when every vector has a unique representation.')),
section('worked-coordinates','Solve once for every vector in the plane','不只代一个点，验证整张坐标系统','求出一般系数，才能保证每个目标都能进入。',
p('对于b₁=(1,1)、b₂=(1,−1)，任取目标v=(x,y)，要找c₁b₁+c₂b₂=v，就要同时满足c₁+c₂=x与c₁−c₂=y。'),
m(t`c_1=\frac{x+y}{2},\qquad c_2=\frac{x-y}{2},\qquad [v]_{\mathcal B}=\begin{pmatrix}(x+y)/2\\(x-y)/2\end{pmatrix}.`),
p('任意x、y都有这份系数，说明能够生成整个实平面；两个方程又把系数唯一确定。取x=3、y=2，就得到开头的(5/2,1/2)。'),
p('注意这组基不是标准正交基：两个方向虽正交，长度却都是√2。直接把内积当坐标，会额外差一份长度因子。普通基的坐标应由组合关系求出；只有标准正交基才可直接用内积读系数。')),
section('failed-frames','A pair of arrows can still fail to be a basis','两支箭头，不代表两个独立方向','分别看生成失败与唯一性失败。',
p('若取b₁=(1,0)、b₂=(2,0)，所有组合都留在横轴，v=(3,2)根本无法到达；同一族连整个R²的生成性都没有。对横轴上的目标，配方又会重复：'),
m(t`(4,0)=4(1,0)+0(2,0)=0(1,0)+2(2,0).`),
p('若反过来在R²取(e₁,e₂,e₁+e₂)，每个目标都能表达，却存在第三向量等于前两者之和的冗余。生成不意味着是基，向量个数多也不意味着信息更多。')),
section('boundaries','The field, the order and the zero space matter','三个容易被省掉的条件','基依赖标量域；坐标依赖顺序；零维也要纳入。',
p('把C看成C上的空间，(1)就是基，因为每个复数都可当作系数。把C看成R上的空间，必须用(1,i)才能唯一表示a+bi。对象集合相同，允许系数不同，维数就不同。'),
p('对零空间{0}，空族是基：空组合只有零向量，且没有非零线性关系。族(0)却不是基，因为1·0=0已经提供非零系数关系。这里也符合MTH107取自然数包含0的约定。'),
p('二维图帮助理解坐标，但“向量”可以是矩阵、多项式或函数。一般线性空间里的基描述有限线性组合，不自动意味着可以做无限级数展开。')),
section('connections','Coordinates make transformations computable','从描述对象，走到记录变换','换基不改变算子本身，但会改变它的矩阵。',
p('一旦输入与输出都选了基，线性映射就可通过各输入基方向的去向确定。矩阵的每一列保存一个基向量变换后的输出坐标。换基会改写这些数字，后续相似矩阵正是在比较不同坐标下的同一个算子。'),
p('带着这份主线继续：Span问能到哪里，Independence问有没有冗余，Basis把存在与唯一合起来，Coordinates把配方写成可以计算的列向量。'))
],takeaways:['基不是向量的唯一名单，而是一套生成全部目标且无冗余的描述系统。','同一向量可以有不同坐标；坐标必须连同有序基一起读。','生成保证表示存在，线性无关保证表示唯一。','判断基要固定空间与标量域；零空间的基是空族。'],connections:[{id:'la-span',reason:'把表示的存在性单独拆开。'},{id:'la-independence',reason:'用零关系检查唯一性。'},{id:'la-change-basis',reason:'在不同坐标系统之间翻译。'}]},
{id:'la-kernel',lead:'两组数据完全不同，保存下来的结果却一模一样。到底丢掉了什么？对线性规则，只需找到所有会被送到零的变化，就能描述全部无法区分的输入。',minutes:25,sourcePages:[68,73],sourceRefs:['Definition 3.1.26; Lemma 3.1.27 · printed p.68','Theorem 3.1.29; Examples 3.1.31–32 · printed p.69','Example 3.1.33; rank-nullity discussion · printed pp.70–72','Application to linear systems · printed p.73','Teaching example T(x,y)=x+y and an added independent measurement; fibre and collision explanations'],sections:[
section('one-record','One recorded total can hide many different inputs','只剩总和时，哪些变化再也看不出来？','先固定保存规则，再看输入可以怎样移动。',
p('两人记录为(2,3)，总和是5；改成(3,2)，总和仍是5。如果你只保存总和，就无法知道这两项各是多少。更一般地，一项加s、另一项减s，记录永远不变。'),
m(t`T:\mathbb R^2\to\mathbb R,\quad T(x,y)=x+y,\qquad T\big((2,3)+s(1,-1)\big)=5.`),
p('每一种变化s(1,−1)本身都会被T送到零。Kernel先把这些“看不见的变化”收集起来，再用它们描述为什么不同原始输入会合并。这里谈的是理想线性记录，不能从一个保留结果唯一猜回已经丢掉的分量。'),visual('linear-kernel')),
section('definition','The kernel lives in the input space','核位于输入空间','找的是哪些输入被送到输出的零向量。',
callout('Kernel / null space',t`Let $T:V\to W$ be a linear map over $\mathbb F$. Its kernel is $\ker T=\{v\in V:T(v)=0_W\}$. The kernel is a subspace of V; it always contains $0_V$.`),
p('本例T(x,y)=x+y，条件T(x,y)=0等价于y=−x，所以ker T=span{(1,−1)}。核不是只含“一个消失点”，而是整条允许的抵消方向。'),
table(['Object','Where it lives','What it records'],[['Kernel','Input space V','Inputs sent to zero, hence invisible changes'],['Image','Output space W','Outputs actually reached'],['Fibre over b','Input space V','All inputs with output b']]),
p('核一般不等于空集。即使没有非零方向消失，它也至少包含零向量；表示没有信息合并时，应写ker T={0}。')),
section('subspace-proof','Why invisible changes form a subspace','消失方向为什么仍保持线性？','线性保证两种消失变化叠加后仍消失。',
proof('The kernel is a subspace',t`Let $T:V\to W$ be linear.`,'Prove that ker T is a subspace of V.',[
{title:'Keep the zero vector',body:t`Linearity gives $T(0_V)=0_W$, so $0_V\in\ker T$.`,why:'先保证非空，不能只证明一个可能真空成立的封闭条件。'},
{title:'Combine arbitrary kernel vectors',body:t`Take $u,v\in\ker T$ and $a\in\mathbb F$. Then $T(au+v)=aT(u)+T(v)=a0_W+0_W=0_W$.`,why:'对任意系数与两向量同时验证线性组合封闭。'},
{title:'Apply the subspace criterion',body:t`Thus $au+v\in\ker T$ for every allowed u,v,a. Together with the zero vector, this is the subspace test.`,why:'结果仍在同一个输入空间中，继承V的运算。'}
], 'The kernel is a linear subspace of the domain.')),
section('collisions','Every collision is a kernel difference','全部碰撞都能搬回零点','线性把两个来源的比较，变成一个差是否消失。',
m(t`T(u)=T(v)\iff T(u-v)=0_W\iff u-v\in\ker T.`),
proof('Injectivity is equivalent to a trivial kernel',t`T:V\to W is linear, and $T(0_V)=0_W$.`,'Prove that T is injective iff ker T={0}.',[
{title:'Injectivity leaves only zero',body:t`If T is injective and $v\in\ker T$, then $T(v)=0_W=T(0_V)$, hence $v=0_V$. As zero is already in the kernel, $\ker T=\{0_V\}$.`,why:'把任意核成员与已知的零输入比较，使用单射。'},
{title:'A trivial kernel prevents every collision',body:t`Conversely, suppose $\ker T=\{0_V\}$ and $T(u)=T(v)$. By linearity $T(u-v)=0_W$, so $u-v=0_V$ and $u=v$.`,why:'差属于核，核只有零，来源就只能相同。'}
], 'All input collisions disappear exactly when the kernel has no nonzero vector.'),
p('因此不是只检查零附近的样本，而是用线性把每个位置的碰撞统一翻译到零。撤去线性，这种压缩检查就不成立。')),
section('fibres','One solution plus every invisible change','一个特解，加上全部自由变化','已知一个来源，就能写出同一输出的所有来源。',
proof('Describe a nonempty fibre',t`Let T be linear and suppose $T(v_0)=b$.` ,t`Show $T^{-1}(\{b\})=v_0+\ker T$.`,[
{title:'Every solution differs by a kernel vector',body:t`If $T(v)=b=T(v_0)$, then $T(v-v_0)=0_W$, so $v=v_0+k$ for some $k\in\ker T$.`,why:'从同一输出推出差消失，覆盖任意可能解。'},
{title:'Every kernel shift remains a solution',body:t`For $k\in\ker T$, $T(v_0+k)=T(v_0)+T(k)=b$. Thus every vector in $v_0+\ker T$ belongs to the fibre.`,why:'反向验证所有生成的候选都合法，而不是只写出一种猜测。'}
], 'Both inclusions give the claimed affine description of all solutions.'),
p('本例总和5的全部来源是(2,3)+s(1,−1)。它是一条平移后的直线，不经过原点，因此这个非零输出的纤维不是子空间。核则是输出0的那条直线。若b不在像里，纤维为空，不能先找一个并不存在的v₀。')),
section('limits-of-the-idea','What the criterion does not say','核能说明什么，不能说明什么','单射、满射与规则本身的改变，分别检查。',
p('在互动图里加入差值，改用S(x,y)=(x+y,x−y)。总和与差值一起可恢复x与y，所以新规则的核只有(0,0)。这并没有修复旧记录，而是保存了原先丢掉的新信息。'),
p('核只有零不保证满射。例如T:R→R²，T(x)=(x,0)，是单射却到不了纵轴上的(0,1)。若两端同为相同有限维度，才可再借Rank–nullity把单射与满射联系起来。'),
p(t`若函数根本不线性，$f^{-1}(\{0\})=\{0\}$也不保证单射：$f(x)=x^2$满足这一条件，却有f(1)=f(−1)。线性是碰撞等价式的关键假设。`)),
section('freedom','Lost directions explain the freedom in a system','核把解的自由度变成可见方向','接到维数与方程组，而不把输出维数当成全部信息。',
p('在有限维里，Rank–nullity把输入方向分成核的维数与像的维数。对一致线性系统Ax=b，核越大，解集可沿不改变结果的方向移动的自由度越多。'),
p('零映射把全部V送到零，因此核是V；恒等映射只把零送到零，因此核是{0}。这两端帮助你检查计算有没有把核、像与陪域颠倒。'))
],takeaways:['核收集输入空间里被线性映射送到零的全部方向。','同一输出等价于输入之差落在核中；这一步依赖线性。','单射等价于核只有零，不单独保证满射。','若Tv₀=b，全部解为v₀+ker T；核给出不改变结果的自由变化。'],connections:[{id:'la-image',reason:'与核一起区分被抹掉的输入和保留的输出。'},{id:'la-rank-nullity',reason:'把方向损失转成维数等式。'},{id:'la-linear-systems',reason:'用一个特解和齐次核描述全部解。'}]},
{id:'la-orthogonal-projection',lead:'目标不在允许的直线上，你必须选一个替代结果。为什么垂直落下的位置恰好最近，而且是唯一最近？正交投影把“保留多少”变成一份可以证明的最佳近似。',minutes:27,sourcePages:[127,144],sourceRefs:['Definition 4.3.13; Theorem 4.3.18; Corollary 4.3.19 · printed pp.127–129','Definition 4.3.24; Remark 4.3.25 · printed p.130','Examples 4.3.26–27; Proposition 4.3.29 · printed p.131','Closest-point interpretation connects to minimisation in section 4.4.3, printed pp.140–144','Teaching example v=(3,2), U=span{(1,0)}; direct residual and Pythagorean proofs'],sections:[
section('closest','Which reachable point should replace the target?','只能选直线上的点，怎样损失最少？','固定目标与允许集合，再比较替代结果的距离。',
p('目标v=(3,2)，允许结果只能落在横轴U={(t,0):t∈R}。选(1,0)可以，选(5,0)也可以，但它们都比(3,0)更远。图上看起来是垂足最短；真正值得理解的是：为什么任何其他候选都只能增加一份非负误差？'),
visual('linear-projection'),
p('这里“最近”依赖我们采用的内积及其距离，不是所有压缩规则都自动最优。接下来用残差垂直U的条件，把一张二维图推广到一般实或复内积空间。')),
section('definition','Keep the component in U; leave an orthogonal residual','保留内部部分，留下正交残差','有限维子空间保证这样的分解存在。',
callout('Orthogonal projection',t`Let V be an inner product space over $\mathbb F\in\{\mathbb R,\mathbb C\}$, with the inner product linear in its first variable. For a finite-dimensional subspace U, every v has a unique decomposition $v=p+r$ with $p\in U$ and $r\in U^\perp$. Define $P_Uv=p$.`),
p('p负责留在允许子空间里，r=v−p则与其中每个方向正交。只写“r与某一支箭头垂直”通常不够；若已给定U的一组基，才可以通过检查全部基方向来覆盖整个U。'),
p('有限维U可由Gram–Schmidt取得标准正交基。为看清投影本身的机制，下面先给定这样一组基来完成构造；基的构造过程在对应节点单独展开。')),
section('construction','Build p from an orthonormal basis','怎样从坐标直接构造投影？','第一变量线性决定系数写在哪一侧。',
proof('The formula has an orthogonal residual',t`Let $(e_1,\ldots,e_k)$ be an orthonormal basis of U. Set $p=\sum_{i=1}^k\langle v,e_i\rangle e_i$.`,'Show p lies in U and v−p is orthogonal to all of U.',[
{title:'The candidate is reachable',body:'The vector p is a linear combination of a basis of U, so p belongs to U.',why:'先验证候选在允许集合中。'},
{title:'Cancel every basis component of the residual',body:t`For every j, $\langle v-p,e_j\rangle=\langle v,e_j\rangle-\sum_i\langle v,e_i\rangle\langle e_i,e_j\rangle=0$.`,why:'标准正交性让求和只留下第j项，恰好抵消。'},
{title:'Extend orthogonality to every allowed direction',body:t`If $u=\sum_j a_je_j\in U$, conjugate-linearity in the second variable gives $\langle v-p,u\rangle=\sum_j\overline{a_j}\langle v-p,e_j\rangle=0$.`,why:'复数域中不能漏掉第二变量系数的共轭；每个基方向为零才推出全部U为零。'},
{title:'Check uniqueness of the decomposition',body:t`If also $v=q+s$ with $q\in U$ and $s\in U^\perp$, then $p-q=s-r\in U\cap U^\perp=\{0\}$. Hence $p=q$.`,why:'同时属于U并垂直U的向量，只能由正定性推出为零。'}
], 'The formula defines the unique projection independently of which orthonormal basis was used.'),
m(t`P_Uv=\sum_{i=1}^k\langle v,e_i\rangle e_i.\qquad U=\operatorname{span}\{u\},\ u\ne0:\quad P_Uv=\frac{\langle v,u\rangle}{\langle u,u\rangle}u.`)),
section('best-approximation','Why the orthogonal point is uniquely nearest','垂直为什么能升级成最佳？','把任意别的选择，多出来的损失单独拆出来。',
proof('Pythagoras gives the unique minimiser',t`Let $p=P_Uv$, so $r=v-p\in U^\perp$. Take any $q\in U$.`,t`Prove $\|v-q\|^2=\|v-p\|^2+\|p-q\|^2$, and identify the equality case.`,[
{title:'Split the error through p',body:t`$v-q=(v-p)+(p-q)=r+(p-q)$. Since p and q are in U, $p-q\in U$.`,why:'先经过已知垂足，把目标到任意候选的误差拆成两段。'},
{title:'Use the orthogonality already proved',body:t`The residual r is perpendicular to every vector of U, so $r\perp(p-q)$. Pythagoras gives $\|v-q\|^2=\|r\|^2+\|p-q\|^2$.`,why:'并非从图上猜一个直角，而是直接使用对整个U的正交保证。'},
{title:'Read the minimum and its uniqueness',body:t`The second term is nonnegative and vanishes iff $p=q$. Hence $\|v-q\|\ge\|v-p\|$, with equality exactly when $q=p$.`,why:'非负性给最优，正定性给唯一；两项职责分开。'}
], 'The projection is the unique nearest vector in U.'),
p('互动图里的额外损失就是(3−t)²。只有t=3时它消失；不是因为某个算法刚好返回3，而是任何其他候选都必须多付这份距离。')),
section('algebraic-versus-orthogonal','Projecting twice is not enough to guarantee closeness','投影做两次不变，还不等于最近','斜投影保留某种分解，正交投影额外保留距离结构。',
p('取R(x,y)=(x+y,0)。再次作用R，结果确实不变，所以R²=R。它的像仍是横轴，却把(3,2)送到(5,0)，距离平方为8；正交投影(3,0)的距离平方只有4。'),
m(t`R^2=R,\qquad\|(3,2)-R(3,2)\|^2=8>4=\|(3,2)-P_U(3,2)\|^2.`),
p('R沿着span{(1,−1)}压向横轴，这个核方向并不垂直横轴。代数投影只要求V=Im R⊕ker R；正交投影进一步把被丢下的方向指定为正交补，才有勾股分解和最优距离。')),
section('conditions','The hypotheses decide which geometry survives','条件决定哪些结论可以保留','子空间、内积与有限维，不能当成装饰。',
p('U={0}时，投影总为零；U=V且V有限维时，投影是恒等。这两个极端都符合相同公式与唯一最近性。'),
p('换一套内积，长度、垂直方向与最近点都可能改变。对一条不过原点的仿射直线，也能讨论最近点，但不能直接把它当作这里的线性子空间投影。'),
p('本篇保证有限维U。对于任意无限维子空间，V=U⊕U⊥并不自动成立，最近点也可能不存在；不能从二维图直接推广到所有函数空间。'),
p('复数情形沿用讲义的第一变量线性约定，所以坐标是⟨v,eᵢ⟩。若读到采用相反约定的教材，公式中的变量顺序要一起调整。')),
section('least-squares','A projection finds the best output; the kernel decides the inputs','最近输出唯一，产生它的输入未必唯一','投影与核在最小二乘问题中重新接上。',
p('当Ax=b无解时，b不在列空间里。最小二乘先找列空间里离b最近的输出p，再问哪些输入x满足Ax=p。'),
m(t`p=P_{\operatorname{Im}A}b,\qquad b-p\perp\operatorname{Im}A,\qquad A^*(Ax-b)=0.`),
p('最近输出p是唯一的；若ker A非零，产生p的输入仍可加上任意核向量，因此可能不唯一。满列秩消除这份输入冗余，后面的QR与正规方程才会给出唯一系数。'))
],takeaways:['正交投影由p∈U和v−p⊥U共同确定。','标准正交基给出构造公式，复数域注意第一变量线性。','勾股恒等式把任意候选的误差拆成不可消除部分与额外非负损失，因而给出唯一最近点。','P²=P只说明代数投影，不单独说明正交或最近。','有限维条件、内积选择以及输出唯一与输入唯一，要分别检查。'],connections:[{id:'la-projection',reason:'分清代数分解与距离最佳性。'},{id:'la-gram-schmidt',reason:'构造标准正交基。'},{id:'la-least-squares',reason:'把最近输出转成最小二乘。'}]}
];
