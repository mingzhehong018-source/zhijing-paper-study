import {type DeepLesson,section as s,p,m,callout,table,proof} from './lesson-types';
export const monotoneFunctionLessons:DeepLesson[]=[
{
 id:'monotonicity',minutes:25,sourcePages:[65,65],sourceRefs:['Definition 6.10 · printed p.65','Teaching expansion: strictness, arbitrary domains, inversion and composition directions'],
 lead:"输入增加时，输出始终沿同一方向比较，才是单调。几段上升的观察不能代替覆盖全部输入对的保证。",
 sections:[
 s('definitions','Compare every ordered pair in the actual domain','函数域可以不是区间','increasing 在讲义中通常允许相等。',
 {"type":"p","text":"设想收费随着使用时长不减少，允许某些时段收费保持不变，这叫非递减；若时长只要增加收费就严格增加，则是更强的规则。"},
        {"type":"p","text":"monotone 比较 domain 内任意 x<y 的 f(x)、f(y)。先区分 strict 与 nonstrict，再看这种全局次序如何限制极限与不连续的形态。"},
        callout('Monotone functions',String.raw`For $f:A\to \mathbb R$, nondecreasing means x,y∈A and $x<y$ imply $f(x)\le f(y)$; strictly increasing replaces ≤ by <. Nonincreasing and strictly decreasing reverse the output inequalities. Monotone means one of the nonstrict directions.`),
 p(String.raw`常数函数既非递减又非递增；当定义域有至少两个点时，它不是严格单调。函数正负属于输出位置，单调属于输出随输入的次序变化，二者不同。`)),
 s('examples','Sign and monotonicity are independent','负值函数也能递增','正值函数也能递减。',
 table(['Function and domain','Behaviour','Why'],[['x−100 on R','Strictly increasing','Output difference equals input difference'],['1/x on (0,∞)','Strictly decreasing','Positive reciprocal reverses order'],['x² on R','Not monotone','Decreases left of zero, increases right'],['x² on [0,∞)','Strictly increasing','(y−x)(y+x)>0 for 0≤x<y']]),
 p(String.raw`限制定义域可以改变单调性。说“平方函数递增”若没有写域，便遗漏了实数负半轴；建立平方根时正是利用非负分支。`)),
 s('injectivity','Strict monotonicity prevents repeated values','任意不同输入总有一个在前','非严格性允许平台。',
 proof('Strictly monotone functions are injective',String.raw`Let $f:A\to \mathbb R$ be strictly increasing or strictly decreasing.`,String.raw`Show f is injective.`,[
 {title:'Order two distinct inputs',body:String.raw`If $x\ne y$, total order gives $x<y$ or y<x. In the increasing case this gives $f(x)<f(y)$ or $f(y)$<$f(x)$.`,why:'严格比较直接排除输出相等。'},
 {title:'Cover the decreasing direction',body:String.raw`For a strictly decreasing function the inequalities reverse, but the outputs are still unequal.`,why:'不论方向，关键是严格性保留了差异。'}
 ],String.raw`Thus equal outputs force equal inputs.`),
 p(String.raw`单射不一定单调：在域 {0,1,2} 上依次输出 0、2、1，就没有碰撞却不保持一个方向。连续区间上的单射有更强结构，但不能省掉这些附加条件。`)),
 s('continuity','Monotonicity does not eliminate jumps','有序不等于每一步都填满中间值','连续性是另一项前提。',
 p(String.raw`阶梯函数 $f(x)=0$ 对 x<0、$f(x)=1$ 对 x≥0 非递减却在零跳跃。严格递增也可不连续：$f(x)=x$ 对 x<0、$f(x)=x$+1 对 x≥0，跨过一段输出值。`),
 p(String.raw`因此严格单调只保证逆在实际像上有定义，不保证像是一段完整区间。连续性配合区间域才会通过介值定理填满像的中间位置。`)),
 s('operations','Composition directions follow a two-step order check','两次反转恢复原顺序','乘积没有同样无条件规则。',
 p(String.raw`两次递增复合仍递增；递增与递减复合为递减；两次递减复合恢复递增，前提是复合域合法。严格结论需要相关步骤都保留严格比较。`),
 p(String.raw`两个递增函数的和仍递增，但乘积未必：$f(x)$=$g(x)$=x 在 R 上都严格递增，乘积 $x^2$ 却不单调。若还要求两函数非负，才可把乘积差按保序因子比较。`)),
 s('bounds','Monotone order gives endpoint and one-sided control','全局方向压缩了局部可能性','后续确界证明借此产生侧极限。',
 p(String.raw`非递减函数在 [a,b] 上满足 $f(a)\le f(x)\le f(b)$，因此有界且端点取极值，不需要连续性。内部 c 左侧值有上界 $f(c)$，右侧值有下界 $f(c)$，可进一步取上、下确界来构造有限侧极限。`),
 p(String.raw`无界或开区间端点则可能出现无穷行为，例如 1/x 在 $(0,1)$ 严格递减，零端点附近无界。讨论侧极限时必须区分内部点与遗漏端点。`))
 ],takeaways:['单调比较任意有序输入，严格性排除重复输出。','输出正负与单调方向无关。','严格单调不自动连续，也不自动填满像区间。','乘积方向需附加符号条件，不能照搬加法与复合规则。'],connections:[{id:'injectivity',reason:'严格次序给出单射性。'},{id:'monotone-jumps',reason:'一侧值域确界产生有限侧极限。'},{id:'continuous-inverse',reason:'连续与严格单调共同支撑区间上的连续逆。'}]
},
{
 id:'monotone-jumps',minutes:31,sourcePages:[65,66],sourceRefs:['Theorem 6.11 · printed pp.65–66','Corrections: use f(x)≤left supremum in the left-limit proof; compare side limits with f(c), not a free f(x)','Teaching expansion: interior qualification and endpoint one-sided mismatch'],
 lead:"一条收费规则从不降价，却仍可能突然涨一档。单调没有保证连续，那它究竟替我们排除了什么混乱？",
 sections:[
 {
  "id": "statement",
  "title": "Order allows jumps but rules out wild oscillation",
  "zh": "只往一个方向，不等于没有断层",
  "summary": "两侧的次序会各自锁定一个有限目标。",
  "blocks": [
    {
      "type": "p",
      "text": "阶梯收费在门槛处向上跳，完全可以非递减。与cos(1/x)那样的来回振荡不同，单调规则不允许更晚的输入又退回更低输出；左侧所有值都受右侧值限制，左右便各自积累出一个确定边缘。"
    },
    {
      "type": "math",
      "tex": "L_-\\le f(c)\\le L_+\\qquad\\text{for a nondecreasing }f\\text{ at an interior point }c."
    },
    {
      "type": "p",
      "text": "在闭区间内点，两侧目标都是有限的：左边由上确界描述，右边由下确界描述。二者相等时中心也被夹成同一个值；不等时就留下有限跳跃。下面证明这些边缘确是单侧极限，而不只给它们取一个名字。"
    },
    {
      "type": "callout",
      "title": "Monotone discontinuity theorem",
      "text": "If f:[a,b]→R is monotone and a<c<b, both one-sided finite limits exist at c. For nondecreasing f, $L_-\\le f(c)\\le L_+$. Hence any discontinuity at an interior point is a finite jump.",
      "tone": "insight"
    }
  ]
},
 s('left-proof','The left limit is a supremum of left-side values','逼近一个见证，单调性控制后面整段','上界应是 L₋，不只是 f(c)。',
 proof('Construct the finite left limit',String.raw`Assume f is nondecreasing on [a,b] and a<c<b. Set $S=\{f(x):a\le x<c\}$.`,String.raw`Show $\lim_{x\to c^-}f(x)=L_-=\sup S$.`,[
 {title:'Verify existence of the supremum',body:String.raw`S is nonempty because a<c, and every value in S is at most $f(c)$. Completeness gives finite $L_-\le f(c)$.`,why:'非空与有限上界都验证后，才可以调用确界公理。'},
 {title:'Choose a near-supremum value',body:String.raw`Given $\varepsilon >0$, choose y∈[a,c) with $L_--\varepsilon <f(y)\le L_-$, and let $\delta =c-y>0$.`,why:'确界逼近给的是一个实际函数值及其输入。'},
 {title:'Control all later inputs before c',body:String.raw`If $c-\delta <x<c$, then y<x<c, so $L_--\varepsilon <f(y)\le f(x)\le L_-$. Therefore $|f(x)-L_-|<\varepsilon $.`,why:'f(x) 本身在左值域中，所以确实不超过 L₋，而非只知道不超过 f(c)。'}
 ],String.raw`The finite left limit exists and equals L₋.`)),
 s('right-proof','The right limit is the matching infimum','顺序反向处理右侧','单调性把一个接近下界的值推到更近中心处。',
 proof('Construct the finite right limit',String.raw`Set $T=\{f(x):c<x\le b\}$ for the same nondecreasing f.`,String.raw`Show $\lim_{x\to c^+}f(x)=L_+=\inf T$.`,[
 {title:'Verify the lower bound',body:String.raw`T is nonempty and bounded below by $f(c)$, hence finite $L_+=\inf  T$ exists with $f(c)\le L_+$.`,why:'右侧使用下确界，不能与左侧上确界机械写成同一个方向。'},
 {title:'Choose an almost-minimal right value',body:String.raw`For $\varepsilon >0$ choose $z\in (c,b]$ with $L_+\le f(z)<L_++\varepsilon $ and set $\delta =z-c$.`,why:'下确界逼近给一个可用于右侧窗口的输入位置。'},
 {title:'Control every closer right input',body:String.raw`For $c<x<c+\delta $=z, monotonicity and membership in T give $L_+\le f(x)\le f(z)<L_++\varepsilon $.`,why:'更靠左的右侧输入不会超过选出的函数值，也不会低过右侧下确界。'}
 ],String.raw`Thus the right limit is L₊.`)),
 s('classification','The centre is trapped between the side limits','相等时连续，不等时跳跃','只有错中心而两侧相同的情况被排除。',
 p(String.raw`已得 $L_-\le f(c)\le L_+$。若 $L_-=L_+$，中心被迫等于共同目标，从而连续；若不连续，只能 $L_-<L_+$，所以是有限跳跃。递减情形对 −f 应用证明，得到反向的夹持。`),
 p(String.raw`一般函数可以两侧极限相等但中心补错；单调函数在内点不能这么任意改中心，因为它必须介于全部左值与右值之间。这是单调结构给出的额外限制。`)),
 s('endpoints','Endpoint mismatch is only one-sided','有限侧极限可与端点值不同','不要从内点结论无条件复制术语。',
 p(String.raw`在 $[0,1]$ 上令 $f(0)=0$、$f(x)=1$ 对 x>0。它非递减，零处右极限一而中心值零，因此端点不连续；却没有左侧域内输入可形成双侧跳跃。`),
 p(String.raw`在 $(0,1]$ 上的 1/x 单调，零处不是定义域内点，也没有有限右极限。闭区间实值端点的有界性与遗漏端点的情况不可混用。`)),
 s('interpretation','Order removes oscillation but permits missing output bands','不能由单调直接宣布连续','区间像不漏值是更强信息。',
 p(String.raw`跳跃使一段输出值未被取得。若一个单调区间函数另有介值性质，内点跳跃便不可能存在，因而在内点连续；端点仍需检查中心与单侧目标是否匹配。`),
 p(String.raw`后续连续逆函数的证明会使用更直接的有序夹持：在目标输入两侧放好参考点，再通过严格函数值间隔控制逆函数。这样不必借助含端点例外的跳跃反证。`))
 ],takeaways:['单调实函数在区间内点有有限左右极限。','左极限为左值域上确界，右极限为右值域下确界。','中心被侧极限夹住，内点间断只能是有限跳跃。','端点只能作单侧判断，遗漏端点还可能无穷增长。'],connections:[{id:'supremum',reason:'左侧目标由实际函数值的最紧上界构造。'},{id:'infimum',reason:'右侧目标由最紧下界构造。'},{id:'jump',reason:'不相等的有限侧目标构成跳跃。'}]
},
{
 id:'continuous-inverse',minutes:34,sourcePages:[66,67],sourceRefs:['Theorem 6.12 and Example 6.13 · printed pp.66–67','Corrections: reversed endpoint order for decreasing maps; inverse order contradiction must be y₁≥y₂','Teaching expansion: direct relative ε–δ inverse proof on any interval, including endpoints and singleton domains'],
 lead:"输出只差百万分之一，反查输入却可以差百分之一。可逆解决“找谁”，逆的连续性还要回答“找回来的结果会不会失控”。",
 sections:[
 {
  "id": "theorem",
  "title": "A unique inverse still needs an error analysis",
  "zh": "反查稳定，不等于误差原样传回",
  "summary": "连续性保证能控制，不承诺相同精度自动沿用。",
  "blocks": [
    {
      "type": "p",
      "text": "对f(x)=x³，输出从0变成10⁻⁶，反查输入就从0变成10⁻²。误差被明显放大，但这并不否定立方根在零处连续：若要求输入误差小于ε，只需把输出误差限制在ε³以内。"
    },
    {
      "type": "math",
      "tex": "|y|<\\varepsilon^3\\quad\\Longrightarrow\\quad|\\sqrt[3]{y}|<\\varepsilon."
    },
    {
      "type": "p",
      "text": "这个例子把三层问题分开：来源存在、来源唯一、来源随输出连续变化。对于区间上连续且严格单调的函数，前两层在实际像上给出逆函数，区间次序进一步保证第三层。下面用附近参考点夹持反查结果，并处理端点只有一侧的情况。"
    },
    {
      "type": "callout",
      "title": "Continuous inverse theorem",
      "text": "Let I⊆R be a nonempty interval and $f:I\\to \\mathbb R$ continuous and strictly monotone. Then $J=f(I)$ is an interval, $f:I\\to J$ is bijective, and $f^{-1}$:J→I is continuous and strictly monotone in the same direction.",
      "tone": "insight"
    }
  ]
},
 s('existence','Separate injectivity, image coverage and interval structure','定义逆不靠任意选择多个原像','严格性保证唯一，实际像保证存在。',
 p(String.raw`严格单调给单射；对每个 y∈J，按实际像定义至少存在一个 x∈I 使 $f(x)$=y，且单射让它唯一，于是定义 $f^{-1}(y)=x$。介值定理再说明 J 具有区间性质。`),
 p(String.raw`如果只要求非严格递增，可有平台，让一个输出对应多个输入，逆便不是函数。若去掉连续，严格单调虽仍能在实际像上取逆，像可能漏掉整段，不能声称 J 是完整区间。`)),
 s('order','The inverse preserves the original direction','用原函数比较两个候选输入','等号与反向不等式都要排除。',
 proof('Monotonicity of the inverse',String.raw`Assume f is strictly increasing and $y_1<y_2$ in J. Write $x_i=f^{-1}(y_i)$.`,String.raw`Show $x_1<x_2$.`,[
 {title:'Assume the inverse order fails',body:String.raw`If $x_1\ge x_2$, monotonicity gives $f(x_1)$≥$f(x_2)$, hence $y_1\ge y_2$.`,why:'正确矛盾方向是大于等于，与已知严格小于冲突。'},
 {title:'Conclude strict order',body:String.raw`This contradicts $y_1<y_2$, so $x_1<x_2$. For decreasing f the order reverses, making its inverse decreasing too.`,why:'逆与原函数具有相同单调方向。'}
 ],String.raw`The inverse has the asserted strict monotonicity.`)),
 s('continuity-proof','Trap inverse inputs using nearby reference points','端点只放实际存在的一侧参考点','证明直接覆盖相对域内连续性。',
 proof('Continuity of the increasing inverse',String.raw`Let f be continuous and strictly increasing on I, g=$f^{-1}$ on J, $y_0=f(x_0)$, and $\varepsilon >0$.`,String.raw`Find δ>0 such that y∈J and $|y-y_0|<\delta $ imply $|g(y)-x_0|<\varepsilon $.`,[
 {title:'Choose available reference points',body:String.raw`If I has a point below x₀, the interval property permits u∈I with $x_0-\varepsilon <u<x_0$. If it has a point above x₀, choose v∈I with $x_0<v<x_0+\varepsilon $. At a missing side, all domain points are automatically on the other side of x₀.`,why:'不能在区间端点外虚构参考输入；区间性质保证可选点任意靠近。'},
 {title:'Choose a positive output tolerance',body:String.raw`Use δ as the minimum of the available positive gaps $y_0-f(u)$, $f(v)-y_0$. If neither reference exists, $I=\{x_0\}$ and any δ>0 works.`,why:'严格单调保证每个实际门槛间隔为正，单点情形单独覆盖。'},
 {title:'Exclude inverse escape to either side',body:String.raw`If $|y-y_0|<\delta $ and $x=g(y)$, then $x\le u$ would imply y=$f(x)$≤$f(u)$≤y₀−δ, impossible. Thus x>u>x₀−ε where a left reference exists; without one $x\ge x_0$. Similarly x<v<x₀+ε, or $x\le x_0$ if there is no right side.`,why:'输入越过参考点就会强制输出越过门槛，与目标输出窗口矛盾。'},
 {title:'Read the inverse error',body:String.raw`The two bounds give $x_0-\varepsilon <x<x_0+\varepsilon $, hence $|g(y)-x_0|<\varepsilon $.`,why:'回到所求 ε–δ 定义，不借助图像反射口号。'}
 ],String.raw`Thus g is continuous at every y₀∈J, including relative endpoints.`)),
 s('decreasing','Reduce a decreasing map by a reflection','值域反射交换端点顺序','连续性复合规则提供完整迁移。',
 p(String.raw`若 f 严格递减，$h=-f$ 连续严格递增，其像为 $-J$。上段给 $h^{-1}$ 连续，而 $f^{-1}(y)=h^{-1}(-y)$。反射 y↦−y 连续，故复合后的逆连续。`),
 p(String.raw`这同时解释闭区间递减像必须写成 [$f(b)$,$f(a)$]。例如 cos 在 $[0,\pi ]$ 上递减，逆的域仍是从小到大排列的 $[-1,1]$。`)),
 s('scope','Continuity is relative to the image, and branches matter','有逆不等于能全域任选同一个公式','区间条件保护证明所需的参考点。',
 p(String.raw`sin 在 R 上不单射；限制到 $[-\pi /2,\pi /2]$ 后才得到通常 arcsin。其他单调分支会产生不同的逆，必须连同值域分支一起说明。`),
 p(String.raw`逆连续不意味着逆可导。例如 x↦x³ 的逆立方根在零连续，却没有有限导数。当前定理承诺的是误差控制与有序结构，不附带更高正则性。`))
 ],takeaways:['严格性保证单射，实际像保证原像存在，介值保证像为区间。','逆函数与原函数保持相同单调方向。','参考点夹持给出包含端点的直接连续证明。','递减像端点顺序和反函数分支必须明确。'],connections:[{id:'inverse',reason:'逆函数需要在实际像上有唯一原像。'},{id:'intermediate-value',reason:'连续区间像不漏掉中间值。'},{id:'inverse-elementary',reason:'根式与反三角函数来自合法单调分支。'}]
},
{
 id:'inverse-elementary',minutes:30,sourcePages:[67,67],sourceRefs:['Example 6.13 · printed p.67','Corrections: sine principal branch includes both endpoints; open/unbounded examples use the interval extension of the inverse theorem','Teaching expansion: nth-root existence via IVT and branch identities'],
 lead:"把−3先平方再开平方，为什么回来的却是3？“逆运算”只能撤销你事先选定的分支，不能自动找回丢掉的正负信息。",
 sections:[
 {
  "id": "roots",
  "title": "An inverse undoes a branch, not lost information",
  "zh": "先限定来路，再谈完整恢复",
  "summary": "根式与反三角函数都要把输入域、输出范围一起写出。",
  "blocks": [
    {
      "type": "p",
      "text": "平方把−3与3合成同一个9，非负平方根只能把9送回3。因此√(x²)=|x|，在x≥0时才等于x。选择非负分支不是符号游戏，而是让每个目标只剩一个来源。"
    },
    {
      "type": "p",
      "text": "同样，sin(π/3)=sin(2π/3)，但arcsin规定输出在[−π/2,π/2]里，所以arcsin(sin(2π/3))=π/3。反查没有算错，它恢复的是所选分支内的那个角。"
    },
    {
      "type": "p",
      "text": "下面先对非负整数幂证明来源存在、唯一且反查连续，再把同一套逻辑用于主值反三角函数。写下“逆”的名字之前，先把它究竟撤销哪段规则说清。"
    },
    {
      "type": "proof",
      "title": "Existence and continuity of the nonnegative nth root",
      "given": "Fix $n\\in \\mathbb N$. Consider $P(x)=x^n$ on $[0,\\infty )$.",
      "goal": "Show P maps $[0,\\infty )$ bijectively onto $[0,\\infty )$ and its inverse is continuous.",
      "steps": [
        {
          "title": "Check continuity and strict order",
          "body": "P is a polynomial. For $0\\le u<v$, $v^n-u^n=(v-u)(v^{n-1}+v^{n-2}u+\\cdots+u^{n-1})>0$; for $n=1$ the sum is 1.",
          "why": "严格正因子给单射，不能只因指数是正数就略去全域比较。"
        },
        {
          "title": "Reach every positive target",
          "body": "For t>0 choose $B=\\max \\{1,t+1\\}$. Then 0=$P(0)$<t<$P(B)$, since $B^n\\ge B>t$. IVT gives $x\\in (0,B)$ with $x^n=t$. Target zero is attained only at zero.",
          "why": "用有限闭区间与介值定理保证根确实存在。"
        },
        {
          "title": "Apply the interval inverse theorem",
          "body": "Strict order gives uniqueness and the image is $[0,\\infty )$. The inverse t↦$t^{1/n}$ is continuous there, including one-sided continuity at zero.",
          "why": "先确定像与单射，再建立逆，避免把根式存在当成前提。"
        }
      ],
      "conclusion": "The nonnegative nth-root function is uniquely defined and continuous."
    }
  ]
},
 s('parity','Odd and even powers have different full-line behaviour','负输入是否允许由奇偶决定','平方根约定不同时选两个符号。',
 p(String.raw`奇数 n 时 xⁿ 在 R 上严格递增且两尾相反，像为 R，因此有连续实奇次根。偶数 n 时原函数不单射：x 与 −x 同值，必须选择 $[0,\infty )$ 分支得到通常非负根。`),
 p(String.raw`因此 $\sqrt{x^2}=|x|$，不能无条件写成 x；而实奇次根满足 $(x^n)^{1/n}=x$ 对全部实 x。逆恒等式的范围由所选分支决定。`)),
 s('principal-branches','Specify domain and range together for inverse trig functions','闭端点和开端点各有职责','像遗漏端点就不能假装能取到目标。',
 table(['Original restricted function','Image','Inverse and range'],[['sin on [−π/2,π/2]','[−1,1]','arcsin:[−1,1]→[−π/2,π/2]'],['cos on [0,π]','[−1,1]','arccos:[−1,1]→[0,π]'],['tan on (−π/2,π/2)','R','arctan:R→(−π/2,π/2)']]),
 p(String.raw`sin 的主分支包含两端，才能达到 ±1；tan 的两个端点本来未定义，必须排除。tan 在该开分支的像为 R，来自严格递增、连续及两端分别趋于负、正无穷。`)),
 s('continuity','The inverse theorem supplies all principal-branch continuity','arccos 递减，其余主分支递增','无需预用反三角导数。',
 p(String.raw`sin、cos、tan 在上述分支连续严格单调，像也已确定，因而逆函数定理给 arcsin、arccos、arctan 在各自域连续。arcsin 与 arccos 在 ±1 的连续性是相对域内单侧的，不要求域外输入。`),
 p(String.raw`根式在零端点也可直接核验：给 $\varepsilon >0$，若 $0\le t<\varepsilon ^n$，则 $t^{1/n}<\varepsilon $。这个估计与逆函数定理结论一致，且清楚显示只允许非负目标。`)),
 s('identities','Inverse identities only undo the chosen restriction','先经过原函数，再取逆可能换回主值','范围检查比符号外观优先。',
 m(String.raw`\sin(\arcsin y)=y\quad(-1\le y\le1),\qquad \arcsin(\sin x)=x\quad(-\pi/2\le x\le\pi/2).`),
 p(String.raw`对 $x=3\pi /4$，sin x=sin($\pi /4$)，因此 arcsin(sin x)=$\pi /4$ 而非 3π/4。逆函数只承诺还原原来那个单调限制域里的输入。`)),
 s('connection','Real powers and logarithms will repeat this construction logic','先有基本函数，再有合法逆与组合','当前只把已经建立的部分算完成。',
 p(String.raw`一般实指数幂 $x^y$ 需要在 x>0 上用 $\exp (y \log  x)$ 定义；指数与对数专章会补齐对应构造。本篇的整数幂根式已由多项式、介值与逆函数直接建立，不依赖尚未构造的实指数幂。`),
 p(String.raw`这条依赖顺序使“根为什么存在且连续”不再只是图形直觉，也防止先用根式或反三角函数的连续性，反过来证明原本用于构造它们的定理。`))
 ],takeaways:['非负整数幂的根由介值建立存在、严格单调建立唯一。','偶次幂必须选分支，奇次幂可在 R 上取逆。','sin 主分支包含端点，tan 主分支排除极点。','反向恒等式只在所选分支内还原输入。'],connections:[{id:'continuous-inverse',reason:'各类逆的连续性由统一的区间定理保证。'},{id:'intermediate-value',reason:'根与完整像的存在需要填满中间输出。'},{id:'restriction',reason:'合法单调分支决定逆的含义。'}]
}
];
