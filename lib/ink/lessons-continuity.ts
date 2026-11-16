import {type DeepLesson,section as s,p,m,callout,table,proof} from './lesson-types';
export const continuityLessons:DeepLesson[]=[
{
  "id": "continuity",
  "minutes": 28,
  "sourcePages": [
    56,
    57
  ],
  "sourceRefs": [
    "Definition 5.7; Remarks 5.8–5.10; Example 5.11 · printed pp.56–57",
    "Correction: isolated-point continuity uses the full neighbourhood, not 0<|x−a|"
  ],
  "lead": "只差0.01分，结果却可能从不通过变成通过。连续性追问的是：输入的变化再小，输出的变化也能跟着一起变小吗？",
  "sections": [
    {
      "id": "definition",
      "title": "A tiny change, a completely different outcome",
      "zh": "门槛附近，为什么“小变化”不再意味着“小影响”？",
      "summary": "用一个明确的门槛规则，找出连续定义无法满足的位置。",
      "blocks": [
        {
          "type": "p",
          "text": "设想一个只按分数判定的制度模型：分数低于60记为0，不低于60记为1。59.99与60的分数很近，判定却仍差整整1。把59.99改成59.999999，也没有缩小这份输出差距。"
        },
        {
          "type": "math",
          "tex": "f(x)=\\begin{cases}0,&0\\le x<60,\\\\1,&60\\le x\\le100.\\end{cases}"
        },
        {
          "type": "p",
          "text": "若要求输出误差小于1/2，在60周围不论给多小的正输入窗口，总能找到一个略低于60的分数。它与中心值f(60)=1的输出距离仍为1。这正是一次连续性保证无法兑现的情形。"
        },
        {
          "type": "p",
          "text": "将规则换成连续评分f(x)=x，小于0.01的输入变化就带来小于0.01的输出变化。两种规则处理同一分数范围，却有不同的局部响应结构。连续性并不评价门槛制度是否合理，而是精确描述这种差别。"
        },
        {
          "type": "callout",
          "title": "Continuity at a point",
          "text": "Let $f:A\\to \\mathbb R$ and $a\\in A$. The function is continuous at a if $\\forall\\varepsilon>0\\ \\exists\\delta>0\\ \\forall x\\in A:\\ |x-a|<\\delta\\Rightarrow|f(x)-f(a)|<\\varepsilon$. It is continuous on A if this holds at every $a\\in A$.",
          "tone": "insight"
        },
        {
          "type": "p",
          "text": "定义里的ε先指定输出可以改变多少，δ再规定输入必须靠多近；目标是当前点的实际值f(a)。若只讨论附近极限却不检查中心取值，仍然可能漏掉一个单点错误。"
        }
      ]
    },
    {
      "id": "limit-link",
      "title": "At a domain limit point, continuity means matching the limit",
      "zh": "存在、值匹配，两项都要成立",
      "summary": "聚点条件说明何时能改写成极限。",
      "blocks": [
        {
          "type": "proof",
          "title": "Continuity and the limit value",
          "given": "Let $a\\in A\\cap A'$.",
          "goal": "Show f is continuous at a iff lim f(x)=$f(a)$ as $x\\to a$.",
          "steps": [
            {
              "title": "Restrict a continuous estimate",
              "body": "A continuity window controls all $x\\in A$ with $|x-a|<\\delta $, hence also the punctured inputs $0<|x-a|<\\delta $. This is the limit definition with target $f(a)$.",
              "why": "全窗口保证可限制到去心窗口。"
            },
            {
              "title": "Restore the missing centre",
              "body": "Conversely, a punctured estimate for target $f(a)$ controls $x\\ne a$. For $x=a$, $|f(x)-f(a)|=0<\\varepsilon $, so the same radius controls the full window.",
              "why": "加入中心不会产生新的误差，故可从极限回到连续。"
            }
          ],
          "conclusion": "The two formulations agree at domain limit points."
        }
      ]
    },
    {
      "id": "isolated",
      "title": "Every function is continuous at an isolated domain point",
      "zh": "只有中心一个合法近点，误差就是零",
      "summary": "不需要在那里指定一个去心极限。",
      "blocks": [
        {
          "type": "proof",
          "title": "Continuity at isolated points",
          "given": "Let $a\\in A$ and suppose some $r>0$ satisfies $B_r(a)\\cap A=\\{a\\}$.",
          "goal": "Show any real-valued f on A is continuous at a.",
          "steps": [
            {
              "title": "Use the isolating window",
              "body": "Given $\\varepsilon >0$, choose δ=r. If $x\\in A$ and $|x-a|<\\delta $, then $x=a$.",
              "why": "完整球与定义域相交只有中心，直接确定合法输入。"
            },
            {
              "title": "Check the actual error",
              "body": "Therefore $|f(x)-f(a)|=0<\\varepsilon $.",
              "why": "使用含中心连续定义，不是用去心空条件冒充函数极限。"
            }
          ],
          "conclusion": "Thus f is continuous at a."
        }
      ]
    },
    {
      "id": "ambient",
      "title": "The domain determines which approaches matter",
      "zh": "同一公式换域，连续性判断可变",
      "summary": "端点与稠密子域都需相对解释。",
      "blocks": [
        {
          "type": "p",
          "text": "任意 $f:\\mathbb N\\to \\mathbb R$ 都连续，因为每个自然数在 N 中孤立。对定义在 $[0,\\infty )$ 的平方根，零处只需从非负域靠近。对定义在 Q 上的函数，连续性只检查有理输入，不能自动声称它可连续延拓到全部 R。"
        },
        {
          "type": "p",
          "text": "相反，狄利克雷函数在 R 上处处不连续：任意小窗口同时有有理与无理输入，输出相差一。若限制到 Q，它恒为一，则处处连续。改变的是允许输入，不能忽略环境。"
        }
      ]
    },
    {
      "id": "local",
      "title": "Pointwise continuity does not promise a global common radius",
      "zh": "每个中心有自己的控制",
      "summary": "统一连续会是更强、另有量词的性质。",
      "blocks": [
        {
          "type": "p",
          "text": "$f(x)=x^2$ 在 R 上每点连续，前面构造的 δ=min{1,ε/(2|a|+1)} 可随中心 a 改变。定义不要求对所有 a 只选一个 δ。后续若讨论统一连续，才要特别交换这一依赖。"
        },
        {
          "type": "p",
          "text": "连续也不保证全域有界、单调或可导。x 在 R 上连续而无界；sin x 连续而不全局单调；|x| 在零连续却不可导。每个新结论都需要自己的附加结构。"
        }
      ]
    },
    {
      "id": "picture",
      "title": "A pen sketch is intuition rather than a definition",
      "zh": "图像连起来不是普适判据",
      "summary": "间断判断以量词为准。",
      "blocks": [
        {
          "type": "p",
          "text": "定义域可能是 N 或更稀疏的集合，根本不是可一笔连出的曲线。即使定义域是区间，“不跳过中间值”也只是连续性的后续结果，不是等价定义。"
        },
        {
          "type": "p",
          "text": "最可靠的阅读顺序是：先写 $a\\in \\operatorname{Dom} f$；若 a 孤立，直接用隔离窗口；若 a 是聚点，检查极限是否存在且等于 $f(a)$。这把看图直觉落实成完整可检验的分类。"
        },
        {
          "type": "p",
          "text": "门槛的失败还要与“很敏感”区分：函数g(x)=1000x变化很快，但给定ε后仍可取δ=ε/1000，所以连续。门槛模型则在固定ε=1/2时，根本不存在可用的δ。连续并不要求所有变化都缓慢。"
        }
      ]
    }
  ],
  "takeaways": [
    "连续性要求任意小的输出容差都能用输入窗口保证；敏感、跳变与中心填错是不同问题。",
    "在定义域聚点，连续等价于极限等于中心值。",
    "孤立域点处任何实函数都连续。",
    "连续是相对定义域的局部性质，不自动给全局界或导数。"
  ],
  "connections": [
    {
      "id": "function-limit",
      "reason": "去心行为与实际中心值通过连续性连接。"
    },
    {
      "id": "isolated",
      "reason": "孤立窗口给出直接连续性证明。"
    },
    {
      "id": "endpoint-behaviour",
      "reason": "端点只需检查合法域内方向。"
    }
  ]
},
{
 id:'continuity-algebra',minutes:28,sourcePages:[57,57],sourceRefs:['§5.3; Exercise 5.12 · printed p.57','Teaching expansion: direct proofs valid at isolated points and quotient domains'],
 lead:"把连续变化的量组合起来，通常仍不会凭空制造跳变；但组合公式必须先有意义。",
 sections:[
 s('statement','Continuity survives legitimate combinations','同一点的连续性，各自指向实际函数值','中心存在是规则的共同基础。',
 {"type":"p","text":"假设某产品的收入与成本都随参数连续变化，则它们的差也连续。若再除以产量，而基准产量为零，就不能直接套用同一结论。"},
        {"type":"p","text":"对共同定义域上的函数建立和、积等规则，商要保留分母非零。证明追踪输入到输出的误差；“都是连续函数”不能替公式免除合法性检查。"},
        callout('Continuity algebra',String.raw`If $f,g:A\to \mathbb R$ are continuous at $a\in A$, then f+g, cf and fg are continuous there. If $g(a)\ne 0$, f/g is continuous at a on {$x\in A$:$g(x)\ne 0$}. If h is continuous at $f(a)$ and $f(A)\subseteq \operatorname{Dom} h$, then h∘f is continuous at a.`),
 p(String.raw`若 a 为聚点，有限极限代数可以快速推出许多规则；若 a 孤立，直接连续定义仍成立。下面给包含中心的证明，因此不把孤立点遗漏在极限改写之外。`)),
 s('sum-product','The same error decompositions work with centre values','把 L、K 换成 f(a)、g(a)','先用连续性得到固定局部界。',
 proof('Sum, scalar and product continuity',String.raw`Let f,g be continuous at $a\in A$.`,String.raw`Verify the continuity of their finite algebraic combinations.`,[
 {title:'Add and scale errors',body:String.raw`For a sum use |(f+g)(x)−(f+g)(a)|≤$|f(x)-f(a)|$+|g(x)−g(a)| and request ε/2 for each. For cf, $c=0$ is trivial; otherwise request ε/|c|.`,why:'所有估计都允许 x=a，不需借用聚点前提。'},
 {title:'Bound one moving factor',body:String.raw`Continuity of f with tolerance 1 gives $|f(x)|\le M$=|$f(a)$|+1 on a small full domain window.`,why:'乘积系数必须先换成与 x 无关的固定界。'},
 {title:'Control the product difference',body:String.raw`Use fg−f(a)g(a)=f(g−g(a))+g(a)(f−$f(a)$). Require errors ε/(2M) and ε/[2(|g(a)|+1)], intersecting all windows. The product error is less than ε.`,why:'固定界加两份精度，给出完整的局部保证。'}
 ],String.raw`The sum, scalar multiple and product are continuous at a.`)),
 s('quotient','A nonzero centre denominator stays nonzero locally','定义域合法性先于商连续性','原函数的零点应从商的自然域排除。',
 p(String.raw`若 $g(a)\ne 0$，用连续精度 |g(a)|/2 得 |g(x)|>|g(a)|/2。由倒数差公式，|1/g(x)−1/g(a)|≤2|g(x)−g(a)|/|g(a)|²，适当选精度即证明倒数连续，再用乘积得到商连续。`),
 p(String.raw`若 $g(a)=0$，不能由此法则判连续。商在 a 往往根本没定义；即使约分后有连续延拓，那也是一个在扩大定义域后补值的新函数，不能倒称原商本来已连续于 a。`)),
 s('composition','The outer function receives the actual inner value','连续性无需去心中间变量','这让内层恰好命中目标也安全。',
 proof('Continuity of composition',String.raw`Let $f:A\to B$ be continuous at a and $h:B\to \mathbb R$ continuous at b=$f(a)$.`,String.raw`Show h∘f is continuous at a.`,[
 {title:'Choose an outer tolerance',body:String.raw`Given $\varepsilon >0$, obtain $\rho >0$ such that $y\in B$ and $|y-b|<\rho $ imply |h(y)−h(b)|<ε.`,why:'外层先决定中间空间要多近。'},
 {title:'Use inner continuity',body:String.raw`Choose $\delta >0$ such that $x\in A$ and $|x-a|<\delta $ imply $|f(x)-f(a)|$<ρ. Substitute y=$f(x)\in B$ into the outer estimate.`,why:'像包含保证代入合法，连续定义允许 f(x)=b。'}
 ],String.raw`The resulting error is |h(f(x))−h($f(a)$)|<ε, proving continuity.`)),
 s('examples','A domain audit makes complicated expressions manageable','逐层确认范围，而非只说由初等函数构成','分母、根号、对数要各自检查。',
 p(String.raw`例如 h(x)=log(1+x²)/(2+x²)：多项式连续；1+x²≥1>0，允许进入连续对数；2+x²≥2，分母处处非零。因此在标准 log 连续性已建立后，h 在 R 连续。`),
 p(String.raw`若把 log 的输入换成 x−1，则自然域变成 x>1，不能再宣称 R 上连续。组合规则不会替错误的域选择补洞。`)),
 s('converses','A continuous combination does not force its pieces continuous','相互抵消可以隐藏间断','不要把封闭规则误读成逆定理。',
 p(String.raw`任取不连续 u，则 u+(−u)=0 连续；u·0=0 也连续。两个因子或加项本身不连续，结果仍可能连续。因此从组合的连续性反推每个组成函数连续一般不成立。`),
 p(String.raw`这些规则提供的是安全的充分路线。遇到已知组成函数不连续的情形，仍可直接用精确抵消、夹逼或定义建立结果，不必强行满足一条不适用的规则。`))
 ],takeaways:['连续代数在实际定义域与同一中心值上进行。','直接误差证明包含孤立点，不需强行改写成极限。','商需中心分母非零，复合需像包含与外层连续。','组合连续不反推各组成函数连续。'],connections:[{id:'continuity',reason:'全部操作都遵循完整邻域定义。'},{id:'limit-algebra',reason:'同样的误差拆分支撑有限运算。'},{id:'composition-limits',reason:'外层中心值被连续性安全覆盖。'}]
},
{
 id:'elementary-continuity',minutes:33,sourcePages:[57,59],sourceRefs:['§5.4 Continuity of elementary functions · printed pp.57–59','Correction: tangent is undefined, rather than a defined discontinuous value, at its poles','Teaching expansion: cosine proof and exponential continuity from ordered exponential laws, without assuming logarithmic continuity'],
 lead:"多项式看起来平滑，是因为它由有限次可靠的连续运算搭成。熟悉图像背后有可逐层检查的构造。",
 sections:[
 {
  "id": "polynomials",
  "title": "Finite algebra builds polynomial continuity",
  "zh": "常数与恒等函数是起点",
  "summary": "不需要每个多项式重新猜 δ。",
  "blocks": [
    {
      "type": "p",
      "text": "常数函数误差恒零，恒等函数用 $\\delta =\\varepsilon $ 连续。乘积归纳给每个非负整数幂连续，再由固定系数与有限求和得到 p(x)=Σa_kxᵏ 在 R 上连续。常数多项式也在范围内。"
    },
    {
      "type": "p",
      "text": "若 q(a)≠0，则 p/q 在 a 连续。它的自然域是 {x:q(x)≠0}；q 的零点不能因为代数约分后看起来能补上，就自动成为原有理函数的定义域成员。"
    }
  ]
},
 s('trigonometric','A difference estimate proves sine and cosine continuity','几何弧长界先独立成立','不依赖 sin x/x 的极限。',
 proof('Sine and cosine are continuous on R',String.raw`Use trig difference identities, $|\cos  t|\le 1$ and the geometric estimate $|\sin  t|\le |t|$ in radians.`,String.raw`Give an ε–δ estimate at arbitrary a.`,[
 {title:'Estimate the sine difference',body:String.raw`The identity sin x−sin a=2sin((x−a)/2)$\cos ((x+a)/2)$ gives $|\sin  x-\sin  a|\le |x-a|$.`,why:'小角正弦受弧长控制，另一因子有固定界。'},
 {title:'Estimate the cosine difference',body:String.raw`Similarly cos x−cos a=−2sin((x+a)/2)$\sin ((x-a)/2)$, so $|\cos  x-\cos  a|\le |x-a|$.`,why:'把可能远离零的那一项只用幅度一控制。'},
 {title:'Choose the radius',body:String.raw`For either function take $\delta =\varepsilon $. Then $|x-a|<\delta $ implies the corresponding output error is less than ε.`,why:'统一差估计直接给每个中心的连续性。'}
 ],String.raw`Both trigonometric functions are continuous everywhere.`)),
 s('tangent','Tangent continuity has a punctured natural domain','极点不是已经定义的函数成员','先审查分母零点。',
 p(String.raw`tan x=sin x/cos x，因此在 cos $x\ne 0$，即 x≠π/2+kπ（k∈Z）处连续。在这些被排除的极点，tan 作为原函数没有值，严格说不在其定义域内讨论点处连续；可以讨论邻近单侧的无穷行为。`),
 p(String.raw`讲义把这些位置称作 discontinuous，是常见的扩展口语。本站正式区分“原函数未定义”与“已定义但不连续”，后面讨论间断或延拓时会明确当前使用哪种约定。`)),
 s('exponential','Prove exponential continuity without using its inverse','先声明已构造的指数结构','连续性本身不作为结构假设。',
 proof('Continuity from ordered exponential laws',String.raw`Assume the standard exponential $E:\mathbb R\to (0,\infty )$ has already been constructed, with $E(0)=1$, $E(x+y)=E(x)E(y)$, E strictly increasing and $e=E(1)>1$. Use AP and the finite Bernoulli inequality.`,String.raw`Derive E(h)→1 at $h\to 0$, then continuity at every a.`,[
 {title:'Bound the nth-root-scale increment',body:String.raw`Let $u_n=E(1/n)-1>0$. Bernoulli gives e=(1+u_n)ⁿ≥1+nu_n, hence $0<u_n\le (e-1)/n$. The Bernoulli inequality for u≥0 follows by induction from $(1+u)^{n+1}$≥(1+nu)(1+u)≥1+$(n+1)u$.`,why:'只用有限归纳与指数加法律，不用 log 或指数连续性。'},
 {title:'Control both signs of h',body:String.raw`If $|h|<1/n$, then $1/(1+u_n)<E(h)<1+u_n$ by monotonicity and reciprocal laws. Therefore $|E(h)-1|\le u_n$. Choose n with $(e-1)/n<\varepsilon $.`,why:'AP 给小尺度，下侧误差 u_n/(1+u_n) 也被 u_n 控制。'},
 {title:'Move to an arbitrary centre',body:String.raw`Since $E(x)-E(a)=E(a)[E(x-a)-1]$ and $E(a)>0$ is fixed, request tolerance $\varepsilon /E(a)$ at zero. This proves continuity at a.`,why:'平移加法律将全域连续归到原点连续。'}
 ],String.raw`Standard exponential continuity follows from the stated ordered construction laws.`)),
 s('inverse-functions','Logarithms and roots need their inverse construction','存在、单调与连续不是同一条假设','本章不偷偷补进尚未建立的构造。',
 p(String.raw`上段假设的是指数已经按标准方式构造，并具备代数次序法则，不是在此证明构造本身。后续指数专章负责该基础。对 log，需先建立指数像为 $(0,\infty )$，再用连续严格单调逆函数定理得到 log 在正域连续。`),
 p(String.raw`同样，一般根式与反三角函数在相应单调分支上取逆，连续性由逆函数定理建立。平方根零端点也可直接用 x<ε² 证明。这里把待后续证明的结构依赖明列出来，避免指数与 log 互相当作前提。`)),
 s('audit','Continuity of an expression includes its natural domain','各层合法，才能传递连续','漂亮公式不替代范围检查。',
 table(['Function','Continuity domain','Reason'],[['Polynomial','R','Finite sums and products'],['p/q','{x:q(x)≠0}','Quotient law'],['sin, cos, exp','R','Independent estimates and construction laws'],['tan','R excluding π/2+kπ','Nonzero cosine denominator'],['log','(0,∞)','Established continuous inverse']]),
 p(String.raw`有限点极限可在这些允许位置直接用函数值；被排除点、定义域端点和无穷远仍需额外分析。连续性结论不会自动告诉我们边界能否补值、是否发生无穷增长。`))
 ],takeaways:['多项式与有理函数依赖代数连续规则及非零分母。','三角差估计独立于正弦商极限。','指数连续可从已构造的代数次序法则证明，避免 log 循环。','自然域与逆函数构造依赖必须明列。'],connections:[{id:'continuity-algebra',reason:'有限组合把基础连续性传到多项式和商。'},{id:'sine-limit',reason:'独立三角连续性为夹逼提供前置结果。'},{id:'continuous-inverse',reason:'对数、根式和反三角分支需要逆函数定理。'}]
},
{
 id:'removable',minutes:25,sourcePages:[60,60],sourceRefs:['§5.5(I), Example 5.15 · printed p.60','Correction: rational examples exclude every zero denominator, including −1 in (x−1)/(x²−1)','Teaching expansion: unique extension and nearby-value invariance'],
 lead:"公式在1处算不出来，附近的值却像在共同指认一个答案。这个洞能不能补，不靠随便指定一个数，而靠周围是否只指向同一个数。",
 sections:[
 {
  "id": "definition",
  "title": "A missing value with only one possible repair",
  "zh": "0除以0不是答案，但附近可能留下唯一线索",
  "summary": "先在合法输入处化简，再判断中心能否补上。",
  "blocks": [
    {
      "type": "p",
      "text": "把x=1代入(x²−1)/(x−1)，会遇到0/0。可在x≠1时，因式分解立刻给出另一种看法：这个函数与直线x+1完全相同，只缺少直线上的一个点。"
    },
    {
      "type": "math",
      "tex": "\\frac{x^2-1}{x-1}=x+1\\quad(x\\ne1),\\qquad\\lim_{x\\to1}\\frac{x^2-1}{x-1}=2."
    },
    {
      "type": "p",
      "text": "因此，填2能把附近的趋势接住；填7虽然让公式在这里“有了值”，却没有让它连续。可去缺陷不是没有数据就任意补数据，而是去心极限已经确定了唯一可连续填入的值。"
    },
    {
      "type": "callout",
      "title": "Removable defect",
      "text": "Let a be a domain limit point and let $\\lim_{x\\to a}f(x)=L\\in\\mathbb R$. If $f(a)$ is defined but $f(a)\\ne L$, f is discontinuous there and the discontinuity is removable. If a∉Dom f, the same finite limit permits a continuous extension at a.",
      "tone": "insight"
    },
    {
      "type": "p",
      "text": "原函数在1处尚未定义，严格说是在做连续延拓；若原先已经写了一个错误中心值，则是在修复域内的不连续。两者的操作相似，身份要分清。如果左右各自指向不同目标，修改一个点也无法让两边达成一致。"
    }
  ]
},
 s('example','A wrong centre value leaves the nearby limit unchanged','讲义例子先修正完整定义域','另一处分母零点不能被忽略。',
 p(String.raw`令 A=$\mathbb R\setminus \{-1\}$，$f(1)=3/2$，而对 $x\in A$、$x\ne 1$，令 f(x)=(x−1)/(x²−1)。在这个去心域上它等于 1/(x+1)，所以 $x\to 1$ 的极限是 1/2，与中心值 3/2 不同。`),
 p(String.raw`原分式在 −1 也未定义，因此不能写成“所有 $x\ne 1$ 都用该分式”却仍宣称域为 R。修复一处中心不会自动修复另一处分母零点。`)),
 {
  "id": "extension",
  "title": "The limit determines exactly one continuous filling",
  "zh": "存在性由定义检验，唯一性由极限唯一",
  "summary": "不能把修复值平均或任意选。",
  "blocks": [
    {
      "type": "p",
      "text": "为什么不能有两种连续补法？任意连续补法的中心值，都必须等于那个已经由周围确定的有限极限。下面把“周围唯一指认2”的想法写成一般的存在性与唯一性证明。"
    },
    {
      "type": "proof",
      "title": "Unique continuous extension at a removable defect",
      "given": "Assume f has finite punctured limit L at a, and use the local domain including a after extension. Define F(x)=f(x) for $x\\ne a$ and F(a)=L.",
      "goal": "Show F is continuous at a and no other centre value works.",
      "steps": [
        {
          "title": "Verify the full neighbourhood condition",
          "body": "For $\\varepsilon >0$, the limit gives a punctured radius with $|f(x)-L|<\\varepsilon $. For $x\\ne a$ this is |F(x)−F(a)|<ε, while at $x=a$ the error is zero.",
          "why": "去心输入与中心输入分别检查，合成连续性。"
        },
        {
          "title": "Check uniqueness",
          "body": "Any continuous filling G agreeing off a must have punctured limit G(a). The unchanged nearby function has limit L, so uniqueness forces G(a)=L.",
          "why": "单点修改不改变极限，连续性又必须让中心等于它。"
        }
      ],
      "conclusion": "The only continuous filling is the finite limit L."
    }
  ]
},
 s('boundaries','An infinite limit cannot be fixed by a finite value','中心修改不影响去心增长','没有有限目标就没有这种修复。',
 p(String.raw`对 1/x² 在零附近，任何有限补值 c 都无法让所有近点输出接近 c，因为输出超过任意有限阈值。对符号函数的跳跃，单点补值也无法让左右两个目标变成同一个。`),
 p(String.raw`因此不是所有“图上缺一个点”都可去。先证明存在有限域内极限，才有资格讨论单点连续修复。`)),
 s('locality','Finitely many remote edits do not affect this limit','只有累积到中心的修改才可能破坏局部行为','局部相等比全域相等弱得多。',
 p(String.raw`若修改有限个与 a 不同的位置，它们距 a 的正距离有最小值，取更小窗口即可全部避开，故 a 处极限不变。修改中心本身同样不改变去心极限。`),
 p(String.raw`若在无限多个逼近 a 的位置改值，则可能改变甚至毁掉极限。连续修复定理只更改中心，不能擅自推广为任何无限修改都无影响。`)),
 s('comparison','Removable, jump and oscillation have different obstructions','先问有限极限，再比较中心','不要仅用图形缺口判断。',
 table(['Nearby behaviour','Centre repair?','Reason'],[['One finite limit L','Yes, fill L','All nearby values share one target'],['Two unequal finite side limits','No','Single centre cannot match both'],['Unbounded or persistent oscillation','No finite filling','No common finite target']]),
 p(String.raw`这套判断是知识理解，不是题型流程替代。它直接来自连续性与极限的定义，并告诉你每种失败到底缺的是哪个条件。`))
 ],takeaways:['可去问题的核心是有限去心极限已经存在。','中心缺值与中心错值应作正式区分。','连续补值唯一，必须等于极限。','无穷、跳跃与持续振荡不能靠单点有限修改修复。'],connections:[{id:'continuity',reason:'连续性要求附近目标与中心值匹配。'},{id:'limit-uniqueness',reason:'极限唯一保证修复值唯一。'},{id:'sine-limit',reason:'正弦商补一提供典型连续延拓。'}]
},
{
 id:'jump',minutes:23,sourcePages:[60,60],sourceRefs:['§5.5(II.a), Example 5.16 · printed p.60','Teaching expansion: centre-value independence and relative-domain classification'],
 lead:"一条规则跨过门槛就换一档，门槛两侧可能各自稳定，却永远接不成同一个值。跳跃缺的不是一个中心数字。",
 sections:[
 s('definition','Two finite side limits disagree','两侧都能接近且都有有限目标','只知道完整极限不存在还不能叫跳跃。',
 {"type":"p","text":"设想收费在用量未达门槛时固定 5 元，超过门槛固定 8 元。无论门槛处收 5、8 或别的数，两侧趋近的差距都还在。"},
        {"type":"p","text":"jump discontinuity 需要两个有限单侧极限都存在且不同。它与可去间断的区别来自左右目标，而不是中心取值的选择。"},
        callout('Finite jump',String.raw`At a point approached from both sides of the domain, a finite jump occurs when $L_-=\lim_{x\to a^-}f(x)$ and $L_+=\lim_{x\to a^+}f(x)$ both exist in R and $L_-\ne L_+$. The jump size is $|L_+-L_-|$.`),
 p(String.raw`中心是否定义、若定义取何值，都不改变这两个去心目标。若一侧根本没有合法输入，例如定义域端点，则不应把不存在的另一侧当成“跳了一边”。`)),
 s('example','The lecture example joins two continuous pieces','各段连续，不保证拼接点连续','必须比较在交界处的目标值。',
 m(String.raw`f(x)=\begin{cases}x^2,&x<0,\\\cos x,&x\ge0.\end{cases}`),
 p(String.raw`零处左极限来自 x²，为零；右极限来自 cos x，为一。每段内部都连续，交界处却跳跃。中心值 $f(0)=1$ 只匹配右边，无法匹配左边。`)),
 s('proof','No centre value can satisfy both local requirements','不同目标之间留下固定误差','不是简单把 f(a) 改成中点就行。',
 proof('A jump cannot be removed by changing the centre',String.raw`Assume finite side limits $L_-\ne L_+$ at a.`,String.raw`Show no real choice c for $f(a)$ gives continuity at a.`,[
 {title:'Suppose a continuous filling exists',body:String.raw`If a filling were continuous with value c, restricting its full continuity estimate to either side would give both one-sided limits equal to c.`,why:'同一个中心值要匹配全部合法接近方向。'},
 {title:'Use uniqueness on each side',body:String.raw`One-sided uniqueness forces $L_-=c=L_+$, contradicting their inequality.`,why:'侧极限的不同是附近结构，单点修改不能改变。'}
 ],String.raw`A finite jump is not removable by a centre edit.`)),
 s('size','A jump has a quantitative mismatch','中心取中间也至少离一侧半个间隔','三角不等式给出不可兼顾的下界。',
 p(String.raw`对任意候选 c，至少一个距离 |c−L₋|、|c−L₊| 不小于 $|L_+-L_-|/2$，否则两者之和会小于两侧目标的距离。因而把中心设为平均值，只是平分不匹配，不能消除它。`),
 p(String.raw`这个估计也解释为什么提高绘图分辨率不会让跳跃变连续：侧目标之间有固定正距离，不是数值采样误差。`)),
 s('monotone','Monotonicity later restricts interior discontinuities to jumps','有序结构能排除持续来回振荡','端点的特殊不匹配仍须单独解释。',
 p(String.raw`实值单调函数在区间内点存在有限左右极限，它们由一侧值域的确界给出。因此若在内点不连续，只能出现有限跳跃；后续文章会完整证明这个定理。`),
 p(String.raw`在区间端点只需单侧连续。端点取值与内侧极限不符也可能间断，但严格的“双侧有限跳跃”定义不直接适用于缺少一侧输入的位置。`)),
 s('terminology','Keep finite jumps distinct from poles and oscillation','不同教材的一级分类名称可能不同','正式描述比宽泛标签更可靠。',
 table(['Side behaviour','Description'],[['Both finite and unequal','Finite jump'],['A side tends to signed infinity','Infinite behaviour or pole'],['A side has persistent oscillation','Oscillatory failure'],['Both finite and equal, centre wrong','Removable defect']]),
 p(String.raw`讲义把后几类放在 essential discontinuity 的大类下，并使用 infinite jump 的说法。本站保留讲义对应关系，同时写明具体单侧行为，避免把“essential”误当成统一的有限跳跃。`))
 ],takeaways:['有限跳跃要求两侧有限极限都存在且不同。','中心值不影响跳跃大小，也无法单点修复。','各段内部连续不保证拼接处连续。','端点与无穷、振荡情形需分别描述。'],connections:[{id:'one-sided',reason:'跳跃直接由两侧目标不一致定义。'},{id:'removable',reason:'相同侧目标但错中心属于可去问题。'},{id:'monotone-jumps',reason:'单调性会限制内点的间断类型。'}]
},
{
 id:'essential-discontinuity',minutes:28,sourcePages:[52,60],sourceRefs:['Example 5.6 · printed p.52; §5.5(II.b)–(II.c) · printed p.60','Correction: failure of a candidate limit needs a fixed positive error, not every positive error','Teaching expansion: direct oscillation proof and damped oscillations'],
 lead:"读数始终关在−1与1之间，为什么仍然完全无法靠近一个共同目标？不发散到远处，也可能在每个细小尺度里持续分裂。",
 sections:[
 {
  "id": "classification",
  "title": "Bounded output can still refuse every target",
  "zh": "范围没有失控，方向却从未统一",
  "summary": "区分持续振荡、跳跃与无穷增长。",
  "blocks": [
    {
      "type": "p",
      "text": "看f(x)=cos(1/x)，x≠0。无论把零附近窗口缩得多小，总能找到输出恰为1的输入，也能找到输出恰为−1的输入。它不缺有界性，缺的是两种分离的行为会最终停止出现。"
    },
    {
      "type": "p",
      "text": "在零处填任何值，都改不了这些异点；而两个固定值始终相差2，也不可能共同进入任意窄的目标带。这个失败与1/x的无穷增长不同，更不是有界就能补好的小洞。"
    },
    {
      "type": "p",
      "text": "下面会用两条明确逼近路径排除所有有限候选，再检查它也不属于无穷极限。最后给振荡乘一个趋零幅度，比较究竟是哪一部分结构得到了修复。"
    },
    {
      "type": "callout",
      "title": "Precise descriptions",
      "text": "A pole-type behaviour has a signed infinite one-sided limit. Persistent oscillation has no single finite target, and may also have no signed or unsigned infinite limit. Always state which side and which domain are involved.",
      "tone": "insight"
    }
  ]
},
 s('infinite','Poles fail by unbounded output','任意有限补值都挡不住增长','符号仍可因方向不同。',
 p(String.raw`1/x² 在零两侧都趋于 +∞。1/x 则右侧 +∞、左侧 −∞；讲义无符号记号下双侧绝对值趋无穷。这两种函数都不能通过有限中心补值变连续。`),
 p(String.raw`tan x 在 π/2 附近一侧趋正无穷、另一侧趋负无穷，原函数在极点未定义。研究的是单侧边界行为，不是给这个点任意填一个实数就能修复。`)),
 s('oscillation-proof','A bounded function can defeat every finite target','固定输出差异藏在任意小窗口','直接构造两种输入，不预用数列判别。',
 proof('cos(1/x) has no finite limit at zero',String.raw`Let f(x)=$\cos (1/x)$, $x\ne 0$. Use AP and the standard cosine values.`,String.raw`Exclude every finite candidate L.`,[
 {title:'Find incompatible outputs in every positive window',body:String.raw`Given $\delta >0$, choose $n\in \mathbb N$ large enough that $u=1/(2n\pi )<\delta $. Then $v=1/((2n+1)\pi )$ also lies in $(0,\delta )$, with $f(u)=1$ and $f(v)=-1$.`,why:'先看窗口，再用 AP 选择周期位置，把两种输出送到任意近处。'},
 {title:'Use a fixed tolerance',body:String.raw`If a finite limit L existed, tolerance $\varepsilon =1/2$ would give a window with both $|1-L|<1/2$ and $|-1-L|<1/2$. Triangle inequality would give 2<1, impossible.`,why:'一个固定正精度就足以否定极限，不需要错误地要求每个 ε 都失败。'}
 ],String.raw`There is no finite right limit, hence no finite full limit at zero.`)),
 s('not-infinite','Bounded oscillation is not an infinite limit either','幅度一阻止超过任意阈值','左右振荡均可明确核对。',
 p(String.raw`$|\cos (1/x)|\le 1$，因此用阈值 M=2 就排除正、负与无符号无穷极限。负侧由 cos 的偶性得到同样的交替输出，所以左侧也没有有限目标。`),
 p(String.raw`这说明“没有有限极限”不等于“极限就是无穷”。有限、正负无穷与其他不收敛行为是不同可能性，需要分别检验。`)),
 s('damping','Vanishing amplitude can remove oscillatory obstruction','频率很高不必阻止连续','真正的阻碍是误差幅度是否消失。',
 p(String.raw`$x·\cos (1/x)$ 的绝对值不超过 |x|，故在零趋零，补值零即连续；$\cos (1/x)$ 本身幅度不衰减，无法修复。两者振荡频率一样，极限结论却不同。`),
 p(String.raw`这也解释为什么只看“曲线很抖”无法可靠判断连续性。量词检查的是任意精度下能否统一控制输出，而非图形是否平滑、是否可导。`)),
 s('domain','Classification is relative to actual allowed inputs','删去一类接近路径可能改变结果','不能把限制域后的结论冒充全域结论。',
 p(String.raw`若把 $\cos (1/x)$ 的定义域限制为 {1/(2nπ):$n\in \mathbb N$}，它在该域恒为一，零处的域内极限便是一。原来全域失败，是因为还允许另一类输出为负一的近点。`),
 p(String.raw`所以论证必须写清域 A 与接近方向。展示一条好路径不能证明整体极限；展示两条互不兼容且都合法的近路径，则足以反驳整体极限。`))
 ],takeaways:['无穷增长、有限跳跃与持续振荡应具体区分。','cos(1/x) 在任意近处取到一与负一，排除所有有限目标。','有界振荡也不属于无穷极限。','振幅趋零可恢复极限，判断始终相对于实际定义域。'],connections:[{id:'infinite-limits',reason:'无穷要求超过每个阈值，与普通无极限不同。'},{id:'squeeze',reason:'消失振幅可以控制振荡。'},{id:'function-limit',reason:'固定误差与合法近输入给出直接否定。'}]
},
{
 id:'endpoint-behaviour',minutes:31,sourcePages:[61,61],sourceRefs:['§5.6 Limits of elementary functions at domain endpoints · printed p.61','Teaching expansion: relative endpoint continuity, extension criterion and order proofs for exp/log tails'],
 lead:"√x在零处没有左侧的实数读数，为什么我们仍说它连续？一个函数只需要对自己允许的输入负责。",
 sections:[
 {
  "id": "domain",
  "title": "A missing left side need not break continuity",
  "zh": "端点只检查实际可接近的方向",
  "summary": "别把“没有定义”误当成“定义之后表现不好”。",
  "blocks": [
    {
      "type": "p",
      "text": "平方根定义在[0,+∞)上。输入从右侧靠近零时，√x也趋零，且等于中心值；负数根本不是这个实函数的允许输入，所以不能拿缺少左侧读数来宣布它不连续。"
    },
    {
      "type": "p",
      "text": "但若一个函数只定义在(0,1)，内部处处连续，也不自动说明能补上端点：x、1/x、sin(1/x)在靠近零时分别指向有限值、无穷增长、持续振荡。端点延拓仍需单独判断。下面始终相对于实际定义域追踪这些边界命运。"
    },
    {
      "type": "callout",
      "title": "Relative endpoint continuity",
      "text": "If f is defined on [a,b] with $a<b$, continuity at a is equivalent to the right-domain limit equalling $f(a)$; continuity at b is equivalent to the left-domain limit equalling f(b).",
      "tone": "insight"
    }
  ]
},
 s('extension','An interior-continuous function may have different boundary fates','有限目标、无穷与振荡都可能出现','开区间上连续不能自动补成闭区间连续。',
 table(['On (0,1)','At the missing endpoint 0','Finite continuous extension?'],[['sin x','Limit 0','Yes, fill 0'],['1/x','Right limit +∞','No'],['sin(1/x)','No finite right limit','No']]),
 p(String.raw`有限单侧极限 L 存在时，补 $f(0)$=L 的连续性证明与可去缺值相同，只需在扩大的域 [0,1) 内检查。若目标不是有限数，则没有实值连续补法。`)),
 s('exponential','Exponential tails follow from order and growth','先声明标准指数法则已建立','无需先用对数的端点结论。',
 proof('The two exponential endpoint limits',String.raw`Use the standard positive increasing exponential E, $E(x+y)=E(x)E(y)$, $e=E(1)>1$, AP and Bernoulli's inequality.`,String.raw`Show E(x)→+∞ as $x\to +\infty $ and E(x)→0 as $x\to -\infty $.`,[
 {title:'Obtain growth on integer steps',body:String.raw`$E(n)=e^n$=[1+(e−1)]ⁿ≥1+n(e−1). For any $H>0$ choose n with 1+n(e−1)>H. For all $x>n$, monotonicity gives $E(x)>E(n)>H$.`,why:'离散增长加单调性把所有足够远实输入一起控制。'},
 {title:'Reflect the growing tail',body:String.raw`$E(x)=1/E(-x)$. For $\varepsilon >0$, choose R so that t>R implies $E(t)>1/\varepsilon $. Then $x<-R$ implies $0<E(x)<\varepsilon $.`,why:'倒数法则将负尾衰减转成正尾增长。'}
 ],String.raw`The positive and negative tails have the stated distinct behaviours.`)),
 s('logarithm','Inverse order gives the logarithmic endpoints','阈值通过指数映回输入界','log 在零处只能从正域靠近。',
 proof('The two logarithmic endpoint limits',String.raw`Assume $\log :(0,\infty )\to \mathbb R$ is the established increasing inverse of the standard exponential E.`,String.raw`Show log $x\to +\infty $ as $x\to +\infty $ and log $x\to -\infty $ as $x\to 0^+$.`,[
 {title:'For large inputs',body:String.raw`Given $H>0$, choose $R=E(H)$. If $x>R$, monotonicity of the inverse gives $\log  x>H$.`,why:'把输出高度 H 通过已存在的指数换成合法正输入阈值。'},
 {title:'For small positive inputs',body:String.raw`Given $H>0$, choose $\delta =E(-H)>0$. If $0<x<\delta $, then $\log  x<-H$.`,why:'只在正输入内比较，零不是 log 的定义域成员。'}
 ],String.raw`These endpoint limits follow from the inverse order structure.`)),
 s('polynomials','The leading term governs infinite tails','次数奇偶决定负尾方向','常数多项式另行处理。',
 p(String.raw`对 p(x)=a_nxⁿ+⋯+a₀，$n\ge 1$、a_n≠0，p(x)/xⁿ→a_n（两尾均成立）。于是足够远时括号符号固定、绝对值至少 |a_n|/2，而 |x|ⁿ→+∞，故 |p(x)|→+∞。`),
 p(String.raw`正尾符号为 sign(a_n)，负尾还乘 (−1)ⁿ。若 n=0，函数为常数，不适用无穷增长结论；零多项式也不能假装有非零首项。`)),
 s('continuity-versus-boundary','Local continuity inside does not control omitted locations','先问有没有函数值，再问允许怎样接近','边界分析与延拓自然连接。',
 p(String.raw`log 在 $(0,\infty )$ 内处处连续，却不能在零补一个有限连续值。exp 在整个 R 连续，但正无穷与负无穷的行为截然不同。连续性只比较域内每个有限中心附近的值，不承诺所有边界都有有限目标。`),
 p(String.raw`这一章结束后，可把函数的知识分为域内连续结构与边界极限结构。后续紧集上的有界与极值定理会说明：当定义域连同边界都被紧性收齐，连续性才能进一步给出强的整体保证。`))
 ],takeaways:['端点连续性只检查定义域允许的方向。','开区间连续不自动保证能补成闭区间连续。','指数正尾增长与负尾衰减可由代数次序证明。','对数、非零多项式的边界方向与例外要明确。'],connections:[{id:'one-sided',reason:'有限端点采用合法单侧接近。'},{id:'removable',reason:'有限边界极限允许唯一连续补值。'},{id:'limits-at-infinity',reason:'正负尾部需要各自的输入阈值定义。'},{id:'weierstrass',reason:'紧集收齐边界后，连续性产生整体极值保证。'}]
}
];
