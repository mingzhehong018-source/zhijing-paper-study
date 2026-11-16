import {type DeepLesson,section as s,p,m,callout,table,proof} from './lesson-types';
export const countabilityExtraLessons:DeepLesson[]=[
{
 id:'countable-unions',minutes:29,sourcePages:[17,18],sourceRefs:['Remark 2.28 and its diagonal listing · printed pp.17–18','Teaching expansion: empty members, repeated elements and explicitly supplied enumerations','Foundational scope: arbitrary families use the usual countable-choice background to select enumerations'],
 lead:"每一组都能编号，还要安排一个不让任何组永久等待的总顺序。可数并把分组列表拼成一张完整名单。",
 sections:[
 s('statement','A countable family of at most countable sets','先区分集合有多少个与每个集合有多少成员','两个可数层次，通过二维编号合并。',
 {"type":"p","text":"设想有编号的社团，每个社团各有一份可列出的成员名单。交错读取各组的第几个成员，再去掉重复，就能覆盖联合名单；无限多组也可能反复收录同一批人。"},
        {"type":"p","text":"组号和组内号形成整数网格，再映到实际成员。结论是并集至多可数，不能仅凭组数无限就断言联合名单必有无限多个不同成员。"},
        callout('Countable-union theorem',String.raw`In the usual set-theoretic setting allowing countable choice, if $(A_n)_{n\in\mathbb N}$ is a family of at most countable sets, then $\bigcup_n A_n$ is at most countable. If enumerations of the nonempty members are already supplied, the proof needs no further choice of enumerations.`),
 p(String.raw`结论先写 at most countable，允许并集有限或为空。若至少一个成员集合是无限的，则并集无限，结合至多可数才得到本课程意义的 countable。不能因为指标无限就默认并集有无穷多个不同元素。`)),
 s('setup','List the nonempty rows','空行跳过，重复值保留到后面处理','把输入资料写成合法的二维表。',
 p(String.raw`令 $J=\{n\in\mathbb N:A_n\ne\varnothing\}$。对每个 n∈J，取满射列表 $e_n:\mathbb N\to A_n$；有限非空集合可以重复填充。若并集为空，结论立即成立，否则这些非空行覆盖全体。`),
 p(String.raw`“每一行存在一个列表”与“已经给定整族列表”在公理层面有选择差别。课程通常采用允许这种可数选择的背景；一旦列表已给出，后面为每个元素选最小编码的步骤是确定规则，不再是任意选择。`)),
 s('proof','Encode first occurrences in the grid','用最小配对编号消除全部重复','同一对象出现在多行，也只分配一个编号。',
 proof('At-most-countability of the union',String.raw`Let $U=\bigcup_n A_n\ne\varnothing$ and let all nonempty-row lists eₙ be supplied. Use the proved bijection $\pi:\mathbb N^2\to\mathbb N$.`,String.raw`Construct an injection $q:U\to\mathbb N$.`,[
 {title:'Find all positions of an element',body:String.raw`For $x\in U$, define $C_x=\{\pi(n,k):n\in J,\ k\in\mathbb N,\ e_n(k)=x\}$. This set is nonempty because x belongs to some row and that row list is onto.`,why:'先验证每个元素确实有编码候选，才能取最小值。'},
 {title:'Choose the least code',body:String.raw`Set $q(x)=\min C_x$ by well-ordering.`,why:'最小编码给确定的首次出现位置，同时处理同行与跨行重复。'},
 {title:'Check injectivity',body:String.raw`If $q(x)=q(y)$, injectivity of π identifies the same pair (n,k). That position contains one value, so $x=e_n(k)=y$.`,why:'一个位置不会保存两个不同对象，因此不同成员不会合并。'}
 ],String.raw`The injection proves U is at most countable.`)),
 s('traversal','Finite diagonals are fair','不能先走完一整条无限行','每个固定位置必须在有限阶段被访问。',
 p(String.raw`按 n+k 从小到大遍历，每一条对角线只有有限多个位置，所以任意坐标 (n,k) 都能到达。先输出第一行的无穷项再进入第二行，则第二行没有自然数位置作为起点，不是完整枚举。`),
 p(String.raw`若 J 不是全部自然数，可以跳过空行位置；若同一个值多次出现，遍历仍然覆盖，但不是双射。上面的最小编码证明避免把“遍历位置不重复”误当成“对象不重复”。`)),
 s('boundaries','Check what is being unioned','可数指标不限制每个成员的大小','一个过大的成员就足以让并集过大。',
 table(['Family','Union','Lesson'],[[String.raw`$A_n=\{0\}$` ,String.raw`$\{0\}$`,'Infinitely many indices need not give infinitely many members.'],[String.raw`$A_n=\{n\}$`,String.raw`$\mathbb N$`,'The union is countably infinite.'],[String.raw`$A_1=\mathbb R$`,'Contains R','At-most-countability of each member is essential.']]),
 p(String.raw`可数并也不同于可数无限乘积。前者为一个对象提供有限位置坐标，后者允许无限多个坐标选择；二进制序列空间的不可数反例已经说明这两种运算不能混用。`)),
 s('application','Use manageable pieces to cover a set','先拆成容易编号的层，再合并','证明技巧是覆盖，而非要求分块互不相交。',
 p(String.raw`例如按分母或分子大小组织有理数时，层与层可以重叠，定理仍适用。只要每层至多可数且每个目标进入某层，就能得到并集至多可数。若还要证明可数无限，再展示一个无限子集。`),
 p(String.raw`反向不能随意恢复分层：一个不可数并的每项即使都是单元素，也可能覆盖整条实轴。指标本身至多可数，是把两层信息压进自然数编号的关键。`))
 ],takeaways:['二维列表提供覆盖，最小配对编码消除重复。','空成员与有限并集要保留在 at most countable 结论中。','任意集合族选取编号需要说明选择背景，已给编号则可确定处理。','可数并与可数无限乘积有不同结论。'],connections:[{id:'enumeration',reason:'完整列表与首次出现编号承担覆盖和去重。'},{id:'countable-products',reason:'二维位置可以被一个自然数唯一编码。'},{id:'rational-countable',reason:'按整数分子与正分母组织有理数。'}]
},
{
 id:'integer-countable',minutes:24,sourcePages:[16,18],sourceRefs:['Definition 2.24 · printed p.16','Exercise 2.29(2) · printed p.18','Teaching expansion: explicit bijection and inverse with the course N starting at 1'],
 lead:"向两个方向无限延伸，未必比向一个方向更难编号。关键是让两边都持续得到机会。",
 sections:[
 {
  "id": "goal",
  "title": "A list must cover both directions",
  "zh": "双向无界不等于更大的基数",
  "summary": "先给明确的顺序，再证明完整对应。",
  "blocks": [
    {
      "type": "p",
      "text": "把零放在开头，再依次安排 1、−1、2、−2……，每个指定整数都能指出自己出现的位置。负数不需要等到全部正数结束后才开始。"
    },
    {
      "type": "p",
      "text": "正负交错给出自然数与整数之间的完整对应。无限集合的大小由配对决定，不能因为整数轴看起来有两条无限尾巴就直接判它更大。"
    },
    {
      "type": "callout",
      "title": "Claim",
      "text": "With $\\mathbb N=\\{1,2,\\ldots\\}$, there is a bijection $e:\\mathbb N\\to\\mathbb Z$, hence Z is countable in the course's countably infinite sense.",
      "tone": "insight"
    }
  ]
},
 s('formula','Separate even and odd positions','位置奇偶负责列表的两半','把省略号改成一个对所有指标定义的法则。',
 m(String.raw`e(1)=0,\qquad e(2k)=k,\qquad e(2k+1)=-k\quad(k\ge1).`),
 p(String.raw`一号位置单独给零；偶数位置二、四、六给正整数；其余奇数位置三、五、七给负整数。三个指标范围互不重叠并覆盖全部正整数，所以规则确实对每个输入给唯一输出。`)),
 s('injective','No two positions store different names for the same value','三类输出互不重叠','同类比较公式，跨类比较符号。',
 proof('Injectivity of the alternating list',String.raw`Use the map e above.`,String.raw`Prove equal outputs come from equal positions.`,[
 {title:'Separate signs',body:String.raw`The first position is the only zero output. Even positions give positive integers, and odd positions greater than 1 give negative integers, so these three cases cannot collide.`,why:'先用符号排除不同分支产生同一个值。'},
 {title:'Compare within a branch',body:String.raw`If $e(2k)=e(2l)$, then $k=l$. If $e(2k+1)=e(2l+1)$, then $-k=-l$, so again $k=l$. Thus the original positions agree.`,why:'每个分支内部也必须排除碰撞，不能只看分支不同。'}
 ],String.raw`Thus e is injective.`)),
 s('surjective','Every integer has a stated position','反向位置公式给出全部来源','覆盖负数与零，不能只处理正数。',
 proof('Surjectivity of the alternating list',String.raw`Let $z\in\mathbb Z$ be arbitrary.`,String.raw`Find n with e(n)=z.`,[
 {title:'Zero and positives',body:String.raw`If z=0, take n=1. If z>0, take n=2z, a positive integer, and e(n)=z.`,why:'每种目标类型都给出合法自然数位置。'},
 {title:'Negatives',body:String.raw`If z<0, write k=−z≥1 and take $n=2k+1$. Then e(n)=−k=z.`,why:'负目标也能在有限奇数位置出现。'}
 ],String.raw`Therefore e is onto Z and is a bijection.`)),
 s('inverse','The inverse numbering makes first occurrences explicit','也可以从整数直接给编号','逆公式再次显示两个方向的信息都没有丢。',
 m(String.raw`e^{-1}(z)=\begin{cases}1,&z=0,\\2z,&z>0,\\1-2z,&z<0.\end{cases}`),
 p(String.raw`对负 z，$1-2z$ 是大于一的正奇数，符合原来的负数位置。这个公式不是任意取一个出现位置，而是唯一位置；双射正是由这种可逆配对实现。`)),
 s('meaning','Unboundedness and cardinality measure different things','数轴延伸范围与编号能力分开','一个具体双射只比较指定的两个集合。',
 p(String.raw`整数既向上无界也向下无界，但这不妨碍可数。正自然数只有一个延伸方向，却与整数等势。反过来，区间 $(0,1)$ 有界但不可数，说明有界与可数之间不能按直觉推出。`),
 p(String.raw`这条编号会成为有理数可数证明的输入：整数分子可先转成自然数位置，再与正分母配对。证明依赖顺序因此清楚，不需要在后面重新发明正负交替。`))
 ],takeaways:['交替列表让每个正负整数在有限位置出现。','公式要分清一号、偶数位与其余奇数位。','单射靠分支不碰撞，满射靠每个整数的明确位置。','双向无界与基数大小是不同性质。'],connections:[{id:'enumeration',reason:'完整编号需要同时排除遗漏和重复。'},{id:'rational-countable',reason:'整数分子的编号与正分母组成二维位置。'},{id:'cardinality',reason:'明确双射证明 Z 与 N 等势。'}]
},
{
 id:'rational-countable',minutes:28,sourcePages:[18,18],sourceRefs:['Theorem 2.30 · printed p.18 (lecture proof is an exercise)','Teaching expansion: surjective fraction list, deterministic duplicate handling and infinitude'],
 lead:"两个数之间总能再插入一个数，不代表这些数无法逐个编号。稠密程度与基数回答不同的问题。",
 sections:[
 s('representation','Positive denominators give a uniform source set','每个有理数至少有一种合法表示','把符号和分母约定先统一。',
 {"type":"p","text":"分数 1/2 与 2/4 表示同一个数，若按分子、分母列举，会遇到重复，却仍可能完整覆盖每个有理数。先解决遗漏，再解决重复即可。"},
        {"type":"p","text":"用整数分子和正整数分母作为可数的来源网格，再取它们的商。有理数的列表不按数值从小到大排列；稠密性不妨碍这种编号。"},
        callout('Rational representation',String.raw`Every rational number has the form p/q with $p\in\mathbb Z$ and $q\in\mathbb N$. Negative denominators can be made positive by changing both signs.`),
 p(String.raw`分母不能为零，零本身可以由 0/1 表示。表示无需先约成最简：为了覆盖全部有理数，允许 1/2、2/4 等同时出现，随后单独处理重复。`)),
 s('grid','Fractions form an image of a countable grid','先给位置编号，不急着给不同有理数编号','位置不同并不保证分数值不同。',
 m(String.raw`F:\mathbb Z\times\mathbb N\to\mathbb Q,\qquad F(p,q)=p/q.`),
 p(String.raw`F 是满射，因为每个有理数都有这样的表示，但不是单射，例如 (1,2) 与 (2,4) 输出相同。整数已经可数，正整数与自身双射，有限乘积定理给出这个坐标来源集合可数。`)),
 s('proof','A complete proof of countability','覆盖给出至多可数，整数子集保证无限','不要把有重复的列表直接称为双射。',
 proof('The rational numbers are countable',String.raw`Use the proved integer enumeration, pairing bijection and nonempty enumeration characterization.`,String.raw`Show $|\mathbb Q|=|\mathbb N|$.`,[
 {title:'Build a complete list',body:String.raw`Choose the explicit bijection e:N→Z. The map $(m,n)\mapsto(e(m),n)$ is a bijection N²→Z×N. Compose its inverse-pairing input order with F to obtain a surjection N→Q.`,why:'每一对合法分子分母都会被访问，所以每个有理数都出现。'},
 {title:'Resolve duplicates correctly',body:String.raw`For each rational r, use its least occurrence index in that list. Equal least indices imply equal listed values, so this gives an injection Q→N.`,why:'最早出现位置消除所有重复表示，而不是假定最初列表无重复。'},
 {title:'Prove infinitude',body:String.raw`The distinct integers 1,2,3,… are rational, so Q is infinite. An infinite at most countable set is countable, by the established characterization.`,why:'结论要达到本课程的可数无限，不能只停在至多可数。'}
 ],String.raw`Hence Q and N are in bijection.`)),
 s('reduction','Reduced fractions give another de-duplication rule','最简表示与最早出现是两条不同路线','任意选用一条完整规则即可。',
 p(String.raw`也可只保留正分母、互素分子分母的配对，并给零统一保留 $(0,1)$。若两条最简表示相等，交叉相乘和整除性质可证明它们实际相同；这条路线需要相应整数论依据。`),
 p(String.raw`最早出现法不需要先证明最简分数唯一，因此在本节更省依赖。它使用已有列表与自然数良序性，把“重复怎么办”变成可逐步验证的规则。`)),
 s('density','Countable does not mean separated','每个区间都出现，与能否编号是两回事','有理数的稠密性不会推翻编号。',
 p(String.raw`有理数可数，同时在任意非空实开区间中都有有理数。编号顺序不是数轴顺序，不要求相邻列表成员在距离上靠近，也不要求有理数能按大小列出一个“下一个”。`),
 p(String.raw`无理数在每个区间也出现，却不可数：若无理数也至多可数，与 Q 的并会使 R 至多可数，与实数不可数矛盾。这里要等实数不可数建立后再作该推论，不能循环当成前提。`)),
 s('scope','Finite records versus infinite digit streams','分数的有限资料不能类比无限小数展开','实数表示为什么不是同一张二维表。',
 p(String.raw`一个有理数用一对整数的有限资料表示；任意实数的一般无限位展开不是某个固定长度的整数元组。不能因为每一位只有有限选择，就宣布全部无限展开也可数，二进制序列的对角线反例已排除这种外推。`),
 p(String.raw`本证明的每一步都保留具体来源：整数编号、二维配对、分数满射、去重、无限性。掌握这条链，比单独记住“Q 可数”更容易迁移到其他由有限符号资料生成的集合。`))
 ],takeaways:['正分母与整数分子构成覆盖所有有理数的来源集合。','二维位置可数，不代表分数值没有重复。','完整列表用最早出现位置转成单射，再结合无限性得可数无限。','稠密性、大小次序与基数描述不同结构。'],connections:[{id:'integer-countable',reason:'整数分子的显式编号是第一层输入。'},{id:'countable-products',reason:'分子分母的二维位置可以完整编号。'},{id:'enumeration',reason:'最早出现规则处理分数重复。'},{id:'rational-density',reason:'可数集合仍能在每个开区间出现。'}]
}
];
