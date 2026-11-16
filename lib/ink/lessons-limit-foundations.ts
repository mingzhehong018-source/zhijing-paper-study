import {type DeepLesson,section as s,p,m,callout,table,proof} from './lesson-types';
export const limitFoundationLessons:DeepLesson[]=[
{
 id:'function-limit',minutes:28,sourcePages:[45,46],sourceRefs:['Definition 5.1 and Example 5.2 · printed pp.45–46','Teaching expansion: punctured domains, germ dependence and nonvacuity'],
 lead:"把函数在零点的值改成一百万，为什么它在零点的极限仍然可以是零？极限要回答的，原来不是“到达时是多少”。",
 sections:[
 {
  "id": "definition",
  "title": "One million at the centre, zero in the limit",
  "zh": "一个离谱的值，为什么改不了周围的趋势？",
  "summary": "先把“正在靠近”与“已经到达”分开。",
  "blocks": [
    {
      "type": "p",
      "text": "想象一条抛物线，只把原点那一个实心点搬到一百万的高度，其余所有点都不动。现在沿着横轴靠近零：你会不断遇到越来越低的曲线，却永远不会在“尚未到达零”的过程中遇到那个被搬走的点。"
    },
    {
      "type": "math",
      "tex": "f(x)=\\begin{cases}x^2,&x\\ne0,\\\\10^6,&x=0.\\end{cases}\\qquad f(0)=10^6,\\qquad\\lim_{x\\to0}f(x)=0."
    },
    {
      "type": "p",
      "text": "这不是忽略一个不方便的数据，而是把两个问题精确区分：f(0)询问零处的实际值；极限询问所有足够靠近零、又不等于零的输入能否共同满足任意精度。只要0<|x|<√ε，就有|f(x)|=x²<ε，一百万从未进入这项检查。"
    },
    {
      "type": "callout",
      "title": "Finite function limit",
      "text": "Let $f:A\\to\\mathbb R$ and $a\\in A'$. We write $\\lim_{x\\to a}f(x)=L$ if $\\forall\\varepsilon>0\\ \\exists\\delta>0\\ \\forall x\\in A:\\ 0<|x-a|<\\delta\\Rightarrow|f(x)-L|<\\varepsilon$.",
      "tone": "insight"
    },
    {
      "type": "p",
      "text": "在定义中，a是靠近的位置，L是输出的目标，ε是允许的输出误差，δ是保证这份精度的输入半径。“0<”排除中心；“所有x”又禁止只挑好看的点。到连续性时，我们才另外要求周围的目标与中心实际值接得上。"
    }
  ]
},
 {
  "id": "puncture",
  "title": "The value at a is not part of the test",
  "zh": "去心条件把中心单点排除",
  "summary": "中心可以不存在，也可以给任意值。",
  "blocks": [
    {
      "type": "p",
      "text": "开头那一百万可以改成任何实数，也可以把零处留空，去心极限都不变。真正会改变判断的，是修改任意小邻域里持续出现的那些点，而不是中心这一格。下面换一个中心，检查同一原则是否仍成立。"
    },
    {
      "type": "p",
      "text": "若 $f(x)=x^2$ 对 $x\\ne 1$ 成立，给 $f(1)$ 写成 1、100 或完全不定义，都不改变 $x\\to 1$ 的极限为 1。因为定义只检查 $0<|x-1|$，中心从未进入误差检验。"
    },
    {
      "type": "p",
      "text": "若两个函数在 a 的某个去心邻域内、同一局部定义域上完全相等，则它们在 a 的极限存在性和值相同：把已有 δ 再缩小到这段相等范围即可。这说明极限是局部性质，而非远处行为的总评价。"
    }
  ]
},
 s('nonvacuity','A domain limit point makes the test meaningful','窗口必须一直有合法异点','否则同一函数会虚假地拥有任意极限。',
 p(String.raw`若 a 不是 A 的聚点，就有正半径去心球不遇到 A；在那个窗口里，任意 L 都能真空地满足蕴含式。例如 A=$\{0\}$ 时，去心后没有任何输入。这正是课程要求 $a\in A'$ 的原因。`),
 p(String.raw`a 可以在 A 外，如 $f(x)=1/x$ 在 $x\to 0$ 时仍有明确研究意义；也可以是内部成员。聚点条件关乎附近是否持续有输入，不是关乎中心的成员身份。`)),
 s('first-proof','The identity function carries its input error unchanged','从最简单例子读出量词操作','δ 是一个保证，不必最优。',
 proof('Limit of the identity',String.raw`Let $f(x)=x$ on R and fix a∈R.`,String.raw`Show $\lim_{x\to a}x=a$.`,[
 {title:'Respond to an arbitrary error',body:String.raw`Given $\varepsilon >0$, set $\delta =\varepsilon $>0.`,why:'先给误差再选窗口，依赖顺序与定义一致。'},
 {title:'Check every legal input',body:String.raw`For $0<|x-a|<\delta $, one has |f(x)−a|=$|x-a|<\delta $=ε.`,why:'不是展示某个点，而是对窗口中任意 x 完成同一个估计。'}
 ],String.raw`The finite limit is a.`)),
 s('distinctions','Limit, function value and continuity are separate','三个对象先分别检查','连续性将在中心值与极限之间建立联系。',
 table(['Question','Needed information','Possible outcome'],[['Is f(a) defined?','a∈A','A value at one point'],['Does lim f exist?','a∈A′ and nearby control','A local target L'],['Is f continuous at a?','a∈A and full-neighbourhood control','Nearby values agree with f(a)']]),
 p(String.raw`有限极限也不意味着全域有界：$f(x)=x$ 在每个有限 a 处都有极限，却在 R 上无界。它能保证的是一个足够小去心邻域内的有界性，后面会独立证明。`)),
 s('negation','Failure has a fixed error that defeats every radius','坏点可以随窗口变化','不能每次随意更换所要打破的精度。',
 m(String.raw`\neg(\lim_{x\to a}f(x)=L)\iff\exists\varepsilon_0>0\ \forall\delta>0\ \exists x\in A:\ 0<|x-a|<\delta,\ |f(x)-L|\ge\varepsilon_0.`),
 p(String.raw`这是“L 不是极限”的精确否定。要说根本没有有限极限，还须对每个候选 L 排除，或找两种任意近且互不兼容的输出行为，再用唯一性与三角不等式统一反驳。`))
 ],takeaways:['极限控制所有充分近的合法异点，而非部分路线。','中心值不参与去心极限。','a∈A′ 排除真空成立，支撑唯一性。','否定某个候选须固定正误差，再击败每个 δ。'],connections:[{id:'epsilon-delta',reason:'量词与误差构造需要进一步拆解。'},{id:'limit-point',reason:'聚点保证任何尺度有合法异点。'},{id:'continuity',reason:'连续性将附近行为与中心值关联。'}]
},
{
 id:'epsilon-delta',minutes:31,sourcePages:[45,47],sourceRefs:['Definition 5.1; Example 5.2; Remark 5.4 · printed pp.45–47','Teaching expansion: a square-function estimate valid at every real centre'],
 lead:"“已经精确到小数点后六位”听起来很准，却仍没有说出极限真正强在哪里：如果要求再提高一万倍，你还能给出保证吗？",
 sections:[
 {
  "id": "order",
  "title": "Can you answer every demand for precision?",
  "zh": "不是一次算得准，而是精度可以继续追问",
  "summary": "先给目标误差，再交出对整段输入都有效的保证。",
  "blocks": [
    {
      "type": "p",
      "text": "只看一个最简单的规则f(x)=3x，目标是让输出靠近零。若要求输出误差小于10⁻⁶，你可以承诺：把输入限制在|x|<10⁻⁶/3内。若要求改成10⁻¹⁰，同一方法仍能回应，而不必重新试出若干“看起来足够准”的点。"
    },
    {
      "type": "math",
      "tex": "\\text{For every }\\varepsilon>0,\\quad\\delta=\\varepsilon/3>0:\\qquad0<|x|<\\delta\\ \\Longrightarrow\\ |3x|<\\varepsilon."
    },
    {
      "type": "p",
      "text": "关键不是六位还是十位，而是对方可以先提出任意正误差ε，你都能随后选出正窗口δ，并让里面每个合法输入都过关。选好窗口以后，不能看到某个难处理的x才临时改口。"
    },
    {
      "type": "math",
      "tex": "\\forall\\varepsilon>0\\quad\\exists\\delta=\\delta(\\varepsilon,a,f,L)>0\\quad\\forall x\\in A:\\quad0<|x-a|<\\delta\\Rightarrow|f(x)-L|<\\varepsilon."
    },
    {
      "type": "p",
      "text": "这三个选择的先后次序，就是ε–δ的骨架。a、f、L是任务中固定的信息；δ可以依赖它们和ε，却不能依赖随后才进入检查的x。上面的线性规则直接缩放误差，下面换成平方函数：当误差里还残留一个x，该怎样先把它管住？"
    }
  ]
},
 {
  "id": "backward",
  "title": "Factor the output error before choosing the window",
  "zh": "先探索，再整理成正向证明",
  "summary": "探索可以倒着推，最终不能倒用结论。",
  "blocks": [
    {
      "type": "p",
      "text": "3x的误差只有3|x|，所以除以3就够了。平方函数多了一个随输入改变的因子，这正是需要“先粗限范围，再细调精度”的原因。不是换一套定义，而是为同一份精度合同找一个更稳妥的窗口。"
    },
    {
      "type": "p",
      "text": "对 x² 在 a 处的目标 a²，分解 $|x^2-a^2|=|x-a||x+a|$。第一个因子可由 δ 控制，第二个仍含 x；若先限制 $|x-a|<1$，则 $|x+a|$≤$|x-a|$+2|a|<1+2|a|，变成固定常数。"
    },
    {
      "type": "p",
      "text": "现在只需再令 $\\delta \\le \\varepsilon /(2|a|+1)$。限制半径和精度半径用最小值合并。这种先限制在一个粗窗口、再精调误差的做法，比把含 x 的分母直接塞进 δ 更可靠。"
    }
  ]
},
 s('square','A single construction covers a=0 as well','避免除以可能为零的 |a|','粗界可以换来统一合法性。',
 proof('The square limit with a uniform construction',String.raw`Let a∈R and $f(x)=x^2$.`,String.raw`Prove $\lim_{x\to a}x^2=a^2$.`,[
 {title:'Choose the radius from fixed data',body:String.raw`Given $\varepsilon >0$, take $\delta=\min\{1,\varepsilon/(2|a|+1)\}>0$. The denominator is positive for every a.`,why:'同时保证局部因子有界和最终精度，且 a=0 不会导致非法除法。'},
 {title:'Bound the uncontrolled factor',body:String.raw`If $0<|x-a|<\delta $, then $|x+a|\le|x-a|+2|a|<1+2|a|$.`,why:'先使用 δ≤1 得到独立于 x 的乘数控制。'},
 {title:'Finish the error estimate',body:String.raw`Thus $|x^2-a^2|<|x-a|(2|a|+1)<\delta(2|a|+1)\le\varepsilon$.`,why:'严格小于来自输入距离，最后允许 δ 的定义给非严格比较。'}
 ],String.raw`This proves the square limit for every real centre.`)),
 s('constants','A fixed error multiple can be rescaled','证明小于 Cε 还需说明怎样回到指定精度','C 必须与 ε 无关。',
 p(String.raw`若对每个 η>0 都能构造窗口使误差小于 Cη，其中 C>0 固定，给真正目标 ε 时就把 η 选为 ε/C，得到 Cη=ε。不能只写“小于两倍 ε 也一样”而省略这一重新命名。`),
 p(String.raw`若 C=C(η) 可以无限增长，例如 C(η)=1/η，则误差小于 Cη=1 根本无法保证任意精度。这解释了 Remark 5.4 中固定正常数条件的作用。`)),
 s('failure','A single persistent error blocks convergence','否定时由你选择固定精度','反驳任意候选与反驳特定候选要分开。',
 p(String.raw`要反驳 $f(x)=1/x$ 在 0 处趋于零，可固定 $\varepsilon_0 =1$。对任意 $\delta >0$，取 $x=\min \{\delta /2,1/2\}>0$，就有 $0<x<\delta $ 且 $|1/x|\ge 2$，击败该精度。`),
 p(String.raw`这一步只说明零不是极限。要排除任意 L，可在任意小正 x 上令 $1/x>|L|+1$，再用 $|1/x-L|\ge 1/x-|L|>1$。负方向的行为还会给出更完整的无穷与单侧辨析。`)),
 s('meaning','Think in guarantees rather than chasing points','窗口内全体合格，才叫误差控制','图像是帮助选择，不是最后证明。',
 p(String.raw`可以把 ε 看成目标带宽，把 δ 看成输入许可范围。目标带越窄，许可范围通常需要缩小；但定义并不要求所选 δ 关于 ε 单调，只要求每次选的保证成立。`),
 p(String.raw`写证明时保留三项：$\delta >0$ 为什么合法；所有合法 x 为什么进入使用的估计；最终误差为什么严格小于给定 ε。把这三项补齐，许多所谓“看着对”的极限论证才会成为完整证明。`))
 ],takeaways:['δ 可以依赖固定参数与 ε，不能依赖待检查的 x。','先粗限范围，再把含 x 的因子变成固定界。','多个要求用有限个正半径的最小值合并。','固定 Cε 可重设误差，变动 C(ε) 不能照搬。'],connections:[{id:'quantifiers',reason:'选择顺序决定保证强度。'},{id:'absolute-value',reason:'因子估计与误差拆分来自绝对值不等式。'},{id:'local-boundedness',reason:'粗窗口先提供后续代数所需的固定界。'}]
},
{
 id:'limit-uniqueness',minutes:24,sourcePages:[47,49],sourceRefs:['Proposition 5.5(i) and its two proofs · printed pp.47–49','Teaching expansion: nonempty common window and local restriction'],
 lead:"若一个函数在同一聚近位置存在有限极限，目标只能有一个。唯一性比较两个假定存在的目标，并不替我们建立极限存在。",
 sections:[
 {
  "id": "statement",
  "title": "Two targets cannot share every error window",
  "zh": "用目标间距构造冲突",
  "summary": "先保证两份局部条件同时生效，再选合法输入。",
  "blocks": [
    {
      "type": "callout",
      "title": "Uniqueness",
      "text": "Let $f:A\\to\\mathbb R$ and $a\\in A'$. If $\\lim_{x\\to a}f(x)=L$ and $\\lim_{x\\to a}f(x)=K$, then $L=K$.",
      "tone": "insight"
    },
    {
      "type": "p",
      "text": "若 $L\\ne K$，目标间距 $d=|L-K|>0$。把两边输出误差都压到 $d/3$，再取两个输入半径的较小者，同一个附近函数值就不可能同时靠近这两个目标。"
    },
    {
      "type": "p",
      "text": "这里必须能选到实际的去心输入，所以保留 $a\\in A'$。若附近根本没有定义域异点，空窗口上的条件可能对任何目标都成立，不能从中推得唯一性。"
    }
  ]
},
 s('proof','Make the output bands too narrow to overlap','选目标间距的三分之一','三角不等式把两段小误差连起来。',
 proof('Uniqueness by a positive gap',String.raw`Assume two finite limits L,K at the same domain limit point a.`,String.raw`Show $L=K$.`,[
 {title:'Suppose a positive separation exists',body:String.raw`If $L\ne K$, put $d=|L-K|>0$ and $\varepsilon =d/3$. The two limit assumptions give radii δ₁,δ₂>0 with their respective errors less than ε.`,why:'误差从要反驳的固定正间隔中构造。'},
 {title:'Choose a shared legal input',body:String.raw`Since $a\in A'$, choose $x\in A$ with $0<|x-a|<\min \{\delta_1 ,\delta_2 \}$. Both error bounds hold for this same x.`,why:'同一个输入的输出才可以连接两个候选目标。'},
 {title:'Contradict the gap',body:String.raw`Then $d\le|L-f(x)|+|f(x)-K|<2d/3<d$, impossible.`,why:'正间隔被迫严格小于自己。'}
 ],String.raw`Hence $L=K$.`)),
 s('direct','An arbitrary-small bound also forces equality','距离与误差是不同角色','不能从某一次很小就宣布距离为零。',
 p(String.raw`另一条论证对每个 $\varepsilon >0$ 用共同窗口得到 $|L-K|<2\varepsilon $。若距离 d>0，再代入 $\varepsilon =d/3$ 即矛盾，所以距离为零。关键是这条界对任意 ε 成立，而非仅对某个选定精度成立。`),
 p(String.raw`给定 ε 后选 x 并不妨碍结论，因为左侧 $|L-K|$ 不含 x；不同 ε 可用不同见证。量词依赖在右侧构造中变化，最终固定距离仍被所有正尺度压住。`)),
 s('nonexample','At an isolated domain point the punctured formula is vacuous','唯一性失败说明为什么要加聚点条件','连续性则有另一种合法定义。',
 p(String.raw`若 A={a}，选任何 $\delta >0$ 都没有 $x\in A$ 满足 $0<|x-a|<\delta $，因此每个 L 都能形式上通过空条件。课程不把这种情况称为函数极限。`),
 p(String.raw`同一个孤立点上的函数仍连续，因为连续性包括 $x=a$，并比较 $f(a)$ 与自己。不能因为去心极限不讨论它，就把孤立点错判为间断点。`)),
 s('restriction','Restriction preserves a limit when the new domain still approaches','合法路线上的不同目标能否定整体极限','只有足够接近且仍有聚点的限制才有意义。',
 p(String.raw`若 $B\subseteq A$ 且 $a\in B'$，则 f 在 A 上趋于 L 时，限制到 B 也趋于 L，因为要检查的输入变少。同理，两个接近 a 的子域若给出不同有限极限，整体极限不可能存在。`),
 p(String.raw`反方向一般不成立：一个子域上的极限不能控制被丢掉的输入。左右两侧都可接近时，必须把两侧结论合起来，才足以恢复完整极限。`)),
 s('scope','Uniqueness does not establish existence','一个对象最多一个，不等于至少有一个','先证明存在，再安全使用极限记号运算。',
 p(String.raw`例如 $f(x)=1$（$x>0$）、$f(x)=-1$（$x<0$）在零附近有两个单侧行为。唯一性不能替它选一边，也不能让它们平均成零；它反而帮助证明完整极限不存在。`),
 p(String.raw`极限代数中的写法“设 lim f=L”已承担存在性假设。若尚未确认极限存在，直接把 lim 当作一个可随意移入表达式的数，就会把唯一性误用成存在性。`))
 ],takeaways:['两个目标的正距离与三角不等式给出唯一性。','聚点保证共同去心窗口有合法输入。','子域限制可继承极限，反向需要额外覆盖条件。','唯一性只说明至多一个，不保证存在。'],connections:[{id:'function-limit',reason:'唯一性依赖完整定义及其聚点前提。'},{id:'absolute-value',reason:'三角不等式连接两个目标。'},{id:'one-sided',reason:'不同单侧目标可否定完整极限。'}]
},
{
 id:'one-sided',minutes:26,sourcePages:[46,46],sourceRefs:['Definition 5.1(vi) · printed p.46','Teaching expansion: side-specific accumulation hypotheses and the two-sided theorem'],
 lead:"门槛左边总接近5，右边总接近8，把门槛本身写成6.5就能让两边接上吗？方向带来的分歧，不能靠改一个中心值解决。",
 sections:[
 {
  "id": "definitions",
  "title": "Two approaches can disagree about one location",
  "zh": "先固定从哪边来，再问靠近什么",
  "summary": "单侧极限保留方向；双侧需要可用的两边达成一致。",
  "blocks": [
    {
      "type": "p",
      "text": "设规则在x<0时输出5，x>0时输出8。由左靠近零，所有读数都指向5；由右靠近零，则都指向8。中心无论填5、8、6.5，甚至留空，都不会改变这两种周围行为。"
    },
    {
      "type": "p",
      "text": "因此，单侧极限不是不完整的测量，而是在明确方向限制下的完整保证。若定义域两侧都能靠近，双侧有限极限存在恰好要求两侧存在且相等；若只有右侧可接近，就应只检验那份实际承诺，而不虚构左侧输入。"
    },
    {
      "type": "callout",
      "title": "One-sided limits",
      "text": "For $a\\in(A\\cap(a,\\infty))'$, the right limit is L when $\\forall\\varepsilon>0\\ \\exists\\delta>0:\\ x\\in A,\\ 0<x-a<\\delta\\Rightarrow|f(x)-L|<\\varepsilon$. The left definition uses $0<a-x<\\delta$ and left-side accumulation.",
      "tone": "insight"
    }
  ]
},
 s('agreement','Two available sides recover the full limit','左右目标相同，而且两侧都确实能接近','存在性条件不能真空略去。',
 proof('Two-sided and matching one-sided limits',String.raw`Assume a is a limit point from both sides of A.`,String.raw`Show the full finite limit is L iff both one-sided limits are L.`,[
 {title:'Restrict a full limit',body:String.raw`A full limit controls every $x\in A$ with $0<|x-a|<\delta $, so it controls the left and right subsets separately with the same radius.`,why:'从全体到部分，原保证自动保留。'},
 {title:'Combine matching side limits',body:String.raw`For $\varepsilon >0$, choose side radii δ₋,δ₊ and set δ=min{δ₋,δ₊}. Any $x\in A$ with $0<|x-a|<\delta $ lies on exactly one side and satisfies that side's error bound.`,why:'两边的并覆盖全部去心输入，有限最小值让保证同时有效。'}
 ],String.raw`The equivalence holds whenever both sides accumulate at a.`)),
 s('jump','Unequal side limits block the full limit','改变中心值也无法调和两边','用唯一性得到结构性的否定。',
 p(String.raw`对 $f(x)=-1$（$x<0$）、1（$x\ge 0$），零处左极限 −1、右极限 1。若完整极限存在，它限制到两侧必须等于两个不同数，与唯一性矛盾。无论 $f(0)$ 如何改，去心两边都不变。`),
 p(String.raw`这个例子展示跳跃间断；并不是所有不存在的极限都属于跳跃。无穷增长与持续振荡需要另行区分。`)),
 s('endpoints','At an endpoint there may be only one available side','相对定义域解释完整极限','不要拿不存在的方向强求左右相等。',
 p(String.raw`若 A=$[0,\infty )$，$x\to 0$ 的完整域内极限只检查正侧输入，等价于右极限；左侧没有聚点，课程不为这条空路径指定一个左极限。sqrt(x) 在零处的连续性也只需检查 $x\ge 0$。`),
 p(String.raw`因此“左右极限不都存在就不能连续”只适用于两侧都有输入聚集的内点环境。定义域端点必须直接用合法域内条件判断。`)),
 s('signed-infinity','Direction can decide the sign of divergence','输出无穷与输入方向一起标记','无符号无穷不能代替正负号。',
 p(String.raw`1/x 在 0 的右侧趋于 +∞，左侧趋于 −∞。所以没有双侧有限极限，也没有双侧 +∞ 或 −∞ 极限；但 |1/x| 在双侧都超过任意正阈值，符合讲义的无符号无穷记号。`),
 p(String.raw`1/x² 则在两侧均趋于 +∞。这说明分母趋零本身不决定商的符号；符号取决于输入方向以及分子、分母的实际符号结构。`)),
 s('examples','The absolute-value quotient detects direction','原点附近的比值不等于处处约掉符号','先确定所在侧，再展开绝对值。',
 m(String.raw`\frac{|x|}{x}=\begin{cases}1,&x>0,\\-1,&x<0.\end{cases}`),
 p(String.raw`右侧因为 |x|=x，商为一；左侧因为 |x|=−x，商为负一。若先把 |x| 无条件替换成 x，就会错误制造双侧极限。这类例子帮助把方向、绝对值与合法代数联系起来。`))
 ],takeaways:['单侧极限限制输入方向，并要求该侧可聚近。','两侧均可接近时，完整极限等价于两侧极限相同。','端点的域内极限可能只需要一侧。','1/x 的正负单侧无穷与双侧无符号无穷不同。'],connections:[{id:'function-limit',reason:'单侧是限制局部输入范围后的同一误差结构。'},{id:'jump',reason:'不同有限单侧值形成跳跃。'},{id:'endpoint-behaviour',reason:'端点只能使用定义域提供的接近方向。'}]
},
{
 id:'infinite-limits',minutes:27,sourcePages:[45,46],sourceRefs:['Definition 5.1(ii)–(iii) · printed pp.45–46','Teaching expansion: threshold constructions, unsigned infinity and corrected sign conditions'],
 lead:"一次冲得极高，与此后无论怎样靠近都超过任意高度，是两种完全不同的“变大”。无穷极限要求的是后者。",
 sections:[
 {
  "id": "definitions",
  "title": "A high spike is not an infinite limit",
  "zh": "越过阈值以后，整个附近都要留在阈值外",
  "summary": "输出不靠近一个有限数，仍可有严格的共同保证。",
  "blocks": [
    {
      "type": "p",
      "text": "对f(x)=1/x²，想让输出超过一百万，只需把非零输入限制在|x|<1/1000；想再提高目标M>0，改用|x|<1/√M即可。不是找一个特别高的点，而是窗口内每个合法点都高于M。"
    },
    {
      "type": "math",
      "tex": "f(x)\\to+\\infty\\iff\\forall M>0\\ \\exists\\delta>0:\\ x\\in A,\\ 0<|x-a|<\\delta\\Rightarrow f(x)>M."
    },
    {
      "type": "math",
      "tex": "f(x)\\to-\\infty\\iff\\forall M>0\\ \\exists\\delta>0:\\ x\\in A,\\ 0<|x-a|<\\delta\\Rightarrow f(x)<-M."
    },
    {
      "type": "p",
      "text": "这里默认a是定义域A的聚点，保证每个尺度确有输入可检验。符号∞不是被函数最终取到的实数；它把任意有限阈值交给你逐一回应。若任意近处仍反复出现低值，即使同时有很高的尖峰，也不能宣称趋于正无穷。"
    }
  ]
},
 s('example','A reciprocal square exceeds every height','给出阈值对应的明确窗口','正性与二次增长一并核对。',
 proof('The reciprocal square tends to positive infinity',String.raw`Let $f(x)=1/x^2$ on $\mathbb R\setminus \{0\}$.`,String.raw`Prove $\lim_{x\to0}1/x^2=+\infty$.`,[
 {title:'Choose a small radius without solving a quadratic',body:String.raw`Given $M>0$, set $\delta =\min \{1,1/(M+1)\}$.`,why:'用一个容易核查的充分半径，避免不必要的最优解。'},
 {title:'Check every allowed input',body:String.raw`If 0<$|x|<\delta $, then $1/|x|>M+1$ and $1/|x|>1$. Hence $1/x^2=(1/|x|)^2>M$.`,why:'非零输入允许取倒数，所有比较因子均为正。'}
 ],String.raw`The threshold condition holds for every M.`)),
 s('unsigned','The lecture also uses an unsigned infinity','绝对值增长不承诺固定符号','读记号时必须看定义。',
 callout('Unsigned convention',String.raw`The lecture writes $f(x)\to\infty$ for $|f(x)|\to+\infty$. This does not by itself mean $f(x)\to+\infty$ or $f(x)\to-\infty$.`),
 p(String.raw`例如 1/x 在 $x\to 0$ 时绝对值超过任意阈值，却左右符号相反。很多教材不把这个无符号 ∞ 当作单独极限值，本课程沿用讲义但明确标记，避免把它读成 +∞。`)),
 s('boundedness','Unboundedness alone does not give an infinite limit','偶尔很大与全部近点很大不同','反例要保留同一局部环境。',
 p(String.raw`令 $f(x)=1/x^2$ 当 $x\ne 0$ 且有理，$f(x)=0$ 当 x 无理。它在零的每个去心邻域里都无界，但每个窗口也有无理输入使输出为零，所以不趋于 +∞，绝对值也不趋于无穷。`),
 p(String.raw`有限极限则排除无穷极限：先由误差一得到局部界 $M_0$，再让无穷条件的阈值超过 $M_0$；聚点提供共同窗口中的输入，两个要求冲突。`)),
 s('quotients','A denominator tending to zero requires sign information','商有定义与商的方向是两项检查','不能把“非零分母”默默删掉。',
 p(String.raw`若 |f(x)|≥c>0、g(x)→0，且在研究的去心域内 $g(x)\ne 0$，且商的实际定义域仍以 a 为聚点，则 |f(x)/g(x)|→+∞：给 $H>0$，令 $|g(x)|<c/H$ 即可。商的正负还取决于 f 与 g 的符号。`),
 p(String.raw`若 $f\to +\infty $ 而 g 仅局部有界，当 g≠0 的商域仍在 a 聚近时，能在该域上推出商绝对值趋无穷（取界 $M>0$，用 $|f/g|\ge |f|/M$）；却不能仅由此断言商趋于 +∞。例如 g=−1 会翻号，变号 g 会使符号不稳定。讲义简表中的带符号读法须补上这些条件。`)),
 s('neighbourhoods','Infinite growth is another kind of local guarantee','不是有限目标附近，也不是单次超过阈值','阈值控制与误差控制共享量词骨架。',
 p(String.raw`有限极限使用目标带 (L−ε,L+ε)，正无穷使用上尾 (M,∞)，负无穷使用下尾 (−∞,−M)。输入端都由一个窗口保证输出落入指定区域，但输出目标区域的形态不同。`),
 p(String.raw`因此不应把 +∞ 写入有限极限的绝对值差 $|f-L|$。无穷型运算必须回到阈值与符号判断，遇到 $\infty -\infty $、$0·\infty $ 等结构时还需比较具体速率。`))
 ],takeaways:['无穷极限要求所有充分近输入超过任意有限阈值。','无界性只提供大输出，不保证无穷极限。','讲义无符号 ∞ 指绝对值趋于正无穷。','商的定义域、绝对值增长与正负方向分别核对。'],connections:[{id:'one-sided',reason:'接近方向可改变无穷增长的符号。'},{id:'limits-at-infinity',reason:'输入走向无穷与输出走向无穷是不同轴。'},{id:'indeterminate',reason:'无穷记号不能当作普通数直接计算。'}]
},
{
 id:'limits-at-infinity',minutes:27,sourcePages:[45,46],sourceRefs:['Definition 5.1(iv)–(v) · printed pp.45–46','Teaching expansion: unbounded-domain hypotheses, signed tails and two-tail limits'],
 lead:"横轴走得越来越远，纵轴却可以越来越接近一个有限数。输入趋于无穷，与输出也趋于无穷，从来不是同一份结论。",
 sections:[
 {
  "id": "definitions",
  "title": "An infinite input can have a finite output target",
  "zh": "“越来越远”在横轴，“越来越近”在纵轴",
  "summary": "先区分输入阈值与输出误差。",
  "blocks": [
    {
      "type": "p",
      "text": "看f(x)=x/(x+1)，取x>0。x可以越走越大，输出却始终小于1，且与1的距离恰好为1/(x+1)。想让这份距离小于ε，只需把输入推过一个足够大的有限阈值。"
    },
    {
      "type": "math",
      "tex": "\\left|\\frac{x}{x+1}-1\\right|=\\frac1{x+1}\\to0\\qquad(x\\to+\\infty)."
    },
    {
      "type": "p",
      "text": "无穷远极限不要求某个输入“等于无穷”，也不要求输出最终真的等于目标。它保证全部足够远的合法输入都进入目标误差带。正尾、负尾是不同方向，是否有同一个目标，还要分别检查。"
    },
    {
      "type": "callout",
      "title": "Finite limits on tails",
      "text": "If A is unbounded above, $\\lim_{x\\to+\\infty}f(x)=L$ means $\\forall\\varepsilon>0\\ \\exists R>0:\\ x\\in A,\\ x>R\\Rightarrow|f(x)-L|<\\varepsilon$. For $x\\to-\\infty$, assume A unbounded below and require $x<-R$.",
      "tone": "insight"
    }
  ]
},
 s('reciprocal','The reciprocal tends to zero on both tails','远离原点控制倒数','正负输入用绝对值统一估计。',
 proof('The reciprocal has zero limit at infinity',String.raw`Let $f(x)=1/x$ on $\mathbb R\setminus \{0\}$.`,String.raw`Show $\lim_{x\to+\infty}1/x=\lim_{x\to-\infty}1/x=0$.`,[
 {title:'Choose the input threshold',body:String.raw`Given $\varepsilon >0$, set $R=1/\varepsilon >0$.`,why:'输出误差的倒数直接给输入尺度。'},
 {title:'Check either tail',body:String.raw`If $|x|>R$, then $|1/x-0|=1/|x|<1/R=\varepsilon $. In particular this holds for $x>R$ and for $x<-R$.`,why:'同一个绝对值估计同时覆盖两个方向。'}
 ],String.raw`Both signed input-tail limits equal zero.`)),
 s('two-tails','A two-tail limit asks both available tails to agree','|x|→∞ 与 x→+∞ 不同','若仅一侧无界，只检查实际存在的尾部。',
 p(String.raw`讲义还定义 $x\to \infty $ 为 |x| 超过大阈值的输入方式。若定义域左右都无界，这种有限极限存在当且仅当正负两尾极限相同，证明用两个阈值的最大值合并。`),
 p(String.raw`例如 x/|x| 在正尾为一、负尾为负一，因此两个有符号尾部极限各自存在，却没有同一个两尾有限极限。若定义域只有 [1,∞)，两尾记号在该域中实际只剩正尾，不应凭空添加负输入。`)),
 s('both-axes','Input infinity and output infinity are independent','两个阈值承担不同任务','不能把它们都写作同一个 M 后忘记先后。',
 m(String.raw`\lim_{x\to+\infty}f(x)=+\infty\iff\forall H>0\ \exists R>0:\ x\in A,\ x>R\Rightarrow f(x)>H.`),
 p(String.raw`对 $f(x)=x^2$，可给 $H>0$ 取 $R=H+1$，则 $x>R$>1 时 x²>x>H。输出阈值 H 先给，输入阈值 R 随之选择；这与有限输出时先给 ε 的顺序完全对应。`)),
 s('substitution','Reciprocal substitution changes infinity into a one-sided approach','代换必须保留方向和定义域','不能把 +∞ 偷换成双侧零。',
 p(String.raw`对正尾，令 t=1/x，则 $x\to +\infty $ 对应 $t\to 0^+$；负尾对应 $t\to 0^-$。例如研究 f(x) 在正无穷的极限可改看 f(1/t) 的右侧零极限，合法 t 还须满足 1/t∈A。`),
 p(String.raw`这不是把 ∞ 当成一个数代入函数，而是用互为倒数的不等式在输入尺度间传递保证。方向丢失时，1/x 这类符号敏感行为就会被误判。`)),
 s('asymptotics','Leading terms describe polynomial tails','除出最高次幂后，其余项变成小量','有限极限代数为这一判断提供依据。',
 p(String.raw`对非零多项式 p(x)=a_nxⁿ+⋯+a₀，$n\ge 1$，有 p(x)/xⁿ=a_n+Σ_{k<n}a_k/x^{n−k}→a_n。因 a_n≠0，局部保号让括号在足够远处具有固定符号。`),
 p(String.raw`于是正尾符号由 a_n 决定，负尾还乘 (−1)ⁿ。常数多项式 n=0 不发散到无穷，零多项式也须单独处理。比较有理函数时，同样先比较最高次数，再讨论方向与分母非零区域。`))
 ],takeaways:['无穷远极限的定义域需向对应方向无界。','输入阈值与输出误差或高度是不同参数。','两尾有限极限在双向无界时要求正负尾一致。','倒数代换保留单侧方向，最高次项分析保留次数例外。'],connections:[{id:'function-limit',reason:'有限点误差结构可转成尾部阈值结构。'},{id:'infinite-limits',reason:'输入与输出走向无穷要分别写出。'},{id:'endpoint-behaviour',reason:'无穷远也是定义域边界行为的一部分。'}]
},
{
 id:'local-boundedness',minutes:23,sourcePages:[47,51],sourceRefs:['Proposition 5.5(v)–(vi) · printed pp.47–51','Teaching expansion: full versus punctured local bounds and converse failures'],
 lead:"若输出真的趋向一个有限目标，就不可能在每个任意小窗口内仍出现无限高的尖峰。有限极限自带局部范围控制。",
 sections:[
 s('statement','Finite convergence supplies a uniform local bound','同一个 M 控制整个小窗口','局部与全域、去心与含心分别区别。',
 {"type":"p","text":"假设基准附近的理想化读数趋近 2，选误差小于 1 就把足够近的去心读数放进 (1,3)。这并没有声称远处读数也受同一范围约束。"},
        {"type":"p","text":"先用一个固定正误差取得 δ，再把输出与 L 的距离估计改写成绝对值界。结论首先是 punctured local boundedness，中心值与整个定义域需要分别检查。"},
        callout('Local boundedness from a finite limit',String.raw`If $f:A\to \mathbb R$ has finite limit L at $a\in A'$, there exist $r>0$ and $M>0$ such that $x\in A$ and $0<|x-a|<r$ imply $|f(x)|\le M$.`),
 p(String.raw`这条界不能依赖正在变化的 x。写 $|f(x)|\le |f(x)|+1$ 对每个点都成立，却没有提供共同常数。定理只控制靠近 a 的一段局部输入，不涉及远处。`)),
 s('proof','Use one fixed accuracy rather than every accuracy','把 ε 固定成一就足够','不用重新证明任意误差来得到粗界。',
 proof('Finite limit implies punctured local boundedness',String.raw`Assume $\lim_{x\to a}f(x)=L\in\mathbb R$.`,String.raw`Find a fixed positive local bound.`,[
 {title:'Request a unit error band',body:String.raw`The limit definition for $\varepsilon =1$ gives $r>0$ such that $0<|x-a|<r$, $x\in A$, implies $|f(x)-L|<1$.`,why:'一条固定误差带已经能限制输出整体大小。'},
 {title:'Move the bound to the origin',body:String.raw`By triangle inequality, |f(x)|≤$|f(x)-L|$+|L|<1+|L|. Set $M=|L|+1>0$.`,why:'界只含固定极限值，不含当前输入 x。'}
 ],String.raw`The same M bounds all allowed nearby inputs.`)),
 s('centre','A defined centre can be included with a larger bound','单个有限值不会破坏局部有界','但它可能破坏连续性。',
 p(String.raw`若 $a\in A$ 且 $f(a)$ 是实数，可把界放大为 max{M,|$f(a)$|}+1，从而连中心也控制。若中心没有定义，不能硬把它写进域内量词。`),
 p(String.raw`例如 $f(x)=0$ 对 $x\ne 0$、$f(0)=100$，零处极限为零，完整局部有界也成立，却不连续。局部有界与连续是不同强度的条件。`)),
 s('converse','A bounded oscillation may still have no limit','固定幅度不意味着目标唯一','反向需要反例而非更多估计。',
 p(String.raw`符号函数在零附近满足 |f(x)|=1，却左右趋于不同值。$\cos (1/x)$ 也局部有界，但任意小正输入中都能取到输出 1 与 −1，所以没有有限极限。`),
 p(String.raw`有界只把输出放进一个固定带；极限则要求对每个越来越窄的目标带都能找到保证窗口。将一个固定 M 误当成任意 ε，就会错误推出收敛。`)),
 s('products','The bound controls an otherwise moving factor','先固定粗界，再分配精度','乘积误差的一个因子可提前稳定下来。',
 p(String.raw`若 $f\to L$、$g\to K$，可把 fg−LK 写成 f(g−K)+K(f−L)。局部有界给 $|f|\le M$，于是误差≤M|g−K|+|K|$|f-L|$。现在两个小误差前的系数都是固定数，才能按 ε 分配窗口。`),
 p(String.raw`若直接要求 $|g-K|$<ε/(2|f(x)|)，δ 会暗中依赖 x，还可能在 $f(x)=0$ 时非法。先局部有界，就是消除这种输入依赖的关键步骤。`)),
 s('scope','Punctured local control is enough for limits','远处无界与中心补值都可共存','不要将全局结论反投到局部。',
 p(String.raw`$f(x)=x$ 在每个有限中心附近都有界，但在整条 R 上无界。$f(x)=1/x$ 在零附近则无界，所以不可能有有限零处极限；它在中心一附近仍局部有界。`),
 p(String.raw`判断局部性质时固定中心、定义域与窗口。换了中心，结论也可能改变；不能拿某个位置的爆发行为否定另一个位置的有限极限。`))
 ],takeaways:['有限极限用 ε=1 即给共同局部界。','定义了中心值后可放大界包含它。','局部有界不保证极限，振荡提供反例。','粗界帮助乘积估计摆脱对当前输入的依赖。'],connections:[{id:'epsilon-delta',reason:'粗窗口与精度窗口先后构造。'},{id:'limit-algebra',reason:'乘积证明需要固定一个因子的局部界。'},{id:'bounded-sets',reason:'局部函数值域由统一常数控制。'}]
},
{
  "id": "sign-preservation",
  "minutes": 24,
  "sourcePages": [
    47,
    50
  ],
  "sourceRefs": [
    "Proposition 5.5(ii)–(iii) · printed pp.47–50",
    "Teaching expansion: reciprocal safety and zero-limit boundary",
    "Teaching analogy: hypothetical unit-profit model; a known functional limit is assumed, not inferred from a forecast"
  ],
  "lead": "一个结论能承受多少扰动，取决于它离失效的边界还有多少余量。局部保号性把这份余量变成整个邻近范围的保证。",
  "sections": [
    {
      "id": "start-here",
      "title": "How much error can a conclusion tolerate?",
      "zh": "同样的误差，为什么有时会翻转盈亏判断？",
      "summary": "从一个简化的利润模型，理解目标离零的距离。",
      "blocks": [
        {
          "type": "p",
          "text": "假设某项经营参数趋近基准时，每件产品的利润趋近2元。若能把利润与这个目标的差控制在1元以内，实际利润就在1与3元之间，盈利的符号可以保住。若目标恰好是收支平衡的0元，再小的误差带都同时容纳正值和负值，符号便不能仅由目标决定。"
        },
        {
          "type": "p",
          "text": "把参数写成x，单位利润写成f(x)，基准位置记为a，已知的利润极限记为L。|f(x)−L|表示输出误差，|x−a|表示参数距离。这里先以已建立的极限关系为前提，再选取小于离零余量的误差。一个利润预测值本身不提供这种数学保证。"
        },
        {
          "type": "p",
          "text": "为了直接观察同一结构，图示使用a=0、x≠0时f(x)=L+4x，并提供L=2、−2、0三种目标。调整δ会改变整个输入窗口；单独改变中心值则检验去心条件的作用。"
        },
        {
          "type": "visual",
          "kind": "sign-window"
        }
      ]
    },
    {
      "id": "statement",
      "title": "Theorem: preservation of a strict threshold",
      "zh": "从直观的余量，写出精确条件",
      "summary": "中心是定义域的聚点；检查的是合法的去心输入。",
      "blocks": [
        {
          "type": "callout",
          "title": "Local threshold preservation",
          "text": "Let $f:A\\to\\mathbb R$, let $a$ be an accumulation point of $A$, and suppose $\\lim_{x\\to a}f(x)=L\\in\\mathbb R$. If $L>k$, then there exists $\\delta>0$ such that $x\\in A$ and $0<|x-a|<\\delta$ imply $f(x)>k$. If $L<k$, the analogous conclusion is $f(x)<k$.",
          "tone": "insight"
        },
        {
          "type": "p",
          "text": "取 k=0 就得到局部保正、保负。L>k 给出严格余量；存在一个 δ 要控制窗口里的全部合法输入；0<|x−a| 把中心本身排除，因此不要求 f(a) 存在，也不要求它与 L 同号。聚点条件保证可以不断在中心附近找到合法异点。"
        }
      ]
    },
    {
      "id": "proof",
      "title": "Discover the tolerance from the gap",
      "zh": "为什么选择 ε=(L−k)/2？",
      "summary": "先找一条不会碰到临界线的误差带，再调用极限定义。",
      "blocks": [
        {
          "type": "p",
          "text": "目标是 f(x)>k。若已知 |f(x)−L|<ε，就能推出 f(x)>L−ε。因此先要求 ε≤L−k，并保持 ε>0。取一半余量 ε=(L−k)/2，既容易验证，也让整个误差带与临界线保留间隔。一半是方便的选择；任何 0<ε≤L−k 都足够。"
        },
        {
          "type": "math",
          "tex": "L-\\varepsilon=\\frac{L+k}{2}>k,\\qquad |f(x)-L|<\\varepsilon\\Longrightarrow f(x)>k."
        },
        {
          "type": "proof",
          "title": "Local lower-bound preservation",
          "given": "Let $\\lim_{x\\to a}f(x)=L$ with $L>k$.",
          "goal": "Show $f(x)>k$ sufficiently near a on the punctured domain.",
          "steps": [
            {
              "title": "Choose a positive output tolerance",
              "body": "Set $\\varepsilon =(L-k)/2>0$. Obtain $r>0$ from the limit definition.",
              "why": "间隔为正才有合法精度，不能在 L=k 时照用。"
            },
            {
              "title": "Read the lower side of the error band",
              "body": "For every legal nearby input, f(x)>$L-\\varepsilon =(L+k)/2>k$.",
              "why": "绝对值误差蕴含双侧比较，当前只需下侧。"
            }
          ],
          "conclusion": "Thus the local strict lower bound holds. Applying the same argument to −f gives the upper-bound version."
        },
        {
          "type": "p",
          "text": "对贯穿例子 f(x)=2+4x（x≠0），取 ε=1。由于 |f(x)−2|=4|x|，选 δ=1/4 就使整个去心窗口内 |f(x)−2|<1，从而 f(x)>1>0。先安排输出误差，再找到足够小的输入窗口。"
        }
      ]
    },
    {
      "id": "scope",
      "title": "What is local, and what may happen at the centre?",
      "zh": "局部、去心、同号：三件事分别检查",
      "summary": "一个中心附近的保证，不能扩展成整个定义域的保证。",
      "blocks": [
        {
          "type": "p",
          "text": "这个模型只给当前基准附近的保证：f(x)=2+4x在x<−1/2时仍为负。若单独规定f(0)=−2，极限仍为2，足够小的去心窗口仍为正，中心本身却为负。讨论包含中心的整个邻域时，需要另外检查中心值；连续性通过f(a)=L把这部分接起来。"
        },
        {
          "type": "pause",
          "question": "极限为2，但 f(0)=−2，会推翻局部保号性吗？",
          "answer": "不会。定理检查的是0<|x|<δ的合法输入，排除了x=0。改变中心单点的值不改变该极限。若讨论包含中心的整个邻域，就必须另外检查中心值。"
        }
      ]
    },
    {
      "id": "zero",
      "title": "A zero limit gives no eventual sign",
      "zh": "任意小幅度仍可保持正、负或反复变号",
      "summary": "不能把非严格目标当成严格间隔。",
      "blocks": [
        {
          "type": "p",
          "text": "x² 在 $x\\to 0$ 时趋零且去心后为正；−x² 趋零且为负；x 趋零却左右异号。三种情况共同说明零极限不能决定附近符号。"
        },
        {
          "type": "p",
          "text": "因此 f(x)>0 在附近成立，也只可推出有限极限 L≥0，不能推出 L>0。严格性在取极限时可能丢失，正间隔才是可传递回局部的资源。"
        }
      ]
    },
    {
      "id": "denominator",
      "title": "A nonzero limit makes division locally safe",
      "zh": "固定下界控制分母倒数",
      "summary": "保证的不只是分母某次不为零。",
      "blocks": [
        {
          "type": "p",
          "text": "若 $g\\to K$≠0，用误差 |K|/2 得 $|g-K|<|K|/2$。反三角不等式给 |g|≥|K|−$|g-K|$>|K|/2>0，所以整个小去心窗口内分母都不为零。"
        },
        {
          "type": "math",
          "tex": "\\left|\\frac1{g(x)}-\\frac1K\\right|=\\frac{|g(x)-K|}{|g(x)||K|}<\\frac{2}{|K|^2}|g(x)-K|."
        },
        {
          "type": "p",
          "text": "这既建立倒数定义域合法性，也把倒数误差变成固定倍数的原误差。只有“g 不等于零”而没有统一正下界，不足以得到这样的固定误差控制。"
        }
      ]
    },
    {
      "id": "reverse",
      "title": "An eventual bound becomes a nonstrict limiting bound",
      "zh": "从局部回到目标时可能贴住界线",
      "summary": "用反向保号构造矛盾。",
      "blocks": [
        {
          "type": "proof",
          "title": "A local lower bound passes to the limit",
          "given": "Assume $f\\to L$ and $f(x)\\ge k$ for all sufficiently near punctured domain points.",
          "goal": "Show $L\\ge k$.",
          "steps": [
            {
              "title": "Assume the target lies below the bound",
              "body": "If $L<k$, upper-threshold preservation gives a small window where $f(x)<k$.",
              "why": "假定极限严格偏到另一边，就得到相反的局部严格要求。"
            },
            {
              "title": "Use a shared input",
              "body": "Intersect this window with the original lower-bound window. Since $a\\in A'$, a legal input exists there and would satisfy $f(x)\\ge k$ and $f(x)<k$, impossible.",
              "why": "共同窗口非空仍需聚点，不能只列两个互相冲突的空条件。"
            }
          ],
          "conclusion": "Thus $L\\ge k$."
        }
      ]
    },
    {
      "id": "transfer",
      "title": "Use the same gap at a different boundary",
      "zh": "把零换成别的临界线，思路仍然成立",
      "summary": "最后用一个变化后的情形，检验是否理解了正余量。",
      "blocks": [
        {
          "type": "pause",
          "question": "若 f(x)→3，能保证附近 f(x)>2.9 吗？若 f(x)→2.9 呢？",
          "answer": "第一种可以。目标与2.9的差为0.1，取ε=0.05，再由极限定义取得δ，就有 f(x)>2.95>2.9。第二种无法保证：例如 f(x)=2.9−|x| 在x→0时趋于2.9，所有去心点却都低于2.9。决定严格保证的是正余量。"
        }
      ]
    }
  ],
  "takeaways": [
    "有限极限与临界线之间的正间隔，可以转化为整个局部去心窗口的严格保证。",
    "极限为零时无法由极限值决定附近符号；中心值、远处行为与局部去心保证须分别检查。"
  ],
  "connections": [
    {
      "id": "order-limits",
      "reason": "局部比较与极限比较互相连接。"
    },
    {
      "id": "limit-algebra",
      "reason": "倒数与商证明依赖分母统一远离零。"
    },
    {
      "id": "epsilon-delta",
      "reason": "用固定正间隔选择精度是典型构造。"
    }
  ]
}
];
