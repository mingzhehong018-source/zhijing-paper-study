import {type DeepLesson,section as s,p,m,callout,table,proof} from './lesson-types';
export const continuousExistenceLessons:DeepLesson[]=[
{
 id:'function-extrema',minutes:25,sourcePages:[62,62],sourceRefs:['Definitions 6.1–6.2 · printed p.62','Teaching expansion: attainment, strict extrema, multiple locations and the lecture interior-point convention'],
 lead:"最高输出出现在哪里，与最高输出能逼近多少不同。函数极值还要求一个真正实现它的输入。",
 sections:[
 {
  "id": "definition",
  "title": "An extremum is attained at an actual domain point",
  "zh": "位置在定义域，值在像集",
  "summary": "最大值不是一个可以悬在域外的上界。",
  "blocks": [
    {
      "type": "p",
      "text": "对 image f(A) 找 maximum 或 minimum，同时指出对应的 $x\\in A$。全局极值比较全部合法输入，局部极值只比较某个邻域，不能混用。"
    },
    {
      "type": "callout",
      "title": "Absolute extrema",
      "text": "For $f:A\\to \\mathbb R$, an absolute maximum is attained at $a\\in A$ if $f(x)\\le f(a)$ for every x∈A. An absolute minimum uses $f(x)\\ge f(a)$. The location is a; the extremal value is $f(a)$.",
      "tone": "insight"
    },
    {
      "type": "p",
      "text": "函数的最大值就是像集 $f(A)$ 的最大元。若 $f(x)=x$ 在 $(0,1)$ 上，则上确界为一，但没有输入能输出一，因而没有最大值。不能把 supremum 自动叫作 maximum。"
    }
  ]
},
 s('local','The lecture requires a full interval for local extrema','当前课程把局部位置限制为内点','与其他教材的相对定义分清。',
 callout('Lecture convention for relative extrema',String.raw`A relative maximum at $a\in A$ means that some $r>0$ satisfies $(a-r,a+r)\subseteq A$ and $f(x)\le f(a)$ for all x∈(a−r,a+r). A relative minimum reverses the inequality.`),
 p(String.raw`很多教材只比较 A∩(a−r,a+r)，允许端点成为相对域内局部极值；讲义 Definition 6.2 更强，要求完整开区间在 A 内。本站在正式课程结论中沿用讲义，并明确区分另一约定。`)),
 s('examples','Global and local comparisons inspect different regions','局部只需一个窗口，全局检查整个域','同一图像可有多个局部位置。',
 p(String.raw`$f(x)=x^2$ 在 R 的零处取全局最小值零，也取局部最小值；没有全局最大值。$f(x)=\sin  x$ 有多个取到一的全局最大位置，也有多个最小位置，极值点不必唯一。`),
 p(String.raw`$f(x)=x^3-3x$ 在 x=−1 附近有局部最大值二，却没有 R 上的全局最大值。无需用导数也可验证：令 x=−1+h，则 $f(x)-2=h^2(h-3)\le 0$ 对 $|h|<1$ 成立；远处输出仍可任意大。`)),
 s('strict','Strict extrema exclude ties with nearby different inputs','是否允许相等，是额外强度','全局极值也可以由多个点共同取得。',
 p(String.raw`严格局部最大要求窗口内 x≠a 时 $f(x)<f(a)$；非严格版本允许相等。常数函数每个内点都是非严格局部最大和最小，却没有严格局部极值。`),
 p(String.raw`严格全局最大保证取得它的位置唯一；非严格全局最大只保证最大值作为实数唯一，不保证位置唯一。要区分“一个数值”与“有多少输入映到这个数值”。`)),
 s('bounds','Bounded image does not by itself provide a maximiser','有限确界与实际见证不同','紧性和连续性会共同填补这一步。',
 table(['Function and domain','Upper bound?','Maximum?'],[['x on (0,1)','Yes, 1','No'],['x on [0,1]','Yes, 1','Yes, at x=1'],['1/(1+x²) on R','Yes, 1','Yes, at x=0'],['x on R','No','No']]),
 p(String.raw`最后第二个例子说明取得最大值不一定需要紧定义域；紧性是后续定理的一条充分条件，不能把它误读成每个具体函数取极值的必要条件。`)),
 s('structure','Transforming values can exchange extrema','增加常数保位置，乘负数换方向','追踪实际比较关系即可证明。',
 p(String.raw`若 f 在 a 处取最大值，则 f+c 也在 a 处取最大值；−f 在 a 处取最小值。正数缩放保留方向，负数缩放反转方向。严格性在非零缩放下也相应保留。`),
 p(String.raw`这些规则不需要连续性，它们直接来自对每个输入的不等式。后续存在性定理才回答“某个极值位置是否一定存在”，不能与这里的定义和条件变换混同。`))
 ],takeaways:['极值必须由定义域实际成员取得。','极值点与极值是输入和输出两个层次。','讲义局部极值要求该点是定义域内点。','有界或存在上确界均不自动保证最大值。'],connections:[{id:'maximum-minimum',reason:'函数极值就是像集的最大最小元。'},{id:'extrema-limits',reason:'全局极值何时可推出讲义的局部极值。'},{id:'weierstrass',reason:'非空紧定义域与连续性保证极值确实取到。'}]
},
{
 id:'extrema-limits',minutes:23,sourcePages:[62,62],sourceRefs:['Proposition 6.3 · printed p.62','Teaching expansion: endpoint counterexample, limit information and local/global distinction'],
 lead:"一个方案在全范围内最优，自然压过附近方案；但它是不是拥有双向邻域，还取决于它是否处在域的内部。",
 sections:[
 s('statement','A global extremum becomes local at an interior point','比较更少输入，但仍要有合法窗口','按讲义约定陈述精确条件。',
 {"type":"p","text":"在允许投入 [0,1] 上，f(x)=x 的最大值在端点 1。这个最优点并不提供域内的双向移动空间，因此不能不检查内点条件就使用内部极值的推理。"},
        {"type":"p","text":"区分全局值比较、局部范围与 interior point。把定理的邻域假设摊开，才能知道何时可以从整体结论进入局部估计或极限讨论。"},
        callout('Global to local',String.raw`If $f:A\to \mathbb R$ attains an absolute maximum or minimum at $a\in int A$, then it attains a relative extremum of the same type at a, in the lecture's full-interval sense.`),
 p(String.raw`全局条件提供全部成员的值比较，内点条件提供一个完整开球包含于 A。两者合起来刚好给局部定义；不能把其中一个默默藏在“显然”里。`)),
 s('proof','Restrict the inequality to an available neighbourhood','先给半径，再取窗口内任意输入','最大与最小分别只改方向。',
 proof('From a global maximum to a relative maximum',String.raw`Let $a\in int A$ and assume $f(x)\le f(a)$ for all x∈A.`,String.raw`Verify the lecture definition of a relative maximum.`,[
 {title:'Use the interior hypothesis',body:String.raw`Choose $r>0$ with $(a-r,a+r)\subseteq A$.`,why:'局部定义要求完整窗口，不只是与定义域的交。'},
 {title:'Restrict the global comparison',body:String.raw`Every x in this interval belongs to A, so the global hypothesis gives $f(x)\le f(a)$.`,why:'全称比较对一个更小的输入范围仍成立。'},
 {title:'Identify the result',body:String.raw`The positive radius and all the required inequalities establish a relative maximum. Reversing the inequalities proves the minimum case.`,why:'两个定义条件均已验证，而非仅看到图形像局部峰。'}
 ],String.raw`The proposition holds for both types of extrema.`)),
 s('endpoint','A boundary maximiser may not be local in this course','端点最大值不会自动变成内点','换教材约定时答案可能不同。',
 p(String.raw`$f(x)=x$ 在 A=$[0,1]$ 的一处取全局最大值，但一不是 A 在 R 中的内点，没有以一为中心的完整正半径区间包含于 A。按讲义定义，它不是 relative maximum。`),
 p(String.raw`若改用相对域内的局部定义，一又会成为局部最大值。这不是数学矛盾，而是两个定义约定不同；作答与网站讲解需先注明采用哪一种。`)),
 s('converse','A local extremum need not dominate distant values','局部窗口允许隐藏远处更高位置','反例可由精确差式验证。',
 p(String.raw`对 $f(x)=x^3-3x$，x=−1 是局部最大位置，因为 $f(-1+h)-f(-1)=h^2(h-3)\le 0$ 在 $|h|<1$ 成立；但 $f(x)$ 在正无穷趋正无穷，故它不是全局最大位置。`),
 p(String.raw`局部与全局的差别就在比较范围。即使局部极值严格，远处仍可能出现更大值；严格性不会自动扩展窗口。`)),
 s('limits','A local bound constrains a finite limit without forcing continuity','局部最大与附近趋近是不同性质','中心高于附近极限也可能是一个峰。',
 p(String.raw`若 a 为内点、f 在 a 局部最大，且有限极限 $L=\lim_{x\to a}f(x)$ 存在，则附近 $f(x)\le f(a)$ 给 L≤$f(a)$。要得到相等，还需连续性。`),
 p(String.raw`例如 $f(0)=1$、$f(x)=0$ 对 x≠0，零是严格全局最大位置，但零处极限为零，函数不连续。极值定义本身不附送连续性。`)),
 s('scope','Existence, location and regularity are separate tasks','先判断结论在谈哪一层','后续定理才添加整体结构。',
 p(String.raw`本命题是条件传递：已知极值存在，并且位置是内点，才推出局部性质。它没有证明任何函数一定有极值，也没有证明内点一定能成为极值点。`),
 p(String.raw`极值定理会用非空紧性和连续性保证全局最大最小；至于这些位置是否在内部，还需分析函数本身。端点取得极值在闭区间上十分常见。`))
 ],takeaways:['全局到局部需结合讲义要求的内点条件。','端点极值与相对域内局部极值要分清约定。','局部极值不能反推全局极值。','极值不自动意味着连续，有限极限只能继承非严格界。'],connections:[{id:'function-extrema',reason:'命题逐条使用全局与局部定义。'},{id:'interior-point',reason:'内点提供完整局部窗口。'},{id:'order-limits',reason:'局部极值不等式可约束已存在的有限极限。'}]
},
{
 id:'continuous-bounded',minutes:30,sourcePages:[62,62],sourceRefs:['Lemma 6.4 and Remark 6.5 · printed p.62','Correction: recursive selection explicitly forces distinct points and growing magnitudes','Teaching expansion: one argument handles upper and lower unboundedness'],
 lead:"每个位置附近都能控制住数值，为什么整个范围仍可能失控？把“每处各有一个界”变成“全域共用一个界”，还需要紧性。",
 sections:[
 {
  "id": "statement",
  "title": "Local control does not automatically become global control",
  "zh": "没有跳变，不代表存在共同天花板",
  "summary": "连续性管附近，紧性负责把局部信息组织起来。",
  "blocks": [
    {
      "type": "p",
      "text": "f(x)=1/x在(0,1]的每个合法位置都连续，每个位置附近也都有自己的有限输出界；可输入不断靠近被排除的零，输出仍能超过任意有限数。每处可控，并没有给出同一个全域常数。"
    },
    {
      "type": "p",
      "text": "在紧集上，情况改变：若仍存在越来越大的输出，就能选出对应输入，再从紧性中找到一个留在域内的聚集位置；连续性却要求该位置附近输出有限且稳定，两份保证直接冲突。"
    },
    {
      "type": "p",
      "text": "因此结论是存在一个M同时控制所有x∈K，而不仅是每点各找一个Mₓ。下面会把选点、聚集和局部界三步接起来，也分别展示撤去紧性或连续性后哪里会断。"
    },
    {
      "type": "callout",
      "title": "Boundedness theorem",
      "text": "If $K\\subseteq \\mathbb R$ is compact and $f:K\\to \\mathbb R$ is continuous, then there exists $M>0$ with |$f(x)$|≤M for every $x\\in K$. If K is empty, the conclusion holds vacuously.",
      "tone": "insight"
    }
  ]
},
 s('local','Continuity already gives a local bound at every member','把输出误差固定为一','局部半径可以随中心变化。',
 p(String.raw`在 $y\in K$ 处，连续性给 $r_y$>0，使 $x\in K$、|x−y|<$r_y$ 时 |$f(x)$−$f(y)$|<1。于是 |$f(x)$|<|$f(y)$|+1，得到当前窗口的固定界。`),
 p(String.raw`这还没有全局界：不同 y 的界与半径可能不同。不能直接对无限多个 |$f(y)$|+1 写 max，那个最大值恰是尚未证明的东西。`)),
 s('proof','Unbounded outputs contradict a compact cluster point','选点时同时保证互异与增长','不能只写每次大于 n 就声称点互异。',
 proof('Compactness turns local boundedness into a global bound',String.raw`Assume K is nonempty, compact, and f continuous. Suppose |f| is unbounded. Use the course's usual recursive choice background.`,String.raw`Derive a contradiction.`,[
 {title:'Choose distinct growing outputs',body:String.raw`Choose x₁∈K with |$f(x_1)$|>1. After x₁,…,$x_n$, choose $x_{n+1}$∈K with |$f(x_{n+1})$|>max{n+1,|$f(x_1)$|+1,…,|$f(x_n)$|+1}. Such a point exists by unboundedness and is new.`,why:'超过已有全部输出确保不重复选同一点，并保留随指标增长的下界。'},
 {title:'Use the compactness criterion',body:String.raw`$C=\{x_n:n\in \mathbb N\}$ is an infinite subset of K, so it has a limit point $y\in K$. Continuity at y gives $r>0$ with $|f(x)|<B$=|$f(y)$|+1 for $x\in K$∩$B_r(y)$.`,why:'聚点必须留在 K 内，才可以使用 f 在该点的连续性。'},
 {title:'Find a late point in that window',body:String.raw`The ball contains infinitely many distinct members of C. Remove the finitely many $x_n$ with $n\le B$; a remaining member $x_m$ has $m>B$ and $|f(x_m)|>m>B$, contradicting its local bound.`,why:'无限局部成员给出大指标，不只是一个无法保证输出很大的早期点。'}
 ],String.raw`Thus |f| is bounded on K, controlling both signs at once.`)),
 s('compactness','Neither mere boundedness nor mere closedness suffices','紧性的两个部分不能随便删去','全域与局部连续也要区分。',
 table(['Continuous function','Domain defect','Result'],[['1/x on (0,1]','Bounded but not closed','Unbounded near omitted 0'],['x on R','Closed but not bounded','Unbounded on the tails'],['x on (0,1)','Not compact','Still bounded: compactness is sufficient, not necessary']]),
 p(String.raw`这些例子指出定理为何不能推广到任意域，也提醒“某函数有界”不能反推其定义域紧。结论针对所有连续函数的统一保障，与某个函数碰巧有界不同。`)),
 s('continuity','A compact domain cannot save an arbitrary function','连续性负责聚集位置的局部控制','去掉它可以直接制造爆发。',
 p(String.raw`在 K=$[0,1]$ 上令 $f(0)=0$、$f(x)=1/x$ 对 x>0。K 紧，但 f 在零不连续，而且输出无界。补一个有限中心值不会改变靠近零时的增长。`),
 p(String.raw`证明中唯一使用连续性的地方，是聚点 y 的局部界。如果该位置不连续，矛盾链便断开；不是紧性本身直接限制了任意函数的数值。`)),
 s('next','An image bound prepares the supremum argument','先得到有限边界，再证明边界被取到','每个定理的职责独立。',
 p(String.raw`当 K 非空，$f(K)$ 非空且有界，因此实数完备性给它上、下确界。仍可能只是未达到的边界；极值定理会借助辅助连续函数排除这种遗漏。`),
 p(String.raw`这条证明不需要提前调用数列 BW 或“连续像紧”定理，避免用尚未建立的等价结果循环支撑。集合版紧性刻画与点处连续性已经足够。`))
 ],takeaways:['紧集上连续函数有一个全域共同界。','证明选点必须强制互异，并把大指标带入聚点窗口。','绝对值统一处理正负无界。','有界只是极值存在证明的第一步。'],connections:[{id:'compact-characterisation',reason:'无限子集在紧域内留下聚点。'},{id:'continuity',reason:'聚点处连续性提供局部固定界。'},{id:'weierstrass',reason:'像集有界之后才能讨论确界及其取得。'}]
},
{
 id:'weierstrass',minutes:30,sourcePages:[62,63],sourceRefs:['Theorem 6.6 · printed pp.62–63','Correction: nonempty domain is required for attained extrema','Teaching expansion: positive reciprocal contradiction and minimum via −f'],
 lead:"已经把所有方案限制在一个封闭、有限的范围里，为什么还可能没有最佳方案？极值存在，还需要评分规则把逼近的结果接住。",
 sections:[
 {
  "id": "statement",
  "title": "Let the best candidate fail, then repair the rule",
  "zh": "同一个候选范围，只改终点取值",
  "summary": "先看到没有最大值，再问是哪条保证缺失。",
  "blocks": [
    {
      "type": "p",
      "text": "在归一化定价模型中，价格p可取[0,1]内任何实数，收入通常等于p，唯独p=1时收入掉到0。先选择一个看似最好的价格，看看它能否被另一个合法价格超过。再试“接上终点”，观察究竟修复了什么。"
    },
    {
      "type": "visual",
      "kind": "extremum-repair"
    },
    {
      "type": "p",
      "text": "接上终点时，候选域K没有改变，变的是评分规则在1处的连续性；再删去终点时，连续性仍保留，K却不再紧。图中的两种失败分别指出：留下极限位置，与把输出接到那里，是不同的任务。"
    },
    {
      "type": "callout",
      "title": "Extreme value theorem",
      "text": "Let $K\\subseteq \\mathbb R$ be nonempty and compact, and let $f:K\\to \\mathbb R$ be continuous. There exist $x_{\\mathrm{min}}$,$x_{\\mathrm{max}}\\in K$ such that $f(x_{\\mathrm{min}})\\le f(x)\\le f(x_{\\mathrm{max}})$ for every $x\\in K$.",
      "tone": "insight"
    },
    {
      "type": "p",
      "text": "因此紧性与连续性一起把“可以逼近的上确界”变成“某个合法输入真正取得的最大值”。接下来的证明要解释这一升级：先拿到有限上确界，再排除它被所有方案错过的可能。"
    }
  ]
},
 {
  "id": "boundary",
  "title": "First obtain a finite supremum of the image",
  "zh": "有界性与完备性分别承担一步",
  "summary": "上确界存在不等于已经取到。",
  "blocks": [
    {
      "type": "p",
      "text": "先别急着寻找最优输入。连续函数在紧域上有界，先给收益一个有限上确界α。剩下的核心问题是：如果每个方案都还差一点，能否让“差一点”的倒数变得任意大，从而与紧域上的连续有界性冲突？下面的辅助函数正由这个问题产生。"
    },
    {
      "type": "p",
      "text": "前篇有界性定理使 $S=f(K)$ 有界；非空 K 使 S 非空。完备性给 $\\alpha =\\sup  S$∈R，且所有 $f(x)\\le \\alpha $。目标是找到 $x_{\\mathrm{max}}\\in K$，使 $f(x_{\\mathrm{max}})$=α。"
    },
    {
      "type": "p",
      "text": "若只停在 α 存在，仍会把 $f(x)=x$、K=$(0,1)$ 的未达上界情况混入。接下来的反证专门排除未达情况，必须再次使用紧性与连续性。"
    }
  ]
},
 s('proof','A missing supremum makes a continuous reciprocal blow up','分母正且非零，辅助函数才合法','确界逼近给它任意大的实际值。',
 proof('The supremum is attained',String.raw`Let $\alpha =\sup  f(K)$, where K is nonempty compact and f continuous.`,String.raw`Show $f(x)$=α for some $x\in K$.`,[
 {title:'Assume the supremum is always missed',body:String.raw`Suppose $f(x)\ne \alpha $ for all $x\in K$. Since $f(x)\le \alpha $, every denominator α−$f(x)$ is strictly positive. Define $g(x)=1/[\alpha -f(x)]$.`,why:'先由上界与未取到共同推出严格正分母，不能只凭不等号猜合法性。'},
 {title:'Apply continuous boundedness to the auxiliary function',body:String.raw`By continuity algebra g is continuous on K, so some $M>0$ bounds |$g(x)$| on all of K.`,why:'紧性用于这个新函数，不是未经证明断言它应当有界。'},
 {title:'Use the supremum approximation',body:String.raw`Choose $x\in K$ with α−1/(M+1)<$f(x)\le \alpha $. The strict-missing assumption gives $0<\alpha -f(x)<1/(M+1)$, so $g(x)>M+1>M$, a contradiction.`,why:'给出明确精度，把接近上确界的成员变成超过共同界的输出。'}
 ],String.raw`The missing-supremum assumption is false, so a maximum is attained.`)),
 s('minimum','Apply the established maximum result to −f','不必省略最小值的逻辑','变号交换像集上下方向。',
 proof('The minimum is attained as well',String.raw`The function −f is continuous on the same nonempty compact K.`,String.raw`Find $x_{\mathrm{min}}$ attaining min $f(K)$.`,[
 {title:'Use the maximum theorem just proved',body:String.raw`There exists $x_{\mathrm{min}}\in K$ with −$f(x)$≤−$f(x_{\mathrm{min}})$ for every $x\in K$.`,why:'最大值结论可用于任何连续实函数，包括变号函数。'},
 {title:'Reverse the inequalities',body:String.raw`Multiplying by −1 gives $f(x)$≥$f(x_{\mathrm{min}})$ for every $x\in K$.`,why:'负数乘法反转方向，恰好得到最小值定义。'}
 ],String.raw`Thus both global extrema are attained.`)),
 {
  "id": "hypotheses",
  "title": "Every hypothesis prevents a specific failure",
  "zh": "用实际函数说明各处断点",
  "summary": "紧性不是取到极值的必要条件。",
  "blocks": [
    {
      "type": "table",
      "headers": [
        "Removed hypothesis",
        "Example",
        "Failure"
      ],
      "rows": [
        [
          "Closedness within compactness",
          "x on (0,1)",
          "Neither endpoint value attained"
        ],
        [
          "Boundedness within compactness",
          "x on R",
          "No finite global bounds"
        ],
        [
          "Continuity",
          "f(x)=x for x<1, f(1)=0 on [0,1]",
          "Supremum 1 not attained"
        ],
        [
          "Nonemptiness",
          "Empty domain",
          "No extremising member"
        ]
      ]
    },
    {
      "type": "p",
      "text": "这些反例排除的是删去条件后的普遍保证，不是具体对象取得极值的所有可能。例如 $1/(1+x^2)$ 在非紧域 R 上仍取得最大值1；在[0,1]上只让f(0)=1、其余取0，函数虽不连续，也取得最大值1。紧与连续提供一套充分结构，不能反推每个成功案例都具有它们。"
    }
  ]
},
 {
  "id": "comparison",
  "title": "Extrema and intermediate values rely on different structures",
  "zh": "紧性保留最高最低，区间性防止中间缺失",
  "summary": "两者不相互替代。",
  "blocks": [
    {
      "type": "p",
      "text": "在有限紧集 $\\{0,1\\}$ 上，$f(x)=x$ 连续且有最大最小值，却没有输出 1/2。极值定理没有承诺像集是一段完整区间；要获得中间值，需要定义域的区间或连通结构。"
    },
    {
      "type": "p",
      "text": "连续函数在闭区间上的像因此既有达到的端点，又不漏掉它们之间的值，最终形成闭区间。这是极值与介值两个独立结论结合后的结果。"
    },
    {
      "type": "p",
      "text": "再明确改一份连续模型：令销量为1−p，收入为r(p)=p(1−p)，p∈[0,1]。这里销量关系是假设，不是从真实市场推出。由于r(p)=1/4−(p−1/2)²，最大值1/4确在p=1/2取得。这个计算找出具体最优点；极值定理则在不知道公式解时先保证存在。"
    }
  ]
}
 ],takeaways:[
  "紧域保住候选位置，连续性把函数值接到那里；非空、紧、连续共同保证极值实际取得。",
  "像集有界与确界存在只是证明第一阶段。",
  "未达确界会制造无界连续倒数，违反紧域有界性。",
  "最小值可通过 −f 的最大值完整推出。"
],connections:[{id:'continuous-bounded',reason:'原函数与辅助倒数都使用紧域上的有界性。'},{id:'supremum',reason:'逼近性质为倒数制造任意大值。'},{id:'intermediate-value',reason:'区间结构进一步保证像不漏掉中间值。'}]
},
{
 id:'bolzano',minutes:31,sourcePages:[63,64],sourceRefs:['Theorem 6.7 · printed pp.63–64','Teaching expansion: explicit endpoint exclusion and perturbations kept inside [a,b]'],
 lead:"还不会解一个方程，能不能先确定它的解已经被关在某段区间里？异号加连续性，让“必有答案”先于“算出答案”成立。",
 sections:[
 {
  "id": "statement",
  "title": "You can locate a root before knowing how to solve it",
  "zh": "两端各站一边，中途能不能绕开零？",
  "summary": "符号负责夹持，连续性排除直接跳过。",
  "blocks": [
    {
      "type": "p",
      "text": "例如f(x)=x³−x−1，在1处为−1，在2处为5。你还没给出精确根，却已经知道至少有一个c∈(1,2)满足f(c)=0，因为多项式连续，不能从负侧跳到正侧而完全避开零。"
    },
    {
      "type": "math",
      "tex": "f(1)=-1<0<5=f(2),\\qquad\\exists c\\in(1,2):\\ f(c)=0."
    },
    {
      "type": "p",
      "text": "这里既没声称根唯一，也没给出小数近似。若撤去连续性，阶梯函数可以直接从−1跳到1；若只见到同号，也不能据此排除零点。下面用负值输入集合的上确界，严谨构造那个无法跳过的位置。"
    },
    {
      "type": "callout",
      "title": "Bolzano zero theorem",
      "text": "Let $a<b$ and f:[a,b]→R be continuous. If $f(a)f(b)<0$, then there exists $c\\in (a,b)$ with $f(c)=0$.",
      "tone": "insight"
    }
  ]
},
 s('construction','Take the boundary of the negative-input set','集合由输入组成，不是负函数值组成','从一侧符号约定开始，避免分支重复。',
 p(String.raw`先设 $f(a)<0<f(b)$，反向情况对 −f 使用同一论证。令 $S=\{x\in [a,b]:f(x)<0\}$。因 $a\in S$，S 非空；因 $S\subseteq [a,b]$，它有上界。令 $\alpha =\sup  S$。`),
 p(String.raw`α 是输入位置。不能写 α=sup{$f(x)$:$f(x)$<0} 后又直接求 $f(\alpha )$ 来声称相同构造，那是另一个集合，失去了零点所在区间的控制。`)),
 s('interior','Continuity keeps the boundary away from both endpoints','左端仍有负成员，右端留出正区域','要具体得到 a<α<b。',
 p(String.raw`连续与 $f(a)<0$ 给 $r>0$，使 [a,b] 内距 a 小于 r 的点为负。取 $h=\min \{r,b-a\}/2>0$，则 a+h∈S，故 $\alpha \ge a+h>a$。`),
 p(String.raw`同理右端连续给 $s>0$，使靠近 b 的域内点均为正。取 $k=\min \{s,b-a\}/2>0$，则 [b−k,b] 都为正，S 的每个成员小于 b−k，所以 $\alpha \le b-k<b$。两个边界都有严格余量。`)),
 s('proof','Both nonzero signs contradict the supremum boundary','向右扰动须留在原定义域','向左矛盾要真正调用确界逼近。',
 proof('The negative-set boundary has value zero',String.raw`Let $\alpha =\sup  S$ with $a<\alpha <b$, where $S=\{x\in [a,b]:f(x)<0\}$.`,String.raw`Show $f(\alpha )=0$.`,[
 {title:'Exclude a negative value at α',body:String.raw`If $f(\alpha )<0$, continuity supplies $r>0$ with negative values on the local domain window. Put $h=\min \{r,b-\alpha \}/2>0$. Then $\alpha +h\in S$ but $\alpha +h>\alpha $, contradicting the upper bound.`,why:'扰动半径同时考虑连续窗口与右端边界，避免跑出定义域。'},
 {title:'Exclude a positive value at α',body:String.raw`If $f(\alpha )>0$, choose $r>0$ with positive values near α. Let $\eta =\min \{r,\alpha -a\}/2$. Supremum approximation gives $x\in S$ with $\alpha -\eta <x\le \alpha $. Then $|x-\alpha |<r$, so $f(x)$>0, contrary to $x\in S$.`,why:'不能只选 α−η 就默认它属于 S；确界性质负责提供真正的负值成员。'},
 {title:'Use trichotomy',body:String.raw`Neither strict sign is possible, hence $f(\alpha )=0$. For opposite endpoint orientation apply the argument to −f, whose zeros are the same.`,why:'排除两类后才得到等于零，反向符号也已覆盖。'}
 ],String.raw`An interior zero exists.`)),
 s('boundaries','The hypotheses cannot be replaced by a drawing','跳跃可以跨过零，开端点可以漏掉零','有零点也不反推端点异号。',
 p(String.raw`在 $[-1,1]$ 上取 $f(x)$=−1 对 x<0，$f(x)=1$ 对 x≥0，端点异号却没有零点，因为不连续。函数 x 在 $(0,1]$ 内连续却没有零点，说明遗漏边界也可能失去所需位置。`),
 p(String.raw`$f(x)=x^2$ 在 $[-1,1]$ 有零点零，端点却同为正。定理给充分条件，不是零点存在的必要条件；偶重接触也可产生零点。`)),
 s('bisection','The theorem justifies a bracket but not a unique root','二分保留异号，区间套保留候选','数值方法与存在证明相互呼应。',
 p(String.raw`若每次在异号端点间取中点，遇到零即停止，否则保留仍异号的闭半区间；长度趋零，连续性使唯一公共输入的函数值为零。若原函数有多个零点，选择路径只会保留其中一个。`),
 p(String.raw`若 f 严格单调，则两个不同零点会违反严格次序，因此结合本定理才得到唯一性。存在与唯一性仍是两条不同论证。`))
 ],takeaways:['闭区间连续与严格异号保证内部至少一个零点。','负值输入集合的上确界是关键构造。','两端排除与扰动合法性都要明确。','异号是充分条件，唯一性需要另加条件。'],connections:[{id:'supremum',reason:'分界位置由最小上界构造。'},{id:'sign-preservation',reason:'非零连续值在邻域保留符号。'},{id:'intermediate-value',reason:'任意目标可平移成零点问题。'}]
},
{
 id:'odd-polynomial',minutes:24,sourcePages:[64,64],sourceRefs:['Corollary 6.8 · printed p.64','Teaching expansion: explicit leading-term bounds and root existence versus formula'],
 lead:"五次方程的根可能很难算，但只要实际次数是奇数，实数解就躲不掉。为什么存在性可以比求解轻松得多？",
 sections:[
 {
  "id": "statement",
  "title": "A hard-to-compute root may be easy to prove exists",
  "zh": "先问有没有，再问在哪、多少、怎么算",
  "summary": "最高次项控制两端，连续性连接中间。",
  "blocks": [
    {
      "type": "p",
      "text": "看p(x)=x⁵−3x+1。单凭外形未必猜得出根，但p(−2)=−25，p(2)=27，已经构成有限异号区间。更一般地，任何实系数奇次多项式，最高次项都会让足够远的两端符号相反。"
    },
    {
      "type": "p",
      "text": "较低次项也许在近处扭出许多弯，却无法在无穷远处压过固定的最高次项。因此先用尾部估计找到有限端点，再交给Bolzano定理，就能保证至少一个实根。"
    },
    {
      "type": "p",
      "text": "“至少一个”不是“恰好一个”，奇次也不要求每个系数为正。下面把最高次项的支配变成精确比值估计，并对比偶次为何没有同样的普遍保证。"
    },
    {
      "type": "callout",
      "title": "Odd-degree root theorem",
      "text": "Let $p(x)$=$a_dx$^d+⋯+a₀ with real coefficients, $a_d\\ne 0$ and d a positive odd integer. There exists c∈R with $p(c)=0$.",
      "tone": "insight"
    }
  ]
},
 s('leading-term','Factor out the highest power','剩余低阶项在两尾都趋零','符号由固定非零首项控制。',
 m(String.raw`p(x)=x^d\left(a_d+\sum_{k=0}^{d-1}\frac{a_k}{x^{d-k}}\right)\quad(x\ne0).`),
 p(String.raw`括号在 |x|→∞ 时趋于 $a_d$。因为 $a_d\ne 0$，足够远时它与 $a_d$ 同号，且绝对值至少 |$a_d$|/2。奇次幂 xᵈ 则在正负两尾有相反符号。`)),
 s('proof','Turn opposite tails into a finite bracket','极限给阈值，阈值给实际端点','Bolzano 仍应用于有限闭区间。',
 proof('Existence of a real root for odd degree',String.raw`Let p have positive odd degree d and nonzero leading coefficient $a_d$.`,String.raw`Find c∈R with $p(c)=0$.`,[
 {title:'Choose a shared tail threshold',body:String.raw`There exists $R>0$ such that for $|x|>R$ the bracket $p(x)/x^d$ has the sign of $a_d$.`,why:'首项的非零间隔使尾部符号稳定。'},
 {title:'Take two actual inputs',body:String.raw`Set $A=-(R+1)$, $B=R+1$. Since d is odd, $A^d<0<B^d$, so $p(A)p(B)<0$. This works for either sign of $a_d$.`,why:'不把正负无穷当成闭区间端点，而是构造有限异号端点。'},
 {title:'Apply continuity and Bolzano',body:String.raw`Polynomials are continuous on R, hence on [A,B]. The zero theorem gives c∈(A,B) with $p(c)=0$.`,why:'逐项核对闭区间、连续与严格异号。'}
 ],String.raw`Every odd-degree real polynomial has at least one real zero.`)),
 s('parity','Even degree gives no universal existence conclusion','同号远端仍可能有内部零点','不要把不适用误读成一定没有根。',
 p(String.raw`$x^2+1$ 没有实根，而 $x^2-1$ 有两个实根，$x^2$ 有一个不同实根零。偶次首项让两尾同号，因而这条普遍保证失效；具体是否有根仍需分析。`),
 p(String.raw`奇次多项式也可能有多个实根：$x^3-x$ 在 −1、0、1 都为零。定理没有把“至少一个”升级成“恰好一个”。`)),
 s('uniqueness','Strict monotonicity can add a unique-root conclusion','不是奇次本身保证唯一','用两点比较即可排除第二个。',
 p(String.raw`例如 $x^3+x$ 严格递增：对 $x<y$，y³−x³≥0 且 y−x>0，因此 $p(y)$−$p(x)$>0。结合本定理，它有且只有一个实根，而 $p(0)$=0 给出根的位置。`),
 p(String.raw`$x^3-x$ 没有全局严格递增性，因此不享有这项唯一保证。需要单独验证单调，不能从图形看似向上就略去中间回转。`)),
 s('meaning','Existence is useful even without a solution formula','连续性提供结构性的保障','抽象定理不等于数值答案。',
 p(String.raw`高次方程可能没有方便的闭式表达，本定理仍能保证至少有实解，再配合异号区间进行数值逼近。存在、定位、唯一、显式求值是不同任务。`),
 p(String.raw`这条论证同时展示极限如何帮助有限问题：先研究远处的稳定结构，取两个可用端点，再让连续性把它们之间必须发生的事落实出来。`))
 ],takeaways:['实际次数为正奇数、系数实且首项非零时必有实根。','最高次项控制尾部符号，有限端点承接零点定理。','偶次可能有根也可能无根。','奇次不保证唯一，严格单调可另加唯一性。'],connections:[{id:'limits-at-infinity',reason:'尾部首项比较提供相反符号。'},{id:'bolzano',reason:'有限异号端点间存在零点。'},{id:'monotonicity',reason:'额外严格单调性可保证根唯一。'}]
},
{
  "id": "intermediate-value",
  "minutes": 28,
  "sourcePages": [
    64,
    65
  ],
  "sourceRefs": [
    "Corollary 6.9 · printed pp.64–65",
    "Correction: order extremising inputs before applying the zero theorem",
    "Teaching expansion: interval image and non-uniqueness",
    "Teaching expansion: two continuous mountain journeys, synchronized clock parameter; additional complete IVT application proof"
  ],
  "lead": "同样8点出发、10点结束，昨天上山，今天下山。只要高度连续变化，即使速度完全不同，两天也必有一个钟点恰好处在同一高度。这个没有测过的重合，为什么躲不开？",
  "sections": [
    {
      "id": "statement",
      "title": "Two days, one matching height",
      "zh": "同一个钟点、同一个高度，为什么躲不开？",
      "summary": "把跨越两天的比较，变成同一时间区间上的连续函数。",
      "blocks": [
        {
          "type": "p",
          "text": "设想你昨天8点从山脚出发，10点到达山顶；今天同样8点从山顶出发，10点回到山脚。途中可以停留，也可以折返，只要求高度随时间连续变化。是否必有一个钟点，比如9点17分，在两天都对应同一个高度？"
        },
        {
          "type": "p",
          "text": "现在把两段录像放在一起，从8点同步播放：开头，昨天的你在山脚，今天的你在山顶；结尾，两人的上下关系刚好交换。要交换这份高低次序，它们之间的高度差就必须经过零。"
        },
        {
          "type": "math",
          "tex": "d(t)=h_{\\mathrm{up}}(t)-h_{\\mathrm{down}}(t),\\qquad d(0)=-H<0,\\quad d(1)=H>0."
        },
        {
          "type": "p",
          "text": "这里把8点到10点归一化为t∈[0,1]，山脚高度设为0，山顶为H>0。d连续，因为两条高度函数连续。异号定理保证某个c满足d(c)=0，也就是同一钟点的两段录像显示同一高度。无需事先知道速度，更不需要速度相同。"
        },
        {
          "type": "p",
          "text": "“高度差达到0”只是一般问题“连续函数达到中间目标y”的一个特例。把任意目标减掉，就都能转成零点问题："
        },
        {
          "type": "callout",
          "title": "Intermediate value theorem",
          "text": "Let f be continuous on an interval I. If u,v∈I and y lies between $f(u)$ and $f(v)$, then there exists c between u and v with $f(c)=y$. Endpoints are allowed when y equals an endpoint value.",
          "tone": "insight"
        }
      ]
    },
    {
      "id": "proof",
      "title": "Shift the desired value to zero",
      "zh": "目标值 y 是常数，不是新的输入",
      "summary": "先处理等号，再应用严格异号结论。",
      "blocks": [
        {
          "type": "proof",
          "title": "Intermediate values from Bolzano",
          "given": "Let f be continuous on I and let y lie between $f(u)$,$f(v)$.",
          "goal": "Find c∈[min{u,v},max{u,v}] with $f(c)=y$.",
          "steps": [
            {
              "title": "Handle attained endpoint targets",
              "body": "If $y=f(u)$ or $y=f(v)$, choose the corresponding input. If $f(u)=f(v)$, this already covers every allowed target.",
              "why": "等号不满足严格异号前提，但已有直接见证。"
            },
            {
              "title": "Form a legal closed subinterval",
              "body": "Otherwise define $a=\\min \\{u,v\\}$, $b=\\max \\{u,v\\}$. Then $a<b$ and $[a,b]\\subseteq I$ because I is an interval. Set $g(x)=f(x)-y$.",
              "why": "极值输入或给定输入不必按函数值顺序排列，必须先排序实际位置。"
            },
            {
              "title": "Check opposite signs and continuity",
              "body": "The function g is continuous on [a,b], and $g(a)g(b)<0$ because y is strictly between the endpoint values. Bolzano gives $c\\in (a,b)$ with $g(c)$=0.",
              "why": "平移后的零点就是原函数达到目标 y。"
            }
          ],
          "conclusion": "Thus $f(c)=y$ for an input between u and v."
        }
      ]
    },
    {
      "id": "closed-image",
      "title": "On a closed bounded interval, the image is [m,M]",
      "zh": "极值定理给端点，介值定理补满中间",
      "summary": "两项整体结构共同工作。",
      "blocks": [
        {
          "type": "p",
          "text": "若 f:[a,b]→R 连续且 $a\\le b$，极值定理给 m=min $f([a,b])$、M=max $f([a,b])$，并有取得它们的输入 $x_m$、$x_M$。对 y∈[m,M]，前面的两点版本给输出 y，所以像恰为 [m,M]。"
        },
        {
          "type": "p",
          "text": "即使 $x_m$>$x_M$，也只需在 [min{$x_m$,$x_M$},max{$x_m$,$x_M$}] 上应用证明。不能照函数值的大小把输入默认排成 $x_m$<$x_M$。a=b 的单点情况直接成立。"
        }
      ]
    },
    {
      "id": "nonunique",
      "title": "Intermediate targets may have several preimages",
      "zh": "存在不等于函数可逆",
      "summary": "单调性是另一项结构。",
      "blocks": [
        {
          "type": "p",
          "text": "$f(x)=x^2$ 在 $[-1,1]$ 的像为 $[0,1]$，每个 y∈$(0,1]$ 有两个输入 ±sqrt(y)。它连续并有介值性质，却不是这个域上的单射。"
        },
        {
          "type": "p",
          "text": "反过来，仅有介值性质也不足以保证连续，连续性是本定理的充分前提而非该性质的等价定义。这里不使用“一笔画”图像替代正式 ε–δ 定义。"
        }
      ]
    },
    {
      "id": "domain",
      "title": "A disconnected domain can omit whole bands of outputs",
      "zh": "定义域的区间条件不可隐藏",
      "summary": "每个分块连续不足以跨越间隙。",
      "blocks": [
        {
          "type": "p",
          "text": "在 A=$\\{0,1\\}$ 上 $f(x)=x$ 连续，却没有输出 1/2。每个点在 A 中孤立，连续性成立；失败的是两输入之间的整段区间不在定义域内。"
        },
        {
          "type": "p",
          "text": "更一般，连续函数把连通集映成连通集。在 R 中非空连通集就是区间，因此介值定理是这种结构保持的具体表达。正式证明也可用目标值两侧开集拉回，形成假定的定义域分离。"
        }
      ]
    },
    {
      "id": "application",
      "title": "Write the two-journey argument precisely",
      "zh": "把直觉中的交换，落实成可验证的存在证明",
      "summary": "归一化同一钟点，检查端点异号，再恢复原问题。",
      "blocks": [
        {
          "type": "proof",
          "title": "A matching height at the same clock time",
          "given": "Let $H>0$ and let $u,v:[0,1]\\to\\mathbb R$ be continuous, with $u(0)=0$, $u(1)=H$, $v(0)=H$, and $v(1)=0$.",
          "goal": "Find $c\\in(0,1)$ such that $u(c)=v(c)$.",
          "steps": [
            {
              "title": "Compare values at the same time",
              "body": "Define $d(t)=u(t)-v(t)$. The difference rule makes $d$ continuous on $[0,1]$.",
              "why": "两天要比较同一钟点，因此使用同一个参数t，而不是分别寻找任意两个高度相同的时刻。"
            },
            {
              "title": "Check the endpoint gap",
              "body": "We have $d(0)=-H<0$ and $d(1)=H>0$. Thus $0$ lies strictly between the endpoint values.",
              "why": "起点与终点的高低关系交换，给出精确的异号前提。"
            },
            {
              "title": "Apply the existence theorem",
              "body": "The intermediate value theorem gives $c\\in(0,1)$ with $d(c)=0$, hence $u(c)=v(c)$.",
              "why": "得到的是存在某个共同钟点，不是从录像里猜中一个钟点，也不要求唯一。"
            }
          ],
          "conclusion": "At the same normalized clock time $c$, the two journeys have the same height."
        },
        {
          "type": "p",
          "text": "结论不要求两天严格单调，也不保证只发生一次。若把高度允许为瞬时跳跃的规则，上下次序就可能直接交换而不相等；连续性负责排除这种跳过。这里保证同一高度，并不单凭高度相等就断言两人处在同一地理位置。"
        },
        {
          "type": "p",
          "text": "根式存在就是 xⁿ 达到任意给定非负值的问题；反函数的像不遗漏值也依赖区间上的介值性质。每次都先确认目标位于实际端点函数值之间，再引入平移函数。"
        },
        {
          "type": "p",
          "text": "定理没有告诉你位置的精确公式，也没有承诺连续函数在开或无界区间取到像的上下边界。闭区间像为闭区间的结论，额外使用了紧性和非空性。"
        }
      ]
    }
  ],
  "takeaways": [
    "把两个过程在同一参数处作差，高低次序的连续交换就转成零点存在问题。",
    "平移目标变零点，等号情形先给直接见证。",
    "极值输入需按位置排序，而非按输出大小默认排序。",
    "存在不等于唯一或可逆，定义域区间条件不可删。"
  ],
  "connections": [
    {
      "id": "bolzano",
      "reason": "任意目标平移后应用零点定理。"
    },
    {
      "id": "weierstrass",
      "reason": "闭区间像的端点由极值定理取得。"
    },
    {
      "id": "continuous-inverse",
      "reason": "介值性质使严格单调连续函数的像没有遗漏。"
    }
  ]
}
];
