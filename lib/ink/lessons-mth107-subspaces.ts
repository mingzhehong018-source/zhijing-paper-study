import {p,m,callout,proof,table,section as s} from './lesson-types';
import {linearLesson as L} from './mth107-authoring';
import {linearOpenings} from './mth107-openings';
const t=String.raw;

export const linearSubspaceLessons=[
L('subspace','三个账户之间只转账，总金额不变；两份合法的变化叠加后仍然合法。子空间研究的，就是哪些限制能够保住相加与缩放，让小范围仍拥有完整的线性结构。',[28,31],[
 s('constraint','A constraint may survive every linear combination','限制以后，线性规则还能留下吗？','研究变化而不是固定总额的余额本身。',
  p(t`不计手续费与余额下限，三账户的转账变化满足 $x+y+z=0$。两份这样的变化叠加，分量总和仍为零；乘任意实数也不改变这条条件。零变化同样合法。`),
  p('这份允许范围虽然比R³小，却仍能在内部做全部线性运算。相反，余额总额恰为100的状态集合不含零；两份总额100的状态相加又变成总额200，不能直接继承为子空间。')),
 s('definition','Use the inherited operations','子空间必须沿用原来的运算','不是给子集另发一套加法。',
  callout('Subspace',t`A subset U of an F-vector space V is a subspace if U is a vector space under the addition and scalar multiplication inherited from V. Equivalently, $0_V\in U$ and $au+v\in U$ for all u,v∈U and a∈F.`),
  p('“继承”很关键：相加仍是V里的相加，标量域仍是原来的F，零向量也必须是原来的零。限制范围之后不能把原点偷偷搬到别处。')),
 s('worked','Verify a homogeneous constraint','为什么总和为零能保住封闭性？','把任意合法对象带入条件。',
  proof('A zero-sum plane is a subspace',t`Let $U=\{(x,y,z)\in\mathbb R^3:x+y+z=0\}$.`,'Prove that U is a subspace of R³.',[
   {title:'Check zero',body:'The tuple (0,0,0) has coordinate sum 0, hence belongs to U.',why:'先保证非空并保留原空间的零。'},
   {title:'Combine arbitrary members',body:t`For u,v∈U and a∈R, the coordinate sum of au+v equals a times the sum of u plus the sum of v, hence a·0+0=0.`,why:'用的是任意u、v与任意标量，不是几个示例。'},
   {title:'Apply the criterion',body:'Thus au+v∈U for all allowed choices, so U is a subspace.',why:'合法线性组合不会离开限制范围。'}
  ],'The homogeneous condition is preserved by all linear combinations.')),
 s('geometry','Passing through zero is necessary, not sufficient','经过原点的一条曲线为什么仍可能失败？','还要接受每一种合法组合。',
  p(t`集合 $C=\{(x,x^2):x\in\mathbb R\}$经过原点，但(1,1)属于C，2(1,1)=(2,2)不属于C，因为2²≠2。因此“图像碰到原点”并不足够。`),
  p('通常R²中经过原点的直线是子空间，非原点直线不是。但这是对应线性方程带来的结果，不应把“看起来像线”当作普遍定义。')),
 s('field','The ambient field is part of the test','同一子集在不同数域下可能改变资格','缩放要覆盖全部标量。',
  p('R嵌入C，在实数缩放下封闭，在复数缩放下却不封闭：i·1=i不在R中。说“R是不是C的子空间”时，要先说明把C看作实空间还是复空间。'),
  p('最小子空间为{0}，最大为V本身。空集不是子空间；限制到第一象限也不是实子空间，因为负数缩放会离开。')),
 s('next','A subspace is a smaller world with the same algebra','保住结构以后，可以继续做什么？','基、维数和线性映射都能在内部展开。',
  p(t`零和变化都可写成 $(x,y,-x-y)=x(1,0,-1)+y(0,1,-1)$。限制不是把方向全部删光，而是只留下满足规则的组合；这会接到生成与维数。`),
  p('线性方程组的齐次解集、线性映射的核与像、特征空间，都会成为子空间。认出它们的共同机制，比单独背一串结论更有效。'))
],['子空间沿用原空间的运算与数域。','含零且对任意au+v封闭，是可操作的判别。','经过原点只是必要条件；非零总额的状态集合通常是仿射集合。'],['subspace-test','subspace-sum','span'],16),

L('subspace-test','证明一个集合保留八条向量空间公理，似乎很费力；但大部分规律已经由外部空间保证。真正要检查的，是运算以后会不会跑出去，以及原来的零是否仍被允许。',[29,32],[
 s('inherit','Most axioms already hold outside the subset','为什么可以少查很多公理？','交换律不会因为缩小范围而突然失效。',
  p('如果U是V的子集，U中的任何三个向量也属于V。因此加法交换、结合和分配等恒等式，已经在V中成立。问题只剩：等式里做出的运算结果，能否继续作为U的合法元素。'),
  p('还要保留零与相反向量，才能在U里完成相消。把这些要求统一起来，就得到子空间判别，而不是每次从头重复八条公理。')),
 s('criterion','State every quantifier in the test','判别条件不能只写“封闭”二字','需要对任意向量与标量负责。',
  callout('Subspace criterion',t`For $U\subseteq V$, the following are equivalent: (i) U is a subspace; (ii) $0_V\in U$, U is closed under addition and scalar multiplication; (iii) $0_V\in U$ and $au+v\in U$ for all u,v∈U, a∈F.`),
  p('检查某个特定a或某一对u、v，无法建立这些全称条件。反过来，要否定封闭，只需找出一组合法输入，让结果离开U。')),
 s('proof','Recover a vector space from the short test','短判别为什么真的足够？','从au+v恢复相加、缩放和相反向量。',
  proof('The combined closure criterion',t`Assume $0_V\in U$ and $au+v\in U$ for all u,v∈U, a∈F.`,'Prove that U is a subspace.',[
   {title:'Recover addition',body:'Take a=1. Then u+v∈U for every u,v∈U.',why:'加法结果留在子集内。'},
   {title:'Recover scalar multiplication and inverses',body:'Set v=0 to get au∈U. In particular a=−1 gives −u∈U.',why:'已经知道零在U里，所以这些代入合法。'},
   {title:'Inherit all identities',body:'Use 0_V as the zero of U. All remaining vector-space identities are inherited from V, since the operations are restrictions of those on V.',why:'封闭后，原本成立的运算规律可以在U内部使用。'}
  ],'The short test contains every missing structural requirement.')),
 s('nonempty','Nonempty can replace the explicit zero check','为什么有时教材写“非空且封闭”？','先选一个元素，再把它与自己抵消。',
  p(t`若U非空且对au+v封闭，选u∈U并取a=−1、v=u，就得0=−u+u∈U。因此这个版本也足够。若去掉“非空”，空集会真空满足封闭语句，却不是向量空间。`),
  p('对线性方程定义的集合，通常直接代入零最清楚。若右端常数非零，零检查已经失败，便无需继续做冗长计算。')),
 s('worked','Test a polynomial condition','把方法用到非箭头对象','让任意函数通过同一条件。',
  p(t`在P₂(R)里取U={p:p(1)=0}。零多项式满足条件；若p(1)=q(1)=0，则(ap+q)(1)=a·0+0=0，因此U是子空间。`),
  p('若条件改成p(1)=1，零多项式就失败。这不是“所有多项式都线性”与否的问题，而是你选的这一份限制是否保住线性组合。')),
 s('mistakes','Choose witnesses that are actually allowed','反例也需要检查输入资格','失败要发生在合法对象之间。',
  p('若要否定U的加法封闭，必须先确认u、v都在U，再指出u+v不在。拿一个本来就不属于U的向量参与相加，不能证明任何东西。'),
  p('还要使用同一个数域：只查正数系数或实系数，不能覆盖原空间允许的全部缩放。把对象、数域、零、任意组合依次落实，证明就会短而完整。'))
],['子空间判别只需补查内部合法性，其余恒等式继承自原空间。','非空与任意au+v封闭可以推出含零；空集不能被遗漏。','证明用任意对象，反例必须使用合法输入。'],['subspace-intersection','kernel'],16),

L('subspace-sum','一台设备只能横向移动，另一台只能纵向移动。把两台设备的能力放在一张名单里，只得到两根轴；允许把它们的移动叠加，才能到达整个平面。',[34,36],[
 s('definition','Combine one contribution from each space','和空间收集实际合成的结果','加号表示向量叠加，不是名单合并。',
  callout('Sum of subspaces',t`For subspaces U,W of a common F-vector space V, $U+W=\{u+w:u\in U,\ w\in W\}$.`),
  p('u与w即使来自不同子空间，也都属于共同的V，因此可以用V里的加法相加。结果不必留在任何一边，但会被新的集合U+W收集起来。')),
 s('axes','The sum can fill more than either input','两根坐标轴怎样生成整个平面？','每个目标都可给出一份分解。',
  p(t`在R²取U={(x,0)}、W={(0,y)}。任意(x,y)=(x,0)+(0,y)，所以U+W=R²。但U∪W不含(1,1)，因此只是两根轴。`),
  p('同理，U+{0}=U，U+U=U。重复使用同一批方向，不会让可达范围变大；加号的结果仍取决于是否加入了真正缺少的方向。')),
 s('proof','The sum is again a subspace','混合以后为什么仍保持线性？','把来自两边的贡献分别归组。',
  proof('Closure and minimality of U+W','Let U,W be subspaces of V.','Show U+W is the smallest subspace containing U and W.',[
   {title:'Retain zero and linear combinations',body:t`0=0+0∈U+W. For x=u₁+w₁, y=u₂+w₂, $ax+y=(au₁+u₂)+(aw₁+w₂)\in U+W$.`,why:'每个括号留在各自子空间，再合成合法结果。'},
   {title:'Contain both contributors',body:'For u∈U, write u=u+0; for w∈W, write w=0+w. Thus both U and W lie in U+W.',why:'两边都含零，所以单边贡献也被保留。'},
   {title:'Compare with every larger subspace',body:'If Z is a subspace containing U and W, every u+w belongs to Z by closure. Thus U+W⊆Z.',why:'这一步证明最小性，不只证明自己是某个可用子空间。'}
  ],'The sum is the least linear space that admits both sets of directions.')),
 s('nonunique','Being reachable does not identify the contributions','分解可能存在很多份','重叠方向可以在两边转移。',
  p(t`若U=W是横轴，则(3,0)=(1,0)+(2,0)=(0,0)+(3,0)，每项都来自允许子空间。U+W确定结果范围，却不保证结果的配方唯一。`),
  p('要进一步区分两份贡献，就需要排除非零重叠，这会进入直和。不能从“和等于整个空间”直接跳到“拥有唯一坐标”。')),
 s('many','For many subspaces, use finite sums','无限指标下，一次仍只组合有限份','保持代数线性组合的含义。',
  p(t`对任意族(Uᵢ)，$\sum_iU_i$收集从有限多个Uᵢ中各取向量所形成的有限和。它等于 $\operatorname{span}(\bigcup_iU_i)$；这里没有自动引入无穷级数。`),
  p('即使族有无限多个子空间，每个和空间元素仍由有限次加法产生。若要允许收敛的无限合成，需要另外增加拓扑或范数结构。')),
 s('dimension','Overlap explains the later dimension correction','为什么方向数量不能直接相加？','共同方向会被算两次。',
  p('两个平面相交于一条直线时，合起来的方向数量要减去那条共同直线；这会变成dim(U+W)=dimU+dimW−dim(U∩W)。'),
  p('先把“实际可组合范围”与“每个结果分解是否唯一”分开，后面的维数公式和直和就不再是两条孤立规则。'))
],['U+W收集两边向量相加的全部结果，与并集不同。','它是包含两边的最小子空间。','和空间保证可表达范围，不保证分解唯一。'],['direct-sum','dimension-formula'],16),

L('direct-sum',linearOpenings['la-direct-sum'].lead,[36,41],[
 s('overlap','A shared direction can change the attribution','重叠让贡献可以在两边搬移','同一结果可能对应不同分解。',
  ...linearOpenings['la-direct-sum'].paragraphs.slice(0,2).map(p)),
 s('definition','Reachability plus uniqueness','直和比普通的和多了什么？','在两子空间情形，零交恰好排除歧义。',
  callout('Direct sum',t`For subspaces U,W of V, write $V=U\oplus W$ if $V=U+W$ and $U\cap W=\{0_V\}$. Equivalently, every v∈V has a unique decomposition v=u+w with u∈U,w∈W.`),
  p('V=U+W负责每个目标都有分解，U∩W={0}负责分解没有含糊。若只讨论U+W自身是否为直和，仍要求零交，但不额外要求它等于更大的环境空间V。')),
 s('proof','Why zero intersection is exactly uniqueness','两份分解相减，就暴露共同方向','证明必须同时覆盖两个方向。',
  proof('Uniqueness and zero intersection','Let V=U+W for subspaces U,W.',t`Show unique decomposition iff $U\cap W=\{0\}$.`,[
   {title:'Compare two decompositions',body:'If u+w=u′+w′, then u−u′=w′−w. The left side lies in U and the right side in W.',why:'同一个差向量同时落在两边，所以属于交。'},
   {title:'Use zero intersection',body:'If U∩W={0}, both differences are zero, hence u=u′ and w=w′.',why:'没有共同非零方向，就无法转移贡献。'},
   {title:'Recover zero intersection from uniqueness',body:'For h∈U∩W, the equal decompositions h=h+0=0+h force h=0. Zero already lies in both spaces.',why:'任何共同方向都会制造两份分解，唯一性只能把它排除。'}
  ],'Existence comes from the sum; uniqueness comes precisely from zero intersection.')),
 s('oblique','Unique does not mean perpendicular','斜着的方向也可以组成直和','代数唯一性不依赖夹角90度。',
  p(t`在R²取U=span{(1,0)}、W=span{(1,1)}。它们交只有零，而且 $(x,y)=(x-y)(1,0)+y(1,1)$，因此R²=U⊕W。两条直线却不垂直。`),
  p('正交直和是额外配备内积后的特殊直和。直和确定“怎么分”，正交结构还可以决定距离最优性，二者不能互相替代。')),
 s('many','Pairwise zero intersections are not enough for three spaces','三个方向会出现新的集体冗余','逐对不重叠，仍可能整体抵消。',
  p(t`在R²取三条线span{e₁}、span{e₂}、span{e₁+e₂}，任意两条交都是零，但 $e₁+e₂-(e₁+e₂)=0$形成非平凡跨空间抵消，因此总和不是直和。`),
  p(t`对多个子空间，正确要求是：若有限和 $\sum u_i=0$，则每项uᵢ都为零；等价地，每个Uⱼ与其余子空间之和只交于零。不要只检查所有成对的交。`)),
 s('projection','Unique components define a projection','一旦分得唯一，就能定义保留哪一部分','直和自然产生代数投影。',
  p('若V=U⊕W，定义P(u+w)=u。因为分解唯一，这个定义不会因配方改变而改变结果。它保持线性，做两次与做一次相同，像为U、核为W。'),
  p('若W并非U的正交补，这种投影也可以沿斜方向丢弃分量，不保证得到距离最近的结果。后面投影与正交投影的区别就在这里。'))
],['普通和保证分解存在，直和进一步保证唯一。','两子空间的零交给唯一性；多子空间不能只查成对零交。','直和不要求正交，唯一分量会自然定义代数投影。'],['complements','projection','direct-dimension'],18),

L('complements','缺了一个方向，可以用另一份方向补齐；但补法往往不止一种。补空间不是某个唯一的剩余集合，而是一份能与原空间共同完成唯一分解的选择。',[39,40],[
 s('definition','Choose a partner for a direct sum','补的是线性表达能力','要求完整覆盖，并排除重叠。',
  callout('Complementary subspace',t`A subspace W of V is a complement of U if $V=U\oplus W$. Thus every v∈V has a unique expression v=u+w.`),
  p('W不是集合差V∖U。集合差通常不含零，而补空间必须含零。补空间的“补”指补出缺少的独立方向，不是把名单中未出现的对象直接留下。')),
 s('many-complements','A line has many possible partners','横轴的补空间为什么可以斜着选？','给出完整分解比只看图更有力。',
  p(t`在R²固定U=span{(1,0)}。对任意实数a，取 $W_a=\operatorname{span}\{(a,1)\}$，则`),
  m(t`(x,y)=(x-ay,0)+(ay,y).`),
  p('第一项在U，第二项在W_a；两线交只有零，所以分解唯一。a的不同取值提供无穷多个补空间。只有a=0时，它才是标准内积下的正交补。')),
 s('existence','Extend a basis to find a complement','有限维里怎样系统地补齐？','已有方向保留，新增方向另成一组。',
  p('后面的基扩充定理保证：若V有限维，先取U的一组基，再把它扩充为V的一组基。把新增基向量的生成空间叫W，就得到补空间。这里借用的扩充定理会在对应章节完整证明。'),
  proof('The added basis vectors form a complement',t`Suppose $(u_1,\ldots,u_k,w_1,\ldots,w_r)$ is a basis of V and $(u_1,\ldots,u_k)$ is a basis of U. Set W=span{w₁,…,wᵣ}.`,t`Prove $V=U\oplus W$.`,[
   {title:'Group the basis expansion',body:'Every v has an expansion in the full basis. Group the u-terms and w-terms to obtain v∈U+W.',why:'全基的生成性保证没有遗漏目标。'},
   {title:'Compare any overlap',body:'If h∈U∩W, write h as a combination of u-vectors and also w-vectors. Subtract to get a zero relation in the full basis; independence forces every coefficient to be zero.',why:'新增方向与原方向没有冗余，所以共同元素只能是零。'}
  ],'The two groups provide a direct-sum decomposition.')),
 s('dimension','The dimension is fixed even when the space is not','不同补法仍需补同样多的方向','选择可以不同，方向数量受到限制。',
  p(t`有限维时，任意补空间都满足 $\dim W=\dim V-\dim U$。例如R³里一个二维平面的补空间必为一维，但可以有许多不同直线。`),
  p('维数相同并不自动保证是补空间。若选的直线已经躺在那个平面里，便无法补出任何新方向。还要检查覆盖与零交。')),
 s('projection','A chosen complement determines what gets discarded','补空间的选择会改变投影方式','保留部分相同，也能有不同丢弃方向。',
  p(t`对横轴U与W_a，投影 $P_a(x,y)=(x-ay,0)$沿W_a压向U。a不同，投影结果也可能不同。它们都满足P²=P，但只有a=0对应标准正交投影。`),
  p('因此代数投影通常不仅需要知道“投向哪个空间”，还需要知道“沿哪个补空间投”。若给定内积，正交补才提供一个自然的特殊选择。')),
 s('edges','The extreme cases remain consistent','零空间与全空间怎样互补？','没有方向或没有缺口时，结论仍成立。',
  p('U={0}时，唯一能补出整个V的W是V；U=V时，零交要求W={0}。这两端都符合直和的定义与维数公式。'),
  p('本篇的构造在有限维内进行。任意无限维空间的基与补空间存在性涉及额外集合论原则，不把有限步扩充的论证直接当作全部情形的证明。'))
],['补空间是直和伙伴，不是集合差，通常不唯一。','有限维中，通过扩充一组子空间基可以构造补空间。','投影依赖丢弃的补空间，正交补只是有内积时的特殊选择。'],['basis-extension','projection-decomposition'],16),

L('subspace-intersection','一份变化既要守住总量，又要满足另一条线性限制，还能继续相加吗？对子空间，叠加更多同时满足的条件，通常仍然保留线性结构。',[40,42],[
 s('simultaneous','An intersection means obeying every condition','交集要求同一个对象同时合法','不是在不同条件下分别挑不同向量。',
  callout('Intersection of subspaces',t`Let $(U_i)_{i\in I}$ be a nonempty family of subspaces of a common F-vector space V. Then $\bigcap_{i\in I}U_i$ is a subspace of V.`),
  p('所有子空间含同一个零向量，因此共同范围至少含零。交可以很小，甚至只剩零，但不会因此失去子空间资格。')),
 s('example','Combine two homogeneous restrictions','两条平面的限制可能留下一条线','联立条件给出共同允许的方向。',
  p(t`在R³取U={x+y+z=0}、W={z=0}。属于交集就同时有z=0与x+y=0，因此 $U\cap W=\{(a,-a,0):a\in\mathbb R\}$。`),
  p('加限制通常只会缩小可选范围，不会创造原先不允许的向量。在维数语言里，这里两个二维平面共享一条一维直线。')),
 s('proof','Closure survives all the tests at once','任意多个子空间的交为什么仍封闭？','先固定任意一个条件，再证明它始终成立。',
  proof('Arbitrary intersections are subspaces','Let every Uᵢ be a subspace of V and I≠∅.','Prove the intersection is a subspace.',[
   {title:'Keep the common zero',body:'Since 0∈Uᵢ for every i, zero belongs to the intersection.',why:'所有条件共享同一个零，而不是各自不同的零。'},
   {title:'Check an arbitrary condition',body:'Take u,v in the intersection and a∈F. For every i, u,v∈Uᵢ, so au+v∈Uᵢ by closure.',why:'u、v在交里意味着它们同时通过每一个条件。'},
   {title:'Return to the intersection',body:'The same au+v belongs to every Uᵢ, hence to their intersection.',why:'没有把不同条件下的对象换成不同候选。'}
  ],'Even infinitely many simultaneous linear constraints retain subspace structure.')),
 s('union','Why the same argument fails for a union','并集只承诺各自通过某一个条件','两个向量可能来自不同的允许世界。',
  p('横轴与纵轴的并中，(1,0)通过横轴条件，(0,1)通过纵轴条件。相加后两种条件都不通过。交集的证明不能复制到并集，因为你无法保证u与v属于同一个Uᵢ。'),
  p('对两个子空间，只有当一边包含另一边时，并集才是子空间。下面可以用封闭性反推出这份包含关系。')),
 s('criterion','A union is a subspace only in the nested case','若两边互不包含，会发生什么？','各挑一份只属于一边的向量。',
  proof('Union criterion for two subspaces','Let U,W be subspaces of V.','Show U∪W is a subspace iff U⊆W or W⊆U.',[
   {title:'Handle containment',body:'If one is contained in the other, their union is the larger subspace.',why:'此时没有真正混合两种不兼容范围。'},
   {title:'Choose witnesses to both failures',body:'Otherwise choose u∈U∖W and w∈W∖U. If u+w∈U, subtracting u gives w∈U, contradiction; if u+w∈W, subtracting w gives u∈W, contradiction.',why:'两边分别用自己的子空间封闭性排除总和。'},
   {title:'Contradict closure',body:'Thus u,w∈U∪W but u+w∉U∪W, so the union is not a subspace.',why:'这是使用合法输入构造的具体封闭性失败。'}
  ],'A union preserves the linear structure only when it is already one of the two subspaces.')),
 s('ambient','An empty family needs an ambient convention','没有条件时，允许范围是什么？','先固定共同的环境空间。',
  p('若规定在V内部取交，空族的交自然约定为V：没有任何条件需要排除元素。讲义的非空族结论可以避免这份约定问题，不能在没有环境范围时随口写出“所有对象”。'),
  p('生成空间也可以理解为所有包含给定材料的子空间的交。交的稳定性为“最小线性范围”的存在提供了基础。'))
],['子空间的交同时保留所有条件，因此仍是子空间。','两个子空间的并成为子空间，当且仅当一边包含另一边。','交、并与和分别对应同时限制、名单合并与线性合成。'],['span','dimension-formula'],17)
];
