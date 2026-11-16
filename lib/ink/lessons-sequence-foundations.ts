import {type DeepLesson,section as s,p,m,callout,table,proof} from './lesson-types';
export const sequenceFoundationLessons:DeepLesson[]=[
{
 id:'sequence-definition',minutes:22,sourcePages:[68,68],sourceRefs:['Definition 7.1; Example 7.2 · printed p.68','Teaching expansion: index/value distinction, repeated terms and finite initial changes'],
 lead:"两条记录出现过的数完全一样，为什么一条收敛，另一条却一直摇摆？数列保存的不只是“有什么”，还有“在哪一次出现”。",
 sections:[
 {
  "id": "definition",
  "title": "The same values can tell different long-term stories",
  "zh": "把记录变成集合，会丢掉哪些信息？",
  "summary": "指标是位置，项是该位置上的值。",
  "blocks": [
    {
      "type": "p",
      "text": "比较1、0、0、0……与1、0、1、0……。两条记录的值域都是{0,1}，第一条却趋零，第二条始终来回。把它们都压成集合{0,1}以后，重复次数与先后位置消失了，长期行为也就无法恢复。"
    },
    {
      "type": "p",
      "text": "数列因此定义为从自然数位置到数值的函数：第n次输入是n，输出是aₙ。即使两项的数值相同，它们也可以位于不同位置。下面分别检查显式规则、递推规则与尾部，始终不把指标和数值混在一起。"
    },
    {
      "type": "callout",
      "title": "Real sequence",
      "text": "A real sequence is a function $a:\\mathbb N\\to \\mathbb R$, n↦$a_n$. We write $(a_n)_{n\\in\\mathbb N}$. The index n is an input position; $a_n$ is the value at that position. The range {$a_n$:$n\\in \\mathbb N$} is a set and forgets order and multiplicity.",
      "tone": "insight"
    }
  ]
},
 s('repetition','Repeated values are still different terms','无限个指标可以只有一个值','集合版 BW 不能直接用于有限值域。',
 p(String.raw`常数列 $a_n$=1 有无限多个项，但值域为 $\{1\}$。交替列 $(-1)^n$ 的值域只有 $\{-1,1\}$，同样有无限多个项。数列长度由指标决定，不等于不同值的数量。`),
 p(String.raw`同一值域也可能有不同极限行为：$b_n=1/n$ 与把每个 $1/n$ 后面插入一个一的数列，值域都为 $\{1/n:n\in \mathbb N\}$，前者趋零，后者有无限多个一而不趋零。`)),
 s('descriptions','Explicit and recursive rules specify different input data','递推需要足够初值','有公式不代表所有指标都合法。',
 table(['Description','Required data','Example'],[['Explicit','One value formula for each allowed n','a_n=1/n, n≥1'],['First-order recurrence','One initial value and iteration','x₀=1, x_{n+1}=(x_n+2)/2'],['Second-order recurrence','Enough initial values for the rule','F₁=F₂=1, F_{n+1}=F_n+F_{n−1}']]),
 p(String.raw`例如 1/(n−1) 在 $n=1$ 没有实值，不能直接称为从一开始的实数列，除非改起点或补上第一项。根式和除法递推也须证明每步都在合法范围。`)),
 s('tail','A tail retains all sufficiently late information','删去有限前项与取任意子列不同','数列极限最终只看整个尾部。',
 p(String.raw`第 N 个尾部是 ($a_N$,$a_{N+1}$,…)。改动有限多个项不会改变极限存在性或极限值，因为检查可以从全部修改位置之后开始。`),
 p(String.raw`任意子列却可能丢掉无限多项，例如交替列的偶数子列恒为一。这能揭示部分行为，但不能自动替代原数列的全部尾部。后面会用严格递增指标正式定义子列。`)),
 s('bounds','Boundedness belongs to the value set','一个共同界检查全部指标','逐项有限不是共同有界。',
 callout('Bounded sequence',String.raw`A sequence is bounded if $\exists M>0\ \forall n\in\mathbb N:\ |a_n|\le M$. This is exactly boundedness of its range in R.`),
 p(String.raw`$a_n=n$ 的每一项都是有限实数，却没有共同界。$a_n=(-1)^n/n$ 则全部在 $[-1,1]$ 内。是否重复、是否无穷多不同值、是否有界，是三项独立问题。`)),
 s('function-link','Index-domain continuity does not imply convergence at infinity','每个整数位置都孤立','数列收敛是尾部问题。',
 p(String.raw`任意函数 $a:\mathbb N\to \mathbb R$ 在定义域 N 的每个成员处都连续，因为自然数点孤立。但 $a_n=n$ 或 $(-1)^n$ 并不有限收敛。这不矛盾：逐点连续与 n→+∞ 的尾部极限谈的是不同位置。`),
 p(String.raw`数列让函数语言保留最简单的离散输入。下一篇把有限点的 ε–δ 改成“从某个指标以后，全部项都满足误差”，于是每个阈值背后的全称保证会更清楚。`))
 ],takeaways:['数列是 N 到 R 的函数，指标与项分开。','值域会丢掉顺序与重复次数。','递推与显式规则都须逐项定义良好。','尾部控制不同于任意子列或孤立指标处连续。'],connections:[{id:'function-definition',reason:'数列是特殊定义域上的函数。'},{id:'sequence-limit',reason:'收敛要求整个尾部进入目标窗口。'},{id:'recurrence',reason:'迭代规则需要初值与不变范围保证合法性。'}]
},
{
  "id": "sequence-limit",
  "minutes": 35,
  "sourcePages": [
    68,
    69
  ],
  "sourceRefs": [
    "Definition 7.3; Example 7.5(1) · printed pp.68–69",
    "Teaching expansion: explicit thresholds, complete negation and finite edits"
  ],
  "lead": "异常越来越罕见，系统就一定正在趋于稳定吗？收敛不仅问坏情况多久发生一次，更问再往后是否还会出现同样大的偏离。",
  "sections": [
    {
      "id": "start-here",
      "title": "Rarer failures do not necessarily mean convergence",
      "zh": "一年难遇一次的异常，为什么仍能阻止收敛？",
      "summary": "先区分发生频率与偏离幅度，再读懂整个尾部的保证。",
      "blocks": [
        {
          "type": "p",
          "text": "设想一条无限的系统误差记录：只在第1、4、9、16、25……天出现大小为1的故障，其余天误差为0。故障之间的间隔越来越长，前 n 天的故障比例也趋零。看很长一段平静记录，你很容易认为误差正在趋零。"
        },
        {
          "type": "math",
          "tex": "a_n=\\begin{cases}1,&n=k^2\\text{ for some }k\\in\\mathbb N,\\\\0,&\\text{otherwise}.\\end{cases}"
        },
        {
          "type": "p",
          "text": "但给出容差 ε=1/2，任凭把起点 N 推多晚，后面仍能找到一个平方数编号的故障日，它的误差1没有变小。趋零的要求因而失败：它承诺的是从某处起的每一次都达标，不能用“绝大多数达标”替换。"
        },
        {
          "type": "p",
          "text": "将故障日的误差也改成1/n，就会得到不同结果：此时每一天的误差都在0与1/n之间，异常虽然仍无限出现，其幅度也一起缩小。关键不是必须从此再无异常，而是任意精度最终都能控制全部后项。"
        },
        {
          "type": "p",
          "text": "用1/n这个更简单的模型练习误差带：要求离零小于0.1，从第11项开始全部满足；要求小于0.01，则从第101项开始满足。图中 n 是位置，aₙ 是误差，|aₙ−L|是到固定目标L的距离。"
        },
        {
          "type": "visual",
          "kind": "sequence-tail"
        }
      ]
    },
    {
      "id": "definition",
      "title": "Definition: a sequence of dependent choices",
      "zh": "把刚才的承诺精确写出来",
      "summary": "先给误差，随后固定起点，最后检查所有后续位置。",
      "blocks": [
        {
          "type": "callout",
          "title": "Convergence",
          "text": "We write $a_n\\to L\\in\\mathbb R$ if $\\forall\\varepsilon>0\\ \\exists N\\in\\mathbb N\\ \\forall n\\ge N:\\ |a_n-L|<\\varepsilon$. The threshold N may depend on ε and the fixed sequence, but not on the later index n.",
          "tone": "insight"
        },
        {
          "type": "table",
          "headers": [
            "Choice",
            "Meaning and dependence"
          ],
          "rows": [
            [
              "$L$",
              "固定的目标，不随 n 或 ε 改变。"
            ],
            [
              "$\\varepsilon>0$",
              "任意正误差；每一种精度都要有办法。"
            ],
            [
              "$N\\in\\mathbb N$",
              "依赖已给的误差与固定数列，控制一整段尾部。"
            ],
            [
              "$\\forall n\\ge N$",
              "N 固定后，此后的每个位置都必须通过。"
            ]
          ]
        },
        {
          "type": "p",
          "text": "任意误差排除了固定残余偏差；整个尾部排除了任意晚仍出现的坏项。定义不要求方向一致、误差逐项减小，或某项真的等于目标。"
        }
      ]
    },
    {
      "id": "proof",
      "title": "Discover the threshold, then verify it",
      "zh": "先从目标反推，再写完整证明",
      "summary": "这里选 N 的办法来自对误差不等式的整理。",
      "blocks": [
        {
          "type": "math",
          "tex": "\\left|\\frac1n-0\\right|<\\varepsilon\\quad\\Longleftrightarrow\\quad n>1/\\varepsilon."
        },
        {
          "type": "p",
          "text": "要让此后所有 n 都超过 1/ε，只需把起点 N 放在它后面。Archimedean property（阿基米德性质，AP）保证这样的自然数存在。反推用来发现选择；正式证明按定义的顺序验证。"
        },
        {
          "type": "proof",
          "title": "The reciprocal sequence converges to zero",
          "given": "Let $a_n=1/n$ for $n\\ge 1$.",
          "goal": "Show $a_n\\to0$.",
          "steps": [
            {
              "title": "Choose a threshold after the error",
              "body": "Given $\\varepsilon >0$, AP supplies $N\\in \\mathbb N$ with $N>1/\\varepsilon $.",
              "why": "不是取可能非整数的 1/ε 作指标，而是选严格超过它的自然数。"
            },
            {
              "title": "Check every later index",
              "body": "For $n\\ge N$, |$a_n$−0|=$1/n\\le 1/N<\\varepsilon $.",
              "why": "从一个阈值的严格界通过倒数单调控制整个尾部。"
            }
          ],
          "conclusion": "Thus $a_n\\to 0$."
        },
        {
          "type": "pause",
          "question": "误差为0.1时，N=10 与 N=11 的区别在哪里？",
          "answer": "本篇检查 n≥N 且要求误差严格小于。N=10 时第10项正好等于0.1，失败；N=11 时所有 n≥11 都满足 1/n≤1/11<0.1。更大的 N 也有效。"
        }
      ]
    },
    {
      "id": "contrast-examples",
      "title": "Change one feature at a time",
      "zh": "把几个容易混淆的要求分开",
      "summary": "分别改变是否取到目标、方向与完整尾部控制。",
      "blocks": [
        {
          "type": "table",
          "headers": [
            "Sequence",
            "Behaviour",
            "What it teaches"
          ],
          "rows": [
            [
              "$1/n$",
              "$a_n\\to0$，每一项都不等于零。",
              "极限可以永远没有被取到。"
            ],
            [
              "$(-1)^n/n$",
              "$a_n\\to0$，符号持续交替。",
              "每一步方向一致并非必要；误差幅度受控即可。"
            ],
            [
              "$a_{2k}=0,\\ a_{2k-1}=1$",
              "不收敛到零，也没有其他有限极限。",
              "无限多项命中目标，仍无法控制整个尾部。"
            ]
          ]
        },
        {
          "type": "p",
          "text": "对交错的0、1数列，取 ε=1/2，无论 N 多晚，后面仍有项等于1，所以不能趋零。它也不能趋向其他有限目标：若趋于 L，取 ε=1/3，则同一尾部中的0与1到 L 的距离都小于1/3，与三角不等式矛盾。"
        }
      ]
    },
    {
      "id": "negation",
      "title": "A fixed tolerance can defeat every proposed starting index",
      "zh": "坏项可以出现得任意晚",
      "summary": "否定某目标与否定所有目标分开。",
      "blocks": [
        {
          "type": "math",
          "tex": "a_n\\not\\to L\\iff\\exists\\varepsilon_0>0\\ \\forall N\\in\\mathbb N\\ \\exists n\\ge N:\\ |a_n-L|\\ge\\varepsilon_0."
        },
        {
          "type": "p",
          "text": "这不要求每个晚项都坏，只要求无论从哪里开始，总还有一个坏项。若要说没有有限极限，还需对所有 L 排除，或通过唯一性、不同子列行为等工具完成整体否定。"
        },
        {
          "type": "p",
          "text": "平方日故障精确地实现了上面的否定：固定 ε₀=1/2，对每个 N 再选 k 使 k²≥N，取 n=k²。这个坏位置可以随 N 改变；不需要同一个故障永远留在未来。"
        }
      ]
    },
    {
      "id": "finite-changes",
      "title": "Finite changes and stronger quantifiers",
      "zh": "理解定义的适用边界",
      "summary": "有限前段可以忽略；固定一个起点满足所有精度则强得多。",
      "blocks": [
        {
          "type": "p",
          "text": "若两数列从某个 N₀ 以后逐项相同，已知其中一个趋 L，给 ε 后取其阈值与 N₀ 的最大值，另一个就满足同样误差。反向一样，故极限存在性和值均不变。"
        },
        {
          "type": "p",
          "text": "例如首项是十亿，后面是 $1/n$，仍趋零。但整个数列的共同界需要把这项十亿算进去；尾部极限与全项界的量词范围不同。"
        },
        {
          "type": "p",
          "text": "若 $|a_n-L|\\le C/n$，$C>0$ 固定，选 $N>C/\\varepsilon $ 就足够。更大的 N 同样有效，证明无需找最早进入精度带的指标。"
        },
        {
          "type": "p",
          "text": "若试图选一个固定 N 对所有 $\\varepsilon >0$ 都有效，则每个 $n\\ge N$ 的误差必须为零，等于要求数列最终恒为 L。这比一般收敛强得多，说明量词不能交换。"
        }
      ]
    },
    {
      "id": "explain-without-the-picture",
      "title": "Explain a new case without the picture",
      "zh": "离开误差带图，能否自己说明理由",
      "summary": "保留一个判断依据，再用新例子检验它。",
      "blocks": [
        {
          "type": "pause",
          "question": "如果对每一个正误差ε，超出误差带的位置都只有有限多个，这能否替代收敛定义？若只对一个误差带成立呢？",
          "answer": "对每一个ε都成立时可以：把起点放在这有限多个坏位置之后，就控制整个尾部；没有坏位置时取任意起点。反之，收敛给出的起点之前只有有限多个位置。若只对一个ε成立则不够，例如常数误差0.01能一直落在0.1的误差带内，却不会趋零。"
        }
      ]
    }
  ],
  "takeaways": [
    "异常的频率趋零，不等于误差趋零；收敛要求每种精度都能控制整个尾部。",
    "证明整个无限尾部要用估计；有限图示与单个好项都不能代替全称保证。"
  ],
  "connections": [
    {
      "id": "quantifier-negation",
      "reason": "反例构造遵循 ε₀、N、n 的选择顺序。"
    },
    {
      "id": "archimedean",
      "reason": "任意精度需要足够大自然数阈值。"
    },
    {
      "id": "sequence-uniqueness",
      "reason": "定义进一步推出唯一性、保号与夹逼。"
    }
  ]
},
{
 id:'sequence-infinity',minutes:25,sourcePages:[68,69],sourceRefs:['Definition 7.3(ii)–(iv); Example 7.5(2) · printed pp.68–69','Teaching expansion: unboundedness versus tail escape and signed versus unsigned infinity'],
 lead:"记录会超过任何高度，却仍可能不趋于无穷。区别不在最高冲过哪里，而在后来还会不会回来。",
 sections:[
 {
  "id": "definitions",
  "title": "Arbitrarily high does not mean eventually high",
  "zh": "无界只保证能超过，趋无穷还保证最终不再落回",
  "summary": "把“存在一个大项”与“全部足够晚的项都大”分开。",
  "blocks": [
    {
      "type": "p",
      "text": "看1、0、2、0、3、0……。给再高的阈值，总能找到超过它的项，所以数列无上界；但无论从哪一天开始看，后来总还有零。它没能最终留在任意高阈值之上。"
    },
    {
      "type": "math",
      "tex": "a_n\\to+\\infty\\iff\\forall H>0\\ \\exists N\\ \\forall n\\ge N:\\ a_n>H."
    },
    {
      "type": "math",
      "tex": "a_n\\to-\\infty\\iff\\forall H>0\\ \\exists N\\ \\forall n\\ge N:\\ a_n<-H."
    },
    {
      "type": "p",
      "text": "作为对比，1、2、3……才对每个H都有一个从此以后全部合格的N。∞不是另一个实数终点，这份定义记录的是整段尾部跨过每个有限阈值的方式。绝对值趋无穷还可能正负交替，符号要另行检查。"
    }
  ]
},
 s('proof','The natural sequence escapes every finite height','AP 再配合尾部顺序','只证明无上界还差整个尾部。',
 proof('The natural numbers tend to positive infinity',String.raw`Let $a_n=n$.`,String.raw`Prove $a_n\to+\infty$.`,[
 {title:'Choose the threshold index',body:String.raw`Given H>0, AP gives $N\in \mathbb N$ with $N>H$.`,why:'先击败指定高度，而非要求一个自然数超过所有实数。'},
 {title:'Use increasing indices',body:String.raw`For every $n\ge N$, $a_n=n\ge N>H$.`,why:'指标的次序让一次越过变成此后全部越过。'}
 ],String.raw`Hence n→+∞.`)),
 s('unbounded','Unboundedness permits repeated returns','大项存在与后项全大不同','反例可以向上无界却不断回零。',
 p(String.raw`定义 $a_{2k}=2k$、$a_{2k-1}=0$。它向上无界，但任意晚处仍有零项，不能趋于 +∞。同样它的绝对值也不趋于无穷。`),
 p(String.raw`趋于 +∞ 必向上无界：若有共同上界 B，给 H>|B|+1 就与尾部条件冲突。反方向需要单调等额外结构，不能仅凭出现很大的项推出。`)),
 s('unsigned','Magnitude escape need not have a stable sign','正负交替也可远离每个有界区间','术语按讲义和通行含义同时标记。',
 p(String.raw`$a_n=(-1)^nn$ 满足 $|a_n|=n\to +\infty $，但既不趋正无穷，也不趋负无穷。讲义称其狭义 divergent；通行语言也可描述为符号交替的发散。`),
 p(String.raw`相反 $a_n=(-1)^n$ 只是有界振荡，不满足绝对值逃逸。是否换号与是否模长越过全部阈值是不同轴，不能混成一种“发散趋势”。`)),
 s('reciprocal','Positive escape and vanishing reciprocals are equivalent','正性是反向推理的条件','只知道倒数趋零可能无法判断符号。',
 p(String.raw`若 $a_n$ 最终为正，则 $a_n\to +\infty $ 当且仅当 1/$a_n\to 0$。正向给 ε 用高度 1/ε；反向给 H 用倒数误差 1/(H+1)，并利用正性反转倒数比较。`),
 p(String.raw`若缺少最终正性，1/[(-1)ⁿn] 仍趋零，原数列却不趋正无穷。因此倒数趋零只能先说明模长增长，不能直接决定符号。`)),
 s('comparison','A lower escaping bound forces positive escape','有限极限代数不能把无穷当普通数','直接使用阈值最清楚。',
 p(String.raw`若 $b_n$≥$a_n$ 最终成立且 $a_n\to +\infty $，给任何 H，取次序成立与 $a_n$>H 的两个起点最大值，便有 $b_n$>H。对负方向相应反转不等号。`),
 p(String.raw`当遇到 $a_n$−$b_n$ 且两者均趋正无穷时，不可相减写成零。相对速率可能给零、有限常数或无穷，这与函数极限的不定式完全对应。`))
 ],takeaways:['趋无穷控制全部尾项，不等于仅仅无界。','模长逃逸可以没有固定符号。','最终正项的倒数趋零等价于正无穷。','无穷比较用阈值证明，不能当普通数计算。'],connections:[{id:'sequence-classification',reason:'发散与振荡的课程术语需要精确对照。'},{id:'monotone-convergence',reason:'单调无界把偶尔大项升级成整个尾部逃逸。'},{id:'unbounded-subsequence',reason:'一般无界只保证能抽出逃逸子列。'}]
},
{
 id:'sequence-classification',minutes:22,sourcePages:[68,69],sourceRefs:['Definition 7.3; Example 7.5 · printed pp.68–69','Teaching expansion: explicit terminology map and unbounded nonescaping examples'],
 lead:"“没有趋向一个有限值”包含许多完全不同的行为。先描述它怎样变化，再使用收敛或发散的名称，判断才有信息。",
 sections:[
 s('terminology','State behaviour before applying a label','通行 divergent 常指一切不有限收敛','讲义使用更窄的绝对值逃逸。',
 {"type":"p","text":"读数可以在 1 与 −1 间切换，也可以不断升高，还可以一边升高一边反复回零。三者都没有有限极限，却不共享同一种后续保证。"},
        {"type":"p","text":"用 bounded oscillation、signed infinity 等具体行为对照量词条件，再核对本讲义对 divergent 的术语约定。名称相同不等于机制相同。"},
        callout('Terminology in these notes',String.raw`Convergent means a finite limit L∈R exists. The lecture uses divergent for |$a_n$|→+∞ and oscillating for neither finite convergence nor magnitude escape. Common usage often calls every nonconvergent sequence divergent.`),
 p(String.raw`本站会优先写“趋于正无穷”“有界振荡”等具体行为，并保留讲义名称对照。不同教材名称不同，不改变量词表达的事实。`)),
 s('map','Separate value, sign and escape','四个基本例子展示不同组合','无界非逃逸仍可能在讲义里叫振荡。',
 table(['Sequence','Precise behaviour','Lecture label'],[['1/n','Finite limit 0','Convergent'],['n','Positive infinity','Divergent to +∞'],['(−1)ⁿn','Magnitude infinity, alternating signs','Divergent, unsigned'],['(−1)ⁿ','Bounded, no finite limit','Oscillating'],['a_{2k}=2k, a_{2k−1}=0','Unbounded, no magnitude escape','Oscillating under this definition']]),
 p(String.raw`最后一行提醒：讲义的 oscillating 并不保证有界。不能从名字的日常含义推出额外数学结论。`)),
 s('proof','The alternating unit sequence has no finite target','任意尾部同时保留奇偶项','固定正误差制造矛盾。',
 proof('Nonconvergence of (−1)ⁿ',String.raw`Let $a_n=(-1)^n$.`,String.raw`Show no finite limit exists, and no unsigned infinite limit exists.`,[
 {title:'Assume a finite target',body:String.raw`If $a_n\to L$, tolerance $\varepsilon =1/2$ gives a tail with $|a_n-L|<1$/2 for every index. Every tail has both an even and an odd index, so $|1-L|<1/2$ and $|-1-L|<1/2$.`,why:'不能只检查一个子类的指标，奇偶都在每个尾部出现。'},
 {title:'Contradict the fixed gap',body:String.raw`Triangle inequality would give 2=|1−(−1)|<1, impossible. Also $|a_n|=1$ cannot exceed the height 2 eventually.`,why:'分别排除有限目标与模长无穷，才对齐讲义振荡定义。'}
 ],String.raw`The sequence is bounded and oscillating.`)),
 s('boundedness','A bounded sequence may converge or oscillate','有界只限制范围','无限重复与逐项变化都不决定目标。',
 p(String.raw`$1/n$ 有界且收敛，$(-1)^n$ 有界而不收敛。n 无界且正向逃逸，前面的零与增长交错列则无界但不逃逸。可见有界性与极限类别不能简单二选一对应。`),
 p(String.raw`不过有限收敛必有界，所以无界能排除有限收敛。这是单向必要条件，后续文章会用“尾部界加有限前段”完整证明。`)),
 s('subsequences','Different subsequences reveal incompatible destinations','一个好子列并不能证明原数列收敛','晚处反复出现的行为会被保留。',
 p(String.raw`交替单位列的偶数子列恒一，奇数子列恒负一；两种不同目标排除整体有限收敛。零与增长交错列则同时有恒零子列与趋正无穷子列，解释其不同的尾部命运。`),
 p(String.raw`数列即使只有一个有限聚值，也未必收敛：零与增长交错列的唯一有限聚值为零，但无界尾部阻止整体收敛。后续唯一聚值定理必须加有界条件。`)),
 s('reporting','Write the strongest precise statement you have proved','一个否定不能冒充另一种肯定','先排除候选，再决定是否仍有其他类别。',
 p(String.raw`证明 $a_n$ 不趋零只排除了零这个目标，并没有排除趋其他实数；证明没有有限极限也没有自动证明模长趋无穷。需要根据定义逐项建立。`),
 p(String.raw`采用精确行为描述后，术语差异就只是标签对应，而不会污染定理前提。本站后续所写“有限收敛”始终指实数极限存在。`))
 ],takeaways:['讲义与通行 divergent 的范围不同，先写具体行为。','讲义 oscillating 可能无界。','有界不等于收敛，无界也不等于趋无穷。','证明某目标失败不能直接宣布另一类行为成立。'],connections:[{id:'sequence-infinity',reason:'正负与无符号无穷有各自阈值定义。'},{id:'convergent-bounded',reason:'有限收敛必有界提供单向判定。'},{id:'cluster-limits',reason:'子列目标揭示不同反复出现的尾部行为。'}]
},
{
 id:'convergent-bounded',minutes:23,sourcePages:[70,70],sourceRefs:['Property (iv); Remark 7.6 · printed p.70','Teaching expansion: empty finite heads, finite versus local control and counterexamples'],
 lead:"第一项突然大到一百万，为什么数列仍可以收敛到零？极限允许有限次离谱，但有界性必须把这些离谱也一起装进去。",
 sections:[
 {
  "id": "statement",
  "title": "One enormous early value does not prevent convergence",
  "zh": "尾部稳定以后，怎样接住前面的例外？",
  "summary": "有限前段可以夸张，却仍只有有限多个有限值。",
  "blocks": [
    {
      "type": "p",
      "text": "令a₁=10⁶，n≥2时aₙ=1/n。这一列趋零，第一项并未被删掉；收敛只要求从某个位置以后都进入目标误差带。整个数列也仍有界，一百万就足以控制全部项。"
    },
    {
      "type": "p",
      "text": "一般证明也分两段：先用收敛把尾部放进(L−1,L+1)，再把前面有限项的绝对值与|L|+1一起取最大值。有限前段可能提高共同上界，却不会让它变成无穷。"
    },
    {
      "type": "p",
      "text": "这不是声称前段无关紧要，而是区分它影响什么：有限改项可以改变全局界，却不改变已有的极限。反过来，只知道有界仍无法排除持续振荡。"
    },
    {
      "type": "callout",
      "title": "Convergent implies bounded",
      "text": "If $a_n\\to L$∈R, then there exists $M>0$ with $|a_n|\\le M$ for every $n\\in \\mathbb N$.",
      "tone": "insight"
    }
  ]
},
 s('proof','Bound the tail and absorb the finite head','ε取一，最大值只对有限候选取','N=1 的空前段也自然覆盖。',
 proof('A global bound from convergence',String.raw`Assume $a_n\to L$.`,String.raw`Construct one M bounding all terms.`,[
 {title:'Control the tail with one tolerance',body:String.raw`Choose N such that $n\ge N$ implies $|a_n-L|<1$. Then |$a_n$|<|L|+1 for all $n\ge N$.`,why:'有界性只需一个固定精度，不必处理所有 ε。'},
 {title:'Form a finite maximum',body:String.raw`Let M=1+max({|L|+1}∪{|$a_1$|,…,|$a_{N-1}$|}). The first singleton ensures the set is nonempty even if N=1.`,why:'不能对无限多项未经依据取 max；有限前段和固定尾界才合法。'},
 {title:'Check both index regions',body:String.raw`If n<N the corresponding |$a_n$| is among the finite candidates. If $n\ge N$ the tail estimate applies. In either case $|a_n|\le M$.`,why:'把全部指标分段覆盖，才得到全项共同界。'}
 ],String.raw`Thus every finitely convergent real sequence is bounded.`)),
 s('contrapositive','Unboundedness rules out a finite limit','逆否命题合法，逆命题不合法','不能继续推成正向无穷。',
 p(String.raw`若 $a_n$ 无界，便不可能有有限极限，否则定理会给共同界。但它可能趋正无穷、负无穷、模长无穷，或在大值与小值之间交错。`),
 p(String.raw`例如 $a_{2k}=2k$、$a_{2k-1}=0$ 无界，所以不有限收敛；零项又排除全部后项逃逸。这区分了逆否推理与擅自增强结论。`)),
 s('converse','A bounded sequence can retain separated late values','共同围栏无法压成任意窄窗口','同一个反例精确否定反方向。',
 p(String.raw`$(-1)^n$ 在 $[-1,1]$ 内，却任意晚仍出现相差二的两个值，不能接近同一目标。故有界不推出收敛。`),
 p(String.raw`若附加单调性，则有界性会通过完备性升级为有限收敛；那是后面的单调收敛定理，不是当前结论的无条件逆命题。`)),
 s('uniformity','Termwise finite bounds provide no global information','常数的依赖关系必须消除指标','变化的界不是数列有界。',
 p(String.raw`每个实数项都满足 $|a_n|\le |a_n|+1$，但右侧依赖 n。对 $a_n=n$，这句话仍成立，却没有固定 M 控制全部项。真正有界的量词是先有 M、后对所有 n。`),
 p(String.raw`收敛定义里的阈值 N 可以依赖精度；取精度一后 N 被固定，前段的候选集合随之也固定。这样的依赖是合法的，不与全项共同 M 冲突。`)),
 s('applications','The bound stabilises later error estimates','乘积与 Cauchy 证明都会使用','有限前段不影响尾部，但影响整体界。',
 p(String.raw`若 $a_n\to L$，证明 $a_nb_n\to LK$ 时可以先固定 $|a_n|\le M$，再控制 $b_n$−K 的误差。这样避免精度分母含有变化的 $a_n$，或在某项为零时非法除法。`),
 p(String.raw`有界也成为数列 BW 的入口：它保证存在收敛子列。但 BW 并不保证整条原数列收敛，交替列仍是最简反例。`))
 ],takeaways:['收敛控制尾部，有限前段用有限最大值补齐全项界。','空前段需保留非空固定候选。','无界能排除有限收敛，却不能决定无穷方向。','有界的反向需额外结构，例如单调性。'],connections:[{id:'sequence-limit',reason:'误差一直接给尾部界。'},{id:'sequence-algebra',reason:'固定共同界支撑乘积误差估计。'},{id:'monotone-convergence',reason:'单调性使有界性能够反推收敛。'}]
},
{
 id:'sequence-uniqueness',minutes:29,sourcePages:[69,70],sourceRefs:['Properties (i)–(iii) · printed pp.69–70','Corrections: squeeze target uses |b_n−L|<ε, and tail sign is compared with the limit','Teaching expansion: order passage and common thresholds'],
 lead:"同一条数列不可能最终同时贴住两个不同的有限目标。两目标间的距离会让这两份尾部承诺互相冲突。",
 sections:[
 s('unique','A sequence cannot have two different finite limits','共同尾部总有实际指标','误差从两个目标的正距离选出。',
 {"type":"p","text":"假设读数既被声称趋向 2，又被声称趋向 5。把两边允许误差都压到 1 以下，足够晚的同一项就得落在两段分开的窗口里。"},
        {"type":"p","text":"用两目标间距的一部分选择 ε，再取两份起点的最大者。三角不等式把冲突写成严格不等式，证明比较的是整条数列，而非两个不同子列。"},
        proof('Uniqueness of a finite sequence limit',String.raw`Assume $a_n\to L$ and $a_n$→K.`,String.raw`Show L=K.`,[
 {title:'Assume a positive gap',body:String.raw`If L≠K, put $d=|L-K|>0$ and request $\varepsilon =d/3$ from both convergences, obtaining N₁,N₂.`,why:'固定目标差异提供一个可反驳的精度。'},
 {title:'Use the same late index',body:String.raw`Take n≥max{N₁,N₂}. Then d≤|L−$a_n$|+|$a_n$−K|<2d/3, impossible.`,why:'两个误差需要作用在同一项，最大起点保证同时有效。'}
 ],String.raw`Thus the finite limit is unique.`)),
 s('sign','A nonzero limit gives eventual sign and distance from zero','零极限没有这种符号保证','分母证明需要更强的正距离。',
 p(String.raw`若 $L>0$，取 ε=L/2 得后项 $a_n$>L/2>0；若 L<0，对 −$a_n$ 同理。统一地 $L\ne 0$ 时后项满足 $|a_n|>|L|/2$，且与 L 同号。`),
 p(String.raw`若 $L=0$，可以最终为正、最终为负，也可以像 $(-1)^n/n$ 来回变号。反过来最终 $a_n>0$ 只能推出已有有限极限 L≥0，严格性可能在极限处消失。`)),
 s('order','Eventual order passes to finite limits nonstrictly','只需足够晚处成立','先确认两边有限极限存在。',
 proof('Order preservation for sequence limits',String.raw`Let $a_n\to L$, $b_n\to K$, and $a_n$≤$b_n$ for $n\ge N$₀.`,String.raw`Show L≤K.`,[
 {title:'Assume reversed limiting order',body:String.raw`If L>K, set $d=L-K$ and request errors d/3 for each sequence.`,why:'严格反向间隔才允许构造不相交的目标带。'},
 {title:'Combine all tail conditions',body:String.raw`Past the maximum of N₀ and the two error thresholds, $a_n$>L−d/3=K+2d/3 while $b_n$<K+d/3, contradicting $a_n$≤$b_n$.`,why:'所有前提在同一个尾部共同成立。'}
 ],String.raw`Therefore L≤K, even if the original inequalities were strict.`)),
 s('squeeze','Matching bounds establish the middle limit itself','不能先假设中间极限存在','定义直接得到全部尾项误差。',
 proof('Squeeze for sequences',String.raw`Assume $u_n$≤$a_n$≤$v_n$ eventually and $u_n$→L, $v_n$→L.`,String.raw`Prove $a_n\to L$.`,[
 {title:'Choose the required tails',body:String.raw`For $\varepsilon >0$, choose tails where $u_n$>L−ε and $v_n$<L+ε, and include the comparison threshold.`,why:'分别使用下界的下侧、上界的上侧精度。'},
 {title:'Trap every later middle term',body:String.raw`Past the maximum threshold, $L-\varepsilon <u_n\le a_n\le v_n<L+\varepsilon $, hence $|a_n-L|<\varepsilon $.`,why:'直接证明存在性，不是对一个未知是否存在的 lim a_n 取不等式。'}
 ],String.raw`The middle sequence converges to L.`)),
 s('counterexamples','Strictness and unmatched bounds do not survive automatically','正项可趋零，夹在固定范围可振荡','条件失败应逐项识别。',
 p(String.raw`0<$1/n$ 对每项成立，极限却等于零，因此不能把严格不等号直接穿过极限。−1≤$(-1)^n$≤1 的上下目标不同，也不能推出中间收敛。`),
 p(String.raw`但若有固定 $\eta >0$，最终 $a_n$+η≤$b_n$，则有限极限满足 L+η≤K，确实保持严格间隔。关键是间隔不随指标消失。`)),
 s('unification','Maximum thresholds combine finitely many guarantees','函数窗口取最小，数列起点取最大','两者都在保证范围交集中工作。',
 p(String.raw`函数极限把输入半径缩小到 min{δ₁,δ₂}；数列极限把起点推后到 max{N₁,N₂}。不是同一个方向的操作，但结果都是让全部所需局部条件同时有效。`),
 p(String.raw`无限多个尾部起点可能没有共同自然数最大值，因此不能无条件将“每个固定条件最终成立”升级为“从同一个位置以后全部无限条件同时成立”。有限与无限仍要区分。`))
 ],takeaways:['共同尾部与三角不等式给有限极限唯一。','非零目标让后项保号且统一远离零。','次序传递通常只保非严格方向。','夹逼直接建立中间极限，有限条件用最大阈值合并。'],connections:[{id:'limit-uniqueness',reason:'与函数极限共享间隔和三角结构。'},{id:'sequence-algebra',reason:'分母代数要用统一远离零。'},{id:'squeeze',reason:'函数与数列夹逼同源，但阈值操作不同。'}]
},
{
 id:'transference',minutes:30,sourcePages:[71,72],sourceRefs:['Theorem 7.7; Remark 7.8; Example 7.9 · printed pp.71–72','Teaching expansion: all versus one test sequence, accumulation requirement and continuity variant'],
 lead:"试了一条逼近路线，函数表现很好；试一千条也都很好，为什么仍不能直接宣布极限存在？你要排除的，是所有可能藏在窗口里的坏路线。",
 sections:[
 {
  "id": "theorem",
  "title": "Many successful paths are still not every path",
  "zh": "一条坏路径足以推翻，一批好路径未必证明",
  "summary": "数列判别法翻译的是全称保证，不是采样经验。",
  "blocks": [
    {
      "type": "p",
      "text": "对Dirichlet函数，若只沿1/n这类有理数靠近零，输出始终为1；沿√2/n这类无理数靠近零，输出却始终为0。同一个目标位置，两条合法路线已经足以暴露分裂。"
    },
    {
      "type": "p",
      "text": "但只找到一条好路线并不能确定函数极限。Transference principle要求每一条定义域内、避开中心且趋向a的数列，都让输出趋向同一个L。"
    },
    {
      "type": "p",
      "text": "为什么检验所有数列就够？若函数的窗口保证失败，就有一个固定坏精度，在每个1/n窗口里都能选出坏输入；这些坏输入本身组成一条打破结论的路线。下面证明两个方向，让“所有路线”与ε–δ真正等价。"
    },
    {
      "type": "callout",
      "title": "Transference principle",
      "text": "Let $f:A\\to \\mathbb R$, $a\\in A'$ and L∈R. Then $\\lim_{x\\to a}f(x)=L$ iff for every sequence $x_n\\in A\\setminus \\{a\\}$ with $x_n\\to a$, one has $f(x_n)\\to L$.",
      "tone": "insight"
    }
  ]
},
 s('forward','Feed the function radius into the sequence tolerance','ε→δ→N 是完整依赖','不能漏掉去心条件。',
 proof('Function limit implies all sequential tests',String.raw`Assume $f(x)$→L as x→a and let $x_n\in A\setminus \{a\}$, $x_n\to a$.`,String.raw`Show $f(x_n)\to L$.`,[
 {title:'Obtain a function window',body:String.raw`For $\varepsilon >0$ choose δ>0 such that x∈A and 0<|x−a|<δ imply |$f(x)$−L|<ε.`,why:'先把所需输出精度换成输入距离要求。'},
 {title:'Enter it with the sequence tail',body:String.raw`Convergence $x_n\to a$ gives N with |$x_n$−a|<δ for $n\ge N$. Since $x_n\ne a$ and $x_n\in A$, all function-limit hypotheses hold, giving $|f(x_n)-L|<\varepsilon $.`,why:'正距离、域成员与小距离三项共同允许代入。'}
 ],String.raw`Thus every legal approaching sequence is mapped to L.`)),
 s('reverse','A failed window guarantee produces a failed test sequence','固定坏精度，依次缩小输入尺度','构造使用通常的可数选取背景。',
 proof('Sequential tests imply the function limit',String.raw`Assume every legal approaching sequence maps to L. Suppose f does not tend to L at a.`,String.raw`Derive a contradiction.`,[
 {title:'Negate the proposed limit correctly',body:String.raw`There exists $\varepsilon_0 >0$ such that for every δ>0 a point x∈A satisfies 0<|x−a|<δ and |$f(x)$−L|≥ε₀.`,why:'坏输出精度固定，随尺度改变的是坏输入。'},
 {title:'Choose one bad point at each reciprocal scale',body:String.raw`For each n choose $x_n$ with $0<|x_n-a|<1/n$ and $|f(x_n)-L|\ge \varepsilon_0 $. AP and the reciprocal estimate show $x_n\to a$.`,why:'选点不需互异，这里是数列测试而非无限集合 BW。'},
 {title:'Contradict the universal test condition',body:String.raw`The sequence is legal, so $f(x_n)\to L$, but its error is at least ε₀ at every index.`,why:'同一个固定精度在全部尾部持续失败，直接违反收敛定义。'}
 ],String.raw`Hence the full function limit is L.`)),
 s('one-path','A single successful path cannot certify a function limit','所有测试与某一个测试不可互换','采样整数可能掩盖其他输入。',
 p(String.raw`$\sin (2\pi n)=0$ 对所有自然数 n，因此这条数列趋零；函数 $\sin (2\pi x)$ 在 x→+∞ 却没有极限，因为整数处为零、四分之一偏移的输入处为一。`),
 p(String.raw`函数极限存在可推出任意合法采样数列收敛；某一采样数列收敛不能反推函数极限。相反，两条合法趋近数列产生不同输出目标，则足以否定函数极限。`)),
 s('continuity','For continuity, test sequences may hit the centre','目标固定为 f(a)，且 a必须有定义','孤立点也自然包含。',
 p(String.raw`f 在 $a\in A$ 连续，当且仅当每个 $x_n\in A$、$x_n\to a$ 都满足 $f(x_n)\to f(a)$。正向直接代入连续窗口；反向若连续失败，按 $1/n$ 选坏输入，它们自动不等于 a，因为中心误差为零。`),
 p(String.raw`若 a 孤立，任何域内趋 a 的数列最终只能等于 a，测试自动成立。这与孤立点连续定义完全一致，而去心函数极限仍需单独的聚点条件。`)),
 s('scope','The principle translates guarantees rather than limits magically','无穷与单侧版本需相应修改路径','方向与域仍是条件的一部分。',
 p(String.raw`输入趋正无穷时，测试所有 $x_n\in A$ 且 $x_n$→+∞；输出趋正无穷时改用任意高度阈值。单侧极限则要求测试输入始终来自相应一侧。证明仍是尺度选点与阈值传递。`),
 p(String.raw`例如 $8n^2sin(1/n^2)$=8·[sin $t_n$/$t_n$]，$t_n=1/n^2\to 0$ 且 $t_n\ne 0$，正弦商极限给结果八。这是一次合法调用，不代表先选任何连续延拓函数都能反推其全部极限行为。`))
 ],takeaways:['函数极限等价于所有合法去心趋近数列的同一输出目标。','正向按 ε→δ→N 传递精度。','反向用固定坏精度与 1/n 构造反例数列。','一条好路径不够，连续性版本则允许命中中心。'],connections:[{id:'function-limit',reason:'全窗口保证与所有数列测试精确等价。'},{id:'sequence-limit',reason:'逼近尺度用尾部误差验证。'},{id:'continuity',reason:'含中心的测试给出连续性的数列刻画。'}]
},
{
 id:'sequence-algebra',minutes:28,sourcePages:[72,73],sourceRefs:['§7.1 Addition, Product and Quotient · printed pp.72–73','Teaching expansion: direct tail proofs, eventual denominator safety and oscillatory cancellation'],
 lead:"两个趋向固定目标的数列，可以组合成新趋势；但分母接近零时，组合可能放大原本微小的变化。",
 sections:[
 s('statement','Finite convergent sequences can be combined','共同指标与有限目标是前提','分母极限非零让尾部商合法。',
 {"type":"p","text":"若每次记录收入与成本，且两列各有有限极限，利润列的极限就是差。再看平均成本时，数量列的目标若为零，普通商法则就失去依据。"},
        {"type":"p","text":"sum、product、quotient 的结论来自误差分解，商要求分母极限非零。还要区分尾部最终有定义，与原公式是否在全部初始指标上合法。"},
        callout('Sequence limit algebra',String.raw`If $a_n\to L$ and $b_n\to K$ in R, then $a_n+b_n\to L+K$, $ca_n\to cL$ and $a_nb_n\to LK$. If $K\ne 0$, the quotients are defined eventually and tend to L/K; to regard them as a full real sequence, define any earlier exceptional terms separately.`),
 p(String.raw`最终分母非零不等于原公式对每个指标都定义。可以从安全指标开始，或为有限前段另设值，两者不改变尾部结论。`)),
 s('linear','Linear rules come directly from error splitting','固定系数零的情况先分开','最大起点合并尾部。',
 proof('Sum and scalar laws for sequences',String.raw`Assume $a_n\to L$ and $b_n\to K$.`,String.raw`Prove the sum and scalar limits.`,[
 {title:'Add two controlled errors',body:String.raw`For $\varepsilon >0$, obtain tails where $|a_n-L|<\varepsilon /2$ and $|b_n-K|<\varepsilon /2$. Past the maximum starting index, $|a_n+b_n-L-K|<\varepsilon $.`,why:'三角不等式配合共同尾部。'},
 {title:'Scale safely',body:String.raw`If $c=0$ the error is zero. If $c\ne 0$, request $|a_n-L|<\varepsilon $/|c| to obtain $|ca_n-cL|<\varepsilon $.`,why:'避免在零系数时除以零。'}
 ],String.raw`The linear limits follow; differences use c=−1.`)),
 s('product','Bound one moving factor before choosing tolerances','收敛蕴含有界在此发挥作用','不是把两个误差简单相乘。',
 proof('Product law for sequences',String.raw`Assume $a_n\to L$, $b_n\to K$. Let $|a_n|\le M$ for all n, with $M>0$.`,String.raw`Show $a_nb_n\to LK$.`,[
 {title:'Decompose the product difference',body:String.raw`$a_nb_n-LK=a_n(b_n-K)+K(a_n-L)$, so the error is at most $M|b_n-K|+|K||a_n-L|$.`,why:'加减交叉项，固定 M 消除对当前 n 的依赖。'},
 {title:'Choose two tail tolerances',body:String.raw`Require $|b_n-K|<\varepsilon /(2M)$ and $|a_n-L|<\varepsilon /[2(|K|+1)]$. Past their maximum threshold the error is less than ε.`,why:'所有分母正，K=0 也不需要另作非法除法。'}
 ],String.raw`Hence the product limit is LK.`)),
 s('quotient','A nonzero limiting denominator gives a uniform gap','先证明实际尾部非零，再估计倒数','定义域与误差控制同时完成。',
 p(String.raw`$K\ne 0$ 时，最终 $|b_n-K|<|K|/2$，故 $|b_n|>|K|/2$。于是 $|1/b_n-1/K|\le2|b_n-K|/|K|^2\to0$，再用乘积得到商极限。`),
 p(String.raw`若 K=0，有限商法则不能使用。$a_n$=$b_n=1/n$ 时商恒一；$a_n=1/n$²、$b_n=1/n$ 时商趋零；反过来商趋正无穷。同为 0/0，不决定结果。`)),
 s('limits-of-rules','Convergence of a combination does not force each factor to converge','抵消可以掩盖振荡','充分规则不等于必要条件。',
 p(String.raw`$a_n=(-1)^n$、$b_n=-a_n$ 的和恒零，两个加项却不收敛；$a_n$² 恒一，同一个振荡列的乘积仍收敛。不能由结果收敛反推每个组成数列收敛。`),
 p(String.raw`若 |$v_n$|≤M 固定且 $u_n$→0，则 |u_nv_n|≤M|$u_n$|→0，即使 $v_n$ 没有极限。这条直接估计适合处理 $(-1)^n/n$ 等衰减振荡，不能虚构 lim $v_n$ 再相乘。`)),
 s('function-link','Transfer known function limits only in the valid direction','离散采样可以丢掉连续输入的坏行为','直接数列证明始终可独立使用。',
 p(String.raw`若某个连续变量函数 $F(x)$ 在正无穷有极限 L，则 $F(n)$→L。但 $F(n)$ 收敛不保证 $F(x)$ 的正无穷极限存在，周期函数的整数采样就是反例。`),
 p(String.raw`本篇的直接误差证明因此不依赖先为任意数列编造一个外部函数极限。它只用数列自己的尾部保证，适用范围最清楚。`))
 ],takeaways:['有限极限对和、固定倍数与乘积稳定。','乘积需要固定界与正确交叉项分解。','非零分母极限保证尾部合法，有限前段需显式处理。','组合收敛不反推各项收敛，衰减乘有界可直接估计。'],connections:[{id:'convergent-bounded',reason:'固定共同界控制乘积误差。'},{id:'sequence-uniqueness',reason:'非零极限给分母统一远离零。'},{id:'indeterminate',reason:'分母零极限时需具体比较而非直接套法则。'}]
},
{
 id:'sequence-powers',minutes:28,sourcePages:[72,73],sourceRefs:['§7.1 Powers; Example 7.10 · printed pp.72–73','Teaching expansion: explicit real-power construction dependency, zero/negative bases and elementary contrasting 1^∞ examples'],
 lead:"底数越来越接近1，为什么重复乘很多次之后，结果仍不接近1？先看指数有没有也跑向无穷，才能判断能不能直接代入。",
 sections:[
 {
  "id": "statement",
  "title": "A base approaching one does not settle a growing power",
  "zh": "单次变化小，不等于重复之后的变化小",
  "summary": "有限指数规则与1的无穷次幂，是不同的问题。",
  "blocks": [
    {
      "type": "p",
      "text": "经典例子是(1+1/n)ⁿ：每个因子趋近1，重复次数却同时增加，整个倍率趋向exp(1)，并非1。错误不在幂运算本身，而在套用了一个要求指数也有有限极限的定理。"
    },
    {
      "type": "math",
      "tex": "a_n^{b_n}=\\exp(b_n\\log a_n)\\qquad(a_n>0)."
    },
    {
      "type": "p",
      "text": "这份改写把问题变成看得见的竞争：log aₙ有多小，bₙ有多大，它们的乘积最终怎样。若aₙ→A>0且bₙ→B为有限实数，连续性允许直接得到Aᴮ；若指数无界，或底数逼近零，就要另外估计，不能靠1^∞之类标签决定结局。"
    },
    {
      "type": "callout",
      "title": "Finite power rule",
      "text": "Assume the standard exp and log construction and their continuity have been established. If $a_n>0$, $a_n\\to A>0$ and $b_n\\to B$∈R, then $a_n^{b_n}$→A^B, where x^y=$\\exp (y \\log  x)$ for x>0.",
      "tone": "insight"
    }
  ]
},
 s('proof','Convert the varying exponent into an ordinary product','log、乘积、exp 三步传递','每次调用都有独立连续性前提。',
 proof('Finite real-power limits',String.raw`Use $a_n>0$, $a_n\to A>0$, $b_n\to B$ and the established standard exp/log properties.`,String.raw`Show $a_n^{b_n}$→A^B.`,[
 {title:'Take logarithms on the legal positive domain',body:String.raw`Continuity of log at A gives $\log  a_n\to \log  A$.`,why:'正底数保证逐项有定义，A>0 保证目标不在对数域外。'},
 {title:'Combine finite limits',body:String.raw`The product law gives $b_n \log  a_n\to B \log  A$.`,why:'两项有限目标才允许直接使用乘积法则。'},
 {title:'Return through the exponential',body:String.raw`Continuity of exp gives $\exp (b_n \log  a_n)\to \exp (B \log  A)=A^B$.`,why:'定义与连续性一起把变指数还原为合法函数组合。'}
 ],String.raw`The finite positive-base power rule follows.`)),
 s('fixed-base','Integer geometric powers can be analysed without log','正底数大小决定尾部方向','负底数需另看符号。',
 p(String.raw`若 $q>1$，Bernoulli 不等式 $q^n\ge 1+n(q-1)$ 使 qⁿ→+∞。若 $0<q<1$，写 $q^{-n}=[1+(1/q-1)]^n\ge 1+n(1/q-1)$，倒数夹逼给 qⁿ→0。$q=1$ 则恒一，$q=0$ 且 $n\ge 1$ 恒零。`),
 p(String.raw`$q<0$ 时符号随奇偶变化：|q|<1 仍由幅度趋零而收敛；$q=-1$ 有界振荡；$q<-1$ 则模长趋无穷却无固定符号。不能不看符号就照搬正底数结论。`)),
 s('indeterminate','The form 1^∞ can have incompatible outcomes','底数趋一不保证幂也趋一','指数可能放大累积误差。',
 p(String.raw`底数恒一且指数 n→∞ 时结果为一。若底数 1+1/sqrt(n)，Bernoulli 给 (1+1/sqrt(n))ⁿ≥1+sqrt(n)→+∞。两者的底数都趋一，指数都趋无穷。`),
 p(String.raw`对 $n\ge 2$，令 $t=1/\sqrt n\in (0,1)$。因 $1/(1-t)\ge 1+t$，得 $(1-t)^n\le 1/(1+nt)=1/(1+\sqrt n)\to 0$。于是同样的 1^∞ 结构也可趋零，单靠标签不能决定答案。`)),
 s('boundary-bases','Zero or negative limiting bases need a separate theorem','A>0 条件不能删除后原样照用','定义良好和极限行为都可能出问题。',
 p(String.raw`$a_n\to 0$、$b_n$→0 的 0^0 型可能给不同结果；log $a_n$ 的有限目标已经消失。若底数为负且指数为一般实数，许多项根本不是实数，连实数列都未定义。`),
 p(String.raw`若指数固定为正整数，负底数没有这种合法性问题，多项式连续可直接处理。这是不同的定理背景，不应把实数指数和整数指数的域条件混成一条规则。`)),
 s('connections','Root limits and exponential construction reuse the same idea','某些根极限可用有限代数独立证明','不要过早调用未来的 e 构造。',
 p(String.raw`固定 $C>0$ 的 $C^{1/n}\to 1$ 可以由 Bernoulli 与倒数单独证明，不必使用 log；几何平均篇的完整证明给出了这条依据。`),
 p(String.raw`讲义的 (1+$1/n$)ⁿ→e 则是后续指数构造的核心例子，需要先证明该数列收敛。当前不以这一未完成构造为所有不定幂的黑箱答案，等专章完成后再回收依赖。`))
 ],takeaways:['一般实数幂需正底数与已构造的 exp/log。','有限正底数极限、有限指数极限可通过 log—乘积—exp 证明。','1^∞ 只描述未定结构，可趋零、一或无穷。','整数幂、负底数与零边界需分别审查。'],connections:[{id:'sequence-algebra',reason:'变指数经对数变为有限乘积极限。'},{id:'exp-definition',reason:'指数构造专章从正尾部逼近列建立 e 与 exp。'},{id:'geometric-mean-limit',reason:'固定常数的 n 次根极限将独立用于均值证明。'}]
}
];
