import {type DeepLesson,section as s,p,m,callout,table,proof} from './lesson-types';
export const topologyResultLessons:DeepLesson[]=[
{
 id:'connected',minutes:30,sourcePages:[40,40],sourceRefs:['Definition 4.13 and Remark 4.14 · printed p.40','Teaching expansion: complete interval characterisation using the supremum property'],
 lead:"从实轴上只删掉一个点，为什么就能把整条线分成两半？在一维里，连通性关心的不是点多不多，而是中途有没有真正无法跨过的缺口。",
 sections:[
 {
  "id": "definition",
  "title": "One missing point can split a line",
  "zh": "数量几乎不变，连接关系却改变了",
  "summary": "先把“没有中间点”变成一份合法的分离。",
  "blocks": [
    {
      "type": "p",
      "text": "取A=ℝ∖{0}。负数与正数各自形成一块，两块非空、不交，合起来是A，而且在A里各自都是相对开的。零这个位置一旦被排除，便有了严格意义的分离。"
    },
    {
      "type": "p",
      "text": "若把零补回成整条实轴，就不能继续用同一刀切：不论把零交给哪边，包含零的那边都无法在零周围保住自己的局部窗口。更多一般情况里，任意两个成员之间若缺一个中间实数，也能由那道缺口制造分离。"
    },
    {
      "type": "p",
      "text": "这解释了为什么实轴里的非空连通集恰好是区间。正式定义不凭“看起来挨着”，而要求分离的两部分同时满足非空、相对开、不交与覆盖。"
    },
    {
      "type": "callout",
      "title": "Connectedness",
      "text": "A separation of $A\\subseteq\\mathbb R$ is a pair of disjoint, nonempty subsets $P,Q$ open relative to $A$, with $A=P\\cup Q$. The set is connected if it has no separation.",
      "tone": "insight"
    }
  ]
},
 s('gap','A missing intermediate point creates a separation','实数的线性次序让缺口可直接切开','集合是否含端点，不决定是否有内部缺口。',
 proof('Connected subsets of R have the interval property',String.raw`Let A be connected and let u,v∈A with $u<v$.`,String.raw`Show every c with $u<c<v$ lies in A.`,[
 {title:'Suppose an intermediate point is missing',body:String.raw`If $c\notin A$, define P=A∩(−∞,c) and Q=A∩(c,∞). They are relatively open and disjoint.`,why:'被遗漏的切割点不会留在两部分之外成为未覆盖成员。'},
 {title:'Check the entire separation',body:String.raw`The points u and v make P and Q nonempty. Since $c\notin A$, every member of A belongs to P or Q. This separates A, a contradiction.`,why:'非空、相对开、不交、覆盖四项必须逐一核对。'}
 ],String.raw`Hence A contains every point between any two of its members.`)),
 s('interval-proof','Intervals cannot be separated','上确界找到假定两部分接触的位置','这一步使用实数完备性。',
 proof('Every real interval is connected',String.raw`Let I be an interval. Suppose I=P∪Q is a separation. Choose $u\in P$ and $v\in Q$, relabelling if needed so $u<v$.`,String.raw`Derive a contradiction.`,[
 {title:'Locate the boundary of the left part',body:String.raw`Let $S=P\cap [u,v]$ and $c=\sup  S$. Then $u\le c\le v$, and $[u,v]\subseteq I$ ensures $c\in I$. Thus c lies in exactly one of P,Q.`,why:'区间性质把上确界留在研究环境内，分离覆盖使它必须归属一边。'},
 {title:'Exclude membership in P',body:String.raw`If $c\in P$, then c≠v and relative openness gives $r>0$ with $I\cap B_r(c)\subseteq P$. Set $h=\min \{r,v-c\}/2>0$. Then $c+h\in S$, contrary to c being an upper bound.`,why:'若边界仍在左部分，小幅向右就超过其上界。'},
 {title:'Exclude membership in Q',body:String.raw`If $c\in Q$, then $c>u$. Choose $r>0$ with $I\cap B_r(c)\subseteq Q$ and $\delta =\min \{r,c-u\}/2$. Supremum approximation gives s∈S with $c-\delta <s\le c$. Since c∉P, s<c; thus $s\in P\cap Q$, impossible.`,why:'若边界在右部分，上确界左侧的 P 成员会落进右部分窗口。'}
 ],String.raw`No separation exists, so I is connected.`)),
 s('classification','In R, connected means interval-shaped','非空连通集恰为区间','区间允许开闭端点和无界延伸。',
 p(String.raw`前两段证明得到：非空实数集连通，当且仅当它具有两点之间全包含的区间性质。由实数次序，它可以是开区间、闭区间、半开区间、射线、R 或单点。空集按通常约定也连通。`),
 p(String.raw`这同时对齐讲义的定义：不具区间性质就由遗漏点构造两个互不相交的实开射线；具有区间性质则连相对开分离都不可能，更不可能被讲义要求的两个实开集分开。`)),
 s('examples','Connectedness is independent of openness and size','开闭、有界、点数不能替代连通判断','关键仍是是否遗漏两点之间的位置。',
 table(['Set','Connected?','Reason'],[['(0,1), [0,1], [0,∞)','Yes','Each has the interval property'],['{0,1}','No','The point 1/2 is missing'],['Q','No','An irrational cut separates it'],['R','Yes','The whole line is an interval']]),
 p(String.raw`Q 虽然稠密，仍可被一个无理数 c 切成两部分，因为 c 不属于 Q。稠密只说每个邻域遇到集合，连通则禁止两成员之间遗漏任何实数，这两个要求强弱和对象完全不同。`)),
 s('bridges','Connectedness complements compactness','区间负责不跳值，紧性负责不逃逸','后续存在性定理需要不同的整体结构。',
 p(String.raw`在 R 中，非空且既紧又连通的集合恰为有界闭区间 [a,b]，允许 a=b：紧性保证最小最大值 a,b 存在，连通性把两者之间全部收齐。反方向来自闭区间的闭、有界与区间性质。`),
 p(String.raw`后续介值定理把定义域的区间结构转化为函数值不跳过中间值。极值定理则依赖紧性。开区间可连通而不紧，两个单点的并可紧而不连通，说明两条作用不能混为一谈。`))
 ],takeaways:['分离必须满足两部分非空、相对开、不交且覆盖全部。','R 中非空连通集恰为区间。','区间连通性的证明用上确界控制假定分界。','稠密、开闭与紧性都不能单独替代连通性。'],connections:[{id:'real-intervals',reason:'区间性质给出连通性的具体形态。'},{id:'supremum',reason:'上确界排除假定分离。'},{id:'intermediate-value',reason:'连续函数在区间上不会跳过中间值。'}]
},
{
 id:'bw-sets',minutes:32,sourcePages:[41,42],sourceRefs:['Theorems 4.15–4.16 · printed pp.41–42','Teaching expansion: deterministic bisection, punctured witnesses and exact Archimedean dependence'],
 lead:"无限多个不同位置，被压进一段有限长度里，为什么必然在某处越聚越密？注意它们聚向的地方，甚至可以不在原名单上。",
 sections:[
 {
  "id": "statement",
  "title": "Infinitely many distinct points cannot avoid every cluster",
  "zh": "重复放同一个标记，不算无限集合",
  "summary": "有界留住范围，无限提供持续筛选的成员。",
  "blocks": [
    {
      "type": "p",
      "text": "先看A={1,1/2,1/3,…}：零不在名单里，却是聚点，任意小的零附近都能遇到其他成员。这个例子提示“聚向哪里”与“那里是不是成员”必须分开。BW更进一步保证：任何无限有界实数集合都至少有这样的聚点。"
    },
    {
      "type": "p",
      "text": "寻找时不断二分容纳A的闭区间，至少一半仍含无限多个不同成员，否则两半相加也只有有限个。每轮留住这种半边，就得到长度缩小而成员始终无限的区间套。"
    },
    {
      "type": "p",
      "text": "实数完备性负责让这些闭区间留下共同位置，长度趋零则让每个小窗口都抓到成员。下面还要排除用中心自己冒充见证，真正证明这是聚点。这里的“无限”说的是不同成员无限，不是把一个点重复记录无限次。"
    },
    {
      "type": "callout",
      "title": "Bolzano–Weierstrass for sets",
      "text": "Every infinite bounded set $A\\subseteq\\mathbb R$ has a limit point: $A'\\ne\\varnothing$. The point need not belong to A.",
      "tone": "insight"
    }
  ]
},
 s('construction','Keep an infinite half at every stage','有限并若无限，至少一部分必须无限','共享中点不会破坏这个逻辑。',
 p(String.raw`先把 A 放进非退化闭区间 $I_0=[a,b]$。用中点把当前闭区间分成两个闭半区间；若两边与 A 的交都有限，它们的并就有限，与当前交无限矛盾。因此至少一半含无限多个 A 点。`),
 p(String.raw`可固定规则：左半若含无限点就选左半，否则选右半。这样每步都明确。半区间共用中点最多重复一个点，不影响有限并的论证；此处不像不可数列表证明，不需要两半完全不相交。`)),
 s('proof','The common point is genuinely a limit point','公共点与无限见证要同时用上','不能只得到某个邻域里碰到中心自己。',
 proof('BW by nested closed intervals',String.raw`Let $A\subseteq [a,b]$ be infinite, with $a<b$. Use the nested interval property and AP.`,String.raw`Construct $\alpha \in A'$.`,[
 {title:'Preserve the two invariants',body:String.raw`The bisection rule gives nonempty closed nested intervals I_n with $A\cap I_n$ infinite and $\operatorname{length}(I_n)=(b-a)/2^n$.`,why:'无限成员保留见证供给，长度控制保留尺度能力。'},
 {title:'Obtain a common point',body:String.raw`NIP supplies $\alpha \in \bigcap I_n$. For arbitrary $\varepsilon >0$, AP gives n with (b−a)/2ⁿ<ε. Since α∈I_n, every x∈I_n satisfies $|x-\alpha |\le \operatorname{length}(I_n)<\varepsilon $.`,why:'长度变小需要落实到每个 ε，并用公共点位于同一区间控制距离。'},
 {title:'Choose a witness distinct from the centre',body:String.raw`$A\cap I_n$ is infinite, so deleting α leaves a nonempty set. Choose x from it. Then $x\in A$ and $0<|x-\alpha |<\varepsilon $.`,why:'无限性不只用于选区间，还负责保证去心后仍有见证。'}
 ],String.raw`Every punctured neighbourhood of α meets A; thus $\alpha \in A'$.`)),
 s('dependencies','Completeness supplies existence and AP supplies scale','不要让“不断减半”替代任意误差论证','两个前置结果各有明确位置。',
 p(String.raw`在本课程依赖链中，完备性先推出 AP 与闭区间套，再由它们推出 BW。区间套保证共同点存在；AP 保证几何长度最终小于给定 ε。只说每次变小，不能在任意有序域里直接保证趋零。`),
 p(String.raw`Q 中可有无限有界集合，其唯一实数聚集位置是无理数；因此环境限制很重要。不能要求 BW 的聚点一定属于 Q，再用实数 BW 当作依据。`)),
 s('ap','BW itself forces the Archimedean property','自然数若有界，就会被迫出现不可能的聚点','证明反向时不能先用 AP。',
 proof('BW implies AP',String.raw`Work in an ordered field with its natural-number copy and assume every infinite bounded subset has a limit point.`,String.raw`Show N is unbounded above.`,[
 {title:'Assume bounded natural numbers',body:String.raw`If N had an upper bound, it would be bounded because 1 is a lower bound. N is infinite, so BW would give a limit point α.`,why:'只有上界假设与已知下界合并，才满足 BW 的有界前提。'},
 {title:'Use integer separation',body:String.raw`Any ball of radius 1/3 contains at most one natural number: two such members would be less than 2/3 apart, whereas distinct naturals differ by at least 1.`,why:'使用自然数的离散间隔，而非尚待证明的无界性。'},
 {title:'Exclude accumulation',body:String.raw`A limit point has infinitely many distinct set members in every neighbourhood, contradicting this ball.`,why:'聚点的无限局部见证引理把局部间距变成矛盾。'}
 ],String.raw`N has no upper bound, which is AP.`)),
 s('use','Keep set and sequence statements distinct','无限个不同点，与无限多个指标不同','数列重复值时需要另外处理。',
 p(String.raw`常数数列有无限多个指标，值域却只有一个点，不能对它的值域直接应用集合 BW。数列版 BW 会先处理有限值域中的无限重复，或从无限值域中选不同项，再组织成递增索引的子列。`),
 p(String.raw`集合版 BW 最直接的应用是紧集内无限子集的聚点存在。前者解决有界性产生聚集，闭性再保证聚集位置留在紧集内；两步合在一起才是紧性的后续刻画。`))
 ],takeaways:['BW 需要无限且有界，聚点可在集合外。','二分保留无限成员，区间套保留公共点。','AP 让区间长度进入任意误差尺度。','BW 反过来推出 AP，不能在该反向证明里预用 AP。'],connections:[{id:'nested-intervals',reason:'嵌套闭区间产生共同点。'},{id:'archimedean',reason:'尺度缩小与反向推出 AP 都需标清方向。'},{id:'compact-characterisation',reason:'闭性进一步把无限子集聚点留在原集合。'}]
},
{
 id:'compact-characterisation',minutes:36,sourcePages:[44,44],sourceRefs:['Theorem 4.18 and Remark 4.19 · printed p.44','Corrections: both directions of unboundedness; only sufficiently short intervals contain at most one separated point','Teaching expansion: distinct witness selection and exclusion of all other cluster points'],
 lead:"集合里已经有聚点，为什么仍可能远远不够紧？一片拥挤区域，可以掩盖另一群正在逃走的成员。紧性要求每个无限子群都经得起检查。",
 sections:[
 {
  "id": "criterion",
  "title": "One crowded region cannot certify compactness",
  "zh": "从“某处会聚集”升级到“每个无限子集都有内部聚点”",
  "summary": "全称量词会把藏在局部好表现背后的坏子集找出来。",
  "blocks": [
    {
      "type": "p",
      "text": "取A=[0,1]∪ℕ。它当然有聚点，[0,1]里就有很多；可只挑出自然数这部分，便得到一个没有有限聚点的无限子集。只证明A自己有聚点，完全没管住这条外逃路线。"
    },
    {
      "type": "p",
      "text": "紧性的刻画要求更强：任取无限B⊆A，都能找到一个聚点仍属于A。有界性先让B在实轴里聚集，闭性再保证聚点不被A排除；缺少哪一层，都可以挑出暴露问题的B。"
    },
    {
      "type": "p",
      "text": "有限集和空集没有无限子集，这个全称条件自然成立，也与它们是紧集一致。下面沿两个方向证明刻画，检查每个量词究竟承担哪一项工作。"
    },
    {
      "type": "callout",
      "title": "Compactness criterion in R",
      "text": "$A\\subseteq \\mathbb R$ is compact iff every infinite subset $B\\subseteq A$ has a limit point $x\\in A$. Finite A satisfy the condition vacuously and are compact.",
      "tone": "insight"
    }
  ]
},
 s('forward','Boundedness produces a point and closedness retains it','两个假设各完成一步','聚点沿包含关系向大集合传递。',
 proof('Compactness implies the infinite-subset property',String.raw`Let A be closed and bounded, and let $B\subseteq A$ be infinite.`,String.raw`Find $x\in A\cap B'$.`,[
 {title:'Apply BW to the subset',body:String.raw`B inherits a bound from A, so BW gives $x\in B'$.`,why:'BW 应用于实际的无限子集，而不是仅对 A 本身。'},
 {title:'Use inclusion and closedness',body:String.raw`Every punctured neighbourhood meeting B meets A, so $x\in A'$. Since A is closed, $x\in A$.`,why:'先转移聚点，再使用闭性收回集合内。'}
 ],String.raw`Thus every infinite subset has a limit point in A.`)),
 s('bounded','An unbounded set contains a separated infinite subset','用绝对值处理向左或向右逃逸','不能把无界直接当成无上界。',
 proof('The infinite-subset property forces boundedness',String.raw`Assume every infinite $B\subseteq A$ has a limit point in A. Suppose A is unbounded. Use the usual recursive point-selection background.`,String.raw`Construct an infinite subset with no limit point anywhere.`,[
 {title:'Choose increasing magnitudes',body:String.raw`Choose x₁∈A. Recursively choose $x_{n+1}$∈A with $|x_{n+1}|>|x_n|+1$; the unboundedness of the set of magnitudes {|x|:$x\in A$} permits each step.`,why:'绝对值选择同时覆盖只有下方无界的集合。'},
 {title:'Check separation',body:String.raw`For $m>n$, $|x_m-x_n|\ge ||x_m|-|x_n||>1$. Thus $B=\{x_n:n\in \mathbb N\}$ is infinite and any ball of radius 1/3 contains at most one member.`,why:'反三角不等式把模长增长变成真实距离分离。'},
 {title:'Rule out every limit point',body:String.raw`A limit point would require infinitely many B members in that ball, impossible. This contradicts the assumed property.`,why:'不能声称任意有界区间至多一个点；只有足够短的窗口有此结论。'}
 ],String.raw`Therefore A is bounded.`)),
 s('closed','An omitted limit point creates the other obstruction','构造不同成员逼近漏掉的位置','还必须排除这个子集的其他聚点。',
 proof('The infinite-subset property forces closedness',String.raw`Assume the property and suppose $c\in A'$ but $c\notin A$.`,String.raw`Construct an infinite $B\subseteq A$ whose only limit point is c.`,[
 {title:'Choose distinct shrinking witnesses',body:String.raw`Choose x₁∈A with 0<|x₁−c|<1. After x₁,…,x_n, set $r=\min \{1/(n+1),|x_1-c|/2,…,|x_n-c|/2\}>0$. Choose $x_{n+1}$∈A with $0<|x_{n+1}-c|<r$.`,why:'每次半径避开全部旧距离，保证成员互异而非反复选同一个点。'},
 {title:'Show c is a limit point',body:String.raw`The set $B=\{x_n:n\in \mathbb N\}$ is infinite and $|x_n-c|<1/n$. For any $\varepsilon >0$, AP gives n with $1/n<\varepsilon $, providing a punctured witness near c.`,why:'把显式距离估计转回聚点定义。'},
 {title:'Exclude any y≠c',body:String.raw`Put $d=|y-c|>0$. All sufficiently late x_n lie within d/3 of c, hence outside $B_{d/3}(y)$. The remaining finitely many points are not enough to create a limit point; shrink that ball to avoid their nonzero distances from y.`,why:'尾部与有限前段分别排除，不能只说趋向 c 就直接断言没有其他聚点。'},
 {title:'Use the required location',body:String.raw`Thus $B'=\{c\}$, disjoint from A. No limit point of B lies in A, contradicting the property.`,why:'刻画要求聚点在 A 内，而唯一候选恰被遗漏。'}
 ],String.raw`No $c\in A'$ can be omitted, so A is closed.`)),
 s('edge-cases','The quantifiers explain finite and empty cases','没有无限子集，不表示命题失败','全称条件不是存在性承诺。',
 p(String.raw`A 有限时，不存在无限 $B\subseteq A$，因此所有这样的 B 都满足要求。这与有限集紧完全一致。不能将条件改成“存在一个无限子集有聚点”，否则有限紧集会错误地被排除。`),
 p(String.raw`若只要求聚点在 R 中，便无法区分 $(0,1)$ 与 $[0,1]$：二者都有界，所有无限子集都由 BW 在 R 中聚集。要求聚点在 A 内，正是用来检测闭性。`)),
 s('scope','This is a theorem about real compactness','一般空间不能照抄闭且有界的判定','选择和环境前提都应诚实标记。',
 p(String.raw`这里使用 R 的距离、AP、BW 与闭性。递归从每个非空候选集中取点，采用课程通常的选择背景；若要研究弱选择公理下的等价性，需要另立基础框架，本篇不声称对此作了无条件推广。`),
 p(String.raw`这个刻画将为数列版紧性提供思路，但集合成员没有时间顺序。后续构造子列时，还要让指标严格递增，不能只挑出数值附近的任意成员就称作子列。`))
 ],takeaways:['紧集的每个无限子集都在原集合内有聚点。','反向有界性要处理正负两个逃逸方向。','反向闭性需构造不同点，并证明唯一聚点在集合外。','有限与空集合按全称条件自然包含。'],connections:[{id:'compact',reason:'用无限子集行为重新识别闭且有界。'},{id:'bw-sets',reason:'正向的聚点存在来自 BW。'},{id:'isolated',reason:'分离子集展示没有聚集的逃逸方式。'}]
},
{
 id:'completeness-equivalences',minutes:38,sourcePages:[42,43],sourceRefs:['Theorems 4.16–4.17 · printed pp.42–43; Exercise 3.20 context','Correction: an endpoint set must be proved infinite before applying set BW','Teaching expansion: ordered-field assumptions, bisection invariants and AP plus NIP'],
 lead:"最紧边界存在、嵌套约束有解、无限有界集合会聚集，看似不同，却在合适背景下暴露同一种数系没有缺口的结构。",
 sections:[
 s('landscape','State the background before claiming equivalence','等价性需要在共同公理背景下理解','R 中定理都真，不等于证明已经完成。',
 {"type":"p","text":"寻找一个精确位置，可以从左侧候选的确界出发，也可以不断缩小闭区间，或追踪候选的聚点。换一种寻找路径，不应把目标偷偷搬到数系之外。"},
        {"type":"p","text":"这些等价关系必须先声明有序域背景和所需的阿基米德条件。比较定理时，逐一追踪“对象存在于哪个域”，避免用实数的结论循环证明完备性。"},
        callout('Ordered-field framework',String.raw`For an ordered field with its standard natural-number copy, the least-upper-bound property implies AP, NIP and BW. Conversely BW implies the least-upper-bound property. AP together with the closed bounded nested-interval property also implies the least-upper-bound property.`),
 p(String.raw`此处 BW 指每个无限有界子集在同一域内有聚点，NIP 指每列非空有界闭区间嵌套后有共同域内点。不能把 R 中的公共点当成 Q 中的公共点，也不能在一般有序域反向推导时预先假设 AP。`)),
 s('forward','Completeness gives both existence and scale','先确界，再区间套和无界自然数','已经完成的证明各自承担一条箭头。',
 p(String.raw`确界公理推出自然数无上界：若 s=sup N，选 n>s−1 后用 $n+1$>s 矛盾。确界公理还推出闭区间套：取左端点集合的确界，并逐一验证不超过每个右端点。`),
 p(String.raw`AP 加区间套再用二分证明 BW。这条链的每一步都已经有独立文章，不能在最前面的确界存在证明中反过来借用仍由它推出的 BW。`)),
 s('bisection','Maintain one non-bound and one upper bound','左端不是上界，比左端属于 A 更适合递进','中点不属于 A，并不妨碍构造。',
 p(String.raw`给非空且上有界 S，先取 $a_0\in S$、上界 b₀。若 a₀ 已是上界，则它是最大值与上确界，结束。否则 a₀ 不是上界，且 $a_0<b_0$。`),
 p(String.raw`对每个中点 m，若 m 是上界就令下一右端=m，左端保留；否则令下一左端=m，右端保留。因此始终 a_n 不是上界、b_n 是上界、$a_n<b_n$，区间嵌套且宽度为 (b₀−a₀)/2ⁿ。左端不必继续属于 S，这是逻辑二分而非逐次取 S 成员。`)),
 s('reverse','BW provides a common point without presupposing NIP','先推出 AP，再证明端点集合真的无限','有界且可数不足以应用集合 BW。',
 proof('BW implies the least-upper-bound property',String.raw`Assume BW in the ordered-field setting. By the independent spacing argument, BW gives AP. Use the bisection above for a nontrivial S.`,String.raw`Construct sup S without assuming completeness or NIP.`,[
 {title:'Verify the endpoint set is infinite',body:String.raw`$E=\{a_n,b_n:n\ge 0\}$ is bounded. If E were finite, its finitely many positive pairwise distances would have a positive minimum d. But 0<b_n−a_n=(b₀−a₀)/2ⁿ<d for large n by AP, impossible. Thus E is infinite.`,why:'若跳过这步，BW 的无限性前提可能根本没有建立。'},
 {title:'Locate a BW limit point in every interval',body:String.raw`BW gives $c\in E'$. For fixed N, all endpoints with index at least N lie in the closed interval [a_N,b_N]; only finitely many earlier endpoints lie outside. Finite changes do not affect limit points, so $c\in [a_N,b_N]$.`,why:'有限前段不会制造聚点，而闭区间包含其内端点集的所有聚点。'},
 {title:'Show c is an upper bound',body:String.raw`If $z\in S$ and $z>c$, choose n with $b_n-a_n<z-c$. Since $a_n\le c\le b_n$, $b_n\le c+(b_n-a_n)<z$, contradicting that b_n is an upper bound.`,why:'宽度控制让任何高于 c 的成员越过某个已知上界。'},
 {title:'Show it is least',body:String.raw`If an upper bound $u<c$ existed, choose n with $b_n-a_n<c-u$. Then $a_n\ge c-(b_n-a_n)>u$. Since a_n is not an upper bound, some $z\in S$ has $z>a_n>u$, a contradiction.`,why:'使用左端“不是上界”的全称否定，而非错误假设左端始终属于 S。'}
 ],String.raw`Thus c is the least upper bound of S. The earlier maximum case covers the remaining possibility.`)),
 s('nip','AP plus NIP gives the same boundary','公共点来源改变，最后边界检验不变','缺少 AP 时不能无条件沿用宽度趋零。',
 p(String.raw`若已知 AP 与 NIP，直接对上面的 [a_n,b_n] 应用 NIP，取得共同点 c；AP 保证宽度进入任意小正尺度。随后逐字使用上一证明的上界与最小性两段，就得到 sup S。这里无需再制造端点聚点。`),
 p(String.raw`在 Q 中，AP 成立却不完备，因而 AP 单独不够。反向谈 NIP 时也必须标记 AP；不能因为实数中的几何长度一定趋零，就在任意有序域里把这个尺度结论当作已知。`)),
 s('reading','Read equivalences as a dependency network','先辨当前假设，再选择可用箭头','结论真，不代表任何证明顺序都合法。',
 table(['Starting principle','Permitted next steps','Key caution'],[['Least-upper-bound property','AP and NIP, then BW','No circular use of BW'],['BW','AP, then bisection endpoint argument','Prove endpoint set infinite'],['AP + NIP','Bisection common point, then least bound','Retain the AP assumption']]),
 p(String.raw`数学里说“等价”意味着每个方向都能在声明的共同背景下证明。学习时可以偏好最直观的一种表达，但证明当前箭头时只能使用起点和已建立结果，这才真正理解了完备性为何有多个面貌。`))
 ],takeaways:['确界、BW 与 AP 加 NIP 的等价要写清有序域背景。','BW 先独立推出 AP，才能使用几何宽度趋零。','对端点集应用 BW 前必须证明它无限。','二分左端保持不是上界，不必始终属于原集合。'],connections:[{id:'completeness',reason:'最小上界性质是整个等价网络的中心。'},{id:'bw-sets',reason:'BW 及其推出 AP 的独立论证给出反向入口。'},{id:'nested-intervals',reason:'AP 加区间套可直接提供二分共同点。'}]
}
];
