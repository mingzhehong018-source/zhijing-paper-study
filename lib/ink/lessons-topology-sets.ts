import {type DeepLesson,section as s,p,m,callout,table,proof} from './lesson-types';
export const topologySetLessons:DeepLesson[]=[
{
 id:'open-sets',minutes:25,sourcePages:[38,40],sourceRefs:['Definition 4.5; Proposition 4.7(i); Proposition 4.9 · printed pp.38–40','Teaching expansion: union/intersection laws and relative openness'],
 lead:"每个位置都有一点安全余量，为什么仍找不到一个供所有位置共用的安全半径？开集要求的是各自有余地，而不是整片区域离边缘一样远。",
 sections:[
 {
  "id": "definition",
  "title": "Everyone has room, but not the same amount",
  "zh": "每点各有一个半径，不等于有一个共同半径",
  "summary": "量词顺序决定开放性要求多强。",
  "blocks": [
    {
      "type": "p",
      "text": "在(0,1)里，x=1/2周围有很宽的余地，x=0.000001也有余地，只是小得多。对任意x∈(0,1)，取r=min{x,1−x}/2就能让整段(x−r,x+r)仍留在集合里。"
    },
    {
      "type": "math",
      "tex": "\\forall x\\in A\\ \\exists r_x>0:\\ B_{r_x}(x)\\subseteq A."
    },
    {
      "type": "p",
      "text": "如果先固定一个r>0，再要求它服务所有成员，靠近端点的位置就会失败；这没有否定(0,1)是开集，因为原定义允许半径依位置变化。下面的并交性质，都要追踪这份局部余量能否保住。"
    },
    {
      "type": "callout",
      "title": "Open set",
      "text": "$A\\subseteq \\mathbb R$ is open if $\\forall a\\in A \\exists r>0, B_r(a)\\subseteq A$. Equivalently, A=$\\operatorname{int} A$.",
      "tone": "insight"
    }
  ]
},
 s('intervals','An open set need not be one bounded interval','开区间是基本例子，而非全部开集','可有多块，也可向无限远延伸。',
 p(String.raw`对 $a\in (u,v)$，半径 min{a−u,v−a}/2 的球留在区间内；对 a∈(u,∞)，取 (a−u)/2 即可。因此有界开区间与开射线都是开集。`),
 p(String.raw`$(0,1)$∪(3,4) 也开：每个成员属于其中一段，从那一段取得半径即可。形状有空隙不妨碍局部完整；开性是逐点性质，不是连成一片的性质。`)),
 s('unions','Arbitrary unions of open sets are open','成员只需来自其中一个开集','不需要从全体半径里选统一最小值。',
 proof('Arbitrary unions preserve openness',String.raw`Let {U_i:i∈I} be a family of open subsets of R.`,String.raw`Show U=∪_{i∈I}U_i is open.`,[
 {title:'Choose the relevant member of the family',body:String.raw`If $x\in U$, there exists i∈I with $x\in U_i$. Since U_i is open, some $r>0$ satisfies $B_r(x)\subseteq U_i$.`,why:'并集的成员条件提供当前点所需的一个索引。'},
 {title:'Keep the same local witness',body:String.raw`Then $B_r(x)\subseteq U_i$⊆U. If I is empty, U=$\varnothing $ is open by the vacuous definition.`,why:'来自一个分块的半径就足够，不必顾及别的分块。'}
 ],String.raw`The union is open for every index family, including the empty family.`)),
 s('intersections','Only finite intersections are guaranteed open','同时满足条件，需要共同半径','有限最小值与无限下确界不同。',
 proof('Finite intersections preserve openness',String.raw`Let U_1,…,U_k be open, with $k\ge 1$.`,String.raw`Show ∩_{j=1}^k U_j is open.`,[
 {title:'Collect finitely many positive radii',body:String.raw`For x in the intersection choose r_j>0 with B_{r_j}(x)⊆U_j. Set r=min{r_1,…,r_k}>0.`,why:'有限多个严格正数有严格正的最小值。'},
 {title:'Verify every condition together',body:String.raw`Then B_r(x)⊆U_j for every j, so B_r(x)⊆∩_{j=1}^k U_j. The empty-family intersection is R, also open.`,why:'同一个窗口同时进入每个集合。'}
 ],String.raw`Finite intersections of open sets are open.`),
 p(String.raw`无限反例为 $\cap _{n\in \mathbb N}(-1/n,1/n)=\{0\}$，不是开集。AP 排除任意非零成员，而 $\{0\}$ 不能容纳任何正半径球。`)),
 s('relative','A set may be open only in its chosen environment','环境内没有的方向，无须补上','相对开集形式为 E 与实开集的交。',
 callout('Relative openness',String.raw`$A\subseteq E$ is open in E if A=E∩O for some open O⊆R. Equivalently, each $a\in A$ has $r>0$ with E∩$B_r(a)\subseteq A$.`),
 p(String.raw`$[0,1)$=$[0,1]$∩(−1,1)，所以它在环境 $[0,1]$ 中相对开；但在 R 中不是开集，因为 0 周围任何球都有负数。始终把“在哪个环境中”一起读出。`)),
 s('independence','Open is not the logical opposite of closed','四种组合都可能出现','补集对偶不意味着两个标签互相否定。',
 table(['Set in R','Open?','Closed?'],[['(0,1)','Yes','No'],['[0,1]','No','Yes'],['[0,1)','No','No'],['∅ and R','Yes','Yes']]),
 p(String.raw`闭集的定义检查所有聚点是否收齐，开集的定义检查所有成员是否有完整窗口。这是不同任务；只有“某集合闭 iff 它的补集开”才是后续要证明的精确关系。`))
 ],takeaways:['开性要求每个成员各有正半径，不要求统一半径。','任意并与有限交保持开性。','无限交可能压掉全部局部余量。','相对开性与在 R 中开必须区分。'],connections:[{id:'interior',reason:'开集恰好等于自己的内部。'},{id:'closed-complement',reason:'闭性与补集开性构成对偶。'},{id:'indexed-sets',reason:'并与交对应不同量词，导致不同封闭规律。'}]
},
{
 id:'closed-sets',minutes:27,sourcePages:[38,40],sourceRefs:['Definition 4.5; Example 4.6; Proposition 4.7(ii); Proposition 4.9 · printed pp.38–40','Teaching expansion: arbitrary intersections, finite unions and degenerate intervals'],
 lead:"把左右端点都收进来，为什么集合仍可能不是闭集？遗漏的逼近目标不一定在两端，也可能藏在中间。",
 sections:[
 {
  "id": "definition",
  "title": "Including the endpoints does not make every set closed",
  "zh": "闭不是外形上“封了口”",
  "summary": "必须留住全部聚点，而不只留住最左与最右。",
  "blocks": [
    {
      "type": "p",
      "text": "集合A=ℚ∩[0,1]包含端点0与1，却仍不是实轴中的闭集。区间内部的无理数√2/2不在A里，但可以被A里的有理数任意逼近；这个遗漏的聚点已经足以破坏闭性。"
    },
    {
      "type": "p",
      "text": "反过来，{0,1}在实轴中是闭集：没有需要补入的聚点，两个孤立成员也完全允许存在。因此闭集既不要求每个成员都被别的成员围绕，也不意味着集合是一整段。"
    },
    {
      "type": "p",
      "text": "精确要求是A′⊆A：所有能由别的集合点逼近的位置，都被原集合接住。下面分别检查闭区间、交并运算及有界性，避免把图形外观当成定义。"
    },
    {
      "type": "callout",
      "title": "Closed set",
      "text": "$A\\subseteq \\mathbb R$ is closed if $A'\\subseteq A$. Since $\\operatorname{cl} A=A\\cup A'$, this is equivalent to $\\operatorname{cl} A=A$.",
      "tone": "insight"
    }
  ]
},
 s('interval','Prove interval closedness by excluding outside points','不必先精确列出所有聚点','这种方法同时覆盖退化单点区间。',
 proof('Every bounded closed interval is closed',String.raw`Let a≤b and A=[a,b].`,String.raw`Show $A'\subseteq A$.`,[
 {title:'Exclude points to the left',body:String.raw`If x<a, choose $r=(a-x)/2>0$. Every y∈B_r(x) satisfies y<x+r<a, so $B_r(x)\cap A=\varnothing $. Hence $x\notin A'$.`,why:'集合外左侧点与端点之间有严格正间隔。'},
 {title:'Exclude points to the right',body:String.raw`If x>b, choose $r=(x-b)/2$. Then B_r(x) lies strictly to the right of b and $x\notin A'$.`,why:'右侧情形对称，但仍给出具体半径。'},
 {title:'Return to the required inclusion',body:String.raw`Every x∉[a,b] fails to be a limit point. Thus all limit points belong to [a,b].`,why:'证明外部没有聚点，就是所需包含关系的逆否形式。'}
 ],String.raw`The interval [a,b] is closed, including the case a=b.`),
 callout('Degenerate interval',String.raw`When a=b, [a,a]=$\{a\}$ has no limit points. The equality [a,b]′=[a,b] requires a<b; closedness itself does not.`,'caution')),
 s('intersections','Arbitrary intersections of closed sets are closed','交集的见证也属于每个较大集合','这里不需要统一半径。',
 proof('Arbitrary intersections preserve closedness',String.raw`Let {F_i:i∈I} be closed subsets of R and F=∩_{i∈I}F_i.`,String.raw`Show $F'\subseteq F$.`,[
 {title:'Transfer the limit point to each superset',body:String.raw`If $x\in F'$, then $F\subseteq F_i$ implies $x\in F_i'$ for every i∈I. Closedness gives $x\in F_i$ for every i.`,why:'交集里的任意去心见证同时属于每个集合。'},
 {title:'Collect all the memberships',body:String.raw`Hence x∈∩_{i∈I}F_i=F. For I=$\varnothing $ the intersection is R, which is closed.`,why:'全称成员条件正是交集定义。'}
 ],String.raw`The intersection is closed for arbitrary index families.`)),
 s('unions','Finite unions can share a common exclusion radius','集合外位置可以同时避开有限部分','无限并会失去这个保证。',
 proof('A binary union of closed sets is closed',String.raw`Let A and B be closed, and let $x\notin A\cup B$.`,String.raw`Show $x\notin (A\cup B)'$.`,[
 {title:'Find separate empty balls',body:String.raw`Since $x\notin A$ and A is closed, $x\notin A'$. A punctured ball avoiding A also avoids A entirely because $x\notin A$. Thus choose $r>0$ with $B_r(x)\cap A=\varnothing $. Likewise choose $t>0$ avoiding B.`,why:'必须结合中心不是成员，才能从去心空球变成完整空球。'},
 {title:'Combine the exclusions',body:String.raw`B_{min{r,t}}(x) avoids $A\cup B$, so x is not a limit point of $A\cup B$.`,why:'两个正半径的最小值同时避开两部分。'}
 ],String.raw`No outside point is a limit point, so $A\cup B$ is closed. Induction gives finite unions.`),
 p(String.raw`无限并不保证闭：每个 $\{1/n\}$ 闭，但其并集遗漏聚点 0。`)),
 s('bounds','Closedness and boundedness answer different questions','局部极限位置，与整体大小控制分开','不要根据图形是否有限长决定闭性。',
 table(['Set','Closed?','Bounded?'],[['[0,1]','Yes','Yes'],['R or Z','Yes','No'],['(0,1)','No','Yes'],['(0,∞)','No','No']]),
 p(String.raw`闭集也不一定含内点。Z、有限集没有内点；它们仍然没有遗漏的聚点。这些区分在紧集定义中会同时出现。`)),
 s('limits','Closedness records retention of approachable positions','先理解集合，再连接收敛','不能直接把每个成员都称为聚点。',
 p(String.raw`若 $x_n\in A$ 且 $x_n\to x$，则每个球最终遇到某个 x_n，所以 $x\in \operatorname{cl} A$；A 闭时便有 $x\in A$。这条方向由附着点立即解释，允许数列重复和常数情况。`),
 p(String.raw`反方向“包含全部集合内收敛数列的极限 ⇒ 闭”需要从每个附着点选出距离小于 1/n 的成员，再用 AP 证明收敛。后续数列章节会展开；此处不以尚未建立的数列结论替代闭集的邻域定义。`))
 ],takeaways:['闭集要求 A′⊆A，而不是 A′=A。','排除外部点能统一证明所有闭区间的闭性。','任意交、有限并保持闭性。','闭性与有界、内点、成员聚集性分别独立判断。'],connections:[{id:'closure',reason:'闭集正好等于自己的闭包。'},{id:'finite-closed',reason:'有限集的聚点集为空，仍可闭。'},{id:'compact',reason:'在本课实数环境，闭且有界构成紧性。'}]
},
{
 id:'finite-closed',minutes:21,sourcePages:[38,40],sourceRefs:['Proposition 4.4(iii); Proposition 4.7(iii) · printed pp.38–40','Teaching expansion: empty cases and finite minimum-distance proof'],
 lead:"有限个候选无法在一个新位置周围无限加密。把所有距离中的最小正余量找出来，就能解释有限集为什么闭。",
 sections:[
 s('target','Prove the stronger fact that no limit points exist','闭性只需包含，有限集却能彻底排除','聚点检查的中心可以在集合外。',
 {"type":"p","text":"假设只允许三个固定座位位置。对一个不在名单中的位置，它与这三个位置各有正距离，其中最小者仍为正，因而可以留出一个避开整份名单的窗口。"},
        {"type":"p","text":"有限性让有限个正距离有正的最小值。证明还要处理中心恰为成员时如何避开其余成员，并据此排除任意外部聚点。"},
        callout('Finite closed-set theorem',String.raw`If $F\subseteq \mathbb R$ is finite, then $F'=\varnothing $ and therefore F is closed.`),
 p(String.raw`仅证明每个成员孤立还不够，因为外部也可能有聚点：倒数集合就是反例。有限集的证明必须从任意 $a\in \mathbb R$ 出发，不预先假设 a∈F。`)),
 s('proof','Avoid finitely many positive distances at once','先删去中心，再处理空集','有限最小值的每个输入都必须严格为正。',
 proof('A finite subset of R has no limit points',String.raw`Let $F\subseteq \mathbb R$ be finite and let $a\in \mathbb R$ be arbitrary.`,String.raw`Find $r>0$ with $B_r(a)\cap (F\setminus \{a\})=\varnothing $.`,[
 {title:'Remove a possible zero distance',body:String.raw`Put $G=F\setminus \{a\}$. If $G=\varnothing $, choose r=1; the punctured intersection is already empty.`,why:'空集没有最小距离；中心若属于集合，必须先把它删去。'},
 {title:'Take the positive minimum in the nonempty case',body:String.raw`If $G\ne \varnothing $, all $|x-a|$ for x∈G are positive and there are finitely many. Let $d=\min\{|x-a|:x\in G\}>0$ and choose $r=d/2$.`,why:'非空、有限、各项正，三项合起来才保证最小值存在且正。'},
 {title:'Exclude every other member',body:String.raw`No x∈G satisfies $|x-a|<r$ because every such distance is at least d>r. Thus a∉F′ in both cases.`,why:'一个正半径同时排除了全部有限候选。'}
 ],String.raw`Since $a\in \mathbb R$ was arbitrary, $F'=\varnothing $⊆F; hence F is closed.`)),
 s('empty-singleton','Empty sets and singletons are included','不要让特殊情形藏在符号里','边界案例能检验论证是否完整。',
 p(String.raw`$F=\varnothing $ 时没有任何邻域交集见证，因此没有聚点；闭性条件 $\varnothing $⊆$\varnothing $ 成立。$F=\{c\}$ 时，中心 a=c 对应 $G=\varnothing $；a≠c 则取 |c−a|/2 避开它。`),
 p(String.raw`这也说明“有成员就有聚点”错误。单点集有一个附着点，却没有聚点；成员存在与持续有其他点靠近是两回事。`)),
 s('interior','A finite set has no real interior','任何真实窗口都含无限多个点','有限集在 R 中不能容纳一个球。',
 p(String.raw`若某个 B_r(a)⊆F，则 a+r/(n+2)（$n\in \mathbb N$）给出无限多个互异成员，矛盾。因此 $\operatorname{int} F=\varnothing $。非空有限集在 R 中闭但不开；空集既开又闭。`),
 p(String.raw`若把 F 自身当环境，情况就变了：每个成员可用有限距离隔离，所以每个单点在 F 中相对开，所有子集都相对开且相对闭。不要把相对结论搬回 R。`)),
 s('isolation','Finite separation is local and exact','每个成员都有自己的私有窗口','全局统一间距在有限集合也能取得。',
 p(String.raw`对 a∈F，刚才避开 $F\setminus \{a\}$ 的球与 F 的交恰为 $\{a\}$，所以每个成员孤立。若 F 至少含两点，有限个两两距离的最小值 d>0，还能用 d/2 作为全部成员共同的隔离半径。`),
 p(String.raw`这个统一选择来自有限性；倒数集合虽逐点孤立，却没有统一半径。N 则既无限又有统一间隔，说明统一间隔也不意味着有限。`)),
 s('converses','Closed sets need not be finite or lack limit points','不要把证明中的充分条件反过来','分别给出失败方向的例子。',
 table(['Proposed converse','Counterexample','What fails'],[['Closed ⇒ finite','Z','Closed but infinite'],['Closed ⇒ no limit points','[0,1]','Every point is a limit point'],['All members isolated ⇒ closed','{1/n:n∈N}','External limit point 0 is omitted']]),
 p(String.raw`有限性只是确保有限正距离可以同时避开的强条件。后面研究无限集合时，必须关注新的聚集现象；BW 正是说在有界环境里，无限个点终将产生聚点。`))
 ],takeaways:['有限集完全没有聚点，因此闭。','最小距离证明必须先排除零距离与空集。','有限集在 R 中内部为空，每个成员孤立。','闭、孤立与有限的逆向推论都需要反例检查。'],connections:[{id:'limit-point',reason:'否定聚点定义只需构造一个空去心窗口。'},{id:'isolated',reason:'有限集成员的隔离由相同距离构造给出。'},{id:'closed-sets',reason:'没有聚点是闭性的充分条件。'}]
},
{
 id:'closed-complement',minutes:27,sourcePages:[40,40],sourceRefs:['Proposition 4.9 · printed p.40','Teaching expansion: closure/interior duality and relative complements'],
 lead:"对某点“附近全部禁止”，与“它不可能是允许位置的聚点”描述同一局部事实。补集把包含问题翻成排除问题。",
 sections:[
 {
  "id": "statement",
  "title": "The complement exchanges local inclusion and exclusion",
  "zh": "先固定环境，再取补集",
  "summary": "本节默认所有补集都在 R 中取。",
  "blocks": [
    {
      "type": "p",
      "text": "将合法温度范围取为 [0,1]，外部任一温度都能留出小窗口完全避开合法范围；这正是非法温度集合在实轴上为开的原因。"
    },
    {
      "type": "callout",
      "title": "Open–closed duality",
      "text": "For $A\\subseteq \\mathbb R$, A is closed if and only if $\\mathbb R\\setminus A$ is open. Equivalently, A is open if and only if $\\mathbb R\\setminus A$ is closed.",
      "tone": "insight"
    },
    {
      "type": "p",
      "text": "这是 A 与它的补集之间的关系，不是说 A 自己只能在开闭中二选一。R 与空集都是既开又闭，$[0,1)$ 则两者都不是。"
    }
  ]
},
 s('forward','Closedness gives a window inside the complement','外部点不是成员，也不是聚点','中心不属于 A 是把去心条件升级的关键。',
 proof('Closed implies open complement',String.raw`Assume A is closed and let x∈$\mathbb R\setminus A$.`,String.raw`Find $r>0$ such that $B_r(x)\subseteq \mathbb R\setminus A$.`,[
 {title:'Exclude the limit-point alternative',body:String.raw`If $x\in A'$, closedness would imply $x\in A$, contradicting the choice. Thus $x\notin A'$, so some $r>0$ has $B_r(x)\cap (A\setminus \{x\})=\varnothing $.`,why:'闭集外不能遗漏聚点，故聚点的全称条件失败。'},
 {title:'Restore the centre without adding an A member',body:String.raw`Since $x\notin A$, A∖{x}=A. Hence $B_r(x)\cap A=\varnothing $ and $B_r(x)\subseteq \mathbb R\setminus A$.`,why:'中心不在原集合，完整球也全部留在补集。'}
 ],String.raw`Every point of the complement is interior, so $\mathbb R\setminus A$ is open.`)),
 s('reverse','An open complement prevents omitted limit points','假设遗漏聚点，就用外部窗口反驳','完整空球当然也没有去心见证。',
 proof('Open complement implies closed',String.raw`Assume $\mathbb R\setminus A$ is open.`,String.raw`Show every $x\in A'$ belongs to A.`,[
 {title:'Suppose a limit point were outside',body:String.raw`Let $x\in A'$ and suppose $x\notin A$. Openness of $\mathbb R\setminus A$ gives $r>0$ with $B_r(x)\subseteq \mathbb R\setminus A$.`,why:'把外部点当作补集的成员，获得完整局部空间。'},
 {title:'Contradict the required local intersection',body:String.raw`Then $B_r(x)\cap A=\varnothing $, contrary to $x\in A'$. Therefore $x\in A$.`,why:'聚点在每个去心球都必须有成员，而当前完整球已空。'}
 ],String.raw`Thus $A'\subseteq A$ and A is closed.`)),
 s('operators','Interior and closure are complement duals','完整包含与完全避开可以互译','等式逐点来自同一个邻域条件。',
 m(String.raw`\operatorname{int}A=\mathbb R\setminus\operatorname{cl}(\mathbb R\setminus A),\qquad \operatorname{cl}A=\mathbb R\setminus\operatorname{int}(\mathbb R\setminus A)`),
 p(String.raw`$x\in \operatorname{int} A$ 等价于存在球包含于 A，也就是存在球不遇到补集，等价于 x 不附着于补集。这给第一式；把 A 换成补集并取补集就得第二式。`),
 p(String.raw`因此 $\operatorname{cl} \mathbb Q=\mathbb R$ 与 int($\mathbb R\setminus \mathbb Q$)=$\varnothing $ 是同一事实的两种表述；内部与闭包不是彼此的集合补集，而是需要先对输入集合取补集再运算。`)),
 s('de-morgan','De Morgan laws explain the operation symmetry','开集任意并，对应闭集任意交','无限与有限的差异也被保留下来。',
 p(String.raw`任意闭集交的补集，等于其开补集的任意并，因此开；原交集便闭。有限闭集并的补集，是有限开集交，因此开。这样可从开集规律系统地推出闭集规律。`),
 p(String.raw`若误认为无限开集交总开，对偶就会误认为无限闭集并总闭。反例 (−1/n,1/n) 与 $\{1/n\}$ 分别提醒两条推广都不成立。`)),
 s('relative','The ambient complement must change together','相对闭集取 E 内的补集','环境切换不能只换结论而不换定义。',
 callout('Relative duality',String.raw`For $A\subseteq E\subseteq \mathbb R$, A is closed in E if and only if $E\setminus A$ is open in E. Equivalently, A=E∩F for some closed $F\subseteq \mathbb R$.`),
 p(String.raw`令 E=$(0,1)$∪(2,3)，$A=(0,1)$。A 在 E 内既开又闭：它相对开，而 $E\setminus A$=(2,3) 也相对开。它却不是 R 中的闭集，因为端点 0、1 遗漏在外。`))
 ],takeaways:['闭与开通过同一环境内的补集互相转换。','正向证明需结合中心不属于原集合。','内部和闭包满足补集对偶，而非直接互补。','相对开闭必须使用相对环境的补集。'],connections:[{id:'closed-sets',reason:'聚点包含定义可以转成外部空窗口。'},{id:'open-sets',reason:'空窗口正好是补集成员的局部完整空间。'},{id:'de-morgan',reason:'并交封闭规律由补集对偶系统转换。'}]
},
{
 id:'dense-sets',minutes:27,sourcePages:[40,40],sourceRefs:['Definition 4.11 · printed p.40','Teaching expansion: relative neighbourhoods, isolated points and cardinality'],
 lead:"一个集合可以不包含任何一小段区间，却仍出现在每个小窗口里。为什么“到处找得到”与“占满一片地方”完全不同？",
 sections:[
 {
  "id": "definition",
  "title": "Everywhere nearby, nowhere a full interval",
  "zh": "稠密提供近似，不提供精确覆盖",
  "summary": "把“窗口一定遇到它”与“窗口全部属于它”分开。",
  "blocks": [
    {
      "type": "p",
      "text": "有理数在实轴中稠密：任意目标、任意正半径，都能找到有理数落进窗口。可同一个窗口也有无理数，所以有理数不包含任何非空开区间，内部为空。"
    },
    {
      "type": "math",
      "tex": "\\operatorname{cl}_{\\mathbb R}\\mathbb Q=\\mathbb R,\\qquad\\operatorname{int}_{\\mathbb R}\\mathbb Q=\\varnothing."
    },
    {
      "type": "p",
      "text": "看似冲突的两句，检查的量词不同：稠密说每个窗口里至少有一个合格点，内点说某个窗口里全部点都合格。还要注明环境：A稠密于E，只要求靠近E里的目标，不要求覆盖实轴的其他位置。"
    },
    {
      "type": "callout",
      "title": "Dense subset",
      "text": "For $A\\subseteq E\\subseteq \\mathbb R$, A is dense in E if $\\forall e\\in E \\forall r>0, B_r(e)\\cap A\\ne \\varnothing $. Equivalently, $E\\subseteq \\operatorname{cl}_{\\mathbb R} A$, or $\\operatorname{cl}_{E} A=E$.",
      "tone": "insight"
    }
  ]
},
 s('examples','Both rational and irrational points are dense','可数与不可数，都能填满每个观察窗口','点数和局部覆盖能力分属两类概念。',
 p(String.raw`Q 与 $\mathbb R\setminus \mathbb Q$ 都稠密于 R，来自前面每个开区间含有理数与无理数的构造。它们却都无内点。稠密不等于含一个完整区间，也不等于不可数。`),
 p(String.raw`N 不稠密于 R：以 1/2 为中心、半径 1/4 的球不含自然数。无界性不能保证每个局部窗口有成员。空集只稠密于空环境；任何非空环境都有位置找不到见证。`)),
 s('relative-open','Every nonempty relative open region must be met','把逐点尺度改写成局部区域','两个表述的见证可以互相构造。',
 proof('Density and relative open sets',String.raw`Let $A\subseteq E\subseteq \mathbb R$.`,String.raw`Show A is dense in E iff every nonempty relatively open V⊆E meets A.`,[
 {title:'Use a local ball inside a relative open set',body:String.raw`Assume A is dense. Write nonempty V=E∩O with O open in R. Choose e∈V and $r>0$ with B_r(e)⊆O. Density gives $a\in A$∩B_r(e); since $A\subseteq E$, this a lies in V.`,why:'集合 A 的见证自动在环境中，完整球又把它留在 O。'},
 {title:'Test the basic relative windows',body:String.raw`Conversely, for $e\in E$ and $r>0$, V=E∩B_r(e) is nonempty and relatively open. If it meets A, then B_r(e)∩A≠$\varnothing $.`,why:'基本窗口含中心，所以能应用非空相对开集条件。'}
 ],String.raw`The two density formulations are equivalent.`)),
 s('endpoints','Density at an endpoint still uses the whole environment','目标点可以靠单侧成员接近','不要误把开放窗口要求成双侧都供点。',
 p(String.raw`Q∩$[0,1]$ 稠密于 $[0,1]$。内部 e∈$(0,1)$ 可在 (max{0,e−r},min{1,e+r}) 中选有理数；端点 e=0、1 自己已是有理成员，也可分别用区间 (0,min{1,r})、(max{0,1−r},1) 给出异点见证。`),
 p(String.raw`更一般地，稠密只要求球与集合相交，不要求中心左右两边各有成员。若环境是 $\{0\}$，它自身已稠密于自己，虽然没有聚点。`)),
 s('isolated','Dense subsets must include isolated environment points','一个独处位置无法由别的点替代','稠密不等价于处处有异点逼近。',
 proof('Isolated points cannot be omitted from a dense subset',String.raw`Let $A\subseteq E$ be dense in E and let $e\in E$ satisfy B_r(e)∩E={e} for some $r>0$.`,String.raw`Show $e\in A$.`,[
 {title:'Apply density at the isolated point',body:String.raw`Density supplies $a\in A$∩B_r(e). Since $A\subseteq E$, $a\in E$∩B_r(e)={e}.`,why:'环境里唯一可用的局部见证就是中心自己。'},
 {title:'Identify the witness',body:String.raw`Thus a=e and $e\in A$.`,why:'若删去这个点，局部区域将彻底失去 A 的成员。'}
 ],String.raw`Every isolated point of E belongs to every dense subset of E.`)),
 s('operations','Density is not preserved by every set operation','各自处处出现，交集仍可以为空','见证点的身份不能混同。',
 p(String.raw`若 A 稠密于 R 且 $A\subseteq B\subseteq \mathbb R$，则 B 也稠密；增加成员保留所有见证。两个稠密集的交却不一定稠密：Q 与 $\mathbb R\setminus \mathbb Q$ 各自稠密，交集为空。`),
 p(String.raw`但稠密 A 与非空实开集 O 必相交；更强地 A∩O 稠密于 O。给 e∈O 与 $r>0$，先取 $\delta >0$ 使 B_δ(e)⊆O，再用 A 的稠密性在 B_{min{δ,r}}(e) 中找点，即同时留在 O 与目标球内。`))
 ],takeaways:['A⊆E 稠密于 E 等价于 E⊆cl_R A。','稠密可以没有内点，也可以可数。','每个非空相对开区域都必须遇到稠密子集。','环境的孤立点必须被任何稠密子集收进来。'],connections:[{id:'rational-density',reason:'有理数在每个实区间内提供可构造见证。'},{id:'irrational-density',reason:'无理数也可任意逼近，显示点数不决定稠密。'},{id:'closure',reason:'稠密性用环境包含于闭包表述。'},{id:'isolated',reason:'孤立环境位置不能靠别的点代替。'}]
},
{
 id:'compact',minutes:29,sourcePages:[38,39],sourceRefs:['Definition 4.5(iii); Proposition 4.7(iv) · printed pp.38–39','Teaching expansion: attained bounds, closed subsets and operation limits'],
 lead:"一串点始终待在允许集合里，极限却可能被规则排除。紧性在实数中同时堵住两种退路：向无穷逃走，以及在逼近尽头掉出集合。",
 sections:[
 {
  "id": "definition",
  "title": "Can a limit escape a bounded set?",
  "zh": "一直在范围里，为什么目标却不在？",
  "summary": "用两种不同的失败，解释闭与有界为什么要同时出现。",
  "blocks": [
    {
      "type": "p",
      "text": "在K=(0,1]中选点1、1/2、1/3……，每个点都合法，数列的极限0却不合法。范围已经有界，缺少的是把逼近位置也接纳进来的闭性。"
    },
    {
      "type": "p",
      "text": "反过来，在闭集[0,+∞)中选1、2、3……，没有遗漏有限聚点的问题，却仍找不到有限收敛子列，因为这些点不断向远处逃。闭性没有提供共同范围。"
    },
    {
      "type": "callout",
      "title": "Compact subset of R",
      "text": "In this course, $K\\subseteq \\mathbb R$ is compact if it is closed and bounded: K′⊆K and ∃$M\\ge 0$ ∀$x\\in K$, $|x|\\le M$.",
      "tone": "insight"
    },
    {
      "type": "p",
      "text": "两项条件合起来后，在实数里每条K内数列都有一个收敛到K内某点的子列。这里强调子列：在紧集[0,1]中交替选0、1，整列仍可不收敛。紧性提供可抽取的内部目标，不是让所有变化自动停止。"
    },
    {
      "type": "p",
      "text": "通常拓扑学以开覆盖的有限子覆盖定义紧性，在 R 中与闭且有界等价，这就是 Heine–Borel 定理。此处遵循讲义的实数定义；不能把“闭且有界”当作任意空间中通用的紧性定义。"
    }
  ]
},
 s('examples','Check the two requirements separately','不要用闭性替代大小，也不要反过来','空集与单点也包含在定义内。',
 table(['Set in R','Closed','Bounded','Compact'],[['[0,1] or {2}','Yes','Yes','Yes'],['∅','Yes','Yes','Yes'],['[0,1)','No','Yes','No'],['R or N','Yes','No','No'],['Q∩[0,1]','No','Yes','No']]),
 p(String.raw`最后一行在区间内遗漏无理聚点；例如 √2/2 可由附近区间中的有理数逼近，却不属于集合。任何有限集合都闭且有界，因而紧；反过来 $[0,1]$ 显示紧集可以无限乃至不可数。`)),
 {
  "id": "extrema",
  "title": "A nonempty compact set attains its bounds",
  "zh": "上确界与下确界成为真实成员",
  "summary": "非空、有界、闭各自承担独立任务。",
  "blocks": [
    {
      "type": "p",
      "text": "这也解释了紧集为什么能真正取得自己的上下边界：有界先给有限确界，逼近确界的点不能只把我们带到一个集合外的位置。下面的证明把这个直觉写成聚点与闭性的条件。"
    },
    {
      "type": "proof",
      "title": "A nonempty compact subset of R has a maximum and a minimum",
      "given": "Let $K\\subseteq \\mathbb R$ be nonempty, closed and bounded.",
      "goal": "Show sup K∈K and inf K∈K.",
      "steps": [
        {
          "title": "Obtain finite bounds from completeness",
          "body": "Nonemptiness and boundedness give $s=\\sup K$ and $t=\\inf K$ in R.",
          "why": "空集不能直接使用本课程非空集合的上、下确界存在性。"
        },
        {
          "title": "Make the supremum an adherence point",
          "body": "For every $\\varepsilon >0$ the supremum property gives $x\\in K$ with $s-\\varepsilon <x\\le s$. Thus $|x-s|<\\varepsilon $ and $s\\in \\operatorname{cl} K$. Since K is closed, $s\\in K$.",
          "why": "允许取到 s 本身，所以使用附着而非强制去心的聚点。"
        },
        {
          "title": "Repeat the lower-bound argument",
          "body": "For every $\\varepsilon >0$ the infimum property gives y∈K with $t\\le y<t+\\varepsilon $. Hence $|y-t|<\\varepsilon $, so $t\\in \\operatorname{cl} K$=K.",
          "why": "下确界同样由一侧逼近进入闭包。"
        }
      ],
      "conclusion": "The supremum is max K and the infimum is min K."
    }
  ]
},
 s('hypotheses','Each hypothesis protects a specific conclusion','删去一条，极值就可能消失','极值存在并不是紧性的等价定义。',
 p(String.raw`$(0,1)$ 非空有界却不闭，上下确界 1、0 都不属于它。R 非空闭却无界，没有有限最大最小值。空集虽然紧，却没有成员可以充当最大最小值，所以定理必须写非空。`),
 p(String.raw`反方向也不成立：K=$\{0,1\}$∪((1/4,3/4)∩Q) 有最大值 1 与最小值 0，却遗漏 (1/4,3/4) 内的无理聚点，因而不闭、不紧。取到两个端点并不能保证内部所有极限位置都保留。`)),
 s('subsets','Closed subsets inherit compactness','有界由包含继承，闭性另行保证','不能只说是紧集的子集就结束。',
 proof('A closed subset of a compact subset of R is compact',String.raw`Let $K\subseteq \mathbb R$ be compact and let $F\subseteq K$ be closed in R.`,String.raw`Show F is compact.`,[
 {title:'Inherit the global bound',body:String.raw`Choose $M\ge 0$ with $|x|\le M$ for all $x\in K$. The same M bounds every $x\in F$ because $F\subseteq K$.`,why:'全局大小控制沿子集包含传递。'},
 {title:'Combine the two conditions',body:String.raw`F is closed by assumption and bounded by the previous step. Hence F is compact by the course definition.`,why:'闭性不是由任意子集自动继承，而是定理明确的假设。'}
 ],String.raw`Every closed-in-R subset of K is compact.`),
 p(String.raw`若只知 F 在 K 中相对闭，可写 F=K∩C，其中 C 在 R 中闭；K 也闭，故 F 在 R 中闭，仍可应用定理。任意子集则不行，例如 $(0,1)$⊆$[0,1]$。`)),
 s('families','Finite unions and nonempty-family intersections behave differently','闭性与有界性要分别检查','空索引族是容易遗漏的边界情形。',
 p(String.raw`有限多个紧集的并闭，且可取有限个界的最大值，因此紧；空并为空集也紧。任意非空索引族的紧集交闭，并包含于任选一个成员紧集中，所以有界，也紧，交集可以为空。`),
 p(String.raw`空索引族的交在 R 中是 R，不有界，所以不紧。无限并也不保证紧：每个 $\{n\}$ 紧，它们的并 N 却无界。后续 BW 与紧性的聚点刻画将解释为什么闭、有界能保证无限集合不丢失聚集位置。`))
 ],takeaways:[
  "在实数中，闭保留逼近位置，有界防止外逃；紧性保证内部的收敛子列，而非整列必收敛。",
  "非空紧集达到上确界和下确界，空集需单独对待。",
  "紧集的闭子集紧，任意子集不一定。",
  "有限并与非空索引族的任意交保持紧性。"
],connections:[{id:'closed-sets',reason:'闭性让附着位置留在集合内。'},{id:'bounded-sets',reason:'有界性防止整体逃向无穷。'},{id:'maximum-minimum',reason:'非空紧集的上、下确界成为真实极值。'}]
}
];
