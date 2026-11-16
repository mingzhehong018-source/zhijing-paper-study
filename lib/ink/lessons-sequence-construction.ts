import {type DeepLesson,section as s,p,m,callout,table,proof} from './lesson-types';
export const sequenceConstructionLessons:DeepLesson[]=[
{
  "id": "arithmetic-mean-limit",
  "minutes": 28,
  "sourcePages": [
    73,
    73
  ],
  "sourceRefs": [
    "Corollary 7.12 · printed p.73 (proof supplied as teaching expansion)",
    "Teaching expansion: finite-head/tail proof, converse failure and general averaging boundary"
  ],
  "lead": "平均线越来越平，单次表现却可能一直大起大落。平均保留下来的稳定，有时恰恰来自被它抹掉的波动。",
  "sections": [
    {
      "id": "statement",
      "title": "A stable average can hide unstable performances",
      "zh": "平均分稳了，为什么每次发挥还没稳？",
      "summary": "先看平均怎样隐藏波动，再问原项稳定时平均为何跟随。",
      "blocks": [
        {
          "type": "p",
          "text": "假设一条练习评分记录是0、100、0、100……。每次发挥都在两个极端切换，累计平均却依次为0、50、33⅓、50、40、50……，逐渐靠近50。看平均曲线，很容易错把统计结果的平稳，当成单次表现的平稳。"
        },
        {
          "type": "math",
          "tex": "a_{2k-1}=0,\\quad a_{2k}=100;\\qquad A_{2k}=50,\\quad A_{2k-1}=\\frac{100(k-1)}{2k-1}\\longrightarrow50."
        },
        {
          "type": "p",
          "text": "这个例子否定的是逆方向：平均收敛不能恢复被平均掉的每项信息。现在把问题反过来：如果每一次的评分确实趋向L，早期的几次低分会不会把累计平均永远拖在下面？"
        },
        {
          "type": "callout",
          "title": "Arithmetic mean theorem",
          "text": "If $a_n\\to L$∈R, then $A_n=(a_1+\\cdots+a_n)/n\\to L$. This is often called the Cesàro mean theorem.",
          "tone": "insight"
        },
        {
          "type": "p",
          "text": "定理保证不会。关键不在于早期误差突然消失，而在于固定的早期记录占全部记录的比例趋零；新加入的大多数记录则已经接近L。接下来把这两种影响分开控制。"
        }
      ]
    },
    {
      "id": "decomposition",
      "title": "Separate a fixed head from an accurate tail",
      "zh": "先固定精度对应的分界，再让分母增长",
      "summary": "前段可能很大，但项数固定。",
      "blocks": [
        {
          "type": "p",
          "text": "先看最简单的版本：第一次数值为0，此后每次都是100，那么n次平均为100−100/n，确实趋向100。一次失误的权重是1/n。一般证明允许前面有任意有限多次大偏差，后面也不必恰等于L，只需逐渐接近。"
        },
        {
          "type": "math",
          "tex": "A_n-L=\\frac1n\\sum_{k=1}^{n}(a_k-L)."
        },
        {
          "type": "p",
          "text": "给目标精度后，先选 N 使 k≥N 时 |$a_k$−L| 很小。前 N−1 项不必接近 L，却只有固定有限多个，可把其误差绝对值总和记为 C。随后 n 增大时，C/n 会变小。"
        }
      ]
    },
    {
      "id": "proof",
      "title": "Dilute the finite head and bound the whole tail",
      "zh": "不能把每项误差都假装很小",
      "summary": "空前段按零和处理。",
      "blocks": [
        {
          "type": "proof",
          "title": "Convergence of arithmetic means",
          "given": "Assume $a_n\\to L$.",
          "goal": "Show $A_n$→L.",
          "steps": [
            {
              "title": "Fix the accurate tail",
              "body": "Given $\\varepsilon>0$, choose N so that $k\\ge N$ implies $|a_k-L|<\\varepsilon/2$. Let $C=\\sum_{k=1}^{N-1}|a_k-L|$, with $C=0$ when $N=1$.",
              "why": "先固定分界，C 才成为与当前平均长度 n 无关的常数。"
            },
            {
              "title": "Choose a large averaging length",
              "body": "Take $M\\in \\mathbb N$ with M≥N and M>2C/ε. For $n\\ge M$, split the sum at N.",
              "why": "AP 保证有限前段误差除以 n 后足够小。"
            },
            {
              "title": "Control both contributions",
              "body": "$|A_n-L|\\le C/n+(1/n)\\sum_{k=N}^{n}|a_k-L|<\\varepsilon/2+[(n-N+1)/n](\\varepsilon/2)\\le\\varepsilon$.",
              "why": "全部后段共有至多 n 项，每项 ε/2，平均后仍不超过 ε/2。"
            }
          ],
          "conclusion": "Thus $A_n$→L."
        }
      ]
    },
    {
      "id": "converse",
      "title": "An average can converge while the original sequence does not",
      "zh": "相反误差可能在和里抵消",
      "summary": "平滑结果不恢复逐项目标。",
      "blocks": [
        {
          "type": "p",
          "text": "令 $a_n=(-1)^n$。前 n 项和在偶数 n 时为零、奇数 n 时为负一，因此 |$A_n$|≤$1/n$→0。原数列却在一与负一之间持续振荡。"
        },
        {
          "type": "p",
          "text": "所以均值收敛不能反推原列收敛。定理保留已存在的极限，而不是保证任何数列都能通过平均得到原本的极限。"
        }
      ]
    },
    {
      "id": "finite-changes",
      "title": "The initial segment affects the mean only by O(1/n)",
      "zh": "改动有限项仍逐渐被稀释",
      "summary": "和的数值改变，但极限不变。",
      "blocks": [
        {
          "type": "p",
          "text": "若只改前 r 项，两个平均之差为固定误差和除以 n（n≥r），故趋零。这个结论甚至不要求两条原列本身收敛；只要一个平均有有限极限，另一个就有同样极限。"
        },
        {
          "type": "p",
          "text": "但若按不受控制的权重平均，让早期项始终占固定比例，前段未必被稀释。当前 theorem 使用等权 $1/n$，不能直接推广到任意权重。"
        }
      ]
    },
    {
      "id": "meaning",
      "title": "The proof is a reusable finite-head/tail pattern",
      "zh": "不靠每项统一最优估计",
      "summary": "先粗控固定部分，再精控变化部分。",
      "blocks": [
        {
          "type": "p",
          "text": "这与收敛蕴含有界的证明有相似分段，但用途不同：那里用有限最大值包住前段，这里用固定总误差 C 再除以 n。它们都明确区分有限异常与真正尾部结构。"
        },
        {
          "type": "p",
          "text": "后面的几何平均会把误差相加改成乘积控制，需要正项保证合法；比值与根式定理又会通过望远镜乘积，回到几何平均。每一步都依赖前面真正已证明的结论。"
        }
      ]
    }
  ],
  "takeaways": [
    "原项收敛会传给等权平均，平均收敛却可能掩盖原项的持续振荡。",
    "不能对变化项数直接套固定有限和法则。",
    "逆命题失败，交替列的均值仍趋零。",
    "等权条件保护前段权重消失，不能任意改成其他平均。"
  ],
  "connections": [
    {
      "id": "sequence-limit",
      "reason": "精度先确定固定的尾部分界。"
    },
    {
      "id": "sequence-algebra",
      "reason": "有限和与误差估计用于分段控制。"
    },
    {
      "id": "geometric-mean-limit",
      "reason": "乘法均值需要相应的正项与固定因子分析。"
    }
  ]
},
{
  "id": "geometric-mean-limit",
  "minutes": 34,
  "sourcePages": [
    73,
    73
  ],
  "sourceRefs": [
    "Corollary 7.13 · printed p.73 (proof supplied as teaching expansion)",
    "Teaching expansion: constant-root lemma, logarithm-free proof and separate zero-limit case",
    "Teaching case: exact two-period return arithmetic, no fees or cash flows; finite motivation distinguished from the geometric-mean limit theorem"
  ],
  "lead": "平均涨幅是25%，账户却一分钱没赚。问题出在：连续发生的涨跌，究竟应该怎样“平均”？",
  "sections": [
    {
      "id": "statement",
      "title": "A positive average return, yet no gain",
      "zh": "先涨100%，再跌50%，平均数漏掉了什么？",
      "summary": "先找能重现实际结果的平均，再讨论无限多个倍率的极限。",
      "blocks": [
        {
          "type": "p",
          "text": "设想只有两期、没有费用和额外投入：100元先上涨100%，变成200元；再下跌50%，又回到100元。两期涨跌幅的算术平均是25%，可若真按每期上涨25%计算，最终会有156.25元，与实际路径不同。"
        },
        {
          "type": "table",
          "headers": [
            "Path",
            "First multiplier",
            "Second multiplier",
            "Final amount"
          ],
          "rows": [
            [
              "Actual",
              "2",
              "1/2",
              "100"
            ],
            [
              "25% each period",
              "1.25",
              "1.25",
              "156.25"
            ],
            [
              "0% each period",
              "1",
              "1",
              "100"
            ]
          ]
        },
        {
          "type": "p",
          "text": "我们要找一个每期相同的正倍率 g，让它连续作用两次，恰好重现原来的总倍率。这个目标决定了该求什么平均："
        },
        {
          "type": "math",
          "tex": "g^2=2\\cdot\\frac12=1,\\qquad g=1,\\qquad \\text{equivalent per-period return}=g-1=0."
        },
        {
          "type": "p",
          "text": "对正倍率 a₁,…,aₙ，同样要求 gⁿ=a₁⋯aₙ，于是得到几何平均。它保留总乘积；算术平均保留总和。这是“平均什么”决定“怎样平均”，并非其中一种平均在所有问题里都更正确。"
        },
        {
          "type": "math",
          "tex": "G_n=\\left(\\prod_{k=1}^{n}a_k\\right)^{1/n}."
        },
        {
          "type": "p",
          "text": "有限例子解释了定义。现在换一个问题：若每期倍率本身趋向 L，前 n 期的等效倍率是否也趋向 L？下面的定理回答这一点。刚才反复交替的 2、1/2 本身不收敛，所以不能用这条定理证明它的几何平均收敛；后面会直接计算这个反例。"
        },
        {
          "type": "callout",
          "title": "Geometric mean theorem",
          "text": "If $a_n>0$ for every n and $a_n\\to L$∈$[0,\\infty )$, then $G_n=(a_1a_2\\cdots a_n)^{1/n}\\to L$.",
          "tone": "insight"
        },
        {
          "type": "p",
          "text": "所有因子须严格为正。一个早期零因子就能让此后全部乘积为零；L=0 又不能取 log L。接下来的完整证明用乘积上下界处理这两处条件，不依赖尚未构造的对数。"
        }
      ]
    },
    {
      "id": "constant-root",
      "title": "A fixed positive factor has nth root tending to one",
      "zh": "有限前段乘积的影响由此消失",
      "summary": "先独立证明这条基础。",
      "blocks": [
        {
          "type": "p",
          "text": "先看100元模型里的“早期经历”：假设前面若干期的倍率乘成固定正数 C。它在 n 期等效倍率里变成 C 的 n 次根。无论早期这段曾经翻倍还是减半，其平均到每一期的影响最终都会趋向倍率1。下面先把这件事独立证明。"
        },
        {
          "type": "proof",
          "title": "Constant nth-root lemma",
          "given": "Fix $C>0$ and let $r_n=C^{1/n}$, using the already established nonnegative root.",
          "goal": "Show $r_n\\to 1$.",
          "steps": [
            {
              "title": "Handle C≥1",
              "body": "Let $u_n=r_n-1\\ge 0$. Bernoulli gives $C=(1+u_n)^n\\ge 1+nu_n$, so $0\\le u_n\\le (C-1)/n\\to 0$.",
              "why": "有限整数幂不等式把根的偏差压成常数除以 n。"
            },
            {
              "title": "Handle 0<C<1",
              "body": "Apply the first case to 1/C>1, obtaining $(1/C)^{1/n}\\to 1$. Since $r_n$ is its reciprocal, the nonzero-limit reciprocal law gives $r_n\\to 1$.",
              "why": "不需取 log，也没有对零取倒数。"
            }
          ],
          "conclusion": "Every fixed $C>0$ satisfies $C^{1/n}\\to 1$."
        }
      ]
    },
    {
      "id": "positive-proof",
      "title": "Trap a positive-limit product between two nearby constant tails",
      "zh": "固定前段变成常数的 n 次根",
      "summary": "不预先假定几何平均已收敛。",
      "blocks": [
        {
          "type": "proof",
          "title": "Geometric means when L>0",
          "given": "Let $a_n>0$ and $a_n\\to L$>0.",
          "goal": "Show $G_n$→L.",
          "steps": [
            {
              "title": "Fix a positive tail band",
              "body": "Given $\\varepsilon>0$ set $\\eta=\\min\\{L/2,\\varepsilon/3\\}>0$. Choose N such that $L-\\eta<a_k<L+\\eta$ for $k\\ge N$. Let $P=\\prod_{k=1}^{N-1}a_k>0$, with empty product $P=1$.",
              "why": "正下界保证比较乘积与后续除法合法。"
            },
            {
              "title": "Bound the product and rewrite the constants",
              "body": "For $n\\ge N$, $P(L-\\eta)^{n-N+1}\\le G_n^n\\le P(L+\\eta)^{n-N+1}$. Taking positive roots bounds $G_n$ below by $(L-\\eta)[P/(L-\\eta)^{N-1}]^{1/n}$ and above by the analogous expression with L+η.",
              "why": "把变化指数整理成固定主因子乘固定常数的根。"
            },
            {
              "title": "Use the root lemma and the chosen error",
              "body": "The lower and upper bounding sequences tend to L−η and L+η. For all sufficiently large n, they lie respectively above L−2η and below L+2η. Hence $L-\\varepsilon <G_n<L+\\varepsilon $ because $2\\eta \\le 2\\varepsilon /3<\\varepsilon $.",
              "why": "边界目标虽不同，先按给定 ε 选 η，再取得直接误差，而非错误套同目标夹逼。"
            }
          ],
          "conclusion": "Thus $G_n$→L for positive L."
        }
      ]
    },
    {
      "id": "zero-proof",
      "title": "A zero limit needs only a vanishing upper tail",
      "zh": "没有正下界，也不需要 log 零",
      "summary": "正性提供自然下界。",
      "blocks": [
        {
          "type": "proof",
          "title": "Geometric means when L=0",
          "given": "Let $a_n>0$ and $a_n\\to 0$.",
          "goal": "Show $G_n$→0.",
          "steps": [
            {
              "title": "Make all tail factors small",
              "body": "For $\\varepsilon>0$ put $\\eta=\\varepsilon/2$. Choose N such that $0<a_k<\\eta$ for $k\\ge N$ and let $P=\\prod_{k=1}^{N-1}a_k>0$, with empty product 1.",
              "why": "零目标只需一个正上界 η，不尝试构造负的乘积下界。"
            },
            {
              "title": "Separate the fixed head factor",
              "body": "For $n\\ge N$, $0<G_n\\le\\eta[P/\\eta^{N-1}]^{1/n}$. The bracketed constant is positive, so its nth root tends to 1 and is eventually less than 2.",
              "why": "有限前段影响仍由同一常数根引理控制。"
            },
            {
              "title": "Read the final tolerance",
              "body": "Thus eventually $0<G_n<2\\eta =\\varepsilon $.",
              "why": "直接建立零极限定义，不调用不合法 log(0)。"
            }
          ],
          "conclusion": "The zero-limit case is complete."
        }
      ]
    },
    {
      "id": "converse",
      "title": "Stable multiplicative averages do not recover the terms",
      "zh": "乘积可隐藏长期来回变化",
      "summary": "反方向须用反例排除。",
      "blocks": [
        {
          "type": "p",
          "text": "令 $a_{2k-1}=2$、$a_{2k}=1/2$。偶数个前项的乘积为一，奇数个的乘积为二，所以 $G_n$ 等于一或 $2^{1/n}$，都趋一。原数列却不收敛。"
        },
        {
          "type": "p",
          "text": "一个固定前项为零会让此后的几何平均恒零，即使后项趋于正 L。因此严格正项假设不仅是美观约定，还防止有限零因子永久改变乘积。"
        }
      ]
    },
    {
      "id": "ratio-link",
      "title": "Telescoping ratios turn root limits into a mean problem",
      "zh": "前段因子不能遗失",
      "summary": "精确乘积等式比模糊增长直觉可靠。",
      "blocks": [
        {
          "type": "p",
          "text": "给正项数列 $x_n$，定义 $b_1=x_1$，$b_n=x_n/x_{n-1}$（$n\\ge 2$），则 $b_1\\cdots b_n=x_n$。若相邻比值趋 L，$b_n$ 也趋 L，几何平均定理便直接给 $x_n^{1/n}\\to L$。"
        },
        {
          "type": "p",
          "text": "这条路线保留首项，避免把 n 与 n−1 的根指标混用。下一篇会把所有范围与逆命题失败完整展开。"
        }
      ]
    }
  ],
  "takeaways": [
    "先问平均要保留总和还是总乘积；连续倍率对应几何平均，等效收益率再减一。",
    "固定 C>0 的 n 次根趋一可由 Bernoulli 独立建立。",
    "正目标用两侧常数尾夹持，零目标只用正上界。",
    "几何平均收敛不能反推原列收敛。"
  ],
  "connections": [
    {
      "id": "inverse-elementary",
      "reason": "非负根的存在与连续结构已先建立。"
    },
    {
      "id": "sequence-algebra",
      "reason": "常数根的倒数与有限误差法则需合法使用。"
    },
    {
      "id": "ratio-root",
      "reason": "精确望远镜乘积把比值变为根式极限。"
    }
  ]
},
{
 id:'ratio-root',minutes:26,sourcePages:[73,73],sourceRefs:['Corollary 7.14 · printed p.73 (proof supplied as teaching expansion)','Teaching expansion: exact initial-factor encoding, zero limit and converse counterexample'],
 lead:"一个模型比另一个始终大一千倍，为什么它们的长期“每步增长尺度”却可以完全相同？固定的起点优势，会在开n次根时逐渐淡去。",
 sections:[
 {
  "id": "statement",
  "title": "A thousand-fold head start can share the same root scale",
  "zh": "相邻倍率，与从起点累计的平均倍率如何接上？",
  "summary": "把每一步的比值乘回原来的总量。",
  "blocks": [
    {
      "type": "p",
      "text": "取aₙ=1000·2ⁿ。它比2ⁿ始终大1000倍，前者每步倍率却同样是2；开n次根得到 $2\\cdot1000^{1/n}$，最后也趋向2。大小优势没有消失，被平均到越来越多步后的影响却消失了。"
    },
    {
      "type": "math",
      "tex": "a_n=a_1\\prod_{k=1}^{n-1}\\frac{a_{k+1}}{a_k},\\qquad a_n^{1/n}=\\left(a_1\\prod_{k=1}^{n-1}\\frac{a_{k+1}}{a_k}\\right)^{1/n}."
    },
    {
      "type": "p",
      "text": "这个精确乘积有n个正因子：首项加n−1个相邻比值。若这些比值趋向L，几何平均定理便把局部倍率的目标传给总量的根尺度。下面同时处理L=0，并说明反过来从根尺度稳定推比值稳定，为什么未必成立。"
    },
    {
      "type": "callout",
      "title": "Ratio-to-root criterion",
      "text": "If $a_n>0$ and $a_{n+1}/a_n\\to L$∈$[0,\\infty )$, then $a_n^{1/n}\\to L$. This is a statement about a sequence's root scale, not by itself a series-convergence test.",
      "tone": "insight"
    }
  ]
},
 s('encoding','Encode the first term and all later ratios','不要把初始因子无故删掉','用 n 个因子恢复第 n 项。',
 m(String.raw`b_1=a_1,\qquad b_n=\frac{a_n}{a_{n-1}}\ (n\ge2),\qquad\prod_{k=1}^n b_k=a_n.`),
 p(String.raw`对 $n\ge 2$，$b_n$ 是原相邻比值数列平移一个指标，因此 $b_n\to L$。有限首项 b₁ 不影响这个极限，却在精确乘积里不可省，否则恢复的是 $a_n$/a₁。`)),
 s('proof','Apply the geometric mean theorem to the encoded factors','无需先求 a_n 本身的极限','平均局部乘法就得到全程规模。',
 proof('From ratios to roots',String.raw`Let $a_n>0$ with $a_{n+1}/a_n\to L$∈$[0,\infty )$. Define $b_n$ as above.`,String.raw`Prove $a_n^{1/n}\to L$.`,[
 {title:'Verify positive convergent factors',body:String.raw`Every $b_n$>0 and $b_n\to L$ by the shifted ratio hypothesis and finite-initial-term invariance.`,why:'把新数列带入几何平均定理之前核对完整前提。'},
 {title:'Use the exact product identity',body:String.raw`The geometric mean theorem gives $(b_1\cdots b_n)^{1/n}\to L$. Telescoping yields $b_1\cdots b_n=a_n$ at every n.`,why:'不用近似符号，也没有 n 与 n−1 次根的隐性转换。'}
 ],String.raw`Hence $a_n^{1/n}\to L$, including $L=0$.`)),
 s('examples','The criterion isolates a growth scale without requiring term convergence','原列可趋零、无穷或保持固定','根目标和原项目标不同。',
 p(String.raw`对 $a_n=cq^n$，c>0、q>0，比值恒 q，因此 n 次根趋 q。若 q<1，原列趋零；$q>1$ 则原列趋无穷；$q=1$ 为固定常数，但根目标均按该结论确定。`),
 p(String.raw`对 $a_n=1/n!$，相邻比值为 1/(n+1)→0，因此 $(1/n!)^{1/n}\to 0$。它展示零比值目标可以直接由本定理处理，无需对数。`)),
 s('converse','A root limit does not force the ratios to settle','少量周期乘法偏差会在 n 次根里消失','局部增长比平均增长更敏感。',
 p(String.raw`令 $a_{2k}=1$、$a_{2k-1}=2$。其 n 次根被一与 $2^{1/n}$ 夹住，故趋一；相邻比值却在二与 1/2 之间交替，没有极限。`),
 p(String.raw`所以不能因为根极限存在，就宣布相邻比值同样趋向它。定理给从局部稳定到平均稳定的单向保证，逆向可能丢掉被平均稀释的振荡信息。`)),
 s('infinite-extension','Infinite ratios need an explicit extension argument','原有限极限定理不把无穷当实数','仍可用尾部下界建立根的逃逸。',
 p(String.raw`若正比值趋 +∞，对任意 H>0，最终 $b_k$>2H。固定前段乘积 P>0 后，$a_n^{1/n}\ge2H[P/(2H)^{N-1}]^{1/n}$，右侧最终大于 H，因为常数根趋一。故根也趋 +∞。`),
 p(String.raw`这解释 $(n!)^{1/n}\to +\infty $，但它是阈值扩展证明，不是把有限 L 定理里的 L 直接换成一个“实数无穷”。后续级数的比值、根判别还要另外检查阈值一与通项条件。`))
 ],takeaways:['正比值有有限极限时，n 次根趋同一值。','首项加平移比值构成精确 n 因子乘积。','零极限由几何平均零情形覆盖。','根极限不反推比值极限，无穷版本需阈值扩展。'],connections:[{id:'geometric-mean-limit',reason:'相邻比值连乘后使用几何平均。'},{id:'sequence-infinity',reason:'无限增长必须按阈值单独建立。'},{id:'ratio-test',reason:'后续级数判别会用相关增长信息但结论不同。'}]
},
{
 id:'monotone-sequences',minutes:23,sourcePages:[73,73],sourceRefs:['Definition 7.15 · printed p.73','Teaching expansion: adjacent versus all-index order, eventual monotonicity and recursive propagation'],
 lead:"每一步都不退后，是一个关于全部相邻位置的规则，不是看起来大致向上的趋势。单调结构能把无限多个项组织成一条次序链。",
 sections:[
 s('definitions','Adjacent inequalities determine a global index direction','默认单调允许相等','严格与非严格版本分清。',
 {"type":"p","text":"设想候选分数从某轮起一直不降，前面却有一次下降。它可能是 eventually nondecreasing，但按要求全程不降的定义，原数列仍不满足同一条件。"},
        {"type":"p","text":"比较 $a_{n+1}$ 与 $a_n$，并用传递性控制任意较晚项。strict 与 nonstrict、全列与尾部要分开；有限前段可影响单调性，却不影响极限。"},
        callout('Monotone sequence',String.raw`A sequence is nondecreasing if $a_n$≤$a_{n+1}$ for every n, and nonincreasing if $a_n$≥$a_{n+1}$ for every n. Either case is called monotone. Strict versions replace the comparison by a strict inequality.`),
 p(String.raw`常数数列两个非严格方向都成立。若从某个 N 以后才满足，称最终单调；有限前段不改变收敛性，但会影响整列是否符合定义与值域确界。`)),
 s('all-pairs','Repeated adjacent order controls every later term','有限链传递不需要极限','严格性也按相同逻辑传播。',
 proof('Adjacent and all-index monotonicity agree',String.raw`Assume $a_n$≤$a_{n+1}$ for all n.`,String.raw`Show $a_m$≤$a_n$ whenever $m<n$.`,[
 {title:'Use the finite chain',body:String.raw`For fixed $m<n$, apply the adjacent inequalities $a_m$≤$a_{m+1}$≤⋯≤$a_n$. Transitivity yields $a_m$≤$a_n$.`,why:'任意两个有限指标之间只有有限多步，可以逐步传递。'},
 {title:'Check the reverse implication',body:String.raw`If all comparisons $m<n$ satisfy $a_m$≤$a_n$, take m=k and n=k+1 to recover every adjacent inequality.`,why:'两种表述双向等价，而不是一条直觉性简写。'}
 ],String.raw`The adjacent definition is equivalent to order for every pair of indices.`)),
 s('verification','Differences, ratios and recurrence need different checks','选择适合当前表达的比较方式','比值法必须先知道项的正性。',
 p(String.raw`显式数列可看 $a_{n+1}$−$a_n$ 的符号；若所有项严格正，也可比较 $a_{n+1}$/$a_n$ 与一。存在负项或零项时，商的方向或合法性会出错，不能机械使用比值。`),
 p(String.raw`若 $a_n$=$F(n)$ 且 F 在对应实区间单调，则整数采样继承方向；反方向不成立，$F(n)$ 单调不能说明整数之间的函数也单调。`)),
 s('bounds','Direction and boundedness are independent conditions','递增可有界也可无界','收敛也不必单调。',
 table(['Sequence','Direction','Bounded?'],[['1−1/n','Increasing','Yes'],['n','Increasing','No'],['1/n','Decreasing','Yes'],['−n','Decreasing','No'],['(−1)ⁿ/n','Not monotone','Yes, and convergent']]),
 p(String.raw`非递减数列自动以下界 a₁ 控制，因此只需再找上界就有界；非递增数列则只需找下界。不要为了 MCT 重复证明已经由方向自动得到的一侧。`)),
 s('recursion','An increasing update map propagates a first comparison','先保证迭代不离开合法范围','映射单调与轨道单调不是同一命题。',
 p(String.raw`若 F 在不变区间上非递减，且 x₂≥x₁，则 x₃=$F(x_2)$≥$F(x_1)$=x₂，归纳后轨道非递减。若第一步反向，则轨道可能非递增。`),
 p(String.raw`F 非递减不直接决定轨道走向，第一步与不变范围都要检查。若 F 递减，迭代还可能上下交替，例如 $F(x)=-x$，$x_1=1$。`)),
 s('next','Monotonicity makes one near-bound term control a full tail','这正是单调收敛的额外力量','一般有界列没有这种传递。',
 p(String.raw`对递增且有上界的数列，确界逼近只给某一个 $a_N$ 足够靠近上边界；单调性让此后 $a_n$≥$a_N$，又不超过同一确界，于是全部后项一起被夹住。`),
 p(String.raw`这解释为什么单调性是有界反推收敛的关键，而不是一个随便附加的技术条件。下一篇会按上确界和下确界分别给出完整证明。`))
 ],takeaways:['相邻比较等价于任意先后指标的次序比较。','单调不等于有界，收敛也不要求单调。','正项才可安全用相邻比值判断方向。','递推轨道方向需要第一步比较与不变范围。'],connections:[{id:'monotonicity',reason:'数列是特殊离散域上的单调函数。'},{id:'monotone-convergence',reason:'单调性把一次确界逼近传递为整个尾部。'},{id:'recurrence',reason:'迭代规则、首步比较与不变范围共同决定轨道。'}]
},
{
 id:'monotone-convergence',minutes:29,sourcePages:[73,74],sourceRefs:['Theorem 7.16; Remark 7.17 and proof · printed pp.73–74','Correction: supremum approximation allows a_N=L, essential for constant or eventually constant sequences','Teaching expansion: decreasing proof and exact signed unbounded conclusions'],
 lead:"有边界，仍可能一直来回；只往前走，又可能永远走向远处。单调与有界怎样一起把整个尾部留在一个有限目标附近？",
 sections:[
 {
  "id": "theorem",
  "title": "Bounded is not enough; monotone is not enough",
  "zh": "先让两个单独的保证各自失败",
  "summary": "范围与方向分别解决一种障碍，再共同支持有限极限。",
  "blocks": [
    {
      "type": "p",
      "text": "先看一条只在0与1之间交替的数列。它没有跑出有限范围，却也没有停在一个目标附近。若把它改成1−1/n，范围仍被1限制，新增的“不再后退”究竟带来了什么？再看只保留单调、撤去上界的情况。"
    },
    {
      "type": "visual",
      "kind": "monotone-repair"
    },
    {
      "type": "p",
      "text": "有界性给非递减列的值集一个有限上确界L。上确界近似性质只能先找到某一项进入(L−ε,L]；单调性才让后面所有项也留下来。这就是从“一次成功”走到“整个尾部成功”的缺失连接。"
    },
    {
      "type": "callout",
      "title": "Monotone convergence theorem in R",
      "text": "A monotone real sequence has a finite limit iff it is bounded. If nondecreasing and bounded above, its limit is sup{$a_n$:$n\\in \\mathbb N$}; if nonincreasing and bounded below, its limit is inf{$a_n$:$n\\in \\mathbb N$}.",
      "tone": "insight"
    }
  ]
},
 {
  "id": "increasing-proof",
  "title": "One near-supremum term controls the entire later tail",
  "zh": "确界不必是某一项",
  "summary": "逼近式右端允许等号。",
  "blocks": [
    {
      "type": "p",
      "text": "对图中的1−1/n，边界是L=1。一般证明无需知道具体公式：先把L选成值集的上确界，再找一项超过L−ε；随后每项都不低于它，又都不超过L。下面把这条思路按选择顺序写完整。"
    },
    {
      "type": "proof",
      "title": "The increasing bounded case",
      "given": "Let $a_n$ be nondecreasing and bounded above. Its nonempty value set has L=sup{$a_n$}.",
      "goal": "Show $a_n\\to L$.",
      "steps": [
        {
          "title": "Approach the least upper bound",
          "body": "Given $\\varepsilon >0$, supremum approximation gives an index N with $L-\\varepsilon <a_N\\le L$.",
          "why": "如果最大值已取到，a_N=L 完全合法；不能强求 a_N<L。"
        },
        {
          "title": "Use monotonicity for all later indices",
          "body": "For $n\\ge N$, $L-\\varepsilon <a_N\\le a_n\\le L$, so $|a_n-L|=L-a_n<\\varepsilon $.",
          "why": "一个接近上界的成员通过单调性升级为全尾部保证。"
        }
      ],
      "conclusion": "Thus the sequence converges to its value-set supremum."
    }
  ]
},
 s('decreasing-proof','The lower-bound proof must reverse both comparisons','下确界逼近从右侧进入','同一逻辑但不可漏换方向。',
 proof('The decreasing bounded case',String.raw`Let $a_n$ be nonincreasing and bounded below. Let L=inf{$a_n$}.`,String.raw`Show $a_n\to L$.`,[
 {title:'Approach the greatest lower bound',body:String.raw`For $\varepsilon >0$, choose N with $L\le a_N<L+\varepsilon $ by infimum approximation.`,why:'下确界给一个在目标右侧的实际成员。'},
 {title:'Trap the full later tail',body:String.raw`For $n\ge N$, $L\le a_n\le a_N<L+\varepsilon $, hence $|a_n-L|=a_n-L<\varepsilon $.`,why:'递减保证更晚项不再高过已选近点。'}
 ],String.raw`The decreasing sequence converges to its value-set infimum.`)),
 s('unbounded','Monotone unbounded sequences escape in a fixed direction','不是笼统说没有有限极限','方向由单调性确定。',
 p(String.raw`若非递减列没有上界，给 H>0，存在 N 使 $a_N$>H；此后 $a_n$≥$a_N$>H，故 $a_n\to +\infty $。非递增列没有下界时同理趋 −∞。`),
 p(String.raw`一般无界列可以反复回零，单调列却不能从越过的高度退回。因此在单调背景里，无界不仅排除有限极限，还决定整个尾部的有符号逃逸。`)),
 s('completeness','The existence of the boundary uses completeness','在 Q 中有理项仍可能逼近无理边界','同样不等式不保证极限留在任意数系。',
 p(String.raw`可在 Q 中逐次取越来越精确的正有理数平方根逼近，得到递增有理数列、又被二控制，却在 R 中趋 sqrt(2)。它没有有理数极限，显示 MCT 的实数环境不可忽略。`),
 p(String.raw`证明真正使用完备性的地方是 L 的存在。后面每个 ε 的估计只用确界性质与次序，但不能因此说整个定理不需要完备性。`)),
 {
  "id": "application",
  "title": "A recurrence needs invariance before invoking the theorem",
  "zh": "候选固定点不负责证明收敛",
  "summary": "先建立方向与界，再辨认极限。",
  "blocks": [
    {
      "type": "p",
      "text": "递推 $x_{n+1}=F(x_n)$ 中，可先找保持不变的区间，证明首步方向，再用 F 的单调性或直接差式传递。方向和共同界完成后，MCT 才给有限极限。"
    },
    {
      "type": "p",
      "text": "只有此时并且 F 在极限点连续，才可把极限代入递推式得到 $L=F(L)$。解这条方程只提供必要候选，不能替代前面的存在证明。"
    },
    {
      "type": "p",
      "text": "这里构造的是一条足以保证收敛的路线，不要求所有收敛列都单调。例如(−1)ⁿ/n并不单调，却仍趋零。有界加单调的作用，是让我们在尚未知晓极限存在时，直接把它建立出来。"
    }
  ]
}
 ],takeaways:['单调加相应单侧有界保证有限收敛。','递增极限为上确界，递减极限为下确界。','逼近式必须允许确界已取到的等号。','单调无界给有符号无穷，完备性负责有限边界存在。'],connections:[{id:'supremum',reason:'上确界逼近与单调性共同控制尾部。'},{id:'infimum',reason:'递减版本使用下确界的右侧逼近。'},{id:'recurrence',reason:'先证明方向与界，才能安全进入固定点辨认。'}]
},
{
 id:'recurrence',minutes:34,sourcePages:[74,75],sourceRefs:['§7.4; Example 7.18 · printed pp.74–75','Corrections: the below-fixed-point induction proves x_n≤α, not x_n≥α; all starting regimes x₁>1 are handled','Teaching expansion: convergence before fixed-point passage and a false-candidate counterexample'],
 lead:"每一步都严格按规则纠正，为什么仍可能永远到不了答案？“下一步怎么算”与“最后会去哪儿”，是两份不同的保证。",
 sections:[
 {
  "id": "setup",
  "title": "A perfectly followed rule can oscillate forever",
  "zh": "有固定点，不等于会走到固定点",
  "summary": "先观察轨道，再讨论极限方程。",
  "blocks": [
    {
      "type": "p",
      "text": "规则很简单：把当前数x更新成2−x。从0出发，得到0、2、0、2……，每一步都合法，却永远在两端来回。如果直接写“设极限为L，则L=2−L”，会算出1；但数列从来没有靠近这个答案。"
    },
    {
      "type": "math",
      "tex": "F(x)=2-x:\\quad0\\mapsto2\\mapsto0\\mapsto2\\mapsto\\cdots,\\qquad L=F(L)\\ \\Longrightarrow\\ L=1."
    },
    {
      "type": "p",
      "text": "方程只告诉我们：如果存在极限且允许把极限传过F，它必须是哪个候选。对比规则G(x)=(x+1)/2，它同样把1保持不动，却还满足|G(x)−1|=|x−1|/2；这一次，误差真的每步减半。两条规则的区别不在答案，而在通往答案的过程。"
    },
    {
      "type": "callout",
      "title": "First-order recurrence",
      "text": "Given x₁ and an update map F, define $x_{n+1}=F(x_n)$. To obtain a real sequence, every $x_n$ must lie in Dom F. An invariant set D satisfies $x_1\\in D$ and $F(D)\\subseteq D$, ensuring all iterates are defined.",
      "tone": "insight"
    },
    {
      "type": "p",
      "text": "所以递推至少要交代：初值能否启动、后续是否一直有定义、轨道为什么收敛，最后才用连续性与固定点方程识别目标。下面的√(1+x)模型会分别检查这些环节，而不把“解出一个根”当成过程已经成功。"
    }
  ]
},
 {
  "id": "candidate",
  "title": "A convergent trajectory has a fixed-point limit only under continuity",
  "zh": "先以假设方式寻找候选",
  "summary": "解出的数还要筛掉符号与域不合法者。",
  "blocks": [
    {
      "type": "p",
      "text": "开头F与G拥有同一个固定点，轨道结局却不同。这说明本节写下的极限方程始终带着“若已证明收敛”的条件；真正需要补的工作，是后面关于区间、单调与界的证明。"
    },
    {
      "type": "p",
      "text": "若 $x_n\\to L$ 且 F 在 L 连续，则平移指标不改变极限，$x_{n+1}\\to L$；同时 $F(x_n)\\to F(L)$，唯一性给 $L=F(L)$。这是一条条件命题，不是先证明轨道收敛。"
    },
    {
      "type": "math",
      "tex": "L=\\sqrt{1+L}\\ \\Longrightarrow\\ L\\ge0,\\quad L^2-L-1=0,\\quad L=\\alpha:=\\frac{1+\\sqrt5}{2}."
    },
    {
      "type": "p",
      "text": "二次方程还有 $\\beta =(1-\\sqrt{5})/2<0$，但原根式输出非负，β 不满足未平方前的方程，必须排除。"
    }
  ]
},
 s('below-proof','Starting below α gives increasing bounded iterates','上界归纳不能写反方向','同一个不变区间同时支持单调性。',
 proof('Convergence from 1<x₁<α',String.raw`Let $F(x)=\sqrt{1+x}$, $\alpha =(1+\sqrt{5})/2$, and $1<x_1<\alpha $.`,String.raw`Show $x_n$ increases to α.`,[
 {title:'Preserve the interval',body:String.raw`Since F is strictly increasing and $F(\alpha )=\alpha $, if $1<x_n<\alpha $ then $1<F(x_n)<\alpha $. Thus all terms lie in (1,α).`,why:'这一步证明的是上界 x_n<α，不能误写成 x_n≥α。'},
 {title:'Verify the direction',body:String.raw`For 1<x<α, $1+x-x^2>0$ because x lies between the two roots $\beta <0<1<\alpha $. Both x and $F(x)$ are positive, so $F(x)$>x by comparison of squares. Hence $x_{n+1}>x_n$.`,why:'平方比较前检查正性，方向由固定点两侧的差式决定。'},
 {title:'Establish convergence before identifying the limit',body:String.raw`The sequence is increasing and bounded above, so MCT gives a finite limit $L\ge 1$. Continuity of F then gives $L=F(L)$, forcing $L=\alpha $.`,why:'先用定理建立存在，再用固定点方程辨认目标。'}
 ],String.raw`The iterates converge increasingly to α.`)),
 s('above-proof','Starting above α gives decreasing bounded iterates','另一初值区间也要完整检查','等于固定点的情形直接恒定。',
 proof('Convergence from x₁>α and the equality case',String.raw`Use the same F and α, now with $x_1>\alpha $.`,String.raw`Show $x_n$ decreases to α; also handle $x_1=\alpha $.`,[
 {title:'Preserve the lower bound',body:String.raw`If $x_n>\alpha $, strict increase of F gives $F(x_n)$>$F(\alpha )=\alpha $. Thus all iterates stay above α.`,why:'下界先建立，后续递减不会跌出合法区间。'},
 {title:'Show the strict decrease',body:String.raw`For x>α, $x^2-x-1>0$, so $x^2>1+x$ and $x>\sqrt{1+x}=F(x)$. Hence $x_{n+1}<x_n$.`,why:'两个量为正，平方不等式可安全恢复。'},
 {title:'Use the lower bound and continuity',body:String.raw`MCT gives a finite limit $L\ge \alpha $; continuity gives $L=F(L)$, hence $L=\alpha $. If $x_1=\alpha $, induction gives $x_n=\alpha $ for every n.`,why:'三个 x₁>1 的初值区域全部覆盖，不留下讲义省略分支。'}
 ],String.raw`Every initial value $x_1>1$ yields convergence to α, with the stated directions.`)),
 s('counterexample','A fixed-point equation alone can predict a nonexistent limit','代数候选不是动力学保证','振荡轨道会直接反驳。',
 p(String.raw`令 $x_1=1$、$x_{n+1}=-x_n$。若它有有限极限 L，连续性会给 $L=-L$，即候选零；但轨道是一、负一交替，根本不收敛。只解固定点方程便会错误宣布极限为零。`),
 p(String.raw`类似地，$F(x)=2x$ 有固定点零，但从 $x_1=1$ 开始得到 $2^{n-1}\to+\infty$。固定点存在不等于所有初值都会靠近它，初值与不变范围都是问题的一部分。`)),
 s('structure','Invariance, direction and limit identification are different roles','不要用目标结论证明自己需要的界','归纳与连续性各自在正确阶段使用。',
 p(String.raw`不变区间用归纳保证合法与边界；方向用差式或首步加更新映射单调性；MCT 提供有限极限；连续性与唯一性最后给固定点方程。每一环都应说明依据。`),
 p(String.raw`并非所有收敛递推都单调，也并非所有更新映射都连续。若不满足当前充分路线，需要其他工具，而不是删掉不方便的条件。本站后续子列与 Cauchy 内容会提供更多结构视角。`))
 ],takeaways:['递推先保证每步合法，常用不变集合归纳。','固定点方程只有在收敛且更新连续时才识别极限。','平方根例子的三个初值区域分别建立方向、界与收敛。','固定点存在不保证轨道收敛，振荡和逃逸反例都可能出现。'],connections:[{id:'induction',reason:'合法范围与单调边界需要归纳传递。'},{id:'monotone-convergence',reason:'方向与界完成后才得到有限极限。'},{id:'continuity',reason:'更新函数连续才允许传递已存在的极限。'},{id:'inverse-elementary',reason:'根式的合法性与连续性已独立建立。'}]
}
];
