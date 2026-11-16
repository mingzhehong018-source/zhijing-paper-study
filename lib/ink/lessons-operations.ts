import {type DeepLesson,p,m,callout,table,proof} from './lesson-types';

export const operationLessons:DeepLesson[]=[
{
 id:'bijection',minutes:26,sourcePages:[12,15],sourceRefs:['Definition 2.5(3), Example 2.7 and Remark 2.18 · printed pp.12–15','Teaching expansion: unique fibers, infinite examples and terminology'],
 lead:"无遗漏又无碰撞时，结果可以完整地反查来源。一一对应把两个集合的成员精准配成对。",
 sections:[
 {id:'definition',title:'Definition: exactly one source for each target',zh:'所有目标都到达，每个目标都不碰撞',summary:'单射与满射分别承担唯一性和存在性。',blocks:[
 {"type":"p","text":"假设把演奏者与编号座位配对，每人一个座位、每个座位一人，没有空座也没有共用座位，就能凭座位找回演奏者，也能凭演奏者找到座位。"},
        {"type":"p","text":"单射提供唯一性，满射提供存在性，两者合起来才是 bijection。这里是在比较对象配对，不要求编号保持距离、大小或其他结构。"},
        callout('Definition 2.5(3)',String.raw`A map $f:A\to B$ is bijective if it is both injective and surjective. Equivalently, for every $b\in B$ there exists exactly one $a\in A$ with $f(a)=b$.`),
 p(String.raw`函数定义保证每个输入恰好一个输出；双射再让每个输出也恰好一个输入。两侧的“恰好一个”方向不同，不是重复同一条件。一个没有遗漏但有碰撞的规则，仍不能无损反向恢复。`)
 ]},
 {id:'example',title:'Verify both obligations explicitly',zh:'同一个规则，需要分别证明单射与满射',summary:'代数上容易反解，也要验证范围。',blocks:[
 proof('A bijective affine map',String.raw`Define $f:\mathbb R\to\mathbb R$ by $f(x)=2x-3$.`,String.raw`Prove f is bijective.`,[
 {title:'Injectivity',body:String.raw`If $f(x)=f(y)$, then $2x-3=2y-3$, so $x=y$.`,why:'处理任意可能的输出碰撞，证明来源唯一。'},
 {title:'Surjectivity',body:String.raw`For arbitrary $b\in\mathbb R$, let $a=(b+3)/2\in\mathbb R$. Then $f(a)=b$.`,why:'对任意目标构造合法来源，证明没有遗漏。'}
 ],String.raw`Both properties hold, so f is bijective.`),
 p(String.raw`若只算出反解公式却不检查 a 在域中，满射仍未完成；若只说明每个 b 有来源，却没排除其他来源，单射仍未完成。双射要求两份不同证据。`)
 ]},
 {id:'squares',title:'The same square rule can have four different statuses',zh:'域与陪域共同决定分类',summary:'双射不能只看公式形状判断。',blocks:[
 table(['Square map','Injective','Surjective'],[
 [String.raw`$\mathbb R\to\mathbb R$`,'No','No'],
 [String.raw`$\mathbb R\to[0,\infty)$`,'No','Yes'],
 [String.raw`$[0,\infty)\to\mathbb R$`,'Yes','No'],
 [String.raw`$[0,\infty)\to[0,\infty)$`,'Yes','Yes']]),
 p(String.raw`缩小域排除了正负碰撞，缩小陪域排除了不可能达到的负目标。两种修补互不替代：前者改变需要区分的输入，后者改变必须覆盖的目标。`)
 ]},
 {id:'inverse',title:'A bijection can be reversed uniquely',zh:'唯一来源构成逆映射',summary:'反向也是函数，而非多值关系。',blocks:[
 p(String.raw`对每个 $b\in B$，把唯一满足 $f(a)=b$ 的 a 定为 $f^{-1}(b)$，就得到 $B\to A$ 的函数。于是 $f^{-1}(f(a))=a$ 且 $f(f^{-1}(b))=b$，两个往返式分别作用在不同的域上。`),
 p(String.raw`若原映射只有单射，可以先把陪域改成像集，再取得这样的双射；若只有满射，反向可能有多个来源，不能把全部来源直接当作一个实数输出。逆函数的合法性正依赖双射的两部分。`)
 ]},
 {id:'infinite',title:'A proper subset can still match every input',zh:'无限集合的一一对应不服从有限直觉',summary:'成员更少与能否配对是不同判断。',blocks:[
 p(String.raw`$f:\mathbb N\to2\mathbb N$，$f(n)=2n$ 是双射：输出相同推出 n 相同，而每个正偶数按定义都等于某个 $2n$。尽管 $2\mathbb N$ 是正整数集的真子集，它仍可以和全部正整数一一对应。`),
 p(String.raw`若将同一法则的陪域改成 $\mathbb N$，它只剩单射，因为奇数没有来源。无限集合下，单射自映射不必满射，满射自映射也不必单射，不能把有限抽屉原理的结论原样推广。`)
 ]},
 {id:'terminology',title:'Use names that preserve both conditions',zh:'术语需结合课程约定读取',summary:'one-to-one 在不同文本中有歧义。',blocks:[
 callout('Terminology',String.raw`Many texts use “one-to-one” to mean injective and “one-to-one correspondence” to mean bijective. The lecture notes use one-to-one in their bijection discussion. In proofs here, the explicit words injective, surjective and bijective identify the intended condition.`),
 p(String.raw`空集到空集的唯一映射也是双射，没有遗漏或碰撞。双射保留的是集合层面的对应结构，不自动保留次序、距离、连续性或代数运算；若研究这些额外结构，还需要对映射提出相应要求。`)
 ]}
 ],takeaways:['双射要求每个目标恰好一个来源。','两项证明分别解决存在与唯一，不能省掉其中一项。','域限制与陪域调整对单射、满射的影响不同。','双射是集合对应，不自动保留其他数学结构。'],connections:[{id:'injectivity',reason:'单射保证每个目标的来源至多一个。'},{id:'surjectivity',reason:'满射保证每个目标至少有一个来源。'},{id:'inverse',reason:'唯一来源定义合法的反向映射。'},{id:'cardinality',reason:'双射用来定义两集合等势。'}]
},
{
 id:'inverse',minutes:29,sourcePages:[13,15],sourceRefs:['Definition 2.8 and Remark 2.18 · printed pp.13–15','Teaching expansion: inverse construction, uniqueness, branches and inverse-image distinction'],
 lead:"一个操作做得出来，未必撤得回去。“撤销”能成立，取决于结果是否还保留着唯一的来路。",
 sections:[
 {
  "id": "definition",
  "title": "When is an operation really undoable?",
  "zh": "反着算之前，先问信息还在不在",
  "summary": "同时检查反向来源的存在性和唯一性。",
  "blocks": [
    {
      "type": "p",
      "text": "把一个实数先乘2、再减3，知道结果y后，可以加3再除2恢复原数。因为每个结果都只来自一个输入，反向步骤有明确答案。"
    },
    {
      "type": "math",
      "tex": "f(x)=2x-3,\\qquad h(y)=\\frac{y+3}{2},\\qquad h(f(x))=x."
    },
    {
      "type": "p",
      "text": "若操作改成平方，2与−2都会变成4。只看到4，就不能要求同一个反向函数既输出2又输出−2。写一个“相反操作”的名字，并不能补回已经丢失的正负信息。"
    },
    {
      "type": "callout",
      "title": "Inverse on the image",
      "text": "If $f:A\\to B$ is injective, then $f:A\\to f(A)$ is bijective. Define $f^{-1}:f(A)\\to A$ by assigning to b its unique source a satisfying $f(a)=b$. If f is onto B, the inverse is defined on all B.",
      "tone": "insight"
    },
    {
      "type": "p",
      "text": "像集f(A)保证每个反向输入确有来源，单射保证来源唯一。要把逆定义到整个陪域B上，还需原函数满射。接下来的验证会检查两个往返，而不只检查某一个数成功撤销。"
    }
  ]
},
 {id:'construct',title:'Solve, then check both compositions',zh:'反解公式后，验证两个往返',summary:'代数求解提供候选，往返式验证它确是逆。',blocks:[
 proof('The inverse of an affine bijection',String.raw`Let $f:\mathbb R\to\mathbb R$ be $f(x)=2x-3$. Define $h(y)=(y+3)/2$.`,String.raw`Verify $h=f^{-1}$.`,[
 {title:'Return an input',body:String.raw`For every $x\in\mathbb R$, $h(f(x))=((2x-3)+3)/2=x$.`,why:'先经过原函数再反向，必须恢复每个原输入。'},
 {title:'Return a target',body:String.raw`For every $y\in\mathbb R$, $f(h(y))=2((y+3)/2)-3=y$.`,why:'另一方向覆盖全部陪域目标，防止只在部分目标上成立。'}
 ],String.raw`The map h is the two-sided inverse of f.`),
 p(String.raw`逆变量可命名为 x 或 y，名称不重要；重要的是它现在代表原输出范围中的对象。把交换变量当成求逆的全部步骤，会隐藏定义域与分支条件。`)
 ]},
 {id:'uniqueness',title:'The inverse, when it exists, is unique',zh:'两条合法反向规则不能给不同答案',summary:'唯一性来自同一个原目标的来源唯一。',blocks:[
 proof('Uniqueness of a two-sided inverse',String.raw`Suppose $g,h:B\to A$ are both two-sided inverses of $f:A\to B$.`,String.raw`Show $g=h$.`,[
 {title:'Compare at an arbitrary target',body:String.raw`For $b\in B$, $f(h(b))=b$ and $g(f(a))=a$ for all $a\in A$. Therefore $g(b)=g(f(h(b)))=h(b)$.`,why:'把 h(b) 作为合法 A 输入，使用 g 的恢复性质。'},
 {title:'Conclude equality of maps',body:String.raw`The two maps have the same domain and codomain and agree at every b, so $g=h$.`,why:'逐点相同加上同一类型，才能得到映射相等。'}
 ],String.raw`A two-sided inverse is unique.`)
 ]},
 {
  "id": "branches",
  "title": "A branch restriction creates a reversible map",
  "zh": "平方的逆为何只取一支",
  "summary": "先去掉碰撞，再反向。",
  "blocks": [
    {
      "type": "p",
      "text": "$f:[0,\\infty)\\to[0,\\infty)$，$f(x)=x^2$ 的逆是非负根号。若域改成 $(-\\infty,0]$，逆则为 $y\\mapsto-\\sqrt y$。在整个实数域上，平方没有单值逆，因为正目标有两个来源。"
    },
    {
      "type": "math",
      "tex": "\\sqrt{x^2}=|x|\\quad(x\\in\\mathbb R),\\qquad\\sqrt{x^2}=x\\quad(x\\ge0)."
    },
    {
      "type": "p",
      "text": "两个往返式必须保留各自范围，不能把只在非负域成立的恢复式推广到负输入。这种分支选择也出现在反三角函数中，并非根号独有的例外。"
    },
    {
      "type": "p",
      "text": "所以平方在非负半轴上能用平方根撤销，平方在整条实轴上却不能。改变的是允许的原输入范围；用一个分支找回非负来源，并不代表恢复了整条实轴上的全部来源。"
    }
  ]
},
 {id:'notation',title:'Three meanings that must not be mixed',zh:'逆函数、原像、倒数',summary:'根据输入对象的类型辨认符号。',blocks:[
 table(['Expression','Meaning','Required condition'],[
 [String.raw`$f^{-1}(b)$ as an inverse value`,'The unique source of b','f is injective and b lies in its image.'],
 [String.raw`$f^{-1}(C)$ as an inverse image`,'All inputs whose output lies in C','Any function; C is a target subset.'],
 [String.raw`$1/f(x)$`,'The reciprocal of a scalar output','The scalar output is nonzero.']]),
 p(String.raw`例如 $f(x)=2x$ 的逆是 $y/2$，而倒数是 $1/(2x)$，两者法则与域都不同。即使 f 没有逆函数，$f^{-1}(\{b\})$ 仍然是定义良好的纤维集合；不要因相同上标就额外假定可逆。`)
 ]},
 {id:'one-sided',title:'One reversal does not guarantee the other',zh:'只有一个往返式，还差一项保证',summary:'左逆控制单射，右逆控制满射。',blocks:[
 p(String.raw`若 $g\circ f=\operatorname{id}_A$，则 f 单射：相等输出经 g 作用恢复成相等输入。若 $f\circ g=\operatorname{id}_B$，则 f 满射：每个 b 都由 g(b) 到达。只有这两个式子一起成立，才得到完整双射。`),
 p(String.raw`在一般集合上，从满射“选择每个纤维一个代表”构造右逆涉及选择问题，不能把任意选择当作完全无条件的证明。本节只使用已经给定的左右逆或具体构造；在可数枚举中可用最小指标避免任意选择。`)
 ]}
 ],takeaways:[
  "逆函数需要反向来源存在且唯一；先确认范围与信息，再写反解公式并验证两个往返。",
  "求出候选公式后应验证两个方向的恢复式。",
  "逆函数唯一，分支限制决定哪条反向规则合法。",
  "逆函数、集合原像与数值倒数是不同对象。"
],connections:[{id:'bijection',reason:'来源存在且唯一保证可逆。'},{id:'preimage',reason:'原像是集合操作，不要求单值逆。'},{id:'identity',reason:'两个往返式的目标是对应域上的恒等映射。'},{id:'composition-properties',reason:'复合的逆需要把恢复次序反转。'}]
},
{
 id:'restriction',minutes:25,sourcePages:[13,13],sourceRefs:['Definition 2.9 and Example 2.10 · printed p.13','Source correction: the sine grid uses inputs nπ/2, not nπ','Teaching expansion: property preservation, corestriction and relative-domain behavior'],
 lead:"函数限制只减少允许输入，不改变保留输入处的输出，也不自动改变陪域。删掉一些输入后，单射与满射需要重新检查。",
 sections:[
 {
  "id": "definition",
  "title": "Keep the rule, reduce the domain",
  "zh": "输入范围缩小，原有取值保留",
  "summary": "先确认新定义域是原定义域的子集。",
  "blocks": [
    {
      "type": "callout",
      "title": "Definition 2.9",
      "text": "For $f:A\\to B$ and $E\\subseteq A$, define the restriction $f|_E:E\\to B$ by $(f|_E)(x)=f(x)$ for $x\\in E$.",
      "tone": "insight"
    },
    {
      "type": "p",
      "text": "若E包含旧定义域之外的点，就需要为那些点额外规定输出，这是延拓而非限制。限制也不同于缩小陪域：前者删输入，后者改变声明的输出范围。下面用平方函数分别检查这些变化会影响什么。"
    }
  ]
},
 {id:'squares',title:'Restriction can remove collisions but lose targets',zh:'限制可能恢复单射，也可能破坏满射',summary:'两种性质由不同量词控制。',blocks:[
 p(String.raw`实数平方到非负实数是满射但非单射；限制域为非负半轴后，仍满射且成为单射。若进一步限制到 $[0,1]$ 而陪域仍为非负实数，就只保留单射，因大于一的目标被遗漏。`),
 proof('Injectivity survives restriction',String.raw`Assume $f:A\to B$ is injective and $E\subseteq A$.`,String.raw`Show $f|_E$ is injective.`,[
 {title:'Use the same collision condition',body:String.raw`Let $x,y\in E$ with $(f|_E)(x)=(f|_E)(y)$. Then $f(x)=f(y)$ and both inputs belong to A.`,why:'新域的任意碰撞也是旧域中的合法碰撞。'},
 {title:'Apply the original guarantee',body:String.raw`Injectivity of f gives $x=y$. Hence the restriction has no distinct equal-output inputs.`,why:'减少输入不能制造原来不存在的碰撞。'}
 ],String.raw`Every restriction of an injective map is injective.`)
 ]},
 {id:'sine-grid',title:'A discrete restriction of sine',zh:'三角函数网格上的值怎样读取',summary:'明确输入是 nπ/2，再按整数余类分类。',blocks:[
 m(String.raw`E=\frac\pi2\mathbb Z,\qquad (\sin|_E)(n\pi/2)=\begin{cases}0,&n\in2\mathbb Z,\\1,&n\in4\mathbb Z+1,\\-1,&n\in4\mathbb Z+3.\end{cases}`),
 p(String.raw`当 n 是偶数，输入是整倍数 π，正弦为零；当 n 余一或余三时，输入分别落在正弦的正峰或负峰。讲义 Example 2.10 中输入行写成 nπ，会与这一三值分类冲突；按原先声明的网格，正确输入应是 $n\pi/2$。`),
 p(String.raw`这个限制的像是 $\{-1,0,1\}$，但按原定义陪域仍可为实数。若改陪域为三点像集，又做了一次目标调整，不能把它和单纯限制定义域混为一件事。`)
 ]},
 {id:'corestriction',title:'Restricting inputs differs from narrowing the target',zh:'定义域限制与陪域缩减',summary:'来源与目标的操作各有合法性要求。',blocks:[
 table(['Operation','Changed data','Requirement'],[
 ['Restriction','Domain A becomes E','E is a subset of A.'],
 ['Corestriction','Codomain B becomes C','All existing outputs lie in C.'],
 ['Extension','Domain becomes larger','New input values must be assigned consistently.']]),
 p(String.raw`把陪域改成像集永远得到满射；但若 C 太小，漏掉已经存在的某个输出，规则就不再是到 C 的函数。输入限制只删除配对，目标缩减则不删旧配对，因此二者不能用同一个“缩小”直觉代替检查。`)
 ]},
 {id:'subsets',title:'Nested restrictions are consistent',zh:'层层缩小范围，值不会发生冲突',summary:'同一原法则在交叠输入上保持一致。',blocks:[
 m(String.raw`F\subseteq E\subseteq A\quad\Longrightarrow\quad(f|_E)|_F=f|_F.`),
 p(String.raw`任取 x 属于 F，两次限制与直接限制都输出 f(x)，域与陪域也相同，所以映射相等。若两条限制在重叠输入上来自同一 f，它们自然一致；反过来拼接不同局部规则，必须检查重叠处是否给同一个输出。`)
 ]},
 {id:'local',title:'Relative domains change the nearby inputs',zh:'局部性质也依赖允许靠近的方向',summary:'限制不仅影响单满射，还改变分析任务的范围。',blocks:[
 p(String.raw`狄利克雷函数限制到有理数域变成常值一，限制到无理数域变成常值零。原来在实数域处处不连续，不代表这些限制也不连续；相对域里允许的附近输入已经改变。`),
 p(String.raw`这种变化不允许反向推理：一个限制有好性质，不保证原函数在全部域有同样性质。证明中始终写清“在哪个集合上”，可以避免把一个局部结果误当成全局结论。`)
 ]}
 ],takeaways:['限制保留原值和陪域，只减少输入。','单射传给任何限制，满射可能因来源被删除而丢失。','正弦网格分类要使用 nπ/2 的正确输入。','域限制、陪域缩减与延拓是三种不同操作。'],connections:[{id:'injectivity',reason:'限制可删除碰撞而不会新造碰撞。'},{id:'domain-image',reason:'减少来源会缩小实际像。'},{id:'dirichlet',reason:'限制域可将复杂全域行为化为常值。'},{id:'inverse',reason:'选择单射分支使逆函数合法。'}]
},
{
 id:'function-algebra',minutes:27,sourcePages:[13,14],sourceRefs:['Definition 2.11, Remark 2.12 and Example 2.13 · printed pp.13–14','Teaching expansion: quotients, empty common domains, zero divisors and distinct operations'],
 lead:"把两个输出相加或相除之前，要确认它们来自同一个合法输入。公式的组合也有范围条件。",
 sections:[
 {id:'pointwise',title:'Definitions are pointwise',zh:'同一个 x，先分别求值再运算',summary:'加法与乘法不是复合。',blocks:[
 {"type":"p","text":"设想利润等于收入减成本，两份模型必须都能处理当前销量；再计算利润率时，还需要所选分母不为零。只写一个漂亮公式并没有消除这些条件。"},
        {"type":"p","text":"和、积通常先定义在两个函数定义域的交集上；商还要剔除分母零点。先找共同合法输入，再使用逐点运算规则。"},
        callout('Definition 2.11',String.raw`For $f,g:A\to\mathbb R$, define $(f+g)(x)=f(x)+g(x)$ and $(fg)(x)=f(x)g(x)$ for every $x\in A$.`),
 p(String.raw`$fg$ 在这里表示输出乘积，而不是 $f(g(x))$。例如 f(x)=x+1、g(x)=2x，乘积是 $2x(x+1)$，而复合 $f\circ g$ 是 $2x+1$。同样的符号邻接在不同语境可能有其他约定，必须看定义。`)
 ]},
 {id:'domain',title:'The common input domain comes first',zh:'定义域先取交集，商再排除零分母',summary:'双方值同时存在，才有资格运算。',blocks:[
 m(String.raw`\operatorname{Dom}(f+g)=\operatorname{Dom}(fg)=A\cap B,\qquad\operatorname{Dom}(f/g)=\{x\in A\cap B:g(x)\ne0\}.`),
 p(String.raw`这里按原公式在共同域定义新的运算。$\sqrt x+\sqrt{-x}$ 的共同域只有 $\{0\}$，所以仍可定义一个单点域上的函数。$\sqrt x$ 与 $\sqrt{-x-1}$ 的域没有交点；按允许空映射的集合论约定，也有空域上的和，但没有任何实数输入能实际求值。`),
 p(String.raw`讲义 Example 2.13 的“不能相加”指没有共同的非空输入范围，不应误读为集合论禁止定义空域映射。这个区别保留课程计算意图，也与前面空函数的定义一致。`)
 ]},
 {id:'worked',title:'A quotient with all restrictions visible',zh:'一个同时含根式和除法的例子',summary:'约去形式因子后，域依旧保留。',blocks:[
 proof('Domain of a pointwise quotient',String.raw`Let $f(x)=\sqrt{x}$ on $[0,\infty)$ and $g(x)=x-1$ on $\mathbb R$.`,String.raw`Determine the domain of $f/g$.`,[
 {title:'Combine definedness conditions',body:String.raw`Both values exist exactly when $x\ge0$. Division also requires $x-1\ne0$.`,why:'先保证分子分母可计算，再保证分母不为零。'},
 {title:'Describe the resulting domain',body:String.raw`Thus the domain is $[0,1)\cup(1,\infty)$, and the value there is $\sqrt{x}/(x-1)$.`,why:'端点零合法，一因零分母被删除。'}
 ],String.raw`The quotient is a real-valued map on precisely that stated common domain.`)
 ]},
 {id:'laws',title:'Scalar algebra transfers at each input',zh:'固定输入后，使用实数运算律',summary:'函数相等要逐点相等并保留相同范围。',blocks:[
 m(String.raw`f+g=g+f,\qquad f(g+h)=fg+fh\qquad\text{for real-valued maps on the same domain}.`),
 p(String.raw`这里 f(g+h) 是逐点乘法记号，不是复合；为避免混淆也可写 $f\cdot(g+h)$。对任意 x 代入，左边变成 $f(x)(g(x)+h(x))$，实数分配律给出右边值，因此整个映射相等。`),
 p(String.raw`若不同表达式分别使用不同自然域，即使代数值在重叠处一致，也不能直接说两个声明的函数相等。先限制到共同范围，或明确做延拓，才能合法比较。`)
 ]},
 {id:'zero-product',title:'A zero product need not have a zero factor map',zh:'每个点上至少一边为零，不等于整条函数一边为零',summary:'逻辑分支可以随着输入变化。',blocks:[
 p(String.raw`取 $f(x)=\max\{x,0\}$，$g(x)=\max\{-x,0\}$。正输入时 g 为零，负输入时 f 为零，零点两者都零，所以 $fg$ 是零函数；但 f(1)=1，g(-1)=1，两条因子函数都不是零函数。`),
 m(String.raw`\forall x\,[f(x)=0\lor g(x)=0]\quad\not\!\Longrightarrow\quad(\forall x\,f(x)=0)\lor(\forall x\,g(x)=0).`),
 p(String.raw`实数本身没有零因子，但实值函数组成的代数可以有。区别来自“哪个分支成立”可依赖 x。把逐点条件错误提成全局条件，仍然是量词作用范围的错误，而不是实数代数突然失效。`)
 ]},
 {id:'higher',title:'Keep operations and analytic properties separate',zh:'定义运算，不自动证明极限或连续性规律',summary:'代数结构是后续分析定理的基础，不是那些定理本身。',blocks:[
 p(String.raw`两个连续函数的和与积连续，需要根据连续定义证明；函数商的连续性还要保护分母非零。当前定义只保证每个允许输入处有唯一合法数值，不负责给出附近误差如何变化。`),
 p(String.raw`对数值倒数 $1/f$ 与逆映射 $f^{-1}$ 也要保持区分：前者按点除法，域排除零输出；后者需要从目标找回输入，依赖单射与像范围。把操作类型写清，才能安全使用后续定理。`)
 ]}
 ],takeaways:['逐点运算使用同一个输入，和复合是不同操作。','共同域取交，商还需排除零分母。','运算律逐点成立，但映射相等仍需相同范围。','零乘积函数不强迫某条因子整体为零。'],connections:[{id:'elementary-functions',reason:'根式、分母与约分都需保留定义域。'},{id:'composition',reason:'输出乘积不同于先后套用映射。'},{id:'quantifiers',reason:'逐点选择分支不等于存在一个全局分支。'},{id:'inverse',reason:'数值倒数不等于反向映射。'}]
},
{
 id:'composition',minutes:27,sourcePages:[14,14],sourceRefs:['Definition 2.14 and Examples 2.15–2.16 · printed p.14','Teaching clarification: image containment is the essential evaluation condition','Teaching expansion: typed chains, domains, noncommutativity and associativity'],
 lead:"先打八折再减20元，与先减20元再打八折，为什么商家算出的账不同？复合记录的是处理顺序，交换步骤就已经换了规则。",
 sections:[
 {
  "id": "definition",
  "title": "The order of two discounts changes the result",
  "zh": "从同一个输入出发，检查哪一步先接手",
  "summary": "顺序之外，还要检查中间结果是否被下一步接受。",
  "blocks": [
    {
      "type": "p",
      "text": "只在金额足够大、两种规则都合法的范围讨论：原价100，先乘0.8再减20得到60；先减20再乘0.8得到64。每一步本身都清楚，两个过程也都能执行，结果仍不同。"
    },
    {
      "type": "math",
      "tex": "f(x)=0.8x,\\quad g(x)=x-20:\\qquad(g\\circ f)(100)=60,\\qquad(f\\circ g)(100)=64."
    },
    {
      "type": "p",
      "text": "g∘f先做右边的f，再把f(x)交给g；记号从内向外读，流程从输入向输出走。若某步的结果不在下一步的定义域里，整个复合在该输入处就不合法。下面把顺序与范围分别检查。"
    },
    {
      "type": "callout",
      "title": "Definition 2.14",
      "text": "For maps $f:A\\to B$ and $g:B\\to C$, define $g\\circ f:A\\to C$ by $(g\\circ f)(a)=g(f(a))$.",
      "tone": "insight"
    }
  ]
},
 {id:'domain',title:'Every intermediate value must be admissible',zh:'核心条件是实际像能进入下一层定义域',summary:'匹配的陪域是方便的充分条件，不是唯一情形。',blocks:[
 m(String.raw`\operatorname{Dom}(g\circ f)=\{x\in\operatorname{Dom}(f):f(x)\in\operatorname{Dom}(g)\}.`),
 p(String.raw`讲义用 f 的陪域包含在 g 的定义域内来保证整个原域都可复合。实际求值所需的最弱条件是 $f(A)\subseteq\operatorname{Dom}(g)$，即所有真正输出都合法；即使声明陪域更大，只要未实际到达非法点，逐点评价仍可进行，并可先调整中间陪域明确类型。`),
 p(String.raw`例如 f:实数到实数，f(x)=x²；g:非负实数到实数，g(y)=√y。f 的声明陪域不包含在 g 的域中，但实际像完全在其中，因此 g(f(x)) 对全部实数合法。这说明不能把方便的类型匹配条件误写成必要条件。`)
 ]},
 {id:'example',title:'Compute and retain the domain',zh:'化简后的公式不允许偷换原来的范围',summary:'相反次序可能给出不同域和不同值。',blocks:[
 table(['Order for f(x)=x² and g(x)=√x','Domain','Value'],[
 [String.raw`$g\circ f$`,String.raw`$\mathbb R$`,String.raw`$|x|$`],
 [String.raw`$f\circ g$`,String.raw`$[0,\infty)$`,String.raw`$x$`]]),
 p(String.raw`第二行的表达式化简为 x，但输入负数仍不合法，因为第一步根号已经无法在实数中计算。第一行不能无条件写成 x，因为根号取非负根。复合同时考验输入条件与分支信息。`)
 ]},
 {id:'noncommute',title:'Even when both orders exist, they differ',zh:'两条流程都合法，也不必可交换',summary:'一个数值反例就能区分两条映射。',blocks:[
 p(String.raw`取 f(x)=x+1、g(x)=2x，均从实数到实数。$g\circ f$ 的值是 $2x+2$，$f\circ g$ 的值是 $2x+1$，例如在零处分别为二和一。不存在定义域问题，次序仍然改变输出。`),
 p(String.raw`逐点乘法可以使用实数交换律，但复合不是乘法。不能看到相邻两个函数符号，就把一个运算的性质转移给另一个运算。证明复合恒等式时，最稳妥的是取任意输入并真正追踪每一步值。`)
 ]},
 {id:'associativity',title:'Associativity preserves a fixed order',zh:'结合律改括号，不改先后',summary:'匹配链中的复合可以重新分组。',blocks:[
 proof('Associativity of composition',String.raw`Let $f:A\to B$, $g:B\to C$ and $h:C\to D$.`,String.raw`Prove $h\circ(g\circ f)=(h\circ g)\circ f$.`,[
 {title:'Check a common input',body:String.raw`For arbitrary $a\in A$, all three stages are defined. The first expression gives $h((g\circ f)(a))=h(g(f(a)))$.`,why:'类型链保证中间值合法，再按定义展开。'},
 {title:'Evaluate the other grouping',body:String.raw`The second expression gives $(h\circ g)(f(a))=h(g(f(a)))$. Both maps have domain A and codomain D and agree everywhere.`,why:'两边分组不同，实际先后仍是 f、g、h。'}
 ],String.raw`Thus composition is associative on the matching chain.`)
 ]},
 {id:'higher',title:'A composite claim has several proof obligations',zh:'复合的值、范围和性质需要逐层检查',summary:'组合已有映射时不丢失中间类型。',blocks:[
 p(String.raw`复合的像是 $g(f(A))$，不是通常的 $f(g(A))$；复合原像满足 $(g\circ f)^{-1}(E)=f^{-1}(g^{-1}(E))$，顺序由目标条件先拉回 g 再拉回 f 决定。每个括号内的集合需要落在对应陪域内。`),
 p(String.raw`单射、满射与逆函数在复合下的规律，会通过同一条链证明。始终保留输入流向，比根据公式外观记口诀更可靠，也能提前发现声明中不匹配的范围。`)
 ]}
 ],takeaways:['g∘f 先执行右边的 f，再执行 g。','实际中间像必须落入下一层域，匹配陪域是方便的充分条件。','复合不交换，化简不自动扩展原域。','结合律只重分组，不改变操作先后。'],connections:[{id:'domain-image',reason:'实际像决定中间输入是否全部合法。'},{id:'elementary-functions',reason:'嵌套根式与分支需要保持正确范围。'},{id:'identity',reason:'恒等映射是复合的单位。'},{id:'composition-properties',reason:'单满射与可逆性需要按链逐步论证。'}]
},
{
 id:'identity',minutes:24,sourcePages:[14,15],sourceRefs:['Definition 2.17 and Remark 2.18 · printed pp.14–15','Teaching expansion: domain-sensitive units, inclusions and one-sided inverses'],
 lead:"恒等映射把每个对象原样送回，是判断一段操作是否完整恢复输入的基准。它必须注明作用在哪个集合上。",
 sections:[
 {
  "id": "definition",
  "title": "The reference map for full recovery",
  "zh": "法则是不改变，范围仍要写清",
  "summary": "用指定集合上的恒等映射表达两个过程的完整往返。",
  "blocks": [
    {
      "type": "callout",
      "title": "Definition 2.17",
      "text": "For a set A, define $\\operatorname{id}_A:A\\to A$ by $\\operatorname{id}_A(a)=a$.",
      "tone": "insight"
    },
    {
      "type": "p",
      "text": "$\\operatorname{id}_{\\mathbb R}$ 与 $\\operatorname{id}_{[0,1]}$ 都使用 $x\\mapsto x$，但定义域、陪域不同。对 $f:A\\to B$，前后复合分别用 $\\operatorname{id}_A$ 与 $\\operatorname{id}_B$，不能省掉范围后任意混用。"
    }
  ]
},
 {id:'unit',title:'Identity is a unit for composition',zh:'在正确的一侧，使用正确集合上的单位',summary:'左边对输出范围恒等，右边对输入范围恒等。',blocks:[
 proof('The two unit laws',String.raw`Let $f:A\to B$.`,String.raw`Show $\operatorname{id}_B\circ f=f$ and $f\circ\operatorname{id}_A=f$.`,[
 {title:'Identity after the map',body:String.raw`For $a\in A$, $(\operatorname{id}_B\circ f)(a)=\operatorname{id}_B(f(a))=f(a)$.`,why:'f(a) 属于 B，所以使用 B 上的恒等映射。'},
 {title:'Identity before the map',body:String.raw`For $a\in A$, $(f\circ\operatorname{id}_A)(a)=f(\operatorname{id}_A(a))=f(a)$. Both sides have the same domain and codomain.`,why:'输入原样保留，然后继续使用 f，类型也保持一致。'}
 ],String.raw`The identity maps are the appropriate left and right units.`)
 ]},
 {id:'inclusion',title:'An inclusion is not the identity map on its source',zh:'同样不改元素，陪域却可能更大',summary:'像与陪域的差别仍然重要。',blocks:[
 p(String.raw`若 $E\subseteq A$，自然包含 $i:E\to A$ 也将 x 送到 x，但其像是 E。若 E 是真子集，i 不是到 A 的满射；$\operatorname{id}_E:E\to E$ 则总是双射。法则相同不抹去陪域差别。`),
 m(String.raw`f|_E=f\circ i\qquad\text{for }i:E\hookrightarrow A.`),
 p(String.raw`这个式子把限制写成先把 E 中输入作为 A 中输入，再应用 f。它不是额外计算公式，而是让映射操作之间的关系以类型匹配的复合表达出来。`)
 ]},
 {id:'inverse',title:'Two identities characterize an inverse',zh:'输入与输出各有一条恢复保证',summary:'两个式子不是可以随意替换的一句。',blocks:[
 m(String.raw`g\circ f=\operatorname{id}_A,\qquad f\circ g=\operatorname{id}_B\qquad(g:B\to A).`),
 p(String.raw`第一条恢复全部 A 输入，第二条覆盖并恢复全部 B 目标。第一条单独推出 f 单射，第二条单独推出 f 满射。把两者合在一起，才能宣布 g 是 f 的双侧逆。`)
 ]},
 {id:'one-sided-example',title:'A checked example of only one identity',zh:'一个方向恢复，不代表另一个方向也恢复',summary:'集合大小不同也能有一侧的复合单位。',blocks:[
 p(String.raw`令 $A=\{0\}$、$B=\{0,1\}$，f 为包含映射，g:B→A 为常值零。则 $g(f(0))=0$，所以 $g\circ f=\operatorname{id}_A$。但 $f(g(1))=0\ne1$，所以另一个方向失败，f 不是满射。`),
 p(String.raw`把这对映射的角色互换，就得到一个满射且有右逆、却不是单射的例子。两条恒等式分别检查不同信息，不能根据图中“有返回箭头”就猜测双射。`)
 ]},
 {id:'higher',title:'Identity states what counts as full recovery',zh:'恢复的是对象本身，不只是某个相似特征',summary:'单位映射提供可核查的比较标准。',blocks:[
 p(String.raw`若两个输入被原映射合并，任何单值后续映射都不可能把这个同一输出同时恢复成两个不同原输入。因此左逆不可能存在；恒等式表达的不只是输出看起来相近，而是每个输入必须被精确恢复。`),
 p(String.raw`在空集上，唯一的空映射也就是空集的恒等映射。这保持单位律与逆函数定理的统一形式，不需要因为没有元素就额外排除这个集合。`)
 ]}
 ],takeaways:['恒等映射必须注明所在集合。','复合左单位作用在输出范围，右单位作用在输入范围。','包含映射与源集合上的恒等映射有不同陪域。','两条恢复式分别控制单射与满射，不能省略一侧。'],connections:[{id:'composition',reason:'恒等映射是匹配复合的单位。'},{id:'restriction',reason:'限制可通过自然包含再复合来表达。'},{id:'inverse',reason:'双侧逆由两个域上的恒等式验证。'}]
},
{
 id:'composition-properties',minutes:32,sourcePages:[14,15],sourceRefs:['Remark 2.18 and Exercise 2.19 · printed pp.14–15','Teaching expansion: composition preservation, cancellation, converse limits and inverse order'],
 lead:"多个过程可以重新分组，未必可以调换顺序。结合律只改变括号，不改变信息流经各步的先后。",
 sections:[
 {id:'setup',title:'Keep a matching chain throughout',zh:'固定 A→B→C，再讨论性质',summary:'所有推导都必须使用同一条合法复合链。',blocks:[
 {"type":"p","text":"先给数量加一，再翻倍，与先翻倍再加一通常不同；但按固定次序执行三个步骤时，先把前两步当作一组，或把后两步当作一组，最终逐步输入相同。"},
        {"type":"p","text":"composition 的结合律依赖两边都合法，并保持 f、g、h 的次序。下面逐点展开同一个输入，区分 associativity 与通常不成立的 commutativity。"},
        callout('Setup',String.raw`Let $f:A\to B$ and $g:B\to C$. The composite is $g\circ f:A\to C$. We examine injectivity, surjectivity and invertibility with these declared domains and codomains.`),
 p(String.raw`结论中的“f 单射”“g 满射”分别涉及不同范围。复合只访问 g 在 f(A) 上的行为，所以整体可能看不到 B 中其他输入的碰撞；同时复合不必让 f 覆盖整个 B，就可能借 g 抵达全部 C。`)
 ]},
 {id:'injective',title:'Composition preserves injectivity',zh:'两次都不合并输入，整体也不合并',summary:'相等输出先经过外层单射取消，再经过内层取消。',blocks:[
 proof('The composite of injections',String.raw`Assume f and g are injective.`,String.raw`Prove $g\circ f$ is injective.`,[
 {title:'Cancel the outer map',body:String.raw`If $g(f(a_1))=g(f(a_2))$, injectivity of g gives $f(a_1)=f(a_2)$.`,why:'两个中间值都在 B 内，满足外层单射的适用范围。'},
 {title:'Cancel the inner map',body:String.raw`Injectivity of f then gives $a_1=a_2$.`,why:'按链反向恢复信息，完成对任意输入碰撞的排除。'}
 ],String.raw`Hence the composite is injective.`),
 p(String.raw`若只知道复合单射，仍可推出 f 单射：f 输入一旦合并，外层不可能重新区分它们。但不能一般推出 g 在全部 B 上单射，因为 f 未必访问所有中间输入。`)
 ]},
 {id:'surjective',title:'Composition preserves surjectivity',zh:'目标先找到中间来源，再找到原来源',summary:'两次存在性构造按目标反向进行。',blocks:[
 proof('The composite of surjections',String.raw`Assume f and g are surjective.`,String.raw`Prove $g\circ f$ is surjective.`,[
 {title:'Reach the final target from B',body:String.raw`Fix arbitrary $c\in C$. Since g is onto, choose $b\in B$ with $g(b)=c$.`,why:'任意最终目标先由外层满射提供中间见证。'},
 {title:'Reach that intermediate value from A',body:String.raw`Since f is onto, choose $a\in A$ with $f(a)=b$. Then $g(f(a))=g(b)=c$.`,why:'再为这个特定中间见证寻找输入，完整验证复合输出。'}
 ],String.raw`Every c is reached by the composite.`),
 p(String.raw`若只知道复合满射，则 g 必满射，因为每个最终目标已有一个 f(a) 作为 B 中来源。但 f 未必覆盖全部 B，只需到达一批足以被 g 映到全部 C 的中间值。`)
 ]},
 {id:'counterexample',title:'A bijective composite need not have bijective factors',zh:'整体可逆，也可能隐藏中间冗余',summary:'一个有限例子同时说明反向推断的边界。',blocks:[
 p(String.raw`取 $A=C=\{0\}$、$B=\{0,1\}$，令 f(0)=0，g(0)=g(1)=0。复合是单点集上的恒等映射，因而双射；f 不是满射，g 不是单射。它们恰好保留了整体能强迫的那两项：f 单射，g 满射。`),
 p(String.raw`若再有额外条件，部分反向结论可恢复。例如复合单射且 f 满射，就能让任何 B 中输入来自 A，从而推出 g 单射。证明时必须明确补充条件在哪里用于提供中间见证，不能把可恢复的特殊情况当普遍结论。`)
 ]},
 {id:'inverse-order',title:'The inverse reverses the processing order',zh:'先做的最后撤回，后做的最先撤回',summary:'双射复合的逆不按原顺序排列。',blocks:[
 proof('Inverse of a composite',String.raw`Assume f and g are bijections. Let $h=f^{-1}\circ g^{-1}:C\to A$.`,String.raw`Prove $h=(g\circ f)^{-1}$.`,[
 {title:'Recover an original input',body:String.raw`For $a\in A$, $h(g(f(a)))=f^{-1}(g^{-1}(g(f(a))))=f^{-1}(f(a))=a$.`,why:'先取消最后执行的 g，再取消最先执行的 f。'},
 {title:'Recover a final target',body:String.raw`For $c\in C$, $g(f(h(c)))=g(f(f^{-1}(g^{-1}(c))))=g(g^{-1}(c))=c$.`,why:'另一个往返式保证全部目标也被恢复，范围按 C→B→A 匹配。'}
 ],String.raw`Thus $(g\circ f)^{-1}=f^{-1}\circ g^{-1}$.`)
 ]},
 {id:'cancellation',title:'Cancellation requires the correct property on the correct side',zh:'约去左边需单射，约去右边需满射',summary:'全范围信息由不同条件保证。',blocks:[
 m(String.raw`g\circ f_1=g\circ f_2,\ g\text{ injective}\Rightarrow f_1=f_2.`),
 m(String.raw`g_1\circ f=g_2\circ f,\ f\text{ surjective}\Rightarrow g_1=g_2.`),
 p(String.raw`第一式逐输入用 g 单射取消共同外层。第二式则先取任意 B 目标 b，用 f 满射找到 a 使 f(a)=b，再从复合相等得到 $g_1(b)=g_2(b)$。没有满射，复合只比较了 g 在像集上的值，不足以控制全部 B。`),
 p(String.raw`这些规则把单射理解成“可以恢复输入差异”，把满射理解成“检查像集就覆盖全部目标”。正向保留、反向推断、逆顺序和取消，都可以从这两个职责重新推导，而不必分别死记。`)
 ]}
 ],takeaways:['单射与满射都在合法复合下保留。','复合单射只强迫内层单射，复合满射只强迫外层满射。','可逆复合不必有两个双射因子。','逆函数反转操作次序，取消规则分别依赖单射与满射。'],connections:[{id:'injectivity',reason:'单射提供取消共同外层的依据。'},{id:'surjectivity',reason:'满射把像集上的信息扩展到全部目标。'},{id:'inverse',reason:'两个方向的恢复式验证逆复合次序。'},{id:'identity',reason:'有限反例与可逆性都通过恒等映射核对。'}]
}
];
