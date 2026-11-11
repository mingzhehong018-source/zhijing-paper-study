export type Entry = [id:string,title:string,zh:string,page:number,summary:string,prerequisites?:string[],kind?:"theorem"|"method"];
export type Unit = {id:string;title:string;zh:string;pages:[number,number];summary:string;groups:{id:string;title:string;zh:string;entries:Entry[]}[]};
// Page numbers below are PRINTED lecture-note pages. PDF page = printed page + 1.
// These are original reading guides, not transcriptions of the notes or complete lessons.
export const curriculum:Unit[]=[
{id:"foundations",title:"Logic & Sets",zh:"逻辑与集合",pages:[2,10],summary:"先掌握数学语言，再用元素与集合描述对象。量词、蕴含与包含关系会贯穿整门分析课程。",groups:[
{id:"logic",title:"Mathematical language",zh:"命题与量词",entries:[
["statements","Statements","命题",2,"命题必须能够判断真假；含变量的表达式需先明确变量的范围。"],
["negation","Negation","否定",2,"否定要准确覆盖原命题不成立的情形，而不是换成一个看起来相反的描述。",["statements"]],
["quantifiers","Quantifiers","量词",2,"∀ 表示所有对象，∃ 表示至少一个；内层对象可以依赖先选定的外层对象。",["statements"]],
["quantifier-negation","Negating quantifiers","量词的否定",3,"逐层交换 ∀ 与 ∃，最后否定谓词；变量范围保持不变。",["quantifiers","negation"]],
["connectives","Logical connectives","逻辑连接词",3,"且、或把命题组成新命题；数学中的或允许两者同时成立。",["statements"]],
["truth-tables","Truth tables","真值表",3,"逐一列出真假组合，可以验证两个命题是否等价。",["connectives"]],
["implication","Implication","蕴含与充分必要",4,"P ⇒ Q 只排除 P 真而 Q 假的情况；P 是 Q 的充分条件，Q 是 P 的必要条件。",["statements"]],
["equivalence","Equivalence","等价",4,"P ⇔ Q 需要两个方向的蕴含；单独证明一个方向不够。",["implication"]]
]},
{id:"proof-methods",title:"Ways of proving",zh:"证明方法",entries:[
["converse","Converse","逆命题",5,"交换条件与结论得到逆命题，其真假一般不由原命题决定。",["implication"]],
["direct-proof","Direct proof","直接证明",5,"从已知条件出发，展开定义并逐步推出目标；每一步都注明所用依据。",["implication"],"method"],
["contrapositive","Contrapositive","逆否证明",5,"P ⇒ Q 与 ¬Q ⇒ ¬P 等价；与逆命题、反证法需要分别理解。",["implication","negation"],"method"],
["contradiction","Proof by contradiction","反证法",5,"假设目标结论不成立，结合已知条件推出矛盾，从而排除该假设。",["negation","implication"],"method"],
["counterexample","Counterexamples","反例",5,"推翻全称命题只需一个满足前提却不满足结论的对象。",["quantifier-negation","implication"],"method"],
["induction","Mathematical induction","数学归纳法",9,"起始情形与从 n 到 n+1 的传递共同保证自然数指标下的命题成立。",["implication","quantifiers"],"method"]
]},
{id:"sets",title:"Sets & operations",zh:"集合与运算",entries:[
["membership","Membership","元素与集合",6,"∈ 描述元素属于集合，⊆ 描述集合之间的包含，二者层级不同。"],
["inclusion","Inclusion & equality","包含与集合相等",6,"A ⊆ B 要求每个 A 的元素都属于 B；集合相等可通过双向包含说明。",["membership","implication"]],
["set-builder","Set-builder notation","集合描述法",7,"先确定对象来自哪个集合，再用条件筛选；排列次序不改变集合。",["membership","quantifiers"]],
["empty-universe","Empty & ambient sets","空集与讨论范围",7,"空集没有元素；全集是当前讨论约定的环境集合，不是所有集合组成的集合。",["membership"]],
["union","Union","并集",7,"并集保留至少属于其中一个集合的元素，对应逻辑中的或。",["membership","connectives"]],
["intersection","Intersection","交集",7,"交集保留同时属于各集合的元素，对应逻辑中的且。",["membership","connectives"]],
["indexed-sets","Indexed unions & intersections","集合族的并交",7,"集合族的并对应存在一个指标，交对应对所有指标都成立。",["union","intersection","quantifiers"]],
["complement","Difference & complement","差集与补集",8,"A∖B 删除 A 中也属于 B 的元素；补集必须注明相对哪个环境集合。",["membership","negation"]],
["de-morgan","De Morgan laws","德摩根律",8,"否定并集变成交集，否定交集变成并集；这与逻辑连接词的否定相呼应。",["complement","union","intersection"],"theorem"],
["logic-sets","Logic–set correspondence","逻辑与集合的对应",10,"用谓词的真值集合解释蕴含、包含、且与交、或与并。",["inclusion","connectives","set-builder"]],
["cartesian","Cartesian product","笛卡尔积",10,"A×B 中的元素是有序对；次序是结构的一部分，不能当成无序集合。",["membership"]]
]}
]},
{id:"mappings",title:"Functions & Cardinality",zh:"函数与基数",pages:[11,18],summary:"从映射的三个组成部分出发，理解单射、满射和双射，再用对应关系比较有限与无限。",groups:[
{id:"functions",title:"Functions",zh:"函数的结构",entries:[
["function-definition","Functions as maps","函数定义",11,"函数由定义域、陪域和对应法则共同确定；每个输入恰有一个输出。",["cartesian","quantifiers"]],
["dirichlet","Dirichlet function","狄利克雷函数",11,"有理点取 1、无理点取 0，说明函数不必由一个熟悉的初等公式表达。",["function-definition","integers-rationals"]],
["domain-image","Domain, codomain & image","定义域、陪域与像",11,"像集是实际达到的输出，陪域是事先规定的目标范围，二者不必相等。",["function-definition"]],
["preimage","Preimages","原像",11,"f⁻¹(C) 收集映入 C 的输入，即使 f 没有逆函数也可以定义。",["function-definition","set-builder"]],
["elementary-functions","Elementary functions","初等函数与定义域",11,"多项式、有理式、三角函数等先作为熟悉的对象使用，表达式始终受定义域限制。",["function-definition"]],
["injectivity","Injectivity","单射",12,"不同输入不共用输出；等价地，函数值相等能够推出输入相等。",["function-definition"]],
["surjectivity","Surjectivity","满射",12,"陪域中每个元素都实际被达到，因此判断满射必须给出陪域。",["domain-image"]],
["bijection","Bijection","双射",12,"同时满足单射与满射的映射实现一一对应。",["injectivity","surjectivity"]],
["inverse","Inverse functions","逆函数",13,"双射可把每个输出唯一地送回输入；单射也可在自身像集上取逆。",["bijection","domain-image"]]
]},
{id:"function-operations",title:"Operations on maps",zh:"函数运算",entries:[
["restriction","Restrictions","函数限制",13,"缩小定义域会改变需要检查的输入范围，也可能改变映射的性质。",["function-definition"]],
["function-algebra","Algebra of functions","函数的代数运算",13,"和、积、商等按点定义；商还要求分母非零。",["function-definition"]],
["composition","Composition","复合函数",14,"先经过一个函数再经过另一个；中间输出必须落入后者的定义域。",["domain-image"]],
["identity","Identity maps","恒等映射",14,"恒等映射把对象原样送回；逆函数关系可用复合后得到恒等映射来表达。",["composition"]],
["composition-properties","Composition & inverses","复合与逆的性质",14,"单射与满射的复合仍分别具有该性质；可逆映射复合取逆时顺序反转。",["composition","inverse"],"theorem"]
]},
{id:"countability",title:"Cardinality & counting",zh:"基数与可数性",entries:[
["cardinality","Cardinality","基数比较",15,"用双射定义等势，用单射比较大小；无限集合不能只凭直观长度判断大小。",["bijection","injectivity"]],
["cantor-bernstein","Cantor–Bernstein","康托–伯恩斯坦定理",16,"两个方向各有一个单射，便能保证两个集合之间存在双射。",["cardinality"],"theorem"],
["countable-definition","Countable sets","可数与至多可数",16,"遵循讲义约定：countable 指与 ℕ 等势，at most countable 还包括有限集。",["cardinality"]],
["enumeration","Enumerations","枚举与编号",16,"枚举需要覆盖每个对象；出现重复时还需解释如何得到一一编号。",["countable-definition"],"method"],
["countable-products","Countable products","有限笛卡尔积的可数性",17,"ℕ×ℕ 可沿对角线枚举；有限个至多可数集合的乘积仍至多可数。",["enumeration","cartesian"],"theorem"],
["countable-unions","Countable unions","可数并的可数性",17,"可数多个至多可数集合的并仍至多可数；二维列表需要避免遗漏。",["enumeration","indexed-sets","countable-products"],"theorem"],
["rational-countable","Countability of ℚ","有理数可数",18,"把有理数写成整数与正整数之比，利用二维枚举并处理重复表示。",["countable-products","countable-unions","integer-countable","integers-rationals"],"theorem"],
["integer-countable","Countability of ℤ","整数可数",16,"把正负整数交错编号可得到与自然数的一一对应。",["countable-definition","enumeration"],"theorem"],
]}
]},
{id:"reals",title:"The Real Numbers",zh:"实数与完备性",pages:[19,36],summary:"有序域结构允许运算与比较，完备性进一步保证实数轴没有缺口。上确界是连接两者的关键。",groups:[
{id:"number-system",title:"Number systems",zh:"数系与次序",entries:[
["ordered-field","Ordered fields","有序域公理",19,"加法、乘法与全序相容，但有序域本身并不保证完备性。"],
["naturals","Natural numbers","自然数与归纳",20,"本讲义取 ℕ={1,2,3,…}；自然数的递进结构支撑归纳法。",["induction"]],
["well-ordering","Well-ordering of ℕ","自然数的良序性",20,"每个非空自然数子集有最小元；它与归纳原理紧密联系。",["naturals"]],
["integers-rationals","Integers & rationals","整数与有理数",21,"有理数是整数之比，分母非零；它们构成有序域但存在缺口。",["ordered-field"]],
["absolute-value","Absolute value & distance","绝对值与距离",30,"|x−y| 衡量实数轴上的距离，三角不等式是误差估计的基础。",["ordered-field"]],
["irrational-root","Irrationality of √2","根号二的无理性",23,"二的平方根 √2 不能写成两个整数的比；这与证明它作为实数存在是不同的问题。",["integers-rationals","contradiction"],"theorem"]
]},
{id:"bounds",title:"Bounds & extrema",zh:"界与确界",entries:[
["bounded-sets","Bounded sets","有界集",24,"有界要求同时存在统一的上下界，而不是每个元素各有自己的界。",["quantifiers","ordered-field"]],
["upper-bound","Upper bounds","上界",24,"b 是 A 的上界表示所有 a∈A 都满足 a≤b；b 不必属于 A。",["bounded-sets"]],
["lower-bound","Lower bounds","下界",24,"下界不超过集合中的任何元素；它与上界通过改变符号互相对应。",["bounded-sets"]],
["supremum","Supremum","上确界",25,"上确界既是上界，又不大于任何其他上界；它未必属于集合。",["upper-bound"]],
["infimum","Infimum","下确界",25,"下确界是所有下界中最大的一个，与最小值的区别在于是否属于集合。",["lower-bound"]],
["maximum-minimum","Maximum & minimum","最大值与最小值",25,"最大值和最小值必须属于原集合；有界不保证能够取得它们。",["supremum","infimum"]],
["approximation","ε-characterisation","确界的任意逼近",27,"s=sup A 等价于 s 是上界且任意 ε>0 都存在 a∈A 满足 s−ε<a≤s。",["supremum","quantifiers"],"theorem"]
]},
{id:"completeness-group",title:"Completeness & density",zh:"完备性与稠密性",entries:[
["completeness","Completeness axiom","实数完备性",26,"每个非空且有上界的实数集合，在 ℝ 中存在上确界；非空、有界和所处数系均不可省略。",["supremum"]],
["rational-gap","Gaps in ℚ","有理数的缺口",26,"集合 {q∈ℚ:q>0 且 q²<2} 有有理数上界，却没有有理数上确界。",["supremum","irrational-root"]],
["root-existence","Existence of √2","根号二的存在性",26,"利用一个适当集合的上确界构造二的正平方根，即满足 s²=2 的正实数。",["completeness","approximation"],"theorem"],
["naturals-unbounded","Unboundedness of ℕ","自然数无上界",27,"若自然数存在上确界，逼近该上确界后再加一便产生矛盾。",["completeness","approximation"],"theorem"],
["archimedean","Archimedean property","阿基米德性质",28,"自然数可以超过任意实数；等价地，给定 ε>0 可令 0<1/n<ε。",["naturals-unbounded"],"theorem"],
["floor","Integer part","整数部分",28,"任意实数 x 有唯一整数 m 满足 m≤x<m+1，负数时也按向下取整理解。",["archimedean"]],
["rational-density","Density of ℚ","有理数稠密",29,"任意两个不同实数之间都存在有理数；稠密与可数描述不同性质。",["archimedean","floor"],"theorem"],
["irrational-density","Density of irrationals","无理数稠密",29,"任意非空开区间中也存在无理数，稠密不意味着包含所有点。",["rational-density","irrational-root","root-existence"],"theorem"]
]},
{id:"intervals",title:"Intervals & infinity",zh:"区间套与不可数",entries:[
["real-intervals","Intervals","实数区间",31,"端点是否包含及是否有限，决定区间的不同形式；无穷不是实数端点。",["ordered-field"]],
["nested","Nested sets","嵌套集合",31,"Iₙ₊₁⊆Iₙ 描述包含方向；只有长度减小并不保证嵌套。",["inclusion","indexed-sets"]],
["nested-intervals","Nested interval property","闭区间套定理",31,"非空、闭、有界实区间逐层嵌套时有公共点；长度趋零还保证公共点唯一。",["nested","real-intervals","completeness"],"theorem"],
["uncountable-reals","Uncountability of ℝ","实数不可数",33,"不存在 ℕ 到 ℝ 的双射；可用避开列表元素的闭区间套得到矛盾。",["nested-intervals","countable-definition"],"theorem"],
["diagonal","Diagonal argument","对角线思想",33,"额外拓展：从假定的完整列表构造未列出的对象，十进制版本须处理不唯一表示。讲义在这里使用的是闭区间套证明。",["countable-definition","contradiction"],"method"]
]}
]},
{id:"topology",title:"Topology of ℝ",zh:"实数拓扑",pages:[37,44],summary:"从点附近的局部结构理解集合，再研究开、闭、稠密、连通与紧致如何约束整体。",groups:[
{id:"points",title:"Points & neighbourhoods",zh:"点与邻域",entries:[
["neighbourhood","Neighbourhoods","邻域",37,"实数点 a 的 ε 邻域是 (a−ε,a+ε)，去心邻域还需去掉中心点。",["absolute-value","real-intervals"]],
["interior-point","Interior points","内点",37,"存在一个足够小的邻域完全落在集合中，意味着这个点周围有内部空间。",["neighbourhood"]],
["limit-point","Limit points","聚点",37,"任意去心邻域都遇到集合，因此不能仅靠中心点本身满足条件。",["neighbourhood","quantifiers"]],
["adherence","Adherence points","粘附点",37,"任意邻域都遇到集合，允许遇到的就是中心点；这与聚点需去心不同。",["neighbourhood"]],
["interior","Interior","内部",38,"集合全部内点组成内部，是包含于原集合的最大开集。",["interior-point"]],
["closure","Closure","闭包",38,"全部粘附点组成闭包，等于 A∪A′，并是包含 A 的最小闭集。",["adherence","limit-point"]],
["isolated","Isolated points","孤立点",40,"属于集合但不是聚点的点，可用小邻域与其他集合元素隔开。",["limit-point"]]
]},
{id:"open-closed",title:"Open, closed & compact",zh:"开集、闭集与紧集",entries:[
["open-sets","Open sets","开集",38,"每个点都是内点的集合是开集；空集与 ℝ 也都是开集。",["interior"]],
["closed-sets","Closed sets","闭集",38,"包含全部聚点的集合是闭集，等价于 A=cl A。",["limit-point","closure"]],
["finite-closed","Finite sets are closed","有限集的闭性",39,"有限实数集合没有聚点，因此自动包含全部聚点。",["limit-point","closed-sets"],"theorem"],
["closed-complement","Closed–open duality","开闭对偶",40,"A 在 ℝ 中闭，当且仅当 ℝ∖A 开；环境空间不可忽略。",["open-sets","closed-sets","complement"],"theorem"],
["dense-sets","Dense subsets","稠密子集",40,"A⊆B 在 B 中稠密表示 B⊆cl A，不要求 A=B，也不要求 A 不可数。",["closure"]],
["connected","Connected sets","连通集",40,"连通集合不能被两个互不相交的相对开部分分开；ℝ 中非空连通集恰为区间。",["open-sets","real-intervals"]],
["compact","Compact subsets of ℝ","实数中的紧集",38,"本课程在 ℝ 中使用闭且有界的紧集刻画；不能直接推广为任意空间的定义。",["closed-sets","bounded-sets"]]
]},
{id:"compactness-results",title:"Compactness & completeness",zh:"紧性与完备性的联系",entries:[
["bw-sets","Bolzano–Weierstrass (sets)","集合版博尔查诺–魏尔斯特拉斯",41,"每个无限有界实数集合至少有一个聚点；有限集合不能省略无限条件。",["limit-point","bounded-sets","nested-intervals","archimedean"],"theorem"],
["compact-characterisation","Compactness criterion","紧性的聚点刻画",44,"A⊆ℝ 紧，当且仅当 A 的每个无限子集都在 A 中有聚点。",["compact","bw-sets"],"theorem"],
["completeness-equivalences","Completeness equivalences","完备性的等价表达",43,"在有序域背景下，确界性质、闭区间套、BW 等性质相互关联；阿基米德性质单独不足以保证完备。",["completeness","nested-intervals","bw-sets"],"theorem"]
]}
]},
{id:"limits",title:"Limits & Continuity",zh:"极限与连续",pages:[45,61],summary:"极限描述自变量靠近某点时的函数行为，连续性进一步把这种行为与该点的函数值联系起来。",groups:[
{id:"limit-definition-group",title:"Meaning of a limit",zh:"极限的含义",entries:[
["function-limit","Function limits","函数极限",45,"在定义域聚点 a 附近控制 f(x) 与 L 的距离；x≠a，且不要求 f(a) 已定义。",["limit-point","absolute-value","function-definition"]],
["epsilon-delta","ε–δ definition","极限的 ε–δ 定义",45,"先给任意输出误差 ε，再选择依赖 ε 的输入范围 δ，最后控制所有合适的 x。",["function-limit","quantifiers"]],
["limit-uniqueness","Uniqueness of limits","极限唯一性",47,"定义域聚点处，若有限极限存在便唯一；三角不等式排除两个不同的极限。",["epsilon-delta","absolute-value"],"theorem"],
["one-sided","One-sided limits","单侧极限",46,"从左或从右限制接近方向；两侧均可接近时，双侧极限存在当且仅当单侧极限相同。",["function-limit"]],
["infinite-limits","Infinite limits","无穷极限",45,"f(x) 趋于无穷用任意阈值 M 表达，不表示存在一个叫无穷的实数极限。",["function-limit","quantifiers"]],
["limits-at-infinity","Limits at infinity","无穷远处的极限",45,"把靠近某一点替换成 x 超过任意足够大阈值，仍需区分正负方向。",["function-limit"]],
["local-boundedness","Local boundedness","极限与局部有界",47,"有限极限保证在充分小的去心邻域内函数有界，不能推成全域有界。",["epsilon-delta","bounded-sets"],"theorem"],
["sign-preservation","Sign preservation","局部保号性",47,"有限极限严格为正或负时，函数在足够近处保持相应符号；极限为零时不能这样判断。",["epsilon-delta"],"theorem"]
]},
{id:"limit-algebra-group",title:"Working with limits",zh:"极限的运算与比较",entries:[
["limit-algebra","Algebra of limits","极限代数",53,"有限极限可进行和、差、积运算；商还要求分母极限非零。",["function-limit"],"theorem"],
["composition-limits","Composition of limits","复合函数的极限",55,"内层趋于 b、外层在 b 连续时可传递极限；只有两层极限存在还不足够。",["function-limit","composition","continuity"],"theorem"],
["order-limits","Order & limits","极限与次序",47,"附近成立的不等式可传递为极限间的非严格不等式，严格性可能丢失。",["function-limit"],"theorem"],
["squeeze","Squeeze theorem","夹逼定理",47,"上下控制函数趋于同一极限时，中间函数也趋于该极限。",["order-limits"],"theorem"],
["indeterminate","Indeterminate forms","不定式",53,"0/0、∞/∞ 等描述尚不能直接判断的结构，不是可直接进行的数值运算。",["limit-algebra","infinite-limits"]],
["standard-limits","Standard elementary limits","基本函数极限",59,"通过定义、夹逼或已知性质建立基本极限，并始终注明接近方向与定义域。",["squeeze","elementary-functions"]],
["sine-limit","The sine quotient limit","正弦基本极限",59,"以弧度计量时，x→0 有 sin x/x→1；建立它需几何估计和夹逼，而非直接约去 x。",["squeeze","elementary-functions"],"theorem"],
]},
{id:"continuity-group",title:"Continuity",zh:"连续与间断",entries:[
["continuity","Continuity at a point","点处连续",56,"连续要求 a∈Dom f，并对任意 ε>0 存在 δ>0，使定义域内 |x−a|<δ 时有 |f(x)−f(a)|<ε；孤立点处也自然成立。",["function-limit","function-definition"]],
["continuity-algebra","Algebra of continuity","连续函数的代数",57,"连续性在适当条件下对和、积、商与复合稳定，分母仍需非零。",["continuity","composition"],"theorem"],
["elementary-continuity","Elementary continuity","初等函数的连续性",57,"多项式、有理函数及三角函数在各自允许的定义域内连续。",["continuity-algebra","elementary-functions"],"theorem"],
["removable","Removable discontinuities","可去间断",60,"有限双侧极限存在，但该点函数值未定义或与极限不同，可通过补值修复。",["continuity","one-sided"]],
["jump","Jump discontinuities","跳跃间断",60,"左右有限极限都存在但不相等；不能靠修改单个点的函数值修复。",["one-sided","continuity"]],
["essential-discontinuity","Other discontinuities","无穷与振荡间断",60,"一侧无有限极限时，还需区分无穷增长与振荡，避免都误判为跳跃。",["one-sided","infinite-limits"]],
["endpoint-behaviour","Domain endpoints","定义域端点行为",61,"端点只能从定义域允许的方向接近；区间内连续不决定端点能否延拓。",["continuity","one-sided"]]
]}
]},
{id:"continuous",title:"Continuous Functions",zh:"连续函数的重要性质",pages:[62,67],summary:"局部连续性配合紧致、区间或单调结构，能够推出极值存在、介值性质与逆函数连续。",groups:[
{id:"existence-theorems",title:"Existence theorems",zh:"存在性定理",entries:[
["function-extrema","Function extrema","函数极值",62,"全局极值比较整个定义域；讲义的局部极值要求该点是定义域内点，再比较一个小邻域。取得极值与有界不同。",["maximum-minimum","function-definition"]],
["extrema-limits","Global & local extrema","全局与局部极值",62,"按照讲义的局部极值约定，在定义域内点取得全局极值，便在该点取得局部极值。",["function-extrema","interior-point"],"theorem"],
["weierstrass","Extreme value theorem","魏尔斯特拉斯极值定理",62,"非空紧集上的连续实函数取得最大值与最小值；连续、紧和非空各有作用。",["compact","continuity","function-extrema","continuous-bounded","completeness"],"theorem"],
["continuous-bounded","Boundedness on compact sets","紧集上连续函数有界",62,"连续实函数在紧集上有界；去掉紧性后，即使处处连续也可能无界。",["compact","continuity"],"theorem"],
["bolzano","Bolzano zero theorem","博尔查诺零点定理",63,"闭区间上连续且两端函数值异号，保证内部存在零点，不保证唯一。",["continuity","real-intervals","completeness"],"theorem"],
["odd-polynomial","Odd-degree polynomials","奇次多项式的实根",64,"奇次实系数多项式在两端取相反符号，可由零点定理保证实根存在。",["bolzano","limits-at-infinity","elementary-continuity","endpoint-behaviour"],"theorem"],
["intermediate-value","Intermediate value theorem","介值定理",64,"连续函数在区间上不跳过两点函数值之间的值；非单调函数也可以具有介值性质。",["bolzano"],"theorem"]
]},
{id:"monotone-functions",title:"Monotonicity & inverses",zh:"单调性与逆函数",entries:[
["monotonicity","Monotone functions","单调函数",65,"单调性比较有序的输入与对应输出；严格单调还排除平坦部分。",["function-definition","ordered-field"]],
["monotone-jumps","Monotone discontinuities","单调函数的间断",65,"闭区间上的实值单调函数在内点有有限左右极限，间断只能是跳跃型；端点按单侧连续性理解。",["monotonicity","one-sided","jump"],"theorem"],
["continuous-inverse","Continuous inverse theorem","连续逆函数定理",66,"区间上连续且严格单调的函数，在其像区间上具有连续的逆；递减时注意端点顺序。",["monotonicity","inverse","intermediate-value"],"theorem"],
["inverse-elementary","Roots & inverse trigonometry","根式与反三角函数",67,"在适当的单调区间上限制原函数，再取逆以建立根式及反三角函数的连续性。",["continuous-inverse","restriction","elementary-continuity"]],
]}
]},
{id:"sequences",title:"Numerical Sequences",zh:"数列",pages:[68,79],summary:"数列是以自然数为定义域的函数。从逐项变化走向尾部控制，再研究子列、聚值与 Cauchy 性质。",groups:[
{id:"sequence-basics",title:"Sequences & limits",zh:"数列与收敛",entries:[
["sequence-definition","Sequences","数列定义",68,"数列是 ℕ 到 ℝ 的函数，项有顺序和重复；数列与其值域集合不同。",["function-definition","naturals"]],
["sequence-limit","Convergence of sequences","数列极限",68,"对任意 ε>0，存在 N，使所有 n≥N 的项都落在 L 的 ε 邻域中。",["sequence-definition","quantifiers","absolute-value"]],
["sequence-infinity","Infinite sequence limits","趋于无穷",68,"趋于无穷要求所有足够靠后的项超过任意阈值；仅仅无界并不够。",["sequence-limit","bounded-sets"]],
["sequence-classification","Divergence & oscillation","发散与振荡的用语",69,"区分有限收敛、趋于正负无穷、绝对值趋于无穷和振荡；讲义有时将 divergent 狭义地用于绝对值趋于无穷，通行用法则常指一切不收敛。",["sequence-limit","sequence-infinity"]],
["convergent-bounded","Convergence & boundedness","收敛蕴含有界",70,"有限收敛数列的尾部有统一界，加上有限个前项后整个数列仍有界。",["sequence-limit"],"theorem"],
["sequence-uniqueness","Uniqueness, order & squeeze","数列极限的唯一、保号与夹逼",69,"有限极限唯一且控制尾部符号；比较可传递非严格次序，夹逼要求两端趋于同一值。",["sequence-limit","absolute-value"],"theorem"],
["transference","Transference principle","海涅归结原则",71,"函数在聚点 a 的极限等价于所有趋于 a、且避开 a 的定义域数列经 f 映射后趋于同一极限。",["sequence-limit","function-limit"],"theorem"],
["sequence-algebra","Algebra of sequence limits","数列极限代数",72,"有限极限对和与积稳定；商要求分母极限非零，比较与夹逼也适用。",["sequence-limit","limit-algebra"],"theorem"],
["sequence-powers","Powers & indeterminate powers","幂数列与不定幂",72,"底数为正、极限底数为正且指数有有限极限时可传递幂的极限；1 的无穷次幂等需另作分析。",["sequence-algebra","elementary-functions"]],
]},
{id:"sequence-construction",title:"Means & recurrence",zh:"均值、单调与递推",entries:[
["arithmetic-mean-limit","Arithmetic means","算术平均的极限",73,"数列趋于 L 时，其前 n 项的算术平均也趋于 L；逆命题一般不成立。",["sequence-limit","sequence-algebra"],"theorem"],
["geometric-mean-limit","Geometric means","几何平均的极限",73,"正项数列收敛时，其前 n 项几何平均也趋于同一极限，零极限需另作估计。",["sequence-limit"],"theorem"],
["ratio-root","Ratio-to-root criterion","比值与根式极限",73,"正项数列若相邻项比值趋于 L，则 n 次方根也趋于 L；方向不能随意反过来。",["geometric-mean-limit"],"theorem"],
["monotone-sequences","Monotone sequences","单调数列",73,"递增或递减描述每对相邻项的次序，必须与有界性分别检查。",["sequence-definition"]],
["monotone-convergence","Monotone convergence theorem","单调收敛定理",73,"实数单调数列有限收敛当且仅当有界，递增情形的极限是值域的上确界。",["monotone-sequences","completeness","approximation"],"theorem"],
["recurrence","Recurrence relations","递推数列",74,"由初值和迭代规则生成数列；先保证定义良好与收敛，才能把极限代入递推式。",["sequence-definition","induction","continuity","monotone-convergence"]]
]},
{id:"subsequences",title:"Subsequences & cluster limits",zh:"子列与聚值",entries:[
["subsequence-definition","Subsequences","子列",75,"用严格递增的自然数指标取项，保留原顺序并持续走向数列尾部。",["sequence-definition"]],
["monotone-subsequence","Monotone subsequence theorem","单调子列定理",75,"每个实数列都存在单调子列，不要求原数列有界。",["subsequence-definition","monotone-sequences"],"theorem"],
["cluster-limits","Cluster limits","子列极限与聚值",76,"某子列的极限是原数列的聚值；值域集合的聚点与数列聚值需分清。",["subsequence-definition","sequence-limit"]],
["subsequence-convergence","Limits of subsequences","收敛数列的子列",75,"数列有限收敛时，每个子列收敛到同一极限。",["sequence-limit","subsequence-definition"],"theorem"],
["unique-cluster","Unique cluster limit","唯一聚值与收敛",76,"对有界实数列，只有一个聚值等价于收敛；缺少有界条件时，唯一有限聚值不足够。",["cluster-limits","convergent-bounded","bw-sequences"],"theorem"],
["bw-sequences","Bolzano–Weierstrass (sequences)","数列版博尔查诺–魏尔斯特拉斯",77,"每个有界实数列有收敛子列，数列可以包含重复项。",["monotone-subsequence","monotone-convergence"],"theorem"],
["unbounded-subsequence","Unbounded subsequences","无界数列的子列",77,"向上无界的数列有趋于正无穷的子列，但原数列不一定趋于正无穷。",["sequence-infinity","subsequence-definition"],"theorem"]
]},
{id:"cauchy-group",title:"Cauchy & completeness",zh:"柯西与完备性",entries:[
["cauchy","Cauchy sequences","柯西数列",78,"足够靠后的任意两项彼此接近；定义不先指定一个已知的极限。",["sequence-definition","quantifiers","absolute-value"]],
["cauchy-criterion","Cauchy criterion in ℝ","实数中的柯西收敛准则",78,"实数列收敛当且仅当它是 Cauchy 数列；在 ℚ 中后一方向可能失败。",["cauchy","bw-sequences"],"theorem"],
["sequence-completeness","Sequential completeness","完备性的数列表达",79,"有序域背景下，单调收敛与 BW 可刻画确界完备性；Cauchy 收敛或区间套的反向刻画还须配合阿基米德性质。",["cauchy-criterion","monotone-convergence","completeness-equivalences","archimedean"],"theorem"]
]}
]},
{id:"series",title:"Numerical Series",zh:"数项级数",pages:[80,86],summary:"无穷级数通过部分和数列定义。判别法的关键是条件、比较对象与失效边界，而不是只记公式。",groups:[
{id:"series-basics",title:"Series & partial sums",zh:"级数与部分和",entries:[
["series-definition","Series & partial sums","级数定义与部分和",80,"Σaₙ 的收敛指部分和 sₙ=a₁+…+aₙ 有有限极限，不是单项 aₙ 有极限。",["sequence-limit"]],
["geometric-series","Geometric series","几何级数",80,"Σrⁿ 从 n=0 起在 |r|<1 时收敛且和为 1/(1−r)，起始指标会影响和。",["series-definition","sequence-algebra"]],
["harmonic-series","Harmonic series","调和级数",81,"Σ1/n 的通项趋于零但级数发散，是区分数列收敛与级数收敛的基本对象。",["series-definition"],"theorem"],
["telescoping","Telescoping series","裂项相消",80,"先写有限部分和再消去内部项，最后研究剩余端点项的极限。",["series-definition"],"method"],
["series-cauchy","Cauchy criterion for series","级数的柯西准则",81,"任意足够靠后的有限尾和都能一致地小，等价于部分和数列为 Cauchy。",["series-definition","cauchy-criterion"],"theorem"],
["term-test","Necessary term condition","通项趋零的必要性",81,"级数收敛必有 aₙ→0；通项趋零并不能反过来保证级数收敛。",["series-definition","sequence-algebra"],"theorem"],
["series-algebra","Algebra & finite changes","级数代数与有限改项",80,"收敛级数可线性组合；修改有限项不改变收敛性，但可能改变其和。",["series-definition","sequence-algebra"],"theorem"]
]},
{id:"positive-series",title:"Positive-term tests",zh:"正项级数",entries:[
["positive-bounded","Bounded partial sums","正项级数与有界部分和",82,"非负项级数的部分和递增，因此收敛当且仅当部分和有界。",["series-definition","monotone-convergence"],"theorem"],
["comparison-test","Comparison test","比较判别法",82,"最终满足 0≤aₙ≤bₙ 时，大级数收敛推出小级数收敛，小级数发散推出大级数发散。",["positive-bounded"],"theorem"],
["p-series","p-series","p 级数",82,"Σ1/nᵖ 收敛当且仅当 p>1；完整证明的一部分超出本课程范围。",["comparison-test"],"theorem"],
["limit-comparison","Limit comparison","极限比较判别法",83,"正项比值趋于有限正数时两级数同敛散；比值为零或无穷时不能直接套双向结论。",["comparison-test","sequence-limit"],"theorem"],
["ratio-test","Ratio test","比值判别法",83,"正项相邻项比值极限小于 1 则收敛，大于 1 则发散；等于 1 时不能判定。",["comparison-test","geometric-series"],"theorem"]
]},
{id:"signed-series",title:"Signs & rearrangements",zh:"变号与重排",entries:[
["absolute-convergence","Absolute convergence","绝对收敛",84,"Σ|aₙ| 收敛称为绝对收敛，它比原级数收敛更强。",["series-definition","absolute-value"]],
["absolute-implies","Absolute implies convergence","绝对收敛蕴含收敛",84,"绝对值尾和控制原级数尾和，再用 Cauchy 准则保证收敛。",["absolute-convergence","series-cauchy"],"theorem"],
["positive-negative-parts","Positive & negative parts","正负部分分解",84,"aₙ=aₙ⁺−aₙ⁻，|aₙ|=aₙ⁺+aₙ⁻；绝对收敛时两部分都可有限求和。",["absolute-convergence","series-algebra"]],
["conditional","Conditional convergence","条件收敛",85,"原级数收敛而绝对值级数发散；此时求和次序具有实质影响。",["absolute-convergence"]],
["leibniz","Leibniz test","交错级数判别法",85,"非负项单调趋于零时，相应交错级数收敛；仅符号交替还不够。",["series-definition","monotone-sequences","sequence-limit","monotone-convergence"],"theorem"],
["rearrangements","Rearrangements","级数重排",86,"绝对收敛级数重排不改变其和；条件收敛时不能自由重排而保持结果。",["absolute-convergence","conditional"],"theorem"]
]}
]},
{id:"exponential",title:"Exponential & Logarithm",zh:"指数与对数",pages:[87,93],summary:"附录用数列和完备性正式构造指数，再由逆函数建立对数与实指数幂，回收整门课的核心工具。",groups:[
{id:"exp-construction",title:"Constructing exp",zh:"指数函数的构造",entries:[
["am-gm","AM–GM inequality","算术—几何平均不等式",87,"非负实数的几何平均不大于算术平均，等号当且仅当各数相等。",["induction","ordered-field"],"theorem"],
["exp-sequence","Exponential approximants","指数的逼近数列",87,"用 (1+x/n)ⁿ 的尾部构造 exp(x)；固定 x 后取足够大的 n，保证底数为正。",["am-gm","monotone-convergence"]],
["exp-definition","Definition of exp","指数函数定义",88,"exp(x)=limₙ(1+x/n)ⁿ，必须先证明该极限存在并为正。",["exp-sequence","completeness"]],
["exp-perturbation","Perturbation lemma","指数构造的扰动引理",88,"控制 (1+aₙ)ⁿ 在 n·aₙ→0 情形下的极限，为指数加法法则中的微小误差提供依据。",["sequence-limit","squeeze"]],
["exp-laws","Exponential laws","指数的运算法则",88,"exp(x+y)=exp(x)exp(y)，exp(0)=1，并由此得到 exp(−x)=1/exp(x)。",["exp-definition","sequence-algebra","exp-perturbation"],"theorem"],
["exp-bijection","Monotonicity & range of exp","指数的单调、连续与满射",90,"exp 连续且严格递增，并把 ℝ 双射到 (0,∞)；介值定理保证不遗漏正数。",["exp-laws","intermediate-value","monotonicity"],"theorem"]
]},
{id:"log-powers",title:"Logarithms & real powers",zh:"对数与实指数幂",entries:[
["log-definition","Logarithm as inverse","对数的定义",91,"log:(0,∞)→ℝ 是 exp 的逆，因此定义域必须为正数，且 log 连续、严格递增。",["exp-bijection","continuous-inverse"]],
["log-laws","Logarithm laws","对数法则与条件",91,"正数 x 的有理次幂满足 log(xᑫ)=q log x；不能省略 x>0 的定义域条件。",["log-definition","exp-laws"],"theorem"],
["growth-hierarchy","Growth hierarchy","增长速度的比较",91,"x→∞ 时 exp(x)/xⁿ→∞ 且 log(x)/xⁿ→0（正整数 n），需区分变量、指数与趋近方向。",["exp-definition","log-definition","order-limits"],"theorem"],
["real-powers","Real powers","实指数幂",93,"对 x>0 定义 xʸ=exp(y log x)，从而统一处理实指数；零与负底数需要另作限制。",["log-laws","exp-laws"]]
]}
]}
];
