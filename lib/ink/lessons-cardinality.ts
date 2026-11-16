import {type DeepLesson,p,m,callout,table,proof} from './lesson-types';

export const cardinalityLessons:DeepLesson[]=[
{
 id:'cardinality',minutes:29,sourcePages:[15,16],sourceRefs:['Definitions 2.20–2.21 and Example 2.23 · printed pp.15–16','Teaching expansion: equivalence properties, infinite intervals and the limits of infinity notation'],
 lead:"一厘米长的线段与一公里长的线段，可以拥有同样多的点。长度相差十万倍，为什么数量却能完整配对？",
 sections:[
 {
  "id": "definitions",
  "title": "A longer interval need not contain more points",
  "zh": "测量长度，与比较成员数量是两种尺度",
  "summary": "用明确配对替代“看起来多”的判断。",
  "blocks": [
    {
      "type": "p",
      "text": "先把两段理想化为[0,1]与[0,100000]。让左边每个x对应右边100000x，右边每个y又由y/100000找到唯一来源：不撞车，不漏点。它们长度不同，基数却相等。"
    },
    {
      "type": "math",
      "tex": "f:[0,1]\\to[0,100000],\\qquad f(x)=100000x,\\qquad f^{-1}(y)=y/100000."
    },
    {
      "type": "p",
      "text": "基数只问能否一一对应，不保留距离，也不要求成员名字相同。比较大小时可以先寻找单射；宣称等势时需要双射。有限集合的“删掉一部分就一定变少”到了无限集合，也必须重新用映射检查。"
    },
    {
      "type": "callout",
      "title": "Definition 2.21",
      "text": "Write $|A|\\le|B|$ if an injection $A\\to B$ exists, and $|A|=|B|$ if a bijection $A\\to B$ exists. Equal cardinality does not mean that A and B have the same members.",
      "tone": "insight"
    }
  ]
},
 {id:'finite-infinite',title:'A proper subset can have the same size',zh:'无限配对与有限删减的直觉不同',summary:'给出双射，而不是只说元素很多。',blocks:[
 proof('Positive integers and nonnegative integers',String.raw`The course takes $\mathbb N=\{1,2,\ldots\}$. Let $\mathbb N_0=\{0,1,2,\ldots\}$.`,String.raw`Prove $|\mathbb N|=|\mathbb N_0|$.`,[
 {title:'Define and check injectivity',body:String.raw`Set $f(n)=n-1$. Its values lie in $\mathbb N_0$. If $f(m)=f(n)$, then $m-1=n-1$, so $m=n$.`,why:'先验证合法映射，再排除碰撞。'},
 {title:'Check surjectivity',body:String.raw`For any $k\in\mathbb N_0$, the positive integer $n=k+1$ satisfies $f(n)=k$.`,why:'新增的零也有来源，所有目标均被覆盖。'}
 ],String.raw`The shift is a bijection, even though N is a proper subset of N₀.`),
 p(String.raw`有限集合上，删去成员会改变个数；无限集合则可能通过整体重新编号让出位置。这个例子没有证明所有无限集合一样大，它只证明这两个指定集合之间有双射。`)
 ]},
 {id:'relations',title:'Why equinumerosity behaves like equality of size',zh:'反身、对称与传递都来自映射结构',summary:'基数相等由可逆对应支撑。',blocks:[
 table(['Property','Witness'],[
 [String.raw`$|A|=|A|$`,String.raw`$\operatorname{id}_A$.`],
 [String.raw`$|A|=|B|\Rightarrow|B|=|A|$`,'The inverse of the given bijection.'],
 [String.raw`$|A|=|B|,|B|=|C|\Rightarrow|A|=|C|$`,'The composite of the two bijections.']]),
 p(String.raw`基数比较也有传递性，因为两个单射复合仍单射。两个方向各有单射是否足以得到双射，则不是定义本身，必须使用 Cantor–Bernstein 定理。熟悉的大小符号容易让人跳过这项实质证明。`)
 ]},
 {id:'interval',title:'Length is not cardinality',zh:'有限长度区间与整条实轴也可等势',summary:'不同几何尺度仍能建立完整对应。',blocks:[
 proof('An open interval matches the real line',String.raw`Define $f:\mathbb R\to(-1,1)$ by $f(x)=x/(1+|x|)$ and $h:(-1,1)\to\mathbb R$ by $h(y)=y/(1-|y|)$.`,String.raw`Verify f is a bijection with inverse h.`,[
 {title:'Check the domains and targets',body:String.raw`For real x, $|f(x)|=|x|/(1+|x|)<1$. For $|y|<1$, the denominator $1-|y|$ is positive, so h(y) is defined.`,why:'先保证两个方向的全部值都合法。'},
 {title:'Compute the first round trip',body:String.raw`Since $1-|f(x)|=1/(1+|x|)$, $h(f(x))=x$.`,why:'绝对值恒等式处理正负输入，不需要丢掉一个分支。'},
 {title:'Compute the second round trip',body:String.raw`Since $|h(y)|=|y|/(1-|y|)$, we have $1+|h(y)|=1/(1-|y|)$ and $f(h(y))=y$.`,why:'另一个方向覆盖整个开区间，而不是只证明单射。'}
 ],String.raw`Thus $|\mathbb R|=|(-1,1)|$.`)
 ]},
 {id:'strict',title:'Strict size requires excluding every bijection',zh:'真包含并不自动给严格基数不等式',summary:'有限集合的直觉不能代替无限集合的证据。',blocks:[
 p(String.raw`写 $|A|<|B|$ 时，意思是有从 A 到 B 的单射，却没有两者双射。要证明后半句，需要排除全部可能对应，不能只展示某个常见法则不满射。正偶数真包含于正整数，却通过 n↦2n 与它等势，已经推翻“真包含就严格更小”。`),
 p(String.raw`一般集合的任意基数能否总比较，涉及选择公理等更深背景；本课程的具体比较使用明确映射与已建立定理，不把所有大小符号的熟悉规则当作无需证明的逻辑常识。`)
 ]},
 {id:'higher',title:'A size proof is a map construction or an obstruction',zh:'具体构造与不可能性是两种任务',summary:'等势要给完整配对，不等势要解释为何任何配对都会失败。',blocks:[
 p(String.raw`稠密、有界、测度与基数描述不同结构。一个集合在每个区间都出现，不表示它包含区间里的每个点，也不表示它与实数等势。可数性节点会通过编号来处理有理数，而非根据数轴上看起来有多少点猜测大小。`),
 p(String.raw`遇到基数题，先把符号译成需要构造哪类映射，再分别验证合法性、单射和满射。若用两个单射代替直接求双射，明确引用 Cantor–Bernstein，才能知道最关键的依据放在哪里。`)
 ]}
 ],takeaways:['基数比较由单射定义，等势由双射定义。','等势不等于集合相等，真子集也可能等势。','长度、稠密与基数是不同概念。','两个方向单射推出等势，需要 Cantor–Bernstein 定理。'],connections:[{id:'bijection',reason:'完整一一对应是基数相等的证据。'},{id:'cantor-bernstein',reason:'双向嵌入如何整合成一个双射。'},{id:'countable-definition',reason:'与自然数比较得到可数性。'}]
},
{
 id:'cantor-bernstein',minutes:38,sourcePages:[16,16],sourceRefs:['Theorem 2.22 · printed p.16 (the lecture omits the proof)','Teaching expansion: full forward-chain construction and verification below','External theorem check: C. McMullen, Math 101, Theorem 2.12, https://people.math.harvard.edu/~ctm/papers/home/text/class/harvard/101/course/course.pdf'],
 lead:"一边放得进另一边，反过来也放得进，为什么就能完整配对？更奇怪的是，两次“放法”可能都留空，也完全不是彼此的逆。",
 sections:[
 {
  "id": "statement",
  "title": "Two incomplete embeddings can force a complete matching",
  "zh": "双向都不拥挤，怎样协调成一次无遗漏？",
  "summary": "结论需要新构造，不能把任何一条原规则直接叫作双射。",
  "blocks": [
    {
      "type": "p",
      "text": "以正整数为例，两边都用n↦n+1，就各自得到单射，却都漏掉1，往返更会变成n↦n+2。双向单射不等于两条现成规则已经互相撤销。Cantor–Bernstein说的是：这两份嵌入信息，足以保证另有一份真正完整的配对。"
    },
    {
      "type": "p",
      "text": "一般证明的难点不是在每个局部找一个伙伴，而是决定哪些位置沿正向规则走、哪些位置使用反向来源，且交界处不碰撞、不遗漏。下面从没有反向来源的位置出发，构造一个必须一直沿正向传递的区域，再协调剩余部分。"
    },
    {
      "type": "callout",
      "title": "Theorem 2.22: Cantor–Bernstein",
      "text": "If injections $f:A\\to B$ and $g:B\\to A$ exist, then a bijection $h:A\\to B$ exists. Conversely, a bijection supplies injections in both directions through itself and its inverse.",
      "tone": "insight"
    }
  ]
},
 {id:'construction',title:'Start where the reverse rule cannot be used',zh:'从没有 g 来源的点出发，沿复合向前扩张',summary:'先确定哪些点必须使用 f，再封闭整个前向链。',blocks:[
 m(String.raw`A_0=A\setminus g(B),\qquad A_{n+1}=g(f(A_n))\quad(n\in\mathbb N_0),\qquad K=\bigcup_{n\in\mathbb N_0}A_n.`),
 p(String.raw`这里辅助指标 $\mathbb N_0=\{0,1,2,\ldots\}$，不改变课程正自然数的约定。A₀ 中的点不在 g 的像里，没有可用的 $g^{-1}$，因此必须选择 f。为了与其他点的反向配对不冲突，把经 $g\circ f$ 到达的所有后继也一起纳入 K。`),
 m(String.raw`h(a)=\begin{cases}f(a),&a\in K,\\g^{-1}(a),&a\in A\setminus K.\end{cases}`),
 p(String.raw`第二分支的 $g^{-1}$ 仅指单射 g 在其像 g(B) 上的反向函数。还没有假设 g 对全部 A 满射。接下来必须先证明这一分支的每个输入都确实落在 g(B) 内。`)
 ]},
 {id:'well-defined',title:'Verify the partition and the two key properties',zh:'先保证分段合法，再控制链的边界',summary:'两个区域不重叠并覆盖 A；K 又满足所需前向稳定性。',blocks:[
 proof('The construction is well defined',String.raw`Use the sets Aₙ and K above and the injections f,g.`,String.raw`Show h is a function A→B, and record the properties needed below.`,[
 {title:'The reverse branch has a source',body:String.raw`Since $A_0\subseteq K$, any $a\notin K$ does not belong to $A\setminus g(B)$. Thus $a\in g(B)$. Injectivity of g gives a unique $b\in B$ with $g(b)=a$.`,why:'没有链起点的区域不会包含反向无来源点，单射保证反向唯一。'},
 {title:'K is forward stable',body:String.raw`If $a\in K$, some n satisfies $a\in A_n$. Then $g(f(a))\in A_{n+1}\subseteq K$.`,why:'链成员的下一步仍是链成员，防止两条规则在边界相撞。'},
 {title:'Every non-starting chain point has a predecessor',body:String.raw`If $a\in K\cap g(B)$, choose n with $a\in A_n$. This n cannot be 0, since $A_0\cap g(B)=\varnothing$. Hence for some $a'\in A_{n-1}\subseteq K$, $a=g(f(a'))$.`,why:'位于 g 像内的链成员不能是起点，因此能退回至少一步。'},
 {title:'Check values in both pieces',body:String.raw`On K the value f(a) belongs to B; on the complement the unique reverse value also belongs to B. The two pieces are disjoint and cover A.`,why:'分段函数的存在、唯一与目标范围已经分别检查。'}
 ],String.raw`The function h is defined on all of A with values in B.`)
 ]},
 {id:'injective',title:'Prove there are no collisions across the boundary',zh:'同区内靠单射，跨区靠前向稳定性',summary:'分段函数要额外核对不同分支的输出是否可能相同。',blocks:[
 proof('Injectivity of h',String.raw`Let $h(a)=h(a')$.`,String.raw`Prove $a=a'$.`,[
 {title:'Both inputs in K',body:String.raw`If $a,a'\in K$, then $f(a)=f(a')$, so $a=a'$ by injectivity of f.`,why:'同一个 f 分支不会引入碰撞。'},
 {title:'Both inputs outside K',body:String.raw`If neither input lies in K, equality $g^{-1}(a)=g^{-1}(a')$ implies $a=a'$ after applying g.`,why:'反向分支也能经原映射精确恢复。'},
 {title:'Exclude mixed inputs',body:String.raw`Suppose $a\in K$ and $a'\notin K$. The equality would give $f(a)=g^{-1}(a')$, hence $a'=g(f(a))\in K$ by forward stability, a contradiction. The reversed mixed case is the same equality with names exchanged.`,why:'前向封闭正是为排除跨分支碰撞而设计，不能只检查两个分支各自单射。'}
 ],String.raw`All cases show that h is injective.`)
 ]},
 {id:'surjective',title:'Prove that every target is covered',zh:'看 g(b) 落在哪一块，再选择正确来源',summary:'一个任意目标必须在两种情况中都能处理。',blocks:[
 proof('Surjectivity of h',String.raw`Fix an arbitrary $b\in B$.`,String.raw`Find $a\in A$ with $h(a)=b$.`,[
 {title:'If g(b) lies outside K',body:String.raw`Set $a=g(b)$. Since $a\notin K$, the reverse branch gives $h(a)=g^{-1}(g(b))=b$.`,why:'该目标可直接用 g 的来源在反向分支覆盖。'},
 {title:'If g(b) lies in K',body:String.raw`Now $g(b)\in K\cap g(B)$. By the predecessor property, $g(b)=g(f(a))$ for some $a\in K$. Injectivity of g implies $b=f(a)$, and the forward branch gives $h(a)=b$.`,why:'链内目标需要先找到前驱，再取消 g，确保由 f 分支覆盖。'},
 {title:'Conclude the full theorem',body:String.raw`Every b is covered by one case. Hence h is surjective; together with the previous injectivity proof, it is a bijection.`,why:'定义、单射与满射三项都完成后，才宣布得到双射。'}
 ],String.raw`Thus $|A|=|B|$. The construction also covers empty sets whenever the two injections exist.`)
 ]},
 {id:'use',title:'Use the theorem without confusing the two injections',zh:'两个嵌入是证据，最终双射不必等于其中一个',summary:'定理降低构造难度，但不省略输入范围检查。',blocks:[
 p(String.raw`若 $A\subseteq B$，自然包含已给一个方向单射；再构造 B→A 的单射，就能应用本定理。它不要求这两条箭头互相恢复，也不要求我们把最终分段公式每次重新写出。`),
 p(String.raw`这个证明使用给定单射的唯一反向值，不需要从任意非空纤维中无规则地挑代表。高层思想是先根据无法反向的起点划出稳定区域，再在两块上选择兼容方向。分区本身承担了切换规则时的全部一致性责任。`)
 ]}
 ],takeaways:['双向单射推出等势是一项定理，不是定义重述。','先从 A∖g(B) 出发构造前向稳定区域 K。','分段函数除了各分支合法，还要检查跨区碰撞与目标覆盖。','最终双射通常不是原来任一单射，也不要求两单射互逆。'],connections:[{id:'cardinality',reason:'本定理使双向基数比较得到等势。'},{id:'inverse',reason:'单射的反向只在其像上有定义。'},{id:'indexed-sets',reason:'K 由递归构造的集合族取并得到。'},{id:'countable-products',reason:'双向单射可作为可数性证明的替代路线。'}]
},
{
 id:'countable-definition',minutes:29,sourcePages:[16,17],sourceRefs:['Definition 2.24 and Remark 2.26 · printed p.16','Remark 2.27 boundary case · printed pp.16–17','Teaching expansion: increasing enumeration of infinite natural subsets and convention comparison'],
 lead:"删掉自然数里的全部奇数，为什么在基数意义下，剩下的数量竟然没变？无限集合的大小，要用配对重新检查。",
 sections:[
 {
  "id": "definitions",
  "title": "Delete half the entries, keep the same cardinality",
  "zh": "偶数更稀疏，为什么仍能与自然数一一配对？",
  "summary": "把位置的稀疏与成员能否完整编号分开。",
  "blocks": [
    {
      "type": "p",
      "text": "将自然数1、2、3、4……分别配给偶数2、4、6、8……。每个自然数有唯一伙伴，每个正偶数也都由它的一半找到唯一来源，没有漏掉任何一边的成员。"
    },
    {
      "type": "math",
      "tex": "f:\\mathbb N\\to2\\mathbb N,\\qquad f(n)=2n,\\qquad f^{-1}(2n)=n."
    },
    {
      "type": "p",
      "text": "有限集合删掉一半成员后基数变小；这里却仍存在完整双射。矛盾只出在把有限计数的直觉直接搬给无限集合。偶数在原数轴位置上更稀疏，与它是否能获得自然数编号，是不同的问题。"
    },
    {
      "type": "callout",
      "title": "Definition 2.24",
      "text": "In this course, A is countable if $|A|=|\\mathbb N|$, and at most countable if $|A|\\le|\\mathbb N|$. Thus finite sets and the empty set are at most countable, while countable means countably infinite.",
      "tone": "insight"
    },
    {
      "type": "p",
      "text": "本课把countable专指可数无限：与自然数有双射。at most countable还容纳有限集与空集。以后遇到“能列出来”，都要继续追问：是否覆盖全部成员，是否重复，以及当前采用哪一种可数术语。"
    }
  ]
},
 {id:'examples',title:'Size is established by a map',zh:'成员的表示不决定可数性',summary:'自然数可以编号一些看起来更稀疏或更大的集合。',blocks:[
 table(['Set','Witness or status'],[
 [String.raw`$\{a_1,\ldots,a_m\}$ with distinct members`,'Inject aᵢ to i, so it is at most countable.'],
 [String.raw`$2\mathbb N$`,'The bijection n↦2n makes it countable.'],
 [String.raw`$\mathbb N\cup\{0\}$`,'The shift n↦n−1 is a bijection.'],
 [String.raw`$\varnothing$`,'The empty injection goes into N.']]),
 p(String.raw`正偶数在整数中有许多空位，仍然可数；增加一个零也仍可数。判断依据是存在怎样的映射，而不是列举时数字是否变大得快或在数轴上看起来是否稀疏。`)
 ]},
 {id:'subsets',title:'Subsets inherit at-most-countability',zh:'先包含，再接到自然数的单射',summary:'这一方向不要求子集非空。',blocks:[
 proof('A subset of an at most countable set',String.raw`Let $B\subseteq A$ and let $j:A\to\mathbb N$ be injective.`,String.raw`Show B is at most countable.`,[
 {title:'Restrict the existing injection',body:String.raw`The restriction $j|_B:B\to\mathbb N$ remains injective, since any equal-output pair in B is an equal-output pair in A.`,why:'无需重新发明编号，只保留原来属于 B 的输入。'},
 {title:'Use the definition',body:String.raw`Thus an injection B→N exists, which is exactly $|B|\le|\mathbb N|$.`,why:'结论只需单射，不要额外要求像覆盖所有自然数。'}
 ],String.raw`Every subset of an at most countable set is at most countable.`)
 ]},
 {id:'infinite-subsets',title:'An infinite subset of N can be listed increasingly',zh:'从最小未用指标开始，不会遗漏',summary:'无限性让过程继续，良序性提供每一步的确定选择。',blocks:[
 proof('Increasing enumeration of an infinite natural subset',String.raw`Let $M\subseteq\mathbb N$ be infinite. Use the well-ordering principle.`,String.raw`Construct a bijection $e:\mathbb N\to M$.`,[
 {title:'Define the increasing sequence',body:String.raw`Set $n_1=\min M$ and recursively $n_{k+1}=\min(M\setminus\{n_1,\ldots,n_k\})$. The remaining set is nonempty because M is infinite and only finitely many members have been removed.`,why:'良序性只适用于非空集合；无限性在这里保证每一步都有合法候选。'},
 {title:'Show distinctness and growth',body:String.raw`At each stage the least unused member is chosen. Hence $n_{k+1}>n_k$ and induction gives $n_k\ge k$.`,why:'已经取走所有更小候选，所以新编号严格递增。'},
 {title:'Exclude an omitted member',body:String.raw`If some $m\in M$ were never selected, then m would remain available at stage m+1, forcing $n_{m+1}\le m$. But $n_{m+1}\ge m+1$, a contradiction.`,why:'把遗漏对象的具体自然数大小变成有限阶段，排除“永远排不到”的可能。'},
 {title:'Finish the bijection',body:String.raw`Define $e(k)=n_k$. Strict growth gives injectivity and the previous step gives surjectivity.`,why:'无限持续只是必要条件，还必须另外证明真的覆盖全体。'}
 ],String.raw`Every infinite subset of N is countable.`)
 ]},
 {id:'dichotomy',title:'Infinite and at most countable means countable',zh:'至多可数的无限集合能够完整编号',summary:'把单射像看成自然数的无限子集。',blocks:[
 p(String.raw`若 A 无限并有单射 j:A→N，其像 M=j(A) 也是无限，否则 A 与一个有限像双射就会有限。前一节给 e:N→M 的双射，而 j 作为 A→M 也双射，于是 $j^{-1}\circ e$ 给 N→A 的双射。`),
 p(String.raw`因此至多可数集合恰分为有限与可数无限两类。这个论证没有把“单射到 N”直接偷换成“已经存在 N 的满射到 A”，而是明确补上无限子集的枚举。`)
 ]},
 {
  "id": "empty-and-density",
  "title": "Existence, density and enumeration have different limits",
  "zh": "空集、稠密与编号不是一回事",
  "summary": "常用等价形式需要保留非空条件。",
  "blocks": [
    {
      "type": "p",
      "text": "非空集合至多可数，当且仅当它是某个从 N 出发的满射的像；空集虽至多可数，却没有 N→空集的函数。这个非空条件会在枚举文章中详细证明，不能从定义中省掉。"
    },
    {
      "type": "p",
      "text": "稠密性只说每个小区间有成员，可数性说成员可被自然数完整编号；两者逻辑上不同。不要用“点填得很满”代替映射证明，也不要把编号速度或重复出现误当成能否覆盖的标准。"
    },
    {
      "type": "p",
      "text": "偶数的配对不是按“占自然数的一半”计算大小，而是在检查每个成员的唯一伙伴。同理，一个集合在数轴上排列得密或疏，也不能直接替它完成基数判断。"
    }
  ]
}
 ],takeaways:[
  "无限真子集仍可能与原集等势；可数性由完整编号决定，不由图上的稀疏程度决定。",
  "子集继承至多可数，证明可用限制单射。",
  "无限自然数子集的递增枚举需要证明过程不停且不遗漏。",
  "非空条件是从自然数满射枚举的重要边界。"
],connections:[{id:'cardinality',reason:'可数性是与自然数基数的比较。'},{id:'well-ordering',reason:'最小未用指标提供确定枚举。'},{id:'enumeration',reason:'满射列表与一一编号之间需要转换。'}]
},
{
 id:'enumeration',minutes:31,sourcePages:[16,18],sourceRefs:['Remark 2.27 · printed pp.16–17','Diagonal-list discussion · printed pp.17–18','Teaching expansion: first-occurrence indices, duplicate removal and fair traversal'],
 lead:"一张无限名单永远读不完，怎样仍能说它没有漏掉任何人？标准是每个指定成员都在有限位置出现，而不是终于读到最后一页。",
 sections:[
 {
  "id": "list",
  "title": "Never finished, yet nobody waits forever",
  "zh": "无限名单的完整性，检查的是每个对象的等待",
  "summary": "重复不等于遗漏；无限等待却真的失败。",
  "blocks": [
    {
      "type": "p",
      "text": "“先列全部正整数，再列负整数”听起来很整齐，却不给−1任何有限编号。改成0、1、−1、2、−2……，每个整数都能指出自己会在哪一步出现。列表可以没有最后一项，但不能让某个成员永远等不到。"
    },
    {
      "type": "p",
      "text": "同一个成员反复出现不妨碍覆盖；若要一一编号，还须另外排除重复。因此一般enumeration对应满射列表，双射列表更强。下面分别证明如何从列表取得编号，以及去重为什么不会把某个成员永久跳过。"
    },
    {
      "type": "callout",
      "title": "Enumeration as a list",
      "text": "For nonempty A, a sequence $s:\\mathbb N\\to A$ lists all elements when it is surjective. It may contain repetitions. A bijective enumeration additionally gives each member exactly one position.",
      "tone": "insight"
    }
  ]
},
 {id:'from-injection',title:'From an injection to a complete list',zh:'有唯一编号后，空位置可以填入固定成员',summary:'一个非空见证就足以处理未使用的自然数。',blocks:[
 proof('At-most-countability gives a surjective list',String.raw`Let A be nonempty and let $j:A\to\mathbb N$ be injective. Fix one $a_0\in A$.`,String.raw`Construct a surjection $s:\mathbb N\to A$.`,[
 {title:'Define every position',body:String.raw`For n in j(A), let s(n) be the unique a with j(a)=n. For n outside j(A), set s(n)=a₀.`,why:'单射保证已使用位置的反向唯一；非空条件提供填补空位置的默认成员。'},
 {title:'Verify complete coverage',body:String.raw`For every $a\in A$, its position j(a) lies in j(A), and $s(j(a))=a$. Hence every member is listed.`,why:'填补空位置可产生重复，但不会使原有成员遗漏。'}
 ],String.raw`The map s is a surjection from N onto A.`)
 ]},
 {id:'first-occurrence',title:'From a list to an injection by first occurrence',zh:'最早出现位置是确定的编号',summary:'选择最小指标，避免模糊地说“随便选一个来源”。',blocks:[
 proof('A surjective list gives at-most-countability',String.raw`Let $s:\mathbb N\to A$ be surjective.`,String.raw`Construct an injection $q:A\to\mathbb N$.`,[
 {title:'Define the first index',body:String.raw`For $a\in A$, the set $I_a=\{n\in\mathbb N:s(n)=a\}$ is nonempty. Define $q(a)=\min I_a$ using well-ordering.`,why:'满射保证候选非空，最小值给出无歧义的规则。'},
 {title:'Prove no two members share it',body:String.raw`If $q(a)=q(b)=n$, then $a=s(n)=b$. Thus q is injective.`,why:'同一个列表位置只能有一个值，所以最早位置不会把不同成员合并。'}
 ],String.raw`Therefore $|A|\le|\mathbb N|$.`),
 p(String.raw`两节合起来给出非空 A 的等价：至多可数当且仅当有 N→A 的满射。空集边界不能省略，因为无输入空目标可供自然数位置填写。`)
 ]},
 {id:'duplicates',title:'Remove repetitions without losing a member',zh:'无限列表去重，不能只说跳过重复',summary:'要解释过程始终继续且每个成员最终出现。',blocks:[
 p(String.raw`若 A 无限，可递归选择第一个位置 n₁=1，之后 nₖ₊₁ 为其值尚未被选过的最小列表位置。由于只选了有限多个不同值而 A 无限，仍有未选值；满射保证它在某个位置出现，因此下一步存在。最小规则使这些位置严格递增。`),
 p(String.raw`若某个成员 a=s(m) 永不被选，它在位置 m 永远是可用候选，故每个选取指标 nₖ 都不超过 m。但严格递增的正整数指标满足 nₖ≥k，取 k=m+1 得矛盾。因此去重列表确实覆盖 A，并因每次取新值而单射。`),
 p(String.raw`若 A 有限，去重过程会停止；这不是失败，而是准确发现已经列完全部不同成员。若仍需要 N 上的满射列表，可以继续重复已有成员，不能强行把有限集合说成与 N 双射。`)
 ]},
 {id:'fair-order',title:'A traversal must reach every finite position',zh:'二维列表要公平经过每个坐标',summary:'逐行走完一整条无限行，会让下一行永远轮不到。',blocks:[
 p(String.raw`对于网格位置 (m,n)，沿 m+n 相同的有限对角线依次遍历，每条对角线只需有限步，因此每个固定坐标在有限阶段到达。若先输出第一行全部无穷项再换行，第二行根本没有有限开始位置，不能称为完整自然数枚举。`),
 p(String.raw`若不同位置保存同一个对象，对角线只给出覆盖列表，不自动给出双射。需要再使用前一节的去重或最小位置规则。讲义关于可数并的列表讨论应保留这项重复处理，而非直接把所有位置都当成不同成员。`)
 ]},
 {id:'higher',title:'Enumeration is an existence claim, not an efficiency guarantee',zh:'能编号，不等于容易计算或快速找到',summary:'集合论的可数性不自动提供实际程序。',blocks:[
 p(String.raw`存在一个列表，不表示我们已经有高效算法判断某对象是否在集合里；也不表示能从任意表示快速计算最早出现位置。这里建立的是映射存在与覆盖关系，算法性质需要另行定义和研究。`),
 p(String.raw`完整的枚举论证会检查：每个位置是否合法、任意目标为何会出现、若声称双射则为何没有重复，以及空集与有限集怎样处理。把这几项分开，就能读准后续有理数、有限乘积与可数并的证明。`)
 ]}
 ],takeaways:['覆盖列表对应满射，允许重复；一一编号还要求单射。','非空集合的至多可数性与存在自然数满射列表等价。','最小出现指标可确定地从列表建立单射。','去重与二维遍历都必须证明无遗漏，不能只靠直观说“继续下去”。'],connections:[{id:'countable-definition',reason:'区分有限、至多可数与可数无限。'},{id:'well-ordering',reason:'最小出现位置提供明确选择。'},{id:'countable-products',reason:'对角线遍历给出二维网格编号。'},{id:'countable-unions',reason:'重复成员与公平遍历是可数并论证的关键。'}]
},
{
 id:'countable-products',minutes:34,sourcePages:[17,18],sourceRefs:['Diagonal enumeration underlying Remark 2.28 · printed pp.17–18','Teaching expansion: an explicit positive-integer pairing bijection and finite products','Boundary expansion: a countably infinite product of two-point sets is uncountable'],
 lead:"有无限位作者，每人又有无限篇文章，怎样安排阅读，才不会让第二位作者等到永远？二维的无限任务，需要一种真正公平的顺序。",
 sections:[
 {
  "id": "diagonal",
  "title": "An infinite queue needs a fair schedule",
  "zh": "先读完第一行，会让后面的行永远等候",
  "summary": "每一阶段有限，任意指定坐标前面的阶段也有限。",
  "blocks": [
    {
      "type": "p",
      "text": "把作者编号记为m，文章编号记为n。按行读取会永远停在第一位作者；改按m+n从小到大走，就先读(1,1)，再读(1,2)、(2,1)，再读下一条有限对角线。任意指定文章都能在有限步轮到。"
    },
    {
      "type": "math",
      "tex": "T_d=\\frac{d(d+1)}2,\\qquad\\pi(m,n)=T_{m+n-2}+m\\quad(m,n\\ge1)."
    },
    {
      "type": "p",
      "text": "对角线d=m+n−2之前共有T_d个位置，本线上m决定次序，因而得到明确编号。这个公式让“总会轮到”可以逐项验证。它覆盖的是有限长度坐标对；不能因此断言所有无限长记录也都可以编号。"
    }
  ]
},
 {id:'pairing-proof',title:'A full pairing bijection',zh:'证明每个编号恰好对应一个配对',summary:'分离对角线编号与线内位置。',blocks:[
 proof('A bijection from N×N to N',String.raw`Use the positive-integer convention and the function π above, with $T_0=0$.`,String.raw`Prove π is bijective.`,[
 {title:'Ranges of diagonals are disjoint',body:String.raw`If $d=m+n-2$, then $1\le m\le d+1$, so π(m,n) runs through the integers from $T_d+1$ to $T_{d+1}$. These intervals of integers are successive and disjoint.`,why:'先用不重叠编号块区分不同对角线。'},
 {title:'Check injectivity within a diagonal',body:String.raw`Equal output numbers must lie in the same block, hence have the same d. Then $T_d+m=T_d+m'$ gives m=m', and n=d+2−m gives n=n'.`,why:'同一线上的位置由 m 唯一决定，两个分量都能恢复。'},
 {title:'Reach an arbitrary positive number',body:String.raw`Given $k\ge1$, choose the least $r\ge1$ with $k\le T_r$; such r exists since $T_r\ge r$. Put d=r−1, m=k−T_d and n=d+2−m. Minimality gives $T_d<k\le T_{d+1}$, so m,n are positive and π(m,n)=k.`,why:'最小块给出合法对角线与线内位置，同时验证没有遗漏任何自然数。'}
 ],String.raw`Thus $|\mathbb N\times\mathbb N|=|\mathbb N|$.`)
 ]},
 {id:'finite-products',title:'Finite products of at most countable sets',zh:'逐坐标编号，再把有限元组压成一个编号',summary:'多个单射可以通过配对函数组合。',blocks:[
 proof('Finite Cartesian products remain at most countable',String.raw`Let $A_1,\ldots,A_r$ be at most countable, with a fixed positive integer r.`,String.raw`Prove $A_1\times\cdots\times A_r$ is at most countable.`,[
 {title:'Handle an empty factor',body:String.raw`If some factor is empty, the product is empty and hence at most countable. Otherwise choose for each of these finitely many factors an injection $j_i:A_i\to\mathbb N$.`,why:'空乘积结果先处理；非空因子使用至多可数的单射证据。'},
 {title:'Encode the coordinates',body:String.raw`The map $(a_1,\ldots,a_r)\mapsto(j_1(a_1),\ldots,j_r(a_r))$ is injective into $\mathbb N^r$, since equality of all coordinates recovers every input component.`,why:'每个分量编号不碰撞，所以有限元组的全部信息被保留。'},
 {title:'Reduce a finite tuple to one index',body:String.raw`For r=1 use the identity. Repeatedly apply the bijection π to pair the first r−1 coordinates with the last coordinate. Induction yields an injection $\mathbb N^r\to\mathbb N$. Composing gives the desired injection.`,why:'有限次配对可以用归纳严格组织，不需要在无限步骤之后才得到编号。'}
 ],String.raw`Every finite positive-length product of at most countable sets is at most countable.`)
 ]},
 {id:'size-boundaries',title:'At most countable need not mean infinite',zh:'要升级为可数无限，还需证明乘积无限',summary:'非空与无限都不能从因子可数性中随意省略。',blocks:[
 p(String.raw`若所有因子都有限，则有限乘积有限；若有空因子，乘积为空。若至少一个因子无限、其余有限多个因子都非空，则固定其他坐标可把该无限因子单射放进乘积，从而证明乘积无限。结合至多可数性，就得到本课程意义下的 countable。`),
 p(String.raw`只说“每个因子至多可数”不能保证乘积可数无限，例如两个单元素集的积仍只有一个元素。结论中的 at most 不应因为熟悉 N×N 的例子而被悄悄删掉。`)
 ]},
 {id:'infinite-counterexample',title:'A countably infinite product can be uncountable',zh:'无限长二进制序列不能被自然数完整列出',summary:'每一行都可在自己的对角位置被击败。',blocks:[
 proof('The binary sequence space is not at most countable',String.raw`Let X be the set of all functions $x:\mathbb N\to\{0,1\}$. This is the countably infinite product $\{0,1\}^{\mathbb N}$.`,String.raw`Prove X is uncountable.`,[
 {title:'Assume a complete list exists',body:String.raw`If X were at most countable, its nonemptiness and the enumeration theorem would give a surjection $s:\mathbb N\to X$. Write the nth listed sequence as $s_n$.`,why:'将待否定的可数性转换成声称覆盖全体的列表。'},
 {title:'Construct an admissible missing sequence',body:String.raw`Define $t(n)=1-s_n(n)$ for every n. Since each $s_n(n)$ is 0 or 1, t is a member of X.`,why:'新对象的每个分量仍合法，不涉及无限小数的多重表示问题。'},
 {title:'Defeat every listed candidate',body:String.raw`For every n, $t(n)\ne s_n(n)$, so $t\ne s_n$. Thus t is not the value of s at any index, contradicting surjectivity.`,why:'第 n 个候选在第 n 个位置失败，保证不是只击败有限几个候选。'}
 ],String.raw`Hence a countable product of finite two-point sets need not be at most countable.`)
 ]},
 {id:'higher',title:'Finite records and infinite choice streams have different size',zh:'有限元组的编号不能直接装下无限序列',summary:'“再配一次”必须在有限阶段完成。',blocks:[
 p(String.raw`递归配对给每个固定长度元组一个自然数；若长度无限，就没有最后一步把所有坐标装入最终自然数。不能根据“每一步都能配对”推断完成无限次操作后仍得到一个合法自然数编号。`),
 p(String.raw`这里对角线有两种不同作用：有限对角线遍历 N×N 证明可数；按第 n 个对象的第 n 个坐标改值，则构造不在任何列表里的无限序列，证明不可数。两者不是矛盾，而是处理的对象结构不同。`)
 ]}
 ],takeaways:['有限对角线遍历可给 N×N 明确双射编号。','有限多个至多可数因子的积仍至多可数。','结论若要说可数无限，还需排除有限与空乘积情况。','可数无限乘积可能不可数，不能把有限次配对无限外推。'],connections:[{id:'cartesian',reason:'乘积的成员是带全部坐标信息的元组。'},{id:'enumeration',reason:'遍历顺序必须保证每个有限位置都到达。'},{id:'induction',reason:'有限元组编码通过归纳组织。'},{id:'countable-unions',reason:'可数并与可数乘积有不同边界，不能混用。'}]
}
];
