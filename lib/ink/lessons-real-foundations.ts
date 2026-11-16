import {type DeepLesson,section as s,p,m,callout,table,proof} from './lesson-types';
export const realFoundationLessons:DeepLesson[]=[
{
 id:'ordered-field',minutes:28,sourcePages:[19,20],sourceRefs:['Axioms I–IX · printed pp.19–20','Teaching expansion: cancellation, sign rules and the separation from completeness'],
 lead:"域规定哪些代数运算合法，序规定大小怎样随运算变化。完备性是额外的存在保证，需要与这两层基础规则分开。",
 sections:[
 {
  "id": "field",
  "title": "Arithmetic rules and their legal inverses",
  "zh": "先明确运算结构，再接入大小比较",
  "summary": "非零元素可取乘法逆元，零必须排除。",
  "blocks": [
    {
      "type": "callout",
      "title": "Field structure",
      "text": "A field has addition and multiplication with associativity, commutativity, identities 0 and 1 with $0\\ne1$, additive inverses, multiplicative inverses for nonzero elements, and distributivity.",
      "tone": "insight"
    },
    {
      "type": "p",
      "text": "加法逆元给出减法，非零乘法逆元给出除法。若给零一个乘法逆元 $u$，就需 $0u=1$，但分配律给出 $0u=0$，与 $0\\ne1$ 冲突。接下来的序公理才说明平移保序、正数缩放保序，以及负数为何反向。"
    }
  ]
},
 s('order','A total order is compatible with arithmetic','次序能与平移和正数缩放一起使用','全序、传递与相容性承担不同职责。',
 callout('Ordered field',String.raw`An ordered field is a field with a total order such that $a<b$ implies $a+c<b+c$, and $0<c$ implies $ac<bc$. The order is transitive and satisfies trichotomy.`),
 p(String.raw`三歧性说两个对象恰有小于、等于、大于一种关系；相容性才允许在不等式两边作同样运算。仅仅给集合任意排序，并不能自动得到一个有序域。`)),
 s('negative','Why a negative factor reverses an inequality','负号反向来自已知的正数规则','不要把口诀当成不需依据的操作。',
 proof('Multiplication by a negative element reverses order',String.raw`Let $a<b$ and $c<0$ in an ordered field.`,String.raw`Show $ac>bc$.`,[
 {title:'Use a positive factor',body:String.raw`Since $-c>0$, positive-order compatibility gives $(-c)a<(-c)b$.`,why:'先把负乘数换成合法使用已知公理的正乘数。'},
 {title:'Reverse via addition',body:String.raw`For any u<v, adding −u−v gives −v<−u. Applying this to the preceding inequality yields $bc<ac$.`,why:'反向并非额外猜测，而是由平移相容性导出。'}
 ],String.raw`Thus multiplication by c reverses the strict direction.`)),
 s('squares','Squares and cancellation have exact conditions','平方非负，约分需要非零','常用事实可以从基础结构直接获得。',
 p(String.raw`若 $x>0$，正数乘正数给 $x^2>0$；若 $x<0$，−$x>0$ 且 $x^2=(-x)^2>0$；若 $x=0$，平方为零。所以 $x^2\ge 0$，且等号仅当 $x=0$。特别地 $1>0$，因为 1²=1 且 $1\ne 0$。`),
 m(String.raw`xy=0\Longleftrightarrow(x=0\lor y=0).`),
 p(String.raw`若 $x\ne 0$，等式 xy=0 左乘 x 的逆元，得到 $y=0$。这个零乘积规则属于数域，并不适用于所有函数代数：逐点乘积为零仍可能由不同位置的不同零因子贡献。`)),
 s('models','The same axioms hold in Q and R','有序域还没排除数轴缺口','相同代数次序公理可以允许不同完备行为。',
 table(['System','Field?','Ordered compatibly?','Complete as an ordered field?'],[[String.raw`$\mathbb Z$`,'No: 2 has no integer reciprocal','Yes','Not the relevant field structure'],[String.raw`$\mathbb Q$`,'Yes','Yes','No'],[String.raw`$\mathbb R$`,'Yes','Yes','Yes, by its separate axiom']]),
 p(String.raw`有理数中满足 q²<2 的正数集有界，却没有有理数上确界。这不违反任何域或次序运算律；它显示完备性不能从这些较弱公理中直接推出。`)),
 s('proof-use','Track which layer a proof uses','计算、次序与存在性分层','不需要完备性的证明，不应偷偷调用确界。',
 p(String.raw`例如绝对值三角不等式只依赖有序域，构造正根或证明自然数无上界在本课则通过完备性获得。读证明时标出每一步使用哪类依据，有助于判断它在 Q 或其他有序域中是否仍成立。`),
 p(String.raw`这个区分也防止循环：不能先假设所有正数有平方根，再用它证明本来用于构造平方根的完备性结果。明确公理层次，是把熟悉实数直觉转成严谨分析的起点。`))
 ],takeaways:['有序域将域运算与全序相容地结合。','非零除法、负数反向与平方非负各有具体依据。','Q 与 R 都是有序域，区别不能只靠代数运算律表达。','完备性是额外存在公理，应与有序域结构分开。'],connections:[{id:'integers-rationals',reason:'检查哪些数系保留域与次序公理。'},{id:'absolute-value',reason:'距离不等式只需有序域规则。'},{id:'completeness',reason:'最小上界存在需要额外公理。'}]
},
{
 id:'naturals',minutes:25,sourcePages:[20,21],sourceRefs:['§3.1.1 and Example 3.1 · printed pp.20–21','Teaching expansion: positive-index convention, induction subsets and discrete order'],
 lead:"“接下来再来一个”构成了计数的递进结构。自然数不只是几个熟悉符号，而是一套从起点不断生成后继的系统。",
 sections:[
 s('convention','The course starts at one','正自然数与零的约定','避免把外部教材的起点直接套进公式。',
 {"type":"p","text":"给排练轮次编号，第一轮之后有第二轮，任何已编号轮次之后还能再安排下一轮。这个结构支持递推与归纳，但没有把某个“最后一轮自然数”列出来。"},
        {"type":"p","text":"本课先固定自然数是否从 1 开始的约定，再使用后继结构。数字起点影响初项写法，不能在同一个递推或求和公式里随意切换。"},
        callout('Convention',String.raw`The course uses $\mathbb N=\{1,2,3,\ldots\}$. When zero is needed as an index, write $\mathbb N_0=\mathbb N\cup\{0\}$. Natural numbers are identified with their standard embedded values in R.`),
 p(String.raw`域的单位一与自然数起点相容，$n+1$ 表示后继。这里使用自然数的标准基础结构，而不声称有序域公理本身就完成了自然数的公理构造。`)),
 s('closure','Natural arithmetic stays discrete','加乘封闭，但减除不封闭','自然数不是一个域。',
 table(['Operation','Example','What it shows'],[['Addition','2+3=5','Closed in N'],['Multiplication','2·3=6','Closed in N'],['Subtraction','2−3=−1','Not closed in N'],['Division','1/2','Not generally in N']]),
 p(String.raw`若 m<n 是自然数，则 n−m 是正整数，至少为一。这种最小步长让自然数在实数轴上彼此隔离；它和自然数是否有实数上界，是两种不同性质。`)),
 s('inductive-set','The induction principle is a statement about subsets','收集所有成功指标，再证明整个集合被覆盖','把命题归纳与集合版本连起来。',
 callout('Induction principle',String.raw`If $S\subseteq\mathbb N$, $1\in S$, and $n\in S\Rightarrow n+1\in S$ for every natural n, then $S=\mathbb N$.`),
 p(String.raw`若目标是对每个 n 证明 P(n)，就令 $S=\{n\in \mathbb N:P(n)\}$。基步与归纳步分别给出 1∈S 和后继封闭，归纳原理再给 $S=\mathbb N$。证明中省略这个集合的名字，不代表没有使用相同逻辑。`)),
 s('example','A finite odd-number sum','一个不同于普通求和的归纳应用','下一项结构提供递进路线。',
 proof('The sum of the first n odd positive integers',String.raw`Let $S_n=\sum_{k=1}^n(2k-1)$.`,String.raw`Show $S_n=n^2$ for all $n\in \mathbb N$.`,[
 {title:'Base',body:String.raw`For n=1, S₁=1=1².`,why:'起点必须真实成立。'},
 {title:'Transition',body:String.raw`Assume S_k=k² for arbitrary $k\ge 1$. Then $S_{k+1}=S_k+(2k+1)=k^2+2k+1=(k+1)^2$.`,why:'下一项拆成旧和加一个新奇数，再用假设。'},
 {title:'Apply induction',body:String.raw`The base and uniform transition imply the formula for every positive integer.`,why:'不是靠检查若干项猜测后面的趋势。'}
 ],String.raw`Thus the sum equals n² on the full stated range.`)),
 s('finite-index','Every fixed natural index is a finite stage','没有“所有自然数之后”的下一个自然数','编号论证必须让对象在有限阶段出现。',
 p(String.raw`二维网格的对角线枚举可行，因为每个固定坐标前面只有有限多个阶段。先走完一条无穷行再换行不可行，因为“第一行的最后一个指标”根本不存在。自然数编号的意义不是无限等待后仍算完成。`),
 p(String.raw`同样，数学归纳证明所有有限 n，不会自动产生一个额外的 n=∞。若要研究极限，必须另写误差量词，不能把无穷大当成自然数代入已经证明的有限公式。`)),
 s('connections','One structure supports several later principles','归纳、良序、递归和阿基米德性质应分开','联系密切不等于所有结论都来自同一公理。',
 p(String.raw`良序性与归纳表达自然数自身的离散递进结构。阿基米德性质则说嵌入实数后的自然数能够超过每个实数，在本课程通过实数完备性证明。不能仅凭自然数内部没有最大元，就推断它在任意有序域中无上界。`),
 p(String.raw`在数列与集合族中，n 通常是指标，x_n 或 A_n 才是实际对象。保持指标和被编号对象的层次，有助于读准后续存在性、覆盖性和收敛论证。`))
 ],takeaways:['本课程 N 从一开始，含零指标另写 N₀。','自然数加乘封闭，减除不普遍封闭。','命题归纳可通过成功指标组成的集合表达。','所有有限指标的结论不能直接代入 n=∞。'],connections:[{id:'induction',reason:'自然数后继结构支撑归纳原理。'},{id:'well-ordering',reason:'最小元原则使最早出现和最小反例合法。'},{id:'archimedean',reason:'自然数在实数中的无界性是额外的相容性质。'}]
},
{
 id:'well-ordering',minutes:27,sourcePages:[20,20],sourceRefs:['Well Ordering Principle · printed p.20','Teaching expansion: deduction from induction, bounded-below integer sets and minimal-counterexample method'],
 lead:"只要一批自然数中确实有成员，就能从中找到最早的一个。这个看似平常的事实，会把“存在失败”转成“第一次失败”。",
 sections:[
 {
  "id": "definition",
  "title": "A minimum belongs to the set",
  "zh": "每个非空自然数子集都有最小元",
  "summary": "最小元与下界不能混为一谈。",
  "blocks": [
    {
      "type": "p",
      "text": "假设某个按自然数编号的处理流程确实有出错步骤。即使不知道它发生得多晚，所有出错编号组成的非空集合仍有最小编号，因而可以讨论第一次出错。"
    },
    {
      "type": "callout",
      "title": "Well-ordering of N",
      "text": "If $\\varnothing\\ne M\\subseteq\\mathbb N$, then there exists $m\\in M$ such that $m\\le n$ for every $n\\in M$.",
      "tone": "insight"
    },
    {
      "type": "p",
      "text": "最小元必须是集合成员。集合 $(0,1)$ 有下确界零，却没有最小元；这并不违反自然数良序，因为它不是自然数子集。原理并未要求 M 有限。"
    }
  ]
},
 s('proof','Why induction rules out a nonempty set with no minimum','假设没有最小元，会逐个排除全部自然数','明确选择归纳作基础，避免循环证明。',
 proof('Well-ordering from the induction principle',String.raw`Use ordinary induction on N. Suppose $M\subseteq\mathbb N$ is nonempty and has no minimum.`,String.raw`Derive a contradiction.`,[
 {title:'Exclude the first index',body:String.raw`We cannot have $1\in M$, because 1 would be its minimum.`,why:'自然数没有小于一的成员。'},
 {title:'Exclude the next index',body:String.raw`Assume none of 1,…,k lies in M. If $k+1\in M$, every smaller natural would be absent, so k+1 would be a minimum. Therefore $k+1\notin M$.`,why:'对整段初始指标使用归纳假设，排除新的最小候选。'},
 {title:'Finish the contradiction',body:String.raw`Induction shows every natural number is absent from M, so M is empty, contrary to the assumption.`,why:'非空假设保证“全都排除”确实产生矛盾。'}
 ],String.raw`Hence every nonempty natural subset has a minimum.`)),
 s('first-occurrence','Minimum indices make choices deterministic','有候选，再取最小值','空候选集没有可取的最小位置。',
 p(String.raw`若 $s:\mathbb N\to A$ 是满射，对每个 a，集合 $\{n:s(n)=a\}$ 非空，故可取最早出现位置。不同 a 不可能共享同一个位置，这给出 A→N 的单射。满射负责候选存在，良序负责确定选择，两者缺一不可。`),
 p(String.raw`若列表未覆盖某个 a，写 min{n:s(n)=a} 就没有意义。不要把“取最小值”的符号当成自动制造见证的运算；必须先验证对应自然数子集非空。`)),
 s('integers','Integer sets need a lower-bound condition','整数整体不良序，向下有界的部分可转化','通过平移把问题带回自然数。',
 p(String.raw`Z 没有最小元，因为每个整数 m 的前一个 m−1 更小。若非空 $M\subseteq \mathbb Z$ 有一个整数下界 L，则 {m−L+1:m∈M} 是非空自然数子集；其最小元对应 M 的最小元。这里下界是明确的整数，不是未经证明调用 floor 得到。`),
 p(String.raw`类似地，非空有整数上界的整数集可通过变号得到最大元。这是 floor 构造的重要基础，也说明不能在没有范围约束时随意对整数集合取 min。`)),
 s('minimal-counterexample','A smallest failure creates a proof strategy','最小反例以前全部成功','将全称任务转成一个不能存在的失败指标。',
 p(String.raw`若某自然数命题有失败者，良序保证存在最小失败 n。证明 n 不是起点，再利用所有更早指标成功推出 P(n)，就会矛盾。这是强归纳背后的另一种表达，关键是目标确实按自然数指标组织。`),
 p(String.raw`在实数区间上一般没有最小失败点，不能直接复制这套策略。即使失败集合非空且有下界，也可能只接近边界却没有达到，正如 $(0,1)$ 的最小值问题。`)),
 s('scope','A foundation can be chosen, not used circularly','归纳与良序可互推，但证明要声明起点','同一条链里不能互相当作已经证明。',
 p(String.raw`本课可把自然数的归纳结构作为基础，再推良序；反过来也能用最小反例说明归纳。两种组织都合理，但不能在证明归纳时引用仍依赖归纳的良序证明，随后宣称两者都已无前提建立。`),
 p(String.raw`应用原理时，通常不必每次重讲基础。清楚说明使用良序，并验证非空自然数范围，就足以为最早位置或递归步骤提供可靠依据。`))
 ],takeaways:['非空自然数子集一定有属于自身的最小元。','min 需要先验证候选集合非空。','整数需附加下界条件才能照此取最小元。','最小反例法与归纳相关，基础论证要防止循环。'],connections:[{id:'naturals',reason:'原理针对自然数的离散次序。'},{id:'enumeration',reason:'最早出现位置由良序性保障。'},{id:'floor',reason:'向下有界整数候选可平移到自然数。'}]
},
{
 id:'integers-rationals',minutes:27,sourcePages:[21,23],sourceRefs:['§3.1.2–3.1.3 and Remark 3.2 · printed pp.21–22','Teaching expansion: denominator signs, closure and rational/irrational algebra'],
 lead:"减法与分配提出了新的需求：只靠计数不够，还要表达欠缺和份额。整数与有理数分别补足这些运算。",
 sections:[
 s('integers','Integers add zero and additive inverses','减法闭合，但非零除法仍可能离开','整数的代数结构比自然数更完整。',
 {"type":"p","text":"三人平分两块同样大小的饼，每人份额是 2/3；先有三单位再支出五单位，则需要 −2 描述余额。这里区分计数、带符号数量与比例。"},
        {"type":"p","text":"整数容纳自然数的差，有理数容纳整数之商且分母非零。不同分数写法可能表示同一个数，因此定义和运算必须尊重表示之间的等价关系。"},
        callout('Integers',String.raw`The integers are $\mathbb Z=\{\ldots,-2,-1,0,1,2,\ldots\}$. They are closed under addition, subtraction and multiplication, but not under division by every nonzero integer.`),
 p(String.raw`例如 2−3=−1 仍在 Z，1/2 则不在。顺序与实数嵌入相容，不表示整数已经是域；字段“每个非零元素都有乘法逆元”在二这里就失败。`)),
 s('rationals','Rationals permit nonzero integer quotients','分母非零，表示可不唯一','同一数可以由不同配对代表。',
 callout('Rational numbers',String.raw`Define $\mathbb Q=\{p/q:p,q\in\mathbb Z,\ q\ne0\}$. Fractions satisfy $p/q=r/s$ iff $ps=rq$ for nonzero denominators.`),
 p(String.raw`1/2=2/4，表示不同不产生新数。分母可以统一为正数，零可写成 0/1；不能在一般有理数表示中要求分子也非零，否则会不小心删掉零。`)),
 s('field','Why rational arithmetic stays rational','分子分母运算给出封闭性','倒数只有非零输入时合法。',
 proof('The rational numbers form a field under inherited operations',String.raw`Let $a=p/q$ and $b=r/s$ with integer numerators and nonzero integer denominators. Use integer arithmetic and the inherited real operations.`,String.raw`Verify closure and inverses needed for Q.`,[
 {title:'Addition and multiplication',body:String.raw`We have $a+b=(ps+rq)/(qs)$ and $ab=pr/(qs)$. The numerators are integers and qs≠0, so both values are rational.`,why:'验证结果仍能用合法整数比表示。'},
 {title:'Additive and multiplicative inverses',body:String.raw`The additive inverse is −p/q. If a≠0 then $p\ne 0$, so its reciprocal q/p is rational. Zero and one are 0/1 and 1/1.`,why:'对非零数求倒数，需要额外保证新分母分子 p 非零。'},
 {title:'Inherited identities',body:String.raw`Associativity, commutativity, distributivity and order compatibility hold because the operations are the restrictions of the real operations.`,why:'在已保证封闭之后，继承原来运算律才构成域结构。'}
 ],String.raw`Thus Q is an ordered subfield of R.`)),
 s('order','Cross multiplication must respect denominator signs','分母同正时才直接比较交叉积','符号是次序变形的一部分。',
 m(String.raw`q,s>0\quad\Longrightarrow\quad\frac pq<\frac rs\Longleftrightarrow ps<rq.`),
 p(String.raw`若分母有负号，应先移到分子，或者逐步追踪乘以负数的方向反转。例如 1/(−2)<1/3，但直接比较 1·3 与 1·(−2) 并保留方向就错了。最安全是先让两个分母都为正。`)),
 s('irrational-algebra','Rational shifts preserve irrationality','有理平移不需要非零，缩放需要非零','区分两个条件，避免照搬过强版本。',
 p(String.raw`若 a∈Q、b∉Q，则 a+b 不有理，否则 b=(a+b)−a 将有理。这里允许 a=0。若还要求 a≠0，则 ab 也不有理，否则 b=(ab)/a 有理；若 a=0，乘积为零，结论就失败。`),
 p(String.raw`两个无理数的和或积则可能有理，例如 √2+(−√2)=0、√2·√2=2。无理数不是一个域，也不是所有运算都保持在内部的数系。`)),
 s('gap','An ordered subfield can still have missing boundaries','有理数的运算完备，不等于序完备','存在平方根与有理性需分别讨论。',
 p(String.raw`Q 支持四则运算和大小比较，但二的正平方根不在 Q 中。集合 {$q\in \mathbb Q$:q>0 且 q²<2} 有有理数上界却没有有理数上确界，显示缺口来自额外存在性质，而非加乘计算出错。`),
 p(String.raw`数系嵌入 N⊆Z⊆Q⊆R 让熟悉数保留原运算关系，但每层新增性质应独立验证。不要把“更大集合”直接读成“相同公理之外所有想要的存在性都自动成立”。`))
 ],takeaways:['整数对减法封闭，却不对任意非零除法封闭。','有理数表示允许零分子但不允许零分母。','交叉比较不等式必须追踪分母符号。','有理平移保留无理性，非零有理缩放也保留；两个无理数运算不一定保留。'],connections:[{id:'ordered-field',reason:'Q 继承域与次序，但没有实数完备性。'},{id:'irrational-root',reason:'二的平方根提供具体无理数。'},{id:'rational-density',reason:'有理数可在实轴任意小区间出现。'}]
},
{
 id:'absolute-value',minutes:29,sourcePages:[30,30],sourceRefs:['Consequence (vi), absolute value · printed p.30','Teaching expansion: full triangle and reverse-triangle proofs, distance estimates'],
 lead:"两次误差各不超过1，合起来为什么有时为零、有时却能到2？误差估计要管住最坏的同向叠加，不能把希望寄托在抵消上。",
 sections:[
 {
  "id": "definition",
  "title": "Errors may cancel, but a guarantee cannot depend on it",
  "zh": "方向参与相加，大小负责控制",
  "summary": "从带符号变化转向双向都有效的距离。",
  "blocks": [
    {
      "type": "p",
      "text": "第一次偏高1，第二次偏低1，净变化为0；若两次都偏高1，净变化就为2。只知道各自误差大小，不能保证抵消，却能保证合计偏差的大小不超过两者大小之和。"
    },
    {
      "type": "math",
      "tex": "|1+(-1)|=0,\\qquad|1+1|=2,\\qquad|u+v|\\le|u|+|v|."
    },
    {
      "type": "p",
      "text": "绝对值把正负方向转成到零的距离；|x−a|则是到目标a的距离。它丢开方向来换取统一控制，三角不等式进一步让分段误差可以合并。后面的ε/2估计，正是把总误差预算先分给两段，再保证组合不超标。"
    },
    {
      "type": "callout",
      "title": "Absolute value",
      "text": "For real x, define $|x|=\\max\\{x,-x\\}$. Equivalently, |x|=x for x≥0 and |x|=−x for $x<0$. Then |x|≥0, and |x|=0 iff $x=0$.",
      "tone": "insight"
    }
  ]
},
 s('inequality','A distance bound is a two-sided interval','绝对值把两侧不等式合并','严格与非严格端点要同时保留。',
 m(String.raw`|x-a|<r\Longleftrightarrow a-r<x<a+r\quad(r>0).`),
 m(String.raw`|x-a|\le r\Longleftrightarrow a-r\le x\le a+r\quad(r\ge0).`),
 p(String.raw`左边强调离中心多远，右边强调落在哪段区间。否定严格距离界时得到 $|x-a|\ge r$，对应两条包含端点的外侧射线；不能只保留左边或右边一个方向。`)),
 s('triangle','The triangle inequality controls a combined error','两段偏差合起来，不超过分别大小之和','用双侧界证明，不需要猜符号。',
 proof('Triangle inequality on R',String.raw`Let x,y∈R.`,String.raw`Prove $|x+y|\le|x|+|y|$.`,[
 {title:'Bound each signed value',body:String.raw`We have −|x|≤x≤|x| and −|y|≤y≤|y|. Adding yields $-(|x|+|y|)\le x+y\le|x|+|y|$.`,why:'不论两个量符号怎样，这些双侧界都成立。'},
 {title:'Translate the interval bound',body:String.raw`Since |x|+|y|≥0, the two-sided inequality is equivalent to $|x+y|\le|x|+|y|$.`,why:'把已经获得的整体范围重新压缩为绝对值形式。'}
 ],String.raw`Thus the triangle inequality follows from ordered-field properties.`),
 p(String.raw`若 x 与 y 符号相反，和中可能抵消，因此通常只能说不超过，而非总相等。例如 |3+(−2)|=1<5。`)),
 s('reverse','The reverse triangle inequality controls distance changes','大小之差不超过原对象之差','它把比较两个绝对值变成一个熟悉误差。',
 proof('Reverse triangle inequality',String.raw`Let x,y∈R and use the triangle inequality.`,String.raw`Show $\bigl||x|-|y|\bigr|\le|x-y|$.`,[
 {title:'Obtain one side',body:String.raw`Write x=(x−y)+y. Then |x|≤|x−y|+|y|, so |x|−|y|≤|x−y|.`,why:'把一个量拆成差与另一个量，直接应用三角不等式。'},
 {title:'Obtain the other side',body:String.raw`Exchange x and y to get |y|−|x|≤|y−x|=|x−y|. Together these bound |x|−|y| between ±|x−y|.`,why:'绝对值结论需要两侧控制，单独一个方向不够。'}
 ],String.raw`The two bounds give the required absolute-value estimate.`)),
 s('metric','Distance between two real points','平移不改变距离，缩放按倍数改变','将原点距离推广到点与点。',
 m(String.raw`d(x,y)=|x-y|,\quad|cx|=|c||x|,\quad|x-z|\le|x-y|+|y-z|.`),
 p(String.raw`d(x,y)=0 当且仅当 $x=y$，且 d(x,y)=d(y,x)。最后一条可把中间点 y 当作桥梁：若 x 到 y 小于 ε/2，y 到 z 小于 ε/2，则 x 到 z 小于 ε。这种拆分是邻域与极限证明的常用构造。`)),
 s('analysis','Plan error estimates before choosing radii','先看目标误差怎样拆，再选输入范围','绝对值不等式把直觉变成可核查的保证。',
 p(String.raw`要让 |(x+h)−x|<ε，只需 |h|<ε；要控制 |u+v|<ε，保证两项各小于 ε/2 即可，但不是必要条件，因为抵消也可能发生。充分的好估计不必是最紧估计。`),
 p(String.raw`绝对值运算与三角不等式不需要实数完备性；它们在任何有序域中成立。后面的邻域、收敛和连续性会用这些基础估计，再叠加不同的存在量词。`))
 ],takeaways:['绝对值是统一的双向距离，不可无条件去掉符号。','距离小于半径等价于开区间成员资格。','三角不等式控制组合误差，反三角不等式控制大小变化。','ε/2 分配提供可靠的充分控制，不必追求最优界。'],connections:[{id:'ordered-field',reason:'全部基本估计只依赖代数次序结构。'},{id:'neighbourhood',reason:'以距离定义点附近的区间。'},{id:'sequence-limit',reason:'误差控制需要绝对值和三角不等式。'}]
},
{
 id:'irrational-root',minutes:28,sourcePages:[23,26],sourceRefs:['Theorem 3.3 (Pythagoras) · printed p.23','Theorem 3.12 context · printed pp.26–27','Teaching expansion: parity lemma, reduced fractions and separate existence'],
 lead:"一串小数可以写得越来越像答案，却始终无法告诉你答案是不是某个分数。证明无理性，要排除的不是你试过的分数，而是所有可能的分数。",
 sections:[
 {
  "id": "claim",
  "title": "No amount of decimal guessing proves irrationality",
  "zh": "有限精度的相像，不能决定精确身份",
  "summary": "先假设一个最简分数解，再看它会迫出什么。",
  "blocks": [
    {
      "type": "p",
      "text": "1.414与更长的小数，都能帮助猜测平方等于2的长度，却不能据此判定它有理还是无理：有限小数本身都是有理数，分数也可能有无限循环小数。数值近似与精确表示必须分开。"
    },
    {
      "type": "p",
      "text": "真正有力的假设是：若存在有理r且r²=2，就把r写成互素整数之比p/q。平方关系会迫使p为偶数，再迫使q也为偶数，直接撞上“互素”。这一次不是多试一个候选，而是让任何候选都无处可逃。"
    },
    {
      "type": "p",
      "text": "这里证明“没有有理数解”。“确实有一个实数解”仍是独立的存在性任务，下一篇会用实数完备性承担，不能把根号写出来就当作已经完成。"
    },
    {
      "type": "callout",
      "title": "Irrationality statement",
      "text": "There is no rational r satisfying $r^2=2$. Once a positive real s with $s^2=2$ has been constructed, this statement implies s is irrational.",
      "tone": "insight"
    }
  ]
},
 s('parity','An integer with even square must be even','平方的奇偶性是核心桥梁','先证明这条依据，避免把它当成目标的一部分。',
 proof('Parity of a square',String.raw`Every odd integer has the form 2k+1 for k∈Z.`,String.raw`Show n² even implies n even.`,[
 {title:'Consider the contrapositive',body:String.raw`If n is odd, $n=2k+1$, so $n^2=4k^2+4k+1=2(2k^2+2k)+1$. The parenthesized number is an integer, so n² is odd.`,why:'用奇数定义给出明确整数见证。'},
 {title:'Return to the original implication',body:String.raw`Thus n not even implies n² not even. By contraposition, n² even implies n even.`,why:'只交换方向并精确否定两端，不是使用逆命题。'}
 ],String.raw`The parity implication is established.`)),
 s('proof','A reduced fraction cannot satisfy the equation','互素表示把“同为偶数”变成真正矛盾','分子分母都偶本身并非不可能，需与最简条件冲突。',
 proof('No rational square equals 2',String.raw`Suppose $r=a/b$ with a,b∈Z, $b\ne 0$ and $\gcd(a,b)=1$. Assume $r^2=2$. Use the parity lemma.`,String.raw`Derive a contradiction.`,[
 {title:'Clear a legitimate denominator',body:String.raw`Multiplying by b² gives $a^2=2b^2$. Therefore a² is even and hence a is even; write $a=2k$.`,why:'分母非零来自有理数表示，奇偶结论来自上一节。'},
 {title:'Apply the same fact to b',body:String.raw`Substitution gives $4k^2=2b^2$, so $b^2=2k^2$. Thus b is even.`,why:'不能只得到分子偶就结束，需要让同一性质传到分母。'},
 {title:'Use the reduced representation',body:String.raw`Then 2 divides both a and b, contrary to $\gcd(a,b)=1$.`,why:'矛盾准确针对已经声明的互素条件。'}
 ],String.raw`No rational r satisfies $r^2=2$.`)),
 s('normalization','Why a reduced representation is available','有理数表示可先约去共同因子','这是整数算术事实，不是从无理性推出。',
 p(String.raw`任何分数 a/b 可把分子分母共同正因子约去，得到互素表示；分母也可统一为正。此处使用标准整数的最大公因子性质，与实数平方根是否存在无关，所以没有循环。`),
 p(String.raw`若不约分，得到 a,b 都偶并不矛盾，例如 2/4 本来就是合法有理数表示。也可用最小正分母法推导更小分母，与最小性冲突，但同样需要明确良序依据。`)),
 s('consequences','Rational scaling produces further irrational numbers','非零有理缩放不会把缺口消掉','但两个无理数的运算可能回到有理数。',
 p(String.raw`正根存在后，若非零 $q\in \mathbb Q$ 且 q√2 有理，则除以 q 将迫使 √2 有理，矛盾。有理数加上 √2 也不有理，因为再减去该有理数就能恢复 √2。`),
 p(String.raw`这个结论不能扩展为“无理数乘无理数仍无理”，√2·√2=2 就是反例。每次推广都要检查真正使用的前提，尤其非零条件。`)),
 s('next','Existence needs a new argument','排除候选与构造对象分别完成','有理缺口展示完备性为何必要。',
 p(String.raw`下一篇从非空有界集合取上确界，并排除其平方小于二和大于二的两种情况，构造正实根。两项论证合起来才得到“存在一个无理的正平方根”。`),
 p(String.raw`这也解释为什么有序域公理本身不保证平方根存在：Q 满足那些公理，本节却已经证明它不能包含任何解。要填上这种缺口，必须增加更强的存在原则。`))
 ],takeaways:['无有理数解与有实数解是独立任务。','偶平方推出偶整数，应由逆否的奇数平方证明。','互素分数表示是最后公因子矛盾的必要前提。','非零有理缩放保持无理性，任意无理数运算则不一定保持。'],connections:[{id:'contrapositive',reason:'奇数平方证明提供逆否依据。'},{id:'contradiction',reason:'互素性与共同因子给出显式冲突。'},{id:'root-existence',reason:'实数根的构造必须另行完成。'},{id:'rational-gap',reason:'无有理根导致有理数中的序缺口。'}]
},
{
 id:'root-existence',minutes:33,sourcePages:[26,27],sourceRefs:['Theorem 3.12 and supremum proof · printed pp.26–27','Teaching expansion: explicit perturbation sizes and uniqueness without prior continuity'],
 lead:"计算器能给出再多位近似，为什么数学还要证明√2存在？因为“误差还能缩小”没有自动给出一个精确满足方程的实数。",
 sections:[
 {
  "id": "setup",
  "title": "A symbol for a root is not yet an existence proof",
  "zh": "不先借用目标，怎样把目标构造出来？",
  "summary": "先收集所有尚未越界的位置，再取它们的最紧边界。",
  "blocks": [
    {
      "type": "p",
      "text": "我们要找一个非负实数s，使s²恰好等于2。先把所有平方不超过2的非负实数收成S：0、1都在里面，所有成员又不超过2，因此可以用完备性取s=sup S。此时得到的是一个合法实数，而不是提前给未知对象命名。"
    },
    {
      "type": "math",
      "tex": "S=\\{x\\in\\mathbb R:x\\ge0,\\ x^2\\le2\\},\\qquad s=\\sup S."
    },
    {
      "type": "p",
      "text": "剩下最漂亮的一步是排除两边：若s²<2，还能往右挪一点而不越界，s就挡不住成员；若s²>2，又能把上界往左压一点，s就不是最小。两条严格不等式都失败，才迫出s²=2。下面分别给出允许移动的精确幅度。"
    }
  ]
},
 s('plan','There are only three possible square comparisons','分别排除小于和大于，留下等于','每个扰动都须同时保证大小与候选合法。',
 p(String.raw`若 $s^2<2$，希望把 s 向右推一点，仍留在 S，就违反上界；若 $s^2>2$，希望把 s 向左退一点，仍是上界，就违反最小性。关键不只说“足够小”，而是给出具体正 h 并验证估计。`),
 callout('Target',String.raw`We will prove $s^2=2$ by trichotomy. All estimates use ordered-field algebra plus the existence of s from the completeness axiom.`)),
 s('too-small','A candidate below the root can be increased','构造一个仍满足平方限制的更大元素','共同上界不能被自己的集合成员超过。',
 proof('Exclude s²<2',String.raw`Assume $s^2<2$ and put d=2−s²>0. Recall $s\ge 1$.`,String.raw`Find an element of S larger than s.`,[
 {title:'Select a controlled increment',body:String.raw`Set $h=\min\{1,d/[2(2s+1)]\}>0$. Then h²≤h and $(2s+1)h\le d/2$.`,why:'先限制 h≤1，把二次误差压成一次项，再控制总误差。'},
 {title:'Check the new square',body:String.raw`We have $(s+h)^2=s^2+2sh+h^2\le s^2+(2s+1)h\le s^2+d/2<2$. Also $s+h$≥0.`,why:'同时验证平方限制与非负范围，因此新点确实属于 S。'},
 {title:'Contradict the bound',body:String.raw`Thus $s+h\in S$ and $s+h>s$, contradicting that s is an upper bound.`,why:'产生明确的上界违约，而不是仅凭图像判断。'}
 ],String.raw`Therefore s² cannot be less than 2.`)),
 s('too-large','A candidate above the root can be lowered','构造一个更小但仍有效的上界','下移后还需保持正数，才能比较平方。',
 proof('Exclude s²>2',String.raw`Assume $s^2>2$ and put d=s²−2>0. Recall $s\ge 1$.`,String.raw`Construct an upper bound of S smaller than s.`,[
 {title:'Select a controlled decrement',body:String.raw`Set $h=\min\{1/2,d/(4s)\}>0$. Then $s-h\ge 1/2>0$ and 2sh≤d/2.`,why:'控制下降幅度，保留正方向上的平方单调性。'},
 {title:'Keep the square above 2',body:String.raw`Then $(s-h)^2=s^2-2sh+h^2\ge s^2-d/2>2$.`,why:'平方仍然超过二，所以所有合法候选必须在新点左边。'},
 {title:'Check every candidate',body:String.raw`If $x\in S$ and x≥$s-h$>0, then x²≥($s-h$)²>2, impossible. Thus every $x\in S$ satisfies x<$s-h$. Hence $s-h$ is an upper bound smaller than s.`,why:'真正验证全称上界条件，才与最小上界性质冲突。'}
 ],String.raw`Therefore s² cannot exceed 2.`)),
 s('uniqueness','The positive root is unique','两个正根只能相同','存在性与唯一性分别完成。',
 p(String.raw`三歧性给出 $s^2=2$，且 $s\ge 1$>0。若另有 $t>0$ 且 $t^2=2$，则 (s−t)(s+t)=0；s+$t>0$ 不为零，所以 s=t。定义这个唯一正根为 √2。`),
 p(String.raw`实方程 $x^2=2$ 还有负根 −√2，非负平方根记号只选择正支。不要把“正根唯一”误写成“实数解唯一”，那会遗漏另一个合法解。`)),
 s('meaning','Completeness creates a missing algebraic object','序边界与代数方程的交汇','不用后续连续性定理也能构造。',
 p(String.raw`候选集合的上确界由完备性给出，域运算则使我们能用平方比较微调它。这个结合点解释了为什么纯四则运算不能从 Q 内造出 √2，却能在完备实数中通过边界存在性找到它。`),
 p(String.raw`同样思路可以处理其他正数的正平方根，但具体扰动界需重新核对。不能只把二换成字母就忽略非空、有上界、正数范围和所有分母的非零条件。`))
 ],takeaways:['先用非空有界集合取确界，不提前调用目标平方根。','候选平方太小时，右移给出超过上界的成员。','候选平方太大时，左移给出更小上界。','得到存在后再证明正根唯一，并区分方程的两个实根。'],connections:[{id:'completeness',reason:'存在候选上确界是构造的起点。'},{id:'supremum',reason:'上界与最小性分别排除两种错误。'},{id:'irrational-root',reason:'构造与无理性结合，才得到完整正无理根。'}]
},
{
 id:'naturals-unbounded',minutes:25,sourcePages:[27,27],sourceRefs:['Consequence (ii), unboundedness of N · printed p.27','Teaching expansion: quantifier form and separation from having no maximum'],
 lead:"再大的实数阈值，也挡不住所有自然数。计数虽然每次只前进一步，却没有一个有限天花板。",
 sections:[
 s('statement','Every real ceiling is defeated','没有实数能同时控制全部自然数','结论精确写成任意候选之后的存在见证。',
 {"type":"p","text":"给定任意有限存储容量，持续增加互不重复的编号终会超过它。数学断言更强：对每一个实数阈值，都存在一个自然数在它之上，不是只检验几个常见大数。"},
        {"type":"p","text":"要证明 unbounded above，就必须击败任意候选上界。这里在实数背景下借助完备性与后继结构，而不把“数下去总会超过”仅作为图像直觉。"},
        callout('Unboundedness of N in R',String.raw`For every $M\in\mathbb R$ there exists $n\in\mathbb N$ with $n>M$. Equivalently, N has no real upper bound.`),
 p(String.raw`这不是说有一个自然数大于全部实数，也不是说存在某个 n=∞。击败不同候选 M 的 n 可以不同，而且每个 n 都是普通有限自然数。`)),
 s('proof','An assumed supremum conflicts with the successor','向上逼近边界，再加一超过它','完备性把假定有界变成可操作的边界。',
 proof('The natural numbers are unbounded',String.raw`Use completeness of R, nonemptiness of N and $n+1\in \mathbb N$ for every $n\in \mathbb N$.`,String.raw`Show N has no real upper bound.`,[
 {title:'Assume a ceiling exists',body:String.raw`If N were bounded above, completeness would provide $s=\sup \mathbb N$.`,why:'没有先假定确界，只有在非空且假设有上界后才调用公理。'},
 {title:'Approach within one unit',body:String.raw`By the supremum approximation property, some $n\in \mathbb N$ satisfies $s-1<n\le s$.`,why:'选择 ε=1，把后继操作的单位长度与逼近误差对齐。'},
 {title:'Use the successor',body:String.raw`Then $n+1\in \mathbb N$ and $n+1>s$, contradicting that s is an upper bound.`,why:'同一个合法自然数后继确实击破原上界。'}
 ],String.raw`Therefore every real candidate bound fails.`)),
 s('no-maximum','No maximum is a weaker property','集合内部继续增长，不保证超过外部每个数','一个有界开区间就能说明差别。',
 p(String.raw`$(0,1)$ 没有最大元，因为任何 x 都可被 (x+1)/2 超过，但它有实数上界一。所以“每个集合成员还有更大成员”不推出“集合无上界”。上面的证明多用了完备性，才把自然数后继结构提升成实数范围内的无界性。`),
 p(String.raw`在一般有序域里，嵌入的自然数可能存在域内上界；其后继仍没有最大元。因此不能把本结论当成只凭自然数定义就在所有环境中成立。`)),
 s('positive-scale','Fixed positive steps eventually exceed any distance','把任意正步长累加足够多次','这是阿基米德性质的直接入口。',
 m(String.raw`a>0,\ b\in\mathbb R\quad\Longrightarrow\quad\exists n\in\mathbb N:\ na>b.`),
 p(String.raw`只需选择 $n>b/a$，再乘正数 a。n 可以依赖 a 与 b，但 a 必须严格正；若 a=0 且 $b>0$，再多步也不会前进。若 a<0，正向增加次数反而朝负方向移动。`)),
 s('small-reciprocal','Unbounded indices create small reciprocal scales','大自然数提供任意小的正步长','不要把趋近零与等于零混淆。',
 p(String.raw`给 $\varepsilon >0$，取 $n>1/\varepsilon $，则 $0<1/n<\varepsilon $。不存在一个正 ε 能同时小于或等于所有 1/n；但每一项 1/n 本身仍然严格正。无穷多项共同没有正下界，与某一项等于零不同。`),
 p(String.raw`这项转换会让区间长度、邻域半径和数列误差都获得自然数指标。它还需要量词顺序：先给误差，再选择指标，而不是找一个指标满足所有正误差。`)),
 s('scope','Unboundedness does not determine all other structure','无界、无限、可数和闭性分开','同一个集合可以同时具有多种不同性质。',
 p(String.raw`N 无限且可数，在 R 中无上界，又有下界一。后面的拓扑文章还会证明它没有聚点并且闭。这些事实分别来自编号、次序与邻域，不能拿其中一项代替其他项的证明。`),
 p(String.raw`证明区间套长度最终小于 ε 时，常需选择 n 使 2ⁿ 足够大；可先用归纳 $2^n\ge n+1$，再使用本结论。每一个“取 n 足够大”都应能落实到这种已建立依据。`))
 ],takeaways:['无上界要求击败每个实数候选，而非只证明没有最大元。','完备性加确界逼近与后继封闭给出严格证明。','任意正步长的有限多次累加能超过任意实数距离。','任意小正倒数来自无界性，单项仍不是零。'],connections:[{id:'completeness',reason:'假定有界后，公理提供可逼近的上确界。'},{id:'approximation',reason:'一单位内的成员配合后继击破边界。'},{id:'archimedean',reason:'大指标与小尺度是同一性质的不同表达。'}]
}
];
