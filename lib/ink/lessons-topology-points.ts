import {type DeepLesson,section as s,p,m,callout,table,proof} from './lesson-types';
export const topologyPointLessons:DeepLesson[]=[
{
 id:'neighbourhood',minutes:21,sourcePages:[37,37],sourceRefs:['Definition 4.1 · printed p.37','Teaching expansion: moving centres, punctured and relative neighbourhoods'],
 lead:"“附近”只有给出尺度才可检验。邻域把模糊的靠近变成一段能同时检查所有输入的范围。",
 sections:[
 {
  "id": "definition",
  "title": "A radius makes nearby precise",
  "zh": "先固定中心，再给正半径",
  "summary": "开球是实线上最基本的局部观察窗口。",
  "blocks": [
    {
      "type": "p",
      "text": "测量基准 a 时，允许误差小于 r，对应从 a−r 到 a+r 的开窗口。若误差恰好等于 r，严格小于的规则就不再接纳它。"
    },
    {
      "type": "callout",
      "title": "Open ball",
      "text": "For $a\\in\\mathbb R$ and $r>0$, $B_r(a)=\\{x\\in\\mathbb R:|x-a|<r\\}=(a-r,a+r)$. The punctured ball is $B_r(a)\\setminus\\{a\\}=\\{x:0<|x-a|<r\\}$.",
      "tone": "insight"
    },
    {
      "type": "p",
      "text": "中心 a 总在开球里，但不在去心球里；端点 a−r、a+r 不在开球里。闭球用 $|x-a|\\le r$，不能与这里的严格不等式互换。一般“a 的邻域”也可指任何包含某个 B_r(a) 的集合，本课局部定义直接使用这些开球。"
    }
  ]
},
 s('scales','Shrinking preserves local containment','只要小半径，不要零半径','缩小观察窗口可以保留已经获得的保证。',
 m(String.raw`0<deltale rquadLongrightarrowquad B_delta(a)subseteq B_r(a)`),
 p(String.raw`若 $B_r(a)\subseteq A$，则所有更小正半径的球也包含于 A；若 $B_r(a)\cap A=\varnothing $，更小球也避开 A。但大球遇到 A，并不保证小球仍遇到 A，这正是聚点定义需要“每个正半径”的原因。`),
 p(String.raw`半径零不能充当存在证明中的半径：用 $|x-a|$<0 得到空集，会让内点定义错误地变成对所有 a 都成立。`)),
 s('moving','A point inside a ball has room around it','中心改变后，半径也要改变','距边缘的余量来自三角不等式。',
 proof('A smaller ball about an interior centre',String.raw`Let $r>0$ and $x\in B_r(a)$.`,String.raw`Find $\delta >0$ such that $B_\delta (x)\subseteq B_r(a)$.`,[
 {title:'Measure the remaining margin',body:String.raw`Set $\delta =(r-|x-a|)/2$. Since $|x-a|<r$, $\delta >0$.`,why:'半径取到边缘距离的一半，先保证它严格为正。'},
 {title:'Control any point in the smaller ball',body:String.raw`If y∈B_δ(x), then |y−a|≤|y−x|+$|x-a|<\delta $+$|x-a|$=(r+$|x-a|$)/2<r.`,why:'任意 y 的距离分成两段，两段总长还留在原半径内。'}
 ],String.raw`Thus $B_\delta (x)\subseteq B_r(a)$.`)),
 s('intersection','Two local guarantees can hold together','用最小半径满足有限个要求','必须保持同一个中心。',
 p(String.raw`若两个条件分别在 B_r(a)、B_t(a) 内成立，取 $\delta =\min\{r,t\}>0$ 即可同时满足。因此两个邻域的交仍是邻域。有限多个正半径也可以这样处理。`),
 p(String.raw`无限多个正半径的下确界可能是零。例如所有 B_{1/n}(0) 的交为 $\{0\}$，没有任何正半径球包含于它。不能把有限取最小值直接推广到无限族。`)),
 s('ambient','Nearby depends on the ambient space','相对邻域只看环境内的点','环境集合改变，内点与开集判断也会改变。',
 p(String.raw`若环境是 E⊆R，在 E 内观察 $a\in E$ 时使用 E∩B_r(a)。例如 E=$[0,1]$ 时，0 的相对邻域只需包含 E 内右侧一小段，不必包含负数。`),
 p(String.raw`因此 $[0,1]$ 作为自己的环境是开集；作为 R 的子集则不是开集。后面若没有明确写相对拓扑，本课程默认环境为 R。`)),
 s('language','Translate local statements before reasoning','有没有、是否全有、能否避开','同一邻域符号承担不同量词任务。',
 table(['Local question','Formal pattern','Meaning'],[['One whole window inside A','∃r>0, B_r(a)⊆A','Interior point'],['Every window meets A','∀r>0, B_r(a)∩A≠∅','Adherence point'],['Every window meets A away from a','∀r>0, (B_r(a)\\{a})∩A≠∅','Limit point']]),
 p(String.raw`三者都谈附近，却不能只靠一张图混成同一定义。先读是否去心、量词是存在还是任意、要求包含还是相交，后面的证明路线就会清楚。`))
 ],takeaways:['开球半径必须严格为正，开球与去心球不同。','中心移动时，用到边缘的距离构造新半径。','有限多个局部要求可用最小正半径合并。','相对邻域必须写清环境集合。'],connections:[{id:'absolute-value',reason:'距离估计由三角不等式支撑。'},{id:'interior-point',reason:'一个完整邻域包含于集合刻画内点。'},{id:'limit-point',reason:'每个去心邻域都相交刻画聚点。'}]
},
{
 id:'interior-point',minutes:22,sourcePages:[37,38],sourceRefs:['Definitions 4.1–4.2; Example 4.3; Proposition 4.4 · printed pp.37–38','Teaching expansion: quantifier order and dense complements'],
 lead:"一个状态即使发生小幅双向扰动仍然可行，说明它周围有余地。内点把这种局部安全余量精确化。",
 sections:[
 {
  "id": "definition",
  "title": "An interior point has a complete local buffer",
  "zh": "存在半径，保证其中每个点",
  "summary": "半径可以随中心改变。",
  "blocks": [
    {
      "type": "p",
      "text": "若允许温度集合是 [0,1]，温度 0.5 有一段双向容差仍然合法；温度 0 本身合法，却向负方向稍动就离开范围。"
    },
    {
      "type": "p",
      "text": "将可行状态收成 A。a 是 interior point，要求某个正半径的整个开球都包含在 A 中；只看 a 属于 A 远远不够。"
    },
    {
      "type": "callout",
      "title": "Interior point",
      "text": "A point $a\\in \\mathbb R$ is interior to $A\\subseteq \\mathbb R$ if there exists $r>0$ such that $B_r(a)\\subseteq A$. Equivalently, $\\exists r>0 \\forall x\\in \\mathbb R, |x-a|<r \\Rightarrow  x\\in A$.",
      "tone": "insight"
    }
  ]
},
 s('interval','Use the distance to each endpoint','左右余量都必须为正','同一个半径要同时满足两侧要求。',
 proof('Every point of an open interval is interior',String.raw`Let $u<a<v$.`,String.raw`Find $r>0$ with $B_r(a)\subseteq (u,v)$.`,[
 {title:'Choose a two-sided margin',body:String.raw`Set $r=\min\{a-u,v-a\}/2>0$.`,why:'左右到边缘的距离都为正，较小者控制两侧。'},
 {title:'Check every nearby point',body:String.raw`For $|x-a|<r$, one has x>a−r>u and x<a+r<v. Hence $x\in (u,v)$.`,why:'检验任意点 x，而不是只检查选出的两个端点。'}
 ],String.raw`Every $a\in (u,v)$ is an interior point.`)),
 s('boundary','Membership does not create a buffer','端点属于集合也可能没有余地','半开、闭区间都能显示这个区别。',
 p(String.raw`对非退化区间 [u,v]，内点恰是 (u,v)。点 u 虽然属于集合，任何球仍包含 u−r/2，落在集合外；v 同理。对 [u,v)，u 不是内点，v 甚至不是成员。`),
 p(String.raw`对单点集 $\{a\}$，任意 B_r(a) 都含 a+r/2≠a，因此没有内点。“有限集合的每个成员是内点”混淆了在 R 中观察与把有限集合本身当环境观察。`)),
 s('dense-complement','Dense holes prevent every interior point','有理数很多，却没有完整窗口','局部存在与局部全体是两个层次。',
 p(String.raw`任意正半径球都含无理数，所以没有一个球能完全包含于 Q，因而 Q 无内点。同样由有理数稠密，$\mathbb R\setminus \mathbb Q$ 也无内点。两者都稠密，却都不能包住任何一个非空开区间。`),
 p(String.raw`更一般地，若 $\mathbb R\setminus A$ 稠密于 R，则 A 无内点；反过来 A 无内点也使每个球含 A 的外部点，从而补集稠密。这是内点与稠密性的互补关系。`)),
 s('quantifiers','One radius must serve every point in its window','不是每个点各自找一个窗口','存在与任意的顺序决定了局部保护的含义。',
 p(String.raw`内点不要求所有半径都有效。a=1/2 是 $(0,1)$ 的内点，但半径 2 的球早已超出集合。只要有一个正半径有效，更小半径都会有效。`),
 p(String.raw`半径也不必对全部内点统一有效。在 $(0,1)$ 中，靠近 0 的点可用的半径越来越小；不存在一个固定 $r>0$ 让每个 a∈$(0,1)$ 都满足 B_r(a)⊆$(0,1)$。给定 r，取 a=min{r/2,1/2}，球中就会有负数。`)),
 s('consequences','A local interval supplies infinitely many points','一个内点已经保证集合无限','反方向并不成立。',
 p(String.raw`若 $B_r(a)\subseteq A$，则 a+r/(n+2)（$n\in \mathbb N$）是 A 中无限多个互异点，所以 A 必无限。无限集合却可没有内点，例如 N、Q 与 $\{1/n:n\in \mathbb N\}$。`),
 p(String.raw`内点还必是聚点：对任意 $\varepsilon >0$，取 x=a+min{r,ε}/2，就有 $x\in A$ 且 0<$|x-a|$<ε。这里从一个固定完整窗口推出每个去心窗口都有见证点。`))
 ],takeaways:['内点需要一个包含全部附近点的正半径球。','成员关系弱于内点，闭区间端点提供反例。','稠密集合可以没有任何内点。','内点必为聚点，也保证集合无限。'],connections:[{id:'neighbourhood',reason:'内点直接使用完整开球。'},{id:'interior',reason:'把所有内点收集起来形成内部。'},{id:'rational-density',reason:'稠密补集可阻止完整邻域包含。'}]
},
{
 id:'limit-point',minutes:29,sourcePages:[37,40],sourceRefs:['Definition 4.1; Proposition 4.4; Definition 4.12 · printed pp.37–40','Teaching expansion: infinitely many nearby points and finite modifications'],
 lead:"若要描述“总有别的点靠近这里”，就不能让中心自己反复作证。聚点定义中的去心条件，排除了这个看似合格的冒名见证。",
 sections:[
 {
  "id": "definition",
  "title": "Why exclude the centre?",
  "zh": "只去掉一个候选，定义在描述什么？",
  "summary": "先试不去心的检查，再发现它与“别的点逼近”的差别。",
  "blocks": [
    {
      "type": "p",
      "text": "想判断0是否被A={0}中的点不断逼近。若只要求“每个半径内都找到A的成员”，0自己永远满足距离小于r，检查就一直通过了。但集合里根本没有另一个点。这项检查描述的是附着关系，尚未表达由别的点逼近。"
    },
    {
      "type": "math",
      "tex": "|x-a|<r\\quad\\longrightarrow\\quad 0<|x-a|<r."
    },
    {
      "type": "p",
      "text": "补上左侧的严格正数条件，就排除x=a。A={0}不再能通过；A={1/n:n∈N}却仍能在任意r>0时选n>1/r，用另一个点1/n作证。两种定义各有用途，区别只在是否允许中心。"
    },
    {
      "type": "callout",
      "title": "Limit point",
      "text": "A real a is a limit point of $A\\subseteq \\mathbb R$ if $\\forall r>0 \\exists x\\in A, 0<|x-a|<r$. Write A′ for all such a. Neither $a\\in A$ nor $a\\notin A$ is required.",
      "tone": "insight"
    },
    {
      "type": "table",
      "headers": [
        "Set A",
        "Target a",
        "Adherence point?",
        "Limit point?"
      ],
      "rows": [
        [
          "$\\{0\\}$",
          "0",
          "Yes: use x=0",
          "No: no other member"
        ],
        [
          "$\\{1/n:n\\in\\mathbb N\\}$",
          "0",
          "Yes",
          "Yes: choose n>1/r"
        ],
        [
          "$\\{0\\}$",
          "1",
          "No: radius 1/2 avoids A",
          "No"
        ]
      ]
    },
    {
      "type": "p",
      "text": "聚点未必属于集合：上表倒数集合的目标0就在集合外。见证点允许随半径改变，但每个半径都必须找到合法的非中心见证。"
    }
  ]
},
 s('examples','Endpoints can be limit points outside the set','集合可以靠近一个没有收进来的位置','不要先检查成员关系再决定能否是聚点。',
 p(String.raw`对 $A=(0,1)$，0 与 1 都是聚点。给 $r>0$，取 x=min{r/2,1/2}，则 0<x<1 且 |x−0|<r；1 处可取 1−x。同一区间内部的点也是聚点。`),
 p(String.raw`对 $A=\{a\}$，a 不是聚点，因为 $A\setminus \{a\}$=$\varnothing $。对于外部 b≠a，半径 |b−a|/2 的球避开 A，故单点集完全没有聚点。`)),
 s('reciprocal','Construct a nearby point after seeing the radius','倒数集合向零聚集','阿基米德性质提供可执行的选择。',
 proof('Zero is a limit point of the reciprocal naturals',String.raw`Let $A=\{1/n:n\in \mathbb N\}$. Use the Archimedean property.`,String.raw`Show $0\in A'$ although $0\notin A$.`,[
 {title:'Start with an arbitrary scale',body:String.raw`Let $r>0$. Choose $n\in \mathbb N$ with $n>1/r$.`,why:'先看到对方给出的尺度，再选择足够大的离散指标。'},
 {title:'Give a distinct witness',body:String.raw`The point $x=1/n$ belongs to A and satisfies 0<$|x-0|=1/n<r$.`,why:'正性既排除中心，也保证严格落在去心邻域。'}
 ],String.raw`Every punctured neighbourhood of 0 meets A, while every member of A is strictly positive.`)),
 s('infinite-local','Every neighbourhood contains infinitely many distinct members','聚点不只需要一小撮附近点','有限个正距离总能同时避开。',
 proof('Infinitely many points near a limit point',String.raw`Let $a\in A'$ and $r>0$.`,String.raw`Show $B_r(a)\cap (A\setminus \{a\})$ is infinite.`,[
 {title:'Assume only finitely many witnesses',body:String.raw`Let F=$B_r(a)\cap (A\setminus \{a\})$. It cannot be empty by the limit-point definition. If it were finite, $d=\min\{|x-a|:x\in F\}>0$ would exist.`,why:'先排除空集，才能合法取有限个正数的最小值。'},
 {title:'Remove all the proposed witnesses',body:String.raw`Set δ=min{r,d}/2>0. Any $x\in A$ with 0<$|x-a|<\delta $ would lie in F but have $|x-a|<d$, a contradiction.`,why:'新球仍在旧球内，却避开旧球里全部有限候选。'}
 ],String.raw`The punctured intersection must be infinite.`)),
 s('stability','Finite changes do not change the limit-point set','单独增删有限点，不会创造聚集','无限局部供给不会被有限删除耗尽。',
 p(String.raw`若 $A\subseteq B$，则 $A'\subseteq B'$，因为 A 的见证同样是 B 的见证。若 F 有限，$a\in A'$ 时，每个球里有无限多个 A 成员，删去 F 后仍有异于 a 的成员，因此 a∈(A∖F)′；反向由包含关系成立。`),
 p(String.raw`加入有限 F 也不产生新聚点：若 $a\notin A'$，先选一个去心球避开 A；再把半径缩小到避开 $F\setminus \{a\}$ 的全部有限正距离，即同时避开 A∪F。于是 (A∪F)′=A′。有限点是否属于集合会变，但聚集位置不变。`)),
 s('distinctions','Keep limit points separate from limits of a sequence','集合忘记重复次数，数列保留顺序','相同措辞附近，数学对象却不同。',
 p(String.raw`常数数列 a_n=a 收敛于 a，但它的值域 $\{a\}$ 没有聚点。数列允许同一个值重复出现无限次；集合只把这个值记一次。因此“数列极限属于其值域的聚点集”需要额外条件，不能直接套用。`),
 p(String.raw`聚点也不意味着每个集合点都靠近它。$A=\{1/n:n\in \mathbb N\}$∪N 在 0 附近聚集，同时还向远处延伸。局部的每球存在，与整体全体最终进入，不能互换。`))
 ],takeaways:['聚点必须使用去心邻域，不要求中心属于集合。','每个聚点邻域含无限多个互异集合点。','有限增删不改变聚点集。','数列的重复、顺序信息不会保留在值域集合中。'],connections:[{id:'neighbourhood',reason:'聚点要求所有正半径的去心球相交。'},{id:'isolated',reason:'成员不是聚点时恰为孤立点。'},{id:'closed-sets',reason:'闭集收进自己的全部聚点。'}]
},
{
 id:'adherence',minutes:22,sourcePages:[37,38],sourceRefs:['Definition 4.1; Proposition 4.4(ii) · printed pp.37–38','Teaching expansion: closure decomposition and distance-zero interpretation'],
 lead:"附着检查附近是否总能遇到集合，聚点进一步要求遇到中心之外的成员。允许不允许中心作证，就是这两个概念的最小差别。",
 sections:[
 {
  "id": "definition",
  "title": "Keep the centre, change the question",
  "zh": "用同一个集合与目标，比较两种检查",
  "summary": "附着允许中心，所以集合成员自然都是附着点。",
  "blocks": [
    {
      "type": "p",
      "text": "固定A={0}、目标a=0。任意r>0都可用x=0满足|x−a|<r，因此0是附着点；加上0<|x−a|后，没有其他成员可用，因此0不是聚点。这里没有更换集合或半径要求，只改变了中心能否作为见证。"
    },
    {
      "type": "callout",
      "title": "Adherence point",
      "text": "A real a is an adherence point of $A\\subseteq \\mathbb R$ if $\\forall r>0, B_r(a)\\cap A\\ne \\varnothing $. The set of adherence points is the closure, denoted $\\operatorname{cl} A$ or overline A.",
      "tone": "insight"
    },
    {
      "type": "table",
      "headers": [
        "Set A",
        "Target a",
        "Adherence point?",
        "Limit point?"
      ],
      "rows": [
        [
          "$\\{0\\}$",
          "0",
          "Yes: use x=0",
          "No: no other member"
        ],
        [
          "$\\{1/n:n\\in\\mathbb N\\}$",
          "0",
          "Yes",
          "Yes: choose n>1/r"
        ],
        [
          "$\\{0\\}$",
          "1",
          "No: radius 1/2 avoids A",
          "No"
        ]
      ]
    },
    {
      "type": "p",
      "text": "若目标本来不属于A，任何集合见证都自动不同于目标，此时附着点与聚点的条件一致；若目标属于A，附着关系可以只靠它自身成立。这个区分会导出后面的闭包分解cl A=A∪A′。"
    }
  ]
},
 s('decomposition','A closure adds exactly the missing limit points','成员已自动合格，外部点必须靠近','把两个来源分开，才能看清闭包添加什么。',
 proof('The closure decomposes as A union A′',String.raw`Let $A\subseteq \mathbb R$. Use the full-ball and punctured-ball definitions.`,String.raw`Show $\operatorname{cl} A=A\cup A'$.`,[
 {title:'Check members and limit points',body:String.raw`If $a\in A$, the point a lies in every $B_r(a)\cap A$. If $a\in A'$, every punctured intersection is nonempty and hence so is the full intersection. Thus $A\cup A'\subseteq \operatorname{cl} A$.`,why:'两类位置分别满足附着点定义。'},
 {title:'Inspect an adherence point outside A',body:String.raw`If a∈$\operatorname{cl} A$ but $a\notin A$, every witness $x\in B_r(a)$∩A automatically satisfies x≠a. Hence $a\in A'$.`,why:'中心不在集合时，不去心与去心的见证完全一致。'}
 ],String.raw`Therefore $\operatorname{cl} A=A\cup A'$.`)),
 s('examples','The same point may have different local roles','用单点、开区间和半开区间对比','成员、附着、聚点都要分别判断。',
 table(['Set and point','Member?','Adherence?','Limit point?'],[['{0}, point 0','Yes','Yes','No'],['(0,1), point 0','No','Yes','Yes'],['[0,1), point 0','Yes','Yes','Yes'],['[0,1], point 2','No','No','No']]),
 p(String.raw`最后一行可取半径 1/2，完全避开集合。第二行可在每个球里找到正小数。第三行也能找到异于 0 的正小数，因此附着不能仅靠“中心已在集合里”来决定是否聚集。`)),
 s('negation','Failure of adherence gives a whole empty window','一个正间隔已经足够否定','外部点与远离集合的点不是同义。',
 p(String.raw`a∉$\operatorname{cl} A$ 等价于存在 $r>0$，使 $B_r(a)\cap A=\varnothing $。所以不附着比不属于集合强：0 不属于 $(0,1)$，但没有正半径球能把它与这个集合完全分开。`),
 p(String.raw`若 $A\subseteq B$，则 $\operatorname{cl} A\subseteq \operatorname{cl} B$，因为每个遇到 A 的球都会遇到 B。空集没有附着点；全集 R 的每个点都是附着点。`)),
 s('distance','Zero distance expresses adherence for nonempty sets','下确界可以达到零，却没有最近点','距离数值不代表成员关系。',
 p(String.raw`对非空 A，距离集合 {|a−x|:$x\in A$} 非空且下有界，定义 d(a,A)=inf{|a−x|:$x\in A$}。若 a 附着，则每个 $\varepsilon >0$ 都有距离小于 ε 的成员，故下确界只能是 0。`),
 p(String.raw`反过来 d(a,A)=0 时，下确界逼近性质给每个 $\varepsilon >0$ 一个 $x\in A$ 使 |a−x|<ε，所以 a 附着。a=0、$A=(0,1)$ 时距离为 0 却没有距离为 0 的成员。空集不能直接用这里的有限实数距离定义。`)),
 s('role','Closure turns proximity into membership','把附着点收齐，是闭包的工作','后续闭集把这种接近行为稳定下来。',
 p(String.raw`在拓扑中，附着点是观察规则，闭包是按这条规则得到的新集合。对 Q，每个实数附近都有有理数，所以 $\operatorname{cl} \mathbb Q=\mathbb R$；尽管 Q 的内点集为空。`),
 {type:'pause',question:'固定A={0}∪{1/n:n≥1}。0与1都是A的成员，它们是否都是聚点？',answer:'0是聚点：任意r>0都能选n>1/r，使0<1/n<r。1不是聚点：半径1/4的去心窗口没有A的成员。不过0和1都是附着点，因为它们自身都在A里。成员身份不能单独决定是否为聚点。'},
 p(String.raw`学习时可按顺序问：中心本来属于 A 吗？若不属于，每个球是否仍遇到 A？如果答案是肯定，闭包会添加它，而且它必是聚点。这个顺序能把成员来源与外部逼近来源分清楚。`))
 ],takeaways:['附着点允许用中心自己作为邻域交集的见证。','cl A=A∪A′，闭包只增加遗漏的聚点。','不附着意味着存在一个完整邻域避开集合。','非空集合的附着点等价于到集合的距离为零。'],connections:[{id:'limit-point',reason:'中心不在集合时，附着与聚点等价。'},{id:'closure',reason:'全体附着点组成闭包。'},{id:'infimum',reason:'零距离解释使用下确界逼近性质。'}]
},
{
 id:'interior',minutes:25,sourcePages:[38,38],sourceRefs:['Definition 4.2; Proposition 4.4; Definition 4.5 · printed p.38','Teaching expansion: largest open subset and operation laws'],
 lead:"可行集合里哪些位置真的留有扰动余量？内部把这些局部安全的位置全部收起来。",
 sections:[
 s('definition','Collect all locally protected members','点的性质，变成集合运算','内部与原集合共享环境 R。',
 {"type":"p","text":"若设备允许状态组成 [0,1]，端点虽然可用，却没有双向容差；剔除端点后，(0,1) 中每个状态都有自己的正安全半径。"},
        {"type":"p","text":"interior(A) 收录 A 的所有内点。半径可以随位置而变，不要求整个集合共享一个固定容差；内部也可能为空，即使 A 本身非空。"},
        callout('Interior',String.raw`$\operatorname{int} A=\{a\in \mathbb R:\exists r>0, B_r(a)\subseteq A\}$. Always $\operatorname{int} A\subseteq A$. The lecture also writes A with a small circle.`),
 table(['A','int A','Reason'],[['[0,1)','(0,1)','Endpoints have no full ball'],['Q','∅','Every ball contains irrational points'],['Z','∅','No member contains a real interval'],['R','R','Every ball remains in R'],['∅','∅','No ball can lie in ∅']])),
 s('open','The interior is itself open','附近的内点还带着自己的小邻域','这一事实不是符号的约定，而是需要证明。',
 proof('The interior is open',String.raw`Let $a\in \operatorname{int} A$. Choose $r>0$ with $B_r(a)\subseteq A$.`,String.raw`Find a neighbourhood of a contained in $\operatorname{int} A$.`,[
 {title:'Look at points in a smaller window',body:String.raw`Let x∈$B_{r/2}(a)$. Set $\delta =(r-|x-a|)/2$>0.`,why:'把中心附近的位置逐一当作新的中心。'},
 {title:'Give each such point its own protection',body:String.raw`By the triangle inequality, $B_\delta (x)\subseteq B_r(a)$⊆A. Therefore $x\in \operatorname{int} A$. Hence $B_{r/2}(a)$⊆$\operatorname{int} A$.`,why:'原集合的一个完整球，给周围每个点也留下完整球。'}
 ],String.raw`Every point of $\operatorname{int} A$ is interior to $\operatorname{int} A$, so $\operatorname{int} A$ is open.`)),
 s('largest','Every open subset of A lies in the interior','最大开子集由包含关系刻画','最大不意味着只有一个候选点。',
 p(String.raw`设 O 开且 O⊆A。对每个 a∈O，都有球 B_r(a)⊆O⊆A，所以 $a\in \operatorname{int} A$，得到 O⊆$\operatorname{int} A$。结合 $\operatorname{int} A$ 自己开且包含于 A，它正是 A 的最大开子集。`),
 p(String.raw`于是 int($\operatorname{int} A$)=$\operatorname{int} A$：第一次已经得到开集，再取内部不会再删点。若 $A\subseteq B$，则 $\operatorname{int} A$⊆$\operatorname{int} B$，因为 A 中有效的球在 B 中仍有效。`)),
 s('intersection','Finite intersections preserve all local requirements','两个完整窗口用较小半径合并','双向包含说明为何等号成立。',
 proof('Interior commutes with binary intersection',String.raw`Let A,B⊆R.`,String.raw`Show int($A\cap B$)=$\operatorname{int} A\cap \operatorname{int} B$.`,[
 {title:'Use monotonicity in one direction',body:String.raw`Since $A\cap B$⊆A and $A\cap B$⊆B, int($A\cap B$)⊆$\operatorname{int} A\cap \operatorname{int} B$.`,why:'一个球若在交集里，就分别在两个集合里。'},
 {title:'Combine the two radii',body:String.raw`If $x\in \operatorname{int} A$∩$\operatorname{int} B$, choose $r,t>0$ with B_r(x)⊆A and B_t(x)⊆B. Then B_{min{r,t}}(x)⊆$A\cap B$.`,why:'有限个正半径的最小值仍严格为正。'}
 ],String.raw`Both inclusions hold.`)),
 s('infinite','An infinite intersection can erase every buffer','逐个有余量，不代表共同有余量','半径的无限下确界可能为零。',
 p(String.raw`取 $A_n=(-1/n,1/n)$。每个 A_n 已开，所以 0 属于全部 int A_n。然而 $\cap A_n=\{0\}$，其内部为空。证明交集只有零：若 $x\ne 0$，选 n>1/|x|，则 |x|>1/n，x 不在 A_n。`),
 p(String.raw`因此 int(∩A_n) 可以严格小于 ∩int A_n。失效环节正是无法找到一个同时小于全部 1/n 的正半径，而不是某个有限交公式算错了。`)),
 s('union','A union can create new interior points','相邻部分可以共同补齐窗口','分别缺边的点，合并后可能获得两侧空间。',
 p(String.raw`总有 $\operatorname{int} A\cup \operatorname{int} B$⊆int($A\cup B$)。但 $A=(-1,0]$、$B=[0,1)$ 时，两个内部都不含 0，合起来的 $A\cup B=(-1,1)$ 却以 0 为内点。`),
 p(String.raw`这说明内部不逐点独立于集合的其他部分：两边提供的空间可以拼成完整窗口。对运算公式不要只凭“内部就是去掉边界”的口头图像推断，必须回到球包含关系。`))
 ],takeaways:['内部是所有内点组成的集合，必包含于原集合。','int A 是包含于 A 的最大开集。','内部运算单调、幂等，且保持有限交。','无限交与一般并的等号都可能失败。'],connections:[{id:'interior-point',reason:'内部把逐点定义集中起来。'},{id:'open-sets',reason:'开集恰好等于自己的内部。'},{id:'indexed-sets',reason:'无限交的量词不能用有限最小值处理。'}]
},
{
 id:'closure',minutes:28,sourcePages:[38,40],sourceRefs:['Definition 4.2; Proposition 4.4(ii); Definition 4.5; Proposition 4.9 · printed pp.38–40','Teaching expansion: closed hull, operation laws and boundary'],
 lead:"给集合“补上缺口”，为什么有时只补两个端点，有时补完整条实轴，有时却一个点也不补？闭包补的不是图上空着的地方，而是原集合能任意靠近的位置。",
 sections:[
 {
  "id": "definition",
  "title": "Not every visible gap belongs in the closure",
  "zh": "先问能否任意逼近，再决定补不补",
  "summary": "闭包保留原成员，只加入所有无法与集合隔开的位置。",
  "blocks": [
    {
      "type": "p",
      "text": "对(0,1)，靠近得了0与1，所以闭包是[0,1]。对{0,2}，中间的1与两个成员都有正距离，取一个小窗口就能完全避开集合，所以闭包仍是{0,2}，不会变成整段[0,2]。"
    },
    {
      "type": "p",
      "text": "更反直觉的是有理数：任意实数附近都有有理数，因此它的闭包是整条实轴。是否填入一个点，不看它是不是两成员的中点，也不看集合能否精确选中它，而看每个半径的窗口是否都遇到集合。"
    },
    {
      "type": "p",
      "text": "因此闭包既不是“把两端连起来”，也不是删掉孤立成员。接下来的定义把这份任意靠近的关系收集成一个集合，并说明为什么补完之后无需再补一次。"
    },
    {
      "type": "callout",
      "title": "Closure",
      "text": "$\\operatorname{cl} A=\\{x\\in \\mathbb R:\\forall r>0, B_r(x)\\cap A\\ne \\varnothing \\}=A\\cup A'$. In particular, A⊆$\\operatorname{cl} A$.",
      "tone": "insight"
    }
  ]
},
 s('closed','The closure contains all of its own limit points','外部点与闭包也能留出正间隔','一次补齐后不会产生需要再补的新外部聚点。',
 proof('The closure is closed',String.raw`Let $x\notin \operatorname{cl} A$. Then some $r>0$ satisfies $B_r(x)\cap A=\varnothing $.`,String.raw`Show x is not a limit point of $\operatorname{cl} A$.`,[
 {title:'Keep nearby centres away from A',body:String.raw`For y∈$B_{r/2}(x)$, triangle inequality gives $B_{r/2}(y)\subseteq B_r(x)$. Thus $B_{r/2}(y)\cap A=\varnothing $ and $y\notin \operatorname{cl} A$.`,why:'同一个空窗口在中间一半区域内能给每个新中心提供空窗口。'},
 {title:'Exclude a whole neighbourhood of the closure',body:String.raw`Hence $B_{r/2}(x)\cap \operatorname{cl} A=\varnothing $. In particular, x is not a limit point of $\operatorname{cl} A$.`,why:'闭包外的点不可能是闭包遗漏的聚点。'}
 ],String.raw`Every limit point of $\operatorname{cl} A$ belongs to $\operatorname{cl} A$, so $\operatorname{cl} A$ is closed.`)),
 s('smallest','Every closed superset must contain the closure','最小闭包由包含关系决定','“最小”比较的是集合包含，不是点数。',
 proof('The closure is the smallest closed superset',String.raw`Let F be closed and $A\subseteq F$.`,String.raw`Show $\operatorname{cl} A\subseteq F$.`,[
 {title:'Members of A are already inside F',body:String.raw`Let $x\in \operatorname{cl} A$. If $x\in A$, then $x\in F$ by inclusion.`,why:'分开原成员和新增位置的来源。'},
 {title:'Missing adherence points are limit points',body:String.raw`If $x\notin A$, then $x\in A'$. Every punctured neighbourhood meeting A also meets F, so $x\in F'$⊆F.`,why:'闭集必须收进由子集提供的聚点。'}
 ],String.raw`Since $\operatorname{cl} A$ is itself closed and contains A, it is the smallest such F.`)),
 s('algebra','Closure is monotone and preserves finite unions','先验证方向，再决定能否写等号','用空邻域把不属于闭包的点排除。',
 p(String.raw`$A\subseteq B$ ⇒ $\operatorname{cl} A\subseteq \operatorname{cl} B$；闭包自己闭，所以 cl($\operatorname{cl} A$)=$\operatorname{cl} A$。有限并满足 cl($A\cup B$)=$\operatorname{cl} A\cup \operatorname{cl} B$：右侧包含于左侧由单调性得到；若 x 不在右侧，分别取球避开 A、B，再取较小半径就避开并集。`),
 p(String.raw`无限并不能照搬：$A_n=\{1/n\}$ 各自闭，但 ∪cl A_n=$\{1/n:n\in \mathbb N\}$ 不含 0；cl(∪A_n) 却含聚点 0。无限多个避开半径可能缩到零。`)),
 s('intersection','Intersections may lose common approximating points','两个集合各自能靠近，不代表交集能靠近','见证点可能来自完全不同的一侧。',
 p(String.raw`单调性给 cl($A\cap B$)⊆$\operatorname{cl} A\cap \operatorname{cl} B$。取 $A=(0,1)$、$B=(1,2)$，交集为空，所以左侧为空；右侧为 $[0,1]$∩[1,2]={1}。`),
 p(String.raw`在 1 的每个邻域里，A 有左侧见证，B 有右侧见证；却没有一个点能同时属于 A 与 B。这个例子把“对两个集合分别存在”与“存在共同成员”明确分开。`)),
 s('boundary','Boundary records where membership cannot be locally settled','闭包之外与内部之外的交界','边界可以属于集合，也可以不属于。',
 m(String.raw`\partial A=\operatorname{cl}A\setminus\operatorname{int}A`),
 p(String.raw`这是教学拓展记号。对 $[0,1)$，边界为 $\{0,1\}$，一个端点属于集合而另一个不属于。对 Q，闭包为 R、内部为空，所以边界是整个 R。`),
 p(String.raw`等价地，边界点的每个球既遇到 A 又遇到补集：附着保证前者，不是内点保证后者。这不是“外形最外围”的视觉直觉，而是局部无法用完整窗口判定内外。`))
 ],takeaways:['闭包是附着点全体，等于 A∪A′。','闭包本身闭，是包含 A 的最小闭集。','闭包单调、幂等，保持有限并。','无限并和交的公式必须检查方向与反例。'],connections:[{id:'adherence',reason:'闭包的逐点条件正是附着。'},{id:'closed-sets',reason:'闭集等于自己的闭包。'},{id:'interior',reason:'闭包与内部共同描述边界。'}]
},
{
 id:'isolated',minutes:24,sourcePages:[40,40],sourceRefs:['Definition 4.12 · printed p.40','Teaching expansion: reciprocal gaps and point-dependent separation'],
 lead:"一个位置可能确实合法，却在某个足够小的窗口内没有其他合法邻居。孤立点描述这种独处状态。",
 sections:[
 {
  "id": "definition",
  "title": "An isolated point is a member with a private window",
  "zh": "先是成员，再有局部独处",
  "summary": "集合外远离的位置不叫孤立点。",
  "blocks": [
    {
      "type": "p",
      "text": "在整数温度档位组成的集合中，档位 3 附近半径小于 1 的窗口只遇到 3 自己。温度 3.5 附近也可能没有整数，却不能因此称它为整数集合的孤立点。"
    },
    {
      "type": "callout",
      "title": "Isolated point",
      "text": "A point a is isolated in A if $a\\in A$ and ∃$r>0$, $B_r(a)\\cap A=\\{a\\}$. Equivalently, the isolated points are $A\\setminus A'$.",
      "tone": "insight"
    }
  ]
},
 s('roles','Every member is isolated or a limit point','两类对成员互斥且穷尽','附着点比这两类成员覆盖得更广。',
 p(String.raw`集合中的点总是附着点。若它还有别的成员可任意靠近，就是聚点；若没有，就存在隔离半径而成为孤立点。中心若不属于集合，还可能是外部聚点，或者完全不附着。`),
 table(['Position','Member','Adherence','Limit'],[['Isolated member','Yes','Yes','No'],['Accumulating member','Yes','Yes','Yes'],['External limit point','No','Yes','Yes'],['Outside closure','No','No','No']])),
 s('finite','Finite sets provide positive separating distances','删去中心后再取最小距离','空候选集合要单独处理。',
 p(String.raw`对有限 A 和 $a\in A$，若 $A=\{a\}$，任取 r=1；否则取 $r=(1/2)\min\{|x-a|:x\in A\setminus \{a\}\}>0$，就有 $B_r(a)\cap A=\{a\}$。不能把 a 自己留在最小值里，否则最小距离为零。`),
 p(String.raw`整数集 Z 虽然无限，每个成员也都孤立：任意整数 a 的半径 1/2 球只遇到 a。有限性是孤立的充分条件之一，并不是必要条件。`)),
 s('reciprocal','The reciprocal set has shrinking private windows','间距越来越小，仍然逐点孤立','固定一个指标后，邻近间隙仍严格为正。',
 proof('Every reciprocal natural is isolated',String.raw`Let $A=\{1/n:n\in \mathbb N\}$ and fix $n\in \mathbb N$.`,String.raw`Find r_n>0 with B_{r_n}(1/n)∩A=$\{1/n\}$.`,[
 {title:'Handle the largest point',body:String.raw`For n=1 choose r_1=1/4. All other members are at most 1/2, so the ball meets A only at 1.`,why:'首项没有左侧索引 n−1，需要单独构造。'},
 {title:'Use the two neighbouring gaps',body:String.raw`For $n\ge 2$ set r_n=(1/2)min{1/(n−1)−1/n,1/n−1/($n+1$)}>0. If $k<n$, then 1/$k\ge 1$/(n−1); if $k>n$, then 1/k≤1/($n+1$). Thus every k≠n lies farther than r_n.`,why:'倒数单调，所以最近威胁来自相邻指标，其他点更远。'}
 ],String.raw`Each point 1/n is isolated, although 0 is an external limit point.`)),
 s('uniform','Pointwise isolation is weaker than uniform separation','不能要求所有点共享一个半径','量词次序决定性质强弱。',
 p(String.raw`孤立要求对每个 $a\in A$，存在自己的 r_a>0。更强的统一分离要求存在 $r>0$，对全部 a 都有效。Z 有这样的统一半径；$\{1/n\}$ 没有，因为相邻差 1/[n($n+1$)] 可以任意小。`),
 p(String.raw`给任何 $r>0$，可先取 n 使 1/n<r，则相邻距离 1/[n($n+1$)]<r，于是 B_r(1/n) 会含 1/($n+1$)。这不反驳每个固定 n 有较小的专用半径。`)),
 s('closedness','All members isolated does not guarantee closedness','聚点也可能藏在集合之外','闭集检查全部实数位置，而不只检查成员。',
 p(String.raw`Z 所有成员孤立且闭；$\{1/n\}$ 所有成员孤立却不闭，因为漏了聚点 0。若加入 0，新的集合里原来 1/n 的小球仍可缩小来避开 0，而 0 本身成为非孤立成员。`),
 p(String.raw`因此“每个点孤立”与“没有任何聚点”不同。前者只说 $A\cap A'=\varnothing $，后者要求 $A'=\varnothing $。有限集合满足后者，但倒数集合只满足前者。`))
 ],takeaways:['孤立点必须属于集合，等价于成员不是聚点。','隔离半径可以因点而异。','倒数集合所有成员孤立，却有外部聚点零。','所有成员孤立不自动意味着闭集。'],connections:[{id:'limit-point',reason:'对成员而言，孤立与聚点恰好互补。'},{id:'finite-closed',reason:'有限正距离可同时隔离成员、排除所有聚点。'},{id:'closed-sets',reason:'闭性还必须检查集合之外是否有聚点。'}]
}
];
