import {type DeepLesson,p,m,callout,table,proof} from './lesson-types';

export const proofLessons:DeepLesson[]=[
{
 id:'converse',minutes:23,sourcePages:[5,5],sourceRefs:['Definition 1.15(i) · printed p.5','Teaching expansion: converse, inverse, sufficient conditions and repairs'],
 lead:"成功的人都做过某件事，为什么仍不足以说明做这件事就会成功？逆命题检查的，是结果能否唯一指回原来的条件。",
 sections:[
 {
  "id": "why-reverse",
  "title": "Can a successful habit guarantee success?",
  "zh": "把“成功者都具备”倒过来，会多出什么？",
  "summary": "用一份完整的假想记录，区分必要与充分。",
  "blocks": [
    {
      "type": "p",
      "text": "设想只讨论下面四个人，记录是完整的。“是否复盘”与“项目是否成功”都已经给定："
    },
    {
      "type": "table",
      "headers": [
        "Person",
        "Project succeeded P",
        "Reviewed regularly Q"
      ],
      "rows": [
        [
          "A",
          "Yes",
          "Yes"
        ],
        [
          "B",
          "Yes",
          "Yes"
        ],
        [
          "C",
          "No",
          "Yes"
        ],
        [
          "D",
          "No",
          "No"
        ]
      ]
    },
    {
      "type": "p",
      "text": "在这份范围内，每位成功者都复盘，P⇒Q成立；但C复盘仍失败，Q⇒P不成立。把成功者共同具有的性质当成必胜方法，悄悄交换了保证的方向。这个表只展示逻辑结构，没有证明复盘的因果效果。"
    },
    {
      "type": "math",
      "tex": "P\\Rightarrow Q\\quad\\text{does not imply}\\quad Q\\Rightarrow P."
    },
    {
      "type": "p",
      "text": "前一句把Q作为成功的必要条件，后一句却把Q升级成充分条件。是否能升级，需要新证据或新证明。数学里“4的倍数都是偶数”与“偶数都是4的倍数”有完全相同的方向差异，6就是额外落入Q的对象。"
    }
  ]
},
 {id:'definition',title:'Definition: the converse',zh:'交换假设与结论，保留各自的内容',summary:'逆命题只交换方向，不附带否定。',blocks:[
 callout('Definition 1.15(i)',String.raw`The converse of an implication $P\Rightarrow Q$ is $Q\Rightarrow P$. Its truth must be investigated independently; it does not follow from the original implication alone.`),
 table(['Name','Formula','Relation to the original'],[
 ['Original',String.raw`$P\Rightarrow Q$`,'The initial conditional guarantee.'],
 ['Converse',String.raw`$Q\Rightarrow P$`,'A new guarantee in the opposite direction.'],
 ['Inverse',String.raw`$\neg P\Rightarrow\neg Q$`,'Equivalent to the converse, not generally to the original.'],
 ['Contrapositive',String.raw`$\neg Q\Rightarrow\neg P$`,'Equivalent to the original.']]),
 p(String.raw`这些名称针对同一组 $P,Q$。不要把“逆”读成随意加否定，也不要把逆命题与逆否命题混为一谈。逆命题和 inverse 彼此等价，因为它们又是一对逆否命题；原命题与 converse 则可以有不同真值。`)
 ]},
 {id:'failure-row',title:'The original leaves a possible gap',zh:'原命题没有排除哪种情况',summary:'Q 真而 P 假，能通过原命题却击败逆命题。',blocks:[
 m(String.raw`P=\mathrm F,\ Q=\mathrm T\quad\Longrightarrow\quad(P\Rightarrow Q)=\mathrm T,\quad(Q\Rightarrow P)=\mathrm F.`),
 p(String.raw`这一行解释了为什么不能只靠逻辑把原命题倒转。要推翻一个具体逆命题，还需在数学对象中实现这行真假：对象必须满足 $Q$，同时违反 $P$。四的倍数与偶数的例子取六，就同时满足了这两个要求。`),
 p(String.raw`也可能两边都真，例如对整数 $n$，“$n$ 是偶数”与“$n^2$ 是偶数”。此时需要分别证明两个方向，才能得到等价。逻辑不保证逆命题真，也不保证它假；具体对象的性质才决定答案。`)
 ]},
 {id:'worked-domain',title:'Repair a converse by changing the domain',zh:'加入条件，怎样让逆方向成立',summary:'修补必须明确写出来，不能悄悄更换原题。',blocks:[
 proof('Squaring on nonnegative reals',String.raw`Let $x\in[0,\infty)$.`,String.raw`Prove $x^2=4\Rightarrow x=2$.`,[
 {title:'Recover all algebraic possibilities',body:String.raw`If $x^2=4$, then $(x-2)(x+2)=0$. Since $\mathbb R$ has no zero divisors, $x=2$ or $x=-2$.`,why:'先保留平方等式允许的全部解，不提前删除负解。'},
 {title:'Use the added domain restriction',body:String.raw`The possibility $x=-2$ contradicts $x\ge0$. Therefore $x=2$.`,why:'只有新增的非负条件，才给出排除另一个解的合法理由。'}
 ],String.raw`For nonnegative real $x$, $x^2=4$ implies $x=2$.`),
 p(String.raw`原来的“实数范围内 $x^2=4$ 推出 $x=2$”仍然是假命题。上面证明的是加了非负条件的新命题。另一种修补保留原范围，但把结论改成 $x=2$ 或 $x=-2$；这两种改法改变的是不同部分，必须向读者说明。`)
 ]},
 {
  "id": "necessary",
  "title": "Converse questions reveal necessary conditions",
  "zh": "从充分条件走向充要条件",
  "summary": "正向保证与反向保证解决不同的问题。",
  "blocks": [
    {
      "type": "p",
      "text": "若 $P\\Rightarrow Q$，则 $P$ 对 $Q$ 充分，$Q$ 对 $P$ 必要。若逆命题也成立，$P,Q$ 就互为充分必要条件。一个定理先给出容易检验的充分条件，之后研究反向能否成立，是数学中寻找完整刻画的常见路径。"
    },
    {
      "type": "p",
      "text": "例如集合非空且有最大值，一定有上界。但有上界不保证有最大值：$(0,1)$ 的上界 $1$ 不属于集合。这里反向失败揭示的是“达到边界”这项额外信息，不能由“存在边界”恢复。反例因此不只是否定答案，也定位了两种性质之间的差距。"
    },
    {
      "type": "p",
      "text": "回到四人记录：C的作用不是说明复盘无用，而是精确否定“复盘足以保证成功”。一个逆命题失败，不能顺手推成某种行为毫无价值；它只排除当前那份过强保证。"
    }
  ]
},
 {id:'proof-audit',title:'Audit backward steps',zh:'检查推导有没有偷偷倒用定理',summary:'出现熟悉结论时，先核对箭头方向。',blocks:[
 p(String.raw`证明中常见错误是：定理说“满足假设就有性质”，但看到性质后直接宣布假设成立。要使用反向结论，必须有独立证明或已知等价定理。仅仅写“by the theorem”并不能弥补方向不对。`),
 callout('A useful distinction',String.raw`An implication and its converse may both be useful, but they are separate proof obligations. A chain of valid forward implications does not become a chain of equivalences unless every reverse step is also justified.`),
 p(String.raw`阅读等价变形时，逐步问“这一步能回去吗？需要什么范围条件？”若答案不能确定，就先把双箭头改成实际已经证明的单箭头。保留较弱而正确的信息，才能看清还缺哪一项论证。`)
 ]}
 ],takeaways:[
  "先标清原命题方向；成功者共有的条件，不能仅凭这一点升级成成功的充分条件。",
  "Q 真而 P 假是逆命题失败、原命题仍成立的关键情形。",
  "原命题真不能单独决定逆命题真假。",
  "修补逆命题要明说新增条件或改变的结论。"
],connections:[{id:'implication',reason:'先确认原保证的方向与成立范围。'},{id:'contrapositive',reason:'逆否与逆命题是两种不同操作。'},{id:'equivalence',reason:'原命题与逆命题都成立才给出充要条件。'},{id:'maximum-minimum',reason:'有界不自动保证边界被集合元素达到。'}]
},
{
 id:'direct-proof',minutes:26,sourcePages:[5,6],sourceRefs:['Proofs and disproofs · printed p.5','Teaching expansion: definitions, witness construction and dependency-aware estimates'],
 lead:"证明不是把目标换一种说法重复一遍，而是从允许使用的信息出发，搭出一条能走到目标的路。",
 sections:[
 {
  "id": "proof-task",
  "title": "Separate what is given from what is required",
  "zh": "先把已知与目标分开",
  "summary": "目标的形式往往提示证明应该怎样结束。",
  "blocks": [
    {
      "type": "p",
      "text": "若两段排练时长都是十五分钟的整数倍，合并后为什么仍是十五分钟的整数倍？将两段写成 15m、15n，相加就得到 15(m+n)，关键结构直接露出来了。"
    },
    {
      "type": "callout",
      "title": "Direct proof",
      "text": "To prove $P\\Rightarrow Q$ directly, assume $P$ and derive $Q$ using definitions, established results and valid inference. For a universally quantified implication, take an arbitrary admissible object satisfying $P$.",
      "tone": "insight"
    },
    {
      "type": "p",
      "text": "“已知”是可以使用的资源，“目标”是仍然欠缺的结论。若目标是存在某个对象，最后需要见证及其验证；若目标是某个集合包含于另一个集合，就应从任意原集合元素开始。先认清证明欠什么，比先找一串看起来有关的等式有效。"
    },
    {
      "type": "p",
      "text": "可从目标向后分析寻找路线，但正式推导中的每个断言仍须有依据。草稿中“如果能找到这个常数就好了”是一种探索；成稿中必须真的构造常数并说明它为何合法。探索时倒推，不能变成证明时把目标当已知。"
    }
  ]
},
 {id:'definitions',title:'Unpack the definition that creates a witness',zh:'展开定义，得到真正可使用的信息',summary:'一个性质的名字，通常隐藏着可构造的数或全称条件。',blocks:[
 p(String.raw`“$n$ 是偶数”展开为存在整数 $k$ 使 $n=2k$；“$A$ 有上界”展开为存在实数 $u$，对每个 $a\in A$ 都有 $a\le u$。证明需要操作的是这些具体见证与不等式，而不是反复重复“偶数”“有界”两个标签。`),
 proof('The sum of two even integers',String.raw`Let $a,b\in\mathbb Z$ be even.`,String.raw`Show that $a+b$ is even.`,[
 {title:'Extract the defining witnesses',body:String.raw`There exist $r,s\in\mathbb Z$ such that $a=2r$ and $b=2s$.`,why:'分别展开两个存在性定义；两个偶数不必共用同一个参数。'},
 {title:'Construct a witness for the target',body:String.raw`Set $t=r+s$. Closure of the integers under addition gives $t\in\mathbb Z$.`,why:'目标需要整数见证，所以除了给出公式，还要验证参数仍是整数。'},
 {title:'Verify the required form',body:String.raw`We have $a+b=2r+2s=2(r+s)=2t$. Hence $a+b$ is even.`,why:'把候选见证代回偶数定义，闭合证明任务。'}
 ],String.raw`The sum of two even integers is even.`)
 ]},
 {id:'quantifiers',title:'Follow the order of dependence',zh:'构造对象的次序要服从量词',summary:'先固定允许依赖的输入，再给出统一有效的响应。',blocks:[
 p(String.raw`如果目标是 $\forall\varepsilon>0\exists\delta>0:\cdots$，就先固定任意正的 $\varepsilon$，然后构造可依赖它的 $\delta$。若后面还有任意输入 $x$，则 $\delta$ 通常不能再随那个 $x$ 改变；否则并未完成同一个目标。`),
 proof('A direct error estimate',String.raw`Let $\varepsilon>0$.`,String.raw`Find $\delta>0$ such that for every real $x$, $|x-2|<\delta$ implies $|3x-6|<\varepsilon$.`,[
 {title:'Choose before the varying input',body:String.raw`Set $\delta=\varepsilon/3>0$. This choice depends only on $\varepsilon$.`,why:'先固定容许误差，再选择一个对全部后续 x 都有效的阈值。'},
 {title:'Verify the guarantee',body:String.raw`Let $x\in\mathbb R$ satisfy $|x-2|<\delta$. Then $|3x-6|=3|x-2|<3\delta=\varepsilon$.`,why:'绝对值的乘法性质将输入误差转成输出误差，严格符号也被保留。'}
 ],String.raw`The choice $\delta=\varepsilon/3$ satisfies the required estimate.`),
 p(String.raw`这段推导只是完整解释一个估计，不需要提前调用连续性定理。以后使用极限定义时，外层任意误差、内层构造阈值、最后检查所有合法输入，仍然是同一个证明结构。`)
 ]},
 {id:'legal-steps',title:'State why an operation is legal',zh:'代数操作的条件也是证明的一部分',summary:'会计算，不等于每次都可以做同样的计算。',blocks:[
 table(['Operation','Condition to check','Possible failure'],[
 ['Divide by an expression','The divisor is nonzero.','Dividing by x may delete x=0.'],
 ['Multiply an inequality','The factor sign is known.','A negative factor reverses the direction.'],
 ['Use a theorem','All hypotheses hold.','Boundedness alone does not guarantee a maximum.'],
 ['Choose a witness','It lies in the required domain.','A real witness may not be rational.']]),
 p(String.raw`例如从 $a<b$ 乘上 $c$，当 $c>0$ 时仍有 $ac<bc$；当 $c<0$ 时方向相反；当 $c=0$ 时只能得到相等。若证明没有控制 $c$ 的符号，就不能默认保留方向。小小的合法性检查，往往正是证明与一串形式计算的差别。`)
 ]},
 {id:'arbitrary',title:'An arbitrary object is not a convenient example',zh:'任意对象不是随手挑一个好算的例子',summary:'全称证明必须避免隐藏的特殊假设。',blocks:[
 p(String.raw`要证明所有偶数之和仍为偶数，代入 $2+4=6$ 只展示一次成功。上面的正式证明用任意整数参数 $r,s$，没有依赖它们的具体大小，才覆盖了所有输入。参数化的价值是保留对象的一般性，而不是让符号看起来复杂。`),
 p(String.raw`分情况并不破坏一般性，只要分类穷尽。例如处理实数可分 $x\ge0$ 与 $x<0$，两个分支覆盖全部范围。若只讨论 $x>0$ 与 $x<0$ 而忘了零，则证明有缺口；“类似可得”也必须真的适用于遗漏的边界。`),
 callout('Do not assume what you want',String.raw`If the goal is $Q$, merely deriving a consequence of $Q$ does not prove $Q$. A backward analysis must be followed by a justified forward argument, or every backward step must be proved reversible.`,'caution')
 ]},
 {id:'higher-view',title:'A proof is a chain of accountable information',zh:'让每一步的信息来源都能被追踪',summary:'已知、构造、验证、结论构成可复用的骨架。',blocks:[
 p(String.raw`完成一段直接证明后，可检查四件事：起点是不是题目真的给出的条件；构造是否只依赖已经固定的参数；每步操作是否满足定义域或符号要求；最后一句是否精确回到目标，而不是只证明了它的一个必要条件。`),
 p(String.raw`并非所有问题都适合从正面展开。若目标是否定性质，逆否证明可能更自然；若两个假设互不相容，反证法可能更短。选择直接证明不是一种必须坚持的风格，而是在当前定义容易产生可用信息时，选择最清楚的路线。`)
 ]}
 ],takeaways:['先分清已知资源与目标所要求的证据类型。','展开定义，提取见证或全称条件，再构造并验证。','任意对象不可被方便例子替代，分情况要覆盖边界。','每步运算和定理调用都需要满足合法条件。'],connections:[{id:'implication',reason:'直接证明兑现从前提到结论的条件保证。'},{id:'quantifiers',reason:'构造对象必须服从量词规定的依赖关系。'},{id:'inclusion',reason:'集合包含的直接证明从任意元素展开。'},{id:'epsilon-delta',reason:'误差阈值的构造沿用同一证明骨架。'}]
},
{
 id:'contrapositive',minutes:27,sourcePages:[5,6],sourceRefs:['Definition 1.15(ii), Theorem 1.16 and Example 1.17 · printed pp.5–6','Source terminology correction: contraposition is distinguished from contradiction','Teaching expansion: bounded quantifiers and domain-sensitive negation'],
 lead:"“没触发警报”什么时候能说明“没有故障”？只有先握有“只要故障就必报警”的保证，反向排除才成立。逆否命题保留的正是这份方向。",
 sections:[
 {
  "id": "definition",
  "title": "When can silence rule out a fault?",
  "zh": "从结果没有发生，排除哪一种前提？",
  "summary": "先写出保证，再倒过来检查；不把理想规则当现实事实。",
  "blocks": [
    {
      "type": "p",
      "text": "假设一个理想系统确实满足“有故障P，就报警Q”。若现在没有报警，却仍有故障，就会同时出现P与非Q，直接违反原保证。所以没有报警可推出没有故障。若系统可能漏报，原保证已经不成立，这种推断也就失去依据。"
    },
    {
      "type": "math",
      "tex": "(P\\Rightarrow Q)\\iff(\\neg Q\\Rightarrow\\neg P)."
    },
    {
      "type": "p",
      "text": "注意它没有说“报警就一定故障”：警报也可能由其他原因触发。逆否是同时否定两端并交换方向，不是简单把箭头倒过来。数学证明常利用这条等价，把难以正推的目标改成更容易反排的路线。"
    },
    {
      "type": "callout",
      "title": "Definition 1.15(ii)",
      "text": "The contrapositive of $P\\Rightarrow Q$ is $\\neg Q\\Rightarrow\\neg P$. In classical logic, these two implications are equivalent.",
      "tone": "insight"
    }
  ]
},
 {id:'logic',title:'Both forms exclude the same failure',zh:'为什么逆否保留原来的信息',summary:'从失败情形看等价，比死记符号更可靠。',blocks:[
 m(String.raw`\neg(P\Rightarrow Q)\Longleftrightarrow P\land\neg Q,\qquad \neg(\neg Q\Rightarrow\neg P)\Longleftrightarrow\neg Q\land P.`),
 p(String.raw`两边的失败情形只是且的顺序不同，所以它们在每种真假组合下同真同假。也可从 $P\Rightarrow Q$ 等价于 $\neg P\lor Q$ 出发，把逆否形式化为 $Q\lor\neg P$，再用或的交换律。这里的双重否定使用了本课程的经典逻辑背景。`),
 table(['Form','What to assume','What to prove'],[
 ['Direct implication',String.raw`$P$`,String.raw`$Q$`],
 ['Contrapositive',String.raw`$\neg Q$`,String.raw`$\neg P$`],
 ['Converse',String.raw`$Q$`,String.raw`$P$`]])
 ]},
 {id:'parity',title:'A full example: an even square',zh:'偶数平方结论，为什么从奇数入手',summary:'结论的否定给出了明确的代数形式。',blocks:[
 p(String.raw`目标是对整数 $n$，若 $n^2$ 是偶数，则 $n$ 是偶数。直接从 $n^2=2k$ 解出 $n$ 不容易保留整数结构；但 $n$ 不是偶数时，由整数的奇偶分类，它可以写成 $2r+1$。这个形式展开后立即能控制平方的奇偶。`),
 proof('If an integer square is even, its root is even',String.raw`Let $n\in\mathbb Z$. Use the integer parity fact that every integer is either even or odd, and an odd integer has the form $2r+1$ with $r\in\mathbb Z$.`,String.raw`Prove that $n^2$ even implies $n$ even.`,[
 {title:'Assume the negation of the conclusion',body:String.raw`Assume $n$ is not even. Then $n=2r+1$ for some $r\in\mathbb Z$.`,why:'使用整数的奇偶分类；“不是偶数就是奇数”依赖整数范围，不能移到所有实数上。'},
 {title:'Compute the parity of the square',body:String.raw`Then $n^2=(2r+1)^2=2(2r^2+2r)+1$. Since $2r^2+2r\in\mathbb Z$, the square $n^2$ is odd and hence not even.`,why:'给出奇数所需的整数见证，得到原前提的否定。'},
 {title:'Invoke contraposition',body:String.raw`We have proved that $n$ not even implies $n^2$ not even. This is the contrapositive of the required implication.`,why:'原目标与已证明的逆否命题逻辑等价，所以任务已完成。'}
 ],String.raw`For every integer $n$, if $n^2$ is even, then $n$ is even.`),
 p(String.raw`这里明确把奇偶分类作为已知整数事实，而不是在证明中偷偷假定。若还未建立这个分类，可由整数除以二的余数只有零或一得到；它不是对任意数系自动成立的规则。`)
 ]},
 {id:'negate-carefully',title:'Negate the whole conclusion',zh:'复合结论必须整体否定',summary:'逆否的难点常在量词与连接词，而非换箭头。',blocks:[
 p(String.raw`若结论是 $A\land B$，逆否起点是 $\neg A\lor\neg B$，不能只选其中一项失败。若前提是 $C\lor D$，逆否目标是 $\neg C\land\neg D$，必须同时排除两个分支。原句的范围、已有参数和定义域都保持不变。`),
 m(String.raw`P\Rightarrow(Q\land R)\quad\Longleftrightarrow\quad(\neg Q\lor\neg R)\Rightarrow\neg P.`),
 p(String.raw`带量词时也一样。例如结论“每个 $x\in A$ 都满足 $Q(x)$”的否定是存在一个 $x\in A$ 不满足。这个失败者必须属于原范围，而不是从范围外随意找。若否定少了一层量词，证明的就可能是一个更强假设下的较弱任务。`)
 ]},
 {id:'versus-contradiction',title:'Contraposition and contradiction are related but distinct',zh:'逆否证明与反证法怎样区分',summary:'看真正采用的假设与最终推出的对象。',blocks:[
 table(['Method for proving P ⇒ Q','Additional assumptions','Immediate endpoint'],[
 ['Contraposition',String.raw`$\neg Q$`,String.raw`$\neg P$`],
 ['Contradiction',String.raw`$P$ and $\neg Q$`,'An explicit contradiction.']]),
 p(String.raw`逆否证明可以是一段完全正面的计算：假设 $n$ 奇，算出 $n^2$ 奇，结束时不需要出现矛盾。若同时假设 $n^2$ 偶，再算出它奇，就把同一数学想法组织成反证法。两种写法可以共享内容，但逻辑结构不同。`),
 callout('Source clarification',String.raw`Theorem 1.16 in the notes is headed “Proof by contradiction”, but its displayed equivalence is the law of contraposition. Example 1.17 can be written cleanly as the contrapositive argument above. The two proof methods should not be identified solely because they use negation.`)
 ]},
 {id:'choose-method',title:'Choose the direction that exposes structure',zh:'什么情况下逆否更自然',summary:'看哪一端的否定能产生容易操作的信息。',blocks:[
 p(String.raw`如果“不是某性质”有明确形式，如整数不是偶数就有奇数表示，逆否常能打开代数结构。若否定结论变成复杂的多重量词，而原前提已经给出一个见证，直接证明可能更简洁。方法选择应由定义决定，而不是看到“证明”就固定用某个模板。`),
 p(String.raw`结束时应写明已证明的是哪条逆否蕴含，再回到原目标。这样读者能核对两端是否真正对应，也能看出你没有误把逆命题当成等价形式。逻辑变换的价值，是换一个更好走的起点而保留原任务。`)
 ]}
 ],takeaways:['逆否将 P⇒Q 改为非Q⇒非P，二者逻辑等价。','证明逆否不需要额外假定 P 为真。','复合结论的否定要保留范围并处理全部量词、连接词。','逆否可直接推出非P；反证法以显式矛盾为终点。'],connections:[{id:'negation',reason:'两端的否定必须完整而准确。'},{id:'quantifier-negation',reason:'带量词结论的否定决定正确起点。'},{id:'converse',reason:'逆命题一般不与原蕴含等价。'},{id:'contradiction',reason:'同一数学构造可采用不同的逻辑组织方式。'}]
},
{
 id:'contradiction',minutes:29,sourcePages:[5,6],sourceRefs:['Theorem 1.16 heading and Example 1.17 discussion · printed pp.5–6','Teaching expansion: classical reductio, no largest rational and the square-root argument','Formal irrational-root treatment is linked separately; existence is not proved here'],
 lead:"如果真的有“最后一个素数”，为什么这份完整名单本身就能帮你造出名单外的素因子？反证法让假设提供材料，再让材料反过来击败假设。",
 sections:[
 {
  "id": "structure",
  "title": "A supposedly complete list defeats itself",
  "zh": "先接受对方的假设，究竟能多拿到什么？",
  "summary": "矛盾必须与明确的已知事实冲突，不能只凭结果出乎意料。",
  "blocks": [
    {
      "type": "p",
      "text": "假设素数只有p₁,…,pₖ。把它们全部相乘再加1，得到N=p₁⋯pₖ+1>1。每个名单中的素数去除N，余数都为1；可N又必有素因子，所以那位素因子不在声称完整的名单里。"
    },
    {
      "type": "math",
      "tex": "N=p_1\\cdots p_k+1,\\qquad p_i\\nmid N\\ \\ (1\\le i\\le k)."
    },
    {
      "type": "p",
      "text": "不需要声称N本身一定为素数；找到它的一个素因子就足够。原假设给出“所有素数已列全”，推导却迫出“存在名单外素数”，二者不能同时成立。这个例子使用初等整数事实N>1必有素因子，重点是反证的逻辑结构，而不是凭有限计算判断素性。"
    },
    {
      "type": "callout",
      "title": "Proof by contradiction",
      "text": "To prove a statement $S$ from given assumptions $H$, suppose $\\neg S$ in addition to $H$ and derive an impossibility. In classical logic, this establishes $S$. To prove $P\\Rightarrow Q$, the added failure assumption is $P\\land\\neg Q$.",
      "tone": "insight"
    }
  ]
},
 {id:'real-contradiction',title:'Identify the incompatible pair',zh:'矛盾必须指出哪两项不能同时成立',summary:'违背定义、次序或已知定理，才是可核查的终点。',blocks:[
 table(['Valid endpoint','Why it is impossible'],[
 [String.raw`$r<r$ for a real r`,'Strict order is irreflexive.'],
 [String.raw`$t>0$ and $t\le0$`,'The order conditions are incompatible.'],
 ['An integer is both even and odd','The parity classes are disjoint.'],
 ['A pair is coprime and has a common divisor 2','This contradicts the chosen reduced representation.']]),
 p(String.raw`一个值特别大、某式不容易化简、算出一个此前没见过的数，都不是矛盾。矛盾需要已经建立的不可能性。例如集合非空却有一个不属于它的点很正常；只有断言“这个点属于它”与“这个点不属于它”同时出现，才构成成员关系的直接冲突。`)
 ]},
 {id:'no-largest',title:'A short complete contradiction',zh:'不存在最大有理数，如何从假设中构造冲突',summary:'否定目标给出一个具体候选，再构造打破它的对象。',blocks:[
 proof('There is no largest rational number',String.raw`The rational numbers are closed under addition, and $1\in\mathbb Q$.`,String.raw`Prove that $\mathbb Q$ has no largest element.`,[
 {title:'Assume the negation',body:String.raw`Suppose $r\in\mathbb Q$ is a largest rational number. Thus $q\le r$ for every $q\in\mathbb Q$.`,why:'“有最大有理数”同时提供成员资格和对全部有理数的控制。'},
 {title:'Construct an admissible challenger',body:String.raw`Set $q=r+1$. Closure gives $q\in\mathbb Q$, and $q>r$.`,why:'必须构造仍在原范围内的对象；不能拿任意实数替代有理数。'},
 {title:'Display the contradiction',body:String.raw`Maximality requires $q\le r$, whereas the construction gives $q>r$. These cannot both hold.`,why:'把冲突写成明确的一对不相容不等式，结束临时假设。'}
 ],String.raw`Therefore no largest rational number exists.`),
 p(String.raw`这个证明也可写成直接排除每个候选：任给 $r\in\mathbb Q$，$r+1$ 更大。反证法与直接法在这里使用同一构造。两种写法的区别是论证的组织，不是结果的强弱。`)
 ]},
 {id:'irrational-preview',title:'A longer example and its hidden assumptions',zh:'平方等于二的有理数为什么不可能存在',summary:'教学展开：约分表示与奇偶性都需要明确交代。',blocks:[
 proof('No rational number has square 2',String.raw`Every rational number can be written $a/b$ with $a,b\in\mathbb Z$, $b\ne0$, and $a,b$ coprime. Use the proved parity fact: an integer with even square is even.`,String.raw`Show that no $r\in\mathbb Q$ satisfies $r^2=2$.`,[
 {title:'Assume and normalize a witness',body:String.raw`Suppose $r=a/b$ is a reduced rational representation with $r^2=2$. Then $a^2=2b^2$.`,why:'先取互素表示，给后面的公因子矛盾一个真正的已知前提。'},
 {title:'Force the numerator to be even',body:String.raw`The equality makes $a^2$ even, so $a$ is even. Write $a=2k$ with $k\in\mathbb Z$.`,why:'使用前一篇已说明的奇偶结论，不把“平方偶则本身偶”当未经证明的直觉。'},
 {title:'Force the denominator to be even',body:String.raw`Substitution gives $4k^2=2b^2$, hence $b^2=2k^2$. Thus $b$ is even as well.`,why:'代回原等式，使同一个奇偶事实也适用于分母。'},
 {title:'Contradict the normalized choice',body:String.raw`Both $a$ and $b$ are divisible by 2, contradicting that they are coprime.`,why:'“分子分母都偶”本身并非不可能；它与已经选定的互素表示共同产生矛盾。'}
 ],String.raw`There is no rational solution of $r^2=2$.`),
 p(String.raw`这个论证排除的是有理数解，不负责证明实数解存在。后续无理根号二的文章会把存在性、正根选择和无理性分开说明。不能因为某范围内没有解，就直接宣称另一个范围内必有解。`)
 ]},
 {id:'pitfalls',title:'A contradiction must use only legitimate information',zh:'反证法不能修复前面不合法的步骤',summary:'错误计算也能产生矛盾，但不能产生有效证明。',blocks:[
 p(String.raw`若临时假设后除以一个可能为零的量，或者调用尚未证明且依赖本结论的定理，最后得到矛盾也无法说明目标成立。矛盾只说明整组使用过的信息不相容；必须确保除了临时假设之外，所有依据和操作都可靠。`),
 callout('Do not strengthen the negation silently',String.raw`To prove that at least one element has a property, the negation says that every element lacks it. To prove that every element has the property, the negation says that at least one element lacks it. These are different starting assumptions.`,'caution'),
 p(String.raw`反证时保留变量依赖也很重要。否定收敛给出一个固定正误差，无论从哪个尾部开始都能找到坏指标；若每次换一个误差，就不一定是在同一个否定假设下推导。逻辑变换精确与否，会直接决定矛盾针对的对象。`)
 ]},
 {id:'method-view',title:'When contradiction clarifies the problem',zh:'什么时候用反证能看见结构',summary:'假设的失败情形如果自带可操作对象，反证常很自然。',blocks:[
 p(String.raw`唯一性证明常先假设存在两个不同候选，再用同一性质说明它们必须相同；不存在性证明常假设存在一个见证，再构造冲突。若正面构造已经很简单，直接证明可能更便于看清对象如何产生。无需为了形式统一，把每篇证明都写成反证。`),
 p(String.raw`更高层看，反证法是一种排除法：先把目标失败的范围完整地打开，再用已知结构把这个范围清空。好的反证不仅给出“所以矛盾”，还让人看到为什么这个错误设想无法被数学对象容纳。`)
 ]}
 ],takeaways:['反证从目标的精确否定出发，保持所有原有前提。','终点必须是明确不相容的命题，而非不熟悉或难计算。','矛盾依赖的每一步都必须合法，不能循环引用。','无有理数解与有实数解是不同任务。'],connections:[{id:'negation',reason:'否定必须覆盖目标失败的全部情形。'},{id:'contrapositive',reason:'逆否不必以矛盾结束，两种结构需要区分。'},{id:'irrational-root',reason:'完整无理性论证使用约分与奇偶性的冲突。'},{id:'limit-uniqueness',reason:'两个不同候选极限的假设可以被误差估计排除。'}]
},
{
 id:'counterexample',minutes:25,sourcePages:[5,9],sourceRefs:[
  "Proofs and disproofs · printed p.5",
  "Exercise 1.38 and logic–set correspondence · printed p.9",
  "Teaching expansion: witness verification, counterexample design and theorem repair",
  "Teaching computation: n²+n+41 verified prime for n=0,...,39 by exact trial division; n=40 gives 41²"
],
 lead:"一个公式连续40次给出素数，第41次却失效。再多的成功案例，也没有替“每一次都成立”完成证明。",
 sections:[
 {
  "id": "logic",
  "title": "Forty successes, then one decisive failure",
  "zh": "规律看起来可靠，到哪一步才被推翻？",
  "summary": "反例要同时进入原范围、满足假设、违反结论。",
  "blocks": [
    {
      "type": "p",
      "text": "考虑F(n)=n²+n+41，规定n是非负整数。代入n=0到39，这40个结果都为素数。若因此猜想“每个非负整数都会产生素数”，下一个位置就会暴露问题："
    },
    {
      "type": "math",
      "tex": "F(40)=40^2+40+41=1681=41^2."
    },
    {
      "type": "p",
      "text": "40是合法非负整数，1681却有非平凡因子41，因而不是素数。这个例子完整地满足了“进入范围—符合前提—违反结论”三项要求。前面40次成功没有消失，但它们再也不能支持那句全称结论。"
    },
    {
      "type": "math",
      "tex": "\\neg\\bigl(\\forall x\\in A\\,[P(x)\\Rightarrow Q(x)]\\bigr)\\Longleftrightarrow\\exists x\\in A\\,[P(x)\\land\\neg Q(x)]."
    },
    {
      "type": "p",
      "text": "不对称来自命题说的是“所有”。若原句只是“至少有一个位置产生素数”，F(40)失败毫无杀伤力，因为F(0)=41已经给出了成功见证。先读准量词，再决定一个例子究竟能证明什么。"
    }
  ]
},
 {id:'verification',title:'Three checks for a complete counterexample',zh:'反例的三项验证',summary:'给出对象只是开始，还需核对假设和结论。',blocks:[
 proof('A positive real need not have square larger than itself',String.raw`Consider the claim: for every $x\in\mathbb R$, if $x>0$ then $x^2>x$.`,String.raw`Disprove the claim with a counterexample.`,[
 {title:'Choose an admissible object',body:String.raw`Take $x=1/2\in\mathbb R$.`,why:'对象属于原命题规定的实数范围。'},
 {title:'Verify the hypothesis',body:String.raw`We have $x=1/2>0$.`,why:'必须通过前提；取负数即使结论失败，也不能推翻这条条件保证。'},
 {title:'Verify the failure of the conclusion',body:String.raw`But $x^2=1/4<1/2=x$, so $x^2>x$ is false.`,why:'计算得到的是原结论的否定，且与同一个 x 对应。'}
 ],String.raw`The universal implication is false.`),
 p(String.raw`这里也能取 $x=1$，因为 $x^2=x$ 已违反严格大于。边界等号也是合法失败情形，不必非找一个“反方向严格成立”的例子。精确否定会扩大你可以使用的反例，而不是让任务更苛刻。`)
 ]},
 {id:'design',title:'Search where information is lost',zh:'怎样有方向地设计反例',summary:'从被省略的条件、边界与量词依赖开始。',blocks:[
 table(['Suspicious step','Where to look','Example of failure'],[
 ['A strict inequality is assumed automatic','At an endpoint or equality case',String.raw`$x=1$ defeats $x>0\Rightarrow x^2>x$.`],
 ['A division ignores zero','Where the divisor vanishes',String.raw`$0\cdot1=0\cdot2$ but $1\ne2$.`],
 ['A converse is used','Where the conclusion holds for another reason','6 is even but is not divisible by 4.'],
 ['Separate constants are treated as uniform','A family requiring larger and larger constants',String.raw`$\forall x\in\mathbb R\exists M>|x|$ gives no common M.`]]),
 p(String.raw`反例常来自最简单的结构：零、一、端点、单元素集、空集、开区间、两个方向不同的数。选择简单对象不是取巧，因为逻辑上的反驳只需一次合法失败；简单对象能让失败原因更透明。`),
 p(String.raw`不过不能为了好算而改变题目。如果原条件要求非空，空集不合法；如果要求正数，零不合法；如果要求所有成员都有同一个界，每人各自有界不满足前提。先把题目条件列清，比盲目试数更节省工作。`)
 ]},
 {id:'bounded-example',title:'A bound need not be attained',zh:'用开区间定位一个缺失条件',summary:'结构性反例要把结论失败的原因解释完整。',blocks:[
 proof('A nonempty bounded set need not have a maximum',String.raw`Consider the claim: every nonempty bounded subset of $\mathbb R$ has a maximum.`,String.raw`Construct and verify a counterexample.`,[
 {title:'Verify the assumptions',body:String.raw`Let $A=(0,1)$. It is nonempty because $1/2\in A$, and it is bounded because $A\subseteq[0,1]$.`,why:'非空与有界分别核对，不能只画出区间就跳过条件。'},
 {title:'Defeat every proposed maximum',body:String.raw`For any $a\in A$, set $b=(a+1)/2$. Then $b-a=(1-a)/2>0$ and $1-b=(1-a)/2>0$. Thus $a<b<1$, so $b\in A$.`,why:'要说明没有最大值，必须击败每一个成员候选，而非只说 1 不属于 A。'},
 {title:'Conclude failure of the claim',body:String.raw`Every member of $A$ has a larger member in $A$, so $A$ has no maximum.`,why:'候选全部失败，否定最大值的存在。'}
 ],String.raw`The set $(0,1)$ satisfies the assumptions and violates the conclusion.`),
 p(String.raw`这个反例定位了“边界是否被达到”的缺口。有上界不等于有最大值，上确界也不必属于集合。要修补结论，应研究额外结构，而不是把“有界”重新解释成“有最大元素”。`)
 ]},
 {id:'limits',title:'What a counterexample does and does not prove',zh:'反例推翻原句，但不自动给出新定理',summary:'排除一个猜想，不等于证明它的反面全称版本。',blocks:[
 p(String.raw`取 $x=1/2$ 推翻“所有正数都有 $x^2>x$”，并不证明“所有正数都有 $x^2\le x$”；$x=2$ 就违反后一句。原全称命题的否定只是存在一个失败者，不是所有对象都失败。`),
 p(String.raw`同样，反例说明某些假设不足，不代表其他假设无用。一个有界集没有最大值，不能推出“任何有界集都没有最大值”。$[0,1]$ 就有最大值。正确的结论应恰好停在已经证明的范围内。`),
 callout('Finite testing is asymmetric',String.raw`Many successful examples do not prove a universal statement over an infinite domain. A single fully verified failure does disprove it. Computation can suggest a counterexample, but its exact domain and inequalities must still be checked.`)
 ]},
 {
  "id": "repair",
  "title": "Use the failure to improve the statement",
  "zh": "把失败原因转成下一步研究线索",
  "summary": "修补后仍需独立证明，不能靠反例自动完成。",
  "blocks": [
    {
      "type": "p",
      "text": "对平方不等式，分解 $x^2-x=x(x-1)$ 可以看出：当 $x>1$ 时严格大于；当 $0<x<1$ 时严格小于；当 $x=1$ 时相等。这样反例不只让原句失败，还提示了完整的区间划分。每一段的符号判断仍要单独说明。"
    },
    {
      "type": "p",
      "text": "对最大值问题，可继续研究闭性、紧致性及非空条件，得到更准确的存在性定理。修补命题是一项新证明任务：增加的条件必须足够，改变的结论也不能比实际依据更强。反例最有价值的地方，是让缺失的信息变得具体。"
    },
    {
      "type": "p",
      "text": "本例也提醒我们别过度修补：改成“n≤39时产生素数”是可逐项检验的有限陈述；它不是关于更大指标的新保证。一个反例告诉你旧命题失败，却不会自动替你找到最强的正确版本。"
    }
  ]
}
 ],takeaways:[
  "成功样本支持猜想，合法反例否定全称保证；判断力量来自量词，而不是样本数量。",
  "严格不等式失败也包括等号边界。",
  "一个成功例子不证明全称，一个合法失败者可以推翻全称。",
  "反例否定原句，但不自动证明全称反面或修补后的定理。"
],connections:[{id:'quantifier-negation',reason:'反例的证据形状来自否定全称量词。'},{id:'implication',reason:'前提真且结论假，才构成条件保证的失败。'},{id:'maximum-minimum',reason:'有界与达到最大值之间的缺口由开区间揭示。'},{id:'converse',reason:'逆命题的反例必须满足原结论而违反原前提。'}]
},
{
  "id": "induction",
  "minutes": 31,
  "sourcePages": [
    9,
    10
  ],
  "sourceRefs": [
    "Proof by induction and Example 1.39 · printed pp.9–10",
    "Course convention: natural numbers start at 1",
    "Teaching expansion: finite sums, strong induction, starting indices and missing links",
    "Teaching expansion: odd-number sum; historical-case analogy distinguishes observed instances from a proven induction step"
  ],
  "lead": "过去反复出现的结果，可以积累证据；数学上的必然还需要一条不会中断的传递规则。归纳法把无限多个结论交给一个起点和一种可验证的连接。",
  "sections": [
    {
      "id": "start-here",
      "title": "What connects the hundredth case to the next one?",
      "zh": "看见一百次成立，还缺少什么？",
      "summary": "先区分已经观察到的案例，与对所有阶段作出的承诺。",
      "blocks": [
        {
          "type": "p",
          "text": "设想你查阅了一百个历史案例，某种安排之后都出现了相似结果。这些案例记录了已经发生的情况，但还没有给出“只要第k次成立，第k+1次就必定成立”的统一保证；下一次的条件也可能不同。数学归纳法研究的是：在明确的递进结构中，怎样建立并验证这条连接。"
        },
        {
          "type": "p",
          "text": "先看一个可精确计算的模式：1=1²，1+3=2²，1+3+5=3²。它提示“前n个奇数之和等于n²”。继续试算能增加例子；要说明每一个自然数都成立，还需要解释相邻阶段如何连接。"
        },
        {
          "type": "math",
          "tex": "(k+1)^2-k^2=2k+1."
        },
        {
          "type": "p",
          "text": "右边恰好是下一次要加入的奇数。这个代数关系给出了可证明的传递机制。历史案例的类比只对应“已检查若干次与掌握统一传递条件”的区别；现实规律的证据与适用条件仍需另行研究。"
        }
      ]
    },
    {
      "id": "principle",
      "title": "A starting point and a uniform transition",
      "zh": "起点与统一的传递规则缺一不可",
      "summary": "归纳原理说明有限步可达结构怎样支持无限个结论。",
      "blocks": [
        {
          "type": "callout",
          "title": "Mathematical induction",
          "text": "Let $n_0\\in\\mathbb Z$ and let $P(n)$ be a statement for every integer $n\\ge n_0$. If $P(n_0)$ holds and $\\forall k\\in\\mathbb Z,\\ k\\ge n_0:\\ P(k)\\Rightarrow P(k+1)$ holds, then $P(n)$ holds for every integer $n\\ge n_0$.",
          "tone": "insight"
        },
        {
          "type": "p",
          "text": "本课程 $\\mathbb N=\\{1,2,3,\\ldots\\}$，但具体结论可以从二开始，或从更大的指定整数开始。基步要对齐真正的起点，归纳步也要在相同范围内统一成立。检查 $P(1),P(2),P(3)$ 没有提供从任意 $P(k)$ 到 $P(k+1)$ 的机制。"
        },
        {
          "type": "p",
          "text": "多米诺骨牌可以帮助直觉，但真正承担保证的是归纳原理。每个自然数都能从起点经有限次加一到达，不存在一个自然数需要“无限次以后”才轮到。这个结构不能直接搬到所有实数指标上。"
        }
      ]
    },
    {
      "id": "odd-sum",
      "title": "Find the mechanism, then write the proof",
      "zh": "新增的奇数，为什么刚好补成下一个平方？",
      "summary": "先从目标的差额反推新增项，再按基步与归纳步验证。",
      "blocks": [
        {
          "type": "p",
          "text": "假设旧和已经是k²，想让新和变成(k+1)²，就需要新增(k+1)²−k²=2k+1。求和定义恰好提供同一项，因此归纳假设有一个明确可用的位置。"
        },
        {
          "type": "proof",
          "title": "The sum of the first n odd numbers",
          "given": "For $n\\ge1$, let $S_n=\\sum_{j=1}^n(2j-1)$.",
          "goal": "Prove $S_n=n^2$ for every $n\\in\\mathbb N$.",
          "steps": [
            {
              "title": "Verify the starting point",
              "body": "For $n=1$, $S_1=1=1^2$.",
              "why": "验证一个真实起点，让传递规则有可以启动的真命题。"
            },
            {
              "title": "Fix an arbitrary stage",
              "body": "Let $k\\ge1$ be arbitrary and assume $S_k=k^2$. We must prove $S_{k+1}=(k+1)^2$.",
              "why": "只在证明这一条蕴含时临时接受第k项；没有提前接受下一项。"
            },
            {
              "title": "Identify what the new stage adds",
              "body": "By the definition, $S_{k+1}=S_k+(2k+1)$. The hypothesis gives $S_{k+1}=k^2+2k+1=(k+1)^2$.",
              "why": "新增奇数正好等于两个相邻平方的差，因而可以把旧结论嵌入下一项。"
            },
            {
              "title": "Apply induction",
              "body": "The base case holds and $P(k)\\Rightarrow P(k+1)$ holds for every $k\\ge1$. Hence $S_n=n^2$ for every $n\\ge1$.",
              "why": "起点与对任意指标有效的传递规则共同支持结论，有限次试算不能替代后者。"
            }
          ],
          "conclusion": "Thus $1+3+\\cdots+(2n-1)=n^2$ for every positive integer $n$."
        }
      ]
    },
    {
      "id": "hypothesis",
      "title": "The induction hypothesis is local",
      "zh": "只在证明传递规则时暂时接受这一项",
      "summary": "假设 P(k) 不等于假设所有 P(n)。",
      "blocks": [
        {
          "type": "p",
          "text": "归纳步先固定任意合法的 $k$，临时假设 $P(k)$ 成立，目标是推出 $P(k+1)$。这只是为了证明一个条件蕴含；不需要事先知道每个 $P(k)$ 都真。基步和统一蕴含建立后，归纳原理才把真假结论传播到所有指标。"
        },
        {
          "type": "callout",
          "title": "No circular assumption",
          "text": "During the induction step, assume only the stated induction hypothesis (or the stated collection of earlier cases for strong induction). Do not assume $P(k+1)$ or the final universal conclusion in order to prove the next case.",
          "tone": "caution"
        },
        {
          "type": "p",
          "text": "目标 $P(k+1)$ 需要把原命题里每个指标位置都替换正确。例如目标若是 $n^2>n+1$，下一项就是 $(k+1)^2>(k+1)+1$，而不是只改左边平方，右边仍停留在 $k+1$。写出完整下一项，可以防止证明了比目标更弱的句子。"
        }
      ]
    },
    {
      "id": "sum",
      "title": "Reuse the transition in two further examples",
      "zh": "同一种传递思路，怎样处理不同的目标？",
      "summary": "下面保留完整的有限和推导与课程中的不等式证明。",
      "blocks": [
        {
          "type": "proof",
          "title": "The sum of the first n positive integers",
          "given": "For $n\\in\\mathbb N$, define $S_n=1+2+\\cdots+n$.",
          "goal": "Prove $S_n=n(n+1)/2$ for all $n\\ge1$.",
          "steps": [
            {
              "title": "Base case",
              "body": "For $n=1$, $S_1=1=1(1+1)/2$.",
              "why": "先验证起点确实符合公式，给传播提供一个真项。"
            },
            {
              "title": "Fix the induction hypothesis",
              "body": "Let $k\\ge1$ be arbitrary and assume $S_k=k(k+1)/2$.",
              "why": "只暂时假设第 k 项，尚未使用第 k+1 项的公式。"
            },
            {
              "title": "Connect the next case to the previous one",
              "body": "By the definition of the sums, $S_{k+1}=S_k+(k+1)$. Hence $S_{k+1}=k(k+1)/2+(k+1)=(k+1)(k+2)/2$.",
              "why": "先用求和结构拆出 S_k，再合法代入归纳假设。"
            },
            {
              "title": "Apply the principle",
              "body": "Thus $P(1)$ holds and $P(k)\\Rightarrow P(k+1)$ holds for every $k\\ge1$. Induction proves the formula for all $n\\ge1$.",
              "why": "将已完成的基步和统一传递规则一起交给归纳原理，明确结束任务。"
            }
          ],
          "conclusion": "For every positive integer $n$, $1+\\cdots+n=n(n+1)/2$."
        },
        {
          "type": "proof",
          "title": "The inequality in Example 1.39",
          "given": "Let $n$ range over integers with $n\\ge2$.",
          "goal": "Prove $n^2>n+1$.",
          "steps": [
            {
              "title": "Verify the correct base",
              "body": "For $n=2$, $n^2=4>3=n+1$.",
              "why": "n=1 时原不等式为假，所以不能从一启动。"
            },
            {
              "title": "Prove the transition",
              "body": "Let $k\\ge2$ and assume $k^2>k+1$. Then $(k+1)^2=k^2+2k+1>(k+1)+2k+1=3k+2>k+2$.",
              "why": "第一处严格大于使用归纳假设，第二处使用 k>0，最后得到的正是下一项要求。"
            },
            {
              "title": "Conclude by induction",
              "body": "The base and transition establish $n^2>n+1$ for every integer $n\\ge2$.",
              "why": "结论保留起点限制，没有把不成立的 n=1 偷偷加回来。"
            }
          ],
          "conclusion": "The stated inequality holds on the full range $n\\ge2$."
        },
        {
          "type": "p",
          "text": "这个结论也可用直接估计证明。此处保留归纳写法，是为了看清起点与传递结构，并非声称每个自然数不等式都必须归纳。方法应服务于结构，而不是根据出现字母 $n$ 就自动套用。"
        }
      ]
    },
    {
      "id": "strong",
      "title": "Strong induction keeps all earlier information",
      "zh": "强归纳可以使用此前全部项",
      "summary": "更方便的假设形式，并没有增加一个未经说明的新公理。",
      "blocks": [
        {
          "type": "callout",
          "title": "Strong induction",
          "text": "If $P(n_0)$ holds and, for every $k\\ge n_0$, the assumptions $P(n_0),P(n_0+1),\\ldots,P(k)$ together imply $P(k+1)$, then $P(n)$ holds for all integers $n\\ge n_0$.",
          "tone": "insight"
        },
        {
          "type": "p",
          "text": "它适合下一项依赖较早多个项的结构。可把 $Q(k)$ 定义为“从 $n_0$ 到 $k$ 的所有 $P$ 都成立”：基步给出 $Q(n_0)$；若 $Q(k)$ 成立，强归纳的传递条件给出 $P(k+1)$，从而得到 $Q(k+1)$。对 $Q$ 应用普通归纳，就得到全部 $P$。"
        },
        {
          "type": "p",
          "text": "因此强归纳是一种保留更多已知信息的组织方式。若递推从两个起始值开始，并只给出对 $k\\ge2$ 的双项传递规则，必须核对所需的两个基值。不能把“递推式存在”当成“所有初始条件已经齐全”。"
        }
      ]
    },
    {
      "id": "boundaries",
      "title": "Why both parts and the index structure matter",
      "zh": "缺起点、缺连接或换范围会怎样",
      "summary": "归纳的有效性不来自数据趋势。",
      "blocks": [
        {
          "type": "table",
          "headers": [
            "Missing ingredient",
            "What can go wrong"
          ],
          "rows": [
            [
              "No base case",
              "$P(n):n<0$ satisfies $P(k)\\Rightarrow P(k+1)$ vacuously for positive integers, but every P(n) is false."
            ],
            [
              "No uniform transition",
              "Any finite collection of true initial cases can be followed by a failure."
            ],
            [
              "The step jumps by 2",
              "Starting from 1 reaches only the odd indices unless another base covers even ones."
            ],
            [
              "Real rather than integer indices",
              "$P(x):x\\in\\mathbb Z$ has P(1) and P(x) ⇒ P(x+1), but fails at real x=3/2."
            ]
          ]
        },
        {
          "type": "p",
          "text": "良序性给出另一个解释：若从一开始的基步与归纳步都成立，却仍有失败的自然数，就能取最小失败指标；它不是一，所以前一个指标成功，归纳步又迫使它成功，矛盾。这里把良序性作为后续联系，不用它循环证明同时依赖归纳的结论。"
        },
        {
          "type": "p",
          "text": "归纳法的高层意义，是把无限多项的证明压缩成一个起点和一个对任意指标有效的有限论证。压缩之所以可靠，依赖自然数的递进结构和明确的范围，不能只靠“后面应该也类似”的趋势感。"
        }
      ]
    },
    {
      "id": "transfer",
      "title": "Inspect the connection before trusting a pattern",
      "zh": "有起点，还要检查传递能到达哪些指标",
      "summary": "改变一次步长，定位缺少的保证。",
      "blocks": [
        {
          "type": "pause",
          "question": "若只证明了P(1)及“P(k)推出P(k+2)”，能得到所有正整数处都成立吗？",
          "answer": "不能。由1开始每次加2只能到达奇数。若命题在偶数处全为假，现有条件仍可能满足。要覆盖所有正整数，需要补上偶数的起点及相应传递，或者证明步长为1的统一连接。"
        }
      ]
    }
  ],
  "takeaways": [
    "归纳法需要一个真实起点和对任意合法指标成立的传递规则；试算数量不能替代连接。",
    "构造归纳步时，先找出新目标怎样包含旧结构，并保留正确的起点与步长。"
  ],
  "connections": [
    {
      "id": "quantifiers",
      "reason": "归纳步必须对任意合法 k 统一成立。"
    },
    {
      "id": "direct-proof",
      "reason": "传递规则本身通常是一段直接证明。"
    },
    {
      "id": "naturals",
      "reason": "从起点经有限次加一可达，是归纳的结构基础。"
    },
    {
      "id": "well-ordering",
      "reason": "最小失败指标解释了归纳与良序性的联系。"
    }
  ]
},
{
 id:'membership',minutes:24,sourcePages:[6,7],sourceRefs:['Definitions 1.18, 1.20 and Examples 1.22–1.23 · printed pp.6–7','Teaching expansion: nested sets, empty sets and singleton membership','Capital/lowercase notation is a convention, not a ban on sets as elements'],
 lead:"属于检查一个对象是不是直接成员；包含检查一个集合的所有成员是否都在另一集合里。大括号的层级比字母大小写更重要。",
 sections:[
 {
  "id": "definition",
  "title": "Read the direct members first",
  "zh": "先辨认对象，再使用属于符号",
  "summary": "当前集合直接装着什么，决定成员关系。",
  "blocks": [
    {
      "type": "callout",
      "title": "Definition 1.20",
      "text": "For an object $x$ and a set $A$, $x\\in A$ means that $x$ is an element of $A$. The notation $x\\notin A$ means that $x$ is not an element of $A$.",
      "tone": "insight"
    },
    {
      "type": "p",
      "text": "若 $A=\\{1,\\{2\\}\\}$，则 $1\\in A$、$\\{2\\}\\in A$，但 $2\\notin A$。集合也可以作为成员；出现在某个成员内部，不等于直接属于外层集合。"
    },
    {
      "type": "p",
      "text": "$\\{2\\}\\subseteq A$ 又是另一项判断：它要求 $2\\in A$，在本例中为假。每次先写清被比较的两个对象，再决定使用 $\\in$ 还是 $\\subseteq$。"
    }
  ]
},
 {id:'braces',title:'An object and its singleton are different',zh:'一个数，与只装着这个数的集合',summary:'加一层大括号，就改变了对象。',blocks:[
 table(['Expression for A = {1,2}','Truth','Reason'],[
 [String.raw`$1\in A$`,'True','1 is a listed element.'],
 [String.raw`$\{1\}\subseteq A$`,'True','The only element of {1} belongs to A.'],
 [String.raw`$\{1\}\in A$`,'False','The listed elements are numbers 1 and 2, not the set {1}.']]),
 p(String.raw`这三句话关注不同层级。$1$ 是一个数，$\{1\}$ 是一个集合。若将 $A$ 改成 $\{\{1\},2\}$，那么 $\{1\}\in A$ 成立，而 $1\in A$ 不成立：一没有作为直接元素被列出。数学中的括号承载对象结构，不能因为里面写着相同数字就将它们忽略。`),
 callout('Course-level convention',String.raw`In these elementary examples, numbers and the displayed singleton sets are treated as distinct objects; no set-theoretic construction of the real numbers is being invoked. Membership is read at the explicitly displayed level.`)
 ]},
 {id:'nested',title:'A set may contain another set',zh:'集合可以作为一个整体被放进去',summary:'有一个集合元素，不等于包含那个集合的每个元素。',blocks:[
 p(String.raw`设 $A=\{1,2\}$，$B=\{A,3\}$。$A\in B$，但 $1\notin B$，因为 $B$ 的两个直接元素是整个 $A$ 和数字三。把外层盒子打开能拿到内层盒子，不代表内层盒子里的东西直接属于外层这一层。这个盒子直觉只是辅助，正式判断仍按成员定义。`),
 m(String.raw`x\in A\ \land\ A\in B\quad\not\!\Longrightarrow\quad x\in B.`),
 p(String.raw`成员关系一般不具有传递性。不要因为 $x$ 属于 $A$、$A$ 属于 $B$，就照搬大小关系的传递律。相反，若第二项是 $A\subseteq B$，包含定义就恰好保证 $A$ 的每个元素都属于 $B$。相似的字形对应的是不同逻辑关系。`)
 ]},
 {id:'empty',title:'Nothing and one empty object',zh:'空集，与以空集为唯一元素的集合',summary:'空的内容与空对象本身，需要分开。',blocks:[
 table(['Set','Number of direct elements','Its direct elements'],[
 [String.raw`$\varnothing$`,'0','None.'],
 [String.raw`$\{\varnothing\}$`,'1',String.raw`The object $\varnothing$.`],
 [String.raw`$\{\varnothing,\{\varnothing\}\}$`,'2','Two distinct set objects.']]),
 p(String.raw`空集没有任何元素，所以 $\varnothing\notin\varnothing$；但 $\varnothing\in\{\varnothing\}$，因为外层集合明确装着这个空对象。$\{\varnothing\}$ 并不空，不能因它的唯一元素没有内容就把外层也叫空集。`),
 p(String.raw`空集同时是每个集合的子集，这是另一个关于全称成员条件的结论，不表示空集一定是每个集合的元素。$\varnothing\subseteq A$ 与 $\varnothing\in A$ 不可互换；前一句总成立，后一句取决于 $A$ 的实际元素。`)
 ]},
 {id:'extensional',title:'Sets record which elements occur',zh:'集合不记录顺序，也不记录重复次数',summary:'列举只是表示方式，真正内容是成员资格。',blocks:[
 m(String.raw`\{1,2,3\}=\{3,1,2\}=\{1,1,2,3\}.`),
 p(String.raw`换顺序和重复列出同一个元素，都不会改变谁属于集合。若需要记录顺序，使用有序对、元组或数列；若需要记录重复次数，就需要额外的计数结构。集合适合“哪些对象被选中”，而不是表达所有类型的数据。`),
 p(String.raw`例如数列 $1,1,1,\ldots$ 有无穷多个指标位置，但它的值域集合只有一个元素 $\{1\}$。讨论数列聚值与值域集合聚点时，必须保留这种区别。对象的表示结构决定它保存了哪些信息。`)
 ]},
 {id:'singleton-proof',title:'Translate membership into singleton inclusion',zh:'两种关系之间有一个精确桥梁',summary:'可以转换，但必须加上正确的大括号。',blocks:[
 proof('Membership and singleton inclusion',String.raw`Let $A$ be a set and $x$ an object.`,String.raw`Prove $x\in A\Longleftrightarrow\{x\}\subseteq A$.`,[
 {title:'From membership to inclusion',body:String.raw`Assume $x\in A$. If $y\in\{x\}$, then $y=x$, so $y\in A$. Thus every element of $\{x\}$ belongs to $A$.`,why:'包含要求检查单元素集里的任意元素；它只能等于 x。'},
 {title:'From inclusion to membership',body:String.raw`Assume $\{x\}\subseteq A$. Since $x\in\{x\}$, inclusion implies $x\in A$.`,why:'先给出合法的成员，再使用包含的全称保证。'}
 ],String.raw`Membership of $x$ in $A$ is equivalent to inclusion of the singleton $\{x\}$ in $A$.`),
 p(String.raw`这条等价不是允许随意把 $\in$ 换成 $\subseteq$，而是同时改变左边对象：从 $x$ 换成 $\{x\}$。遇到复杂集合族时，逐层写清对象和大括号，可以把“属于哪一层”的困惑变成可逐步核查的定义。`)
 ]}
 ],takeaways:['成员关系只检查当前集合的直接元素。','对象 x 与单元素集 {x} 不是同一层对象。','集合可以成为别的集合的元素，字母大小写只是约定。','空集与只含空集的集合不同；成员关系一般不传递。'],connections:[{id:'inclusion',reason:'包含比较两组元素条件，不能与单个成员资格混用。'},{id:'empty-universe',reason:'空集没有元素，空集作为对象却能被另一个集合包含为元素。'},{id:'cartesian',reason:'集合不保存顺序，有序对则专门保存顺序。'},{id:'sequence-definition',reason:'数列的指标与重复信息不能由值域集合恢复。'}]
},
{
 id:'inclusion',minutes:28,sourcePages:[6,9],sourceRefs:['Definition 1.19 · printed p.6','Main rule for set equality · printed p.8','Remark 1.37 · printed p.9','Teaching expansion: order properties, strict inclusion and infinite cardinality'],
 lead:"证明一个集合包含于另一个集合，就是保证第一套筛选规则选中的每个对象，都能通过第二套规则。",
 sections:[
 {
  "id": "definition",
  "title": "Definition: every member is carried across",
  "zh": "包含要求原集合的每个元素都能过去",
  "summary": "包含比较的是成员范围，而非某个集合是否作为整体出现。",
  "blocks": [
    {
      "type": "p",
      "text": "假设 A 收录“完成全部六次排练的人”，B 收录“至少完成一次排练的人”。从 A 中任取一人，都能推出他在 B 中；从 B 出发则没有同样保证。"
    },
    {
      "type": "p",
      "text": "$A\\subseteq B$ 的标准路径是取任意 $x\\in A$，展开 A 的条件，再推出 $x\\in B$。没有必要把全部成员列出来，也不能只检查一个碰巧合格的人。"
    },
    {
      "type": "callout",
      "title": "Definition 1.19",
      "text": "For sets $A,B$, write $A\\subseteq B$ if every element of $A$ belongs to $B$. Proper inclusion $A\\subsetneq B$ means $A\\subseteq B$ and $A\\ne B$.",
      "tone": "insight"
    },
    {
      "type": "math",
      "tex": "A\\subseteq B\\Longleftrightarrow\\forall x\\,(x\\in A\\Rightarrow x\\in B)."
    },
    {
      "type": "p",
      "text": "量词在共同讨论范围中理解，或者直接读作“for every $x\\in A$”。包含不要求 $A$ 与 $B$ 不同，所以 $A\\subseteq A$ 总成立。若要表达严格小的一侧，应使用 proper subset 并说明确有额外元素。"
    }
  ]
},
 {id:'element-chase',title:'Prove an inclusion by following an element',zh:'任取元素，展开条件，再验证去向',summary:'不必把所有元素列出来，也不应只检查一个特例。',blocks:[
 proof('An interval is included in a larger interval',String.raw`Let $A=[0,1]$ and $B=(-1,2)$.`,String.raw`Prove $A\subseteq B$.`,[
 {title:'Start with an arbitrary member',body:String.raw`Let $x\in A$ be arbitrary. Then $0\le x\le1$.`,why:'从原集合任意元素开始，得到定义提供的不等式信息。'},
 {title:'Check the target membership',body:String.raw`Since $-1<0\le x\le1<2$, we have $-1<x<2$, hence $x\in B$.`,why:'把同一个 x 的信息加工成目标集合的成员条件。'},
 {title:'Close the universal guarantee',body:String.raw`As $x$ was arbitrary in $A$, every member of $A$ belongs to $B$.`,why:'未添加 x 的特殊值，所以整个原集合都被覆盖。'}
 ],String.raw`Thus $[0,1]\subseteq(-1,2)$.`),
 p(String.raw`注意原集合的两个闭端点都被处理：零与一仍严格落在外面的开区间内。画图有助于猜测包含，但端点是否属于集合，最终应由这些不等式核对。`)
 ]},
 {id:'equality',title:'Equality requires both inclusions',zh:'相等要求没有遗漏，也没有多收',summary:'一个方向只排除其中一边多出的元素。',blocks:[
 m(String.raw`A=B\Longleftrightarrow(A\subseteq B\land B\subseteq A)\Longleftrightarrow\forall x\,(x\in A\Longleftrightarrow x\in B).`),
 proof('An absolute-value description of an interval',String.raw`Let $A=\{x\in\mathbb R:|x|\le1\}$ and $B=[-1,1]$. Use $|x|\le1\Longleftrightarrow-1\le x\le1$.`,String.raw`Show that $A=B$.`,[
 {title:'First inclusion',body:String.raw`If $x\in A$, then $|x|\le1$, so $-1\le x\le1$. Thus $x\in B$ and $A\subseteq B$.`,why:'先说明绝对值条件不会筛出区间之外的对象。'},
 {title:'Reverse inclusion',body:String.raw`If $x\in B$, then $-1\le x\le1$, so $|x|\le1$. Thus $x\in A$ and $B\subseteq A$.`,why:'再说明区间中的每个对象都被绝对值条件保留。'},
 {title:'Use extensional equality',body:String.raw`The two inclusions show that $A$ and $B$ have exactly the same elements. Hence $A=B$.`,why:'集合相等由成员完全相同决定，不依赖写法是否相似。'}
 ],String.raw`The two descriptions define the same subset of $\mathbb R$.`),
 p(String.raw`若每个定义变换都已知可逆，也可以用一串成员资格的双箭头一次写完。双向包含是组织证明的可靠方法，不是说所有相等证明必须机械拆成同样长的两段。`)
 ]},
 {id:'negation-proper',title:'Failure and strictness require a witness',zh:'不包含与真包含各需要什么证据',summary:'找对额外元素位于哪一边。',blocks:[
 m(String.raw`A\not\subseteq B\Longleftrightarrow\exists x\,(x\in A\land x\notin B).`),
 m(String.raw`A\subsetneq B\Longleftrightarrow A\subseteq B\ \land\ \exists y\,(y\in B\land y\notin A).`),
 p(String.raw`不包含的见证在 $A$ 里而不在 $B$ 里；真包含的额外见证则在 $B$ 里而不在 $A$ 里，前提是已证明 $A\subseteq B$。两种任务的见证方向正好相反。只找到 $B$ 的额外元素而没有证明原包含，还不能宣布 $A$ 真包含于 $B$。`),
 p(String.raw`例如 $[0,1]\subsetneq(-1,2)$：包含已在前面证明，另取 $3/2$，它在右边却不在左边。若仅知道 $A\ne B$，也不能立即知道哪一边包含另一边；$\{1\}$ 与 $\{2\}$ 就互不包含。`)
 ]},
 {id:'structure',title:'Inclusion forms an order on sets',zh:'自反、传递与双向相等',summary:'这些结构解释了为什么可以串联包含关系。',blocks:[
 table(['Property','Statement','Element-level reason'],[
 ['Reflexivity',String.raw`$A\subseteq A$`,'Every member remains a member of the same set.'],
 ['Transitivity',String.raw`$A\subseteq B,\ B\subseteq C\Rightarrow A\subseteq C$`,'A member of A passes first to B, then to C.'],
 ['Antisymmetry',String.raw`$A\subseteq B,\ B\subseteq A\Rightarrow A=B$`,'The two sets have identical members.']]),
 p(String.raw`包含是偏序，而不是所有集合都能比较的全序：$\{1\}$ 与 $\{2\}$ 互不包含。成员关系 $\in$ 也没有上述一般传递律，因此不能将包含链的证明步骤直接搬到成员链上。`),
 p(String.raw`空集包含于每个集合，因为不存在属于空集却不属于目标的失败者。若要求从 $\varnothing\subseteq A$ 推出 $A$ 非空，就误把一个全称真命题当成存在性证据。这也再次连接到空范围下的真值。`)
 ]},
 {id:'cardinality-logic',title:'Inclusion is not a count of elements',zh:'包含与元素多少，需要分别判断',summary:'无限集合里，真子集可以和原集合一样多。',blocks:[
 p(String.raw`对有限集合，若已知 $A\subseteq B$ 且元素个数相同，可以推出 $A=B$。但仅仅元素个数相同而没有包含并不够，$\{1,2\}$ 与 $\{3,4\}$ 就不同。包含描述成员的位置关系，基数描述可否一一对应，是两种信息。`),
 p(String.raw`对无限集合，连“包含且等势”也不强迫相等。正偶数集 $2\mathbb N$ 真包含于 $\mathbb N$，因为一不在前者；映射 $n\mapsto2n$ 却给出两者的一一对应。这里不是说包含失败，而是无限集合的“同样多”不再具有有限情况下的排除力。`),
 m(String.raw`\{x\in U:P(x)\}\subseteq\{x\in U:Q(x)\}\Longleftrightarrow\forall x\in U\,[P(x)\Rightarrow Q(x)].`),
 p(String.raw`把性质看成它筛选出的成员范围，包含就成为逻辑蕴含的集合版本；相等则成为等价的集合版本。后面证明开集、闭集、像与原像关系，都可以先回到一个任意元素的条件，再使用这套逻辑。`)
 ]}
 ],takeaways:['包含是关于每个元素的全称蕴含，允许两集合相等。','相等可由双向包含证明，也可由逐元素条件等价证明。','不包含与真包含的见证方向不同，需要分别核对。','包含不是成员关系，也不是单纯比较元素个数。'],connections:[{id:'membership',reason:'包含的定义建立在同一个元素的成员资格上。'},{id:'equivalence',reason:'双向成员蕴含对应两集合相等。'},{id:'counterexample',reason:'一个属于 A 而不属于 B 的对象能否定包含。'},{id:'cardinality',reason:'无限集合的真包含不妨碍两边存在双射。'}]
}
];
