import {type DeepLesson,section as s,p,m,callout,table,proof} from './lesson-types';
export const limitCalculusLessons:DeepLesson[]=[
{
 id:'limit-algebra',minutes:35,sourcePages:[53,55],sourceRefs:['§5.1 Algebra of Limits · printed pp.53–55','Teaching expansion: complete finite sum, product and reciprocal estimates','Correction: signed infinite quotient rules require nonzero domains and sign hypotheses'],
 lead:"有限极限的和、积可以组合；商还要求分母极限非零。每次先检查共同定义域与各个极限，再使用运算法则。",
 sections:[
 {
  "id": "rules",
  "title": "Check the hypotheses before combining limits",
  "zh": "组合规则带着明确的适用条件",
  "summary": "有限目标、共同聚近域与非零分母分别核对。",
  "blocks": [
    {
      "type": "callout",
      "title": "Finite algebra",
      "text": "Let $f,g:A\\to \\mathbb R$, $a\\in A'$, $f\\to L$ and $g\\to K$. Then $f+g\\to L+K$, $cf\\to cL$ and $fg\\to LK$. If $K\\ne 0$, $f/g\\to L/K$ on its natural domain, which includes a punctured neighbourhood of a in A.",
      "tone": "insight"
    },
    {
      "type": "p",
      "text": "若原函数定义域不同，先取共同定义域 $D$ 并检查 $a\\in D'$。两个定义域各自聚近 $a$，并不保证交集仍聚近：左右两侧的开半轴交集为空。商还要确认分母在足够近处真正非零。"
    }
  ]
},
 s('addition','Split the target error into two fixed parts','ε/2 来自三角不等式','两个 δ 取最小值来统一窗口。',
 proof('Sum and scalar multiple laws',String.raw`Assume $f\to L$ and $g\to K$ on A at a.`,String.raw`Prove $f+g\to L+K$ and $cf\to cL$.`,[
 {title:'Control the two sum errors',body:String.raw`Given $\varepsilon >0$, choose radii giving $|f-L|<\varepsilon /2$ and $|g-K|<\varepsilon /2$. On their common window, $|(f+g)-(L+K)|\le |f-L|+|g-K|<\varepsilon $.`,why:'误差拆成两段，每段各花一半精度。'},
 {title:'Handle scalar multiplication with its zero case',body:String.raw`If $c=0$ the error is zero. If $c\ne 0$, require $|f-L|<\varepsilon /|c|$; then $|cf-cL|<\varepsilon $.`,why:'零系数必须单独处理，不能直接除以 |c|。'}
 ],String.raw`Both laws follow from the definition; subtraction uses c=−1.`)),
 s('product','Freeze one factor before distributing precision','乘积不是两误差的简单乘积','需要同时处理主项与移动系数。',
 proof('Product law',String.raw`Assume $f\to L$ and $g\to K$.`,String.raw`Show $fg\to LK$.`,[
 {title:'Get a fixed bound',body:String.raw`On some punctured window, $|f|\le M$ for a fixed $M>0$, by local boundedness.`,why:'把仍随输入变化的 f 换成固定常数。'},
 {title:'Choose two accuracy requirements',body:String.raw`For $\varepsilon >0$ also require $|g-K|<\varepsilon /(2M)$ and $|f-L|<\varepsilon /[2(|K|+1)]$. Intersect all three windows.`,why:'分母全部严格正，K=0 也合法。'},
 {title:'Estimate the actual product difference',body:String.raw`Since $fg-LK=f(g-K)+K(f-L)$, its absolute value is at most $M|g-K|+|K||f-L|<\varepsilon /2+\varepsilon /2=\varepsilon $.`,why:'正确加减一个交叉项，避免漏掉误差。'}
 ],String.raw`Thus the product tends to LK.`)),
 s('quotient','Division needs a denominator separated from zero','非零极限比逐点非零更有力','先倒数，再乘积，依赖清楚。',
 proof('Reciprocal and quotient laws',String.raw`Assume $g\to K$≠0 and $f\to L$.`,String.raw`Show $1/g\to 1/K$ and hence $f/g\to L/K$.`,[
 {title:'Protect the domain',body:String.raw`First require $|g-K|<|K|/2$. Then $|g|>|K|/2$, so the reciprocal is defined throughout this punctured window.`,why:'必须在写倒数误差之前证明分母非零。'},
 {title:'Control reciprocal error',body:String.raw`For $\varepsilon >0$, further require $|g-K|<\varepsilon |K|^2/2$. Then $|1/g-1/K|=|g-K|/(|g||K|)<2|g-K|/|K|^2<\varepsilon $.`,why:'固定下界把倒数误差压成原误差的固定倍数。'},
 {title:'Use the product already proved',body:String.raw`Since f/g=f·(1/g), the product law gives the quotient limit L/K.`,why:'不是循环用商法则证明倒数，而是先独立建立倒数再使用乘积。'}
 ],String.raw`The quotient rule holds when the denominator limit is nonzero.`)),
 s('bounded-small','A bounded factor times a vanishing factor vanishes','另一个因子不必有极限','用固定幅度代替完整收敛。',
 p(String.raw`若 $u\to 0$ 且 |v|≤M 在附近成立，给 $\varepsilon >0$ 令 $|u|<\varepsilon /(M+1)$，即得 $|uv|<\varepsilon $。这解释 $x·\sin (1/x)\to 0$，即使 $\sin (1/x)$ 本身没有极限。`),
 p(String.raw`这与普通乘积法则不同：后者要求两个有限极限存在。这里是更适合振荡因子的直接估计，不应虚构 $\sin (1/x)$ 的极限再相乘。`)),
 s('infinity','Infinity tables need domain and sign checks','无穷记号不能绕过定义','速率未定时不要强行套有限法则。',
 p(String.raw`若 $f\to +\infty $、$g\to K$∈R，则局部有界的 g 不会抵消无限正增长，f+g→+∞。但 f−g 在两者都趋正无穷时可能有不同结果；$0·\infty $、$0/0$、$\infty /\infty $ 等同样需要具体估计。`),
 p(String.raw`商 f/g 的无穷规则还必须限制 g≠0。若 $f\to +\infty $ 而 g 只知有界，在商的域仍以 a 为聚点时，可于该域推出绝对值无穷，但不能不加符号条件就写 +∞；g=−1 会反转符号。原讲义表格应按这些条件理解，而非当作实数四则表。`))
 ],takeaways:['有限代数先确认共同域与极限存在。','乘积证明用局部界固定移动因子。','商法则必须有非零分母极限，先证明倒数合法。','有界乘小量可处理无极限振荡因子。'],connections:[{id:'local-boundedness',reason:'乘积误差需要统一局部界。'},{id:'sign-preservation',reason:'倒数误差需要分母远离零。'},{id:'indeterminate',reason:'不满足法则前提时需比较具体结构。'}]
},
{
 id:'composition-limits',minutes:29,sourcePages:[55,55],sourceRefs:['Limits and composition with proof · printed p.55','Teaching expansion: inner hits of the target and the punctured-avoidance alternative'],
 lead:"两个函数各自都有极限，接起来却可能算错。漏洞就在中间：内层可能真的碰到那个被外层去心极限排除的点。",
 sections:[
 {
  "id": "theorem",
  "title": "Two punctured limits may fail to compose",
  "zh": "中间目标会不会被真的命中？",
  "summary": "连续性把中心接住，才给出安全的复合保证。",
  "blocks": [
    {
      "type": "p",
      "text": "设内层f(x)恒为0，外层g(t)在t≠0时恒为1，唯独g(0)=7。内层趋零，外层在t趋零的去心极限为1；可实际复合每次都把0送给g，输出始终为7。"
    },
    {
      "type": "math",
      "tex": "\\lim_{x\\to0}f(x)=0,\\quad\\lim_{t\\to0}g(t)=1,\\qquad g(f(x))=7."
    },
    {
      "type": "p",
      "text": "问题不在乘错了数字，而在用去心规则处理了一个恰好位于中心的输入。若外层在中间目标b连续，就同时控制接近b与命中b两种情况，得到g(f(x))→g(b)。下面先证明这条安全版本，再说明何时可用避免命中的条件代替连续性。"
    },
    {
      "type": "callout",
      "title": "Safe composition law",
      "text": "Let $f:A\\to B$⊆R, $a\\in A'$, f(x)→$b\\in B$, and let g:B→R be continuous at b. Then $\\lim_{x\\to a}g(f(x))=g(b)$. Continuity is relative to B and allows b isolated in B.",
      "tone": "insight"
    }
  ]
},
 s('proof','Choose the outer tolerance before the inner radius','ε→ρ→δ 是依赖链','不能反过来先给内层一个与目标无关的窗口。',
 proof('Composition through outer continuity',String.raw`Use the hypotheses above.`,String.raw`Prove g∘f→g(b).`,[
 {title:'Ask the outer function for an input tolerance',body:String.raw`Given $\varepsilon >0$, continuity of g at b gives $\rho >0$ such that $y\in B$ and $|y-b|<\rho $ imply $|g(y)-g(b)|<\varepsilon $.`,why:'外层误差先决定中间变量允许的范围，而且包含 y=b。'},
 {title:'Make the inner output satisfy that tolerance',body:String.raw`Since $f\to b$, choose $\delta >0$ such that $x\in A$ and $0<|x-a|<\delta $ imply $|f(x)-b|<\rho $.`,why:'把刚得到的 ρ 当作内层输出误差，而不是复用名字造成混淆。'},
 {title:'Verify domain and substitute',body:String.raw`For every such x, $f(x)\in B$ and the outer estimate applies with y=f(x), giving $|g(f(x))-g(b)|<\varepsilon $.`,why:'先核对像包含，再代入外层保证。'}
 ],String.raw`The composed limit is g(b).`)),
 s('counterexample','Two punctured limits alone can fail','内层一直命中外层遗漏的点','反例要同时满足两个原假设。',
 p(String.raw`取 $f(x)=0$ 对全部实数成立。令 g(y)=1 当 y≠0，g(0)=0。则 $x\to 0$ 时 f→0，y→0 时 g→1，但 g(f(x)) 恒为零，复合极限不是一。`),
 p(String.raw`外层去心极限只观察 y≠0；内层却只给它 y=0。这精确击中了遗漏前提，而不是说明复合函数没有定义。两个函数域都是 R，合法性完全满足。`)),
 s('alternative','Avoiding the intermediate point is another sufficient condition','外层不连续时仍可能传递','需要整个局部域内避免命中，而非偶尔避免。',
 callout('Punctured-avoidance version',String.raw`If $f\to b$, g(y)→K as y→b, the composition is locally defined, and $f(x)\ne b$ for every sufficiently near punctured $x\in A$, then g(f(x))→K.`),
 p(String.raw`证明仍先让外层给 ρ，再让内层进入 |f−b|<ρ；额外条件补上 0<|f−b|，于是去心外层定义可用。也可由 g(b)=K 修复命中情形，这就是前面连续性路线。`)),
 s('domains','Actual image inclusion is the essential legality check','名字相同不等于复合有定义','局部合法通常已足够研究极限。',
 p(String.raw`若外层 g(y)=1/y，仅定义在 $\mathbb R\setminus \{0\}$，而内层 $f(x)=x^2$，则 $x\ne 0$ 时复合 1/x² 合法，中心是否定义不影响去心极限。研究时可以把复合域明确写成 {$x\in A$:f(x)∈Dom g}，并检查它在 a 聚近。`),
 p(String.raw`若复合域只剩离散远点甚至为空，不能直接沿用原内层域的聚点假设。所有定理都应对最终实际检查的输入集合解释。`)),
 s('intuition','The middle target links two different input spaces','内层输出是外层输入','误差嵌套比形式代入更可靠。',
 p(String.raw`可以先想：要让外层误差小于 ε，需要中间值距 b 小于多少？再问：要让内层输出满足这个中间精度，原输入该靠近 a 到什么程度？这两问给出完整依赖，不需要把 lim 当成可以无条件穿过括号的运算。`),
 p(String.raw`在连续函数代数中，复合稳定性会成为常用规则。它的力量来自已经证明的误差传递与域检查，而不是因为复杂表达式看起来由熟悉函数拼成。`))
 ],takeaways:['外层在中间目标连续是安全复合条件。','证明按 ε→ρ→δ 选择。','内层可能恰好命中目标，使两个去心极限不足以复合。','外层不连续时，局部避免命中可作为另一条充分条件。'],connections:[{id:'continuity',reason:'含中心的误差控制修复命中目标的漏洞。'},{id:'composition',reason:'实际像包含决定复合是否合法。'},{id:'limit-algebra',reason:'误差与定义域条件比形式代入优先。'}]
},
{
  "id": "order-limits",
  "minutes": 26,
  "sourcePages": [
    47,
    50
  ],
  "sourceRefs": [
    "Proposition 5.5(ii)–(iii) · printed pp.47–50",
    "Teaching expansion: two-function comparison and strictness loss"
  ],
  "lead": "每个阶段都严格领先，最后的差距却可以为零。取极限会保留次序，却未必保留那一道越来越薄的间隔。",
  "sections": [
    {
      "id": "statement",
      "title": "Always ahead, yet equal in the limit",
      "zh": "每一轮都更高，为什么最终目标可以相同？",
      "summary": "把“始终有差距”与“差距始终不小于一个固定正数”分开。",
      "blocks": [
        {
          "type": "p",
          "text": "设想两种理想报价随参数x变小而提高：A报100−2x，B报100−x，其中0<x<1。x=0.1时是99.8与99.9，x=0.01时是99.98与99.99。每次B都严格高于A，二者的目标却同样是100。"
        },
        {
          "type": "math",
          "tex": "f(x)=100-2x<100-x=g(x),\\qquad \\lim_{x\\to0^+}f(x)=\\lim_{x\\to0^+}g(x)=100."
        },
        {
          "type": "p",
          "text": "差距g(x)−f(x)=x始终为正，却没有一个固定正数能在所有足够近的输入处垫住它。极限把这段正在消失的差距一起带到零，所以两个目标相等并不违背每次的严格比较。"
        },
        {
          "type": "callout",
          "title": "Order theorem",
          "text": "Let $f,g:A\\to \\mathbb R$ with $a\\in A'$, $f\\to L$ and $g\\to K$. If $f(x)\\le g(x)$ for every sufficiently near punctured $x\\in A$, then $L\\le K$. The same nonstrict conclusion follows from $f(x)<g(x)$.",
          "tone": "insight"
        },
        {
          "type": "p",
          "text": "这里的共同定义域是(0,1)，零是它的聚点，两份有限极限也各自已经存在。比较定理把这些已有趋势的次序传下去；它不会仅凭一条不等式替我们制造极限。"
        }
      ]
    },
    {
      "id": "proof",
      "title": "A reversed target gap contradicts the local comparison",
      "zh": "误差各花三分之一间隔",
      "summary": "同时取最小半径确保三项条件共存。",
      "blocks": [
        {
          "type": "proof",
          "title": "Passing an inequality to finite limits",
          "given": "Assume the order theorem's hypotheses.",
          "goal": "Show $L\\le K$.",
          "steps": [
            {
              "title": "Assume the limit order is reversed",
              "body": "If $L>K$, set $d=L-K>0$ and $\\varepsilon =d/3$. Choose limit windows with $|f-L|$<ε and $|g-K|$<ε.",
              "why": "反向严格间隔为误差构造提供正量。"
            },
            {
              "title": "Intersect with the order window",
              "body": "Within the minimum of all radii, $f>L-d/3=K+2d/3$ while $g<K+d/3$, so f>g.",
              "why": "目标带之间留下正空隙，强制相反局部顺序。"
            },
            {
              "title": "Use a legal common input",
              "body": "Because $a\\in A'$, such an input exists and violates $f\\le g$.",
              "why": "若没有聚点，两个互相冲突的条件可能都在空窗口成立。"
            }
          ],
          "conclusion": "Thus $L\\le K$."
        }
      ]
    },
    {
      "id": "strictness",
      "title": "Strict inequalities can collapse to equality",
      "zh": "小正间隔可能随输入消失",
      "summary": "不能直接把小于号穿过极限。",
      "blocks": [
        {
          "type": "p",
          "text": "在 $x\\ne 0$ 时 0<x²，但 $x\\to 0$ 的两边极限都是零。因此 $f<g$ 不能保证 lim f<lim g。常数间隔若有固定 η>0、f+η≤g，则取极限给 L+η≤K，才保留严格性。"
        },
        {
          "type": "p",
          "text": "这与保号性一致：严格正极限推出附近正；附近正函数只能给非负极限。两个方向交换时，严格与非严格的差异不能省略。"
        },
        {
          "type": "p",
          "text": "如果真要保留严格领先，必须增加不会消失的余量。例如在报价模型中额外保证B至少比A高0.5，即f(x)+0.5≤g(x)，取极限就有L+0.5≤K。原先“每次高一点”的信息，没有自动包含这份统一余量。"
        }
      ]
    },
    {
      "id": "reverse",
      "title": "Separated limits force separated local values",
      "zh": "从 L<K 可以推出局部 f<g",
      "summary": "需要极限之间严格有间隔。",
      "blocks": [
        {
          "type": "p",
          "text": "若 $L<K$，取 ε=(K−L)/3。足够近时 f<L+ε<K−ε<g，因此 $f<g$。这是前面证明结构的正向使用。若 $L=K$，则没有可用正间隔，函数可以在目标两侧交错。"
        },
        {
          "type": "p",
          "text": "例如 f=x、g=−x 在零处极限同为零，但左右顺序相反。相同极限只说明差趋零，不说明差的符号。"
        }
      ]
    },
    {
      "id": "bounds",
      "title": "Constant comparisons recover upper and lower bounds",
      "zh": "常函数是特殊但非常常用的比较对象",
      "summary": "区间约束可以传成闭区间约束。",
      "blocks": [
        {
          "type": "p",
          "text": "若 m≤f(x)≤M 在附近成立且 f 有有限极限 L，则 m≤L≤M。即使原约束是开区间 m<f<M，极限仍可能到达端点，例如 f=x² 在零附近可落在 $(0,1)$ 而极限为零。"
        },
        {
          "type": "p",
          "text": "若已知函数值都在闭集 F 中，闭性还可更一般地保证有限极限属于 F；区间不等式是这种“保留极限位置”的特别具体形式。"
        }
      ]
    },
    {
      "id": "failure",
      "title": "Comparison without converging bounds does not force a target",
      "zh": "两道固定围栏只是有界",
      "summary": "夹逼还需要围栏本身合向同一目标。",
      "blocks": [
        {
          "type": "p",
          "text": "−1≤$\\sin (1/x)$≤1 只给有界性，不能推出极限。夹逼定理要求上下函数都趋于同一个 L；若上下极限不同，仍留下容纳振荡的空间。"
        },
        {
          "type": "p",
          "text": "理解次序传递后，可以把误差目标写成 $L-\\varepsilon <f<L+\\varepsilon $。极限定义本身就像一组对每个 ε 都能收紧的局部夹逼；这会自然引向下一篇完整夹逼证明。"
        }
      ]
    }
  ],
  "takeaways": [
    "严格比较可以在极限中退化为相等；固定的正间隔才让严格差距留下来。",
    "严格不等式可在极限处变成等号。",
    "严格分离的极限反过来保证局部严格分离。",
    "固定上下界不足以收敛，夹逼需同一目标。"
  ],
  "connections": [
    {
      "id": "sign-preservation",
      "reason": "常数比较是保号与界线保持的特例。"
    },
    {
      "id": "squeeze",
      "reason": "同目标上下界能进一步强制中间函数收敛。"
    },
    {
      "id": "closed-sets",
      "reason": "闭区间约束在极限中被保留。"
    }
  ]
},
{
 id:'squeeze',minutes:25,sourcePages:[47,51],sourceRefs:['Proposition 5.5(iv) · printed pp.47–51','Teaching expansion: local hypotheses and vanishing-amplitude oscillation'],
 lead:"一个量可以越接近目标，摆动得越频繁；方向始终不安定，结果却仍然确定。决定极限的未必是它往哪边走，而是它还被允许偏离多远。",
 sections:[
 {
  "id": "statement",
  "title": "Wilder oscillation, a calmer limit",
  "zh": "不必预测下一次摆向哪边",
  "summary": "把不可预测的方向，与可以控制的振幅拆开。",
  "blocks": [
    {
      "type": "p",
      "text": "看f(x)=x·sin(1/x)。靠近零时，sin(1/x)不断换方向，本身没有极限。若你试着追踪每一次起伏，事情只会越来越乱；但所有起伏的绝对高度都不超过|x|。"
    },
    {
      "type": "math",
      "tex": "-|x|\\le x\\sin(1/x)\\le|x|\\qquad(x\\ne0)."
    },
    {
      "type": "p",
      "text": "不管下一次向上还是向下，只要|x|小于ε，整个输出就被限制在−ε与ε之间。频繁摆动并没有消失，能摆动的空间却消失了。于是我们不需要先找到中间函数的极限，就已经把它的目标锁定为零。"
    },
    {
      "type": "callout",
      "title": "Squeeze theorem",
      "text": "Let $u,f,v:A\\to \\mathbb R$ with $a\\in A'$. If $u(x)\\le f(x)\\le v(x)$ for all sufficiently near punctured inputs and $u\\to L$, $v\\to L$, then $f\\to L$.",
      "tone": "insight"
    },
    {
      "type": "p",
      "text": "上下两道围栏必须趋向同一个L，且在同一去心窗口里共同约束所有合法输入。若只知道−1≤sin(1/x)≤1，围栏不收拢，当然仍留得下持续振荡。接下来的证明会把“没地方偏离”翻译成精确的误差保证。"
    }
  ]
},
 s('proof','Both bounds enter the same prescribed band','一侧各使用有用的半条不等式','共同窗口由三个局部条件组成。',
 proof('The squeeze theorem from ε–δ',String.raw`Use the hypotheses above.`,String.raw`Show the defining error condition for $f\to L$.`,[
 {title:'Choose the bounding windows',body:String.raw`For $\varepsilon >0$, $u\to L$ gives a window where u>L−ε; $v\to L$ gives one where $v<L+\varepsilon $. Include the window where the comparison holds.`,why:'下函数只需下侧精度，上函数只需上侧精度。'},
 {title:'Use the minimum radius',body:String.raw`On the common punctured window, $L-\varepsilon <u\le f\le v<L+\varepsilon $. Hence $|f-L|$<ε.`,why:'直接得到中间函数定义要求的双侧误差，没有预设它已有极限。'}
 ],String.raw`Therefore $f\to L$.`)),
 s('absolute','A vanishing absolute bound is a useful corollary','把上下围栏压缩成一个幅度','目标不一定为零。',
 callout('Error-envelope version',String.raw`If $|f(x)-L|$≤h(x) near a and h(x)→0, then f(x)→L.`),
 p(String.raw`给 $\varepsilon >0$，$h\to 0$ 使附近 h<ε，误差便直接小于 ε。也可以改写 L−h≤f≤L+h，再用两端极限代数与夹逼。这种写法强调“允许振荡但幅度必须消失”。`)),
 {
  "id": "oscillation",
  "title": "A shrinking amplitude can tame a wild factor",
  "zh": "内部振荡不必有极限",
  "summary": "先控制绝对值，再让幅度趋零。",
  "blocks": [
    {
      "type": "p",
      "text": "回到开头：这里不能写成lim x乘lim sin(1/x)，因为后一个极限不存在。夹逼的价值恰在于绕开这一步：只控制无极限因子的大小，让另一个趋零因子把误差压住。"
    },
    {
      "type": "p",
      "text": "对 $x\\ne 0$，有 $|x·\\sin (1/x)|\\le |x|$。因为 |x|→0，故 $x·\\sin (1/x)\\to 0$。这里不能把 lim $\\sin (1/x)$ 写出来相乘，它不存在；夹逼避开了这个不合法步骤。"
    },
    {
      "type": "p",
      "text": "同理 $x^2·\\cos (1/x)\\to 0$。一般只要 $h\\to 0$ 且 |v|≤M 固定，就有 |hv|≤M|h|→0。振荡频率高低不是关键，剩余幅度才是这条估计的核心。"
    }
  ]
},
 s('failures','Distinct bounds leave room for nonconvergence','固定围栏不能代替收缩','检查目标一致与局部有效。',
 p(String.raw`−1≤$\cos (1/x)$≤1 的两端极限不同，不能推出中间极限。若某个比较只对少量选出的 x 成立，也不能推出全域极限，除非另行限制实际输入域。`),
 p(String.raw`一条错误使用是令下界为某些输入上的表达式、上界为另一些输入上的表达式，却没有同一个窗口让二者同时对所有 x 成立。夹逼仍然是全称保证。`)),
 s('sine','The sine quotient will use geometric bounds','先有正确不等式，才有可用夹逼','初等函数连续性与几何单位都需标记。',
 p(String.raw`在弧度制且 $0<x<\pi /2$ 时，几何面积比较给 $\sin  x<x<\tan  x$，从而 $\cos  x<\sin  x/x<1$。只要另行建立 $\cos  x\to 1$，就能夹出右侧目标一；再用对称性处理左侧。`),
 p(String.raw`这一顺序避免使用正弦商极限来证明余弦连续，再反过来用余弦连续证明同一个正弦商极限。每条前置估计都需能独立站住。`))
 ],takeaways:['夹逼结论建立中间极限的存在，不可预先假定。','两端必须同目标，比较只需在共同局部窗口成立。','消失的振幅能控制没有极限的振荡因子。','应用前先确认不等式与前置极限独立成立。'],connections:[{id:'order-limits',reason:'夹逼比单纯有限极限间的次序传递更强。'},{id:'sine-limit',reason:'几何不等式与同目标围栏建立正弦商极限。'},{id:'local-boundedness',reason:'有界因子与消失幅度给出常见夹逼形式。'}]
},
{
 id:'indeterminate',minutes:27,sourcePages:[53,55],sourceRefs:['Indeterminate forms in §5.1 · printed pp.53–55','Teaching expansion: explicit contrasting examples and valid punctured cancellation'],
 lead:"分子分母都趋零，结果为什么能是0、1、无穷，甚至根本不稳定？“0/0”并没有给出答案，它是在提醒你还没比较速度。",
 sections:[
 {
  "id": "meaning",
  "title": "The same zero-over-zero label hides different outcomes",
  "zh": "相同的单独目标，不同的相对变化",
  "summary": "在非零输入处算清比值，再对比值取极限。",
  "blocks": [
    {
      "type": "p",
      "text": "让x趋零，下面每个分子、分母都趋零；但在x≠0处先作合法化简，就立即看到不同结局："
    },
    {
      "type": "math",
      "tex": "\\frac{x^4}{x^2}=x^2\\to0,\\qquad\\frac{x^2}{x^2}=1,\\qquad\\frac{x^2}{x^4}=\\frac1{x^2}\\to+\\infty."
    },
    {
      "type": "p",
      "text": "再换成|x|/x，正侧为1、负侧为−1，连双侧极限都不存在。因此0/0不是“等于某个特殊数”的运算，也不是“必定无极限”；它只概括各自的趋势，丢掉了决定比值的相对速度。真正的工作是保留去心定义域，找出能控制组合误差的结构。"
    },
    {
      "type": "callout",
      "title": "Indeterminate form",
      "text": "A label such as $0/0$ describes the separate limiting behaviour of numerator and denominator. It is not arithmetic performed on their limits, and it does not determine the quotient limit.",
      "tone": "insight"
    }
  ]
},
 s('zero-over-zero','Identical form, incompatible outcomes','逐个比较合法去心函数','只在分母非零处计算。',
 table(['As x→0','Separate limits','Actual quotient behaviour'],[['x²/x','0/0','x→0'],['2x/x','0/0','Constant 2'],['x/x²','0/0','1/x: opposite signed sides'],['x·sin(1/x)/x','0/0','sin(1/x): no finite limit']]),
 p(String.raw`最后一行分子由夹逼趋零，分母趋零，商却保留全部振荡。这些例子已经反驳任何仅由“$0/0$”就固定断言结果的规则。`)),
 s('infinity-over-infinity','Relative growth matters at infinity','共同变大不等于同速','输入方向固定后再比较幂次。',
 table(['As x→+∞','Form','Result'],[['x/x²','∞/∞','0'],['3x/x','∞/∞','3'],['x²/x','∞/∞','+∞']]),
 p(String.raw`可先除出共同最高次幂，把原式变成常数与倒数幂的组合。不是把两个无穷直接约掉，而是在每个合法有限输入上做精确代数，再对得到的函数取极限。`)),
 s('difference-product','Cancellation and vanishing compete with growth','∞−∞ 与 0·∞ 也不决定结局','明确是哪两个函数产生这个标签。',
 p(String.raw`$x\to +\infty $ 时，(x+1)−$x=1$，2x−x=$x\to +\infty $，x−(x+1)=−1，三者都是两个正无穷项的差。$x\to 0^+$ 时，x·(1/x)=1、x²·(1/x)=$x\to 0$、x·(1/x²)=1/$x\to +\infty $，都是 $0·\infty $ 型。`),
 p(String.raw`若想判断更细结果，需要进一步等式或估计；仅凭两个分开极限给出的粗标签不够。不存在一个通用的“无穷比零更强”口诀可替代具体函数关系。`)),
 s('cancellation','Punctured equality preserves the relevant limit','中心处不能约分，不影响附近等式','极限使用局部函数关系而非未定义点的运算。',
 proof('A removable quotient limit by valid cancellation',String.raw`Let h(x)=(x²−1)/(x−1) for $x\ne 1$.`,String.raw`Show $\lim_{x\to1}h(x)=2$.`,[
 {title:'Factor on the legal domain',body:String.raw`For every $x\ne 1$, x−1≠0 and h(x)=[(x−1)(x+1)]/(x−1)=x+1.`,why:'约分只在去心域内进行，没有在 x=1 除以零。'},
 {title:'Transfer the nearby equality',body:String.raw`Since x+1→2, the equal punctured function h has the same limit. Directly, |h(x)−2|=$|x-1|$, so $\delta =\varepsilon $ works.`,why:'原函数中心未定义，仍可由附近相等建立完整极限。'}
 ],String.raw`The $0/0$ form is resolved by the exact punctured identity.`)),
 s('scope','Do not import later tools without their hypotheses','化简、夹逼与速率控制已足够解决许多情况','不是见到不定式就自动求导。',
 p(String.raw`此阶段优先使用已建立的因式分解、共轭变形、固定界、夹逼与基本极限。L’Hôpital 法则涉及可导性及额外前提，不能在当前证明链里未经说明就调用。`),
 p(String.raw`如果变形改变了定义域，先检查新旧函数是否在目标去心邻域的合法输入上相等；若只在一个子集相等，结论也只能先用于那个限制域。`))
 ],takeaways:['不定式说明信息不足，不是一个运算结果。','同一种形式可有多种极限甚至无极限。','有限输入上的合法代数可在去心域内消除不定结构。','变形要保留局部定义域，不可无前提调用后续法则。'],connections:[{id:'limit-algebra',reason:'分母非零极限条件说明 0/0 为何不能直接套商法则。'},{id:'squeeze',reason:'无法直接化简时可用误差与幅度控制。'},{id:'removable',reason:'去心约分可揭示应补的中心值。'}]
},
{
 id:'standard-limits',minutes:30,sourcePages:[57,61],sourceRefs:['§5.4; Example 5.14; §5.6 · printed pp.57–61','Teaching expansion: provenance of elementary limits and dependency boundaries'],
 lead:"熟悉的极限公式之所以有用，是因为每个公式都附带一个可复用的局部机制。记结论时也要认出它怎样适配新表达式。",
 sections:[
 s('finite','Continuity turns evaluation into a valid limit rule','先确认点在允许定义域内','代入法的依据是连续性。',
 {"type":"p","text":"同一段小角度转动可以写成 t，也可以写成 3x。若要复用 sin(t)/t 的极限，必须确认新变量确实趋零，并把多出来的比例因子完整保留。"},
        {"type":"p","text":"本节整理已建立的标准模型及适用条件。识别结构后再换元，不能只凭表达式外形相似忽略定义域、方向或非零条件。"},
        callout('Continuous evaluation',String.raw`If f is continuous at $a\in \operatorname{Dom} f$ and a is a domain limit point, then $\lim_{x\to a}f(x)=f(a)$. Polynomials are continuous on R; rational functions are continuous where their denominator is nonzero.`),
 p(String.raw`多项式逐项代入合法，因为常数与恒等函数连续，有限和积保持连续。有理函数还需分母在 a 非零，才能由商法则继承；若为零，就先停下检查具体结构。`)),
 s('powers','Powers and roots retain their domains','整数次幂与根式是不同构造','偶次根只能从非负域内接近。',
 p(String.raw`正整数 n 下，$x\to a$ 时 xⁿ→aⁿ，由有限乘积法则归纳得到。倒数幂在 a≠0 时再用商法则。平方根在 a>0 时可用共轭差估计，在 a=0 时用 $x\ge 0$、$\delta =\varepsilon $² 直接证明。`),
 m(String.raw`a>0,\ x\ge0:\quad|\sqrt x-\sqrt a|=\frac{|x-a|}{\sqrt x+\sqrt a}\le\frac{|x-a|}{\sqrt a}.`),
 p(String.raw`一般根式连续性可由连续严格单调函数的逆函数定理建立，后续有专门节点；当前不把尚未证明的逆函数结论隐藏成一个代入口诀。`)),
 s('trigonometric','Separate ordinary trig limits from the special quotient','sin 与 cos 连续，商仍需额外论证','弧度制是关键单位。',
 m(String.raw`\lim_{x\to0}\sin x=0,\quad\lim_{x\to0}\cos x=1,\quad\lim_{x\to0}\frac{\sin x}{x}=1\quad\text{(radians)}.`),
 p(String.raw`前两项可由独立三角差估计证明。第三项不能直接套商法则，因为分母极限为零；它要用几何夹逼。得到第三项后，(1−cos x)/x 这类结果再通过恒等式与极限代数推出。`)),
 s('derived','Derive a second-order cosine limit from a known first-order one','转化为已经有依据的有限乘积','没有对零作数值除法。',
 proof('A derived cosine quotient limit',String.raw`Use $\sin  t/t\to 1$ as t→0 and the identity $1-\cos  x=2sin^2(x/2)$.`,String.raw`Show $\lim_{x\to0}(1-\cos x)/x^2=1/2$.`,[
 {title:'Rewrite on the punctured domain',body:String.raw`For $x\ne 0$, $(1-\cos x)/x^2=\tfrac12[\sin(x/2)/(x/2)]^2$.`,why:'恒等式把二阶小量变成已知标准商的平方。'},
 {title:'Transfer and combine',body:String.raw`As $x\to 0$, $t=x/2\to 0$ with t≠0 on the punctured domain. The bracket tends to 1, so finite product algebra gives 1/2.`,why:'中间变量避免命中零，故合法使用其去心基本极限。'}
 ],String.raw`The result follows without differentiating trigonometric functions.`)),
 s('growth','Exponential and logarithmic limits need an established construction','记录来源，避免互相证明的循环','完整构造见指数与对数专章。',
 p(String.raw`在标准实指数与对数结构建立后，有 eˣ→1（$x\to 0$）、eˣ→+∞（$x\to +\infty $）、eˣ→0（$x\to -\infty $）；log $x\to -\infty $（$x\to 0^+$），log $x\to +\infty $（$x\to +\infty $）。log 的零附近接近必须在 $x>0$ 内。`),
 p(String.raw`讲义以 log(1±ε) 选择 eˣ 的窗口；这使用了指数已具有相应值域与逆数值。若 log 的存在和值域还依赖正在证明的指数连续性，就不能把它当作独立的基础证明。本站指数与对数专章将负责构造依据，此处明确这些是已建立标准结构下的调用。`)),
 s('organisation','Group limits by their proof source','来源比长表更方便迁移','每次调用顺带检查方向与域。',
 table(['Family','Source','Check'],[['Finite polynomial/rational limits','Continuity algebra','Denominator at a nonzero'],['Trig quotient at zero','Geometric squeeze','Radians and punctured input'],['Root limits','Direct estimate or inverse theorem','Nonnegative domain for even roots'],['Infinite tails','Growth and sign estimates','Input direction and degree']]),
 p(String.raw`遇到新表达式时，先找它属于哪条已经证明的链，再检查能否合法组合。基本极限的价值不是省略所有前提，而是让你不用重复已完成、前提恰好满足的局部估计。`))
 ],takeaways:['有限点代入来自连续性，不是普遍计算规则。','正弦商需单独夹逼且使用弧度。','根式、对数必须保留定义域与接近方向。','指数对数构造前提需明确，避免用逆函数互相循环证明。'],connections:[{id:'elementary-continuity',reason:'初等函数的连续性说明哪些有限点可以直接代入。'},{id:'sine-limit',reason:'正弦商的独立证明支撑后续三角极限。'},{id:'endpoint-behaviour',reason:'原点与无穷远行为需要域和方向。'}]
},
{
 id:'sine-limit',minutes:31,sourcePages:[59,60],sourceRefs:['Example 5.14 · printed pp.59–60','Teaching expansion: independent cosine estimate, radian units and punctured substitutions'],
 lead:"记住sin x除以x的极限是1，还可能在换一个角度单位后答错。为什么一条几何极限，竟然把“用什么单位”写进了答案？",
 sections:[
 {
  "id": "statement",
  "title": "Changing the unit changes the remembered limit",
  "zh": "1来自弧度中的弧长，不是正弦记号自带的常数",
  "summary": "先把角度与单位圆上的长度放在同一尺度。",
  "blocks": [
    {
      "type": "p",
      "text": "在单位圆上，用弧度t表示小角，弧长就是t，竖直投影是sin t。极小角度下，两种长度的比值趋近1，几何夹逼负责把“看起来几乎一样”变成可控制的误差。"
    },
    {
      "type": "math",
      "tex": "\\lim_{t\\to0}\\frac{\\sin t}{t}=1\\quad\\text{(radians)},\\qquad\\lim_{\\theta\\to0}\\frac{\\sin(\\pi\\theta/180)}{\\theta}=\\frac\\pi{180}."
    },
    {
      "type": "p",
      "text": "若θ记录角度数，真正送进弧度制正弦的是πθ/180，比例常数就不能消失。这个例子提醒我们：复用极限之前，先确认变量的含义和缩放。下面从独立的几何不等式出发证明弧度版本，再检查左右方向和缩放参数。"
    },
    {
      "type": "callout",
      "title": "Sine quotient limit",
      "text": "With angles measured in radians, $\\lim_{x\\to0}\\sin x/x=1$. The quotient is defined only for $x\\ne 0$ before extension.",
      "tone": "insight"
    }
  ]
},
 s('geometry','Compare triangle, sector and tangent triangle','面积包含导出函数不等式','先只看第一象限正小角。',
 p(String.raw`当 $0<x<\pi /2$，单位圆内三角形面积为 sin x/2，扇形面积为 x/2，外切三角形面积为 tan x/2。几何包含给 $0<\sin  x<x<\tan  x$。`),
 m(String.raw`0<x<\pi/2\quad\Longrightarrow\quad\cos x<\frac{\sin x}{x}<1.`),
 p(String.raw`第二个下界来自 x<sin x/cos x，乘正 cos x 并除正 x；每一步的符号由第一象限保证。这个比较没有用导数，也没有预先假设目标极限。`)),
 s('cosine','Prove cosine tends to one independently','不能用目标极限反过来当自己的前提','基础几何估计已经足够。',
 p(String.raw`几何投影不超过弧长给 $|\sin  t|\le |t|$，借助奇偶与周期可用于实数 t。结合 $1-\cos  x=2sin^2(x/2)$，得到 $0\le 1-\cos  x\le x^2/2$。给 $\varepsilon >0$，取 $|x|<\min \{1,\varepsilon \}$，则 $x^2/2<\varepsilon $，故 $\cos  x\to 1$。`),
 p(String.raw`这里的逻辑是几何弧长界→余弦在零连续→夹逼正弦商，而不是先假设正弦商极限来证明同一个余弦极限。`)),
 s('proof','Squeeze the right side and use evenness for the left','先有一侧，再证明另一侧共享目标','最后才能合并成双侧。',
 proof('The two-sided sine quotient limit',String.raw`Use $\cos  x<\sin  x/x<1$ for $0<x<\pi /2$ and $\cos  x\to 1$.`,String.raw`Show $\sin  x/x\to 1$ as $x\to 0$.`,[
 {title:'Establish the right limit',body:String.raw`As $x\to 0^+$, both lower bound cos x and upper bound 1 tend to 1. The squeeze theorem gives $\sin  x/x\to 1$ from the right.`,why:'上下函数同目标，才强制中间商收敛。'},
 {title:'Transfer to negative inputs',body:String.raw`For $x<0$ put $t=-x>0$. Oddness gives $\sin  x/x=\sin  t/t$. Hence the left limit is also 1.`,why:'分子与分母同时变号，商是偶函数。'},
 {title:'Combine both sides',body:String.raw`Zero is a domain limit point from both sides; the equal one-sided limits imply the full limit 1.`,why:'双侧结论不是从单侧直接省略出来。'}
 ],String.raw`The radian sine quotient has finite limit 1 at zero.`)),
 s('extension','The missing value can be filled uniquely','去心商与连续延拓分开','函数值一来自极限，而非零除零。',
 m(String.raw`F(x)=\begin{cases}\sin x/x,&x\ne0,\\1,&x=0.\end{cases}`),
 p(String.raw`F 在零处连续，因为它的去心极限为一且中心值也为一。若填成其他值，去心极限仍是一，但连续性失败。这是最典型的可去间断修复。`)),
 s('scaled','Scaled arguments require an explicit zero-parameter case','不要在参数零时机械约分','合法代换可把许多比例归到同一结论。',
 p(String.raw`若 $c\ne 0$，则 $\sin (cx)/x$=$c·\sin (cx)/(cx)$→c，因为 cx 在 $x\ne 0$ 时不为零并趋零。若 $c=0$，原函数在 $x\ne 0$ 时恒零，极限也为零，但不能写 0·sin(0)/0 当作证明。`),
 p(String.raw`进而 $b\ne 0$ 时 $\sin (ax)/\sin (bx)\to a/b$：先确认分母在足够小去心邻域不为零，再用两个标准商与商法则。参数与域的检查是迁移基本极限时不可省的一步。`))
 ],takeaways:['正弦商极限使用弧度且先在 x≠0 定义。','几何面积给第一象限夹逼。','独立余弦估计避免证明循环。','左右合并与参数零情况都要明确处理。'],connections:[{id:'squeeze',reason:'同目标上下界建立商的极限。'},{id:'one-sided',reason:'先右侧、再偶性转左侧，最终合并。'},{id:'removable',reason:'中心补一给唯一连续延拓。'}]
}
];
