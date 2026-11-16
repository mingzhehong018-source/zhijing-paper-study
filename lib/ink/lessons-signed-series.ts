import {type DeepLesson,section as s,p,m,callout,table,proof} from './lesson-types';

export const signedSeriesLessons:DeepLesson[]=[
{
  "id": "absolute-convergence",
  "minutes": 25,
  "sourcePages": [
    84,
    84
  ],
  "sourceRefs": [
    "Definition 8.20; Remark 8.21 · printed p.84",
    "Teaching expansion: finite tail budgets, comparison and the distinction between total variation and net displacement"
  ],
  "lead": "最后停在离起点不远的地方，不代表一路走得少。正负抵消能让净结果稳定，却可能把巨大的总变动藏起来。",
  "sections": [
    {
      "id": "definition",
      "title": "Near the start after an unbounded journey",
      "zh": "结果没怎么动，过程就没有消耗吗？",
      "summary": "同时记录净位移与总路程，看清抵消究竟隐藏了什么。",
      "blocks": [
        {
          "type": "p",
          "text": "设想沿一条直线行走，依次向右1米、向左1/2米、向右1/3米、向左1/4米……。每次折返都更短。你会关心两个不同结果：最后离起点多远，以及这一路总共走了多远。"
        },
        {
          "type": "math",
          "tex": "a_n=\\frac{(-1)^{n+1}}n,\\qquad S_m=\\sum_{n=1}^m a_n,\\qquad T_m=\\sum_{n=1}^m|a_n|=\\sum_{n=1}^m\\frac1n."
        },
        {
          "type": "p",
          "text": "净位置Sₘ会趋向有限目标，这一点要由后面的Leibniz判别证明；总路程Tₘ却是已经研究过的调和部分和，可以超过任意有限距离。因此“最终位置稳定”与“总路程有限”并不等价。无限步是数学模型，用来把两种累计分开。"
        },
        {
          "type": "p",
          "text": "绝对收敛提出更强的问题：先去掉每一步的方向，再累加大小，连这份没有抵消的总量也能否收住？"
        },
        {
          "type": "callout",
          "title": "Absolute convergence",
          "text": "A real series $\\sum_{n=1}^{\\infty}a_n$ is absolutely convergent if the nonnegative series $\\sum_{n=1}^{\\infty}|a_n|$ converges to a finite real number.",
          "tone": "insight"
        },
        {
          "type": "math",
          "tex": "S_m=\\sum_{n=1}^{m}a_n,\\qquad T_m=\\sum_{n=1}^{m}|a_n|,\\qquad |S_m|\\le T_m."
        },
        {
          "type": "p",
          "text": "总路程控制净位移大小，所以有|Sₘ|≤Tₘ；反过来不能用一个很小的净位移证明总路程也小。即使只走有限两步，先向右100米再向左100米，也已经能看见这份信息损失。"
        }
      ]
    },
    {
      "id": "tests",
      "title": "Positive-series tests apply to the magnitude series",
      "zh": "绝对值让比较重新拥有正性",
      "summary": "每个判别的边界条件仍需保留。",
      "blocks": [
        {
          "type": "p",
          "text": "若最终 $|a_n|\\le b_n$，其中 $b_n\\ge0$ 且 $\\sum b_n$ 收敛，比较判别即给绝对收敛。例：$a_n=(-1)^n/n^2$ 的大小恰为收敛的 p 级数项。"
        },
        {
          "type": "p",
          "text": "比值判别应作用于 $|a_{n+1}|/|a_n|$，并先检查分母最终非零。极限小于一给绝对收敛；极限等于一无结论。对 $\\sum r^n$，$|r|<1$ 使大小级数成为正几何级数。"
        }
      ]
    },
    {
      "id": "budget",
      "title": "A small absolute tail controls every signed finite tail",
      "zh": "先控制总量，再允许方向抵消",
      "summary": "统一尾和估计是后续定理的核心。",
      "blocks": [
        {
          "type": "math",
          "tex": "\\left|\\sum_{k=n+1}^{m}a_k\\right|\\le\\sum_{k=n+1}^{m}|a_k|\\qquad(m\\ge n)."
        },
        {
          "type": "p",
          "text": "若绝对值部分和已收敛，右侧对全部足够晚的两个端点都很小。于是有符号部分和满足 Cauchy 条件，再借实数完备性得到实际的和。下一篇会完整展开这一存在性论证。"
        },
        {
          "type": "p",
          "text": "更有用的是把同一比较放在任意一段足够晚的路程上。若连这段总路程都很小，它的净位移一定小；于是稳定不再依赖这段里正负项恰好怎样抵消。这条统一尾部估计，是绝对收敛带来更强稳定性的机制。"
        }
      ]
    },
    {
      "id": "examples",
      "title": "Net cancellation alone does not establish absolute convergence",
      "zh": "交错调和级数区分两种收敛",
      "summary": "通项趋零也无法替代总量控制。",
      "blocks": [
        {
          "type": "table",
          "headers": [
            "Series",
            "Magnitude series",
            "Conclusion"
          ],
          "rows": [
            [
              "$\\sum (-1)^{n+1}/n^2$",
              "$\\sum 1/n^2$",
              "Absolutely convergent"
            ],
            [
              "$\\sum (-1)^{n+1}/n$",
              "$\\sum 1/n$",
              "Convergent by Leibniz; not absolutely convergent"
            ],
            [
              "$\\sum (-1)^n$",
              "$\\sum 1$",
              "Neither series converges"
            ]
          ]
        },
        {
          "type": "p",
          "text": "交错调和级数的原和存在要用 Leibniz 判别，不能因为绝对值级数发散就认定原级数发散。绝对收敛测试成功是强结论，失败则需要继续研究符号结构。"
        }
      ]
    },
    {
      "id": "finite-changes",
      "title": "Finite changes preserve absolute convergence",
      "zh": "绝对值和的数值可变，收敛性质不变",
      "summary": "只需在共同尾部上比较。",
      "blocks": [
        {
          "type": "proof",
          "title": "Absolute convergence is a tail property",
          "given": "Suppose $a_n=b_n$ for every $n>r$, where $r$ is a fixed nonnegative integer.",
          "goal": "Show that $\\sum a_n$ is absolutely convergent if and only if $\\sum b_n$ is.",
          "steps": [
            {
              "title": "Separate the finite discrepancy",
              "body": "For $m\\ge r$, $\\sum_{n=1}^{m}|a_n|-\\sum_{n=1}^{m}|b_n|=\\sum_{n=1}^{r}(|a_n|-|b_n|)=C$, a fixed real number.",
              "why": "前段差异固定后不再随截断长度变化。"
            },
            {
              "title": "Transfer a finite limit",
              "body": "Either magnitude partial-sum sequence converges exactly when the other does, by adding or subtracting $C$.",
              "why": "有限常数平移保持有限收敛，不需要判断原符号如何抵消。"
            }
          ],
          "conclusion": "Finite changes preserve absolute convergence, although the magnitude sums need not be equal."
        }
      ]
    },
    {
      "id": "structure",
      "title": "Absolute convergence buys stability beyond the original order",
      "zh": "稳健性来自可加的误差预算",
      "summary": "后续连接应以定理证明为依据。",
      "blocks": [
        {
          "type": "p",
          "text": "绝对值尾和把剩余影响压成一个统一预算。后面将用它证明有符号和存在、正负贡献分别有限，以及任意双射重排保持同一和。三条结论共享这个估计，却各自仍需论证。"
        },
        {
          "type": "p",
          "text": "反过来，知道原和很接近零不意味着总贡献很小；两个很大的相反项就能净抵消。阅读一个级数时，应同时辨认它是在控制净和，还是在控制逐项大小的总量。"
        }
      ]
    }
  ],
  "takeaways": [
    "净结果的稳定可能依赖抵消；绝对收敛进一步控制所有项大小的总量。",
    "绝对值尾和统一控制全部有符号尾和。",
    "绝对收敛失败不能直接判定原级数发散。",
    "有限前段不影响性质，绝对收敛还将带来重排稳定性。"
  ],
  "connections": [
    {
      "id": "comparison-test",
      "reason": "正项比较可直接作用于逐项绝对值。"
    },
    {
      "id": "absolute-implies",
      "reason": "统一尾和估计通过 Cauchy 准则建立原和。"
    },
    {
      "id": "conditional",
      "reason": "原和存在而大小总量无穷是另一种收敛。"
    }
  ]
},
{
 id:'absolute-implies',minutes:27,sourcePages:[84,84],sourceRefs:['Theorem 8.22 · printed p.84','Teaching expansion: explicit Cauchy proof, finite-sum triangle bound and proof dependence on real completeness'],
 lead:"若连不抵消的总变动都能收住，允许抵消的净变化自然也能稳定。三角不等式把这种直觉变成统一尾部估计。",
 sections:[
 s('statement','Absolute convergence implies ordinary convergence in R','结论是存在有限实数和','原和不等于绝对值和。',
 {"type":"p","text":"任何一段行走的净位移大小都不超过这段总路程。若足够晚的任意一段路程都很小，同一段净位移也必然很小。"},
        {"type":"p","text":"将绝对值级数的 Cauchy 控制传给原级数，再借实数完备性得到收敛。结论不是说净位移等于路程，而是用后者控制前者。"},
        callout('Absolute convergence theorem',String.raw`If $\sum_{n=1}^{\infty}|a_n|$ converges for real terms $a_n$, then $\sum_{n=1}^{\infty}a_n$ converges to a finite real number.`),
 p(String.raw`全为非负项时两者相同；一般变号时，绝对值和记录总大小，原和允许抵消。定理给存在性和误差控制，并不声称它们的数值相等。`)),
 s('proof','Finite triangle inequalities create a Cauchy sequence','从已经存在的大小和出发','不预先写出尚未证明存在的原和。',
 proof('Absolutely convergent real series converge',String.raw`Let $T_m=\sum_{k=1}^{m}|a_k|$ converge in $\mathbb R$. Define $S_m=\sum_{k=1}^{m}a_k$.`,String.raw`Prove that $(S_m)$ converges to a finite real limit.`,[
 {title:'Choose a uniform magnitude-tail threshold',body:String.raw`Given $\varepsilon>0$, the Cauchy property of $(T_m)$ gives $N$ such that $|T_m-T_n|<\varepsilon$ whenever $m,n\ge N$.`,why:'大小部分和已经收敛，因此能同时控制全部晚端点。'},
 {title:'Control every signed partial-sum difference',body:String.raw`For $m\ge n\ge N$, $|S_m-S_n|=|\sum_{k=n+1}^{m}a_k|\le\sum_{k=n+1}^{m}|a_k|=T_m-T_n<\varepsilon$. If $n>m$, interchange them.`,why:'三角不等式只用于有限和，没有交换无限求和或假设原和存在。'},
 {title:'Invoke real Cauchy completeness',body:String.raw`Thus $(S_m)$ is Cauchy. The real Cauchy criterion supplies $S\in\mathbb R$ with $S_m\to S$.`,why:'有限估计保证内部一致，实数完备性负责真正提供域内目标。'}
 ],String.raw`By the definition of a series sum, $\sum_{n=1}^{\infty}a_n=S$.`)),
 s('triangle','The sum is bounded by the total magnitude','先有限三角不等式，再取极限','这是有条件的无限三角不等式。',
 proof('The absolute value of the sum is at most the magnitude sum',String.raw`Assume absolute convergence. Write $S_m\to S$ and $T_m\to T$ as above.`,String.raw`Prove $|S|\le T$.`,[
 {title:'Use the finite inequality',body:String.raw`For every $m$, $|S_m|\le T_m$. Also $\big||S_m|-|S|\big|\le|S_m-S|$, so $|S_m|\to|S|$.`,why:'绝对值连续性可直接由反三角不等式得到。'},
 {title:'Pass the nonstrict inequality to the limit',body:String.raw`The order-limit theorem gives $|S|\le T$.`,why:'有限级数不等式在两个有限极限都存在后才进入无限结论。'}
 ],String.raw`$\left|\sum a_n\right|\le\sum |a_n|$. Equality is not required.`)),
 s('errors','The remaining magnitude sum bounds the signed remainder','固定截断后再放开远端','误差界比仅知道和存在更实用。',
 m(String.raw`\left|S-S_N\right|\le\sum_{n=N+1}^{\infty}|a_n|=T-T_N.`),
 p(String.raw`对固定 $N$，先对每个有限 $m>N$ 使用 $|S_m-S_N|\le T_m-T_N$，再令 $m\to\infty$。因此可以从一个容易估算的正项尾和得到原和的可靠误差界。`),
 p(String.raw`例如 $a_n=(-1)^n/n^2$，可用 $\sum_{n>N}1/n^2\le1/N$ 给一个绝对收敛误差界。若再利用交错结构，Leibniz 会给更紧的 $1/(N+1)^2$；不同结构可提供不同精度。`)),
 s('converse','Ordinary convergence does not force absolute convergence','条件收敛是严格反例','不能把充分条件翻转成必要条件。',
 p(String.raw`交错调和级数由 Leibniz 判别收敛，但其绝对值级数为发散的调和级数。因此“原和有限”不足以使正负贡献分别有限。`),
 p(String.raw`也不能通过“部分和有界”反推绝对收敛：$\sum(-1)^n$ 的部分和有界却连原和也不存在。有界、Cauchy、绝对值总量有界对应三种不同信息。`)),
 s('alternative','Positive and negative contributions give a second route','分别存在后才可相减','任何无穷减无穷都不是本定理的运算。',
 p(String.raw`定义 $a_n^+=\max(a_n,0)$、$a_n^-=\max(-a_n,0)$。因 $0\le a_n^\pm\le|a_n|$，正项比较使两部分的和分别有限，再对有限部分和恒等式 $S_m=P_m-N_m$ 取极限，也可证明收敛。`),
 p(String.raw`这条路线需要先确认两个极限都有限，不能把条件收敛写成两个无穷总量直接相减。下一篇会把这组分解和失效边界完整说明。`))
 ],takeaways:['绝对值有限尾和控制有符号有限尾和。','Cauchy 准则与实数完备性提供原和存在性。','全局和与截断误差都受相应绝对值和约束。','逆命题不成立，两个发散正贡献不能直接相减。'],connections:[{id:'series-cauchy',reason:'有限尾和的统一估计就是级数 Cauchy 条件。'},{id:'positive-negative-parts',reason:'正负非负部分提供另一条存在性证明。'},{id:'rearrangements',reason:'同一绝对值尾预算将控制任意重排。'}]
},
{
 id:'positive-negative-parts',minutes:29,sourcePages:[84,85],sourceRefs:['Positive and negative parts; equations (8.4)–(8.5) · printed pp.84–85','Corrections: a negative-part magnitude is (|a_n|−a_n)/2; magnitude partial sums require |a_n|','Teaching expansion: the two-divergent-contributions conclusion for conditional convergence'],
 lead:"净结果稳定，正向累计与负向累计却可能都无界。把两边分开记，才能看出稳定来自各自有限，还是来自持续抵消。",
 sections:[
 {
  "id": "definition",
  "title": "A finite net result can hide two unbounded totals",
  "zh": "负部分记录大小，所以它本身也非负",
  "summary": "先拆有限项，再讨论两边累计的命运。",
  "blocks": [
    {
      "type": "p",
      "text": "变化−3拆成正贡献0、负贡献大小3，用0−3恢复；变化5则拆成5与0。两部分都非负，负号留到恢复净变化时再使用。对任意带符号项，统一公式是："
    },
    {
      "type": "math",
      "tex": "a_n^+=\\max(a_n,0)=\\frac{|a_n|+a_n}{2},\\qquad a_n^-=\\max(-a_n,0)=\\frac{|a_n|-a_n}{2}."
    },
    {
      "type": "math",
      "tex": "a_n=a_n^+-a_n^-,\\qquad|a_n|=a_n^++a_n^-,\\qquad a_n^+a_n^-=0."
    },
    {
      "type": "p",
      "text": "逐项与有限累计都可以这样拆。到了无限总量，若净级数条件收敛，正负两边的大小累计都会趋于正无穷；不能再把它们当成两个有限数来相减。下面保留有限截断，严格说明这份“靠抵消稳定”的结构。"
    }
  ]
},
 s('partial-sums','Four partial sums are linked by finite identities','先逐项分解，再有限相加','不对未知的无限和提前运算。',
 m(String.raw`P_m=\sum_{n=1}^{m}a_n^+,\quad N_m=\sum_{n=1}^{m}a_n^-,\quad S_m=\sum_{n=1}^{m}a_n,\quad T_m=\sum_{n=1}^{m}|a_n|.`),
 m(String.raw`S_m=P_m-N_m,\quad T_m=P_m+N_m,\quad P_m=\frac{T_m+S_m}{2},\quad N_m=\frac{T_m-S_m}{2}.`),
 p(String.raw`$P_m,N_m,T_m$ 都非减；$S_m$ 一般不单调。净和有限只要求差稳定，绝对收敛则要求总量有限。第二个定义中的逐项绝对值不能省略。`)),
 s('absolute','Absolute convergence means both contributions have finite totals','非负比较负责正向','两个有限极限负责反向。',
 proof('Absolute convergence is equivalent to two finite part sums',String.raw`Use the nonnegative parts above for a real series.`,String.raw`Show that $\sum|a_n|$ converges if and only if both $\sum a_n^+$ and $\sum a_n^-$ converge.`,[
 {title:'From a finite magnitude total to both parts',body:String.raw`If $\sum|a_n|$ converges, the bounds $0\le a_n^\pm\le|a_n|$ and positive comparison imply convergence of both part series.`,why:'非负部分永远不超过逐项总大小，可以直接继承有限上界。'},
 {title:'From two finite totals to absolute convergence',body:String.raw`Conversely, if $P_m\to P$ and $N_m\to N$ with finite real limits, then $T_m=P_m+N_m\to P+N$. Also $S_m\to P-N$.`,why:'这时加减法的两个输入都是有限实数，代数极限定律可合法使用。'}
 ],String.raw`Absolute convergence is precisely finiteness of both positive and negative totals.`)),
 s('conditional','Conditional convergence forces both part totals to infinity','若其中一边有限，另一边也会被净和锁定','不能只有一边无限而净和仍有限。',
 proof('Both parts diverge to positive infinity in the conditional case',String.raw`Assume $S_m\to S\in\mathbb R$ but $\sum|a_n|$ does not converge.`,String.raw`Prove $P_m\to+\infty$ and $N_m\to+\infty$.`,[
 {title:'Exclude a bounded positive part',body:String.raw`If $(P_m)$ were bounded above, monotone convergence would give $P_m\to P$. Then $N_m=P_m-S_m\to P-S$, and $T_m=P_m+N_m$ would converge, a contradiction.`,why:'有限净和加一边的有限总量会迫使另一边也有限。'},
 {title:'Exclude a bounded negative part',body:String.raw`If $(N_m)$ were bounded above, the identity $P_m=S_m+N_m$ would similarly force both parts and then $(T_m)$ to converge.`,why:'对另一边重复相同逻辑，不能只证明至少一边无界。'},
 {title:'Use nonnegative monotonicity',body:String.raw`Both $(P_m)$ and $(N_m)$ are nondecreasing and unbounded above. Hence each tends to $+\infty$.`,why:'非负累计量没有有界振荡的第三种情形。'}
 ],String.raw`The finite signed limit comes from ordered cancellation, not an operation $+\infty-(+\infty)$.`)),
 s('example','Alternating harmonic contributions both grow without bound','每条有限部分和仍有合法差值','共同发散不妨碍特定顺序的净和收敛。',
 p(String.raw`对 $a_n=(-1)^{n+1}/n$，正贡献位于奇数位，负贡献大小位于偶数位。偶数部分 $\sum_{k=1}^{m}1/(2k)=H_m/2\to+\infty$；奇数项满足 $1/(2k-1)\ge1/(2k)$，所以正部分也发散到正无穷。`),
 p(String.raw`与此同时，原交错部分和有有限极限。正确对象是每个截断的差 $P_m-N_m$，再令共同截断指标变大；把两条无限正项和拆开后直接相减会丢失这个同步规则。`)),
 s('rearrangement','Separate infinite supplies explain conditional rearrangements','每边都有足够贡献越过任意目标','误差缩小还需要原通项趋零。',
 p(String.raw`条件收敛保证正、负贡献各有无限供应，因此可以连续取正项越过目标，再取负项落到目标之下。每次越界的最后一项又越来越小，这给任意目标重排的构造基础。`),
 p(String.raw`绝对收敛时，两边总量有限，尾部再怎样穿插也只能动用很小的剩余预算。这两种结构上的差别，比单看正负交替外观更能解释顺序稳定性。`))
 ],takeaways:['负部分是非负大小，恢复原项用正部分减负部分。','绝对收敛等价于两部分的正项和分别有限。','条件收敛迫使正负两条累计总量都趋正无穷。','无限减无限不是运算；必须保留有限截断和求极限的规则。'],connections:[{id:'positive-bounded',reason:'非负累计量有界即收敛，无界即趋正无穷。'},{id:'conditional',reason:'条件收敛对应两边总量无限但原序净和有限。'},{id:'rearrangements',reason:'两个无限供应与通项趋零支持越界构造。'}]
},
{
 id:'conditional',minutes:25,sourcePages:[85,85],sourceRefs:['Example 8.27 · printed p.85; teaching expansion: conditional-convergence terminology','Teaching expansion: signed Cauchy tails versus magnitude tails; order dependence is a possibility, not a claim about every permutation'],
 lead:"一个无限净额可以存在，却依赖正负抵消维持。条件收敛保留这种稳定，也暴露它比绝对收敛更脆弱的地方。",
 sections:[
 s('definition','Convergence and failure of absolute convergence are both required','两条都必须验证','不是给任何变号级数的名称。',
 {"type":"p","text":"依次走 +1、−1/2、+1/3、−1/4……，净位移趋向有限目标，总路程却是发散的调和和。模型用来区分两类累计，不代表真实人能完成无限步。"},
        {"type":"p","text":"conditional convergence 必须同时证明原级数收敛、绝对值级数不收敛。仅看到负号或绝对值判别失败，还没有完成这两项要求。"},
        callout('Conditional convergence',String.raw`A real series $\sum a_n$ is conditionally convergent if $\sum a_n$ converges to a finite real number while $\sum|a_n|$ does not converge.`),
 p(String.raw`对于非负大小级数，不收敛就意味着部分和趋正无穷。但原有符号级数的有限和仍要单独建立；“含负号”或“绝对值测试失败”都不足以完成定义。`)),
 s('example','The alternating harmonic series meets both conditions','一边用交错结构，一边用调和发散','不需要预知其精确数值。',
 proof('The alternating harmonic series is conditionally convergent',String.raw`Let $a_n=(-1)^{n+1}/n$.`,String.raw`Verify convergence and failure of absolute convergence.`,[
 {title:'Check every Leibniz hypothesis',body:String.raw`The magnitudes $b_n=1/n$ are nonnegative, nonincreasing and tend to zero. The Leibniz theorem therefore gives a finite sum $S$.`,why:'交错外观只是第一步；大小递减与趋零共同提供收敛保证。'},
 {title:'Identify the magnitude series',body:String.raw`For every $n$, $|a_n|=1/n$. The harmonic series diverges to $+\infty$, so absolute convergence fails.`,why:'这条正项发散结论与原和存在同时成立，没有矛盾。'}
 ],String.raw`Thus $\sum(-1)^{n+1}/n$ is conditionally convergent. Its exact sum is not needed here.`),
 p(String.raw`它的偶数部分和非减且首个为 $1-1/2=1/2$，故 $S\ge1/2>0$。这个简单正下界已经足以在重排例子里区分 $S$ 与 $S/2$。`)),
 s('tails','Signed tails are uniformly small while magnitude tails are not','Cauchy 精确表达“抵消后稳定”','总路程无穷并不等于净位置不稳定。',
 m(String.raw`\forall\varepsilon>0\ \exists N\ \forall m\ge n\ge N:\quad \left|\sum_{k=n+1}^{m}a_k\right|<\varepsilon.`),
 p(String.raw`这是任何收敛级数都满足的有符号尾和条件。条件收敛时，把绝对值移入逐项后，大小部分和不是 Cauchy，所以存在固定正精度，使任意晚起点以后仍能找到一个大小总量不小的有限尾段。`),
 p(String.raw`不能将 $|\sum a_k|$ 与 $\sum|a_k|$ 互换；三角不等式只给前者不超过后者，没有反向控制。`)),
 s('parts','Neither positive nor negative total is finite','有限净和由原截断顺序组织','不允许拆成两个独立的无穷和。',
 p(String.raw`正负部分定理给 $P_m\to+\infty$ 与 $N_m\to+\infty$，而共同截断的差 $P_m-N_m\to S$。这里有定义的有限截断差不等于对两个扩充实数直接做减法。`),
 p(String.raw`非负级数不可能条件收敛，因为逐项绝对值根本没改变原级数。最终同号级数也不可能条件收敛：有限前段不改变绝对收敛性质，而同号尾部收敛即大小尾部收敛。`)),
 s('order','Some rearrangements change the sum, but many preserve it','顺序依赖是一种失去的保证','不是每次换位都会改变极限。',
 p(String.raw`条件收敛失去“每个双射重排都保持同一和”的普遍保证。恒等排列显然保留和，任意有限置换在足够晚的部分和也与原序完全相同，因此同样保留和。`),
 p(String.raw`但可对交错调和级数按“一正两负”重新排列，得到不同的有限和；更一般的越界构造能达到任意实数目标。下一篇用有限部分和证明这些结论，避免形式上的无限移项。`)),
 s('diagnosis','Failure of a stronger test leaves the original question open','区分无结论、发散与条件收敛','每一步都有自己的证明义务。',
 table(['Known information','What follows','What still needs proof'],[['Magnitude series converges','Original series converges absolutely','No separate conditional case'],['Magnitude series diverges','Absolute convergence fails','Whether signed partial sums converge'],['Signed partial sums converge; magnitude series diverges','Conditional convergence','The effect of any particular rearrangement']]),
 p(String.raw`例如 $a_n=(-1)^n$ 虽有正负抵消，却因通项不趋零而发散，不能称为条件收敛。比较、比值或绝对收敛判别的无结论状态，也不能直接当成发散结论。`))
 ],takeaways:['条件收敛需要原和存在与绝对值和发散两条证据。','有符号尾和仍满足完整 Cauchy 条件。','正负总贡献都无限，原截断顺序组织有限净和。','部分重排改变和，不意味着每个重排都改变和。'],connections:[{id:'leibniz',reason:'完整交错判别提供典型条件收敛例子。'},{id:'positive-negative-parts',reason:'两边总量无限解释符号抵消的结构。'},{id:'rearrangements',reason:'有限部分和可以精确验证改序后的新和。'}]
},
{
 id:'leibniz',minutes:34,sourcePages:[85,85],sourceRefs:['Theorem 8.26 · printed p.85','Teaching expansion: full even/odd monotone proof, remainder sign and a null but nonmonotone divergent alternating example'],
 lead:"只算到第100步，为什么有时能保证：后面无穷多步加起来的误差，还没有第101步大？关键不是尾巴没有了，而是它始终在反向纠正。",
 sections:[
 {
  "id": "statement",
  "title": "An infinite tail controlled by one next term",
  "zh": "没算出的无穷多项，如何被一项管住？",
  "summary": "看相邻部分和怎样从两侧夹住同一个目标。",
  "blocks": [
    {
      "type": "p",
      "text": "对1−1/2+1/3−1/4+⋯，前两步合计1/2，前三步5/6，前四步7/12，前五步47/60。你会发现：偶数步从下方往上走，奇数步从上方往下走，后一步总在纠正上一步的偏离，而且修正幅度越来越小。"
    },
    {
      "type": "math",
      "tex": "S_2\\le S_4\\le\\cdots\\le S_{2k}\\le S_{2k+1}\\le\\cdots\\le S_3\\le S_1,\\qquad S_{2k+1}-S_{2k}=\\frac1{2k+1}\\to0."
    },
    {
      "type": "p",
      "text": "两侧间隙趋零，才把一个共同的和S夹出来。更实用的是，S总落在相邻的Sₘ与Sₘ₊₁之间，所以截断误差不超过两者的距离，也就是下一项幅度。算前100项，误差便不超过1/101；这项保证控制的是整个无限尾部。"
    },
    {
      "type": "callout",
      "title": "Leibniz alternating-series theorem",
      "text": "Let $b_n\\ge0$, $b_{n+1}\\le b_n$ for every $n$, and $b_n\\to0$. Then $\\sum_{n=1}^{\\infty}(-1)^{n+1}b_n$ converges to some $S\\in\\mathbb R$. If $S_m$ is its $m$th partial sum, then $|S-S_m|\\le b_{m+1}$.",
      "tone": "insight"
    },
    {
      "type": "p",
      "text": "这个结论依赖三件事：幅度非负、非递增，并且趋零。交替符号本身不能保证夹持；若只从某一项以后满足条件，就先分离有限前段，再对那段尾部使用定理。下面会分别证明收敛和下一项误差界。"
    }
  ]
},
 s('proof','Even and odd partial sums squeeze one common limit','先给各自单调性，再给交叉界','不能从相邻夹住直接省掉全局有界性。',
 proof('The alternating partial sums converge',String.raw`Assume the hypotheses above. Write $E_k=S_{2k}$ and $O_k=S_{2k-1}$ for $k\ge1$.`,String.raw`Show that the full sequence $(S_m)$ has a finite limit.`,[
 {title:'Establish monotonicity and local order',body:String.raw`$E_{k+1}-E_k=b_{2k+1}-b_{2k+2}\ge0$, while $O_{k+1}-O_k=-b_{2k}+b_{2k+1}\le0$. Also $O_k-E_k=b_{2k}\ge0$, and $E_k\ge0$.`,why:'递减大小让每个完整正负配对非负，同时让相邻奇数上界下降。'},
 {title:'Obtain bounds across all indices',body:String.raw`For any $k,l$, choose $j\ge\max(k,l)$. Then $0\le E_k\le E_j\le O_j\le O_l\le b_1$. Thus $(E_k)$ is bounded above and $(O_k)$ bounded below.`,why:'任意偶数位置都低于任意奇数位置，这才提供两条单调列的全局界。'},
 {title:'Identify their limits',body:String.raw`Monotone convergence gives $E_k\to A$ and $O_k\to B$. Since $O_k-E_k=b_{2k}\to0$, finite-limit algebra gives $B-A=0$. Put $S=A=B$.`,why:'通项趋零负责让两条边界合拢；没有它可停在不同高度。'},
 {title:'Recover every partial sum',body:String.raw`Given $\varepsilon>0$, choose $K$ so both $|E_k-S|<\varepsilon$ and $|O_k-S|<\varepsilon$ for $k\ge K$. Every $m\ge2K$ has one of these forms with index at least $K$, hence $|S_m-S|<\varepsilon$.`,why:'不能仅证明两条子列存在；必须说明奇偶已覆盖所有充分晚的原指标。'}
 ],String.raw`Therefore $\sum(-1)^{n+1}b_n=S$.`)),
 {
  "id": "remainder",
  "title": "Adjacent partial sums bracket the exact sum",
  "zh": "下一项大小控制误差",
  "summary": "还可读出误差方向。",
  "blocks": [
    {
      "type": "proof",
      "title": "The first omitted magnitude bounds the remainder",
      "given": "Keep the hypotheses and notation of the theorem.",
      "goal": "Prove $|S-S_m|\\le b_{m+1}$.",
      "steps": [
        {
          "title": "Locate S between the two parity bounds",
          "body": "All $E_k\\le S\\le O_l$. If $m$ is even, $S_m\\le S\\le S_{m+1}$; if $m$ is odd, $S_{m+1}\\le S\\le S_m$.",
          "why": "完整单调极限证明给出每一对相邻截断对真值的夹持。"
        },
        {
          "title": "Measure the bracket width",
          "body": "In either case $|S-S_m|\\le|S_{m+1}-S_m|=b_{m+1}$. For even $m$ the remainder is nonnegative; for odd $m$ it is nonpositive.",
          "why": "下一项决定区间宽度与误差方向，无需知道精确和。"
        }
      ],
      "conclusion": "The error is at most the magnitude of the first omitted term."
    },
    {
      "type": "p",
      "text": "对交错调和级数，误差至多 $1/(m+1)$。想保证误差小于某个给定精度，可以选 $m$ 使这个界严格小于精度；不能把上界“至多”擅自改成总是严格。"
    },
    {
      "type": "p",
      "text": "因此，想把开头例子的误差压到给定ε以内，不必知道精确的和：只需让下一项1/(m+1)≤ε。这是有条件的可靠估计，不是“下一项小，任何级数尾巴就都小”。"
    }
  ]
},
 s('null-not-enough','Alternation and a null magnitude alone can still diverge','打破递减会累积固定方向的配对差','反例要保留其余假设。',
 m(String.raw`b_{2k-1}=\frac1k,\qquad b_{2k}=\frac1{2k},\qquad S_{2m}=\sum_{k=1}^{m}\left(\frac1k-\frac1{2k}\right)=\frac12H_m\longrightarrow+\infty.`),
 p(String.raw`这条大小列每项非负且趋零，原符号严格交替，却不是非增列：例如 $b_4=1/4<b_5=1/3$。偶数部分和发散已足以排除原级数有限收敛，证明趋零加交替仍不够。`)),
 s('other-boundaries','Each hypothesis has a role, but the test is only sufficient','常数大小说明趋零不能删','递减不成立并不自动判发散。',
 p(String.raw`若 $b_n=1$，大小非负且非增，符号交替，但部分和在一与零之间跳动。这里失败的是趋零，奇偶极限也正好不合拢。`),
 p(String.raw`另一方面，存在不递减的大小列仍使原级数收敛，例如最终被可求和正项控制的变号列。Leibniz 的假设是方便且充分的结构，不是所有收敛交错级数必须满足的刻画。`)),
 s('applications','Check the magnitude sequence before applying an alternating label','符号与大小分开检查','绝对收敛需要另一次判断。',
 p(String.raw`$\sum(-1)^{n+1}/n^p$ 在实数 $p>0$ 时满足 Leibniz 条件；当 $p>1$ 时绝对收敛，当 $0<p\le1$ 时条件收敛。若 $p\le0$，通项不趋零，原级数发散。这里的实数幂性质由后续实数幂构造支撑。`),
 p(String.raw`使用时先写出 $b_n$，再逐条验证非负、最终非增、趋零，最后区分是在建立原和、误差界还是绝对收敛。这三个结论使用的信息并不完全相同。`))
 ],takeaways:['递减大小使偶数部分和升、奇数部分和降。','通项趋零让两条边界合成同一个有限目标。','下一项大小界定误差，奇偶还给误差方向。','交替加趋零不够；判别无结论也不等于发散。'],connections:[{id:'monotone-convergence',reason:'两条有界单调子列给出目标存在。'},{id:'p-series',reason:'决定交错 p 级数是绝对还是条件收敛。'},{id:'conditional',reason:'交错调和级数是严格的条件收敛样本。'}]
},
{
 id:'rearrangements',minutes:38,sourcePages:[84,86],sourceRefs:['Theorem 8.22 and Example 8.27 · printed pp.84–86','Boundary check: the source bound S≥1/2>0 is sufficient to distinguish S from S/2','Teaching expansion: explicit finite-prefix proof for absolute rearrangements and arbitrary-target construction'],
 lead:"没有加项，没有删项，只调整出现顺序，和竟能变成原来的一半。有限加法的交换律，到无限求和时究竟少了什么保证？",
 sections:[
 {
  "id": "definition",
  "title": "Same terms, a different infinite sum",
  "zh": "每一项都还在，结果为什么会改变？",
  "summary": "把无限和视为有限部分和的极限，再检验顺序的影响。",
  "blocks": [
    {
      "type": "p",
      "text": "从交错调和级数开始：正项与负项交替出现。现在改成“取一个尚未用过的正项，再取两个尚未用过的负项”，同时保留各自内部顺序："
    },
    {
      "type": "math",
      "tex": "S=1-\\frac12+\\frac13-\\frac14+\\cdots,"
    },
    {
      "type": "math",
      "tex": "T=1-\\frac12-\\frac14+\\frac13-\\frac16-\\frac18+\\cdots."
    },
    {
      "type": "p",
      "text": "所有正的奇数倒数都恰好出现一次，所有负的偶数倒数也恰好出现一次。这确实只改了顺序。下面的完整计算却会得到T=S/2，而S>0，所以两种和不同。"
    },
    {
      "type": "callout",
      "title": "Rearrangement",
      "text": "Let $\\pi:\\mathbb N\\to\\mathbb N$ be a bijection. The series $\\sum_{k=1}^{\\infty}a_{\\pi(k)}$ is a rearrangement of $\\sum_{n=1}^{\\infty}a_n$. Its partial sums are $T_m=\\sum_{k=1}^{m}a_{\\pi(k)}$.",
      "tone": "insight"
    },
    {
      "type": "p",
      "text": "有限交换律没有失效：它保证同一有限批项相加不因顺序改变。无限求和还要取极限，不同顺序在第m步纳入的是不同一批项。对靠正负抵消才收敛的级数，这个逼近过程本身可能改变目标。"
    },
    {
      "type": "p",
      "text": "绝对收敛提供额外保障：不依赖抵消的尾部总量也受控制，因此重排保持同一和。接下来先证明这种顺序无关，再逐项验证上面的反例。"
    }
  ]
},
 s('absolute','Every rearrangement of an absolutely convergent series has the same sum','先收齐一个有限核心','剩余原尾部的总大小统一控制新顺序。',
 proof('Absolute convergence makes all bijective rearrangements preserve the sum',String.raw`Assume $\sum|a_n|$ converges and $\sum a_n=S$. Let $\pi$ be any bijection.`,String.raw`Prove $T_m\to S$.`,[
 {title:'Choose a small original magnitude tail',body:String.raw`Given $\varepsilon>0$, choose $N$ such that $R_N=\sum_{n>N}|a_n|<\varepsilon$. Let $K=\max\{\pi^{-1}(1),\ldots,\pi^{-1}(N)\}$.`,why:'双射保证有限核心中的每个索引都会在某个有限新位置出现。'},
 {title:'Compare finite sums after the core is present',body:String.raw`Fix $m\ge K$ and choose any $q\ge\max(\{N\}\cup\{\pi(1),\ldots,\pi(m)\})$. In $S_q-T_m$, every selected index cancels and all unselected indices exceed $N$. Thus $|S_q-T_m|\le R_N$.`,why:'只做有限和相消；未选项属于原序绝对值尾部，不假设某个重排已收敛。'},
 {title:'Let the original far endpoint tend to infinity',body:String.raw`For this fixed $m$, let $q\to\infty$. Since $S_q\to S$, we get $|S-T_m|\le R_N<\varepsilon$. This holds for every $m\ge K$.`,why:'统一尾预算与 m 无关，所以提供整条重排部分和的极限。'}
 ],String.raw`Every rearrangement converges to the original sum S.`)),
 {
  "id": "changed-sum",
  "title": "One positive and two negatives change the alternating harmonic sum",
  "zh": "按完整三项块核对有限恒等式",
  "summary": "再补齐块内两种剩余位置。",
  "blocks": [
    {
      "type": "p",
      "text": "为了看清“半个原和”从哪里来，先只算前m个完整三项块。每块中，1/(2j−1)与−1/(4j−2)合成原正项的一半，剩下−1/(4j)也恰是原负项的一半。这个等式每次只有有限项，随后才让m增长。"
    },
    {
      "type": "proof",
      "title": "A bijective rearrangement of the alternating harmonic series sums to S/2",
      "given": "Let $S_m=\\sum_{n=1}^{m}(-1)^{n+1}/n\\to S$, where $S\\ge1/2>0$. Order the terms in blocks $1/(2j-1),-1/(4j-2),-1/(4j)$ for $j\\ge1$.",
      "goal": "Show this rearrangement has sum $S/2\\ne S$.",
      "steps": [
        {
          "title": "Verify that the order is a permutation",
          "body": "Every odd denominator occurs once as $2j-1$. Every even denominator occurs once as either $4j-2$ or $4j$. These three index lists are disjoint and exhaust $\\mathbb N$.",
          "why": "先保证确实仅改变顺序，没有改变项或遗漏指标。"
        },
        {
          "title": "Compute complete block sums finitely",
          "body": "For every $m$, $T_{3m}=\\sum_{j=1}^{m}[1/(2j-1)-1/(4j-2)-1/(4j)]=\\frac12\\sum_{j=1}^{m}[1/(2j-1)-1/(2j)]=S_{2m}/2\\to S/2$.",
          "why": "等式每次都只有有限项，代数化简合法，不在无限和内任意移项。"
        },
        {
          "title": "Control the two positions inside each block",
          "body": "$T_{3m+1}-T_{3m}=1/(2m+1)\\to0$ and $T_{3m+2}-T_{3m}=1/(2m+1)-1/(4m+2)\\to0$. Therefore all three residue classes of partial sums tend to $S/2$, so $T_k\\to S/2$.",
          "why": "仅完整块收敛还不够，必须检查块内偏移消失。"
        },
        {
          "title": "Separate the two targets",
          "body": "Since $S\\ge1/2>0$, we have $S/2\\ne S$.",
          "why": "无需预知精确和，也无需把已得非严格下界加强为严格大于二分之一。"
        }
      ],
      "conclusion": "This conditional series has two different finite sums under two bijective orders."
    }
  ]
},
 s('target','Conditional convergence permits any prescribed real target','教学拓展：轮流越过目标','既需无限供应，也需最后一步越来越小。',
 proof('A conditional real series can be rearranged to any real target',String.raw`Let $\sum a_n$ be conditionally convergent and fix $x\in\mathbb R$. Its positive and negative magnitude totals are both infinite, and $a_n\to0$.`,String.raw`Construct a bijective rearrangement whose partial sums tend to x.`,[
 {title:'Keep the order within each sign list',body:String.raw`List the positive terms and the negative terms in their original index order. Starting from zero, take unused positive terms until the running sum is strictly above $x$, then unused negative terms until it is strictly below $x$, and repeat. If the initial sum is already above $x$, start with a negative block; if it equals $x$, start with a positive block.`,why:'两边总量各自无限，删除有限已用项后仍有足够供应，每次所需越界都在有限步完成。'},
 {title:'Use every term',body:String.raw`After the possible initial block, every crossing requires at least one term of the opposite sign. Infinitely many blocks therefore consume both sign lists in order, eventually reaching every nonzero term. Insert zero terms in their original order, at most one at each block boundary, until all zeros have been used.`,why:'保留符号子列表内部次序且持续取项保证不漏非零项；零项也须安排，才能得到真正双射。'},
 {title:'Make overshoots and undershoots vanish',body:String.raw`At each upward crossing the excess over $x$ is at most the last positive term used; at each downward crossing the deficit is at most the magnitude of the last negative term used. Their original indices tend to infinity, so these bounds tend to zero by $a_n\to0$.`,why:'无限供应只保证能够越过，通项趋零才保证越界不会一直过头。'},
 {title:'Control every intermediate partial sum',body:String.raw`Within each block the running sum is monotone between the preceding and current crossing values. Once both endpoint errors are below $\varepsilon$, every intermediate value has error below $\varepsilon$. Inserted zeros change no value. Thus every sufficiently late partial sum lies within $\varepsilon$ of $x$.`,why:'不能只验证越界位置；块内全体部分和也由同一夹持控制。'}
 ],String.raw`The resulting bijective rearrangement converges to the prescribed real number x.`)),
 s('grouping','Grouping and finite permutations require separate conclusions','分组极限可能隐藏块内振荡','每种操作都回到部分和定义。',
 p(String.raw`任意有限置换只改变有限前段；当全部被移动索引都已进入截断后，新旧部分和完全相同，所以即使条件收敛也保持和。`),
 p(String.raw`把连续有限块合并时，若原级数已收敛，块和部分和是原部分和的子列，因此保留原和。但反向不成立：$1-1+1-1+\cdots$ 按二项成组后块和全零，原部分和仍振荡。还需额外控制块内偏移才能反推。`)),
 s('scope','Nonnegative divergence is also stable under permutations','单调性阻止晚来的负项撤销增长','绝对收敛是有符号情形的普遍稳定保证。',
 p(String.raw`若 $a_n\ge0$ 且原和发散到正无穷，给任意高度 $H$，先取原有限前段使其和大于 $H$；任意双射排列最终收齐这个前段，此后非负性保证部分和不再低于它。因此每个重排也趋正无穷。`),
 p(String.raw`有符号级数则必须看结构。绝对收敛保证任意重排同和；条件收敛允许有同和排列，也允许不同目标的排列。所有结论都在明确的索引双射与有限部分和上建立，不能靠无限符号的外观替代。`))
 ],takeaways:[
  "无限和包含部分和趋近的次序；绝对收敛保证重排稳定，条件收敛的抵消过程可能改变极限。",
  "绝对值尾预算使每个重排保持同一和。",
  "交错调和的一正两负排列可由有限块恒等式得到半和。",
  "条件收敛的两边无限供应与通项趋零支持任意实目标构造。"
],connections:[{id:'absolute-convergence',reason:'总大小有限提供任意顺序下统一的剩余误差界。'},{id:'positive-negative-parts',reason:'条件收敛的两条无限贡献流支持轮流越界。'},{id:'telescoping',reason:'合法有限抵消与不合法无限相消必须区分。'}]
}
];
