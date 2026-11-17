import {type DeepLesson,section as s,p,m,callout,table,proof} from './lesson-types';
export const seriesFoundationLessons:DeepLesson[]=[
{
  "id": "series-definition",
  "minutes": 30,
  "sourcePages": [
    80,
    80
  ],
  "sourceRefs": [
    "Definition 8.1; Remark 8.2; Example 8.3 · printed p.80",
    "Teaching expansion: term/partial-sum distinction and empty initial sum",
    "Teaching analogy: idealized real-valued transaction costs; no market-data or investment-performance claim"
  ],
  "lead": "“下一次只损失一点点”，并没有回答这些损失最终会累积多少。级数把每次增量与累计结果分开，研究累计量是否趋向有限目标。",
  "sections": [
    {
      "id": "start-here",
      "title": "Can shrinking costs still accumulate without a bound?",
      "zh": "每次成本都在下降，总成本会停在某个上限内吗？",
      "summary": "把单次成本与累计支出分别追踪，再比较两种下降速度。",
      "blocks": [
        {
          "type": "p",
          "text": "设想一个理想化的操作成本模型：第n次操作的成本是1/n个金额单位，依次为1、1/2、1/3、……。单次成本持续下降并趋近零，累计成本却可以超过任意给定的有限数。若改成每次成本减半，即1/2、1/4、1/8、……，累计成本就趋向1。两种成本都越来越小，差别在哪里？"
        },
        {
          "type": "p",
          "text": "将第n次成本记为a_n，前n次累计支出记为s_n，若累计量有有限极限则记为S。∑表示对指定指标范围内的项相加。先看同色的两处：上图的第n项，正是下图累计量从s_(n−1)到s_n增加的那一段。"
        },
        {
          "type": "visual",
          "kind": "series-sums"
        },
        {
          "type": "p",
          "text": "这个模型用可连续取值的实数表示金额，忽略最小计价单位，抽出“单次增量—累计结果”的结构。一般级数还允许负项，此时表示带符号的增减；若研究连续投资的收益率，复利需要连乘建模，不能直接把收益率当作这里的金额相加。"
        }
      ]
    },
    {
      "id": "definition",
      "title": "An infinite series is defined through finite partial sums",
      "zh": "从有限和出发，再谈极限",
      "summary": "无穷不是可以做完的最后一次加法。",
      "blocks": [
        {
          "type": "callout",
          "title": "Definition: series and convergence",
          "text": "Let $(a_n)$ be a real sequence. Define $s_0=0$ and $s_n=\\sum_{k=1}^n a_k$. The series $\\sum_{n=1}^{\\infty}a_n$ converges to $S\\in\\mathbb R$ if the sequence of partial sums satisfies $s_n\\to S$. Its sum is then $S$.",
          "tone": "insight"
        },
        {
          "type": "p",
          "text": "每个 $s_n$ 只包含有限次合法加法，因此普通代数可以先在它上面进行。无穷和的等式必须由部分和极限证明，不能因为形式像有限和就自动重排或约去项。"
        }
      ]
    },
    {
      "id": "mechanism",
      "title": "Derive the finite identity before taking a limit",
      "zh": "先算有限部分和，再讨论无限过程",
      "summary": "几何例子的结论来自一个对每个 n 都成立的等式。",
      "blocks": [
        {
          "type": "p",
          "text": "继续追踪同一项减半成本：s_n=1/2+1/4+⋯+2^(−n)。每个阶段都只做有限次加法，我们先寻找对所有n有效的精确等式，再讨论n增长时的极限。"
        },
        {
          "type": "p",
          "text": "令 s_n=1/2+1/4+⋯+2^(−n)。将它乘1/2后与原式相减，中间项抵消，得到 s_n/2=1/2−2^(−n−1)。"
        },
        {
          "type": "math",
          "tex": "s_n=1-2^{-n},\\qquad 2^{-n}\\to0\\quad\\Longrightarrow\\quad s_n\\to1."
        },
        {
          "type": "p",
          "text": "有限和恒等式负责描述所有阶段，数列极限负责保证这些阶段趋向1。因此和为1的结论不是从有限画面猜出来的。"
        }
      ]
    },
    {
      "id": "compare-the-tails",
      "title": "Compare small terms with small total tails",
      "zh": "变小的单项，为什么仍可能累积很多",
      "summary": "要控制剩余总量，需要看一整段的贡献。",
      "blocks": [
        {
          "type": "table",
          "headers": [
            "Terms",
            "Partial sums",
            "Conclusion"
          ],
          "rows": [
            [
              "$a_n=2^{-n}$",
              "$s_n=1-2^{-n}\\to1$",
              "通项趋零，累计量趋向有限值。"
            ],
            [
              "$a_n=1/n$",
              "$s_n$ 持续增长，并趋于正无穷。",
              "通项趋零，累计量仍可能无界。"
            ],
            [
              "$a_n=(-1)^n$",
              "$s_n$ 在 -1 与0之间交替。",
              "累计量有界，也可能没有有限极限。"
            ]
          ]
        },
        {
          "type": "p",
          "text": "调和级数里，第 n+1 项到第 2n 项共有 n 项，每项至少 1/(2n)，整段贡献至少1/2。这些段可以出现得任意晚，所以“后面的单项都很小”不足以让整段余量很小。"
        },
        {
          "type": "math",
          "tex": "\\sum_{k=n+1}^{2n}\\frac1k\\ge n\\cdot\\frac1{2n}=\\frac12."
        },
        {
          "type": "p",
          "text": "将这些倍长段连续分组：从第2项到第 $2^m$ 项，共有 $m$ 个这样的块，每块至少贡献1/2，因此："
        },
        {
          "type": "math",
          "tex": "s_{2^m}\\ge1+\\frac m2\\longrightarrow+\\infty."
        },
        {
          "type": "p",
          "text": "这先证明部分和在这些指标处无界。由于当前各项为正，部分和非递减，所以一旦超过某个有限目标，此后也持续超过它，整个部分和数列趋于正无穷。仅凭每次成本下降，无法阻止越来越多的小成本共同积累。"
        },
        {
          "type": "pause",
          "question": "滑块停在有限的项数时，能用画面证明整个无穷级数收敛吗？",
          "answer": "不能。有限画面只帮助形成猜想。对几何级数，有限公式 s_n=1-2^{-n} 对每个 n 成立，再由 2^{-n}→0 得到收敛；对调和级数，任意晚仍有贡献至少1/2的长段，这种对所有 n 的估计揭示了画面之外的行为。"
        }
      ]
    },
    {
      "id": "divergence",
      "title": "A bounded accumulation need not settle",
      "zh": "有界的累计量，也可能持续振荡",
      "summary": "改变符号后，继续检查部分和有没有有限极限。",
      "blocks": [
        {
          "type": "p",
          "text": "$\\sum 1$ 的部分和 $n\\to +\\infty $；$\\sum (-1)^{n}$ 的部分和在 −1 与零之间交替，因此没有有限极限但也不趋任何有符号无穷。无穷级数不收敛时，不能统一写“和等于 $+\\infty $”。"
        },
        {
          "type": "p",
          "text": "非负项级数的部分和单调，因此只有有限收敛或趋正无穷两种可能。这个更强分类依赖符号，不能搬到任意变号级数。"
        }
      ]
    },
    {
      "id": "indices",
      "title": "Scope: starting indices and finite changes",
      "zh": "起点与有限改项的影响要分开",
      "summary": "理解收敛是否存在，与和具体等于多少。",
      "blocks": [
        {
          "type": "p",
          "text": "几何级数从零开始含首项一，从一开始不含它，有限和相差一。修改有限项不影响是否收敛，但一般改变最终数值。"
        },
        {
          "type": "p",
          "text": "$s_{0}=0$ 是空和约定，让 $a_n=s_n-s_{n-1}$ 在 $n=1$ 也成立。若另用起点，需同步调整部分和与端点公式，不能只换一个下标。"
        }
      ]
    },
    {
      "id": "existence-without-sum",
      "title": "Prove convergence without knowing the exact sum",
      "zh": "不知道精确和，仍能证明收敛",
      "summary": "这是另一个问题：用有界单调的部分和保证和存在。若尚未学过单调收敛，可先保留这个结论，回看对应定理后再读推导。",
      "blocks": [
        {
          "type": "p",
          "text": "对 $n\\ge 2$，有 $1/n^{2}\\le 1/[n(n-1)]=1/(n-1)-1/n$。因此 $\\sum_{k=1}^n1/k^2\\le2-1/n<2$。部分和非递减且有界，所以收敛。"
        },
        {
          "type": "p",
          "text": "这个论证没有计算精确和 $π^{2}/6$，仍然完整证明收敛。不要把不知道精确值误认为不知道是否存在有限和。精确求和可能需要课程外工具。"
        }
      ]
    },
    {
      "id": "explain-the-partial-sums",
      "title": "Explain a new cumulative rule",
      "zh": "从部分和反过来理解通项",
      "summary": "试着离开熟悉的几何和、调和和，仍用同一对象关系。",
      "blocks": [
        {
          "type": "pause",
          "question": "若 s₀=0，s_n 在奇数 n 时为1、偶数 n 时为0，这个级数收敛吗？它的通项是什么？",
          "answer": "部分和在1与0之间反复变化，没有有限极限，所以级数不收敛。a_n=s_n−s_(n−1)，因此通项为1,−1,1,−1,…。判断级数时最终仍要检查部分和。"
        }
      ]
    }
  ],
  "takeaways": [
    "单次增量是 a_n，累计结果是 s_n；级数收敛要求部分和趋向一个有限目标。",
    "小步长不保证有限总量；有限和的恒等式与对所有指标成立的估计，才支撑无限过程的结论。"
  ],
  "connections": [
    {
      "id": "sequence-limit",
      "reason": "级数收敛完全由部分和数列极限定义。"
    },
    {
      "id": "term-test",
      "reason": "部分和收敛才推出通项趋零，逆向不成立。"
    },
    {
      "id": "positive-bounded",
      "reason": "非负增量产生单调部分和，可用共同界判定。"
    }
  ]
},
{
 id:'geometric-series',minutes:26,sourcePages:[80,81],sourceRefs:['Example 8.4 · printed pp.80–81','Teaching expansion: negative ratios, zero ratio and boundary classification'],
 lead:"每次只走剩余距离的一半，任何有限一步都没到终点，为什么无穷和仍等于整段距离？极限不是偷偷把某一步改成了“到达”。",
 sections:[
 {
  "id": "statement",
  "title": "Never reached in finitely many steps, exact in the limit",
  "zh": "有限阶段留下尾巴，极限检查尾巴能否消失",
  "summary": "先算清截断，再谈无限累计。",
  "blocks": [
    {
      "type": "p",
      "text": "从0走向1，依次走1/2、1/4、1/8……。前N步位置精确为1−2⁻ᴺ，始终小于1；剩余距离2⁻ᴺ却能小于任意给定正误差。这就是累计趋向1，并不要求存在一个有限编号的最后一步踩到1。"
    },
    {
      "type": "math",
      "tex": "\\sum_{n=1}^{N}\\frac1{2^n}=1-2^{-N}\\to1."
    },
    {
      "type": "p",
      "text": "一般的等比级数从第0项1开始时，和在|r|<1下为1/(1−r)。起点换掉，数值也要调整；公比为负还会改变接近方向。下面先推有限恒等式，再按r的范围检查尾项是否真的趋零。"
    },
    {
      "type": "callout",
      "title": "Geometric series",
      "text": "For real r, set the zeroth term to 1 and later terms to $r^{n}$. Then $\\sum_{n=0}^{\\infty}r^n$ converges iff $|r|<1$, and its sum is 1/(1−r). At $r=0$ the series is 1+0+0+⋯; no separate arithmetic meaning of $0^{0}$ is needed.",
      "tone": "insight"
    }
  ]
},
 s('finite','Derive the finite identity before using an infinite sum','只在有限项之间相减','r=1 的分母例外先保留。',
 proof('Finite geometric sum',String.raw`Let $S_m=1+r+\cdots +r^m$ for $m\ge 0$.`,String.raw`Derive $S_m=(1-r^{m+1})/(1-r)$ when $r\ne 1$.`,[
 {title:'Shift by multiplication',body:String.raw`rS_m=r+r²+⋯+r^{m+1}.`,why:'这是两个有限和，逐项相减无需收敛前提。'},
 {title:'Cancel the internal terms',body:String.raw`S_m−rS_m=1−r^{m+1}. If $r\ne 1$, divide by 1−r to obtain the formula.`,why:'分母非零条件必须在除法前声明。'}
 ],String.raw`The identity holds for every finite m and every $r\ne 1$.`)),
 s('limit','The last power vanishes precisely in the stable ratio range','幅度与符号分开分析','负公比的余项也受 |r| 控制。',
 p(String.raw`当 $|r|<1$ 时，$|r^{m+1}|=|r|^{m+1}\to 0$，因此有限公式给 $S_m\to 1/(1-r)$。正公比的幂衰减可由 Bernoulli 应用于倒数证明，负公比则只多一个交替符号。`),
 m(String.raw`\left|\frac1{1-r}-S_m\right|=\frac{|r|^{m+1}}{|1-r|}\quad(|r|<1).`),
 p(String.raw`这不只给和，也给截断误差。r 越接近单位幅度，通常需要更多项才能达到同一精度；公式不能从不收敛区域拿来作“数值求和”。`)),
 s('boundaries','Handle r=1, r=−1 and larger magnitudes explicitly','分母例外与通项条件分别使用','不是所有发散都同一个方向。',
 table(['Ratio','Partial-sum behaviour','Conclusion'],[['r=1','S_m=m+1→+∞','Divergent'],['r=−1','S_m alternates 1 and 0','No finite limit'],['r>1','Positive terms do not vanish','Diverges to +∞'],['r<−1','Terms grow in magnitude','No finite series limit']]),
 p(String.raw`$|r|>1$ 时通项不趋零，已足以排除有限收敛；若 $r<-1$，不能因此说部分和趋正无穷，因为符号结构不同。`)),
 s('starting-index','Removing the zeroth term changes the sum','比例结构不变，常数要调整','任意固定系数可用有限线性法则。',
 p(String.raw`$|r|<1$ 时，从 $n=1$ 开始的和为 r/(1−r)。更一般从 $n=N$ 开始，先写 $r^N\sum_{j=0}^{\infty} r^j$，得到 $r^N/(1-r)$，这里 N 是固定非负整数。`),
 p(String.raw`若公比为零且 $N\ge 1$，尾和为零；从零开始则为一。明确起点可以防止同一公比看似出现两个互相矛盾的和。`)),
 s('comparison','A geometric envelope controls many other positive series','逐项不必精确相等','只要最终压在固定收敛尾部下即可。',
 p(String.raw`比值判别会证明某个尾部 a_{N+k}≤a_Nq^k，0<q<1。右侧是固定倍数的几何级数，因此能用比较判别保证左侧收敛。`),
 p(String.raw`这里 k 是尾部位移，而不是重新把 $a_N$ 误写成依赖 k 的常数。正确的指标偏移与固定起点，是将局部比例转成全尾部估计的关键。`))
 ],takeaways:['先证明有限几何和，再取极限。','实公比的准确收敛条件为 |r|<1。','±1、零与负的大公比必须分别处理。','起点影响和，余项公式给出明确截断误差。'],connections:[{id:'sequence-powers',reason:'固定公比幂的幅度决定有限公式的极限。'},{id:'term-test',reason:'单位及更大幅度的通项阻止级数收敛。'},{id:'ratio-test',reason:'稳定小于一的尾部比例产生几何上包络。'}]
},
{
 id:'harmonic-series',minutes:25,sourcePages:[81,81],sourceRefs:['Example 8.5; Remark 8.9 · printed p.81','Teaching expansion: weak block inequalities, full-tail escape and fixed-length versus variable-length tails'],
 lead:"到第百万项，每一项已经小得几乎看不见，为什么后面仍能继续攒出任意大的总量？单项缩小了，参与相加的数量却还能跟着增加。",
 sections:[
 {
  "id": "statement",
  "title": "Tiny terms can retain a fixed amount per block",
  "zh": "越往后看，每一整块仍有不可忽略的贡献",
  "summary": "别把固定几个小项，误当成任意长尾巴都小。",
  "blocks": [
    {
      "type": "p",
      "text": "对1+1/2+1/3+⋯，从第n+1项加到第2n项：这里有n项，每项都至少为1/(2n)，整段就至少为1/2。即使n是一百万，甚至再大，这个下界仍不改变。"
    },
    {
      "type": "math",
      "tex": "\\sum_{k=n+1}^{2n}\\frac1k\\ge n\\cdot\\frac1{2n}=\\frac12."
    },
    {
      "type": "p",
      "text": "继续按倍增位置分块，每一新块都至少再加半个单位，无限多块便无法被一个有限总额挡住。通项趋零没有失败；失败的是把通项信息直接升级成总和信息。下面把分块下界传给全部足够晚的部分和，而不只证明某几个特殊位置很大。"
    },
    {
      "type": "callout",
      "title": "Harmonic divergence",
      "text": "The harmonic series $\\sum_{n=1}^{\\infty}1/n$ has partial sums $H_n\\to +\\infty $, although $1/n\\to 0$.",
      "tone": "insight"
    }
  ]
},
 s('blocks','A dyadic block contains enough small terms to retain fixed mass','第 k 块的项数与最小项相配','使用≥而非对每块强写严格大于。',
 m(String.raw`\sum_{n=2^{k-1}+1}^{2^k}\frac1n\ \ge\ 2^{k-1}\frac1{2^k}=\frac12\qquad(k\ge1).`),
 p(String.raw`这一块有 $2^{k-1}$ 项，每项至少 $1/2^k$。第一块可能恰好等于一半，非严格不等式已经足够给无界结论，不必为了“增长”强求每块严格超过。`)),
 s('proof','Block lower bounds force the complete partial-sum tail to escape','先得无界子位置，再用单调传全尾部','两步不能省成同一句。',
 proof('The harmonic partial sums tend to +∞',String.raw`Let $H_n=\sum _{j=1}^n1/j$.`,String.raw`Show $H_n\to +\infty $.`,[
 {title:'Accumulate dyadic block contributions',body:String.raw`For every $m\ge 1$, $H_{2^m}\ge 1+m/2$ by summing the m block lower bounds.`,why:'只用有限块相加，所以完全合法。'},
 {title:'Choose a threshold block',body:String.raw`Given $H>0$, AP supplies m with $1+m/2>H$. Put $N=2^m$.`,why:'把任意有限目标换成一个实际有限指标。'},
 {title:'Use positivity to control all later sums',body:String.raw`For $n\ge N$, $H_n\ge H_N>H$ because all increments are positive.`,why:'不能只由某条子列很大就断言整列逃逸；单调性补上这步。'}
 ],String.raw`Thus the full partial-sum sequence diverges to positive infinity.`)),
 s('cauchy','The same blocks violate uniform tail smallness','任意晚仍有长度相应增长的尾和','固定长度尾和趋零仍然不够。',
 p(String.raw`对每个 n，有 $H_{2n}-H_n\ge 1/2$。给 $ε_{0}=1/4$，任何起点之后都能选这两个晚指标，违反 Cauchy 条件。`),
 p(String.raw`若尾和长度 j 固定，$\sum _{k=n+1}^{n+j}1/k\le j/(n+1)\to 0$。级数 Cauchy 却要同时控制所有 $m\ge n$，允许长度随起点增长。这正是两种结论的量词差距。`)),
 s('comparisons','A harmonic lower bound proves other positive divergences','大于发散正级数才可推出发散','方向反过来一般无信息。',
 p(String.raw`若最终 $a_n\ge c/n$、$c>0$，则其尾部部分和不小于固定倍数的调和尾和，因此趋正无穷。若只是 $a_n\le 1/n$，则可能收敛，例如 $1/n^{2}$，也可能仍发散。`),
 p(String.raw`这个反例帮助校准比较判别的方向：小于一个发散对象并不能被它拖着发散；要用下界阻止有限和。`)),
 s('intuition','Small terms need enough decay relative to their number','把一段贡献作为观察单位','后续 p 级数会把块贡献变成几何尺度。',
 p(String.raw`对 $1/n^p$，在二倍区间内有约 $2^k$ 个项，每项约 2^{-kp}，块量级变成 $2^{k(1-p)}$。$p=1$ 正好每块固定量，$p>1$ 时块贡献才有可能形成收敛几何级数。`),
 p(String.raw`这是一种可以落实为严格上下界的尺度观察，并非“项变小就会收敛”的直觉。p 级数篇会给不使用积分的完整证明。`))
 ],takeaways:['调和通项趋零，但部分和趋正无穷。','二倍块至少贡献一半，有限块累计证明无界。','单调性把大子位置传成完整尾部逃逸。','固定长度尾和小不等于所有尾长统一小。'],connections:[{id:'term-test',reason:'通项趋零只是必要条件，调和是反向失败的关键例子。'},{id:'series-cauchy',reason:'倍长尾和直接违反统一小尾和条件。'},{id:'p-series',reason:'二倍分块推广出精确的 p=1 阈值。'}]
},
{
 id:'telescoping',minutes:24,sourcePages:[80,80],sourceRefs:['Example 8.3 finite cancellation · printed p.80','Teaching expansion: general telescoping identity, exact remainders and grouping boundaries'],
 lead:"一串看起来越来越复杂的分数，为什么加得越长，反而只剩一个很简单的尾巴？有时难点不在求和，而在认出每一项其实是两次相邻状态的差。",
 sections:[
 {
  "id": "identity",
  "title": "A long sum with only two surviving endpoints",
  "zh": "分母里相邻的两个数，藏着怎样的抵消？",
  "summary": "先精确算有限段，再问尾巴最终去了哪里。",
  "blocks": [
    {
      "type": "p",
      "text": "先不要猜无限和。观察1/[n(n+1)]：分母里相邻的n与n+1，恰好让两个倒数相减时的分子变成1。于是一个乘积分母，变成了相邻两项的交接。"
    },
    {
      "type": "math",
      "tex": "\\frac1{n(n+1)}=\\frac1n-\\frac1{n+1},\\qquad\\sum_{n=1}^{N}\\frac1{n(n+1)}=1-\\frac1{N+1}."
    },
    {
      "type": "p",
      "text": "中间的1/2、1/3等都各出现一次正号与负号，最后只剩开头的1和尾端的−1/(N+1)。例如加前100项不是“约等于很多小数”，而是精确等于100/101。让N趋于无穷，尾巴趋零，和才得到1。"
    },
    {
      "type": "math",
      "tex": "\\sum_{n=1}^{m}(u_n-u_{n+1})=u_1-u_{m+1}."
    },
    {
      "type": "p",
      "text": "这条一般公式与累计净变化相同：中间状态只负责交接，最终由两端决定。注意抵消发生在每个有限和里；无限级数是否收敛，仍需检查剩下的尾端是否有有限极限。下面保留这一步，避免“全划掉就算完”的错觉。"
    }
  ]
},
 s('proof','Convergence is exactly the finite limit of the trailing endpoint','不需要先知道每个差的总和','也不能丢掉不趋零的尾项。',
 proof('General telescoping convergence',String.raw`Let $u_n$ be a real sequence and $a_n=u_n-u_{n+1}$.`,String.raw`Show $\sum a_n$ converges iff $u_n$ has a finite limit U, and then the sum is $u_{1}-U$.`,[
 {title:'If the endpoint converges',body:String.raw`If $u_n\to U$, the finite identity gives $s_m=u_{1}-u_{m+1}\to u_{1}-U$.`,why:'指标平移与有限线性极限法则合法。'},
 {title:'If the partial sums converge',body:String.raw`If $s_m\to S$, rearrange the finite identity as $u_{m+1}=u_{1}-s_m\to u_{1}-S$. A finite first term does not change convergence of $u_n$.`,why:'反向也由有限等式得到，没有假设无穷和先存在。'}
 ],String.raw`The telescoping criterion and value follow.`)),
 {
  "id": "example",
  "title": "The reciprocal product has sum one",
  "zh": "部分分式的合法分母要确认",
  "summary": "还可直接读出精确尾误差。",
  "blocks": [
    {
      "type": "math",
      "tex": "\\frac1{n(n+1)}=\\frac1n-\\frac1{n+1},\\qquad s_m=1-\\frac1{m+1}\\longrightarrow1."
    },
    {
      "type": "p",
      "text": "$n\\ge 1$ 时两个分母均非零，裂项合法。取前 m 项后的剩余和为 1/(m+1)，不是随意说“后面很小”。要误差小于 ε，选 $m+1>1/ε$ 即可。"
    },
    {
      "type": "p",
      "text": "所以开头的技巧有两层：先从相邻分母发现差分写法，再把尾端1/(m+1)趋零的事实接进一般定理。只有第一层，尚不能保证任何望远镜形式都会收敛。"
    }
  ]
},
 s('useful-bound','A telescoping majorant can prove convergence without exact summation','比较对象可比原式稍大','不必把原通项精确裂开。',
 p(String.raw`对 $n\ge 2$，$1/n^{2}\le 1/[n(n-1)]=1/(n-1)-1/n$。故 $\sum _{n=1}^m1/n^{2}\le 2-1/m$，正部分和有界而收敛。`),
 p(String.raw`这里求出的是方便上界，原级数和不等于二。找到一个足够好的有限界，已经完成收敛证明，不必强行追求最紧界。`)),
 s('false-infinity','Formal infinite cancellation can hide an oscillating endpoint','最后剩余项不能被无故删去','有界尾项也未必有极限。',
 p(String.raw`若 $u_n=(-1)^{n}$，则 $a_n=u_n-u_{n+1}$ 在正负二间交替，$s_m=u_{1}-u_{m+1}$ 也振荡。不能把所有内部 $u_n$ “无限相消”后只留下 $u_{1}$。`),
 p(String.raw`有限相消从未失效，失效的是尾端极限不存在。裂项方法不是自动收敛判别，它只是把问题转成一个更简单的端点数列。`)),
 s('grouping','Consecutive finite grouping preserves an existing limit but not its converse','分组边界是部分和子列','缺少完整收敛时分组可能掩盖坏项。',
 p(String.raw`若原部分和趋 S，按有限连续块分组后的边界部分和是其子列，仍趋 S。反向不总成立：1−1+1−1+… 每两项一组得到零块，边界和恒零，原部分和却在一、零间摆动。`),
 p(String.raw`因此即使分组后的式子很漂亮，也要确认组内剩余部分趋零，才能从边界恢复所有部分和。级数重排篇会用这个检查严谨分析条件收敛的次序变化。`))
 ],takeaways:['先证明有限部分和的首尾端点恒等式。','尾端有有限极限才给有限和，不能直接删去。','裂项上包络可证明收敛而不精确求和。','分组边界收敛不自动恢复原部分和收敛。'],connections:[{id:'series-definition',reason:'合法相消发生在有限部分和中。'},{id:'comparison-test',reason:'可裂开的上包络给非负级数有限界。'},{id:'rearrangements',reason:'分组与换序的无限运算必须回到完整部分和。'}]
},
{
 id:'series-cauchy',minutes:25,sourcePages:[81,81],sourceRefs:['Proposition 8.6; Remark 8.7 · printed p.81','Teaching expansion: all tail lengths, exact index shift and the empty tail'],
 lead:"后面任意固定100项都已经很小，为什么整个尾部仍可能积不住？你控制了长度100，却还没有控制所有可能的长度。",
 sections:[
 {
  "id": "statement",
  "title": "A small fixed window is not a small entire tail",
  "zh": "起点任意晚，终点也必须任意远",
  "summary": "Cauchy条件把整段累计的误差一次管住。",
  "blocks": [
    {
      "type": "p",
      "text": "在调和级数中，第n项之后固定100项的和不超过100/(n+1)，会趋零。可把长度换成n，从n+1加到2n，又至少得到1/2。局部小窗口越来越平静，不能阻止更长的一段留下固定变化。"
    },
    {
      "type": "math",
      "tex": "\\sum_{k=n+1}^{n+100}\\frac1k\\le\\frac{100}{n+1}\\to0,\\qquad\\sum_{k=n+1}^{2n}\\frac1k\\ge\\frac12."
    },
    {
      "type": "p",
      "text": "正确保证要求：给定ε后，先选一个N，随后任何m≥n≥N的有限尾和都小于ε，终点m可以离起点多远都行。把尾和写成部分和之差，就得到数列Cauchy条件；在实数中，它足以保证存在一个有限总和。"
    },
    {
      "type": "callout",
      "title": "Cauchy criterion for series in R",
      "text": "The series $\\sum a_n$ converges iff $\\forall\\varepsilon>0\\ \\exists N\\ \\forall m\\ge n\\ge N:\\ |\\sum_{k=n+1}^{m}a_k|<\\varepsilon$. When $m=n$ the empty sum is 0.",
      "tone": "insight"
    }
  ]
},
 s('proof','A finite tail is exactly a difference of partial sums','应用的是实数 Cauchy 收敛准则','没有新的神秘无穷运算。',
 proof('Equivalence with partial-sum convergence',String.raw`Let $s_n=\sum _{k=1}^n$ $a_k$.`,String.raw`Prove the displayed series criterion.`,[
 {title:'Identify the finite difference',body:String.raw`For $m\ge n$, $s_m-s_n=\sum _{k=n+1}^{m}a_k$. Thus the displayed condition controls every ordered pair of late partial sums.`,why:'先得到精确有限等式，再转成距离条件。'},
 {title:'Cover arbitrary pairs',body:String.raw`For arbitrary $m,n\ge N$, swap their order if needed; absolute value makes the distance unchanged. Hence the condition is exactly that $(s_n)$ is Cauchy.`,why:'只写 m≥n 没有丢掉另一半指标对。'},
 {title:'Use completeness of R',body:String.raw`By the real Cauchy criterion, $(s_n)$ is Cauchy iff it has a finite limit, which by definition is convergence of the series.`,why:'从小尾和到实际和的存在在这里使用完备性。'}
 ],String.raw`The series and sequence Cauchy statements are equivalent.`)),
 s('negation','One persistent tail separation rules out convergence','坏终点可随起点改变','固定 ε₀ 足够，不需所有误差都失败。',
 m(String.raw`\neg\text{convergence}\iff\exists\varepsilon_0>0\ \forall N\ \exists m\ge n\ge N:\ \left|\sum_{k=n+1}^{m}a_k\right|\ge\varepsilon_0.`),
 p(String.raw`调和级数取 $m=2n$，每段尾和至少一半，因此 $ε_{0}=1/4$ 永久失败。这个反驳不需要先知道精确部分和或它增长的具体速度。`)),
 s('fixed-length','Small fixed-length tails are too weak','所有固定长度可以各自成功','却不存在统一服务任意长度的起点。',
 p(String.raw`若 $a_n\to 0$，对每个固定 $j$，$a_{n+1}+\cdots +a_{n+j}\to 0$，由有限和法则成立。调和通项也有这个性质，级数仍发散。`),
 p(String.raw`缺少的是对无限多种尾长的统一性。Cauchy 的 N 不能在看到 m−n 之后再选择，这与前面讨论的统一界量词问题完全一致。`)),
 s('absolute-control','Absolute tail estimates give a stronger sufficient condition','有符号抵消可保留，但绝对控制更安全','三角不等式连接两种尾和。',
 m(String.raw`\left|\sum_{k=n+1}^{m}a_k\right|\le\sum_{k=n+1}^{m}|a_k|.`),
 p(String.raw`若绝对值级数的尾和能统一变小，原级数的尾和也能，于是原级数收敛。反向未必成立，因为原来的抵消可能让有符号尾和小，而绝对值尾和继续增大。`)),
 s('terms','A one-term tail gives the necessary term condition','必要性来自完整准则的特殊情形','不能反过来用一项替代全部尾长。',
 p(String.raw`在条件中取 $m=n+1$，得到 $|a_{n+1}|<ε$ 对所有晚 n 成立，所以通项趋零。这个推导只把全体尾长限制到长度一。`),
 p(String.raw`把它反过来会把一个特殊情形错误当成全称条件；调和级数正是说明为什么这种回推不成立。`))
 ],takeaways:['收敛等价于任意晚起点、任意尾长的有限尾和统一小。','精确恒等式 s_m−s_n 把问题还原为数列 Cauchy。','固定长度尾和小不足以保证级数收敛。','绝对尾和提供充分控制，长度一仅给必要通项条件。'],connections:[{id:'cauchy-criterion',reason:'实数中的目标存在来自部分和的 Cauchy 准则。'},{id:'harmonic-series',reason:'变长尾和显示固定长度控制为何不够。'},{id:'absolute-implies',reason:'三角不等式把绝对收敛转成原级数收敛。'}]
},
{
 id:'term-test',minutes:23,sourcePages:[81,82],sourceRefs:['Corollary 8.8; Remarks 8.9–8.10 · printed pp.81–82','Teaching expansion: partial-sum difference proof and divergence classification'],
 lead:"通项不趋零，可以立即排除收敛；通项趋零，却还不能批准收敛。必要条件像一道否决检查，过关并不等于事情已经完成。",
 sections:[
 {
  "id": "statement",
  "title": "A failed term test decides; a passed one does not",
  "zh": "先做便宜的排除，再寻找足够的收敛理由",
  "summary": "把项aₙ与累计部分和Sₙ分清。",
  "blocks": [
    {
      "type": "p",
      "text": "若部分和 $S_n\\to S\\in\\mathbb R$，则相邻部分和也趋向同一个S，所以 $a_n=S_n-S_{n-1}\\to0$。这证明收敛必须满足通项趋零，没有证明反向。"
    },
    {
      "type": "p",
      "text": "1/n与1/n²都通过了通项检查，两个级数却一发散、一收敛。因此检验未通过时可以结束“是否有限收敛”的判断；通过时应继续检查尾部累计结构，而不是把必要条件当成最终答案。"
    },
    {
      "type": "callout",
      "title": "Necessary term condition",
      "text": "If $\\sum a_n$ converges, then $a_n\\to 0$. Equivalently, if $a_n$ does not tend to 0, the series does not converge to a finite sum.",
      "tone": "insight"
    }
  ]
},
 s('proof','Successive partial sums have the same target','两项之差就是原增量','有限前项不影响极限。',
 proof('Convergence forces a_n→0',String.raw`Assume $s_n=\sum _{k=1}^n$ $a_k\to S\in R$.`,String.raw`Show $a_n\to 0$.`,[
 {title:'Shift the partial-sum index',body:String.raw`For $n\ge 2$, $s_{n-1}\to S$ as well, because a finite index shift preserves the limit.`,why:'相邻部分和是同一条收敛列的平移尾部。'},
 {title:'Take their finite difference',body:String.raw`$a_n=s_n-s_{n-1}\to S-S=0$ by sequence limit algebra. The first term is irrelevant to this tail limit.`,why:'只用已存在的有限极限相减，不作无穷减无穷。'}
 ],String.raw`Thus every convergent series has terms tending to zero.`)),
 s('converse','Two zero-term examples have opposite series outcomes','通过必要条件不代表已判收敛','反例要保持同一前提。',
 table(['General term','Term limit','Series'],[['1/n','0','Divergent harmonic series'],['1/n²','0','Convergent by a telescoping bound']]),
 p(String.raw`两者都满足 $a_n\to 0$，说明只靠这个信息不能判定。后续还需比较、比例、正项部分和或交错结构等额外依据。`)),
 s('nonzero-limit','A strictly positive term limit gives positive infinite sum','不仅不收敛，还能辨认方向','固定下界由保号精度构造。',
 p(String.raw`若 $a_n\to L>0$，最终 $a_n>L/2$。于是对 $m\ge N$，$s_m\ge s_{N-1}+(m-N+1)L/2\to+\infty$。$L<0$ 时对 $-a_n$ 应用同一论证，得到 $s_m\to -\infty $。`),
 p(String.raw`但通项不趋零不总意味着部分和有无穷方向，例如 $(-1)^{n}$ 的部分和有界振荡。因此强结论依赖非零目标的固定符号。`)),
 s('scope','Do not confuse terms of a sequence with terms of a series','同一 a_n 参与两个不同问题','原列是否收敛与它是否可求和分开。',
 p(String.raw`$a_n=1/n$ 作为数列收敛到零，作为级数的增量却不可有限求和。$a_n=1$ 作为数列收敛到一，作为级数显然无法收敛，因为通项未趋零。`),
 p(String.raw`正确说法应明确“数列 $a_n$ 收敛”或“级数 $\sum a_n$ 收敛”。只写“它收敛”容易把两个对象层次混起来。`)),
 s('use','A failed necessary condition can end the analysis early','成功则继续寻找充分条件','不必计算部分和才识别明显失败。',
 p(String.raw`几何级数在 $|r|\ge 1$ 时，通项不趋零，立即排除有限和；比值判别 $r>1$ 也先证明通项不可能趋零，再调用本必要条件。`),
 p(String.raw`这种工具是一条严格的逆否推理：收敛⇒通项零，所以非零⇒不收敛。不能把箭头掉转成通项零⇒收敛。`))
 ],takeaways:['级数收敛必有通项趋零。','证明来自两个相邻部分和的同目标极限之差。','零通项不能判收敛，调和与平方倒数方向不同。','非零有限目标还可用保号给部分和的无穷方向。'],connections:[{id:'series-definition',reason:'通项与部分和不是同一个数列。'},{id:'sequence-algebra',reason:'已存在的有限极限之差给出零增量。'},{id:'ratio-test',reason:'比例超过一会违反必要通项条件。'}]
},
{
 id:'series-algebra',minutes:25,sourcePages:[80,80],sourceRefs:['Definition 8.1 and Remark 8.2 · printed p.80','Teaching expansion: complete linearity and finite-change proofs; grouping and product boundaries'],
 lead:"两列发散的项逐项抵消后可以全变成零，为什么仍不能说“两个无穷相减等于零”？合法的是每次有限截断的抵消，不是给不存在的总和补一个数。",
 sections:[
 {
  "id": "linearity",
  "title": "Termwise cancellation does not assign missing sums",
  "zh": "先有有限等式，再传递已存在的极限",
  "summary": "线性规则的前提，是两份总和已经各自存在。",
  "blocks": [
    {
      "type": "p",
      "text": "取aₙ=1、bₙ=−1，逐项相加确实恒为零；前N项也确实满足N+(−N)=0。但Σaₙ与Σbₙ没有有限实数和，不能把这条逐项事实写成两个有限总和之间的减法。"
    },
    {
      "type": "p",
      "text": "若两份级数原本分别收敛到A、B，情况才不同：先在每个有限截断上相加，再对已知存在的部分和极限用代数法则，就能得到A+B。下面沿这个次序证明线性，同时检查有限改项、分组和逐项乘法的边界。"
    },
    {
      "type": "callout",
      "title": "Linearity",
      "text": "If $\\sum a_n=A$ and $\\sum b_n=B$ converge in R, then for $α,β\\in R$ the series $\\sum (αa_n+βb_n)$ converges to αA+βB.",
      "tone": "insight"
    }
  ]
},
 s('proof','Prove the finite identity and pass to known limits','没有交换无穷次操作','只有固定两个部分和数列。',
 proof('Linearity through partial sums',String.raw`Let $s_m=\sum _{n=1}^m$ $a_n\to A$ and $t_m=\sum _{n=1}^m$ $b_n\to B$.`,String.raw`Show $\sum (αa_n+βb_n)=αA+βB$.`,[
 {title:'Use finite distributivity',body:String.raw`The mth partial sum of the combined series is exactly $αs_m+βt_m$.`,why:'有限加法里分配与合并都合法。'},
 {title:'Use finite sequence algebra',body:String.raw`As $m\to \infty $ this expression tends to αA+βB, so the combined series has the asserted sum by definition.`,why:'固定数量的已收敛数列可组合，未作未经证明的无限重排。'}
 ],String.raw`The linearity law is established.`)),
 s('finite-change','Finite modifications shift the sum by a fixed finite amount','收敛性不变，数值通常改变','删除前段与改动前段都按同一等式处理。',
 proof('Effect of finitely many changed terms',String.raw`Assume $a_n=b_n$ for $n>r$.`,String.raw`Relate the two partial-sum limits.`,[
 {title:'Compute their eventual difference',body:String.raw`For every $m\ge r$, $\sum _{n=1}^m$ $b_n-\sum _{n=1}^m$ $a_n=C=\sum _{n=1}^r(b_n-a_n)$, independent of m.`,why:'所有后项逐个抵消，只留下固定有限误差。'},
 {title:'Transfer convergence both ways',body:String.raw`One partial-sum sequence has a finite limit iff the other does, and the limits differ by C.`,why:'加固定实数不改变收敛性，但不能宣称和本身不变。'}
 ],String.raw`Finite changes preserve convergence character and shift the sum by C.`)),
 s('divergent-inputs','Cancellation of divergent terms does not assign sums to them','逐项组合本身可以有意义','但无穷减无穷不是证明。',
 p(String.raw`$a_n=1$、$b_n=-1$ 的逐项和恒零，因此组合级数收敛到零；原两级数分别向正、负无穷，不能用“两个普通无穷相加等于零”解释。只有组合部分和的精确有限抵消是合法依据。`),
 p(String.raw`若一条级数已收敛，而它与另一条的和也收敛，则由有限部分和相减可以反推另一条收敛。反过来，收敛级数加一条真正发散级数不能突然收敛，否则会有矛盾。`)),
 s('grouping','Consecutive finite grouping preserves an already convergent sum','分组边界是部分和子列','从分组收敛回到原级数需要补条件。',
 p(String.raw`将原收敛级数按有限连续块分组，块边界部分和就是原 $s_n$ 的子列，仍趋同一值。但 1−1+1−1+… 按两项一组为零，原级数却不收敛，说明反向可能失败。`),
 p(String.raw`若要从分组边界推出所有部分和收敛，还要控制块内剩余误差趋零。仅仅“每组有限”不够，因为组的长度可能变化且内部波动可能保留。`)),
 s('products','Termwise multiplication is not the linearity theorem','两个收敛输入仍需新论证','更一般的乘法规则有额外结构。',
 p(String.raw`两条相同交错级数 $a_n=(-1)^{n+1}/\sqrt{n}$ 都由 Leibniz 收敛，但逐项乘积为 1/n，级数发散。因而不能把数列乘积极限直接套成“收敛级数逐项乘积必收敛”。`),
 p(String.raw`Cauchy 乘积是另一种双指标组合，也不等于逐项乘积。当前只使用已经证明的线性规则与有限改项，不把复杂无穷运算当成自动继承的代数。`))
 ],takeaways:['线性规则先在有限部分和上成立，再传递已存在的极限。','有限改项不改收敛性，却通常改变和。','发散项的逐项抵消不等于合法无穷数值相减。','分组与逐项乘积都有边界，不能照搬有限算术。'],connections:[{id:'sequence-algebra',reason:'固定数量部分和数列的线性极限给出规则。'},{id:'rearrangements',reason:'换序与分组需更精确的尾部分析。'},{id:'leibniz',reason:'交错例子可展示线性之外的乘法失败。'}]
}
];
