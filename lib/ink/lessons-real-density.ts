import {type DeepLesson,section as s,p,m,callout,table,proof} from './lesson-types';
export const realDensityLessons:DeepLesson[]=[
{
 id:'archimedean',minutes:27,sourcePages:[28,28],sourceRefs:['Consequence (iii), Archimedean property · printed p.28','Teaching expansion: equivalent quantifier forms, small scales and completeness boundary'],
 lead:"一步再小，只要每次都走同样长，就能在有限步后超过任意给定的有限距离。为什么换成“每步都正”以后，这个保证就不成立了？",
 sections:[
 {
  "id": "forms",
  "title": "A tiny fixed step can cross any finite distance",
  "zh": "固定正步长，与不断缩小的步长不同",
  "summary": "小尺度如何与足够大的自然数接起来。",
  "blocks": [
    {
      "type": "p",
      "text": "固定h>0，要超过距离d>0，只需求一个自然数n>d/h。h可以极小，所需n也许极大，但仍是有限编号。阿基米德性质保证这样的n总存在，而不是只对常见大小的阈值有效。"
    },
    {
      "type": "math",
      "tex": "\\forall h>0\\ \\forall d>0\\ \\exists n\\in\\mathbb N:\\ nh>d."
    },
    {
      "type": "p",
      "text": "若步长改成1/2、1/4、1/8……，前N步的总长度是1−2⁻ᴺ，始终不到1；每步都正，已经不足以越过2。定理里的“同一个h”因此是实质条件。把阈值换成1/ε，又得到另一个常用面孔：能找到小于任意正精度的1/n。"
    },
    {
      "type": "callout",
      "title": "Archimedean property",
      "text": "For every M∈R there exists $n\\in \\mathbb N$ with $n>M$. Equivalent forms are: for $a>0$ and $b>0$ some n satisfies $na>b$; and for every $\\varepsilon >0$ some n satisfies $0<1/n<\\varepsilon $.",
      "tone": "insight"
    }
  ]
},
 s('equivalence','Derive the different forms','用正数除法和倒数联系量词','每个分母与不等号方向都要合法。',
 proof('Equivalent Archimedean formulations',String.raw`Work in an ordered field with its embedded positive integers.`,String.raw`Relate unbounded naturals, positive-step domination and arbitrarily small reciprocals.`,[
 {title:'Unbounded indices give domination',body:String.raw`Given a,$b>0$, choose $n>b/a$. Multiplication by the positive a gives $na>b$.`,why:'先除出所需次数，再用正因子保留方向。'},
 {title:'Domination gives small reciprocals',body:String.raw`For $\varepsilon >0$, apply domination with a=ε and b=1. From $n\varepsilon >1$ obtain $0<1/n<\varepsilon $.`,why:'n 正且 ε 正，所以倒数与除法都合法。'},
 {title:'Small reciprocals give unbounded indices',body:String.raw`For $M\ge 0$ choose $1/n<1/(M+1)$; then $n>M+1>M$. For $M<0$ the choice n=1 already gives $n>M$.`,why:'负目标单独处理，避免对可能非正的 M 直接取倒数。'}
 ],String.raw`The three formulations describe the same property.`)),
 s('tails','One threshold controls all later indices','不是只找到一项小，而是后面都能小','倒数随正指标增大而减小。',
 p(String.raw`若 1/N<ε，则每个 $n\ge \mathbb N$ 都满足 $0<1/n\le 1/\mathbb N<\varepsilon $。因此从存在一个足够大指标，可以得到整个尾部的误差控制。数列收敛定义真正需要的是这条“所有更后面”的保证。`),
 p(String.raw`但这种尾部结论依赖当前量随指标的单调估计。一般数列有一项很小，不意味着后面的项都小；不能把倒数的特殊结构移到任意对象上。`)),
 s('geometric','Geometric scales also become small','如何严谨落实 2⁻ⁿ 足够小','用自然数增长把指数尺度压到误差内。',
 p(String.raw`归纳给 $2^n\ge n+1$，所以对 L>0，有 $0<L/2^n\le L/(n+1)$。先选 N 使 $L/(\mathbb N+1)<\varepsilon $，后续全部 $n\ge \mathbb N$ 都有几何长度小于 ε。`),
 p(String.raw`这项估计支撑二分区间套和 BW 的小区间构造。证明“长度趋零”不应只说每次减半，而应说明任意预先指定的 ε 都会在有限阶段被超过。`)),
 s('boundary','Archimedean does not mean complete','有理数就是反方向的反例','小尺度能力不自动填补所有序缺口。',
 p(String.raw`Q 中自然数同样无上界，倒数也可以任意小，因此 Q 是阿基米德有序域。但平方小于二的有理数集没有有理数上确界，所以 Q 不完备。完备性在本课推出 AP，反方向不成立。`),
 p(String.raw`在其他有序域中，可能存在严格正的量比每个 1/n 都小；AP 正是排除这类相对于标准自然数的无穷小尺度。这里仅作性质解释，不把这种对象当作实数。`)),
 s('application','Choose the scale after seeing the task','先给误差，再构造离散尺度','指标依赖什么，是证明的一部分。',
 p(String.raw`为了在宽度 b−a 的开区间里找到有理数，先选 1/n<b−a，再用步长 1/n 的整数网格。为了否定某个正候选能落在全部 (0,1/n) 中，则先固定该候选 x，再选 $n>1/x$。`),
 p(String.raw`两种用法共享同一存在原则，但量词角色不同。把每次“取 n 足够大”改写成一条明确不等式，可以检验构造是否真正服务当前目标。`))
 ],takeaways:['任意大自然数、正步长超过目标与任意小倒数互相等价。','倒数估计可进一步控制全部尾部指标。','几何尺度趋零要落实到任意 ε 的有限阈值。','AP 弱于完备性，Q 提供反向失败的例子。'],connections:[{id:'naturals-unbounded',reason:'在 R 中，完备性已给出自然数无上界。'},{id:'floor',reason:'整数网格的构造从足够大整数开始。'},{id:'nested-intervals',reason:'区间长度最终任意小使用 AP。'}]
},
{
 id:'floor',minutes:28,sourcePages:[28,28],sourceRefs:['Consequence (iv), integer part · printed p.28','Teaching expansion: full negative-input construction and uniqueness'],
 lead:"连续的数量与整单位计费之间，需要一条精确分界。取整把实数定位到相邻两个整数围成的一格。",
 sections:[
 s('definition','The half-open unit interval selects a unique integer','左端允许相等，右端必须严格','这个端点约定避免相邻区间重复分配。',
 {"type":"p","text":"若按已完成的整公里记录里程，3.7 公里对应 3；负方向的 −0.2 则落在 −1 与 0 之间，其 floor 是 −1，不是简单删除小数部分。"},
        {"type":"p","text":"floor(x) 是满足 k≤x<k+1 的唯一整数 k。存在性依赖整数覆盖实轴，唯一性来自相邻整数之间没有第三个整数。"},
        callout('Integer part',String.raw`For x∈R, its floor is the unique integer m such that $m\le x<m+1$, denoted ⌊x⌋. The lecture writes I(x).`),
 table(['x','⌊x⌋','Check'],[['2.7','2','2≤2.7<3'],['−1.2','−2','−2≤−1.2<−1'],['−3','−3','−3≤−3<−2']]),
 p(String.raw`若将右端也写成≤，整数输入会落入两段；若两端都严格，整数输入又完全被漏掉。端点是唯一性结构的一部分。`)),
 s('existence','Shift every input to a positive range','先平移，再用自然数良序性','避免对无下界的整数集合随意取最小元。',
 proof('Existence of the floor for every real input',String.raw`Use the Archimedean property and well-ordering of N. Let x∈R be arbitrary.`,String.raw`Find $m\in \mathbb Z$ with $m\le x<m+1$.`,[
 {title:'Move into a positive range',body:String.raw`Choose N∈N with $\mathbb N>|x|$. Then $t=x+\mathbb N>0$. The set $T=\{k\in \mathbb N:k>t\}$ is nonempty by AP.`,why:'平移让最小候选的前一个位置也能处理，非空性由 AP 提供。'},
 {title:'Take the first integer above t',body:String.raw`Let $r=\min T$. Then t<r. If r=1, 0≤t; if r>1, minimality gives $r-1\le t$. Thus $r-1\le t<r$.`,why:'最小性不只是给上界，还排除更早整数已超过目标。'},
 {title:'Shift back',body:String.raw`Set $m=r-1-\mathbb N\in \mathbb Z$. Subtracting N gives $m\le x<m+1$.`,why:'把辅助构造返回原来的实数输入。'}
 ],String.raw`A floor integer exists for every real x, including negative x.`)),
 s('uniqueness','Two candidate unit intervals cannot share an input','整数之间至少相差一','严格右端排除另一个候选。',
 proof('Uniqueness of the floor',String.raw`Suppose $m,n\in \mathbb Z$ both satisfy $m\le x<m+1$ and n≤x<$n+1$.`,String.raw`Show $m=n$.`,[
 {title:'Exclude m<n',body:String.raw`If m<n, integer spacing gives m+1≤n≤x, contradicting x<m+1.`,why:'不能只靠两段图像相邻，要用整数差至少为一。'},
 {title:'Exclude n<m',body:String.raw`The same argument with the names exchanged rules out n<m. Trichotomy gives $m=n$.`,why:'两个不等方向都排除后，才剩相等。'}
 ],String.raw`The integer part is unique.`)),
 s('fractional-part','The remainder lies in one fixed unit interval','整数部分与小数部分的精确分解','负输入的小数部分仍非负。',
 m(String.raw`x=\lfloor x\rfloor+\{x\},\qquad\{x\}=x-\lfloor x\rfloor\in[0,1).`),
 p(String.raw`例如 x=−1.2 时，整数部分为−2，小数部分为0.8，而不是−0.2。花括号在这里是 fractional part 的约定，不是单元素集合；需要从上下文与定义辨认。`)),
 s('translation','Integer shifts preserve the fractional position','加整数只移动格子，不改变格内位置','唯一性给出公式，而非随意约去取整符号。',
 m(String.raw`\lfloor x+k\rfloor=\lfloor x\rfloor+k\qquad(k\in\mathbb Z).`),
 p(String.raw`若 $m\le x<m+1$，加 k 得 m+k≤x+k<m+k+1，故唯一性给上述等式。一般并没有 ⌊x+y⌋=⌊x⌋+⌊y⌋，例如两次0.6相加会越过一个整数边界。`)),
 s('density','A floor plus one gives a strictly larger grid point','向右取下一格，避免目标恰好为整数的端点','有理稠密构造将在缩放后使用它。',
 p(String.raw`总有 $x<\lfloor x\rfloor +1\le x+1$。即使 x 是整数，下一格仍严格位于右侧。要在 a 与 b 之间取有理数，可先把区间放大到宽度大于一，再使用这条严格下界。`),
 p(String.raw`把 floor 当作“截去小数”的经验会在负数和严格不等式处出错。保持定义 $m\le x<m+1$，所有常用性质都可以从这个区间条件重新推导。`))
 ],takeaways:['floor 向下取整，负数时不等于朝零截断。','存在性需要 AP 与良序性，并须覆盖负输入。','半开单位区间和整数间距共同保证唯一。','整数平移公式成立，但一般加法公式不成立。'],connections:[{id:'archimedean',reason:'候选整数上界的存在由 AP 保证。'},{id:'well-ordering',reason:'第一个超过平移目标的自然数有最小值。'},{id:'rational-density',reason:'缩放区间后用下一格制造严格位于内部的有理数。'}]
},
{
 id:'rational-density',minutes:28,sourcePages:[29,29],sourceRefs:['Theorem 3.13 · printed p.29','Teaching expansion: a unified floor construction, negative endpoints and infinite local supply'],
 lead:"分数可以排进一张自然数名单，却找不到数值上的“下一个分数”。能编号，与相邻位置之间有没有空隙，回答的是两个问题。",
 sections:[
 {
  "id": "statement",
  "title": "Where is the next rational number?",
  "zh": "为什么从小到大“一个接一个列”，会卡住？",
  "summary": "先看不存在相邻分数，再把它推广到任意实数窗口。",
  "blocks": [
    {
      "type": "p",
      "text": "取0与1之间的有理数。若你想从最小的正分数开始列，候选q总会被q/2抢先；即使先选一个q，再问它后面最近的分数，任何候选r>q之间又插得进(q+r)/2。数值次序不给你一个“下一个”。"
    },
    {
      "type": "math",
      "tex": "q,r\\in\\mathbb Q,\\quad q<r\\quad\\Longrightarrow\\quad q<\\frac{q+r}{2}<r,\\qquad \\frac{q+r}{2}\\in\\mathbb Q."
    },
    {
      "type": "p",
      "text": "但这还只检查了两个有理端点。更强的结论是：端点无论有理还是无理，只要a<b，它们之间也一定存在有理数。任意精细的非空窗口都不能把分数完全排除。"
    },
    {
      "type": "callout",
      "title": "Theorem 3.13",
      "text": "For all a,b∈R with a<b, there exists $q\\in \\mathbb Q$ such that a<q<b.",
      "tone": "insight"
    },
    {
      "type": "p",
      "text": "如何保证找到？先把分母n选得足够大，使网格间距1/n小于窗口宽度b−a，再选一个整数分子m落进去。下一节从这个目标反推选择，不靠逐个尝试分数。"
    }
  ]
},
 s('mesh','Make the grid finer than the interval width','先看宽度，再选择分母','固定网格无法服务所有小区间。',
 m(String.raw`0<1/n<b-a\qquad\Longleftrightarrow\qquad n(b-a)>1.`),
 p(String.raw`AP 保证这样的正整数 n 存在。网格 m/n 的相邻点距离为1/n，所以宽度大于一格的区间无法同时错过所有格点。接下来用 floor 把这个直觉落实为明确整数 m。`)),
 s('proof','Construct the rational explicitly','左端缩放后取下一整数，再缩回去','每个不等号都能逐步核对。',
 proof('Density of Q',String.raw`Let a<b be real. Use AP and the floor theorem.`,String.raw`Find a rational q strictly between them.`,[
 {title:'Choose the scale',body:String.raw`Choose $n\in \mathbb N$ with 1/n<b−a. Set $m=\lfloor na\rfloor +1\in \mathbb Z$.`,why:'分母先依赖区间宽度，分子再按左端位置选择。'},
 {title:'Check the scaled endpoints',body:String.raw`The floor property gives $na<m\le na+1$. The scale choice gives $na+1<nb$. Thus $na<m<nb$.`,why:'加一保证严格超过左端，网格宽度保证严格未到右端。'},
 {title:'Return to the original interval',body:String.raw`Divide by the positive n to get $a<m/n<b$. Since $m\in \mathbb Z$ and $n\in \mathbb N$, $q=m/n\in \mathbb Q$.`,why:'同时验证有理表示的合法性与区间成员资格。'}
 ],String.raw`Every nonempty real open interval contains a rational.`)),
 s('negative','Negative endpoints cause no new case','floor 已经处理了符号','不要把分子也错误限制为自然数。',
 p(String.raw`若 a,b 都为负，构造出的 m 可能为负，这完全合法，因为有理数允许整数分子。分母 n 仍为正，因此最后除法保留不等号方向。强行要求 m>0 才会让本来统一的证明失败。`),
 p(String.raw`给定区间中的近似不要求最简分数，也不要求唯一。存在性证明只需一个合法见证；不同分母可能给同一 q，也不影响定理。`)),
 s('infinitely-many','One rational can be used to obtain more','每个开区间实际有无穷多个有理数','有限次出现与任意小尺度供应不同。',
 p(String.raw`给任意正整数 k，可在 (a,b) 内选 k 个互不相交的非空开子区间，每个子区间由定理提供一个有理数，这些见证必不同。因此区间内不可能只有某个固定有限数量的有理数。`),
 p(String.raw`对任意实数 x 与 $\varepsilon >0$，在 (x−ε,x+ε) 中可找到有理数；若还要避开中心 x，可改用 (x,x+ε)。这一步在聚点和狄利克雷函数的证明中很有用。`)),
 {
  "id": "size",
  "title": "Density does not decide cardinality",
  "zh": "可数集合也可以处处靠近",
  "summary": "在每个区间出现不等于包含每个点。",
  "blocks": [
    {
      "type": "p",
      "text": "Q 已被证明可数，却在实数每个非空开区间出现。一个具体无理数仍不属于 Q，所以稠密不推出 Q=R。闭包会把“每个邻域都能遇到”组织成集合，准确表达这种局部接近。"
    },
    {
      "type": "p",
      "text": "本证明依赖 AP 和 floor，而不需要对每个区间重新调用完备性。不过在本课程中，这些前置原则已由完备性链条建立。标清直接依赖，才能看见哪些结论在 Q 等其他阿基米德有序域中仍有相同结构。"
    },
    {
      "type": "p",
      "text": "所以可数列表不必按数值递增：它给的是访问次序，不是数轴上的相邻次序。有理数的可数性与它在实数中的稠密性完全相容；它仍会漏掉无理数这样的精确位置。"
    }
  ]
}
 ],takeaways:[
  "稠密排除任意正宽度的空窗口；它不等于覆盖每个点，也不决定基数大小或数值排序方式。",
  "先令网格1/n小于区间宽度，再用 floor+1构造分子。",
  "负端点由整数分子统一处理，不必另分大量情况。",
  "稠密性与可数性相容，它们描述不同性质。"
],connections:[{id:'archimedean',reason:'足够细的分母尺度由 AP 提供。'},{id:'floor',reason:'下一整数保证严格越过左端。'},{id:'dense-sets',reason:'闭包与邻域把这种稠密性写成一般集合定义。'},{id:'dirichlet',reason:'每个小区间的有理输入是间断证明的见证。'}]
},
{
 id:'irrational-density',minutes:26,sourcePages:[29,30],sourceRefs:['Lemma 3.14 and Corollary 3.15 · printed pp.29–30','Correction: rational shifts preserve irrationality even when the rational shift is zero','Teaching expansion: a translated-interval construction and local supply'],
 lead:"你把一个数测得再精细，仍无法只凭那段误差区间决定它有理还是无理。两类数不是各占一段地盘，而是在每个小窗口里都同时出现。",
 sections:[
 {
  "id": "statement",
  "title": "No interval can certify rationality",
  "zh": "无限精细的窗口，仍容得下两类数",
  "summary": "用一个有理近似，再加一个足够小的无理偏移。",
  "blocks": [
    {
      "type": "p",
      "text": "例如窗口(0.5,0.50001)里既有有理数，也有无理数。1/2+√2/10⁶就落在其中，而且不可能是有理数：减去有理数1/2，再乘整数10⁶，若仍有理就会让√2有理。"
    },
    {
      "type": "p",
      "text": "这不是这个小区间的巧合。给任意a<b，先把区间平移一个无理量，在平移后的区间选一个有理数，再平移回来，就能构造一个仍在原窗口内的无理数。下面把这套构造写清楚。"
    },
    {
      "type": "p",
      "text": "定理讲的是每个开窗口都遇到无理数，不是凭有限位读数判定某个精确输入。稠密性也不等于不可数；后者还需要另一种关于编号的论证。"
    },
    {
      "type": "callout",
      "title": "Corollary 3.15",
      "text": "For all real a<b, there is z∈$\\mathbb R\\setminus \\mathbb Q$ with $a<z<b$.",
      "tone": "insight"
    }
  ]
},
 s('shift-lemma','A rational shift cannot make an irrational rational','允许零平移，缩放则另需非零','先把所需代数事实写准。',
 proof('Rational translation preserves irrationality',String.raw`Let $r\in \mathbb Q$ and $\alpha \in \mathbb R\setminus \mathbb Q$.`,String.raw`Show r+α is irrational.`,[
 {title:'Assume a rational output',body:String.raw`If $r+\alpha \in \mathbb Q$, closure of Q under subtraction gives $\alpha =(r+\alpha )-r\in \mathbb Q$.`,why:'把固定无理部分恢复成两个有理数之差。'},
 {title:'Exclude the assumption',body:String.raw`This contradicts α∉Q, so $r+\alpha \notin \mathbb Q$. No step required $r\ne 0$.`,why:'明确检查零平移并不破坏论证。'}
 ],String.raw`Any rational translate of an irrational is irrational.`),
 p(String.raw`对乘积 rα，则需要 $r\ne 0$ 才能用除法恢复 α。讲义将同一个非零条件放在两项一起陈述时，平移部分其实可以更一般，不能把多余条件误当本质。`)),
 s('proof','Translate the interval before choosing a rational','先平移范围，再把见证平移回来','不必预先知道区间里哪一点无理。',
 proof('Density of the irrationals',String.raw`Use the existence and irrationality of $\alpha =\sqrt{2}$, and density of Q. Let a<b.`,String.raw`Find an irrational z∈(a,b).`,[
 {title:'Find a rational in a shifted interval',body:String.raw`Since $a-\alpha <b-\alpha $, rational density gives $r\in \mathbb Q$ with $a-\alpha <r<b-\alpha $.`,why:'给有理数定理一个真正非空的开区间。'},
 {title:'Shift back and check type',body:String.raw`Set $z=r+\alpha $. Adding α gives $a<z<b$, and the translation lemma makes z irrational.`,why:'同时满足位置与无理性，两项都不可少。'}
 ],String.raw`Every nonempty real open interval contains an irrational.`)),
 s('small-perturbation','A small irrational perturbation is another construction','先找有理点，再加入足够小无理偏移','这更接近讲义给出的路线。',
 p(String.raw`先取 $q\in \mathbb Q\cap (a,b)$。因 $b-q>0$，AP 可选 n 使 $\sqrt{2}/n<b-q$。于是 $q<q+\sqrt{2}/n<b$，且 q+√2/n 无理，因为 √2/n 是非零有理缩放后的无理数。`),
 p(String.raw`这条路线即使 q=0 也成立：平移引理不要求 q 非零。两种证明选择不同构造，但都明确回答“位置为什么仍在区间里”和“结果为什么不能有理”。`)),
 s('local','Every neighborhood has infinitely many irrational points','可以避开中心与任意有限名单','不只是某一个区间的偶然见证。',
 p(String.raw`与有理数相同，可在一个开区间内放入任意有限多个互不相交的开子区间，再分别取无理见证，得到任意多不同成员。若需要避开中心，可在中心一侧工作；若要避开有限多个已选点，可先找一个不含这些点的更小开区间。`),
 p(String.raw`因此 $\mathbb R\setminus \mathbb Q$ 的闭包是 R，内部却为空，因为每个小区间也有有理数。这个“闭包最大、内部最小”的组合，展示两种局部概念并不互相决定。`)),
 s('size','Density and uncountability need different arguments','不可数性不能仅凭每个区间有成员推出','要用已经证明的基数关系。',
 p(String.raw`在实数不可数建立后，若无理数至多可数，它与可数的 Q 的并会使 R 至多可数，矛盾。该推论使用的是可数并定理与实数不可数，不是稠密性自身。`),
 p(String.raw`狄利克雷函数的处处间断证明同时需要两种稠密性，而不依赖无理数究竟有多大基数。保持这些不同职责，可以避免把熟悉事实混成同一个理由。`))
 ],takeaways:['有理与无理集合可以互不相交而同时稠密。','有理平移保留无理性，零平移也合法。','平移区间后用有理密度，可以直接构造无理见证。','无理数不可数需要基数论证，不能只凭稠密性。'],connections:[{id:'root-existence',reason:'构造使用一个已经存在的固定无理实数。'},{id:'irrational-root',reason:'√2 的无理性保证平移结果不有理。'},{id:'rational-density',reason:'在平移后的开区间选择有理数。'},{id:'dirichlet',reason:'相反分支的邻近输入由此获得。'}]
},
{
 id:'uncountable-reals',minutes:30,sourcePages:[33,36],sourceRefs:['Theorem 3.26 (Cantor), nested-interval proof · printed pp.33–36','Teaching expansion: deterministic separated thirds, complete-list negation and interval scope'],
 lead:"有些无限集合不只“列不完”，而是任何自然数编号的列表都必然漏掉成员。实数的不可数性揭示了更大的无限。",
 sections:[
 s('goal','An arbitrary proposed list must fail','不能只反驳某一种排列','先假定一条任意的完整列表。',
 {"type":"p","text":"设想有人提出一份含所有 0 到 1 之间实数的无限名单，每个数都有一个编号。问题不是阅读耗时太长，而是能否针对这份完整声称构造一个必不在名单中的数。"},
        {"type":"p","text":"uncountable 排除所有可能的自然数列举，不是只否定某一种笨拙排序。接下来用对角构造或嵌套区间，在假设列表内部制造严格遗漏。"},
        callout('Theorem 3.26',String.raw`There is no surjection N→R. In fact, no list N→$[0,1]$ covers $[0,1]$. Thus both R and every nondegenerate real interval are uncountable.`),
 p(String.raw`因为这些集合非空，至多可数会提供自然数满射列表，所以排除这种列表就足够。不同于证明某一条公式不满射，这里构造必须针对任意给定的列表都工作。`)),
 s('construction','Reserve two separated subintervals','用不相交的左右三分区避免候选','共用端点的简单二分未必能避开中点。',
 p(String.raw`从 I₀=$[0,1]$ 开始。若 Iₙ₋₁=[a,b]，取 L=[a,a+(b−a)/3] 与 R=[a+2(b−a)/3,b]。它们非空、闭、互不相交，且都在原区间内，因此给定候选 xₙ 不可能同时属于两边。`),
 p(String.raw`若 xₙ 不在 L 就选 L，否则选 R。这个明确规则不需在每步模糊地“任取一个”，并保证选出的 Iₙ 不含 xₙ。闭性和嵌套不是装饰，而是稍后调用公共点定理的条件。`)),
 s('proof','A full nested-interval refutation','每一项被排除，公共点却仍然存在','先建区间，再检查得到的点为何不在列表。',
 proof('No real list is complete',String.raw`Let (xₙ) be any real sequence. Construct Iₙ by the separated-thirds rule above. Use the real nested interval property.`,String.raw`Find x∈$[0,1]$ not equal to any listed xₙ.`,[
 {title:'Verify the interval hypotheses',body:String.raw`Each Iₙ is nonempty, closed and bounded, and $I_n\subseteq I_{n-1}$. By construction $x_n\notin I_n$.`,why:'公共点定理的全部集合条件与逐项避开条件分别检查。'},
 {title:'Obtain a common point',body:String.raw`The nested interval property gives x∈⋂ₙ Iₙ, and hence x∈I₀=$[0,1]$.`,why:'有限阶段都合法本身不够，完备性的区间套结果保证无穷约束有共同解。'},
 {title:'Exclude every list position',body:String.raw`For any n, $x\in I_n$ while $x_n\notin I_n$, so $x\ne x_n$. Thus x is missed by the arbitrary list.`,why:'对每个指标都有一项明确冲突，因此不是仅排除有限候选。'}
 ],String.raw`No sequence can list all real numbers, or all points of $[0,1]$.`)),
 s('shrinking','Length control can additionally give uniqueness','公共点存在已足够，长度趋零提供更强结果','区分证明真正用到的条件。',
 m(String.raw`\operatorname{length}(I_n)=3^{-n}.`),
 p(String.raw`AP 保证长度最终小于任意正 ε，因此公共点唯一。但不可数证明只需至少一个漏掉的点，存在性已经足够；不应把唯一性当成产生矛盾不可或缺的前提。`)),
 s('intervals','Every nondegenerate interval is uncountable','通过子区间和仿射对应转移结果','单点区间与空区间是边界例外。',
 p(String.raw`任意非退化实区间都包含一个闭区间 [u,v]，u<v。仿射映射 t↦u+(v−u)t 给 $[0,1]$ 到 [u,v] 的双射。如果整个原区间至多可数，它的子集也至多可数，将与 $[0,1]$ 不可数矛盾。`),
 p(String.raw`单点区间有限，空区间为空，不能省略非退化条件。区间长度可以很小，却仍不可数，所以几何长度不是基数大小的直接量尺。`)),
 s('meaning','Completeness prevents the construction from disappearing','列表逐项逼近，仍有一个未列出的对象','这与可数网格遍历处理的结构不同。',
 p(String.raw`对 Q 中的闭区间套，若没有实数完备性，公共实数可能落在有理数之外；不能用同样论证推出 Q 不可数。关键正是当前环境保证共同点仍属于研究的实数区间。`),
 p(String.raw`结合 Q 可数，可推出无理数不可数。这个结果来自完整列表不可能存在，与有理或无理数的稠密性属于不同论证链。`))
 ],takeaways:['不可数要击败任意声称完整的列表。','分离的左右小闭区间保证每一步能避开指定候选。','区间套保证所有限制的共同点，逐项排除证明它未被列出。','非退化区间不可数，单点与空区间不能混入结论。'],connections:[{id:'nested-intervals',reason:'无穷多避开条件仍有公共实数。'},{id:'countable-definition',reason:'非空至多可数集合等价于存在自然数满射列表。'},{id:'diagonal',reason:'按列表的第 n 项在第 n 阶段制造分歧。'}]
},
{
 id:'diagonal',minutes:30,sourcePages:[33,36],sourceRefs:['Teaching expansion inspired by the avoidance idea in Theorem 3.26 · printed pp.33–36','The lecture uses nested intervals here, not a decimal-expansion proof','Dependencies: binary-sequence obstruction and real nested intervals'],
 lead:"别人声称把全部无限记录列进了名单，你为什么仍总能造出一个遗漏？只需让第n个位置，专门避开名单的第n行。",
 sections:[
 {
  "id": "two-uses",
  "title": "A record that escapes every row",
  "zh": "无限名单，为什么仍能逐行击败？",
  "summary": "每一行各找一个不同坐标，不要求一个坐标对付全部行。",
  "blocks": [
    {
      "type": "p",
      "text": "假设名单的每一行都是一条无限0、1记录。我们只沿斜线读：第一行第一位、第二行第二位、第三行第三位……。下面四行示意怎样构造新记录的前四位："
    },
    {
      "type": "table",
      "headers": [
        "Record",
        "Position 1",
        "Position 2",
        "Position 3",
        "Position 4"
      ],
      "rows": [
        [
          "s₁",
          "0",
          "0",
          "0",
          "0"
        ],
        [
          "s₂",
          "1",
          "0",
          "1",
          "0"
        ],
        [
          "s₃",
          "1",
          "1",
          "1",
          "1"
        ],
        [
          "s₄",
          "0",
          "0",
          "1",
          "1"
        ],
        [
          "New t",
          "1",
          "1",
          "0",
          "0"
        ]
      ]
    },
    {
      "type": "p",
      "text": "新记录第一位与第一行不同，第二位与第二行不同，依次类推。它不必与每行的每一位都不同：只要一个位置不同，就已经不是那一整条记录。将这个规则继续到任意n，便得到："
    },
    {
      "type": "math",
      "tex": "t(n)=1-s_n(n),\\qquad t(n)\\ne s_n(n)\\quad\\text{for every }n\\in\\mathbb N."
    },
    {
      "type": "p",
      "text": "无论别人怎样换名单，新记录都可以针对那份名单重新构造。因此我们排除的是所有可能的自然数列表，不只是一份排得不好的列表。完整证明先检查t仍是合法二进制记录，再逐行证明遗漏。"
    },
    {
      "type": "p",
      "text": "这与沿有限对角线遍历N×N不同：遍历是在收集已有的坐标对；这里是在构造一整条无限记录。坐标位置可数，不意味着全部无限记录也可数。"
    }
  ]
},
 s('binary','A clean version uses binary sequences','每个坐标改成另一位，不涉及小数歧义','新对象的合法性与全体分歧都需要证明。',
 proof('Diagonal obstruction for binary sequences',String.raw`Suppose s₁,s₂,… lists binary sequences, each $s_n:\mathbb N\to \{0,1\}$.`,String.raw`Construct a binary sequence absent from the list.`,[
 {title:'Define the diagonal change',body:String.raw`Let $t(n)=1-s_n(n)$. Each value is again 0 or 1, so t is a legal binary sequence.`,why:'先检查构造没有离开研究对象的范围。'},
 {title:'Compare to every candidate',body:String.raw`For each n, t differs from sₙ at coordinate n. Hence t is unequal to every listed sequence.`,why:'每行有自己的失败坐标，不要求同一个坐标同时击败全部行。'}
 ],String.raw`No natural list covers all binary sequences.`)),
 s('real-embedding','Embed binary choices into real nested intervals','不用无限级数，也能把整条选择流编码成实数','分离区间保证不同选择得到不同点。',
 proof('An injection from binary sequences into [0,1]',String.raw`For a binary sequence u, start J₀=$[0,1]$. At stage n choose the left third when u(n)=0 and the right third when u(n)=1. Use the nested interval property and AP.`,String.raw`Assign a unique real xᵤ to each sequence and show the assignment injective.`,[
 {title:'Existence and uniqueness',body:String.raw`The selected closed intervals are nonempty and nested, with lengths 3⁻ⁿ. NIP gives a common point, and lengths becoming arbitrarily small make it unique; call it xᵤ.`,why:'明确使用实数存在原则，不能只写一个未经解释的无限小数。'},
 {title:'Separate two different streams',body:String.raw`If u≠v, take their first differing coordinate k. Before that stage their intervals agree; at stage k they choose disjoint closed thirds. Hence xᵤ and xᵥ lie in disjoint sets and are different.`,why:'保留空隙避免两个编码因共同端点而合并。'}
 ],String.raw`Thus the binary sequence space injects into $[0,1]$, another route to real uncountability.`)),
 s('decimal','Decimal digits require a uniqueness convention','0.999…与1.000…不能被当作不同实数','位数不同未必足以证明数值不同。',
 p(String.raw`若使用已经建立的十进制展开定理，可先为每个实数选择不以无限九结尾的规范展开，再在第 n 位选择一或二且不同于第 n 个候选的该位。新展开只使用一、二，不会因最终全零或全九产生双表示。`),
 p(String.raw`若随便把零改成九，可能只改变表示而没改变数值。小数对角线证明必须说明展开存在、选择约定以及最终数值确实不同；本节的闭区间编码避免预先依赖这些十进制技术。`)),
 s('quantifiers','One witness defeats each index, not one coordinate for all','∀n存在分歧位置，与统一位置不同','对角线构造精确匹配任务。',
 m(String.raw`\forall n\ \exists k:\ t(k)\ne s_n(k),\qquad\text{here choose }k=n.`),
 p(String.raw`为了证明 t 不等于 sₙ，只需在那一行找到一个坐标。不同候选可以用不同坐标击败，恰好是对角线安排。若错误要求存在同一个 k 对每行都不同，会把任务加强到可能无法完成。`)),
 s('meaning','An arbitrary-list argument is a universal impossibility proof','构造方式可依赖提出的列表','并不需要预先写出一个击败全部列表的固定对象。',
 p(String.raw`反驳一个任意列表时，新对象 t 可以使用那条列表的信息。若换另一条列表，就构造另一个对象。结论是每个列表都有漏项，而不是存在一个对象从不属于任何可能列表，后者显然会被包含该对象的列表击败。`),
 p(String.raw`这个量词区分与前面的上界、统一常数和集合族并交一脉相承。对角线思想的力量来自把允许依赖关系安排得恰好，而不是来自某种神秘的无穷操作。`))
 ],takeaways:[
  "对角构造为每一行安排自己的差异坐标，从任意声称完整的名单制造合法遗漏。",
  "构造的新对象必须合法，并逐一与每个候选比较。",
  "实数编码可用分离闭区间与区间套，避免小数双表示。",
  "每条列表各有漏项，不是有一个对象永远不在任何列表里。"
],connections:[{id:'countable-products',reason:'有限配对可数，而无限二进制流不可数。'},{id:'nested-intervals',reason:'分离区间为无限选择流构造唯一实数。'},{id:'uncountable-reals',reason:'逐项避开与公共点构造提供完整列表反驳。'},{id:'quantifiers',reason:'分歧坐标与新对象都可依赖当前候选信息。'}]
}
];
