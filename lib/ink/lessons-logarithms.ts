import {type DeepLesson,section as s,p,m,callout,table,proof} from './lesson-types';

export const logarithmLessons:DeepLesson[]=[
{
 id:'log-definition',minutes:29,sourcePages:[91,91],sourceRefs:['Definition 9.8 and its following properties · printed p.91','Teaching expansion: inverse identities, order/sign structure and explicit end-limit thresholds'],
 lead:"已知总倍率，反问需要多少增长参数，就是对数的入口。对数把乘出来的结果拉回可相加的尺度。",
 sections:[
 s('definition','The logarithm is the inverse of exp on the positive reals','每个正数恰有一个指数原像','零与负数不在实对数定义域。',
 {"type":"p","text":"若某确定的连续增长模型要把数量变为原来的两倍，就要解 exp(x)=2。答案先由指数函数对正数的双射性保证，不必提前知道一个小数近似。"},
        {"type":"p","text":"log 是 exp 的逆函数，domain 为正实数。零与负数不在这份实对数定义域；数值求近似是另一层任务，不决定精确对象是否存在。"},
        callout('Natural logarithm',String.raw`Since $\exp:\mathbb R\to(0,\infty)$ is bijective, define $\log:(0,\infty)\to\mathbb R$ by $\log=\exp^{-1}$. Equivalently, for $x>0$, $\log x$ is the unique real $t$ for which $\exp(t)=x$.`),
 p(String.raw`本课程的 log 指自然对数，也常记作 ln。它的值可以为负、零或正；需要为正的是输入，而不是输出。`)),
 s('identities','Inverse identities have different input domains','两个复合都恢复输入','检查当前输入属于哪边。',
 m(String.raw`\log(\exp t)=t\quad(t\in\mathbb R),\qquad \exp(\log x)=x\quad(x>0).`),
 p(String.raw`第一式接受任意实数 t，因为 exp 的输出自动为正；第二式必须要求 x>0，否则 log x 在这一实函数体系里没有定义。逆关系不能被用来消去一个本来就非法的表达式。`),
 table(['Value or interval','Logarithm information'],[[String.raw`$x=1$`,String.raw`$\log1=0$`],[String.raw`$x=e=\exp1$`,String.raw`$\log e=1$`],[String.raw`$0<x<1$`,String.raw`$\log x<0$`],[String.raw`$x>1$`,String.raw`$\log x>0$`]])),
 s('regularity','The inverse is continuous and strictly increasing','区间条件与连续性已经具备','不要把任意双射的逆都当连续。',
 proof('Order and continuity of log',String.raw`Exp is a continuous strictly increasing bijection from the interval $\mathbb R$ to $(0,\infty)$.`,String.raw`Show log is strictly increasing and continuous on $(0,\infty)$.`,[
 {title:'Transfer strict order through the inverse',body:String.raw`If $0<u<v$ but $\log u\ge\log v$, strict increase of exp would give $u=\exp(\log u)\ge\exp(\log v)=v$, a contradiction. Thus $\log u<\log v$.`,why:'逆变换保序来自原函数严格递增，而不是单凭存在逆映射。'},
 {title:'Apply the continuous inverse theorem on intervals',body:String.raw`The continuous inverse theorem applies to exp on the interval $\mathbb R$. Its image is $(0,\infty)$, so the inverse is continuous at every positive input.`,why:'像的实际范围已证明，区间上的单调连续性满足定理全部前提。'}
 ],String.raw`Log is a continuous strictly increasing bijection from (0,∞) onto R.`)),
 s('endpoints','Input approaching zero corresponds to an unbounded negative output','零处没有函数值','两个无界极限都可直接写阈值证明。',
 proof('The two end limits of log',String.raw`Use the increasing inverse relation between exp and log.`,String.raw`Prove $\log x\to-\infty$ as $x\to0^+$ and $\log x\to+\infty$ as $x\to+\infty$.`,[
 {title:'Approach zero from within the domain',body:String.raw`Given $H>0$, choose $\delta=\exp(-H)>0$. If $0<x<\delta$, then $\log x<\log(\exp(-H))=-H$.`,why:'负阈值转成一个实际正输入邻域，不能从定义域外逼近零。'},
 {title:'Go to positive infinity',body:String.raw`Given $H>0$, choose $R=\exp(H)>0$. If $x>R$, then $\log x>\log(\exp H)=H$.`,why:'每个输出高度都对应一个有限输入阈值，不只是数值上看起来增长。'}
 ],String.raw`Both end limits follow with their stated directions.`)),
 s('interpretation','Log measures additive input behind multiplicative scale','变化量与倍数的对应','具体法则仍需从指数代数推出。',
 p(String.raw`若 $x=\exp(t)$，log x 就把输出尺度送回输入 t。两个正输出相乘对应指数输入相加，因而预期 log 会把乘法变成加法；下一篇会正式证明，避免仅凭直觉把规则套到加法。`),
 p(String.raw`例如 $\log(e^3)=3$，这里 $e^3=\exp3$ 的整数指数一致性已建立。若输出介于一与 e 之间，严格保序给其 log 介于零与一之间，不需要近似计算。`)),
 s('boundary','A logarithm can be negative without its input being negative','区分 log(−x) 与 −log(x)','实数环境中的定义域必须保留。',
 p(String.raw`$\log(1/2)$ 有定义且为负，但 $\log(-1/2)$ 不属于本课程的实对数。对 $x>0$，$-\log x$ 总有意义，之后会证明它等于 $\log(1/x)$，并不等于 $\log(-x)$。`),
 p(String.raw`$\log x\to-\infty$ 也不意味着可以定义 $\log0=-\infty$ 作为同一个实值函数的普通值。这里的 log 只把正实数送到有限实数，远端极限表达另一个命题。`))
 ],takeaways:['log 是 exp 的逆，定义域恰为正实数。','两个逆恒等式的输入条件不同。','连续严格递增来自区间上的连续逆函数定理。','零右侧的 log 趋负无穷，但零不是定义域成员。'],connections:[{id:'exp-bijection',reason:'每个正输出存在唯一原像才可定义 log。'},{id:'continuous-inverse',reason:'给出 log 的连续性，而非对任意逆映射的猜测。'},{id:'log-laws',reason:'指数把加法转乘法，逆变换将把乘法转加法。'}]
},
{
 id:'log-laws',minutes:31,sourcePages:[91,91],sourceRefs:['Corollary 9.9 · printed p.91','Correction: log(x^q)=q log x requires x>0, not arbitrary real x','Teaching expansion: product/quotient identities, rational-root proof and change-of-base conditions'],
 lead:"从1涨到2，与从1000涨到2000，为什么在某种尺度上是同样长的一步？对数保留的是倍率，不是表面上的增量。",
 sections:[
 {
  "id": "statement",
  "title": "Two doublings, the same logarithmic distance",
  "zh": "绝对差距不同，相对变化却相同",
  "summary": "先认清乘法结构，再理解为什么对数把它写成加法。",
  "blocks": [
    {
      "type": "p",
      "text": "只把这些数当作两个正量的理想记录：1到2增加1，1000到2000增加1000，绝对增量相差很大；但两者都变成原来的2倍。若我们希望“相同倍率”对应“相同距离”，普通相减就不合适，对数差却恰好做到："
    },
    {
      "type": "math",
      "tex": "\\log2-\\log1=\\log2,\\qquad\\log2000-\\log1000=\\log2."
    },
    {
      "type": "p",
      "text": "连续翻倍两次，总倍率是2×2=4；在对数尺度上，两段变化便相加成log2+log2=log4。对数不是把数字装饰得更复杂，而是换一种坐标，让原本相乘的变化能按距离相加。"
    },
    {
      "type": "callout",
      "title": "Logarithm laws",
      "text": "For $x,y>0$, $\\log(xy)=\\log x+\\log y$ and $\\log(x/y)=\\log x-\\log y$. In particular $\\log(1/x)=-\\log x$. For $x>0$ and $q\\in\\mathbb Q$, the elementary rational power satisfies $\\log(x^q)=q\\log x$.",
      "tone": "insight"
    },
    {
      "type": "p",
      "text": "这份结构来自exp(u+v)=exp(u)exp(v)以及指数函数的单射性。所有对数输入须为正。它处理的是乘积，绝不能顺手把log(x+y)拆成log x+log y：取x=y=1，前者为log2>0，后者却为0。下面从指数函数出发，证明这份尺度转换确实成立。"
    }
  ]
},
 {
  "id": "product-proof",
  "title": "Apply exp to the proposed sum and use uniqueness",
  "zh": "逆函数给出唯一原像",
  "summary": "不用先假定目标等式。",
  "blocks": [
    {
      "type": "p",
      "text": "开头两次翻倍的例子，先提出了我们想要的性质。证明不能只靠这个例子：把任意正数x、y写成各自指数参数，再验证参数相加后的输出正好是xy，才能获得一般法则。"
    },
    {
      "type": "proof",
      "title": "Product and quotient laws",
      "given": "Let $x,y>0$, and put $u=\\log x$, $v=\\log y$.",
      "goal": "Prove the product and quotient formulas.",
      "steps": [
        {
          "title": "Check the product candidate",
          "body": "The exponential law gives $\\exp(u+v)=\\exp(u)\\exp(v)=xy$. Since $xy>0$, its unique exponential preimage is $\\log(xy)$, so $\\log(xy)=u+v$.",
          "why": "候选输入产生正确输出，逆函数唯一性才把候选确认为目标。"
        },
        {
          "title": "Check the quotient candidate",
          "body": "By the reciprocal law, $\\exp(u-v)=\\exp(u)/\\exp(v)=x/y>0$. Thus $\\log(x/y)=u-v$. Taking $x=1$ gives $\\log(1/y)=-\\log y$.",
          "why": "除法合法来自正的 y，负号对应的是正输入的倒数。"
        }
      ],
      "conclusion": "The laws hold for every pair of positive inputs."
    }
  ]
},
 s('rational-powers','Rational powers agree through positive-root uniqueness','整数规则先建立，根式再进入','避免先用尚未定义的一般实幂。',
 proof('The rational-power logarithm law',String.raw`Let $x>0$ and $q=p/r$, where $p\in\mathbb Z$ and $r\in\mathbb N$. Let $v=x^{p/r}>0$ denote the positive rth root of $x^p$.`,String.raw`Show $\log v=(p/r)\log x$.`,[
 {title:'Establish the integer rule',body:String.raw`Repeated application of the product law gives $\log(x^p)=p\log x$ for positive integers p. The case zero uses $\log1=0$, and negative integers use the reciprocal law.`,why:'先有有限乘法，再有整数指数；不依赖任意实指数。'},
 {title:'Use the defining root identity',body:String.raw`Since $v^r=x^p$ and both bases are positive, the integer rule gives $r\log v=\log(v^r)=\log(x^p)=p\log x$.`,why:'正根存在且唯一由前面整数根理论保证。'},
 {title:'Divide by the positive integer denominator',body:String.raw`Dividing by $r>0$ gives $\log(x^{p/r})=(p/r)\log x$.`,why:'同一个正根对象给结论，不依赖分数表示的任意选择。'}
 ],String.raw`The rational-power law is established before defining arbitrary real powers.`)),
 s('failures','A sum inside log does not split into a sum of logs','输入代数规则不能混淆','简单合法正数就能反驳错误公式。',
 p(String.raw`取 x=y=1，则 $\log(x+y)=\log2>0$，而 $\log x+\log y=0$。因此一般没有 $\log(x+y)=\log x+\log y$。乘积法则不能改成加法法则。`),
 p(String.raw`同样，$\log(x-y)$ 若 x≤y 就可能非法；即使 x>y>0，它也一般不等于 $\log x-\log y$，后者对应的是 $\log(x/y)$。`)),
 s('base','Other logarithm bases require a positive base different from one','自然对数是统一坐标','换底时不能除以零。',
 m(String.raw`\log_b x:=\frac{\log x}{\log b},\qquad x>0,\quad b>0,\quad b\ne1.`),
 p(String.raw`这些条件让分子有定义，并保证 $\log b\ne0$。当 b>1 时新对数递增，0<b<1 时递减，因为分母符号不同。下一篇实数幂定义后，可验证它正是 $t\mapsto b^t$ 的逆。`),
 p(String.raw`例如 $\log_b b=1$、$\log_b1=0$。b=1 时所有幂恒一，没有反向唯一性；不是换一个公式就能修复的普通边界。`)),
 s('real-extension','A general real exponent becomes legitimate only after its definition','从有理指数到实指数需要构造','不能只说稠密就自动延伸等式。',
 p(String.raw`一般正底数实幂将定义为 $x^a=\exp(a\log x)$。定义后，逆恒等式立即给 $\log(x^a)=a\log x$，对每个实数 a 都成立。这里是用已构造函数建立新对象，再验证相容性。`),
 p(String.raw`若改走有理数逼近路线，则还需证明极限存在且不依赖所选有理数列。仅凭“有理数稠密”并不足以给任意函数一个连续扩张；exp/log 的连续性会承担这部分工作。`))
 ],takeaways:['对数乘除规则要求各输入为正。','通过 exp 的加法法则与原像唯一性证明规则。','有理指数先用整数乘法和正根建立。','换底需要正底数且不等于一，log 不对加法分配。'],connections:[{id:'exp-laws',reason:'指数加法与倒数法则通过取逆转成对数规则。'},{id:'inverse-elementary',reason:'正整数根的存在与唯一支撑有理幂论证。'},{id:'real-powers',reason:'一般实指数由 exp(a log x) 定义后获得同一法则。'}]
},
{
 id:'growth-hierarchy',minutes:33,sourcePages:[91,92],sourceRefs:['Theorem 9.10 and Remark 9.11 · printed pp.91–92','Teaching expansion: full binomial lower-bound argument, order of the two limits and a derivative-free logarithm comparison'],
 lead:"一个模型起初领先近百倍，后来却被远远甩开。比较增长时，“现在谁大”为什么可能完全掩盖“最终谁更快”？",
 sections:[
 {
  "id": "statement",
  "title": "A huge head start can disappear",
  "zh": "起点优势，与最终增长阶数是两回事",
  "summary": "先让数据制造疑问，再用比值极限回答。",
  "blocks": [
    {
      "type": "p",
      "text": "只比较两个给定的数学模型A(t)=1000t²与B(t)=2ᵗ，不把它们当成现实预测。在t=10时，A=100000，B=1024；到t=30时，A=900000，B=1073741824。千倍系数曾让平方模型大幅领先，却没能保住优势。"
    },
    {
      "type": "table",
      "headers": [
        "t",
        "1000t²",
        "2ᵗ"
      ],
      "rows": [
        [
          "10",
          "100000",
          "1024"
        ],
        [
          "30",
          "900000",
          "1073741824"
        ]
      ]
    },
    {
      "type": "p",
      "text": "但两个时间点只说明发生过反超，还没有证明以后始终领先，更没有证明优势会无限拉大。要回答长期关系，应追问比值A(t)/B(t)是否趋零：它衡量的是前者占后者多少，而非两者都在增加这个表面事实。"
    },
    {
      "type": "callout",
      "title": "Growth hierarchy in the lecture",
      "text": "For each fixed positive integer $n$, $\\lim_{x\\to+\\infty}\\exp(x)/x^n=+\\infty$ and $\\lim_{x\\to+\\infty}\\log x/x^n=0$.",
      "tone": "insight"
    },
    {
      "type": "p",
      "text": "定理先比较exp(x)与固定整数次幂。因为2ᵗ=exp(t log2)，换元x=t log2后，就能得到1000t²/2ᵗ→0。固定系数可追踪，固定幂次可选择；若让幂次也随变量改变，就已不是定理原来的保证。接下来用一个有限二项式项建立这种长期支配关系。"
    }
  ]
},
 s('binomial','A single finite binomial term gives a polynomial lower bound','先固定 x 与整数 k，再令逼近长度趋无穷','不能把两个极限顺序交换掉。',
 proof('A polynomial lower bound for exp',String.raw`Fix $x>0$ and an integer $k\ge1$. Let $m\ge k$.`,String.raw`Show $\exp(x)\ge x^k/k!$.`,[
 {title:'Retain one nonnegative term',body:String.raw`The finite binomial expansion gives $(1+x/m)^m=\sum_{j=0}^{m}\binom mj(x/m)^j\ge\binom mk x^k/m^k$.`,why:'x 为正使所有展开项非负，丢掉其他项得到下界。'},
 {title:'Compute the selected coefficient limit',body:String.raw`Since k is fixed, $\binom mk/m^k=(1/k!)\prod_{i=0}^{k-1}(1-i/m)\to1/k!$.`,why:'这是固定 k 个因子的有限乘积极限，不是因子数量同时增长的乘积。'},
 {title:'Use the approximant definition',body:String.raw`Letting $m\to\infty$ with x and k fixed gives $\exp(x)\ge x^k/k!$.`,why:'先取得一个对每个正 x 成立的函数下界，之后才能研究 x 趋无穷。'}
 ],String.raw`The bound holds for every x>0 and every fixed positive integer k.`)),
 s('exponential','One extra polynomial degree forces the ratio to infinity','选 k=n+1 留出增长余量','非严格下界已经足够。',
 proof('Exp dominates every fixed positive integer power',String.raw`Fix $n\in\mathbb N$ and use the lower bound with $k=n+1$.`,String.raw`Prove $\exp(x)/x^n\to+\infty$ as $x\to+\infty$.`,[
 {title:'Divide by a positive power',body:String.raw`For $x>0$, $\exp(x)/x^n\ge x/(n+1)!$.`,why:'选择多一阶，约去 xⁿ 后仍保留一个无界因子。'},
 {title:'Check an arbitrary output height',body:String.raw`Given $H>0$, choose $R=(n+1)!(H+1)$. Whenever $x>R$, the ratio is at least $x/(n+1)!>H$.`,why:'下界给完整晚尾部阈值，不只是某些很大的输入。'}
 ],String.raw`Therefore $\exp(x)/x^n\to+\infty$.`)),
 s('logarithm','An inverse substitution turns the log ratio into exponential domination','令 t=log x 并验证 t 趋无穷','分母的整数幂用已证指数法则。',
 proof('Log is negligible relative to every fixed positive integer power',String.raw`Fix $n\in\mathbb N$ and let $x\to+\infty$. Put $t=\log x$, so $t\to+\infty$ and $x=\exp t$.`,String.raw`Show $\log x/x^n\to0$.`,[
 {title:'Rewrite with a valid inverse identity',body:String.raw`The integer exponential law gives $x^n=(\exp t)^n=\exp(nt)$, so $\log x/x^n=t/\exp(nt)$.`,why:'变量替换的方向和目标域都已明确，不能只把符号换名字。'},
 {title:'Use a quadratic lower bound',body:String.raw`For $t>0$, the preceding bound with input nt and k=2 gives $\exp(nt)\ge(nt)^2/2$. Thus $0\le t/\exp(nt)\le2/(n^2t)\to0$.`,why:'固定正整数 n 保证 nt 为正且趋无穷，右侧可直接夹逼到零。'}
 ],String.raw`Hence $\log x/x^n\to0$ as x tends to positive infinity.`)),
 s('direction','Changing the endpoint changes the claim','零附近与无穷远不是同一个问题','粗略快慢口号不能替代定义。',
 p(String.raw`$\log x$ 虽然相对 xⁿ 趋零，它本身仍趋正无穷，不能把比值零读成分子趋零。类似地，两个函数都无界也不妨碍其中一个相对另一个可忽略。`),
 p(String.raw`当 $x\to0^+$，$\exp(x)\to1$，所以 $\exp(x)/x^n\to+\infty$；而 $\log x/x^n\to-\infty$，例如最终 $\log x<-1$，比值不超过 $-1/x^n$。同一个比值表达式在不同方向有不同信息。`)),
 {
  "id": "scale",
  "title": "Fixed constants can be tracked without changing the main order",
  "zh": "明确参数固定与正性",
  "summary": "更广的实幂版本需要对应定义。",
  "blocks": [
    {
      "type": "p",
      "text": "因此，开头那1000不是被“忽略”了，而是作为固定常数乘在一个趋零比值前，仍然趋零。渐近结论给出足够远处的保证，却不直接告诉你具体从哪一步起反超；后一个问题还需要单独估计。"
    },
    {
      "type": "p",
      "text": "若 c>0 固定，令 t=cx，则 $\\exp(cx)/x^n=c^n\\exp(t)/t^n\\to+\\infty$。若分母改为固定正倍数 Cxⁿ，仍只差一个固定系数。"
    },
    {
      "type": "p",
      "text": "但若 c=0，分子恒一；若 c<0，分子趋零。方向不应被“指数都最快”掩盖。讲义这里证明的是固定正整数次幂；需要实次数时，可在实幂定义后选更高整数幂并补上比较，而不是直接把参数条件擦掉。"
    }
  ]
}
 ],takeaways:['增长比较是固定参数下的比值极限。','有限二项式保留一项，先建立 exp(x)≥xᵏ/k!。','多选一阶使指数与多项式之比无界。','log 替换成逆变量后，用二次指数下界夹逼即可。'],connections:[{id:'exp-definition',reason:'二项式有限下界通过逼近列定义传给 exp。'},{id:'log-definition',reason:'t=log x 的逆恒等式与远端行为使换元合法。'},{id:'order-limits',reason:'精确下界、正分母与夹逼建立两种不同的比值极限。'}]
},
{
 id:'real-powers',minutes:37,sourcePages:[93,93],sourceRefs:['Section 9.0.1 · printed p.93','Teaching expansion: rational consistency, complete positive-base laws, monotonicity and continuity','Boundary clarification: zero-power conventions and odd-denominator negative-base powers do not create a continuous all-real exponent extension'],
 lead:"2的√2次方是什么意思？你不能执行“把2乘自己√2次”。从整数走到实数指数，需要定义一个兼容旧规则、又能连续变化的新对象。",
 sections:[
 {
  "id": "definition",
  "title": "What could multiplying a number an irrational number of times mean?",
  "zh": "有理次幂已有根，实数次幂还要一座桥",
  "summary": "用对数把底数变成参数，再由指数函数把参数送回倍率。",
  "blocks": [
    {
      "type": "p",
      "text": "2³能解释为三次相乘，2¹⁄²能由正平方根定义；指数换成√2，就没有相应次数的有限乘法。所需的新定义不是含糊地“乘一点多次”，而是借助已经建立的exp与log："
    },
    {
      "type": "math",
      "tex": "x^a:=\\exp(a\\log x)\\qquad(x>0,\\ a\\in\\mathbb R)."
    },
    {
      "type": "p",
      "text": "这让指数a先成为可以乘在log x上的实参数，再转回一个正倍率。定义之后还必须证明：对有理a，它与旧有根式一致；熟悉的指数法则也确实保留。正底数是这套统一定义的边界，零与负底数不能未经检查一起带进来。"
    },
    {
      "type": "callout",
      "title": "Positive-base real powers",
      "text": "For $x>0$ and $a\\in\\mathbb R$, define $x^a:=\\exp(a\\log x)$. This is a strictly positive real number. In particular $x^0=1$, $x^1=x$, and $1^a=1$.",
      "tone": "insight"
    }
  ]
},
 s('agreement','The definition recovers elementary rational powers','正根唯一性连接旧对象与新对象','一般定义必须证明与已知记号相容。',
 proof('Agreement with integer and rational powers',String.raw`Let $x>0$, $a=p/q$ with $p\in\mathbb Z$ and $q\in\mathbb N$. Put $v=\exp((p/q)\log x)>0$.`,String.raw`Show v equals the elementary positive qth root of $x^p$.`,[
 {title:'Raise the new value to an integer power',body:String.raw`By the integer exponential law, $v^q=\exp(p\log x)=(\exp(\log x))^p=x^p$, where the last power is the elementary integer power, including negative p by reciprocals.`,why:'只使用已经建立的整数指数规则，而非先调用一般实幂法则。'},
 {title:'Use uniqueness of the positive root',body:String.raw`There is exactly one positive qth root of the positive number $x^p$. Since v is positive and has the required qth power, it is that root.`,why:'同一旧对象的唯一性也保证不同分数表示给同一个值。'}
 ],String.raw`The new definition agrees with all elementary rational powers.`)),
 s('laws','All familiar exponent laws hold for positive bases','把规则送进加法坐标即可核对','这里的底数条件是共同前提。',
 proof('Positive-base exponent laws',String.raw`Let $x,y>0$ and $a,b\in\mathbb R$. Use the real-power definition, exponential addition and logarithm product laws.`,String.raw`Establish multiplication, quotient and iterated-power identities.`,[
 {title:'Combine exponents on one base',body:String.raw`$x^{a+b}=\exp((a+b)\log x)=\exp(a\log x)\exp(b\log x)=x^ax^b$. Thus $x^{-a}=1/x^a$ and $x^{a-b}=x^a/x^b$.`,why:'所有幂值严格正，取倒数没有零分母。'},
 {title:'Combine positive bases at one exponent',body:String.raw`$(xy)^a=\exp(a\log(xy))=\exp(a\log x+a\log y)=x^ay^a$. Similarly $(x/y)^a=x^a/y^a$.`,why:'对数乘除法则的正底数条件在这里得到满足。'},
 {title:'Check an iterated power',body:String.raw`Since $x^a>0$, $\log(x^a)=\log(\exp(a\log x))=a\log x$. Hence $(x^a)^b=\exp(b\log(x^a))=\exp(ab\log x)=x^{ab}$.`,why:'内层幂为正才允许对它再取 log，这也是负底数不能照搬规则的关键。'}
 ],String.raw`The positive-base laws are valid for arbitrary real exponents.`)),
 s('order-continuity','Monotonicity depends on which quantity varies','固定底数与固定指数是两个不同函数','连续性来自 exp 与 log 的复合。',
 table(['Fixed data','Variable behaviour'],[[String.raw`$x>1$`,String.raw`$a\mapsto x^a$ is strictly increasing; limits are $0$ and $+\infty$ at $-\infty$ and $+\infty$`],[String.raw`$0<x<1$`,String.raw`$a\mapsto x^a$ is strictly decreasing; the two end limits are reversed`],[String.raw`$x=1$`,String.raw`$x^a=1$ for every real a`],[String.raw`$a>0$`,String.raw`$x\mapsto x^a$ is strictly increasing on $(0,\infty)$`],[String.raw`$a<0$`,String.raw`$x\mapsto x^a$ is strictly decreasing on $(0,\infty)$`]]),
 p(String.raw`固定底数时，方向由 log x 的符号决定；固定指数时，由乘数 a 的符号决定。a=0 时是常函数一。两类次序都来自 log 与 exp 的严格递增，不能混成“幂总是递增”。`),
 p(String.raw`更一般，若 $x_n\to x>0$ 且 $a_n\to a$，则最终底数为正，$\log x_n\to\log x$，$a_n\log x_n\to a\log x$，最后 $x_n^{a_n}\to x^a$。这证明在正底数域上的联合连续性，也保证有理指数逼近与本定义一致。`)),
 s('zero','Zero bases require a separate definition and boundary check','正指数可连续延拓为零','其余情形不属于同一默认定义。',
 p(String.raw`若 a>0 固定，$x\to0^+$ 时 $\log x\to-\infty$，所以 $x^a=\exp(a\log x)\to0$。因此定义 $0^a=0$ 能连续延拓这个固定正指数函数。`),
 p(String.raw`a<0 时同一右极限为正无穷，不能赋予有限的 $0^a$ 并保持连续。$0^0$ 在本课程的实幂函数中不定义；某些离散计数或空乘积情境会另设约定，不能将别处的约定自动代入当前分析问题。`),
 p(String.raw`当底数与指数同时趋边界 $(0,0)$，不同路径也可能产生不同目标：$x_n=\exp(-n)$，取 $a_n=1/n$ 得 $x_n^{a_n}=\exp(-1)$；取 $a_n=1/n^2$ 则得 $x_n^{a_n}\to1$。不能把正域内连续性无条件延伸到这个边界。`)),
 s('negative','Negative bases do not admit the same continuous real-exponent system','部分有理指数可定义，但法则需要重查','限制不是因为某个特定算式不好看。',
 p(String.raw`若底数 $-b<0$、b>0，先把有理指数 p/q 约到最简，q 为奇数时可定义 $(-b)^{p/q}=(-1)^p b^{p/q}$；q 为偶数时没有相应实根。必须约分：2/6=1/3，所以 $(-8)^{2/6}=-2$，不能先平方再开正六次根得到另一个值。`),
 p(String.raw`这些部分定义也不保留全部正底数法则：$((-1)^2)^{1/2}=1$，而 $(-1)^{2\cdot(1/2)}=-1$。两个表达式各自有定义，但迭代幂法则已失败。`),
 p(String.raw`更深的障碍是连续性。给任意实数 a，取奇数 $q_n=2n+1$ 与偶数 $p_n=2\lfloor q_na/2\rfloor$。两列 $p_n/q_n$ 与 $(p_n+1)/q_n$ 都趋 a，约分后分母仍为奇数、分子奇偶不变；对应负底数幂分别趋 $b^a$ 与 $-b^a$。两个目标不同，故不存在一个对全部实指数连续、且同时保留这些有理幂值的延拓。`))
 ],takeaways:['正底数实幂由 exp(a log x) 统一定义。','与旧有理幂的一致性依赖正根唯一性。','指数法则在正底数域完整成立，次序方向取决于固定参数的符号。','零与负底数需另分支处理，不能无条件继承正底数规则。'],connections:[{id:'log-laws',reason:'乘除与有理幂的对数规则支撑一致性和代数。'},{id:'exp-laws',reason:'加法坐标中的运算转回幂的乘法。'},{id:'sequence-powers',reason:'正底数域的联合连续性完成此前数列幂极限的依赖。'}]
}
];
