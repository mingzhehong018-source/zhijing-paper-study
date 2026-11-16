import {type DeepLesson,p,m,callout,table,proof} from './lesson-types';

export const setLessons:DeepLesson[]=[
{
 id:'set-builder',minutes:25,sourcePages:[7,9],sourceRefs:['Examples 1.24–1.25 · printed p.7','Definitions 1.35 and Remark 1.37 · printed p.9','Teaching expansion: restricted predicates, parametrized sets and domain changes'],
 lead:"集合的关键不在于把成员写了多少个，而在于是否给出一条能判断任意候选的清楚规则。",
 sections:[
 {
  "id": "why",
  "title": "A rule instead of an endless list",
  "zh": "用筛选规则代替无限列举",
  "summary": "成员条件说明对象为何在集合里，而不只是给出几个样本。",
  "blocks": [
    {
      "type": "p",
      "text": "正奇数可以写成 $\\{1,3,5,\\ldots\\}$，但省略号本身没有唯一含义。若约定从正整数中选择不能被二整除的数，规则就清楚了；别人可以据此判断任意一个整数是否属于这个集合，不必等待我们把它列到足够远。"
    },
    {
      "type": "p",
      "text": "一个可靠的集合描述需要两个部分：允许考虑的对象范围，以及这些对象必须满足的性质。范围是原材料，条件是筛选。相同条件在不同范围里可能筛出不同集合，条件中还不能出现对某些候选根本未定义的运算。"
    }
  ]
},
 {id:'definition',title:'Definition: a restricted predicate',zh:'冒号右边是条件，左边是候选范围',summary:'such that 表示满足后面性质的对象才被保留。',blocks:[
 callout('Set-builder notation',String.raw`Given a set $U$ and a property $P(x)$ defined for every $x\in U$, the notation $A=\{x\in U:P(x)\}$ denotes the subset of $U$ consisting exactly of the elements satisfying $P$.`),
 m(String.raw`x\in A\Longleftrightarrow\bigl(x\in U\land P(x)\bigr).`),
 p(String.raw`上式的右侧在允许解释 $P$ 的上下文中理解；通常先固定 $x\in U$，就可以简写成 $x\in A\Longleftrightarrow P(x)$。冒号也常写成竖线，$\{x\in U\mid P(x)\}$，含义相同。这里的竖线不是绝对值，也不是整除符号。`),
 p(String.raw`在大括号内部，$x$ 是被绑定的占位变量。把所有相关位置一致改成 $t$，如 $\{t\in U:P(t)\}$，不会改变集合。若条件里有一个外部参数 $a$，它则需要在上下文中事先给定；集合可能随着 $a$ 改变。`)
 ]},
 {id:'odd',title:'An existential condition describes the odd positives',zh:'把奇数的存在表示放进成员条件',summary:'一个候选数在集合中，当且仅当能找到合法参数。',blocks:[
 m(String.raw`O=\{n\in\mathbb N:\exists k\in\mathbb N,\ n=2k-1\}.`),
 p(String.raw`本课程自然数从一开始，所以 $k=1,2,3,\ldots$ 对应 $n=1,3,5,\ldots$。验证 $7\in O$，给出 $k=4$ 并检查 $7=2\cdot4-1$；验证 $2\notin O$，需要说明方程 $2=2k-1$ 没有自然数解，因为它迫使 $k=3/2$。存在条件的验证与否定需要不同证据。`),
 proof('Two descriptions of the same odd-number set',String.raw`Let $O=\{n\in\mathbb N:\exists k\in\mathbb N,n=2k-1\}$ and $T=\{2k-1:k\in\mathbb N\}$.`,String.raw`Prove $O=T$.`,[
 {title:'From the predicate to a generated value',body:String.raw`If $n\in O$, some $k\in\mathbb N$ satisfies $n=2k-1$. Thus $n$ is one of the values listed by the rule defining $T$, so $n\in T$.`,why:'提取存在量词的见证，解释这个元素确实由参数法生成。'},
 {title:'From a generated value to the predicate',body:String.raw`If $n\in T$, then $n=2k-1$ for some $k\in\mathbb N$. Since $k\ge1$, $n$ is a positive integer. Hence $n\in\mathbb N$ and it satisfies the predicate defining $O$.`,why:'不仅验证公式，还验证输出属于描述法指定的自然数范围。'}
 ],String.raw`The two notations define exactly the same set.`)
 ]},
 {id:'parametrization',title:'Filtering inputs and collecting outputs are different forms',zh:'筛选原对象，与收集生成值',summary:'参数不同，不一定生成不同元素。',blocks:[
 table(['Notation','What becomes a member','Membership requires'],[
 [String.raw`$\{x\in U:P(x)\}$`,'The original candidate x','x belongs to U and satisfies P.'],
 [String.raw`$\{f(t):t\in T\}$`,'An output f(t)','At least one admissible input produces that output.']]),
 p(String.raw`例如 $\{n^2:n\in\mathbb Z\}$ 收集整数平方。参数一和负一都产生同一个元素一；集合只保留一次。不同参数可以给出相同输出，所以“参数有多少个”不自动等于“不同元素有多少个”。后面像集与单射会精确处理这种区别。`),
 p(String.raw`也要留意输出不必仍在参数集合中。例如 $\{1/n:n\in\mathbb N\}$ 是实数集合，参数是自然数而多数输出并不是自然数。参数范围与结果所在的集合，不能因为使用同一对大括号就被混为一谈。`)
 ]},
 {id:'domain',title:'The domain makes the definition meaningful',zh:'先排除未定义，再筛选性质',summary:'公式必须对候选有意义，不能用“条件为假”掩盖未定义。',blocks:[
 p(String.raw`若写 $\{x\in\mathbb R:1/x>0\}$，零处的表达式没有实数意义。更清楚的写法是 $\{x\in\mathbb R\setminus\{0\}:1/x>0\}$，最后可证明它等于 $(0,\infty)$。先指定定义域，再判断性质；这不是一个可以省略的真假分支。`),
 table(['Description','Result'],[
 [String.raw`$\{x\in\mathbb R:x^2=2\}$`,String.raw`$\{-\sqrt2,\sqrt2\}$, using the established real roots.`],
 [String.raw`$\{x\in\mathbb Q:x^2=2\}$`,String.raw`$\varnothing$, by the irrationality argument.`],
 [String.raw`$\{x\in[0,\infty):x^2=2\}$`,String.raw`$\{\sqrt2\}$.`]]),
 p(String.raw`同一等式配上不同范围会给出两个、零个或一个元素。这里将根的存在与无理性作为已建立或后续说明的事实使用，并不靠改写集合记号证明这些事实。描述一个集合，不等于证明它非空。`)
 ]},
 {id:'relations',title:'Prove equality by comparing the predicates',zh:'成员条件等价，集合才能相等',summary:'一个方向的蕴含只得到包含。',blocks:[
 m(String.raw`\{x\in U:P(x)\}=\{x\in U:Q(x)\}\Longleftrightarrow\forall x\in U\,[P(x)\Longleftrightarrow Q(x)].`),
 p(String.raw`若只能证明 $P(x)\Rightarrow Q(x)$，就只能保证左边包含于右边；反向还可能多出对象。平方、除法、开方等变形是否可逆，需要在相同范围内核对。把代数化简结果直接写成集合相等前，应检查有没有丢解或增解。`),
 p(String.raw`更高层看，集合描述法将性质组织成对象。我们可以对这些对象做并、交、包含比较，再把结论翻译回逻辑条件。它让“有哪些对象满足这些要求”成为可以继续运算和研究的问题，而不只是一个记号缩写。`)
 ]}
 ],takeaways:['集合描述法同时需要合法范围与筛选条件。','参数生成法收集的是输出，不一定是参数本身。','重复参数值不会造成集合元素重复计数。','条件等价给出集合相等，单向蕴含只给出包含。'],connections:[{id:'membership',reason:'描述法最终通过成员条件解释。'},{id:'quantifiers',reason:'存在参数决定一个对象能否被生成。'},{id:'domain-image',reason:'收集函数输出就是像集的基本结构。'},{id:'logic-sets',reason:'真值范围使逻辑变成集合关系。'}]
},
{
 id:'empty-universe',minutes:26,sourcePages:[7,8],sourceRefs:['Definition 1.26 and Remark 1.32 · printed pp.7–8','Scope correction: U is a fixed ambient set, not a set of all sets','Teaching expansion: empty families and vacuous truth'],
 lead:"空集没有成员；装着空集的集合有一个成员。先数清外层直接收录的对象，再讨论补集所依赖的范围。",
 sections:[
 {
  "id": "empty",
  "title": "No members, or one empty member?",
  "zh": "先看外层有没有元素",
  "summary": "空集只由“没有成员”决定，不由写法或用途决定。",
  "blocks": [
    {
      "type": "callout",
      "title": "Empty set",
      "text": "The empty set, denoted $\\varnothing$, is the set with no elements. Thus there is no object $x$ such that $x\\in\\varnothing$.",
      "tone": "insight"
    },
    {
      "type": "p",
      "text": "比较 $\\varnothing$ 与 $\\{\\varnothing\\}$：前者没有成员，后者的唯一成员是空集这个对象。$\\{x\\in\\mathbb R:x^2<0\\}$ 没有成员，因此等于空集；描述规则不同，不会制造不同的空集。"
    },
    {
      "type": "p",
      "text": "判断“不满足某条件”的全部对象时，还需先固定讨论范围U。下面先说明这个范围，再解释空范围下的全称判断，以及空指标族的并交约定。"
    }
  ]
},
 {id:'ambient',title:'The universe is relative to the discussion',zh:'全集是本次讨论的范围',summary:'本课程的 U 不应理解成包含所有集合的绝对全集。',blocks:[
 callout('Ambient set',String.raw`Fix a set $U$ containing all objects under discussion. Sets considered in this context are subsets of $U$, and complements are taken relative to $U$ unless another ambient set is specified.`),
 p(String.raw`讨论实数区间时常取 $U=\mathbb R$；讨论整数奇偶时可取 $U=\mathbb Z$；讨论有限班级中的成员时可取该班全体。不同问题可以有不同范围，但同一次补集恒等式中必须保持范围一致。`),
 callout('Clarifying the lecture wording',String.raw`Definition 1.26 informally describes U as containing “everything”. Here this means every object allowed in the current context. It is not an assertion that a set containing all sets exists.`),
 p(String.raw`用性质筛选对象时，我们从一个已经给定的集合中筛选，而不宣称任何描述都能无条件产生一个“包含所有符合对象”的集合。初等分析不需要展开公理集合论，但需要保留这种范围意识，避免让直觉中的全集承担过强含义。`)
 ]},
 {id:'vacuous',title:'An empty domain changes the proof obligation',zh:'没有对象时，全称与存在为何不同',summary:'全称不能被反例击败，存在却没有见证。',blocks:[
 m(String.raw`\forall x\in\varnothing:P(x)\ \text{ is true},\qquad\exists x\in\varnothing:P(x)\ \text{ is false}.`),
 proof('The empty set is included in every set',String.raw`Let $A$ be any set.`,String.raw`Prove $\varnothing\subseteq A$.`,[
 {title:'Write the only possible failure',body:String.raw`Failure of the inclusion would require an object $x$ with $x\in\varnothing$ and $x\notin A$.`,why:'否定包含必须找到原集合中的失败成员。'},
 {title:'Exclude that failure',body:String.raw`No object belongs to $\varnothing$, so no such witness exists. Hence every member of $\varnothing$ belongs to $A$ vacuously.`,why:'不是挑选一个特殊空对象完成证明，而是说明反例根本没有合法来源。'}
 ],String.raw`Thus $\varnothing\subseteq A$ for every set $A$.`),
 p(String.raw`这不证明 $A$ 有元素，也不证明 $\varnothing\in A$。全称命题自身不提供对象的存在性；要从定义中实际取一个成员，还须证明集合非空。后续定理写 nonempty，常是在保护这样的取元素步骤。`)
 ]},
 {id:'algebra',title:'Empty and universal sets anchor the operations',zh:'没有要求与不可能要求',summary:'并、交、补集在这两个极端对象上有清楚行为。',blocks:[
 table(['Identity for A ⊆ U','Element-level meaning'],[
 [String.raw`$A\cup\varnothing=A$`,'An impossible alternative adds no members.'],
 [String.raw`$A\cap\varnothing=\varnothing$`,'No member can meet an impossible joint condition.'],
 [String.raw`$A\cap U=A$`,'All members of A already lie in U.'],
 [String.raw`$A\cup U=U$`,'The ambient set already contains all allowed members.']]),
 p(String.raw`这些式子可以逐元素验证，不能只靠把空集当“数字零”类比。例如交空集得到空集，而交全集才保持原集合；哪一个对象像单位元，取决于正在使用哪种运算。补集则给出 $U^c=\varnothing$ 与 $\varnothing^c=U$。`)
 ]},
 {id:'empty-family',title:'No sets in the family is different from an empty member',zh:'空集合族，不是族里有一个空集',summary:'指标范围为空时，存在和全称给出运算约定。',blocks:[
 callout('Ambient-relative convention',String.raw`For subsets of a fixed $U$, define $\bigcup_{i\in\varnothing}A_i=\varnothing$ and $\bigcap_{i\in\varnothing}A_i=U$. These follow from existential and universal membership conditions over an empty index set.`),
 p(String.raw`并集要求至少存在一个指标提供成员，空指标集合没有这样的见证；交集要求对每个指标满足成员条件，空指标范围没有任何限制，所以保留全部 $U$。这里交集的结果依赖固定的环境集合，不能把它解释为一个绝对的“所有对象”。`),
 p(String.raw`若族中有一个空集而指标集合非空，交集反而是空集，因为每个共同成员都必须属于那个空集。没有任何集合施加要求，与存在一个不可能满足的要求，逻辑上恰好相反。`)
 ]},
 {id:'scope-repair',title:'State the family before taking all unions or intersections',zh:'“所有集合”需要一个可核查的范围',summary:'用 U 的子集族解释讲义中的直觉表达。',blocks:[
 m(String.raw`\bigcup_{A\subseteq U}A=U,\qquad\bigcap_{A\subseteq U}A=\varnothing.`),
 p(String.raw`第一式因为每个参与集合都在 $U$ 内，而 $U$ 自己也参与并集；第二式因为空集是参与交集的一个成员，所以不可能存在共同元素。若 $U$ 本身为空，两式仍成立，因为此时 $U=\varnothing$。`),
 p(String.raw`这种写法把讲义 Remark 1.32 的直觉限制在明确的子集族内，不需要一个由绝对“所有集合”组成的对象。以后读到补集、任意集合族、空指标时，都先确定环境与索引范围，再应用熟悉规律。`)
 ]}
 ],takeaways:['空集没有成员，而以空集为唯一成员的集合不为空。','U 是固定讨论范围，不是宣称存在所有集合的绝对全集。','空范围下全称真、存在假，不能从全称直接提取对象。','固定 U 下空族并为空、空族交为 U；有一个空成员又是另一回事。'],connections:[{id:'membership',reason:'空集的判断要看当前层有没有直接成员。'},{id:'quantifiers',reason:'空范围中的量词决定真值与证明职责。'},{id:'complement',reason:'补集必须相对于明确的环境集合。'},{id:'indexed-sets',reason:'空指标的并交由存在与全称成员条件解释。'}]
},
{
 id:'union',minutes:25,sourcePages:[7,7],sourceRefs:['Definitions 1.27–1.29 · printed p.7','Teaching expansion: least upper set, overlap, disjointness and interval endpoints'],
 lead:"把两个来源合并，不意味着把重叠的人算成两个人。并集保留的是至少来自一边的对象。",
 sections:[
 {
  "id": "definition",
  "title": "Definition: at least one membership",
  "zh": "至少通过一个成员条件",
  "summary": "并集对应包含式的或，而非排他的二选一。",
  "blocks": [
    {
      "type": "p",
      "text": "假设活动接受吉他社与摄影社报名。一个同时加入两社的人当然在联合名单里，却仍是同一个人；若要计算报名人次，则需要另一种允许重复的记录方式。"
    },
    {
      "type": "callout",
      "title": "Definition 1.27",
      "text": "For sets $A,B\\subseteq U$, their union is $A\\cup B=\\{x\\in U:x\\in A\\lor x\\in B\\}$.",
      "tone": "insight"
    },
    {
      "type": "p",
      "text": "若 $A=\\{1,2\\}$、$B=\\{2,3\\}$，则 $A\\cup B=\\{1,2,3\\}$。二同时属于两边，仍属于并集，并且只作为同一个元素出现一次。数学中的或允许两个条件同时成立，这决定了并集怎样处理重叠。"
    },
    {
      "type": "math",
      "tex": "x\\in A\\cup B\\Longleftrightarrow(x\\in A\\lor x\\in B)."
    }
  ]
},
 {id:'cases',title:'Different directions need different evidence',zh:'进入并集与从并集出发的证明不同',summary:'进入只需一个分支，离开时必须考虑可能来自哪边。',blocks:[
 p(String.raw`要证明某个 $x$ 属于 $A\cup B$，证明 $x\in A$ 就足够，不必再决定是否也在 $B$。但若已知 $x\in A\cup B$，不能擅自选择 $x\in A$ 当成已知；它也可能仅来自 $B$。此时常需分两种可能分别推导共同目标。`),
 proof('The union fits inside every common containing set',String.raw`Let $A\subseteq C$ and $B\subseteq C$.`,String.raw`Prove $A\cup B\subseteq C$.`,[
 {title:'Unpack an arbitrary union member',body:String.raw`Let $x\in A\cup B$. Then $x\in A$ or $x\in B$.`,why:'并集给出或条件，并没有替我们固定其中一个来源。'},
 {title:'Cover both possibilities',body:String.raw`If $x\in A$, then $x\in C$ since $A\subseteq C$. If $x\in B$, then $x\in C$ since $B\subseteq C$. Thus in every case $x\in C$.`,why:'两个分支都得到同一个目标，因此不论对象来自哪里都能继续。'}
 ],String.raw`Hence $A\cup B\subseteq C$.`)
 ]},
 {id:'least',title:'Union is the smallest common enlargement',zh:'并集是同时容纳两边的最小集合',summary:'它既足够大，又没有添加无关对象。',blocks:[
 m(String.raw`A\subseteq A\cup B,\qquad B\subseteq A\cup B.`),
 p(String.raw`每个原集合的成员都有一条合法进入并集的途径，所以并集同时容纳两边。前一节又证明任何同时容纳两边的 $C$ 都必须容纳并集。因此“小”指包含关系上的最小，而不是某种几何长度或元素数量最少的猜测。`),
 p(String.raw`如果已经有 $A\subseteq B$，左边没有提供超出 $B$ 的新对象，所以 $A\cup B=B$。反过来，若并集恰好等于 $B$，由 $A\subseteq A\cup B$ 可得 $A\subseteq B$。这给出一个包含关系的等价刻画。`)
 ]},
 {id:'intervals',title:'Endpoints belong if either set supplies them',zh:'区间拼接要逐个检查端点',summary:'区间是否连成一片，取决于接点是否被保留。',blocks:[
 table(['Union','Result','Reason at the joining point'],[
 [String.raw`$(0,1)\cup[1,2)$`,String.raw`$(0,2)$`,'1 is supplied by the second interval.'],
 [String.raw`$(0,1)\cup(1,2)$`,String.raw`$(0,2)\setminus\{1\}$`,'Neither interval supplies 1.'],
 [String.raw`$[0,1]\cup\{2\}$`,String.raw`$[0,1]\cup\{2\}$`,'The gap (1,2) is not filled.']]),
 p(String.raw`并集不是把最小左端点与最大右端点之间全部涂满。若中间某个数不属于任何一边，它就没有进入并集的证据。图形可以帮助发现缺口，但用具体成员资格才能分清缺口、接点和最外侧端点。`)
 ]},
 {id:'algebra',title:'Basic laws follow from inclusive alternatives',zh:'交换、结合和单调性从或条件得来',summary:'重排进入途径，不改变可进入的对象。',blocks:[
 m(String.raw`A\cup B=B\cup A,\qquad(A\cup B)\cup C=A\cup(B\cup C),\qquad A\cup A=A.`),
 p(String.raw`前两条来自或的交换与结合，第三条来自重复一个成员条件不增加新选择。若 $A\subseteq A'$，那么 $A\cup B\subseteq A'\cup B$：来自 $A$ 的对象仍能进入 $A'$，来自 $B$ 的对象保持原途径。这种单调性可以在复杂集合包含中逐步替换已知部分。`),
 p(String.raw`空集没有提供任何进入途径，所以 $A\cup\varnothing=A$；全集已经提供全部允许对象，所以 $A\cup U=U$。这些不是孤立公式，而是同一成员规则在极端集合上的应用。`)
 ]},
 {id:'disjoint',title:'Overlap and disjoint union',zh:'无交时才可以直接相加有限元素个数',summary:'是否重叠是额外信息，不包含在普通并集里。',blocks:[
 callout('Definition 1.28: disjoint union notation',String.raw`When $A\cap B=\varnothing$, the notes use $A\sqcup B$ for their union to emphasize disjointness. For finite sets, $|A\cup B|=|A|+|B|-|A\cap B|$.`),
 p(String.raw`减去交集是因为重叠元素在分别计数时被计算了两次。只有没有重叠时，有限集合的并集个数才直接等于两边之和。前面的 $\{1,2\}$ 与 $\{2,3\}$ 各有两个元素，而并集只有三个。`),
 p(String.raw`有些教材把 disjoint union 定义成给元素加来源标签的另一个对象，即使原集合重叠也能构造；本课程此处采用的是“原集合已经不相交”的强调记号。遇到相同符号在别的语境出现，应先检查定义，不要把两种约定混用。`)
 ]}
 ],takeaways:['并集允许任一边提供成员，也允许两边同时提供。','从并集已知条件出发，常需处理两个来源分支。','并集是包含两边的最小共同扩大。','拼区间不自动填缺口；有限计数还需扣除重叠。'],connections:[{id:'connectives',reason:'包含式或决定并集的成员规则。'},{id:'intersection',reason:'交集记录并集计数中的重叠部分。'},{id:'indexed-sets',reason:'多集合并把二选一推广为存在一个指标。'},{id:'inclusion',reason:'最小共同扩大由包含关系刻画。'}]
},
{
 id:'intersection',minutes:26,sourcePages:[7,8],sourceRefs:['Definition 1.27 · printed p.7','Set equality rule and Theorem 1.31 · printed p.8','Teaching expansion: greatest common restriction, common witnesses and distributivity'],
 lead:"多个条件同时成立时，必须是同一个对象通过所有条件。分别找到几位合格者，并不能保证有人同时合格。",
 sections:[
 {
  "id": "definition",
  "title": "Definition: simultaneous membership",
  "zh": "同一个元素必须同时属于两边",
  "summary": "交集保留共同成员，不是保留彼此相似的元素。",
  "blocks": [
    {
      "type": "p",
      "text": "排练需要既会指弹又能在周五到场的人。有人会指弹、另一个人周五有空，还不足以组成符合要求的单人候选；要看两张名单有没有共同成员。"
    },
    {
      "type": "callout",
      "title": "Definition 1.27",
      "text": "For sets $A,B\\subseteq U$, their intersection is $A\\cap B=\\{x\\in U:x\\in A\\land x\\in B\\}$.",
      "tone": "insight"
    },
    {
      "type": "p",
      "text": "若 $A=\\{1,2\\}$、$B=\\{2,3\\}$，唯一共同成员是二，所以 $A\\cap B=\\{2\\}$。证明一个对象在交集中，需要对同一个对象分别验证两项条件；已知它在交集中，则可以取出任一项条件继续使用。"
    },
    {
      "type": "math",
      "tex": "x\\in A\\cap B\\Longleftrightarrow(x\\in A\\land x\\in B)."
    }
  ]
},
 {id:'nonempty',title:'Two nonempty sets need not meet',zh:'各自非空，不等于有共同元素',summary:'两个存在见证可能不是同一个对象。',blocks:[
 p(String.raw`$A=\{0\}$ 与 $B=\{1\}$ 都非空，交集却为空。分别有 $a\in A$ 和 $b\in B$，并没有给出一个同时属于两边的 $x$。同样，“有学生会吉他”和“有学生会钢琴”并不保证有同一个学生两者都会。`),
 m(String.raw`A\cap B\ne\varnothing\Longleftrightarrow\exists x\in U\,(x\in A\land x\in B).`),
 p(String.raw`右边存在量词作用于完整的且条件，不能改成 $(\exists x\in A)\land(\exists y\in B)$。这正是后续谈共同解、同时约束、集合族交集时最需要保留的信息：对象可以有很多性质，但必须由同一个见证承担。`)
 ]},
 {id:'greatest',title:'Intersection is the greatest common restriction',zh:'交集是两边共同容纳的最大子集',summary:'它既不超出任何一边，也不漏掉其他共同子集。',blocks:[
 proof('The common-subset characterization',String.raw`Let $A,B,C$ be sets.`,String.raw`Show $C\subseteq A\cap B$ if and only if $C\subseteq A$ and $C\subseteq B$.`,[
 {title:'Extract both inclusions',body:String.raw`Assume $C\subseteq A\cap B$. Any $x\in C$ then belongs to both $A$ and $B$, so $C\subseteq A$ and $C\subseteq B$.`,why:'交集的一个成员同时提供两项成员保证。'},
 {title:'Combine the same arbitrary member',body:String.raw`Assume $C\subseteq A$ and $C\subseteq B$. For arbitrary $x\in C$, the two assumptions give $x\in A$ and $x\in B$. Hence $x\in A\cap B$.`,why:'两条包含关系作用在同一个 x 上，得到联合成员条件。'}
 ],String.raw`Exactly the common subsets of $A$ and $B$ are contained in $A\cap B$.`),
 p(String.raw`特别地，$A\cap B\subseteq A$ 且 $A\cap B\subseteq B$。任何共同子集又包含于它，所以称它是“最大共同子集”。这里的最大仍按包含比较，不是在说画图面积最大。`)
 ]},
 {id:'intervals',title:'Intersect intervals by combining inequalities',zh:'区间交集取同时满足的不等式',summary:'两个端点的严格性由原条件共同决定。',blocks:[
 table(['Intersection','Result','Member condition'],[
 [String.raw`$[0,2]\cap(1,3)$`,String.raw`$(1,2]$`,String.raw`$x>1$ and $x\le2$.`],
 [String.raw`$[0,1]\cap[1,2]$`,String.raw`$\{1\}$`,'The single shared endpoint is included by both.'],
 [String.raw`$[0,1)\cap[1,2]$`,String.raw`$\varnothing$`,'The only possible joining point is excluded by the first.']]),
 p(String.raw`先将每个区间变成自己的不等式，再把且条件合并。不能因为两段闭包在图上接触就宣布有共同点；端点是否真的属于原集合，必须逐边核对。交集可以是区间、一个点或空集，不能默认它总是“有长度的部分”。`)
 ]},
 {id:'distribution',title:'Distribute a shared requirement over alternatives',zh:'共同要求怎样进入每一个分支',summary:'交对并的分配来自且对或的分配。',blocks:[
 proof('Intersection distributes over union',String.raw`Let $A,B,C\subseteq U$ and let $x\in U$ be arbitrary.`,String.raw`Prove $A\cap(B\cup C)=(A\cap B)\cup(A\cap C)$.`,[
 {title:'Read the left membership',body:String.raw`We have $x\in A\cap(B\cup C)$ exactly when $x\in A$ and ($x\in B$ or $x\in C$).`,why:'先按括号展开定义，保留共同条件与可选分支的层级。'},
 {title:'Use the logical distributive law',body:String.raw`This is equivalent to ($x\in A$ and $x\in B$) or ($x\in A$ and $x\in C$).`,why:'每个可选分支都带上同一个 A 成员条件，不漏掉任何分支。'},
 {title:'Return to set language',body:String.raw`The latter condition means $x\in(A\cap B)\cup(A\cap C)$. The equivalence holds for every $x\in U$, hence the sets are equal.`,why:'逐元素条件是双向等价，所以得到的是相等，而不只是单向包含。'}
 ],String.raw`The distributive identity holds for all three sets.`)
 ]},
 {id:'order',title:'More restrictions can only shrink the result',zh:'添加要求，只会缩小共同成员范围',summary:'交集规律反映条件的强弱。',blocks:[
 m(String.raw`A\cap U=A,\quad A\cap\varnothing=\varnothing,\quad A\cap A=A,\quad A\subseteq B\Longleftrightarrow A\cap B=A.`),
 p(String.raw`重复同一条件不改变结果；加入永真条件不改变结果；加入不可能条件就清空结果。若原来已有 $A\subseteq B$，对 $A$ 成员再要求属于 $B$ 没增加限制，因此交集仍为 $A$。反过来，若交集等于 $A$，则每个 $A$ 成员都确实属于 $B$。`),
 p(String.raw`对于增长的一串约束，要求越多，交集越小。但每个有限阶段有解，并不保证所有阶段共享一个解；无穷交集需要进一步研究。这是区间套、紧致性等主题的入口，不能把有限交集的直观无条件外推。`)
 ]}
 ],takeaways:['交集要求同一个对象同时满足两边成员条件。','分别非空不保证有共同成员，必须提供同一个见证。','交集是包含意义下最大的共同子集。','添加约束只能缩小交集，无穷共同解还需要额外论证。'],connections:[{id:'connectives',reason:'交集的成员资格由逻辑且表达。'},{id:'inclusion',reason:'最大共同子集通过双向包含刻画。'},{id:'indexed-sets',reason:'有限共同条件推广到每个指标的共同条件。'},{id:'nested-intervals',reason:'无限多约束同时有解需要范围和闭性等结构保证。'}]
},
{
 id:'indexed-sets',minutes:32,sourcePages:[7,8],sourceRefs:['Definition 1.29 · printed p.7','Remark 1.32 · printed p.8, interpreted relative to a fixed ambient set','Teaching expansion: arbitrary index sets, empty families, shrinking intervals and quantifier dependence'],
 lead:"反复变化的名单，需要把“第几份名单”与“名单中的谁”分开。指标让一整族集合可以被统一讨论。",
 sections:[
 {
  "id": "family",
  "title": "A family has indices and sets",
  "zh": "指标用来选集合，不是自动成为集合元素",
  "summary": "分清指标 i、集合 Aᵢ 和被检查的对象 x。",
  "blocks": [
    {
      "type": "p",
      "text": "假设 A_n 是第 n 周能来排练的人。至少能来一周的人属于这些名单的并；每一周都能来的人属于它们的交。周数与人员承担不同角色。"
    },
    {
      "type": "callout",
      "title": "Indexed family",
      "text": "Let $I$ be a set of indices and let $A_i\\subseteq U$ for each $i\\in I$. The family $(A_i)_{i\\in I}$ assigns a set to every index. Different indices may designate the same set.",
      "tone": "insight"
    },
    {
      "type": "p",
      "text": "例如 $A_n=(0,1/n)$，指标 $n$ 是正整数，集合 $A_n$ 是实数区间，被检查的元素 $x$ 则是一个实数。$n\\in I$、$x\\in A_n$ 及 $A_n\\subseteq U$ 是三种不同层次的判断，不能互换。"
    },
    {
      "type": "p",
      "text": "本节先包含讲义的自然数指标情形，再明确推广到任意给定指标集。重复指定同一个集合不会改变并交结果，因为并交只关心成员条件，不计重复次数；但保留指标有助于追踪每一项约束的来源。"
    }
  ]
},
 {id:'definitions',title:'Union is existential; intersection is universal',zh:'并对应存在一个，交对应每一个',summary:'先固定被检查的 x，再让指标变化。',blocks:[
 m(String.raw`\bigcup_{i\in I}A_i=\{x\in U:\exists i\in I,\ x\in A_i\},\qquad\bigcap_{i\in I}A_i=\{x\in U:\forall i\in I,\ x\in A_i\}.`),
 p(String.raw`证明 $x$ 在族并中，只需给出一个合法指标；证明它在族交中，必须让任意指标都通过。反过来，从族交中已知成员资格，可以固定任何一个指标取出对应条件；从族并中已知成员资格，只能知道存在某个指标，不能预先指定它是一。`),
 table(['Failure','Exact witness pattern'],[
 [String.raw`$x\notin\bigcup_{i\in I}A_i$`,String.raw`$\forall i\in I,\ x\notin A_i$ (for $x\in U$).`],
 [String.raw`$x\notin\bigcap_{i\in I}A_i$`,String.raw`$\exists i\in I,\ x\notin A_i$ (for $x\in U$).`]]),
 p(String.raw`空指标时，这两种量词给出空族并等于空集、空族交等于固定的 $U$。若没有指定环境集合，就不应把空族交写成一个无限制的“所有对象集合”。`)
 ]},
 {id:'expanding',title:'An expanding union needs a covering index',zh:'增长区间的并，如何证明没有遗漏',summary:'一个方向来自统一范围，另一个方向要主动选择指标。',blocks:[
 proof('An expanding family covers the positive reals',String.raw`Let $A_n=(0,n)$ for $n\in\mathbb N$. Use the Archimedean property: every real number is smaller than some positive integer.`,String.raw`Show $\bigcup_{n\in\mathbb N}A_n=(0,\infty)$.`,[
 {title:'Every member is positive',body:String.raw`If $x\in\bigcup_n A_n$, then for some $n\in\mathbb N$, $0<x<n$. Therefore $x\in(0,\infty)$.`,why:'先提取族并中的指标见证，得到所有成员都满足的共同限制。'},
 {title:'Choose an index for each positive input',body:String.raw`Conversely, let $x>0$. Choose $n\in\mathbb N$ with $n>x$. Then $x\in(0,n)=A_n$, so $x\in\bigcup_n A_n$.`,why:'用阿基米德性质构造覆盖这个 x 的合法指标；没有默认 x 自己是整数。'}
 ],String.raw`The two inclusions prove the stated equality.`),
 p(String.raw`指标 $n$ 可以随着 $x$ 改变，这正符合族并里的存在量词。不存在一个有限 $n$ 包住所有正实数，却不妨碍无穷并覆盖所有正实数。逐个覆盖与统一控制的差别，又一次来自量词顺序。`)
 ]},
 {id:'shrinking',title:'Shrinking intervals expose the endpoint',zh:'每项都有元素，不代表无穷交有元素',summary:'极限位置是否真的在每个集合里，决定最终结果。',blocks:[
 proof('Two shrinking families with different intersections',String.raw`Let $A_n=(0,1/n)$ and $B_n=[0,1/n]$ for $n\in\mathbb N$. Use the Archimedean property.`,String.raw`Prove $\bigcap_n A_n=\varnothing$ and $\bigcap_n B_n=\{0\}$.`,[
 {title:'Exclude every positive candidate',body:String.raw`If $x>0$, choose $n\in\mathbb N$ with $n>1/x$. Then $1/n<x$, so $x$ belongs to neither $A_n$ nor $B_n$. Hence no positive $x$ belongs to either full intersection.`,why:'对一个候选 x 找到一个失败指标就能否定交集成员资格。'},
 {title:'Check zero and the negative candidates',body:String.raw`A negative number belongs to neither family at any index. Zero belongs to no $A_n$ but belongs to every $B_n$.`,why:'共同限制排除了非正候选中的负数，零则必须单独检查端点。'},
 {title:'Combine the cases',body:String.raw`Thus the open-interval intersection has no members, while the closed-interval intersection has exactly the member 0.`,why:'已覆盖实数全部情况，结论不是只凭区间长度趋零猜出。'}
 ],String.raw`Therefore $\bigcap_n(0,1/n)=\varnothing$ and $\bigcap_n[0,1/n]=\{0\}$.`),
 p(String.raw`每个有限阶段的开区间交仍非空，但所有阶段没有共同元素。因此“任意有限多个约束能同时满足”不能在没有额外条件时升级成“全部约束能同时满足”。闭区间套定理正是在严密条件下补上这种存在保证。`)
 ]},
 {id:'quantifier-order',title:'Different indices may need different witnesses',zh:'每项各有办法，不等于有一个办法适用于全部',summary:'混合并交时，保留指标的依赖关系。',blocks:[
 m(String.raw`\bigcup_{j\in J}\bigcap_{i\in I}A_{ij}\ \subseteq\ \bigcap_{i\in I}\bigcup_{j\in J}A_{ij}.`),
 p(String.raw`左边成员要求存在一个共同的 $j$，对所有 $i$ 都属于 $A_{ij}$；右边只要求每个 $i$ 各有一个可用的 $j$，允许 $j$ 依赖 $i$。共同见证可以复用成逐项见证，所以有上述包含，反向却一般不成立。`),
 callout('Fully specified counterexample',String.raw`Take $I=J=\{1,2\}$ and $U=\{0\}$. Set $A_{11}=A_{22}=\{0\}$ and $A_{12}=A_{21}=\varnothing$. For each i there is a j with $0\in A_{ij}$, so the right side is $\{0\}$. Neither column contains 0 at both indices i, so each column intersection is empty and the left side is empty.`,'caution'),
 p(String.raw`这个失败不来自无穷多个指标，两个指标就足够。错误的根源是混合量词被交换了，而非集合太大。不能把有限集合的两条分配律想当然地推广成任意交换多重并交。`)
 ]},
 {id:'restriction',title:'Adding more sets has opposite effects on union and intersection',zh:'增加指标，对并与交产生相反影响',summary:'并集增加选择，交集增加限制。',blocks:[
 m(String.raw`I\subseteq J\quad\Longrightarrow\quad\bigcup_{i\in I}A_i\subseteq\bigcup_{j\in J}A_j,\qquad\bigcap_{j\in J}A_j\subseteq\bigcap_{i\in I}A_i.`),
 p(String.raw`这里两边使用同一个定义在 $J$ 上的集合族。指标增加时，族并有更多进入途径，所以只能扩大；族交有更多必须通过的条件，所以只能缩小。对递减集合族，有限前缀交等于最后一个集合；无穷交则仍需检查是否存在共同成员。`),
 p(String.raw`把这种选择与限制的直觉和量词定义放在一起，能够贯通后面的开闭集表示、邻域条件和区间套。每当看到一个无穷并交，先写出单个元素的指标条件，往往比盯着大符号更容易找到证明路线。`)
 ]}
 ],takeaways:['指标、集合和被检查的元素属于不同层次。','族并对应存在一个指标，族交对应所有指标。','每项或每个有限阶段非空，不保证全部交集非空。','混合并交的次序记录见证依赖，不能随意交换。'],connections:[{id:'quantifiers',reason:'存在与全称决定族并交的成员和失败模式。'},{id:'archimedean',reason:'选择足够大的自然数指标需要明确依据。'},{id:'nested-intervals',reason:'无穷约束的共同解依赖闭性等额外结构。'},{id:'de-morgan',reason:'量词否定把族并交在补集下互换。'}]
},
{
 id:'complement',minutes:28,sourcePages:[8,8],sourceRefs:['Definition 1.30 · printed p.8','Teaching expansion: ambient dependence, order reversal, difference identities and symmetric difference'],
 lead:"说一个对象“不符合条件”，必须先说它原本属于哪一批候选。补集的范围不是可有可无的背景。",
 sections:[
 {
  "id": "difference",
  "title": "Definition: retain the first set and exclude the second",
  "zh": "从左边出发，删除也在右边的成员",
  "summary": "差集的两个条件都要保留。",
  "blocks": [
    {
      "type": "p",
      "text": "从本班名单中去掉已经签到的人，剩下的是本班未签到者；不能把全校所有未签到的人都放进来。改变原始名单，差集也随之改变。"
    },
    {
      "type": "callout",
      "title": "Definition 1.30",
      "text": "For sets $A,B$, define $A\\setminus B=\\{x\\in A:x\\notin B\\}$. Thus $x\\in A\\setminus B$ exactly when $x\\in A$ and $x\\notin B$.",
      "tone": "insight"
    },
    {
      "type": "p",
      "text": "若 $A=\\{1,2,3\\}$、$B=\\{2,4\\}$，则 $A\\setminus B=\\{1,3\\}$。四不在结果中，因为它本来就不属于被保留的左侧范围；删除操作不会把右边独有元素加入左边。"
    },
    {
      "type": "math",
      "tex": "x\\in A\\setminus B\\Longleftrightarrow(x\\in A\\land x\\notin B)."
    },
    {
      "type": "p",
      "text": "取补或取差都不是算术减法。差集一般不交换，$B\\setminus A=\\{4\\}$ 与原结果不同。集合也没有按元素个数“做减法”的含义：若有重叠，需要知道删掉的具体成员，而不是只知道两边分别有几个。"
    }
  ]
},
 {id:'ambient',title:'Complement is difference from a fixed universe',zh:'补集必须写清相对于哪里',summary:'同一个 A，在不同环境里有不同补集。',blocks:[
 callout('Complement relative to U',String.raw`For $A\subseteq U$, its complement in $U$ is $A^c=U\setminus A$. In particular, a complement member must lie in $U$.`),
 table(['A','Ambient set U','Complement'],[
 [String.raw`$[0,1]$`,String.raw`$\mathbb R$`,String.raw`$(-\infty,0)\cup(1,\infty)$`],
 [String.raw`$[0,1]$`,String.raw`$[0,2]$`,String.raw`$(1,2]$`],
 [String.raw`$2\mathbb Z$`,String.raw`$\mathbb Z$`,'The odd integers.']]),
 p(String.raw`“不是偶整数”在实数中还包括非整数，在整数环境中才恰好是奇整数。因此一段使用奇偶分类的证明，需要保留整数范围；不能先在整数里取补，再把结果当成实数范围下的完整否定。`),
 m(String.raw`A\setminus B=A\cap B^c\qquad(A,B\subseteq U).`)
 ]},
 {id:'direction',title:'Complement reverses inclusion',zh:'原条件越宽，剩余范围越小',summary:'补集不保留包含方向，而是将它反转。',blocks:[
 proof('The order-reversing law',String.raw`Let $A,B\subseteq U$.`,String.raw`Prove $A\subseteq B\Longleftrightarrow B^c\subseteq A^c$.`,[
 {title:'Forward direction',body:String.raw`Assume $A\subseteq B$ and let $x\in B^c$. Then $x\in U$ and $x\notin B$. If $x\in A$, inclusion would give $x\in B$, impossible. Thus $x\notin A$ and $x\in A^c$.`,why:'不属于较大集合，必然也不属于较小集合；成员仍限制在同一 U 内。'},
 {title:'Reverse direction',body:String.raw`Assume $B^c\subseteq A^c$ and let $x\in A$. If $x\notin B$, then $x\in B^c\subseteq A^c$, contradicting $x\in A$. Hence $x\in B$.`,why:'反方向排除一个属于 A 却不属于 B 的候选，从而建立原包含。'}
 ],String.raw`Taking complements in one fixed universe reverses inclusion.`),
 p(String.raw`若两边补集用不同环境，这条推理可能失败，因为同一个 $x$ 不一定属于另一个环境。所有补集恒等式背后都有“相对于同一 $U$”这个条件，不能只看上标 c 相同就默认可用。`)
 ]},
 {id:'basic-identities',title:'Basic identities account for all cases',zh:'双重补与清空、恢复',summary:'每个环境对象在 A 与补集之间恰好选一边。',blocks:[
 m(String.raw`(A^c)^c=A,\qquad A\cup A^c=U,\qquad A\cap A^c=\varnothing.`),
 p(String.raw`对任意 $x\in U$，$x$ 要么属于 $A$，要么不属于，且不能同时两者成立。并集因此覆盖 $U$，交集则没有成员。再取一次补，相当于否定“不属于 A”，回到“属于 A”。这些是经典逻辑的排中、不矛盾与双重否定在集合中的表达。`),
 table(['Difference identity','Reason'],[
 [String.raw`$A\setminus\varnothing=A$`,'No member is deleted.'],
 [String.raw`$A\setminus A=\varnothing$`,'Every original member is deleted.'],
 [String.raw`$\varnothing\setminus A=\varnothing$`,'No original member is available.'],
 [String.raw`$A\setminus U=\varnothing$`,'Assuming A ⊆ U, every member belongs to U.']])
 ]},
 {id:'nonassociative',title:'Difference is not associative',zh:'连续删除时，括号不能随意移动',summary:'左右括号改变了先删除什么。',blocks:[
 p(String.raw`一般 $(A\setminus B)\setminus C=A\setminus(B\cup C)$：先后删除 $B,C$，就是把属于任一删除范围的对象去掉。但 $A\setminus(B\setminus C)$ 不同，因为 $B$ 中同时属于 $C$ 的那部分先被移出删除名单，可能重新保留在结果中。`),
 callout('A fully checked counterexample',String.raw`Take $A=B=C=\{1\}$. Then $(A\setminus B)\setminus C=\varnothing\setminus\{1\}=\varnothing$. But $A\setminus(B\setminus C)=\{1\}\setminus\varnothing=\{1\}$. Thus moving the parentheses changes the result.`,'caution'),
 p(String.raw`这种差异不是记忆负担，而是成员条件的作用域不同。可以把每个差集写成“属于左边且不属于右边”，逐层展开，再根据括号整理否定。不要将算术里也未必成立的减法重排，误当作集合恒等式。`)
 ]},
 {id:'disagreement',title:'Symmetric difference records disagreement',zh:'两边各自独有的部分',summary:'教学拓展：集合不相等的全部见证可以组织成一个集合。',blocks:[
 callout('Teaching expansion: symmetric difference',String.raw`Define $A\mathbin{\triangle}B=(A\setminus B)\cup(B\setminus A)$. Its members belong to exactly one of $A,B$.`),
 m(String.raw`A=B\Longleftrightarrow A\mathbin{\triangle}B=\varnothing.`),
 p(String.raw`若两集合相等，两个方向都没有独有成员，对称差为空；反过来，对称差为空排除了两个方向的额外成员，因此双向包含成立。它把“哪里不相同”变成一个可研究的对象，同时提醒我们：集合不相等的见证可能在任一边，不能预先只找某一个方向。`)
 ]}
 ],takeaways:['差集保留左边成员，并排除右边成员，方向不能互换。','补集是相对于固定 U 的差集，必须保留环境。','取补反转包含关系，同一环境下双重取补恢复原集合。','差集不满足一般结合律，括号和否定的作用域不能省略。'],connections:[{id:'negation',reason:'补集将不满足性质的对象保留在相同环境内。'},{id:'inclusion',reason:'取补把包含关系方向反转。'},{id:'de-morgan',reason:'补集作用于并交时，需要改变连接方式。'},{id:'empty-universe',reason:'环境集合决定补集究竟允许哪些对象。'}]
},
{
 id:'de-morgan',minutes:29,sourcePages:[8,8],sourceRefs:['Theorem 1.31 · printed p.8','Logical negation laws from Remark 1.9 · printed p.4','Teaching expansion: indexed versions, relative complements and scope checks'],
 lead:"“不是两项都满足”，为什么不等于“两项都不满足”？一个否定放在括号外，会改变整套筛选规则。",
 sections:[
 {
  "id": "statement",
  "title": "Failing both requirements is not failing each one",
  "zh": "否定整体之前，先看整体要求什么",
  "summary": "用一个只缺一项的对象，检验两句话是否相同。",
  "blocks": [
    {
      "type": "p",
      "text": "奖学金要求成绩达标且出勤达标。成绩达标、出勤未达标的同学已经不符合整体要求，却不能说他两项都不达标。因此“并且”的整体否定，是“至少一项不满足”。反过来，否定“至少一项满足”，才要求两项都不满足。"
    },
    {
      "type": "math",
      "tex": "\\neg(P\\land Q)\\iff(\\neg P\\lor\\neg Q),\\qquad\\neg(P\\lor Q)\\iff(\\neg P\\land\\neg Q)."
    },
    {
      "type": "p",
      "text": "把符合P、Q的人分别收成集合，就得到补集下交与并互换的De Morgan laws。所有补集必须相对于同一个讨论范围；接下来用任取一个成员的方式验证，而不靠图里的有限几个点。"
    },
    {
      "type": "callout",
      "title": "Theorem 1.31",
      "text": "For $A,B\\subseteq U$, with all complements taken in $U$, $(A\\cup B)^c=A^c\\cap B^c$ and $(A\\cap B)^c=A^c\\cup B^c$.",
      "tone": "insight"
    }
  ]
},
 {id:'union-proof',title:'Prove the complement of a union',zh:'没有任何进入途径，所以两边都失败',summary:'对同一个环境元素逐步展开，得到双向等价。',blocks:[
 proof('The complement of a union',String.raw`Let $A,B\subseteq U$, and fix arbitrary $x\in U$.`,String.raw`Prove $(A\cup B)^c=A^c\cap B^c$.`,[
 {title:'Unpack complement and union',body:String.raw`We have $x\in(A\cup B)^c$ if and only if $x\notin A\cup B$, equivalently $\neg(x\in A\lor x\in B)$.`,why:'已固定 x 在 U 内，所以相对补集中的环境条件被明确满足。'},
 {title:'Negate the alternatives',body:String.raw`By the logical De Morgan law, this is equivalent to $x\notin A$ and $x\notin B$.`,why:'或条件只有两个分支都失败时才失败。'},
 {title:'Reassemble the target membership',body:String.raw`Since $x\in U$, the latter means $x\in A^c$ and $x\in B^c$, hence $x\in A^c\cap B^c$. All steps are equivalences.`,why:'每步都可逆，并对任意环境成员成立，得到集合相等。'}
 ],String.raw`Thus $(A\cup B)^c=A^c\cap B^c$.`)
 ]},
 {id:'intersection-proof',title:'Prove the complement of an intersection',zh:'共同要求失效，只需至少一项失败',summary:'第二条也需要完整说明，而非只写“类似”。',blocks:[
 proof('The complement of an intersection',String.raw`Let $A,B\subseteq U$ and $x\in U$ be arbitrary.`,String.raw`Prove $(A\cap B)^c=A^c\cup B^c$.`,[
 {title:'Read the failed joint condition',body:String.raw`Membership $x\in(A\cap B)^c$ is equivalent to $\neg(x\in A\land x\in B)$.`,why:'先展开整体补集，不提前替换某一个局部条件。'},
 {title:'Find a failed requirement',body:String.raw`The negated conjunction is equivalent to $x\notin A$ or $x\notin B$.`,why:'并非同时成立，不要求同时不成立；至少一个失败就足够。'},
 {title:'Translate back to a union',body:String.raw`For $x\in U$, this is equivalent to $x\in A^c\lor x\in B^c$, and hence to $x\in A^c\cup B^c$.`,why:'或条件将每个失败途径收集成补集的并。'}
 ],String.raw`The pointwise equivalence proves $(A\cap B)^c=A^c\cup B^c$.`),
 p(String.raw`这两个证明只用逻辑否定与集合定义，并不依赖集合有限，也不依赖图中区域有面积。图解帮助记忆，逐元素等价则同时覆盖数集、集合族中的成员和其他抽象对象。`)
 ]},
 {id:'checked-example',title:'Check an example without replacing the proof',zh:'用具体集合看见两种失败机制',summary:'例子帮助解释，但一般定理由前面的任意元素证明承担。',blocks:[
 p(String.raw`取 $U=\{1,2,3,4\}$，$A=\{1,2\}$，$B=\{2,3\}$。并集是 $\{1,2,3\}$，其补集是 $\{4\}$；$A^c=\{3,4\}$，$B^c=\{1,4\}$，交集也恰为 $\{4\}$。四是同时不属于两边的对象。`),
 p(String.raw`交集是 $\{2\}$，其补集是 $\{1,3,4\}$；两个补集的并同样是 $\{1,3,4\}$。一只缺少 B 成员资格，三只缺少 A 成员资格，四两项都缺少。这三种失败都被包含式或保留下来。`),
 callout('A common wrong substitution',String.raw`In general $(A\cap B)^c$ is not $A^c\cap B^c$. In the example, the former is $\{1,3,4\}$ while the latter is only $\{4\}$. Keeping the intersection symbol would miss the cases where exactly one membership fails.`,'caution')
 ]},
 {id:'indexed',title:'Quantifier negation gives the indexed laws',zh:'无穷族并交，同样由量词否定处理',summary:'固定 x 后，交换的是存在与全称，而不是指标次序。',blocks:[
 m(String.raw`\left(\bigcup_{i\in I}A_i\right)^c=\bigcap_{i\in I}A_i^c,\qquad\left(\bigcap_{i\in I}A_i\right)^c=\bigcup_{i\in I}A_i^c.`),
 p(String.raw`族并的成员条件是 $\exists i\in I:x\in A_i$，否定后是 $\forall i\in I:x\notin A_i$，正好对应补集的族交。族交的全称条件被否定后产生一个失败指标，正好对应补集的族并。所有补集都仍以同一个 $U$ 为环境。`),
 p(String.raw`空指标也一致：第一条左边是空族并的补集，即 $U$，右边是空族交，也为 $U$；第二条两边都为空集。这依赖已说明的环境相对约定，而不是在无范围的情况下臆造一个绝对全集。`)
 ]},
 {id:'relative',title:'Relative differences inherit the same logic',zh:'差集形式要额外保留原来的外层范围',summary:'把相对补变成“从 C 中删除”，可避免环境混乱。',blocks:[
 m(String.raw`C\setminus(A\cup B)=(C\setminus A)\cap(C\setminus B),`),
 m(String.raw`C\setminus(A\cap B)=(C\setminus A)\cup(C\setminus B).`),
 p(String.raw`第一式成员条件是 $x\in C$ 且不属于 $A\cup B$，展开后同时要求 $x\notin A,x\notin B$。第二式展开后要求 $x\in C$ 且至少一边不属于；把共同的 C 条件分配进两个分支，就得到右边。这里即使 A、B 不是 C 的子集，式子也成立，因为差集只保留 C 中成员。`),
 p(String.raw`读一个复杂否定，可以先固定外层范围，再逐层展开并交和量词。高层的统一思路是“把失败的条件组织成集合”，而不是凭符号外形猜测替换。这样，德摩根律会成为理解拓扑闭包、开闭集运算和极限条件的可靠语言工具。`)
 ]}
 ],takeaways:['补集下并交互换，是或与且被整体否定的结果。','所有补集必须采用同一环境，成员也要先限制在该环境中。','逐元素等价给出完整集合恒等式，不依赖图形或有限性。','集合族版本来自量词否定，空指标约定也应保持一致。'],connections:[{id:'negation',reason:'复合条件失败的精确描述产生两条定律。'},{id:'quantifier-negation',reason:'族并交在补集下互换存在与全称条件。'},{id:'complement',reason:'环境相对的补集是每一步转换的前提。'},{id:'logic-sets',reason:'同一证明展示逻辑与集合运算的对应。'}]
},
{
 id:'logic-sets',minutes:29,sourcePages:[9,10],sourceRefs:['Definitions 1.35, Remark 1.37 and Exercise 1.38 · printed p.9','§1.2.3 Summary · printed p.10','Teaching expansion: truth sets, universal implications and the limits of arbitrary intersections'],
 lead:"一句条件可以看成一道筛选器；把所有使它成立的对象收在一起，逻辑运算就变成集合运算。",
 sections:[
 {
  "id": "truth-set",
  "title": "A predicate selects its truth set",
  "zh": "把性质成立的范围收集起来",
  "summary": "必须先有共同环境，性质也要对每个候选有意义。",
  "blocks": [
    {
      "type": "p",
      "text": "固定本学期社员范围后，“会指弹”选出一张名单，“周五有空”选出另一张。将两句条件用“并且”连接，恰好筛出两份名单的共同成员。"
    },
    {
      "type": "callout",
      "title": "Truth set in a fixed domain",
      "text": "Let $P,Q$ be predicates defined on $U$. Put $S=\\{x\\in U:P(x)\\}$ and $T=\\{x\\in U:Q(x)\\}$. For $x\\in U$, membership in S records that P(x) is true, and membership in T records that Q(x) is true.",
      "tone": "insight"
    },
    {
      "type": "p",
      "text": "例如在实数环境中，$P(x)$ 为 $x>0$，它的真值集合是 $(0,\\infty)$。换成整数环境，真值集合成为正整数。性质的公式相同，不代表真值集合脱离环境后仍相同；范围是对应关系的一部分。"
    },
    {
      "type": "p",
      "text": "这里的对应聚焦于性质的真假，不保证不同性质有不同真值集合。“x 是正数”与“x 的相反数是负数”是不同句式，却在实数范围内选出同一个集合，因为两者逐点等价。"
    }
  ]
},
 {id:'dictionary',title:'A dictionary of pointwise conditions',zh:'从逻辑到集合的精确对照',summary:'先固定同一个 x，再组合它的真假条件。',blocks:[
 table(['Predicate on U','Its truth set','Reason'],[
 [String.raw`$P(x)\land Q(x)$`,String.raw`$S\cap T$`,'The same x meets both conditions.'],
 [String.raw`$P(x)\lor Q(x)$`,String.raw`$S\cup T$`,'At least one condition holds.'],
 [String.raw`$\neg P(x)$`,String.raw`$U\setminus S$`,'P fails within the fixed domain.'],
 [String.raw`$P(x)\land\neg Q(x)$`,String.raw`$S\setminus T$`,'P holds while Q fails.'],
 [String.raw`$P(x)\Rightarrow Q(x)$`,String.raw`$S^c\cup T$`,'The implication is equivalent to not P or Q.']]),
 p(String.raw`最后一行尤其容易误读：一个带变量蕴含本身也有真值集合，可能只在某些输入上成立；“对所有输入，这条蕴含成立”才表示那个真值集合等于整个 $U$。单点判断与全称断言不是同一层任务。`)
 ]},
 {id:'implication',title:'A universal implication is exactly an inclusion',zh:'对每个对象都能推出，才对应集合包含',summary:'把讲义的蕴含关系补上明确的全称范围。',blocks:[
 proof('Remark 1.37 with its quantifier explicit',String.raw`Let $S=\{x\in U:P(x)\}$ and $T=\{x\in U:Q(x)\}$.`,String.raw`Prove $\forall x\in U\,[P(x)\Rightarrow Q(x)]\Longleftrightarrow S\subseteq T$.`,[
 {title:'From universal implication to inclusion',body:String.raw`Assume the implication holds for every $x\in U$. If $x\in S$, then $P(x)$ is true, so $Q(x)$ is true. Thus $x\in T$. Hence $S\subseteq T$.`,why:'任意 S 成员满足前提，再用对全部对象成立的保证推出 T 成员资格。'},
 {title:'From inclusion to universal implication',body:String.raw`Assume $S\subseteq T$ and fix $x\in U$. If $P(x)$ holds, then $x\in S\subseteq T$, so $Q(x)$ holds. If $P(x)$ does not hold, the implication is true vacuously.`,why:'满足 P 的输入由包含控制，不满足 P 的输入不可能违反蕴含。'}
 ],String.raw`The universal implication and the inclusion express the same guarantee.`),
 p(String.raw`取 $P(x):x>3$，$Q(x):x>1$，则 $(3,\infty)\subseteq(1,\infty)$ 说明原蕴含成立。逆方向失败，因为例如二在右边而不在左边，正对应“原结论真、原前提假”的逆命题反例。`)
 ]},
 {id:'equivalence',title:'Equality is agreement at every input',zh:'集合相等，是全范围内没有真假分歧',summary:'单点同真不等于两性质处处等价。',blocks:[
 m(String.raw`S=T\Longleftrightarrow\forall x\in U\,[P(x)\Longleftrightarrow Q(x)].`),
 p(String.raw`两个方向的包含分别对应两个方向的蕴含。即使 $P,Q$ 在一个特定输入上都真，也不能推出 $S=T$；其他输入仍可能区分它们。例如 $x=4$ 同时满足 $x>3$ 与 $x>1$，却不消除二这个反例。`),
 p(String.raw`要证明一个等价变形，可以比较两边筛出的对象范围是否完全相同。这也解释了解方程时为什么平方可能引入额外解、约分可能丢解：真值集合被放大或缩小了。数学操作是否可逆，最终可以用对象是否被错误加入或删除来检查。`)
 ]},
 {id:'counterexample',title:'Counterexamples occupy the difference set',zh:'蕴含失败的全部对象，就是一个差集',summary:'把反例从一个孤立对象，提升为可研究的范围。',blocks:[
 proof('Failure of inclusion and failure of implication',String.raw`Let $S,T$ be the truth sets of P,Q in U.`,String.raw`Show that $S\not\subseteq T$ is equivalent to $\exists x\in U\,[P(x)\land\neg Q(x)]$.`,[
 {title:'Read a failed inclusion',body:String.raw`If $S\not\subseteq T$, some $x\in S$ does not belong to $T$. Since $S\subseteq U$, this x lies in U, satisfies P(x), and fails Q(x).`,why:'反例不仅违反结论，还满足范围和前提。'},
 {title:'Read a failed conditional guarantee',body:String.raw`Conversely, if such an $x\in U$ exists, then $x\in S$ and $x\notin T$. This is a witness that $S\not\subseteq T$.`,why:'一个合法失败对象就足以否定全称成员包含。'}
 ],String.raw`The counterexamples are exactly the members of $S\setminus T$.`),
 p(String.raw`若想修补一个错误全称命题，可以研究这个差集的形状：它是否只包含端点、某个符号范围或未排除的特殊输入？删掉失败范围或补充条件，可能得到新定理。但新版本仍需要证明，不能仅凭找到反例就宣布修补完成。`)
 ]},
 {id:'quantified',title:'Indexed operations extend the dictionary, with limits',zh:'从且或到量词，但不要混淆不同层次',summary:'并交的对应可靠，不代表所有数学结构都只是逻辑连接词。',blocks:[
 p(String.raw`若每个指标 $i$ 都有性质 $P_i(x)$，对应真值集合 $S_i$，则 $\exists i:P_i(x)$ 的真值集合是 $\bigcup_i S_i$，$\forall i:P_i(x)$ 的真值集合是 $\bigcap_i S_i$。否定交换量词，于是自然得到集合族的德摩根律。`),
 p(String.raw`固定一个常数与允许每个对象各选常数，改变的是量词依赖，不能只凭并交符号相似就交换次序。相同语言还会用在统一界、邻域、收敛和连续性中；先把对象与参数的范围标明，才知道每个集合运算在表达哪项承诺。`),
 callout('Boundary of the dictionary',String.raw`A Cartesian product contains ordered pairs, not single objects tested against two predicates on the same U. Its definition requires an ordered-pair structure; it should not be identified with intersection merely because both use two membership conditions.`),
 p(String.raw`逻辑与集合的对应提供了一种转换视角，而不是抹去所有对象结构。交集检验同一个元素的两个性质；笛卡尔积组合来自两边的两个分量。后续函数图像、关系和映射，需要保留这种额外的有序结构。`)
 ]}
 ],takeaways:['性质的真值集合必须建立在固定且有意义的范围内。','且、或、非分别对应交、并和相对补集。','全称蕴含对应包含，处处等价对应集合相等。','反例构成前提真值集减去结论真值集；有序对等额外结构仍需独立定义。'],connections:[{id:'implication',reason:'逐点保证与全称保证需分层读取。'},{id:'inclusion',reason:'集合包含就是成员资格的全称蕴含。'},{id:'counterexample',reason:'差集精确收集满足前提而违反结论的对象。'},{id:'cartesian',reason:'有序对组合不是同一元素的交条件。'}]
}
];
