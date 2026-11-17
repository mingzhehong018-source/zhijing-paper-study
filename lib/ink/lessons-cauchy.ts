import {type DeepLesson,section as s,p,m,callout,table,proof} from './lesson-types';
export const cauchyLessons:DeepLesson[]=[
{
  "id": "cauchy",
  "minutes": 26,
  "sourcePages": [
    78,
    78
  ],
  "sourceRefs": [
    "Definition 7.33 · printed p.78",
    "Teaching expansion: two free tail indices, full boundedness and nonuniform adjacent gaps"
  ],
  "lead": "不知道正确答案是多少，能不能先知道一连串答案是否正在稳定下来？柯西条件把目光从未知终点，转向晚期结果彼此的距离。",
  "sections": [
    {
      "id": "definition",
      "title": "Can stability be checked before the target is known?",
      "zh": "没有标准答案时，先比较什么？",
      "summary": "检查全部晚期读数之间的距离，同时分清稳定与准确。",
      "blocks": [
        {
          "type": "p",
          "text": "你在反复测量同一个长度，却没有真值可供对照。读数依次为11、10.5、10.333…，规则是 aₙ=10+1/n。现在先不猜终点，而问：只要测得足够晚，任意两次读数能否都靠得很近？"
        },
        {
          "type": "math",
          "tex": "a_n=10+\\frac1n,\\qquad |a_n-a_m|=\\left|\\frac1n-\\frac1m\\right|\\le\\frac2N\\quad(m,n\\ge N)."
        },
        {
          "type": "p",
          "text": "给定任何正容差 ε，只需选 N>2/ε，上式便同时控制第 N 次之后的每一对读数。共同的10被相减消掉了：我们甚至不需要先给终点命名，就能验证内部一致性。柯西条件把这种检查抽出来。"
        },
        {
          "type": "callout",
          "title": "Cauchy sequence",
          "text": "A real sequence $(a_n)$ is Cauchy if $\\forall\\varepsilon>0\\ \\exists N\\in\\mathbb N\\ \\forall m,n\\ge N:\\ |a_n-a_m|<\\varepsilon$. No limit value is part of this definition.",
          "tone": "insight"
        },
        {
          "type": "p",
          "text": "两个指标 m、n 都可任意选，不能只比较相邻两次。相邻差很小，很多小变化仍可能累积成一次大漂移；后面会用调和部分和给出精确反例。"
        },
        {
          "type": "p",
          "text": "这里检查的是稳定性，并没有测出真值。若这把尺始终带着固定偏差，稳定读数仍可能不准确。在实数中，柯西条件最终保证某个极限存在；它不保证那个极限就是现实中希望测到的值。"
        }
      ]
    },
    {
      "id": "example",
      "title": "A reciprocal tail is internally small",
      "zh": "减去固定偏移，直接检查两两晚项",
      "summary": "不必先知道它趋零才能证明 Cauchy。",
      "blocks": [
        {
          "type": "p",
          "text": "测量模型中的固定10完全不影响两两距离，因此只需证明核心数列1/n满足柯西条件。下面按“给容差—选共同起点—检查任意两项”的顺序写完整证明。"
        },
        {
          "type": "proof",
          "title": "The reciprocal sequence is Cauchy directly",
          "given": "Let $a_n=1/n$.",
          "goal": "Verify the Cauchy definition without using its limit.",
          "steps": [
            {
              "title": "Choose a shared threshold",
              "body": "Given $ε>0$, choose $N\\in N$ with $2/N<ε$.",
              "why": "AP 保证能给两个误差同时留出足够尺度。"
            },
            {
              "title": "Check any two late indices",
              "body": "For $m,n\\ge N$, $|1/n-1/m|\\le 1/n+1/m\\le 2/N<ε$.",
              "why": "两个自由指标都被同一个 N 控制，而非一个固定参考指标。"
            }
          ],
          "conclusion": "Thus (1/n) is Cauchy."
        }
      ]
    },
    {
      "id": "boundedness",
      "title": "Cauchy gives a global bound after adding the finite head",
      "zh": "先固定一个晚参考项",
      "summary": "单个尾部界还不覆盖全部指标。",
      "blocks": [
        {
          "type": "proof",
          "title": "Every Cauchy sequence is bounded",
          "given": "Assume $(a_n)$ is Cauchy.",
          "goal": "Construct a bound for every term.",
          "steps": [
            {
              "title": "Anchor the unit-tolerance tail",
              "body": "For $ε=1$ choose N with $|a_n-a_m|<1$ for $m,n\\ge N$. Fix $m=N$. Then $|a_n|\\le |a_N|+1$ for $n\\ge N$.",
              "why": "Cauchy 的双指标条件允许把一个晚指标固定为参考。"
            },
            {
              "title": "Include every earlier term",
              "body": "Let $M=1+\\operatorname{max}(\\{|a_N|+1\\}\\cup \\{|a_j|:1\\le j<N\\})$. This finite nonempty set gives $M>0$ and $|a_n|\\le M$ for all n.",
              "why": "前段可能很大，必须单独收入有限最大值；N=1 也保留固定候选。"
            }
          ],
          "conclusion": "The entire Cauchy sequence is bounded."
        }
      ]
    },
    {
      "id": "adjacent",
      "title": "Vanishing adjacent gaps do not imply Cauchy",
      "zh": "小步长仍可累积成固定总距离",
      "summary": "自由的远端指标是本质。",
      "blocks": [
        {
          "type": "p",
          "text": "令 $H_n=\\sum _{k=1}^n1/k$。相邻差 $H_{n+1}-H_n=1/(n+1)\\to 0$，但 $H_{2n}-H_n=\\sum _{k=n+1}^{2n}1/k\\ge n/(2n)=1/2$。给 $ε_{0}=1/4$，任意起点后仍可选 $m=2n$，使两晚项距离不小。"
        },
        {
          "type": "p",
          "text": "因此“每一步越来越小”不保证全尾部挤在一起。Cauchy 要求对所有 m,n 同时成立，正是在排除这种累积漂移。"
        }
      ]
    },
    {
      "id": "negation",
      "title": "One fixed separation recurring arbitrarily late refutes Cauchy",
      "zh": "坏的两项可依赖起点",
      "summary": "不需要同一对项永远留在尾部。",
      "blocks": [
        {
          "type": "math",
          "tex": "\\neg\\mathrm{Cauchy}\\iff\\exists\\varepsilon_0>0\\ \\forall N\\ \\exists m,n\\ge N:\\ |a_n-a_m|\\ge\\varepsilon_0."
        },
        {
          "type": "p",
          "text": "交替单位列每个尾部都有一和负一，固定距离二使它不是 Cauchy。上面的调和部分和则用越来越远的一对指标反驳，不需要原项本身振幅固定。"
        }
      ]
    },
    {
      "id": "environment",
      "title": "The definition is internal but the limit may leave the number system",
      "zh": "Cauchy 与同域收敛需要区分",
      "summary": "R 的完备性将补上存在目标。",
      "blocks": [
        {
          "type": "p",
          "text": "有理数可构成趋 $\\sqrt{2}$ 的 Cauchy 数列：例如 $q_n=\\operatorname{floor}(10^{n}\\sqrt{2})/10^{n}$，每项有理，误差小于 $10^{-n}$，所以任意两晚项距离很小；但它没有有理数极限。"
        },
        {
          "type": "p",
          "text": "同一列作为实数列则收敛。Cauchy 条件的距离估计没变，变的是极限是否属于研究环境。下一篇会明确 R 中双向准则的完备性入口。"
        }
      ]
    }
  ],
  "takeaways": [
    "不必预先知道极限，也能检查任意两项晚期结果是否彼此接近；稳定不等于测量准确。",
    "固定一个晚参考项再加有限前段可证明全局有界。",
    "相邻差趋零不够，调和部分和给出反例。",
    "Cauchy 能否收敛于原数系取决于完备性。"
  ],
  "connections": [
    {
      "id": "quantifiers",
      "reason": "两个自由指标与统一阈值决定条件强度。"
    },
    {
      "id": "cauchy-criterion",
      "reason": "实数完备性将内部一致性转成实际有限极限。"
    },
    {
      "id": "series-cauchy",
      "reason": "部分和的 Cauchy 条件就是任意有限尾和控制。"
    }
  ]
},
{
 id:'cauchy-criterion',minutes:27,sourcePages:[78,78],sourceRefs:['Theorem 7.34 · printed p.78','Corrections: include the finite head in boundedness and rescale tolerance explicitly to ε/2','Teaching expansion: one fixed late subsequence anchor controls the full tail'],
 lead:"晚期记录彼此任意接近，在实数中确实足以找到共同终点。这个“足以”来自数系没有缺口，而不只是误差很小。",
 sections:[
 s('statement','In R, convergence is equivalent to being Cauchy','有限极限与实数环境都是条件','不是任何数系都能直接套用。',
 {"type":"p","text":"若只允许有理数，逼近平方根的有理近似可以彼此越来越近，目标却可能不属于有理数。将数系换成实数后，同样的内部一致性才有域内终点保证。"},
        {"type":"p","text":"实数中的 Cauchy criterion 将 Cauchy 与有限收敛等同。正向用三角不等式，反向要建立目标存在，不能把两个方向都说成纯定义改写。"},
        p(String.raw`先恢复定义：给任意ε>0，要能找到同一个N，使所有m,n≥N都满足|aₙ−aₘ|<ε。这里比较的是任意两个晚项，不预先指定终点L。下面反向证明的任务，正是把这个尚未给定的L找出来。`),
        callout('Cauchy criterion in R',String.raw`A sequence of real numbers converges to a finite real limit if and only if it is Cauchy.`),
 p(String.raw`正向主要依赖三角不等式，能在更一般环境成立；反向的目标存在性则使用实数完备结构，通过 BW 进入证明。`)),
 s('forward','Two terms close to one limit are close to each other','精度各用一半','对每个 ε 的要求直接落回定义。',
 proof('Convergence implies Cauchy',String.raw`Assume $a_n\to L$.`,String.raw`Show $(a_n)$ is Cauchy.`,[
 {title:'Ask for half the desired error',body:String.raw`For $ε>0$ choose N with $|a_n-L|<ε/2$ for all $n\ge N$.`,why:'原目标是 ε，不应仅得到未说明重设的 2ε。'},
 {title:'Compare two arbitrary late terms',body:String.raw`For $m,n\ge N$, $|a_n-a_m|\le |a_n-L|+|a_m-L|<ε$.`,why:'同一个 N 同时对全部晚指标有效。'}
 ],String.raw`Thus every finite convergent sequence is Cauchy.`)),
 s('reverse','A convergent subsequence supplies a target for all late terms','先有界，再 BW，最后 Cauchy 拉齐','一个固定的晚锚点已经足够。',
 proof('Cauchy implies convergence in R',String.raw`Assume $(a_n)$ is a real Cauchy sequence.`,String.raw`Find $L\in R$ and prove $a_n\to L$.`,[
 {title:'Obtain a bounded sequence and a subsequence target',body:String.raw`The Cauchy boundedness lemma gives a full bound. Sequential BW supplies $a_{n_k}\to L\in R$.`,why:'目标不是由定义预设，而由实数 BW 真正提供。先找到一条有终点的子列，再用Cauchy条件把其余晚项一起拉到这个终点。'},
 {title:'Choose a late accurate anchor',body:String.raw`Given $ε>0$, Cauchy gives N with $|a_n-a_m|<ε/2$ for $m,n\ge N$. Choose k so large that $n_k\ge N$ and $|a_{n_k}-L|<ε/2$.`,why:'锚点同时要在 Cauchy 尾部里，并且靠近目标。'},
 {title:'Control every late original term',body:String.raw`For every $n\ge N$, fix $m=n_k$ and obtain $|a_n-L|\le |a_n-a_{n_k}|+|a_{n_k}-L|<ε$.`,why:'不是只控制选中的子列，双指标 Cauchy 保证把全部原尾项拉到同一目标。'}
 ],String.raw`Therefore the original sequence converges to L.`)),
 s('rational-gap','The reverse direction can fail in Q','有理近似内部稳定，却漏掉实数目标','先明确所求极限属于哪里。',
 p(String.raw`$q_n=\operatorname{floor}(10^{n}\sqrt{2})/10^{n}$ 在 Q 中是 Cauchy；若它收敛到有理 q，作为实数列又趋 $\sqrt{2}$，唯一性将给 $q=\sqrt{2}$，与无理性矛盾。`),
 p(String.raw`因此不能只看误差证明形式相同，就把 R 中的存在结论直接搬到 Q。实数完备性不是可有可无的标签。`)),
 s('strength','Cauchy is stronger than boundedness and small adjacent differences','两种弱条件都不能替代双指标保证','一条好子列也仍不够。',
 p(String.raw`交替单位列有界、有常数收敛子列，却不是 Cauchy。调和部分和相邻差趋零，仍不是 Cauchy。准则需要完整两两尾项控制，而非其中任何一项替代。`),
 p(String.raw`但若一个数列已知 Cauchy，任何找到的收敛子列都会锁定整列目标，这正是反向证明后半段的独立引理。`)),
 s('future','Series convergence is a direct application to partial sums','无需另造一个无限求和定义','尾项之和是部分和距离。',
 p(String.raw`对 $s_n=\sum _{k=1}^n$ $a_k$，有 $s_m-s_n=\sum _{k=n+1}^m$ $a_k$。将本准则用于 $s_n$，便得到级数的 Cauchy 准则。`),
 p(String.raw`这也说明绝对收敛为何强：绝对值尾和能控制有符号尾和，从而先证明部分和 Cauchy，再由实数准则建立实际的和。`))
 ],takeaways:['有限收敛通过 ε/2 与三角不等式推出 Cauchy。','Cauchy 先给全局界，再由 BW 找到目标。','一个晚锚点配合双指标条件即可控制全部原尾部。','反向结论依赖 R，Q 中可失败。'],connections:[{id:'cauchy',reason:'定义与全局有界引理构成起点。'},{id:'bw-sequences',reason:'有界性通过 BW 提供有限子列目标。'},{id:'series-cauchy',reason:'对部分和使用同一准则得到级数尾和条件。'}]
},
{
 id:'sequence-completeness',minutes:34,sourcePages:[77,79],sourceRefs:['Theorems 7.30 and 7.35; final implication scheme · printed pp.77–79','Corrections: bisection left endpoint is a non-upper-bound, not always a member; interlaced Cauchy estimate uses a common interval diameter, not an adjacent-gap bound','Teaching expansion: explicit field assumptions and AP before geometric scale control'],
 lead:"一种数系若容纳每条内部越来越一致的数列的终点，就在数列意义下没有缺口。终点必须仍在这个数系里。",
 sections:[
 s('network','State the ordered-field framework before the equivalences','R 中定理都成立，不等于互推已证明','自然数与距离均在同一域里解释。',
 {"type":"p","text":"有理近似逼近平方为 2 的目标时，放进实数可找到终点，留在有理数则找不到。比较完备性时，不能用扩大数系后的答案替原数系过关。"},
        {"type":"p","text":"本课在明确的有序域与阿基米德条件下讨论 sequence completeness 及其他完备性质。每次换一种刻画，都要追踪同一研究域与反向证明所需前提。"},
        callout('Completeness network',String.raw`In an ordered field with its natural-number copy and the usual selection background, least-upper-bound completeness is equivalent to monotone convergence and to BW in either formulation. It is also equivalent to AP plus the assertion that every Cauchy sequence converges in the field.`),
 p(String.raw`这里每个目标都必须留在同一研究域。讲义将 Cauchy 准则单独能否推出确界公理列为更深的边界问题；本篇已证的反向条件明确保留 AP，不把未给证明的更强推广当作现成结论。`)),
 s('forward','Completeness feeds the existing sequence theorems','MCT→单调子列→BW→Cauchy 形成主链','每一步都有独立论证。',
 p(String.raw`确界公理先给单调有界列的上、下确界极限；独立的单调子列定理再给有界列的收敛子列；Cauchy 先有界，然后用 BW 与三角不等式推出整列收敛。`),
 p(String.raw`数列 BW 也能通过从无限有界集合里选互异点推回集合 BW；集合 BW 与确界完备的反向证明已在前面给出。不能在这些论证开头预用尚依赖它们的 Cauchy 结论。`)),
 s('bisection','Preserve a non-bound and an upper bound','左端无需一直是原集合成员','这个不变量才适合中点判定。',
 p(String.raw`给非空上有界 S，先取 $a_{0}\in S$ 与上界 $b_{0}$。若 $a_{0}$ 已为上界，它即最大值和上确界，结束。否则 $a_{0}<b_{0}$ 且 $a_{0}$ 不是上界。每次中点若为上界就换右端，否则换左端。`),
 m(String.raw`a_n<b_n,\quad a_n\notin\mathrm{UB}(S),\quad b_n\in\mathrm{UB}(S),\quad [a_{n+1},b_{n+1}]\subseteq[a_n,b_n],\quad b_n-a_n=2^{-n}(b_0-a_0).`)),
 s('cauchy-proof','A common small interval controls all late endpoint pairs','交错数列的两自由指标必须统一估计','不使用错误的“任意距离≤相邻距离”。',
 proof('AP and Cauchy convergence imply a least upper bound',String.raw`Assume AP and every Cauchy sequence converges in the ordered field. Use the nontrivial bisection above. Define $c_{2n+1}=a_n$ and $c_{2n+2}=b_n$ for $n\ge 0$.`,String.raw`Construct sup S.`,[
 {title:'Prove the interlaced sequence is Cauchy',body:String.raw`For $ε>0$, AP gives N with $b_N-a_N<ε$. If $p,q\ge 2N+1$, both $c_p,c_q$ are endpoints from stages at least N, hence lie in $[a_N,b_N]$. Thus $|c_p-c_q|\le b_N-a_N<ε$.`,why:'统一小区间直径控制任意两晚项，这才是完整 Cauchy 条件。'},
 {title:'Use the assumed convergence principle',body:String.raw`Let $c_j\to L$. The two endpoint subsequences satisfy $a_n\to L$ and $b_n\to L$ by subsequence inheritance.`,why:'不预设区间套公共点，目标由当前 Cauchy 假设提供。'},
 {title:'Show L is an upper bound',body:String.raw`For any $x\in S$, $x\le b_n$ for every n. Passing the nonstrict inequality to the endpoint limit gives $x\le L$.`,why:'每个右端本来就是共同上界。'},
 {title:'Show no smaller upper bound exists',body:String.raw`If $u<L$ were an upper bound, $a_n\to L$ implies $a_n>u$ eventually. Since $a_n$ is not an upper bound, some $x\in S$ has $x>a_n>u$, a contradiction.`,why:'用“不是上界”提供实际越界成员，不错误假设 a_n∈S。'}
 ],String.raw`Thus $L=\operatorname{sup}$ S; the maximum case was already covered.`)),
 s('reverse-links','Monotone convergence and BW recover completeness with their stated routes','不要把 Cauchy 单独列为本篇已证等价','逻辑强度与图示箭头逐条对应。',
 p(String.raw`若把 MCT 当作起点，单调子列构造加 MCT 给数列 BW，再推集合 BW，最终取回确界公理。若把数列 BW 当起点，则从互异集合点构成数列即可进入同一条集合 BW 反向链。`),
 p(String.raw`AP 加区间套也可直接对二分区间取共同点，再验证最小上界。AP 单独不够，Q 即为反例；本篇不将条件合取里的任一项随意删去。`)),
 s('meaning','Completeness makes internally coherent approximations land in the domain','不是所有邻近估计都自带存在性','构造与尺度、目标归属各有职责。',
 p(String.raw`二分构造给合法端点，AP 给可任意小的宽度，Cauchy 假设给域内目标，次序验证给最小上界。将四个职责分开，才能知道在哪一步使用了哪条公理。`),
 p(String.raw`后续无限级数也先形成有限部分和，再借完备性把 Cauchy 尾部变成实数和。形式符号可以启发直觉，实际存在仍由这条链承担。`))
 ],takeaways:['数列形式的完备性等价需要明确同域与公理背景。','AP 加 Cauchy 收敛可通过二分交错端点构造确界。','Cauchy 用同一区间直径控制任意晚项对，不能只看相邻差。','左端保持不是上界，右端保持上界，足以验证目标最小性。'],connections:[{id:'completeness-equivalences',reason:'与前面的集合 BW、AP、区间套网络衔接。'},{id:'cauchy-criterion',reason:'Cauchy 收敛原则在实数中已由 BW 建立。'},{id:'monotone-convergence',reason:'确界公理与单调收敛互相提供存在性。'}]
}
];
