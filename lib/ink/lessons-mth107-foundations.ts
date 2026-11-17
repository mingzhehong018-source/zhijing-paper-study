import {p,m,callout,proof,table,section as s} from './lesson-types';
import {linearLesson as L} from './mth107-authoring';
const t=String.raw;

export const linearFoundationLessons=[
L('sets','同一批人，按选课名单看是一组，按座位看又是一组。集合先抛开顺序、重复和描述方式，只保留一件事：哪些对象属于这里。',[2,3],[
 s('membership','Decide what belongs','先固定对象与范围','集合提供的是成员判定，不是排列方式。',
  p('把选了线性代数课的人组成集合A。某位学生是否在A中，是成员问题；谁坐在第一排、名单按姓名还是学号排序，都不改变这个集合。若同一名字被重复录入两次，作为集合也不会因此多出一个成员。'),
  callout('Set membership and inclusion',t`For a set A, $x\in A$ means that x is an element of A. For sets A,B, $A\subseteq B$ means $\forall x\,(x\in A\Rightarrow x\in B)$.`)),
 s('levels','An element and a collection occupy different levels','元素与一组元素不能混为一层','成员关系与包含关系回答不同的问题。',
  p(t`若 $A=\{1,2\}$，则 $1\in A$，而 $\{1\}\subseteq A$。前者拿一个数去查名单，后者拿一份小名单检查是否全部在大名单里。一般不能把这两个符号互换。`),
  p(t`也允许把集合本身当元素：对 $B=\{\{1\},2\}$，有 $\{1\}\in B$，但 $1\notin B$。括号改变了对象层次；后面的函数空间、商空间也会把复杂对象整体当作元素。`)),
 s('equality','Equality is determined by members','描述不同，集合仍可能相同','证明集合相等，就比较两边是否拥有相同成员。',
  proof('Double inclusion',t`Let A,B be sets.`,t`Prove $A=B$ iff $A\subseteq B$ and $B\subseteq A$.`,[
   {title:'Read equality in both directions',body:'If A=B, every member of either is a member of the other.',why:'相等允许替换集合名称，得到两个包含关系。'},
   {title:'Compare an arbitrary object',body:t`Conversely, the two inclusions give $x\in A\iff x\in B$ for every object x. Thus A and B have exactly the same elements, so A=B.`,why:'集合的外延相等只由成员决定，不依赖列举次序。'}
  ],'Two descriptions define the same set exactly when both inclusions hold.')),
 s('empty','The empty set is not a set containing zero','没有成员，与有一个零成员不同','空集和零空间的区分会反复出现。',
  p(t`$\varnothing$没有元素，而 $\{0\}$有一个元素0。因为空集没有违反包含条件的成员，所以 $\varnothing\subseteq A$ 对任意集合A成立。这不说明 $\varnothing\in A$。`),
  p('零向量空间{0}按定义只含零向量，是单元素集合，并不是空集。一般的子空间或线性映射的核都必须含零向量，却不一定只有零向量；例如零映射的核是整个输入空间。自然数在MTH107中从0开始；集合是否为空要查成员，不能凭某个成员等于0来判断。')),
 s('linear-language','A vector space starts with a set, but needs more','集合只是线性结构的第一层','成员判定以后，还要说明运算。',
  p('在R²中，横轴上的点组成集合，单位圆上的点也组成集合。仅知道它们都是点集，还不能决定谁能成为子空间；接下来需要问：相加、缩放后是否还留在原集合。'),
  p('读后续定义时，先分清它在谈一个对象、一个集合，还是一族集合。像、核、生成空间、特征空间都建立在这份成员语言上。'))
],['成员关系判断一个对象是否在集合里；包含关系检查一份集合中的所有元素。','集合相等用双包含证明；空集与只含零的集合不同。'],['set-operations','families','subspace'],11),

L('set-operations','搜索“参加吉他社或摄影社的人”，与搜索“两个社都参加的人”，会得到不同名单。并与交的本质，是把逻辑里的“或”和“且”变成集合运算。',[3,4],[
 s('rules','Build a new membership rule','先说清楚谁有资格进入','运算的意义由一个任意元素的条件决定。',
  callout('Union, intersection and difference',t`$A\cup B=\{x:x\in A\text{ or }x\in B\}$; $A\cap B=\{x:x\in A\text{ and }x\in B\}$; $A\setminus B=\{x:x\in A\text{ and }x\notin B\}$.`),
  p('并集里的“或”允许两边都满足。差集不是数值相减：A∖B保留在A中却不在B中的对象，换成B∖A一般得到另一份名单。')),
 s('worked','Follow one member through the operations','用具体名单拆开三种运算','同一对象可以满足不同组合条件。',
  p(t`取 $A=\{1,2,3\}$、$B=\{3,4\}$，则 $A\cup B=\{1,2,3,4\}$、$A\cap B=\{3\}$、$A\setminus B=\{1,2\}$。成员3在并中只出现一次，也属于交，却不属于A∖B。`),
  p(t`若固定全集Ω，补集是 $A^c=\Omega\setminus A$。离开全集就说“所有不在A里的对象”，范围可能含糊。例如把学生名单取补集，默认范围应是指定学生群体，而不是宇宙中的全部对象。`)),
 s('reasoning','Translate a set identity into logic','为什么分配律成立？','逐个元素检查，避免只凭画图。',
  proof('Intersection distributes over union','Let A,B,C be subsets of a fixed universe.',t`Prove $A\cap(B\cup C)=(A\cap B)\cup(A\cap C)$.`,[
   {title:'Unpack membership on the left',body:t`$x\in A\cap(B\cup C)$ iff $x\in A$ and ($x\in B$ or $x\in C$).`,why:'按交和并的定义展开。'},
   {title:'Distribute the logical conditions',body:t`This is equivalent to ($x\in A$ and $x\in B$) or ($x\in A$ and $x\in C$), which says $x\in(A\cap B)\cup(A\cap C)$.`,why:'同一个x贯穿全部判断，没有中途换对象。'}
  ],'The membership conditions agree for every x.')),
 s('negation','Negating all is not the same as negating some','补集怎样交换并与交','德摩根律说明条件失败的方式。',
  m(t`(A\cup B)^c=A^c\cap B^c,\qquad(A\cap B)^c=A^c\cup B^c.`),
  p('不参加任何一个社团，要求两边都不参加；没有同时参加两个社团，只需至少有一边没参加。这个区别会变成后面否定全称、否定存在命题时的同一套逻辑。')),
 s('subspaces','Union and sum are different constructions','子空间的并为什么常常失败？','名单合并不等于允许混合两边的向量。',
  p('在R²里，横轴与纵轴的并只保留两根轴。(1,0)与(0,1)都在里面，相加后的(1,1)却不在；因此这个并不是子空间。'),
  p('两轴的和U+W则允许从两边各取一个向量再相加，能得到整个平面。集合运算会帮你说清楚范围，但线性运算要求进一步检查封闭性。'))
],['并、交、差对应或、且、且不；补集依赖全集。','证明集合恒等式可以逐元素转成逻辑等价。','子空间的并与子空间的和不同。'],['quantifiers','subspace-sum'],12),

L('families','播放列表里同一首歌可以出现两次，歌单的第一首和第二首也不能随便交换。集合不记录这些信息，指标族会把位置和对象一起保留下来。',[4,5],[
 s('positions','Keep the label as well as the value','一份名单为什么还需要位置？','指标说明在哪个位置放了什么。',
  callout('Indexed family',t`A family $(x_i)_{i\in I}$ is an assignment of an object $x_i$ to each index $i\in I$, equivalently a function $I\to X$ when all objects belong to X.`),
  p('I是指标集，xᵢ是第i个位置上的对象。指标可以是1、2、3，也可以是其他标签。族不自动意味着有大小顺序；当I={1,…,n}并采用自然顺序时，就得到有限有序族或列表。')),
 s('repetition','Equal entries need not be the same position','重复元素不会把两个位置合并','族与其值域集合不能互换。',
  p(t`族 $(2,2,5)$有三个位置，值域集合却是 $\{2,5\}$，只有两个元素。交换前后得到 $(5,2,2)$，作为有序族已经不同，但值域集合没变。`),
  p('后面的基和坐标依赖顺序。把一组基的前两项交换，向量本身没有变，但坐标前两项必须跟着交换；若把有序族直接当成集合，便丢掉了这份约定。')),
 s('equality','Compare families index by index','族相等要比较相同位置','值域相同只是一份较弱信息。',
  p(t`同一指标集上的族 $(x_i)$与 $(y_i)$ 相等，要求对每个i都有 $x_i=y_i$。例如 $(1,2)$与 $(2,1)$不相等，虽然两者的值域都是 $\{1,2\}$。`),
  p('若连指标集都不同，就先交代如何对应指标。两个集合一样大，可以通过重编号比较，但“存在一种重编号使两族一致”与“原来的族已经相等”不是同一个断言。')),
 s('finite-support','An infinite family does not demand an infinite sum','无限多份材料，不代表一次全都相加','代数线性组合只使用有限支持。',
  p(t`族 $(1,x,x^2,\ldots)$有无限多个成员，但多项式 $2-3x+x^4$只使用三个非零系数。一般线性组合要求只有有限多个系数非零，除非另外引入收敛概念。`),
  m(t`2\cdot1-3\cdot x+1\cdot x^4,\qquad\text{support}=\{0,1,4\}.`)),
 s('independence','Repeating a vector creates redundancy','两个位置放同一个向量，会发生什么？','线性关系能识别位置上的重复。',
  p(t`若 $v_1=v_2$，则 $1v_1-1v_2=0$，系数却不全为零，所以这个族线性相关。把它改成值域集合以后，重复成员被删去，原来的线性相关关系也可能消失。`),
  p('因此读“这族向量是否无关”时，应先保留全部指标和重复位置，再检查零关系；不能先去重，再当作回答原问题。'))
],['族保存指标与取值，允许不同位置拥有相同值。','有序基的顺序决定坐标顺序。','无限指标族的代数线性组合仍只用有限个非零系数。'],['cartesian','independence','coordinates'],12),

L('cartesian','经纬度两个数字交换位置，可能就到了另一个地方。笛卡尔积保留的不只是两个值，还保留谁是第一项、谁是第二项。',[5,6],[
 s('definition','An ordered pair stores two roles','两个位置，各自有范围','顺序属于对象本身。',
  callout('Cartesian product',t`For sets A,B, $A\times B=\{(a,b):a\in A,\ b\in B\}$. Ordered pairs satisfy $(a,b)=(c,d)$ iff a=c and b=d.`),
  p('第一项来自A，第二项来自B。若A是学生集合、B是课程集合，A×B里的一个元素是“一位学生和一门课程”的配对，而不是一份把学生、课程混在一起的名单。')),
 s('example','List the possible pairings','把所有组合逐一列出','乘积不是把两边的成员简单相加。',
  p(t`若 $A=\{1,2\}$、$B=\{u,v\}$，则 $A\times B=\{(1,u),(1,v),(2,u),(2,v)\}$。有限时有 $|A\times B|=|A||B|$，因为每个第一项都能与每个第二项配对。`),
  p('若任一因子为空，便没有合法有序对，整个乘积为空。A×B与B×A通常不是同一个集合，但有自然的一一对应(a,b)↦(b,a)。')),
 s('coordinates','A tuple is one object with several components','多分量记录仍然是一个元素','从二元组走到坐标空间。',
  m(t`\mathbb R^m=\{(x_1,\ldots,x_m):x_j\in\mathbb R\}.`),
  p('R³的一个元素不是三个彼此无关的对象，而是一份带三个有序分量的完整记录。两个三元组相等，必须所有对应分量都相等；这正是向量方程可以逐项比较的原因。')),
 s('graph','A function graph is a set of ordered pairs','函数图像怎样嵌进乘积？','规则把每个输入配到一个输出。',
  p(t`对函数 $f:A\to B$，图像是 $\Gamma_f=\{(a,f(a)):a\in A\}\subseteq A\times B$。不是A×B的每个子集都能成为函数图像：每个输入必须出现，而且只能配一个输出。`),
  p('如果有(a,b₁)、(a,b₂)且b₁≠b₂，同一输入就产生两种输出；如果某个a完全没有配对，函数在它上面就没有定义。')),
 s('operations','A product set does not supply its own algebra','坐标外形不自动带来线性结构','还必须定义相加和缩放。',
  p('R²可以逐分量相加、缩放，因此构成实向量空间；学生×课程虽然也是笛卡尔积，却没有天然的“两个学生相加”运算。乘积只提供对象的组织方式。'),
  p('矩阵空间和函数空间以后也会使用按位置运算。关键不是对象看起来像一串数字，而是所定义的运算是否满足向量空间的规则。'))
],['有序对相等要求对应分量分别相等。','函数图像是乘积的特殊子集，要求每个输入恰有一个输出。','笛卡尔积提供分量结构，不自动提供向量空间运算。'],['functions','real-vectors'],11),

L('quantifiers','每个人都有适合自己的学习方法，不代表存在一种方法适合所有人。两句话用的是同一批对象，承诺却不同；量词顺序记录了答案可以依赖谁。',[6,7],[
 s('order','Who chooses first?','先给目标，还是先固定答案？','存在对象能否依赖前面的全称变量，决定句子的强弱。',
  callout('Quantifier order',t`$\forall x\in A\ \exists y\in B:P(x,y)$ permits y to depend on x. In $\exists y\in B\ \forall x\in A:P(x,y)$, one fixed y must work for all x.`),
  p(t`在实数中，$\forall x\ \exists y:y>x$成立，取y=x+1即可；$\exists y\ \forall x:y>x$不成立，因为给定y后可以取x=y。区别不在“都说了大于”，而在y能不能跟着x改变。`)),
 s('linear-promises','Read spanning and independence as promises','线性代数定义里的量词在承诺什么？','存在与唯一各自防止一种失败。',
  p(t`生成要求 $\forall v\in V\ \exists(c_1,\ldots,c_n):v=\sum c_jv_j$。每个目标可以使用自己的系数，不要求同一份配方适合全部向量。`),
  p(t`无关要求对所有系数，只要 $\sum c_jv_j=0$，就必须全部cᵢ=0。它不是找到一份全零配方；全零配方本来就存在，关键是排除其他配方。`)),
 s('negation','A failed universal statement needs one witness','否定时怎样翻转量词？','把“每个都能”改成“存在一个不能”。',
  m(t`\neg(\forall x\ P(x))\iff\exists x\ \neg P(x),\qquad\neg(\exists x\ P(x))\iff\forall x\ \neg P(x).`),
  p(t`不生成的准确说法是 $\exists v\in V\ \forall(c_j):v\ne\sum c_jv_j$。找到某个目标的一份失败配方不够，因为可能还有其他成功配方；必须证明这个目标任何配方都失败。`)),
 s('implication','A condition is not its converse','充分与必要要看箭头方向','推出结论，不表示结论能反查原因。',
  p(t`“If P then Q”写作 $P\Rightarrow Q$；“P only if Q”也写作 $P\Rightarrow Q$，说明Q是P的必要条件。等价要求两边都成立，写作 $P\iff Q$。`),
  p('例如“线性无关且生成⇒是基”来自定义；“生成⇒是基”却漏掉了唯一性。否定P⇒Q，要同时给出P成立而Q不成立的情形，不是随便找到一个Q失败的对象。')),
 s('proof','Translate the quantifiers into an argument','从量词自然读出证明的动作','全称取任意，存在给构造，唯一比较两份。',
  table(['Claim','What an explanation must do'],[['For every x','Fix an arbitrary allowed x; do not assume special features'],['There exists y','Construct y or establish its existence'],['There exists exactly one y','Prove existence, then compare any two possible choices'],['P iff Q','Prove both implications']]),
  p('这套读法贯穿课程。基的唯一表示、直和的唯一分解、坐标映射和最近点定理，都需要把存在、唯一和适用范围分开处理。'))
],['量词顺序决定对象能依赖谁。','否定生成需要一个任何配方都表示不了的目标。','唯一性要比较任意两份合法答案，不是只算出一份答案。'],['span','independence','direct-sum'],14),

L('functions','同一个平方公式，为什么有时能反推输入，有时又不能？函数不只是一行计算式，还包括允许哪些输入，以及声明哪些输出作为目标。',[7,8],[
 s('three-parts','A rule has a domain and a codomain','先交代这条规则作用于谁','计算式相同，函数的范围约定仍可不同。',
  callout('Function',t`A function $f:A\to B$ assigns to every $a\in A$ exactly one value $f(a)\in B$. A is the domain; B is the codomain.`),
  p('“每个”排除输入缺席，“恰好一个”排除输出含糊。不同输入允许得到相同输出；这个额外限制由单射负责，不属于函数的基本定义。')),
 s('square','Change the range, change the promise','平方函数怎样随范围改变？','公式没有变化，反查与覆盖能力却可能变化。',
  p(t`$f:\mathbb R\to\mathbb R$，f(x)=x²，是函数，但正负输入会合并，负输出也到不了。若改成 $g:[0,\infty)\to[0,\infty)$，g(x)=x²，则每个目标都有唯一来源。`),
  p('前一个失败不是平方运算算错了，而是域与陪域提出了不同要求。讨论核、像和可逆性时，同样必须先固定输入空间与输出空间。')),
 s('image','Distinguish declared targets from actual outputs','陪域与像不能混用','实际到达的结果只是声明范围的一部分。',
  m(t`f(A)=\{f(a):a\in A\}\subseteq B.`),
  p(t`对平方函数 $\mathbb R\to\mathbb R$，陪域为R，像为 $[0,\infty)$。把陪域改为像会让函数满射，但不会让原本合并的正负输入突然可区分。`)),
 s('equality','Two functions must agree everywhere in their domain','几个数值相同，不等于规则相同','函数相等是一份全域承诺。',
  p(t`在相同域与陪域约定下，f=g要求 $\forall a\in A, f(a)=g(a)$。例如x和x²在0与1处相同，却不是R上的同一函数；取x=2就能区分。`),
  p('后面两条线性映射若在一组基上相同，就能推出全空间相同，是因为线性和基共同提供额外结构。一般函数没有这种仅查有限个点的捷径。')),
 s('well-defined','A written formula may fail to define a function','写出表达式以后，还要检查合法性','定义域不能越过公式的限制。',
  p(t`$x\mapsto1/x$不能声明为R到R上的函数，因为x=0时没有实数输出；$x\mapsto\pm\sqrt x$也没有给出单个输出。选定非负平方根并限制x≥0，才得到一条明确函数。`),
  p('以后定义商空间上的运算，或通过坐标定义映射时，也要检查相同对象的不同表示是否给出同一结果；这种“定义良好”的检查，是函数唯一输出要求的延伸。'))
],['函数由输入域、输出陪域与对应规则共同说明。','每个输入恰有一个输出，不表示不同输入不能合并。','像记录实际输出，可能小于陪域。'],['image-preimage','injectivity','surjectivity'],12),

L('image-preimage','先选一批输入，再看结果，和先规定一种结果，再找哪些输入符合，是两个相反方向的问题。像与原像分别组织这两种信息，原像并不要求规则可逆。',[8,9],[
 s('definition','Push a set forward or pull a condition back','两种方向，两种成员条件','像是输出集合，原像是输入集合。',
  callout('Image and preimage',t`Let $f:A\to B$, $S\subseteq A$, $C\subseteq B$. Define $f(S)=\{f(s):s\in S\}$ and $f^{-1}(C)=\{a\in A:f(a)\in C\}$.`),
  p('f⁻¹(C)里的上标−1是原像记号，并没有声称存在逆函数。即使多个输入得到同一输出，也完全可以把这些输入全部收集起来。')),
 s('square','A square rule makes the difference visible','平方映射的两种搜索','先选来源与先选结果，得出的集合位于不同位置。',
  p(t`取 $f:\mathbb R\to\mathbb R$，f(x)=x²。若S={−2,1}，则f(S)={4,1}；若C={4}，则f⁻¹(C)={−2,2}。后者一次收集两个来源，没有任何矛盾。`),
  p(t`若C=(1,4]，原像为 $[-2,-1)\cup(1,2]$。端点是否保留由原输出条件决定，而不是因为“平方有两个根”就把端点全部包括。`)),
 s('laws','Preimages preserve simultaneous conditions','为什么原像与交运算相容？','同一个输入必须同时通过所有输出检查。',
  proof('Preimages preserve intersections',t`Let $C,D\subseteq B$.`,t`Prove $f^{-1}(C\cap D)=f^{-1}(C)\cap f^{-1}(D)$.`,[
   {title:'Unpack one condition',body:t`$a\in f^{-1}(C\cap D)$ iff $f(a)\in C\cap D$.`,why:'先回到原像的成员定义。'},
   {title:'Separate the output requirements',body:t`This is equivalent to $f(a)\in C$ and $f(a)\in D$, hence to $a\in f^{-1}(C)\cap f^{-1}(D)$.`,why:'两边检查的是同一个输入a的同一个输出。'}
  ],'The identity holds for every function, without injectivity.')),
 s('asymmetry','Forward images may merge different sources','像为什么不能总保留交？','相同输出不一定来自同一个输入。',
  p(t`总有 $f(S\cap T)\subseteq f(S)\cap f(T)$，但反向可能失败。平方映射取S={−1}、T={1}，左边是空集，右边却是{1}。两个来源各自产生相同输出，不代表它们拥有共同输入。`),
  p(t`还应区分 $S\subseteq f^{-1}(f(S))$ 与 $f(f^{-1}(C))=C\cap f(A)$。先去再回可能多带回被合并的输入；先回再去会删掉原本就到不了的输出。`)),
 s('kernel','The kernel is a particular preimage','核是哪个输出条件的原像？','集合语言直接通向线性映射。',
  p(t`对线性映射T，$\ker T=T^{-1}(\{0\})$，而像是T(V)。前者位于输入空间，后者位于输出空间；即使两空间的向量都写成数字列，也不能据此外形把它们互换。`),
  p('以后讨论一个方程Tv=b的全部解，就是求单点集合{b}的原像。可能为空、一个元素或多个元素，分别记录可达性与可区分性。'))
],['原像对任何函数都能定义，不需要逆函数。','原像保留交；像可能因为合并来源而不保留交。','核是零输出的原像，像是全部输入实际达到的输出集合。'],['kernel','image','linear-systems'],14),

L('injectivity','两份不同记录被系统保存成同一个结果以后，还能仅凭结果判断来源吗？单射要求这种混淆根本不会发生：同一个输出至多对应一个输入。',[9,10],[
 s('definition','Prevent input collisions','单射控制的是可区分性','不负责保证所有目标都能到达。',
  callout('Injectivity',t`A function $f:A\to B$ is injective if $\forall a,b\in A, f(a)=f(b)\Rightarrow a=b$. Equivalently, $a\ne b\Rightarrow f(a)\ne f(b)$.`),
  p('定义从“输出相同”倒查“输入必相同”。它允许陪域里有根本到不了的元素；对于能到达的每个输出，只要求来源不能有两份。')),
 s('examples','One formula can pass or fail on different domains','定义域决定碰撞是否被允许','先固定范围，再检查公式。',
  p(t`f:R→R，f(x)=2x+1是单射。平方映射R→R却不是，因为1和−1都输出1。限制到[0,∞)后，平方变成单射：若a²=b²且a,b≥0，则a=b。`),
  p(t`把R嵌入R²的规则 $j(x)=(x,0)$也是单射，但到不了(0,1)。这个例子把“能识别来源”和“能覆盖目标”分开。`)),
 s('proof','Compare arbitrary possible sources','怎样证明没有任何碰撞？','挑两个例子不同，无法代替全称结论。',
  proof('An affine scalar rule is injective',t`Let $f:\mathbb R\to\mathbb R$, $f(x)=2x+1$.`,'Prove that f is injective.',[
   {title:'Assume two outputs agree',body:'Take arbitrary a,b with f(a)=f(b). Then 2a+1=2b+1.',why:'不预设a、b的特殊取值，覆盖任何可能碰撞。'},
   {title:'Recover equality of the inputs',body:'Subtract 1 and divide by the nonzero scalar 2 to obtain a=b.',why:'逆向运算有效，排除了两个不同来源。'}
  ],'Every output collision forces the inputs to coincide.')),
 s('failure','One genuine collision disproves injectivity','反例需要两份不同来源','输出相同而输入不同才构成证据。',
  p('要否定单射，给出a≠b且f(a)=f(b)。只找f(a)=f(a)没有作用，也不能因为图上曲线弯曲就断言它不单射；例如x³在R上虽弯曲，仍然严格单调且单射。'),
  p('陪域缩小到像，不会消除原有碰撞；缩小定义域则可能消除碰撞。前者删去用不到的输出标签，后者实际删掉部分可能来源。')),
 s('linear','Linearity moves every collision to zero','为什么线性映射只查核就够？','对一般函数无效的捷径，需要线性支撑。',
  m(t`T(a)=T(b)\iff T(a-b)=0.`),
  p('线性让“任意两处的碰撞”变成“一个差是否落在核中”。若核只有零，差只能为零，输入便相同。一般函数如x²虽然零点只有0，却仍会把1和−1合并，所以不能把零点判别照搬过去。'))
],['单射要求同一输出的来源至多一个，不保证每个目标有来源。','证明从任意相同输出出发；反例需两份不同输入。','线性映射的单射可由核只有零刻画。'],['surjectivity','kernel-injectivity'],12),

L('surjectivity','系统承诺支持所有目的地，是否真的每一个都能到达？满射检查的不是来源能否辨认，而是声明出来的目标有没有被遗漏。',[10,11],[
 s('definition','Every declared target needs a source','陪域中的每个元素都要落实','存在来源，不要求来源唯一。',
  callout('Surjectivity',t`A function $f:A\to B$ is surjective if $\forall b\in B\ \exists a\in A:f(a)=b$, equivalently $f(A)=B$.`),
  p('先让对方给出任意目标b，再为这个b找到来源a。来源可以依赖b，也可以有多份；满射没有要求系统把来源区分开。')),
 s('codomain','The codomain sets the standard','同一个平方规则为什么能改变满射性？','目标范围变小，覆盖要求也跟着改变。',
  p(t`x²作为R→R的映射不是满射，因为−1没有实数来源；作为R→[0,∞)的映射则满射，对任意b≥0取a=√b即可。后者仍不是单射，因为正负输入会合并。`),
  p('因此判断“是否满射”时不能省略陪域。把陪域直接改成像，总能使映射满射，但这只是更改目标承诺，并没有创造任何新输出。')),
 s('construction','Solve for an arbitrary target','证明覆盖需要一份合法来源','算出形式以后，别忘记检查它在定义域内。',
  proof('A translated scaling covers the real line',t`Let $f:\mathbb R\to\mathbb R$, $f(x)=3x-2$.`,'Prove that f is surjective.',[
   {title:'Fix a target before choosing the input',body:'Take arbitrary b∈R. Solve 3a−2=b by setting a=(b+2)/3.',why:'这份来源依赖当前目标b，符合量词顺序。'},
   {title:'Check legality and substitution',body:'The candidate a is real, hence belongs to the domain, and f(a)=3(b+2)/3−2=b.',why:'合法性与确实命中目标缺一不可。'}
  ],'Every real target has a real source.')),
 s('failure','A single unreachable target is decisive','找不到，与证明不存在不同','用范围限制排除所有可能来源。',
  p('对x²到R的映射，只需指出任意实数a都满足a²≥0，因此a²不可能等于−1。没有必要逐个试算来源，也不能把“试过几个没找到”当作不存在的证明。'),
  p(t`线性嵌入 $x\mapsto(x,0)$遗漏全部第二分量非零的目标；求和 $(x,y)\mapsto x+y$则覆盖R，例如b由(b,0)达到。后者满射，但有许多相同输出的来源。`)),
 s('rank','The image measures how much of the target is reached','从满射走到像与秩','先看实际可达范围，再比较陪域。',
  p('在线性映射里，像是陪域的子空间。有限维时，满射等价于像与陪域维数相同，因为像已包含于陪域；离开这个包含关系，仅比较两个无关空间的维数并不足够。'),
  p('后面的可逆性要同时有覆盖与可区分性：满射给反查的存在，单射给反查的唯一。'))
],['满射是对整个陪域的覆盖承诺。','证明满射要给任意目标构造合法来源。','改变陪域可以改变满射性，但不会改变已存在的输入碰撞。'],['bijections','image'],12),

L('bijections','一个操作真正可以撤销，需要两件事：你想恢复的状态能找到来源，而且来源不能有两份。双射把“回得去”和“不会认错”合成了一份完整承诺。',[11,13],[
 s('definition','Existence and uniqueness make an inverse','逆向规则为什么能成为函数？','反查每个输出时，必须恰好得到一个输入。',
  callout('Bijection and inverse',t`A bijection $f:A\to B$ is both injective and surjective. Its inverse $f^{-1}:B\to A$ sends b to the unique a satisfying f(a)=b.`),
  p('满射排除“这个输出没有来源”，单射排除“这个输出有两份来源”。缺任意一项，都无法在整个B上定义一条真正撤销f的单值规则。')),
 s('identities','Undo from both ends','为什么要写两个复合恒等式？','分别检查恢复输入和覆盖输出。',
  m(t`f^{-1}\circ f=I_A,\qquad f\circ f^{-1}=I_B.`),
  p('第一式说从任意合法输入出发，先处理再撤销，可以返回原输入；第二式说从任意声明输出出发，先反查再处理，也能回到该输出。两式作用范围不同，不可只凭一个往返就默认另一边也成立。')),
 s('proof','The two identities force a bijection','逆函数条件为什么足够？','两次替换分别恢复单射与满射。',
  proof('Two-sided inverse implies bijectivity',t`Suppose $f:A\to B$, $g:B\to A$, $g\circ f=I_A$, $f\circ g=I_B$.`,'Prove that f is bijective and g is its inverse.',[
   {title:'Separate sources',body:'If f(a)=f(a′), apply g to get a=g(f(a))=g(f(a′))=a′.',why:'左边的恢复保证不同输入不能被合并。'},
   {title:'Reach every target',body:'For b∈B, take a=g(b)∈A. Then f(a)=f(g(b))=b.',why:'右边的恢复为每个目标提供来源。'},
   {title:'Identify the unique reverse rule',body:'The source of b is unique by injectivity, so g(b) is exactly f⁻¹(b).',why:'存在与唯一共同把g确定为逆函数。'}
  ],'A rule is completely reversible exactly when it has a two-sided inverse.')),
 s('square','A domain restriction can make reversal possible','平方怎样得到一条真正的逆？','分支选择要体现在定义域里。',
  p(t`平方 $[0,\infty)\to[0,\infty)$ 的逆是非负平方根。若原定义域仍为R，写“±√b”得到两个候选，不能充当单值逆函数。`),
  p(t`还要区分原像 $f^{-1}(C)$ 与逆函数值 $f^{-1}(b)$。前者总可作为集合定义；后者只有在指定范围上确实存在逆函数时才表示一个输入。`)),
 s('linear','Reversibility can preserve structure','线性双射为什么称为同构？','不仅找回对象，也保留相加和缩放。',
  p('如果T还是线性的，反查得到的逆也会保持线性；因为两个来源的线性组合会被T送到对应输出的线性组合，再由来源唯一性确认。这个证明会在同构章节展开。'),
  p('一般双射只保证对象的一一对应，不自动保留距离、角度或线性结构。换坐标属于更强的线性可逆翻译。'))
],['双射把反查的存在与唯一结合起来。','逆函数要同时满足两个方向的复合恒等式。','原像记号不等于已经拥有逆函数。'],['composition','isomorphism','left-right-inverse'],14),

L('composition','先裁剪照片再旋转，与先旋转再裁剪，可能得到不同结果。复合映射记录操作的先后次序，而不是把两条规则不分方向地放在一起。',[13,15],[
 s('definition','Follow the output into the next input','上一条规则的结果，要被下一条接受','先发生的规则写在右边。',
  callout('Composition',t`For $f:A\to B$ and $g:B\to C$, define $g\circ f:A\to C$ by $(g\circ f)(a)=g(f(a))$.`),
  p('从a出发先算f(a)，再把结果交给g。若下一条规则的定义域没有覆盖实际中间输出，就不能无条件复合；公式看似能拼接，也要检查范围。')),
 s('order','Switching order can change the answer','相同的两种操作，也可能不交换','一个最小例子就能揭示区别。',
  p(t`设f(x)=x+1、g(x)=2x，二者均为R→R。则 $(g\circ f)(x)=2x+2$，而 $(f\circ g)(x)=2x+1$。先加一再翻倍，与先翻倍再加一不同。`),
  p('“复合不交换”不是说每一对规则都不交换，而是不能把交换当作普遍定律。恒等映射会与同一空间上的任意映射交换。')),
 s('associativity','Regrouping is different from reordering','为什么可以改括号，却不能随便换顺序？','结合律不改变实际经过的流程。',
  proof('Associativity of composition',t`Let $f:A\to B$, $g:B\to C$, $h:C\to D$.`,t`Show $(h\circ g)\circ f=h\circ(g\circ f)$.`,[
   {title:'Evaluate the first grouping',body:'For arbitrary a∈A, ((h∘g)∘f)(a)=h(g(f(a))).',why:'先f、再g、最后h，合法中间值由范围链保证。'},
   {title:'Evaluate the second grouping',body:'Also (h∘(g∘f))(a)=h(g(f(a))). Hence the two functions agree on every a.',why:'改变分组没有改变操作顺序，所以逐点值相同。'}
  ],'Composition is associative whenever the indicated domain chain is valid.')),
 s('inverse','Undo a pipeline in reverse order','撤销多个操作时为什么反过来？','最后做的那一步要最先撤销。',
  m(t`(g\circ f)^{-1}=f^{-1}\circ g^{-1}\qquad\text{for bijections }f,g.`),
  p('从最终输出先撤销g，才能回到f的输出；再撤销f，才能回到起点。把逆的顺序照抄原顺序，通常连中间范围都接不上。')),
 s('matrix','Matrix multiplication records the same pipeline','矩阵乘法为什么也有顺序？','右边的矩阵先作用于坐标。',
  p('后面输入坐标先经过矩阵A，再经过矩阵B，合成结果写为BA。矩阵乘法的尺寸条件、结合律与非交换性，都来自这份输入输出流程，而不是一套孤立的计算口诀。'),
  p('一般函数的复合不必保持线性；只有f与g都线性，才能用线性性逐步推出g∘f也线性。'))
],['g∘f先做f，范围必须接得上。','结合律允许改括号，不等于允许交换顺序。','可逆流程的撤销顺序与原流程相反。'],['matrix-product','linear-map'],12),

L('restrictions','只允许非负输入，平方就不再把正负来源混在一起。限制函数没有修改计算公式，却修改了需要检查的世界；恒等映射则给“完全恢复原样”提供精确基准。',[15,16],[
 s('restriction','Keep the rule and remove some inputs','限制改变的是输入范围','保留的每个输入仍按原规则计算。',
  callout('Restriction',t`If $f:A\to B$ and $S\subseteq A$, the restriction $f|_S:S\to B$ is defined by $f|_S(s)=f(s)$.`),
  p('限制通常保留陪域B，像则变成f(S)。若另外把陪域改成f(S)，还进行了陪域缩减；把这两个动作分清，才能判断单射满射为何改变。')),
 s('square','Removing inputs can remove collisions','平方的碰撞怎样消失？','删去造成含糊的另一份来源。',
  p(t`x²在R上不是单射，限制到[0,∞)后成为单射。但若陪域仍是R，它依然不是满射；再把陪域改为[0,∞)，才成为双射。`),
  p('限制一个已经单射的函数，仍会单射，因为剩下输入不可能新增碰撞。限制一个满射函数却可能失去满射性，因为某些目标的全部来源可能被删掉。')),
 s('identity','Doing nothing is still a precise rule','恒等映射不是一个模糊的“1”','它把所在空间的每个对象送回自身。',
  callout('Identity map',t`For a set A, $I_A:A\to A$ is defined by $I_A(a)=a$. For $f:A\to B$, $f\circ I_A=f$ and $I_B\circ f=f$.`),
  p('两个恒等映射的下标不同：输入端用I_A，输出端用I_B。矩阵里的单位阵也要有合适尺寸；不能忽略作用空间，只记住一个符号I。')),
 s('inclusion','Inclusion is not an identity on the bigger set','把小范围放回大范围时发生什么？','数值原样，不代表定义域与陪域相同。',
  p(t`包含映射 $i:S\to A$ 定义为i(s)=s。当S⊆A时，总有 $f|_S=f\circ i$。i与I_S都不改变s的外形，但i的陪域是A，I_S的陪域是S。`),
  p('这个区分会帮助理解子空间嵌入：一个向量仍是原向量，但把它视为哪个空间的元素，会影响满射性和后续复合的类型。')),
 s('linear-scope','A linear restriction needs a linear domain','限制以后还能叫线性映射吗？','定义域也必须是同一数域上的向量空间。',
  p('若T:V→W线性，U是V的子空间，则T|_U仍线性，因为原来的加法与缩放规则在U中仍合法。若只限制到单位圆，圆不是子空间，便不能按本课程定义直接称它为向量空间之间的线性映射。'),
  p('因此“公式看起来线性”与“已经定义了一条线性映射”要分开。对象、范围、运算和规则需要一起交代。'))
],['限制保留公式并缩小输入域，陪域是否改变须另行说明。','恒等映射依赖作用集合，是双向恢复的基准。','线性映射限制到子空间后仍线性，任意子集则未必能作为线性定义域。'],['subspace','linear-map','bijections'],12)
];
