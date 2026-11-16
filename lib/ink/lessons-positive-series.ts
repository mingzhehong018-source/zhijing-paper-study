import {type DeepLesson,section as s,p,m,callout,table,proof} from './lesson-types';
export const positiveSeriesLessons:DeepLesson[]=[
{
 id:'positive-bounded',minutes:23,sourcePages:[82,82],sourceRefs:['Proposition 8.11 · printed p.82','Teaching expansion: nonnegative extension, eventual signs and the signed counterexample'],
 lead:"只增加、不回退的总账，如果始终有一个共同上限，就一定趋向有限总额。正项让有界性变成收敛判据。",
 sections:[
 s('statement','Nonnegative series converge exactly when partial sums are bounded','上界必须共同服务所有部分和','通项有界不是这里的条件。',
 {"type":"p","text":"设想所有新增成本都非负，并已证明无论做多少次，总成本都不超过某个固定预算。累计额不降且有上界，因此在实数中有有限极限。"},
        {"type":"p","text":"非负项使 partial sums 单调，再用 monotone convergence。若允许正负抵消，部分和有界仍可能振荡，不能把该判据直接推广。"},
        callout('Bounded-partial-sum criterion',String.raw`If $a_n\ge 0$ for every n, then $\sum a_n$ converges iff its partial sums $s_n$ are bounded above. In that case its sum is $\operatorname{sup}\{s_n:n\in N\}$.`),
 p(String.raw`讲义用正项表述，零项也不破坏单调性，故可自然推广到非负项。要检查的是累计 $s_n$，不是单个 $a_n$；调和通项被一控制，部分和仍无界。`)),
 s('proof','Monotone convergence applies to the partial-sum sequence','非负增量给顺序，完备性给目标','反方向由收敛蕴含有界。',
 proof('The positive-series criterion',String.raw`Let $a_n\ge 0$ and $s_n=\sum _{k=1}^n$ $a_k$.`,String.raw`Prove the equivalence and identify the sum.`,[
 {title:'Check the direction of the partial sums',body:String.raw`$s_{n+1}-s_n=a_{n+1}\ge 0$, so $(s_n)$ is nondecreasing and bounded below by 0.`,why:'非负条件精确进入这一步，不是根据图形猜单调。'},
 {title:'Use an upper bound if available',body:String.raw`If $s_n$ is bounded above, MCT gives convergence to $\operatorname{sup}\{s_n\}$. This is the sum by definition.`,why:'共同上界加单调性才创造有限极限。'},
 {title:'Prove the converse',body:String.raw`If the series converges, $s_n$ converges finitely and is therefore bounded.`,why:'这一方向对任意收敛级数都成立，不依赖非负项。'}
 ],String.raw`The criterion follows.`)),
 s('unbounded','Without an upper bound, nonnegative partial sums tend to +∞','不存在其他振荡结局','单调性把无界变成全尾部逃逸。',
 p(String.raw`若没有共同上界，给 $H>0$ 可选 $s_N>H$，此后 $s_n\ge s_N>H$。因此非负级数必有限收敛或部分和趋正无穷，不会在两个固定累计值之间持续反复。`),
 p(String.raw`原项可能仍趋零，调和级数说明这一点。增量越来越小与累计无界并不矛盾。`)),
 s('eventual','Finitely many early signs do not change the convergence criterion','把前段平移掉再看尾部','不要声称原部分和从一开始就单调。',
 p(String.raw`若只有 $n\ge N$ 时 $a_n\ge 0$，定义尾部累计 $u_m=\sum _{n=N}^m$ $a_n$。$u_m$ 非递减，原部分和为固定 $s_{N-1}+u_m$，所以收敛与否只取决于 $u_m$ 是否有上界。`),
 p(String.raw`前 N−1 项即使有负值，也仅改变共同平移和最终和。单调性成立的是选定尾部，不是未经检查的全部原部分和。`)),
 s('signed-counterexample','Bounded partial sums alone do not force convergence for signed terms','上下摆动可以始终不离开有限范围','非负前提不能删除。',
 p(String.raw`$\sum (-1)^{n+1}$ 的部分和在一与零之间交替，故有界却不收敛。它不满足全部增量非负，因此 MCT 无法使用。`),
 p(String.raw`这与“收敛级数部分和必有界”不冲突。后者是必要条件，当前的充分方向由符号保障的单调性支撑。`)),
 s('bounds','A convenient bound is enough, even if it is not sharp','不必先求出精确和','比较判别就是制造这种上界。',
 p(String.raw`对 $\sum 1/n^{2}$，可用裂项上界把全部部分和控制在二以内，就已证明存在有限和。无需先知道它等于 $π^{2}/6$。`),
 p(String.raw`后面的比较判别把一个已知收敛级数的部分和界传给更小的非负累计和，本质上仍是本篇这个有序存在原则。`))
 ],takeaways:['非负级数的部分和非递减，有限收敛等价于共同上界。','无界时整个部分和尾部趋正无穷。','最终非负可删有限前段后使用同一原理。','一般变号级数的有界部分和不保证收敛。'],connections:[{id:'monotone-convergence',reason:'非负部分和直接满足 MCT 的方向要求。'},{id:'comparison-test',reason:'用较大收敛级数制造共同上界。'},{id:'series-definition',reason:'级数始终按部分和的极限定义。'}]
},
{
 id:'comparison-test',minutes:26,sourcePages:[82,82],sourceRefs:['Theorem 8.12; Remark 8.13; Example 8.14 · printed p.82','Teaching expansion: both valid directions, eventual inequalities and signed failure'],
 lead:"一个小于发散级数的正项级数，为什么仍可能收敛？比较法不是看谁大就宣布结局，方向必须与已知信息对得上。",
 sections:[
 {
  "id": "statement",
  "title": "Being below a divergent series proves too little",
  "zh": "收敛从大者往下传，发散从小者往上传",
  "summary": "先知道哪边的结局，再看不等式能保证哪边。",
  "blocks": [
    {
      "type": "p",
      "text": "1/n²≤1/n，而左边级数收敛、右边发散。这一个例子已经否定两种偷步：小者收敛不能推出大者收敛，大者发散也不能推出小者发散。"
    },
    {
      "type": "p",
      "text": "对最终满足0≤aₙ≤bₙ的两列，真正可传递的是：大者的累计若有有限上界，小者也被罩住；小者累计若能超过任意高度，大者就更拦不住。这两条其实是同一保证的正向与逆否。"
    },
    {
      "type": "p",
      "text": "所以选择参照物之前，先明确你要证明收敛还是发散。下面把项的比较加到有限部分和上，依靠非负尾部的单调性完成论证；变号项不能只凭同一有符号不等式照搬。"
    },
    {
      "type": "callout",
      "title": "Comparison test",
      "text": "If $0\\le a_n\\le b_n$ for all sufficiently large n, then convergence of $\\sum b_n$ implies convergence of $\\sum a_n$. Divergence of $\\sum a_n$ implies divergence of $\\sum b_n$. In the nonnegative tails, divergence means partial sums tending to $+\\infty $.",
      "tone": "insight"
    }
  ]
},
 s('proof','Transfer a bounded tail partial sum','先删有限前段，所有累计保持非负','再用前篇有界部分和判据。',
 proof('Convergence by an upper majorant',String.raw`Assume $0\le a_n\le b_n$ for $n\ge N$ and $\sum b_n$ converges.`,String.raw`Show $\sum a_n$ converges.`,[
 {title:'Compare the finite tail sums',body:String.raw`For $m\ge N$, $0\le \sum _{n=N}^m$ $a_n\le \sum _{n=N}^m$ $b_n$. The right tail partial sums converge and are bounded above by some C.`,why:'同指标有限和保留逐项次序，前段已被明确剔除。'},
 {title:'Use nonnegative accumulation',body:String.raw`The left tail partial sums are nondecreasing and bounded above by C, hence converge. Adding the finite prefix restores convergence of the full series.`,why:'比较本身给界，非负性加 MCT 给目标存在。'}
 ],String.raw`The smaller nonnegative series converges.`)),
 s('divergence','The divergence direction is the same implication read contrapositively','不是从较大者发散往下传','可直接看尾部下界。',
 p(String.raw`若 $\sum a_n$ 发散而 $\sum b_n$ 假设收敛，前面的结论会强迫 $\sum a_n$ 收敛，矛盾。也可直接将无界的 a 尾部部分和作为 b 的下界，得到 b 的累计无界。`),
 p(String.raw`反向均可能失败：$a_n=1/n^{2}\le 1/n=b_n$，较小者收敛而较大者发散。所以大者发散不推小者发散，小者收敛也不推大者收敛。`)),
 s('example','A rough uniform bound on oscillation can be enough','不需要了解每个正弦值','先核对通项确实为正。',
 p(String.raw`令 $a_n=[2+\operatorname{sin}^{3}(n+1)]/(2^{n}+n^{4})$。分子在 [1,3] 内，分母至少 $2^{n}>0$，因此 $0<a_n\le 3/2^{n}$。右侧是收敛几何级数，故 $\sum a_n$ 收敛。`),
 p(String.raw`比较的目的不是贴近每一项，而是找到一个足够简单且已知可求和的上包络。上下估计先检查符号，再选择方便的方向。`)),
 s('signs','Signed inequalities alone are not an absolute-size bound','更负不等于更小的累计误差','绝对值比较是另一条更强路线。',
 p(String.raw`$a_n=-1\le 1/n^{2}=b_n$，$\sum b_n$ 收敛，但 $\sum a_n$ 趋负无穷。缺少 $a_n\ge 0$ 后，上界不能阻止向负方向逃逸。`),
 p(String.raw`若知道 $|a_n|\le b_n$、$b_n\ge 0$ 且 $\sum b_n$ 收敛，则比较先给 $\sum |a_n|$ 收敛，再由绝对收敛推出原级数收敛。这里新增了绝对值结构，而非无条件推广原比较。`)),
 s('selection','Choose a comparison whose known character points toward your goal','不要只根据外形相似就比较','必须写出最终有效的不等式。',
 p(String.raw`要证明收敛，找收敛的非负大者；要证明正项发散，找发散的非负小者。分式可由主项尺度启发，但正式结论仍需实际上下界，或改用极限比较定理。`),
 p(String.raw`比较只能传递收敛性与相应和的界，一般不能给出精确和。若上包络和等于三，原级数最多得到不超过三的界，不能直接宣布也等于三。`))
 ],takeaways:['收敛从非负大者传向小者，发散从小者传向大者。','最终比较足够，有限前段只平移和。','无非负条件的有符号上界可能失效。','比较得到界与收敛性，通常不提供精确和。'],connections:[{id:'positive-bounded',reason:'比较的本质是把共同上界传给较小部分和。'},{id:'geometric-series',reason:'几何尾部是常用收敛上包络。'},{id:'limit-comparison',reason:'比值极限可系统地产生双向比较常数。'}]
},
{
 id:'p-series',minutes:29,sourcePages:[82,82],sourceRefs:['Theorem 8.15 · printed p.82','Teaching expansion: a full dyadic proof for 1<p<2 without integrals','Dependency: standard positive real-power order laws; their construction is treated in the exponential appendix'],
 lead:"把1/n改成1/n¹·⁰¹，只多一个很小的指数，竟能让无限累积从无界变成有限。这个肉眼几乎看不出的差别，如何在无穷远处改变结局？",
 sections:[
 {
  "id": "statement",
  "title": "Why does 1.01 cross the threshold?",
  "zh": "逐项差一点，整段差多少？",
  "summary": "不盯单个小数，把越来越长的一段收在一起看。",
  "blocks": [
    {
      "type": "p",
      "text": "1/n与1/n¹·⁰¹的每一项都趋零，前面一段数值也未必显得悬殊。真正的差异要换个尺度才看得见：把第2ᵏ项到第2ᵏ⁺¹−1项收成一块。每块项数翻倍，单项也变小，两股力量谁抵消了谁？"
    },
    {
      "type": "math",
      "tex": "\\sum_{n=2^k}^{2^{k+1}-1}\\frac1n\\ge\\frac12,\\qquad\\sum_{n=2^k}^{2^{k+1}-1}\\frac1{n^{1.01}}\\le2^{-0.01k}\\qquad(k\\ge0)."
    },
    {
      "type": "p",
      "text": "对1/n，每一块至少贡献1/2，无穷多块便无法停在有限高度。对1/n¹·⁰¹，整块贡献被一个公比2⁻⁰·⁰¹<1的等比数列控制；它收缩得很慢，但足以给全部累积一个有限上界。这才是那0.01真正发挥作用的地方。"
    },
    {
      "type": "callout",
      "title": "p-series theorem",
      "text": "For real p, the series $\\sum_{n=1}^{\\infty}n^{-p}$ converges if and only if $p>1$, under the standard positive real-power laws.",
      "tone": "insight"
    },
    {
      "type": "p",
      "text": "临界点p=1，并不是“项终于开始趋零”的位置，而是加倍项数能否被单项衰减彻底抵消的分界。讲义先证明p≥2；下面用二倍分块补齐1<p<2，并单独处理其余p。结论给收敛性，不保证p刚超过1时有限截断就已经很准确。"
    }
  ]
},
 s('divergence','The nonconvergent side reduces to terms or the harmonic lower bound','负 p 不能只套递减块估计','分支完整覆盖全部 p≤1。',
 proof('Divergence when p≤1',String.raw`Consider $a_n=n^{-p}>0$.`,String.raw`Show the series diverges for every $p\le 1$.`,[
 {title:'If p≤0',body:String.raw`For $n\ge 1$, $n^{-p}\ge 1$. In particular the terms do not tend to zero, and the partial sums diverge to $+\infty $.`,why:'零或负指数的通项根本不衰减。'},
 {title:'If 0<p≤1',body:String.raw`Then $n^p\le n$, so $n^{-p}\ge 1/n$. Harmonic divergence and comparison force divergence to $+\infty $.`,why:'用已知发散小者，方向与比较判别一致。'}
 ],String.raw`Every $p\le 1$ gives divergence.`)),
 {
  "id": "block-bound",
  "title": "For p>1 each dyadic block has a geometric upper bound",
  "zh": "项数与每项上界都精确写出",
  "summary": "从 k=0 的块覆盖首项一。",
  "blocks": [
    {
      "type": "p",
      "text": "开头的1.01可以换成任意1+η，其中η>0固定。每块仍有2ᵏ项，上界就变为 $2^{-\\eta k}$；再小的η也让公比严格小于1。把这个计算写成一般p，就得到下面的估计。"
    },
    {
      "type": "math",
      "tex": "\\sum_{n=2^k}^{2^{k+1}-1}n^{-p}\\le 2^k(2^k)^{-p}=2^{k(1-p)}=q^k,\\quad q=2^{1-p}\\in(0,1)."
    },
    {
      "type": "p",
      "text": "因为 $p>0$，$n^{-p}$ 随正 n 递减，每块所有项不超过左端值。每块恰有 $2^k$ 项，这给真正上界，而不只是近似量级。"
    }
  ]
},
 s('convergence','Uniform block control bounds every partial sum','非负性把未完成最后块也控制住','不能只证明块边界收敛而忽略中间。',
 proof('Convergence for every p>1',String.raw`Use the dyadic block bound above with $q=2^{1-p}\in (0,1)$.`,String.raw`Show all partial sums are bounded.`,[
 {title:'Bound a completed block collection',body:String.raw`For every $m\ge 0$, $\sum _{n=1}^{2^{m+1}-1}n^{-p}\le \sum _{k=0}^m$ $q^k\le 1/(1-q)$.`,why:'有限块相加后由已知收敛几何级数控制。'},
 {title:'Include any unfinished final block',body:String.raw`For arbitrary N choose m with $N\le 2^{m+1}-1$. Positivity gives $\sum _{n=1}^N$ $n^{-p}\le 1/(1-q)$.`,why:'所有中间部分和也不超过后面的完整块边界。'},
 {title:'Apply the positive-series criterion',body:String.raw`The partial sums are nondecreasing and uniformly bounded, hence converge to a finite real sum.`,why:'共同上界与 MCT 完成存在性，不依赖积分。'}
 ],String.raw`Thus the series converges for all $p>1$, including $1<p<2$.`)),
 s('boundaries','The threshold does not give an exact sum or a universal rate','p接近一时仍可能收敛得很慢','p=1 是真实分界，不是判别不定。',
 p(String.raw`$p=1$ 正是调和级数，每个二倍块至少有固定贡献；$p>1$ 则块上界几何衰减。这里没有像比值判别 $r=1$ 那样留下“无法判断”的边界，$p=1$ 的结论已被证明。`),
 p(String.raw`所得 $1/(1-2^{1-p})$ 是方便的总和上界，一般不精确。$p=2$ 的精确和 $π^{2}/6$ 是另一项求和定理，不能由收敛判别直接读出。`)),
 s('comparisons','The p threshold becomes a reference scale','看的是整条正级数，而不只是通项趋零','实幂结构需避免证明循环。',
 p(String.raw`若正项最终不超过 $C/n^p$、$p>1$，便收敛；若最终至少 $c/n^p$、$0<p\le 1$ 且 $c>0$，便发散。主项比值趋有限正数时可用极限比较得同敛散。`),
 p(String.raw`本篇使用标准实幂的正性、乘法律与次序，不用 p 级数来构造这些性质。指数附录将从独立的数列与 AM–GM 路线建立实幂，因此依赖不会循环。`))
 ],takeaways:['p 级数准确地在 p>1 时收敛。','p≤0 由通项条件、0<p≤1 由调和下界排除。','p>1 的二倍块被收敛几何级数统一控制。','完整部分和由非负性控制，不只检查块边界。'],connections:[{id:'harmonic-series',reason:'p=1 的固定块贡献给发散边界。'},{id:'geometric-series',reason:'p>1 的块量形成比例小于一的几何上界。'},{id:'real-powers',reason:'实参数 p 使用的正实幂法则由附录独立构造。'}]
},
{
 id:'limit-comparison',minutes:27,sourcePages:[83,83],sourceRefs:['Theorem 8.16 · printed p.83','Teaching expansion: explicit two-sided constants, zero/infinite-ratio implications and positivity checks'],
 lead:"一串复杂分数看不出怎么求和，为什么只算一个比值，就能把它的收敛性交给熟悉的级数？你不必知道每一项有多精确，只需知道尾部始终差不了几个倍数。",
 sections:[
 {
  "id": "statement",
  "title": "An awkward formula can share a simple convergence scale",
  "zh": "比值趋向正有限常数，产生两边都有效的控制",
  "summary": "等价的是收敛行为，不是总和数值。",
  "blocks": [
    {
      "type": "p",
      "text": "例如aₙ=(3n+1)/(n³+5)，直接求和并不明显；拿bₙ=1/n²作参照，比值却很干净："
    },
    {
      "type": "math",
      "tex": "\\frac{a_n}{b_n}=\\frac{3n^3+n^2}{n^3+5}\\to3."
    },
    {
      "type": "p",
      "text": "于是足够晚时，aₙ既不超过bₙ的某个固定倍数，也不低于另一个正倍数；两个方向的比较把收敛性绑定起来。这里得到a的级数收敛，不是得到它的和等于参照和的3倍。若比例极限为0或无穷，其中一边的控制会消失，必须另看可用方向。"
    },
    {
      "type": "callout",
      "title": "Limit comparison test",
      "text": "Let $a_n,b_n$ be eventually positive and $a_n/b_n\\to c$ with $0<c<\\infty $. Then $\\sum a_n$ converges iff $\\sum b_n$ converges.",
      "tone": "insight"
    }
  ]
},
 s('proof','Convert ratio convergence into two fixed comparisons','误差取 c/2 留出正下界','再分别传递两个方向。',
 proof('Two-sided comparison from a positive ratio limit',String.raw`Assume $a_n/b_n\to c\in (0,\infty )$ with positive tails.`,String.raw`Prove the two series are simultaneously convergent or divergent.`,[
 {title:'Find fixed multiplicative bounds',body:String.raw`Eventually $|a_n/b_n-c|<c/2$, hence (c/2)b_n<a_n<(3c/2)b_n≤2cb_n.`,why:'正比值目标提供两侧严格正的比较常数。'},
 {title:'Transfer convergence from b to a',body:String.raw`If $\sum b_n$ converges, so does Σ2cb_n, and comparison with $a_n$ gives convergence of $\sum a_n$.`,why:'用已知收敛大者控制小者。'},
 {title:'Transfer convergence from a to b',body:String.raw`The lower bound gives $b_n<(2/c)a_n$ eventually. If $\sum a_n$ converges, comparison now gives convergence of $\sum b_n$.`,why:'c>0 才允许除以 c 得到反向固定上包络。'}
 ],String.raw`Both convergence implications hold; finite prefixes do not matter.`)),
 s('example','Leading positive terms can produce a clean reference','先检查各项与分母正性','不必精确逐项展开差。',
 p(String.raw`$a_n=(3n+2)/(n^{3}+7)$ 为正，取 $b_n=1/n^{2}$，则 $a_n/b_n=(3+2/n)/(1+7/n^{3})\to 3$。因此与 $p=2$ 级数同收敛。`),
 p(String.raw`若通项带符号，先看是否最终正，或明确改为绝对值级数。不能把只对正项建立的双向比较直接套给任意抵消结构。`)),
 s('zero','A zero ratio supports only the appropriate direction','a 比 b 小不等于二者同敛散','反例应展示两种可能。',
 p(String.raw`$a_n/b_n\to 0$ 时，最终 $a_n\le b_n$，因此 $\sum b_n$ 收敛$⇒\sum a_n$ 收敛；$\sum a_n$ 发散$⇒\sum b_n$ 发散。反向不能保证。`),
 p(String.raw`例如 $a_n=1/n^{2}$、$b_n=1/n$，比值趋零，a 收敛而 b 发散；也可取 $a_n=1/\sqrt{n}$、$b_n=1$，比值仍趋零，但二者都发散。零比值并未固定敛散搭配。`)),
 s('infinite','An infinite ratio reverses the one-sided information','用 b/a→0 理解最直接','不能用 1/∞ 当普通实数计算。',
 p(String.raw`$a_n/b_n\to +\infty $ 时，最终 $a_n\ge b_n$，所以 $\sum a_n$ 收敛$⇒\sum b_n$ 收敛；$\sum b_n$ 发散$⇒\sum a_n$ 发散。其他方向仍无一般结论。`),
 p(String.raw`也可按阈值证明 $b_n/a_n\to 0$：给 $ε>0$，使原比值最终大于 1/ε。这里是正倒数不等式的传递，而非无穷数值四则运算。`)),
 s('boundary','A ratio need not converge for direct comparison to work','极限比较是一条充分工具','缺少比值目标不代表原级数不可判断。',
 p(String.raw`若 $a_n/b_n$ 在一与二之间振荡而无极限，仍有 $b_n\le a_n\le 2b_n$，直接比较即可得同敛散。极限的作用是方便地产生固定常数，不是共同尺度的唯一表达方式。`),
 p(String.raw`因此先看实际关系：有显式上下常数就直接比较；有容易求出的有限正比值就使用本定理；比值落在零或无穷则保留正确单向信息。`))
 ],takeaways:['有限严格正比值产生双向固定常数比较。','两条比较分别证明同敛散的两个方向。','比值零或无穷通常只能给单向结论。','比值不收敛时，直接常数比较仍可能有效。'],connections:[{id:'comparison-test',reason:'极限比较最终仍调用逐项上下比较。'},{id:'sequence-limit',reason:'比值目标的正间隔产生统一尾部常数。'},{id:'p-series',reason:'多项式主项常把级数归到 p 尺度。'}]
},
{
 id:'ratio-test',minutes:28,sourcePages:[83,83],sourceRefs:['Theorem 8.17; Remark 8.18; Example 8.19 · printed p.83','Correction: geometric majorant is indexed by tail offset a_{N+k}≤a_Nq^k','Teaching expansion: r=0, r=1, r=∞ and eventual positivity'],
 lead:"一项项都在缩小，相邻比值也有同一个极限，两个级数仍可能一个收敛、一个发散。比值判别为什么会有一句看似扫兴、却很关键的“无法判断”？",
 sections:[
 {
  "id": "statement",
  "title": "The same ratio limit, opposite outcomes",
  "zh": "等于1不是坏结局，是信息还不够",
  "summary": "看清方法能识别的速度，以及它分不出的速度。",
  "blocks": [
    {
      "type": "p",
      "text": "比较1/n与1/n²。它们都是正的、递减的、趋零的，相邻项的比值也都趋于1："
    },
    {
      "type": "math",
      "tex": "\\frac{1/(n+1)}{1/n}=\\frac n{n+1}\\to1,\\qquad\\frac{1/(n+1)^2}{1/n^2}=\\left(\\frac n{n+1}\\right)^2\\to1."
    },
    {
      "type": "p",
      "text": "可前者的级数发散，后者收敛。不是定理彼此矛盾，而是“比值极限为1”抹掉了区分二者所需的细节。比值法真正擅长识别的，是尾部能否一直按某个固定的小于1的倍率收缩。"
    },
    {
      "type": "callout",
      "title": "Ratio test for positive terms",
      "text": "Let $a_n>0$ eventually and $a_{n+1}/a_n\\to r$. If $0\\le r<1$, $\\sum a_n$ converges. If $r>1$, including $r=+\\infty $, it diverges. At $r=1$ the test is inconclusive.",
      "tone": "insight"
    },
    {
      "type": "p",
      "text": "若比值极限r<1，可以在r与1之间选一个固定q，让足够晚的每一步比值都不超过q，再用等比尾部兜住总和。这里需要一个不随步数消失的余量；仅仅每次比值小于1，1/n早就满足，却仍不够。下面的证明会明确选出这个q。"
    }
  ]
},
 s('proof-small','A strict gap below one produces a geometric majorant','选 q 位于 r 与一之间','尾部位移 k 与原指标 N+k 分开。',
 proof('Convergence when r<1',String.raw`Assume the positive ratio limit r satisfies $r<1$.`,String.raw`Show $\sum a_n$ converges.`,[
 {title:'Choose a fixed contracting ratio',body:String.raw`Choose q with $r<q<1$ and $q>0$. Eventually $a_{n+1}/a_n\le q$, say for $n\ge N$.`,why:'即使 r=0，也选严格正 q，给可用几何级数。'},
 {title:'Iterate the inequality',body:String.raw`Induction yields a_{N+k}≤a_Nq^k for all $k\ge 0$.`,why:'固定系数是 a_N，幂指数是尾部偏移 k，不能把两套指标混写。'},
 {title:'Compare the tails',body:String.raw`Σ_{k=0}∞a_Nq^k converges because $q<1$, so the positive tail of $\sum a_n$ converges by comparison. The finite prefix does not affect convergence.`,why:'先得到完整尾部上包络，再应用已知几何收敛。'}
 ],String.raw`The series converges.`)),
 s('proof-large','A strict gap above one prevents vanishing terms','不必先求出部分和','通项必要条件已经足够。',
 proof('Divergence when r>1',String.raw`Assume the eventual positive ratio has limit $r>1$, allowing $+\infty $.`,String.raw`Show the series diverges.`,[
 {title:'Choose an expanding lower ratio',body:String.raw`Choose $q>1$ with $q<r$ in the finite case; use $q=2$ when $r=+\infty $. Eventually a_{n+1}≥qa_n for $n\ge N$.`,why:'阈值定义同样支持无穷比值，不把它当实数代入。'},
 {title:'Iterate and apply the term condition',body:String.raw`Then a_{N+k}≥a_Nq^k≥a_N>0 for all k, so $a_n$ cannot tend to zero. Thus the series cannot have a finite sum; positivity also forces partial sums to $+\infty $.`,why:'严格正的固定下界已经违反必要通项条件。'}
 ],String.raw`The series diverges.`)),
 {
  "id": "one",
  "title": "A ratio limit of one leaves both outcomes possible",
  "zh": "每次稍小不保证几何衰减",
  "summary": "缺少固定小于一的统一比例。",
  "blocks": [
    {
      "type": "p",
      "text": "回到开头那对级数：它们不是这个方法的例外，而是r=1必须留白的直接证据。遇到这一格，应换用p级数、比较或其他结构信息；不能把“本方法无法判断”写成“发散”。"
    },
    {
      "type": "p",
      "text": "对 $a_n=1/n$，$a_{n+1}/a_n=n/(n+1)\\to 1$，级数发散；对 $a_n=1/n^{2}$，比值 $[n/(n+1)]^{2}\\to 1$，级数收敛。两者比值都最终小于一，却无法用同一个 $q<1$ 永久压住。"
    },
    {
      "type": "p",
      "text": "因此 $r=1$ 不是“发散”，也不是“项递减所以收敛”，而是当前判别无结论，需要比较、p 级数或其他结构。"
    }
  ]
},
 s('examples','Factorials and fixed geometric factors simplify ratios','先算实际相邻项，不凭外形命名','参数零例外不应制造非法比值。',
 p(String.raw`$a_n=1/n$! 的比值为 $1/(n+1)\to 0$，因此收敛。a_n=nqⁿ、0<q<1 时，比值 $q(n+1)/n\to q$，所以收敛。`),
 p(String.raw`$q=0$ 时后项恒零，级数可直接判断，不必计算 0/0 比值；负 q 则先对绝对值讨论。定理不要求把简单边界都硬塞进同一比例公式。`)),
 s('scope','Occasional ratios below one are not enough','必须是全部足够晚指标的统一保证','比值无极限时可用直接尾部界。',
 p(String.raw`若只知道无限多个 n 满足 $a_{n+1}/a_n<1$，其他指标仍可能大幅增长，不能连续迭代出同一个几何包络。需要最终对所有 n 生效的比例界。`),
 p(String.raw`反之，即使比值极限不存在，只要最终 $a_{n+1}/a_n\le q<1$，前面的几何证明仍成立。真正的充分结构是统一收缩，极限只是取得它的一种方便方式。`))
 ],takeaways:['比值严格低于一给固定几何收缩，严格高于一破坏通项趋零。','证明必须保留正确尾部偏移 a_{N+k}≤a_Nq^k。','r=1 无结论，不能凭递减补成收敛。','正性、零分母与参数边界都需先检查。'],connections:[{id:'geometric-series',reason:'统一比例连乘后形成几何上包络。'},{id:'term-test',reason:'比例大于一使通项不可能趋零。'},{id:'absolute-convergence',reason:'变号版本先作用于绝对值项。'}]
}
];
