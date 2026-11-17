import {p,m,callout,proof,table,section as s} from './lesson-types';
import {linearLesson as L} from './mth107-authoring';
const t=String.raw;

export const linearSpaceLessons=[
L('real-vectors','一份记录可以同时包含温度、速度和位移。把多个数字放进同一个有序对象以后，数学便能讨论它们怎样一起变化；箭头只是这种结构的一种图像。',[17,20],[
 s('tuple','Several components make one vector','多个分量组成一个对象','先固定分量的数目与顺序。',
  callout('Real coordinate space',t`For an integer $m\ge0$, $\mathbb R^m$ consists of ordered m-tuples of real numbers. Equality is componentwise. Its standard addition and scalar multiplication are also componentwise.`),
  p('对m=2，(3,2)既可以画成从原点出发的箭头，也可以只表示一份含两个数字的记录。解释它代表什么，需要应用背景；向量运算本身只用已固定的分量规则。')),
 s('operations','Add matching roles and scale all components','相加与缩放为什么逐项进行？','每个位置必须保留同一角色。',
  m(t`(x_1,\ldots,x_m)+(y_1,\ldots,y_m)=(x_1+y_1,\ldots,x_m+y_m),\qquad a(x_1,\ldots,x_m)=(ax_1,\ldots,ax_m).`),
  p(t`例如 $(1,2)+2(3,-1)=(7,0)$。若把它看成位移，就是两次移动的合成；看成一份记录，则是各对应分量按同样权重叠加。不同维数的元组不能直接相加。`)),
 s('zero','The zero tuple records no change','没有变化与没有对象不同','相反向量负责撤销加法。',
  p(t`零向量为 $(0,\ldots,0)$，满足v+0=v。相反向量是−v，满足v+(−v)=0。零向量是空间中的一个元素，不是空集，也不是“什么都没写”。`),
  p('在位移模型里，走v再走−v回到起点。若记录的是变化量，正负缩放很自然；若记录的是不能为负的实际数量，合法状态集合可能只是Rᵐ的一部分，并不自动构成子空间。')),
 s('standard','Each coordinate has its own basic direction','标准方向怎样拼出所有记录？','存在性可以直接构造，唯一性来自逐项比较。',
  m(t`e_j=(0,\ldots,0,1,0,\ldots,0),\qquad v=x_1e_1+\cdots+x_me_m.`),
  p('eⱼ只在第j个分量放1。给定v，取对应分量作为系数即可拼出v；若另一份系数组合也给出v，逐分量比较便知道每个系数仍是xⱼ。这就是标准基的存在与唯一。')),
 s('geometry','Coordinates are not yet a choice of distance','数字列不自动决定重要性','长度、角度需要额外的几何约定。',
  p('同样的一份记录里，一个分量可能按米计，另一个按秒计。直接平方相加是否有实际意义，需要说明尺度与评价标准。向量空间先保留线性组合；内积章节才会进一步规定长度和正交。'),
  p('对m=0，可把R⁰理解为只含一个空元组的零空间。这个边界允许维数为0，不必把所有结论都默认限制在至少一维。')),
 s('beyond','What survives without arrows?','从坐标走向抽象向量空间','保留运算规律，而不是固守某种外形。',
  p('多项式可以逐项相加，矩阵可以逐位置相加，函数可以逐点相加。它们也有零对象和缩放规则，所以可以复制坐标向量中同样的线性推理。'),
  p('接下来抽象定义会问这些运算满足哪些规律。不要先问一个对象像不像箭头，而要问它能否与同类对象一致地相加、缩放。'))
],['Rᵐ的元素是有序m元组，运算按对应分量进行。','零向量是一个合法元素；实际非负状态范围未必是子空间。','坐标的线性结构与长度角度的选择需要区分。'],['complex-scalars','vector-space'],14),

L('complex-scalars','同一批复数，为什么有时只算一维，有时却算二维？变化的不是对象，而是你允许用什么数去乘它们；标量域决定了哪些方向能够由已有材料生成。',[20,22],[
 s('numbers','A new scalar permits a new kind of multiplication','复数把旋转也编码进乘法','先掌握i的规则，再区分标量与向量的角色。',
  callout('Complex numbers',t`A complex number has the form $z=a+bi$ with $a,b\in\mathbb R$ and $i^2=-1$. Addition is componentwise and multiplication distributes using this identity.`),
  p(t`例如 $(1+2i)+(3-i)=4+i$，$(1+i)(1-i)=2$。在复平面里乘i把(a,b)变成(−b,a)，可以解释为旋转90度；但复数首先是一套精确代数规则。`)),
 s('field','Which coefficients are legal?','标量域不是可以省略的背景','同一个对象允许哪些系数，需要先说明。',
  p('把C当作R上的向量空间，系数只能取实数；把C当作C上的向量空间，系数可以取任何复数。向量集合相同，但允许的组合能力不同。'),
  m(t`\mathbb C=\operatorname{span}_{\mathbb R}\{1,i\}=\operatorname{span}_{\mathbb C}\{1\}.`)),
 s('independence','The same pair can change from independent to dependent','为什么(1,i)的独立性会改变？','检查的是允许系数中的零关系。',
  proof('Field dependence of independence',t`Consider the family (1,i) in C.`,'Compare its independence over R and C.',[
   {title:'Use real coefficients',body:t`If a,b∈R and a+bi=0, equality of real and imaginary parts forces a=b=0. Thus (1,i) is independent over R.`,why:'实数系数无法单靠1生成虚方向。'},
   {title:'Allow complex coefficients',body:t`Over C, the relation $i\cdot1+(-1)\cdot i=0$ uses nonzero coefficients. Thus the same family is dependent over C.`,why:'i本身现在可以作为系数，原先缺少的方向可以由数乘提供。'}
  ],'Independence is always relative to a scalar field.')),
 s('conjugate','Conjugation repairs the notion of squared magnitude','为什么复数长度不能直接用z²？','共轭为后面的正定内积作准备。',
  m(t`\overline z=a-bi,\qquad z\overline z=a^2+b^2,\qquad |z|=\sqrt{a^2+b^2}.`),
  p('若直接把i平方当作长度平方，会得到−1。乘上共轭才得到非负实数，这也是复内积里出现共轭的原因。本课后续采用第一变量线性、第二变量共轭线性的约定。')),
 s('subspace','A real-looking subset may fail over C','同一子集怎样改变子空间资格？','缩放必须接受全部允许标量。',
  p('R作为C中的子集，是C作为实向量空间时的子空间；但不是C作为复向量空间时的子空间，因为1在R中，允许标量i乘上它却得到不在R中的i。'),
  p('所以检查一个子空间时，只验证实数倍不够，除非标量域本来就是R。复数域中的基、维数和特征向量也都需要遵守同一原则。')),
 s('scope','Changing the field can change the answer','数域贯穿整门课','维数、独立性和特征值都受影响。',
  p('dim_R C=2，dim_C C=1，两个结论都正确。以后实平面上的90度旋转没有实特征向量，同一矩阵作用于C²却有复特征向量，也不是定理矛盾，而是数域改变。'),
  p('在每次定义空间或写线性组合之前，先固定F。若一个结论只适用于实数或复数，不要把它默默推广到任意域。'))
],['标量域规定合法系数，同一向量族的独立性与维数可以随之改变。','复数共轭使z乘其共轭成为非负实数。','子空间必须对整个标量域的缩放封闭。'],['vector-space','complex-inner-product','other-fields'],15),

L('vector-space','一段声音、一张矩阵和一个多项式，外形完全不同，为什么能使用同一套线性代数？关键不是它们长得像箭头，而是叠加与缩放遵守同样的规则。',[22,27],[
 s('motivation','Separate the object from its linear behaviour','统一的是运算，不是外形','先确定集合、标量域和两种运算。',
  p('函数f与g可以逐点相加，矩阵A与B可以逐位置相加，多项式p与q可以按同次项相加。在这些系统里，先加后缩放与先分别缩放再相加能给出同一结果。'),
  p('向量空间把这些共同规律集中起来。证明一次只依赖公理的结论，就能同时用于箭头、函数、矩阵等对象，而不必为每种外形重新建立一套理论。')),
 s('axioms','The vector-space axioms','定义精确承诺了哪些一致性？','运算必须先是集合内部的合法规则。',
  callout('Vector space',t`An $\mathbb F$-vector space is a set V with addition $V\times V\to V$ and scalar multiplication $\mathbb F\times V\to V$ satisfying the following axioms for all u,v,w∈V and a,b∈F.`),
  table(['Operation','Required identities'],[['Addition','u+v=v+u; (u+v)+w=u+(v+w); a zero 0 exists; each v has an additive inverse'],['Scalar multiplication','a(u+v)=au+av; (a+b)v=av+bv; (ab)v=a(bv); 1v=v']]),
  p('V非空，因为加法零元必须存在。封闭性已经包含在两个运算的目标范围V中；这不是说任意子集继承运算后也会自动封闭。')),
 s('example','A polynomial behaves like a vector','用熟悉对象检查抽象规则','所有系数同时参与线性运算。',
  p(t`在实系数次数不超过2的多项式集合里，取 $p=1+x$、$q=x^2-x$，则 $2p+q=2+x+x^2$，仍在集合中。零元素是零多项式，相反元素是逐项变号后的多项式。`),
  p('加法交换、结合与两种分配律，都由实数系数的对应性质逐项推出。多项式没有天然的一支几何箭头，却完整保留线性结构。')),
 s('deduction','A familiar rule must follow from the axioms','为什么零标量一定送出零向量？','把结论从分配律与消去中推出。',
  proof('Zero scalar and negative scalar',t`Let V be an F-vector space and v∈V.`,t`Prove $0_{\mathbb F}v=0_V$ and $(-1)v=-v$.`,[
   {title:'Expand zero as a scalar sum',body:t`$0_{\mathbb F}v=(0_{\mathbb F}+0_{\mathbb F})v=0_{\mathbb F}v+0_{\mathbb F}v$. Add the additive inverse of $0_{\mathbb F}v$ to both sides to obtain $0_{\mathbb F}v=0_V$.`,why:'不能先把“乘零等于零”当作向量公理；它来自分配律。'},
   {title:'Identify the additive inverse',body:t`$v+(-1)v=(1+(-1))v=0_{\mathbb F}v=0_V$. Hence (-1)v is an additive inverse of v, so it equals −v.`,why:'用相加得零的特征识别相反向量。'}
  ],'Rules familiar from coordinate arithmetic remain true in every vector space.')),
 s('failures','Natural-looking collections can fail','为什么正数或单位圆不是向量空间？','至少指出一条具体失效的公理。',
  p('正实数在通常加法和实数缩放下不构成实向量空间：不含零，而且乘−1会离开集合。单位圆也不是R²的子空间，因为(1,0)缩放2倍会离开圆。'),
  p('若有人为某个集合定义全新的运算，应重新逐条验证；不能仅凭运算符号仍写成+和·，就默认它等于熟悉的加法与乘法。')),
 s('purpose','From allowed combinations to internal structure','公理之后我们真正要研究什么？','先有合法组合，才能谈生成、冗余与变换。',
  p('子空间问哪些限制仍保留同一套运算；生成空间问现有材料能表达什么；线性无关问配方里有没有冗余；线性映射问哪些规则保留这些组合关系。'),
  p('向量空间本身还没有规定长度和夹角。许多线性结论完全不需要内积，这也是它们能适用于非几何对象的原因。'))
],['向量由集合、标量域及运算结构确定，不由箭头外形确定。','封闭、零元、相反向量与各分配规则共同保证线性组合一致。','长度和角度是后续内积加入的额外结构。'],['zero-vector','function-spaces','subspace'],18),

L('zero-vector','把一段声音乘零会得到静音，把一个多项式乘零会得到零多项式。“零”不是固定长相的符号，而是在相加时让所有对象保持原样的那一个元素。',[27,28],[
 s('neutral','Define zero by its action','零向量由它做什么来识别','加法的中性元素属于当前空间。',
  callout('Zero vector and additive inverse',t`The zero vector $0_V\in V$ satisfies $v+0_V=v$ for every v∈V. An additive inverse of v is an element w with v+w=0_V; it is denoted −v.`),
  p('在矩阵空间里，零是同尺寸的零矩阵；在函数空间里，零是对每个输入都输出0的函数。把标量0、零向量和空集合区分开，很多看似混乱的公式就会清楚。')),
 s('unique-zero','A space cannot have two different zero vectors','为什么零元唯一？','让两个候选彼此相加。',
  proof('Uniqueness of the additive identity','Suppose z and z′ are both additive identities in V.','Show z=z′.',[
   {title:'Use z′ as the identity',body:'Because z′ is an identity, z+z′=z.',why:'把定义用于合法向量z。'},
   {title:'Use z as the identity',body:'Because z is an identity and addition is commutative, z+z′=z′. Comparing gives z=z′.',why:'同一个和既等于z又等于z′，两个候选只能相等。'}
  ],'The additive identity is unique.')),
 s('unique-inverse','Undoing an addition has one answer','相反向量为什么也唯一？','结合律把两份候选接在一起比较。',
  proof('Uniqueness of the additive inverse',t`Suppose v+w=0_V and v+u=0_V.`,'Show w=u.',[
   {title:'Insert a zero expressed using u',body:'w=w+0=w+(v+u).',why:'v+u是零，可以作为加法中性元素代入。'},
   {title:'Regroup and cancel',body:'w+(v+u)=(w+v)+u=0+u=u.',why:'加法结合与交换允许把已知相消的一对放在一起。'}
  ],'Each vector has exactly one additive inverse.')),
 s('scalar-zero','Two kinds of zero meet in scalar multiplication','标量零与向量零怎样联系？','公式相似，但对象的类型不同。',
  m(t`0_{\mathbb F}v=0_V,\qquad a0_V=0_V,\qquad(-a)v=-(av).`),
  p('第一式让任意向量被零系数消掉；第二式说明零向量缩放后仍为零。若a≠0且av=0，乘上a⁻¹可得v=0；这一步依赖非零标量可逆。')),
 s('empty-basis','The smallest space has a zero but no basis vectors','为什么零空间的基是空族？','空间非空，不代表基必须非空。',
  p('零空间{0_V}含一个元素。空线性组合按约定等于零，所以空族能生成零空间，而且没有非平凡零关系，因而是基。族(0_V)却线性相关，因为1·0_V=0_V。'),
  p('这解释了dim{0}=0，而不是1。维数数的是独立方向，不是空间里元素的数量。')),
 s('kernel','Zero lets arbitrary comparisons meet at one point','为什么线性理论经常把问题搬到零？','两个对象相同，可以转成差为零。',
  p('两个向量u=v等价于u−v=0。两份配方给同一结果，作差后成为零关系；两个输入被线性映射送到同一输出，作差后进入核。零于是成为统一检查冗余与碰撞的基准。'),
  p('后面的齐次方程组、线性无关与核，虽然问法不同，都借助这个把比较转成相消的动作。'))
],['零向量是当前空间唯一的加法中性元素。','每个向量的相反向量唯一；零标量与零向量属于不同类型。','零空间含一个元素，但没有非零独立方向，所以维数为0。'],['independence','kernel'],14),

L('function-spaces','你可以把两段随时间变化的声音逐时刻叠加。线性代数并不要求向量只有两三个坐标：一整条函数，也可以作为一个向量参与运算。',[24,26],[
 s('pointwise','Treat the whole function as one vector','对象是一整条规则，不是某个函数值','域和值域必须固定。',
  callout('Function space',t`For a fixed set X and field F, the set $\mathbb F^X=\{f:X\to\mathbb F\}$ is a vector space under $(f+g)(x)=f(x)+g(x)$ and $(af)(x)=af(x)$.`),
  p('在声音模型里，X可以表示时间，f(t)表示该时刻的信号值。这里运算的是整条信号；f(t)只是在某一时刻读出的一个标量。负倍数可理解为反相，现实设备的削波等非线性效果暂不纳入。')),
 s('example','Combine signals without changing their role','逐点相加怎样形成新函数？','同一输入位置上的数值参与运算。',
  p(t`取f(x)=x、g(x)=x²，则 $(2f-g)(x)=2x-x²$。新对象仍是R→R的函数；不能把2f−g只理解成在某个固定x算出的一个数。`),
  p('零向量是恒零函数，而不是任意有一个零点的函数。f(x)=x虽然在0处取零，却不是函数空间里的零元素，因为它在其他位置并不恒为零。')),
 s('polynomials','A degree bound creates a finite-dimensional space','为什么限制最高次数后只需有限材料？','每个系数对应一份基本多项式。',
  callout('Polynomial space',t`Let $\mathcal P_d(\mathbb F)$ be the formal polynomials of degree at most d, including the zero polynomial. Every element has a unique expression $a_0+a_1x+\cdots+a_dx^d$. Thus $(1,x,\ldots,x^d)$ is a basis.`),
  p('对d=2，虽然允许无穷多个实系数组合，只需要1、x、x²三份材料，维数为3。维数不是多项式的最大次数本身，而是需要独立指定的系数数量。')),
 s('closure','A bound survives addition; exact degree may not','“次数至多”与“次数恰好”为什么不同？','最高项可能在叠加时抵消。',
  p(t`若p、q的次数都至多d，ap+q不会出现更高次项，因此仍在P_d中。但“次数恰为2”的多项式集合不是子空间：x²与−x²相加得到零，零不满足恰为2的要求。`),
  p('类似地，所有连续实函数在共同域上对有限线性组合封闭；“只取正值的连续函数”却不对负系数封闭。检查范围限制是否保留运算，比看对象是否熟悉更重要。')),
 s('infinite','Finite combinations are not infinite expansions','多项式空间为什么可以无限维？','材料无限，不等于一次允许无限相加。',
  p(t`不限制次数的多项式空间P(F)需要1、x、x²……无限多种基本材料，但每个多项式仍只用有限项。若先取有限个多项式，它们都有某个共同最高次数d，就生成不了x^(d+1)。`),
  p('把函数写成无穷级数，还需指定收敛意义；这不是代数向量空间定义自动提供的操作。不要把有限线性组合与傅里叶级数、泰勒级数的收敛问题混成一个概念。')),
 s('fields','Formal polynomials need not be distinct functions on every field','为什么偶尔要强调“形式多项式”？','在有限域上，不同表达式可能给出相同函数。',
  p('在R或C上，多项式作为表达式与对应函数可以自然识别；在有限域F₂上，x²−x对每个域元素都取0，却不是形式上的零多项式。因此一般数域里，系数构成的多项式空间与全部多项式函数不能无条件混用。'),
  p('本课主线的R、C例子中，先用系数逐项比较即可。后续抽象空间、线性映射和特征理论都可作用于这些函数或多项式向量。'))
],['函数空间的运算逐点定义，零向量是恒零函数。','次数至多d的形式多项式有d+1个基本方向。','无限维空间里的代数线性组合仍只使用有限项；无穷展开需要额外收敛结构。'],['subspace','finite-dimensional','other-fields'],16)
];
