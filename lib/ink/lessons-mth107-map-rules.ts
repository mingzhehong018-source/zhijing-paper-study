import {p,m,callout,proof,table,section as s} from './lesson-types';
import {linearLesson as L} from './mth107-authoring';
const t=String.raw;

export const linearMapRuleLessons=[
L('linear-map','两段声音先混合再处理，与分别处理后再混合，会不会得到同一个结果？对线性处理，答案总是相同。线性不是“图像看着像直线”，而是处理规则尊重所有叠加与缩放。',[60,64],[
 s('mixing','Does processing commute with mixing?','处理与组合可以交换顺序吗？','比较两条流程，而不是猜规则的外形。',
  p('设u、v是相同采样时刻上的两段数字声音。先把u放大a倍、v放大b倍再混合，然后送入处理器T；或者分别处理u、v，再按同样系数合成。若对全部声音和全部允许系数，两条流程都完全一致，就抓住了线性的核心。'),
  m(t`T(au+bv)=aT(u)+bT(v).`),
  p('这里先讨论理想的代数模型。真实设备的削波、饱和等处理可能破坏等式；这不是线性定义失效，而是设备不满足这个模型。')),
 s('definition','Preserve the two vector-space operations','正式定义保留了哪些结构？','输入输出必须是同一数域上的向量空间。',
  callout('Linear map',t`Let V,W be vector spaces over the same field F. A function $T:V\to W$ is F-linear if $T(u+v)=T(u)+T(v)$ and $T(av)=aT(v)$ for every u,v∈V and a∈F. Equivalently, it preserves every finite linear combination.`),
  p('加法在V内发生，处理后则在W内相加；两边的对象不一定长得一样。输入可以是多项式，输出可以是函数值或数字列，只要结构要求被保留。')),
 s('worked','Check a rule using arbitrary inputs','怎样验证线性而不是只测几个点？','将一般组合代入公式。',
  p(t`取 $T:\mathbb R^3\to\mathbb R^2$，$T(x,y,z)=(x+y,y+z)$。对任意u=(u₁,u₂,u₃)、v=(v₁,v₂,v₃)，T(au+bv)的第一分量为a(u₁+u₂)+b(v₁+v₂)，第二分量同样可分组，因此等于aT(u)+bT(v)。`),
  p('逐分量分组之所以足够，是因为有序元组相等由所有对应分量相等确定。这个论证覆盖全部实系数与全部输入，不依赖某几个样本碰巧通过。')),
 s('zero','Zero preservation follows, but does not define linearity','经过原点为什么还不够？','必要条件与充分条件要分开。',
  proof('Linear maps send zero to zero',t`Let $T:V\to W$ be linear.`,t`Show $T(0_V)=0_W$.`,[
   {title:'Use addition at zero',body:t`$T(0_V)=T(0_V+0_V)=T(0_V)+T(0_V)$.`,why:'输入的零加零仍是零，线性把这份相加传到输出。'},
   {title:'Cancel in the output space',body:t`Add the additive inverse of $T(0_V)$ to both sides to obtain $T(0_V)=0_W$.`,why:'消去使用的是W里的向量空间结构。'}
  ],'Zero preservation is necessary for linearity.'),
  p(t`f(x)=x²也满足f(0)=0，却有f(1+1)=4而f(1)+f(1)=2，因此不线性。f(x)=2x+1连零都不保留，是仿射规则，不能因图像是直线就叫线性映射。`)),
 s('field','The scalar field decides what must be preserved','共轭为什么实线性却不是复线性？','缩放条件要覆盖指定数域里的每个系数。',
  p(t`共轭 $C(z)=\overline z$ 保留加法，也满足C(az)=aC(z)对实数a成立，所以它是实线性的。但取a=i、z=1，C(i)=−i而iC(1)=i，所以不是复线性的。`),
  p('同一条公式可以在不同数域下有不同资格。验证了实数系数，不能据此宣布已经验证所有复数系数。')),
 s('basis','A linear rule is determined by basic directions','为什么不必逐个记住所有输入的去向？','线性把基上的信息传到每份配方。',
  p(t`若v=Σcⱼbⱼ，则T(v)=ΣcⱼT(bⱼ)。知道一组基各自被送到哪里，就能由每个输入的坐标算出结果；后面的矩阵列正是在保存这些基本去向。`),
  p('这不意味着线性会保留长度、角度或所有输入信息：它可以拉伸、压缩，甚至把整个空间送到零。线性保留组合规律，单射、满射与正交性还要另外检查。'))
],['线性要求处理与任意允许的有限线性组合交换顺序。','输入输出使用同一个标量域；保零只是必要条件。','线性由基方向的去向控制，但不自动保证可逆或保距。'],['map-on-basis','image','kernel'],16),

L('linear-map-space','处理器本身也能相加：把同一个输入交给两条线性规则，再把输出叠加，就得到一条新规则。线性代数不只研究被处理的对象，也能把处理规则当作向量。',[64,66],[
 s('rules-as-vectors','A whole transformation can be one vector','把规则整体当作可组合的对象','先固定共同的输入与输出空间。',
  callout('Space of linear maps',t`For fixed F-vector spaces V,W, let $\mathcal L(V,W)$ be the set of linear maps V→W. Define $(aT+S)(v)=aT(v)+S(v)$. These pointwise operations make $\mathcal L(V,W)$ an F-vector space.`),
  p('T与S必须接受同一个V并输出到同一个W，才能对每个输入把结果相加。不能把“图像转声音”和“图像转数字”的规则直接相加，除非先指定共同的输出结构。')),
 s('example','Mix two simple measurement rules','规则的配方怎样变成新公式？','每个输入同时经过两条规则。',
  p(t`令T(x,y)=x、S(x,y)=y，均从R²到R。则(2T−S)(x,y)=2x−y。这里2T−S是一整条函数，(2T−S)(3,4)=2才是它在某个输入的值。`),
  p('规则的零向量是零映射v↦0_W，相反向量−T把T的每个输出取相反。零映射不是恒等映射；一个抹掉所有输入，一个保留输入原样。')),
 s('closure','Why does a combination remain linear?','运算以后为什么没有离开线性规则的集合？','先证明封闭，才能继承逐点运算的公理。',
  proof('Closure of the space of linear maps',t`Let T,S∈L(V,W), a∈F, and define R=aT+S.`, 'Show R is linear.',[
   {title:'Process an arbitrary input combination',body:t`For u,v∈V and b,c∈F, $R(bu+cv)=a[bT(u)+cT(v)]+bS(u)+cS(v)$.`,why:'分别使用T与S已知的线性。'},
   {title:'Group the output contributions',body:t`The expression equals $b[aT(u)+S(u)]+c[aT(v)+S(v)]=bR(u)+cR(v)$.`,why:'W里的分配律把同一个输入的两份处理结果归组。'},
   {title:'Inherit the remaining axioms',body:'The zero map belongs to L(V,W), and all pointwise vector-space identities follow from the identities in W. Hence the collection is a vector space.',why:'封闭和零已经落实，其余规律逐个输入检查即可。'}
  ],'Linear combinations of linear rules remain linear.')),
 s('composition','Adding processors is not putting them in sequence','并行叠加与先后处理有什么不同？','两种运算的类型条件不相同。',
  p('T+S表示同一输入的输出相加；S∘T表示把T的输出再送给S。前者要求共同的域与陪域，后者要求中间范围接得上。L(V,W)一般不能对内部任意两条映射直接做复合。'),
  p(t`当V=W时，L(V)中的算子可以复合，但复合通常不交换。T+S=S+T来自加法交换律，不能推出TS=ST。`)),
 s('dimension','How many parameters describe a linear rule?','有限维时，规则空间有多少独立方向？','每个输入基方向都需要一份输出坐标。',
  p('若dimV=n、dimW=m，给每个输入基向量选择m个输出坐标，共需mn个标量。这些坐标可以自由选择；由基确定映射定理保证每份选择确实对应唯一线性规则。'),
  m(t`\dim\mathcal L(V,W)=mn.`),
  p('矩阵表示章节会把这份参数记录变成一个线性同构，从而严格解释维数公式，而不是只凭“有mn个格子”来猜。')),
 s('limits','A subset of rules may fail to be a subspace','可逆规则为什么不能自动组成向量空间？','某种额外资格可能不接受叠加。',
  p('在非零空间V上，I与−I都可逆，但I+(−I)=0映射不可逆，所以所有可逆算子不是L(V)的子空间。所有投影同样通常不对线性组合封闭。'),
  p('“规则属于线性映射空间”和“规则具备某种好性质”要分开。线性运算保住线性，却可能破坏可逆性、投影性或保距性。'))
],['L(V,W)把整条线性映射视为向量，运算逐输入进行。','相加与复合是不同运算，具有不同的范围要求。','有限维时其维数为dimV·dimW；可逆映射集合一般不是子空间。'],['map-on-basis','matrix-representation','matrix-space'],16),

L('map-on-basis','如果一个处理器保证线性，你还需要逐个试遍所有输入吗？不用：告诉它每种基本材料该变成什么，整条规则就被确定了。关键在于这些材料必须是一组基。',[64,65],[
 s('recipe','Transform the materials, then keep the coefficients','从材料的去向推回整份输入的去向','线性把未知规则压缩到基上的数据。',
  p(t`若输入v的唯一配方是v=Σcⱼbⱼ，线性迫使T(v)=ΣcⱼT(bⱼ)。因此只要指定T(bⱼ)=wⱼ，就已经没有剩余自由：每个输入都必须沿自己的配方把wⱼ合成。`),
  p('但“必须这样算”还不够。我们仍要证明这确实定义了一条合法线性函数，而不是某些输入会没有配方或出现两种不一致结果。')),
 s('theorem','Arbitrary images of a basis define exactly one map','输出材料可以自由选','它们不必无关，也不必互不相同。',
  callout('Linear extension from a basis',t`Let $(b_1,\ldots,b_n)$ be a basis of V and choose arbitrary $w_1,\ldots,w_n\in W$, where V,W are over the same field. There is exactly one linear map $T:V\to W$ with T(bⱼ)=wⱼ for every j.`),
  p('输入基控制定义的可靠性；输出向量是否独立、是否生成W，控制新规则是否单射、是否满射。这些是不同问题。')),
 s('proof','Build the map and prove it is forced','存在、线性与唯一怎样分别落实？','用坐标唯一性保证定义良好。',
  proof('Existence and uniqueness of the extension',t`Assume B=(b₁,…,bₙ) is a basis of V and wⱼ∈W.`, 'Construct and identify the unique linear extension.',[
   {title:'Define a value for every input',body:t`For the unique expression $v=\sum c_jb_j$, set $T(v)=\sum c_jw_j$.`,why:'生成保证每个输入有表达，无关保证没有两份系数造成歧义。'},
   {title:'Verify linearity',body:t`If u=Σaⱼbⱼ and v=Σcⱼbⱼ, then $T(\alpha u+v)=\sum(\alpha a_j+c_j)w_j=\alpha T(u)+T(v)$.`,why:'输入组合对应系数组合，输出按同一配方执行。'},
   {title:'Compare any competing linear map',body:t`If S(bⱼ)=wⱼ as well, linearity forces $S(v)=\sum c_jS(b_j)=\sum c_jw_j=T(v)$ for every v. Thus S=T.`,why:'只要在基上相同，所有对象的线性组合都被强制相同。'}
  ],'A basis supplies just enough independent data to specify a linear rule.')),
 s('worked','A nonstandard input basis still determines the rule','先读输入基，再套输出配方','不能把标准坐标误当作系数。',
  p(t`在R²取b₁=(1,1)、b₂=(1,−1)，指定T(b₁)=(1,0,1)、T(b₂)=(0,1,1)。因为(x,y)的B坐标是((x+y)/2,(x−y)/2)，所以`),
  m(t`T(x,y)=\left(\frac{x+y}{2},\frac{x-y}{2},x\right),\qquad T(3,2)=(5/2,1/2,3).`),
  p('直接把标准分量3、2当作两份材料用量，会错误得到(3,2,5)。先确定配方属于哪组基，映射才会按原指定执行。')),
 s('failure','Dependent or incomplete input materials change the promise','不是基时会出现哪两种失败？','可能相互冲突，也可能留下未确定部分。',
  p(t`若输入族含b₃=b₁+b₂，任何线性映射都必须满足T(b₃)=T(b₁)+T(b₂)。任意给三份互不相容的输出，就根本不存在延伸。`),
  p('若材料独立却不生成整个V，只指定这些材料的输出通常不能唯一决定全空间规则；未覆盖方向的去向仍可选择。若输出空间只有零等退化情形，可能仍唯一，因此准确说法是“不再普遍保证唯一”。')),
 s('consequences','Basis images reveal injectivity and surjectivity','看输出材料就能检查哪些整体性质？','输入的配方已由基固定。',
  p(t`T单射当且仅当(T(b₁),…,T(bₙ))无关：输出零关系正对应一个被T送到零的输入配方。T满射当且仅当这些输出生成W，因为ImT正是它们的span。`),
  p('对无限基，原理同样使用每个输入的有限支持展开，不需要无穷求和。有限维时，矩阵的每一列就是一份基输出的坐标记录。'))
],['一组输入基的任意输出可以且只能延伸为一条线性映射。','证明要分别处理定义良好、线性与唯一。','输出基像的无关性与生成性分别刻画单射与满射。'],['matrix-representation','image','kernel-injectivity'],18),

L('image','一个系统声明能输出三项记录，却可能只有两项能独立选择，第三项总被前两项决定。像研究的，是这条规则真正能产生的结果，而不是界面上预留了多少输出位置。',[67,68],[
 s('definition','Separate actual outputs from the declared codomain','声明范围与可达范围不同','像属于输出空间。',
  callout('Image and rank',t`For a linear map $T:V\to W$, $\operatorname{Im}T=\{T(v):v\in V\}\subseteq W$. The image is a subspace of W. When finite dimensional, its dimension is the rank of T.`),
  p('ImT不收集输入，也不自动等于W。W规定允许输出的环境，像说明在这条具体规则下实际能到达哪一部分。')),
 s('worked','Three output entries may carry two independent directions','第三项被确定时，像是一张平面','用约束与构造同时描述范围。',
  p(t`取T:R²→R³，T(x,y)=(x,y,x+y)。每个输出(a,b,c)必须满足c=a+b；反过来，任何满足条件的三元组都由输入(a,b)得到。于是`),
  m(t`\operatorname{Im}T=\{(a,b,c):c=a+b\}=\operatorname{span}\{(1,0,1),(0,1,1)\}.`),
  p('像为二维，并没有因为输出写成三个分量就变成三维。描述像要同时证明“所有实际输出都满足条件”和“满足条件的输出确实能产生”。')),
 s('subspace','Why do reachable outputs remain reachable after mixing?','像为什么自动是子空间？','在输入侧先执行同样的组合。',
  proof('The image is a subspace',t`Let T:V→W be linear.`, 'Prove ImT is a subspace of W.',[
   {title:'Reach zero',body:t`T(0_V)=0_W`,why:'输出零有合法来源，因此像非空并含原零。'},
   {title:'Lift arbitrary reachable outputs',body:'Take y₁=T(v₁), y₂=T(v₂) in ImT and a∈F.',why:'属于像的定义保证可以选择各自来源。'},
   {title:'Combine the sources',body:t`$ay_1+y_2=aT(v_1)+T(v_2)=T(av_1+v_2)\in\operatorname{Im}T$.`,why:'输入空间封闭，线性让组合后的来源产生所需输出。'}
  ],'Linear mixing cannot take reachable outputs outside the image.')),
 s('basis-images','Use a basis to describe the whole image','为什么矩阵列能生成全部输出？','任意输入都由输入基拼成。',
  m(t`\operatorname{Im}T=\operatorname{span}\{T(b_1),\ldots,T(b_n)\}.`),
  p('每个T(bⱼ)本身可达；任意输入的输出又由这些基输出线性组合得到。因此它们生成全部像，但可能彼此冗余，不一定已经是像的一组基。')),
 s('surjective','Surjectivity compares the image with the whole target','满射就是没有漏掉任何声明目标','定义域、陪域依旧必须先固定。',
  p(t`T:R³→R²，T(x,y,z)=(x+y,y+z)是满射：任给(a,b)，取输入(a,0,b)。同一规则仍会丢掉一些输入差别，所以满射不表示单射。`),
  p('把陪域缩成像，会使规则满射，却不会改变输入之间原有的碰撞，也不会让一个不可区分的来源突然变得可识别。')),
 s('composition','Later processing cannot create new independent input information','复合后的像受到哪些限制？','区分输出位置与输入自由度。',
  p(t`若T:V→W、S:W→Z线性，则Im(ST)=S(ImT)⊆ImS。有限维时rank(ST)≤min(rankS,rankT)。第一份限制来自最终都要经过S，第二份来自只处理T已保留下来的线性方向。`),
  p('核记录输入侧消失的方向，像记录输出侧实际存在的方向。秩—零度定理会把两份数量联系起来，但它们仍位于不同空间。'))
],['像是实际输出的集合，位于陪域中并保持子空间结构。','输入基的像生成全部像，删去其冗余才能得到像的基。','满射等价于像等于陪域；输出分量数不一定等于秩。'],['rank-nullity','linear-systems','matrix-representation'],16),

L('kernel-injectivity','要证明一个系统不会把任何两个来源混淆，似乎需要比较无穷多对输入。线性让所有比较都搬到同一个地方：只需看哪些差会消失到零。',[68,70],[
 s('difference','Move a collision back to zero','两个来源的比较怎样变成一个差？','同一输出与差落在核中完全等价。',
  m(t`T(u)=T(v)\iff T(u)-T(v)=0\iff T(u-v)=0\iff u-v\in\ker T.`),
  p('这条等价式的中间一步依赖线性。它说明核不只描述“零输出来自哪里”，还统一描述所有位置上无法区分的输入差别。')),
 s('statement','A trivial kernel is exactly injectivity','“核只有零”究竟保证什么？','不是核为空，也不是核的维数等于1。',
  callout('Kernel criterion for injectivity',t`For a linear map T:V→W over any field, T is injective iff $\ker T=\{0_V\}$. In finite dimension this is equivalent to nullity(T)=0.`),
  p('核至少含零，所以“没有非零消失方向”写成{0}而不是∅。这个单元素空间的维数是0，因为它没有独立方向。')),
 s('proof','Prove both implications explicitly','单射与平凡核怎样互相推出？','零输入提供一个始终已知的比较来源。',
  proof('Injectivity iff the kernel is trivial',t`Let T:V→W be linear.`,t`Prove T is injective iff kerT={0_V}.`,[
   {title:'Use injectivity on a kernel member',body:t`If T is injective and k∈kerT, then T(k)=0_W=T(0_V), so k=0_V. Since zero is always in the kernel, kerT={0_V}.`,why:'不是只证明包含于{0}，还确认零确实存在。'},
   {title:'Use the kernel on any collision',body:t`Conversely, assume kerT={0_V}. If T(u)=T(v), then T(u−v)=0, hence u−v=0 and u=v.`,why:'任意两处的碰撞都被差向量带回同一个核判别。'}
  ],'The criterion does not require finite-dimensional spaces.')),
 s('worked','One invisible direction is enough to disprove injectivity','怎样从核直接构造两个相同输出？','非零核成员与零输入已经形成一对。',
  p(t`对T(x,y)=x+y，k=(1,−1)非零却满足T(k)=0=T(0,0)，所以不单射。更一般地，任意v与v+k都有同一输出，碰撞会沿核方向出现在各个位置。`),
  p(t`对J:R→R²，J(x)=(x,0)，核只有0，因此单射。它依然到不了(0,1)，说明平凡核不负责满射。`)),
 s('limits','Removing linearity destroys the shortcut','只知道唯一零点为什么不够？','一般函数无法把碰撞转成差的零点。',
  p(t`f(x)=x²的零点只有0，但f(1)=f(−1)。此时f(u−v)并不等于f(u)−f(v)，所以对零点的检查不能覆盖全部碰撞。`),
  p('有限维、输入输出同维的线性映射还可以借秩—零度把单射与满射联系起来；没有这些条件时，不要把核判别扩展成一条无条件的可逆性结论。')),
 s('basis','Independent basis images mean nothing was merged','从核判别连接到基上的记录','零关系会在输入与输出之间对应。',
  p(t`若B是一组输入基，T(bⱼ)出现非平凡零关系，就有非零向量Σcⱼbⱼ被送到零。反过来，任意非零核向量的基展开都会给输出族一份非平凡零关系。`),
  p('因此T单射等价于基输出族无关。这会帮助你理解矩阵列无关为什么能判断线性系统的解是否唯一，而不只是背一个计算结论。'))
],['线性把同一输出转成输入之差属于核。','单射当且仅当核只有零；这个等价不需要有限维。','平凡核不单独保证满射，一般函数的唯一零点也不保证单射。'],['rank-nullity','linear-systems','invertible-matrix'],16)
];
