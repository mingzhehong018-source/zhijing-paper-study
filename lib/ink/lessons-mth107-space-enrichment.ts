import {p,m,callout,proof,table,section as s} from './lesson-types';
import {linearLesson as L} from './mth107-authoring';
const t=String.raw;

export const linearSpaceEnrichmentLessons=[
L('quotient','如果只关心高度，沿水平方向移动就不算改变。商空间把这种“不影响当前问题的差别”正式合并，让一整类对象成为一个新的对象。本篇为讲义明确标出的兴趣拓展。',[42,42],[
 s('ignore','Specify exactly which differences to ignore','忽略差别要先给出一致的标准','用子空间而不是模糊的“差不多”。',
  p('在R²取U为横轴。若只关心竖直位置，(1,3)与(5,3)应归为同类，因为两者的差落在横轴；(1,3)与(1,4)则不同类。'),
  callout('Quotient relation',t`For a subspace U of V, define $v\sim w$ iff $v-w\in U$. The equivalence class of v is $v+U=\{v+u:u\in U\}$. The quotient space is $V/U=\{v+U:v\in V\}$.`)),
 s('equivalence','Why does this really partition the space?','同类关系为什么前后一致？','自反、对称、传递都来自子空间封闭。',
  p(t`v−v=0∈U，所以每个向量与自身同类；若v−w∈U，则w−v=−(v−w)∈U，所以可交换；若v−w与w−z都在U，其和v−z也在U，所以同类可以传递。`),
  p('于是每个向量属于恰好一个等价类。相交的两类其实是同一类，不会出现一个对象同时被分到两份不同身份的含糊情形。')),
 s('objects','The new vectors are whole cosets','商空间的一个元素是什么？','别把代表元与等价类混为一层。',
  p('横轴例子中，(1,3)+U是整条高度为3的水平线。商空间中的一个元素，就是这整条线作为一个类，而不是线上的某个特定点。任意同高度的点都只是这份类的不同代表。'),
  p(t`商空间的零是0+U=U本身，不是只含原零向量的单点集合。所有U里的向量都被统一视为新空间的零。`)),
 s('well-defined','Operations must not depend on the representative','换一个代表元，结果类不能改变','这是新运算是否可靠的关键检查。',
  m(t`(v+U)+(w+U)=(v+w)+U,\qquad a(v+U)=av+U.`),
  proof('Well-defined quotient operations',t`Suppose v′−v∈U and w′−w∈U.`,'Show using v′,w′ gives the same sum and scalar multiple classes.',[
   {title:'Check the sum difference',body:'(v′+w′)−(v+w)=(v′−v)+(w′−w)∈U.',why:'两份代表变化都是可忽略方向，相加后仍可忽略。'},
   {title:'Check scalar multiplication',body:'av′−av=a(v′−v)∈U.',why:'子空间接受任意允许标量，因此同类关系与缩放相容。'}
  ],'The operations depend on the classes, not on which representatives were chosen.')),
 s('projection','The quotient map forgets exactly U','自然映射丢掉了哪些方向？','把忽略标准变成一条线性映射的核。',
  p(t`定义π:V→V/U，π(v)=v+U。前面的运算直接给出π(av+w)=aπ(v)+π(w)，所以它线性；每个类都有代表，因此它满射；π(v)=U恰好等价于v∈U，所以kerπ=U。`),
  p('横轴例子中，π记录一份向量所在的水平线，而选取第二坐标又能把这些类与R一一线性对应。商空间记录被保留下来的独立差别。')),
 s('dimension','A quotient removes directions rather than points','有限维时为什么减去dimU？','用扩充基数清留下的自由度。',
  p('把U的一组基扩充为V的一组基。原来属于U的基向量在商空间里全变成零，新增基向量的类则生成整个商空间，且仍无冗余；因此dim(V/U)=dimV−dimU。'),
  p('这不是从V里删掉U的成员。V∖U通常不含零，也不是商空间。主线不要求先掌握本篇，学完核、像与同构后回看，会更容易理解为什么“忽略核方向”能保留全部输出信息。'))
],['V/U把相差U中向量的对象视为同类，元素是类而不是代表元。','运算必须检查与代表选择无关；商空间零元素是U。','自然商映射满射、核为U；有限维时商维数为dimV−dimU。'],['subspace','kernel','isomorphism'],17),

L('other-fields','只有0和1，能不能也做线性代数？可以，但这里1加1等于0。线性结构需要一套自洽的系数规则，并不要求系数一定来自熟悉的实数。本篇为数域兴趣拓展。',[200,203],[
 s('field','A field supplies reversible nonzero coefficients','为什么消元总要求除数不为零？','数域保证非零系数都能合法倒转。',
  callout('Field',t`A field F has commutative addition and multiplication, additive identity 0, multiplicative identity 1≠0, additive inverses for all elements and multiplicative inverses for every nonzero element. Both operations are associative and multiplication distributes over addition.`),
  p('R、C、Q都是域。线性相关关系里“挑一个非零系数并除过去”，正是使用域的乘法可逆性；若换成不具备这份性质的系数系统，许多证明就需要重写。')),
 s('binary','Arithmetic modulo two is consistent','1+1=0不是随意修改一条规则','全部运算一起按模2计算。',
  p('F₂={0,1}的加法与乘法是整数运算后取模2：1+1=0，1·1=1。唯一非零元素1的倒数还是1，所有域公理成立。每个元素的相反数就是自己。'),
  table(['a,b','a+b in F₂','ab in F₂'],[['0,0','0','0'],['0,1','1','0'],['1,0','1','0'],['1,1','0','1']]),
  p('这类代数在二进制校验等问题中很自然，但本篇只讨论精确的模2规则，不把它与实数概率、连续信号或通常大小次序混用。')),
 s('vectors','Finite-dimensional can now also mean finitely many vectors','二维空间为什么有时只有四个向量？','对象数量取决于系数域。',
  p(t`F₂²恰好有(0,0)、(1,0)、(0,1)、(1,1)四个向量。标准基仍有两项，维数仍是2；因为每个系数只有两种选法，总向量数为2²。`),
  p(t`一般在有q个元素的有限域上，n维空间有qⁿ个向量；Rⁿ即使n有限，仍有无穷多个向量。因此“有限维”与“有限集合”不能当作同义词。`)),
 s('dependence','The same entries can have different linear relations','系数规则会改变独立性','不能只看矩阵外形相同。',
  p(t`在R²，(1,1)与(1,−1)无关；在F₂里−1=1，两向量变成相同的(1,1)，于是相关。对应行列式在R中是−2，到了F₂就等于0。`),
  p('这说明数域会改变基、秩、特征值与分裂情况。写下一组向量以后，不说明系数在哪个域中，问题本身就可能没有唯一含义。')),
 s('not-a-field','Not every modular system is a field','模4为什么不能照搬同一理论？','非零元素也可能没有乘法逆。',
  p('在Z/4Z里，2不是0，却有2·2=0，因此不存在2的乘法逆。若在等式2x=2y里随便约掉2，就会出错：取x=0、y=2即可看到两边都为0而x≠y。'),
  p('模素数p的整数系统构成域；模合数一般不构成域。系数换成环时会进入模的理论，不能不加说明地把它当成普通向量空间。')),
 s('geometry','Linear algebra can survive without Euclidean geometry','代数规则相同，不代表长度规则也能照搬','正定、大小和共轭都需要额外结构。',
  p('生成、无关、有限维基和交换论证主要依赖域运算，可以用于F₂。通常的实数正负大小、欧氏长度和以非负为核心的正定内积，则不能直接照搬到任意域。'),
  p('回到主线时，继续明确使用R或C；兴趣拓展的作用是揭示哪些结论依赖域结构，哪些额外依赖实数、复数或内积，而不是增加一套需要死记的例外。'))
],['域保证所有非零标量可逆，支撑消元和线性关系中的除法。','F₂等有限域也有向量空间，维数与对象总数仍是不同概念。','数域改变可改变独立性；长度与正定结构不能无条件推广。'],['complex-scalars','dimension','inner-product-fields'],16)
];
