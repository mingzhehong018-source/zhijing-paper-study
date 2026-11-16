import {type DeepLesson,p,m,callout,table,proof} from './lesson-types';

export const logicLessons:DeepLesson[]=[
{
 id:'statements',minutes:23,sourcePages:[2,2],sourceRefs:['Definition 1.1 · printed p.2','Teaching expansion: predicates, domains, free variables and proof obligations'],
 lead:"讨论一件事之前，先确认它究竟在断言什么。命题让一句话成为可以判断、否定和追问理由的对象。",
 sections:[
 {id:'why-statements',title:'Before a proof, a precise claim',zh:'证明之前，先有明确的断言',summary:'一句话听起来像数学，并不代表它已经是可以证明的完整命题。',blocks:[
 {"type":"p","text":"“我很喜欢这首歌”可以报告一个人的感受；“这首歌好听吗”却在提问。逻辑首先区分正在作出断言，还是在请求回答，并不把主观内容一概排除。"},
        {"type":"p","text":"本节只处理真假确定的陈述。先固定说话者、时间和用词含义，再看陈述能否有真值；表达式中若还有未指定的变量，就要先说明它的范围。"},
        p(String.raw`“这个函数很好”“这个数足够大”还没有给出确定条件。要把直觉交给别人检验，需要明确对象、范围与所断言的性质。例如 $f(x)=x^2$ 在 $[0,1]$ 上递增，是一个能讨论真假的断言；只说“$x^2$ 递增”则省略了区间，而在整个实数轴上它并不递增。`),
 p(String.raw`证明的作用是从给定前提说明结论必然成立。若结论中“它”“足够”“任意”指什么尚不明确，推导再长也可能是在证明另一件事。逻辑基础的价值，首先就是让所有读者检查同一个主张。`)
 ]},
 {id:'definition',title:'Definition: statements and truth values',zh:'真假确定，不等于已经知道真假',summary:'本课程使用经典逻辑；一个明确命题有真或假的真值。',blocks:[
 callout('Definition 1.1',String.raw`A statement is a declarative sentence that has a truth value: true or false, in a fixed interpretation and context.`),
 table(['Expression','Status','Reason'],[
 [String.raw`$2+3=5$`,'True statement','The equality holds in the usual number system.'],
 [String.raw`$2+3=6$`,'False statement','Being false does not stop a sentence from being a statement.'],
 ['Is this number positive?','Question','It asks for information rather than asserting a claim.'],
 ['Choose a positive number.','Instruction','An instruction is not assigned a truth value.']]),
 p(String.raw`这里的“可以判断真假”不是说必须立刻算出结果，也不是说人类已经知道答案。未解决的明确数学猜想仍然可以是命题。真值属于主张本身；我们是否拥有证明，属于对这个主张的认识。不能把“暂时不会证明”写成“这不是命题”。`)
 ]},
 {id:'predicates',title:'Predicates need inputs',zh:'含变量的性质，还在等待对象',summary:'自由变量像没有填好的位置；赋值或量化，才能封闭这个位置。',blocks:[
 callout('Predicate',String.raw`A predicate $P(x)$ is a property depending on an input $x$ from a specified domain. A formula with an unassigned free variable is an open formula, rather than a closed statement.`),
 p(String.raw`令 $P(x)$ 表示 $x^2=1$，范围为 $\mathbb R$。代入 $x=1$ 得到真命题，代入 $x=0$ 得到假命题。原式没有选定 $x$，所以不能脱离变量的解释，直接说整句总是真或总是假。证明中“fix $x\in\mathbb R$”提供了一个任意但固定的输入，之后的判断都处在这个局部上下文中。`),
 m(String.raw`P(1)\text{ is true},\qquad P(0)\text{ is false}.`),
 p(String.raw`也可以不指定某个输入，而是说 $\exists x\in\mathbb R:\ x^2=1$ 或 $\forall x\in\mathbb R:\ x^2=1$。两个量词分别把同一性质封闭成两个不同命题，前者真、后者假。判断对象时，应分清“一个性质”和“关于这个性质的存在或全称断言”。`)
 ]},
 {id:'domain',title:'The domain belongs to the claim',zh:'讨论范围本身就是命题的一部分',summary:'同一公式换一个范围，真假可能随之改变。',blocks:[
 table(['Claim','Truth','Explanation'],[
 [String.raw`$\exists x\in\mathbb R:\ x^2=2$`,'True',String.raw`$\sqrt2$ is an admissible witness.`],
 [String.raw`$\exists x\in\mathbb Q:\ x^2=2$`,'False','No rational number has square 2.'],
 [String.raw`$\forall x\in[0,1]:\ x^2\le x$`,'True','Both factors of x(1−x) are nonnegative.'],
 [String.raw`$\forall x\in\mathbb R:\ x^2\le x$`,'False',String.raw`$x=2$ gives $4>2$.`]]),
 p(String.raw`前两行的差别来自允许使用的见证，后两行的差别来自需要检查的对象。这里把无理性作为后续已证明结果的联系展示，并非用它证明命题的定义。遇到“所有”“存在”时，先补全“在哪个集合内”，往往比先运算更重要。`),
 callout('Definedness comes first',String.raw`The expression $1/x$ is not defined at $x=0$ over the real numbers. Write $x\in\mathbb R\setminus\{0\}$ before using $1/x$. An undefined expression is not repaired merely by calling the resulting sentence false.`,'caution')
 ]},
 {id:'claim-vs-evidence',title:'A claim and its evidence are different',zh:'例子说明发生过，证明说明必然发生',summary:'证据必须匹配原命题的范围。',blocks:[
 p(String.raw`若主张是 $\exists x\in\mathbb R:\ x^2<x$，取 $x=1/2$ 并检查 $1/4<1/2$ 就完整解决了它。若主张改为对所有实数成立，同一个例子只能说明某个输入成功，无法覆盖其他输入；$x=2$ 已经推翻全称版本。`),
 proof('A statement over a whole interval',String.raw`Let $x\in[0,1]$ be arbitrary.`,String.raw`Show that $x^2\le x$.`,[
 {title:'Use both endpoint restrictions',body:String.raw`We have $x\ge0$ and $1-x\ge0$, so $x(1-x)\ge0$.`,why:'范围给了两个可用条件，不是仅仅告诉我们 x 非负。'},
 {title:'Rearrange without changing the claim',body:String.raw`Expanding gives $x-x^2\ge0$, hence $x^2\le x$. Since $x$ was arbitrary in $[0,1]$, the inequality holds throughout that interval.`,why:'任意选定的 x 没有额外限制，推导才能覆盖整个给定区间。'}
 ],String.raw`For every $x\in[0,1]$, $x^2\le x$.`),
 p(String.raw`“arbitrary”不是随机抽一个，也不是挑一个最方便的数。它表示证明只允许利用“属于这个范围”这一身份和已知条件，不得偷偷加入 $x=1/2$ 这样的特殊性质。`)
 ]},
 {id:'structure',title:'From sentences to mathematical structure',zh:'把长句拆成对象、条件与结论',summary:'复杂定理仍由可检查的小命题组成。',blocks:[
 p(String.raw`读一个新结论，可以先标出对象及其范围，再区分假设和结论。例如“每个非空有上界的实数集都有上确界”：对象是实数的子集，假设是非空且有上界，结论是存在上确界。这里不是说每个集合都有上确界，更不是把上确界定义本身当成存在性证明。`),
 p(String.raw`这种拆解会一直延伸到函数连续性和数列收敛：哪个量任意、哪个量需要构造、结论在哪些条件下成立。公式的长度不是困难的根源，真正需要追踪的是每句话对哪些对象作出了什么承诺。`)
 ]}
 ],takeaways:['命题必须在确定的解释和上下文中有真值；未知不等于没有真值。','自由变量需要赋值、固定上下文或量化。','讨论范围与表达式的定义域属于主张的一部分。','证据的范围必须匹配存在或全称主张。'],
 connections:[{id:'quantifiers',reason:'量词把含变量的性质封闭成关于一个范围的断言。'},{id:'implication',reason:'假设与结论之间的承诺用蕴含精确表达。'},{id:'set-builder',reason:'同一性质可以筛选出一个集合。'}]
},
{
 id:'negation',minutes:24,sourcePages:[2,4],sourceRefs:['Definition 1.3 and Example 1.4 · printed p.2','Remark 1.9 · printed p.4','Teaching expansion: complements, boundary equality and negating estimates'],
 lead:"反驳一句话，只需要准确否定它原先承诺的内容；说出更强的相反意见，可能已经偏离了问题。",
 sections:[
 {id:'failure',title:'Describe exactly when a claim fails',zh:'否定要覆盖全部失败情形',summary:'一个足以推翻原句的强条件，不一定就是原句的否定。',blocks:[
 {"type":"p","text":"“今天所有排练都准时开始”不成立，只需有一场没有准时开始。改说“今天所有排练都迟到”却增加了原话没有要求的信息。"},
        {"type":"p","text":"把原命题记为 P，否定只交换它的真假。这个例子还含有“所有”，其内部怎样逐层否定将在量词否定中展开；这里先把逻辑上的否定与情绪上的反对分开。"},
        p(String.raw`“所有猫都是黑色”的否定是“至少有一只猫不是黑色”。若改成“所有猫都是白色”，就额外规定了颜色与数量范围；原句也可能因为一只灰猫而失败。精确否定只承担推翻原承诺所需的最小逻辑任务，不凭日常语言中的反义词猜测。`),
 p(String.raw`在证明里，这个差别会决定目标是否被错误加强。要否定“所有元素满足某性质”，找到一个失败者即可；若误写成“所有元素都失败”，就把本来容易完成的任务变成了完全不同的主张。`)
 ]},
 {id:'definition',title:'Definition: negation',zh:'真假互换的运算',summary:'否定与原命题恰好一真一假。',blocks:[
 callout('Definition 1.3',String.raw`For a statement $P$, its negation $\neg P$ is the statement that $P$ is false. In classical logic, exactly one of $P$ and $\neg P$ is true.`),
 table([String.raw`$P$`,String.raw`$\neg P$`,String.raw`$\neg\neg P$`],[['T','F','T'],['F','T','F']]),
 p(String.raw`双重否定恢复原来的真值：$\neg\neg P\Longleftrightarrow P$。这不表示可以随意删除一句话中的两个“不”；必须先确认两个否定的括号确实嵌套作用在同一个命题上。例如“并非所有对象都不满足”涉及量词，展开后是“至少一个满足”，不能直接变成“所有都满足”。`)
 ]},
 {id:'boundaries',title:'Equality is part of the boundary',zh:'严格与非严格不等式怎样否定',summary:'原句没覆盖的等号，常常恰好需要进入否定。',blocks:[
 table(['Original claim','Exact negation'],[
 [String.raw`$x>c$`,String.raw`$x\le c$`],[String.raw`$x\ge c$`,String.raw`$x<c$`],
 [String.raw`$x=c$`,String.raw`$x\ne c$`],[String.raw`$x\ne c$`,String.raw`$x=c$`]]),
 p(String.raw`这里假设 $x,c$ 是可比较的实数。若 $x>c$ 为假，$x$ 可能小于 $c$，也可能恰好等于 $c$；所以写成 $x<c$ 会漏掉边界。后面否定误差小于 $\varepsilon$ 时，同样必须得到误差大于等于 $\varepsilon$，不能凭感觉写成严格大于。`),
 m(String.raw`\neg(|x-a|<\varepsilon)\quad\Longleftrightarrow\quad |x-a|\ge\varepsilon\qquad(\varepsilon>0).`),
 p(String.raw`几何上，小于正半径表示落在开区间 $(a-\varepsilon,a+\varepsilon)$ 内。否定包含两条外侧射线，也包含两个端点。把严格符号改成非严格符号，是在保留完整的补集，而非排版细节。`)
 ]},
 {id:'compound',title:'Negate the whole condition',zh:'先看括号，再处理且与或',summary:'复合命题的否定，需要改变连接方式。',blocks:[
 m(String.raw`\neg(P\land Q)\Longleftrightarrow(\neg P\lor\neg Q),\qquad \neg(P\lor Q)\Longleftrightarrow(\neg P\land\neg Q).`),
 p(String.raw`“两个条件都成立”失败，只要至少一个失败，不要求两个一起失败；“至少一个成立”失败，则两个都不能成立。数学中的或允许同时成立，因此第一条也包含两个条件一起失败的情形。连接词在否定下交换，是为了精确覆盖原真值表的剩余行。`),
 callout('An interval example',String.raw`For $x\in\mathbb R$, the negation of $0<x<1$ is $x\le0$ or $x\ge1$. It is not $x\le0$ and $x\ge1$, which no real number can satisfy.`,'caution'),
 p(String.raw`链式不等式 $0<x<1$ 是两个命题的合取。否定整个链时，先把它读成 $0<x$ 且 $x<1$，再逐一否定并把且改为或。这个分层步骤比逐个翻转不等号可靠。`)
 ]},
 {id:'exact-complement',title:'Verify a proposed negation',zh:'如何检查否定有没有过强或过弱',summary:'检查不能同时成立，并且不能同时失败。',blocks:[
 proof('The complement of a closed interval',String.raw`Let $a,b,x\in\mathbb R$ with $a\le b$. Set $P:=(a\le x\le b)$ and $Q:=(x<a\text{ or }x>b)$.`,String.raw`Prove $Q\Longleftrightarrow\neg P$.`,[
 {title:'Exclude overlap',body:String.raw`If $P$ holds, then $x\ge a$ and $x\le b$, so neither $x<a$ nor $x>b$ holds. Thus $Q$ is false.`,why:'原条件与候选否定不能在同一个输入上同时成立。'},
 {title:'Cover all remaining inputs',body:String.raw`If $P$ is false, then at least one of $a\le x$ and $x\le b$ is false. The order on $\mathbb R$ gives $x<a$ or $x>b$, so $Q$ holds.`,why:'除了互不重叠，还必须保证所有原条件失败的输入都被候选否定覆盖。'}
 ],String.raw`The condition $x<a$ or $x>b$ describes exactly the negation of $a\le x\le b$.`),
 p(String.raw`闭区间本来已经包含端点，所以其否定不包含端点。这和上一节开区间的否定对照，能直接看出等号应该归在哪一边，而不必死记“否定总加等号”。`)
 ]},
 {id:'beyond',title:'Negation prepares the correct proof target',zh:'否定把反例和反证的目标写准',summary:'否定结论与交换前提、结论是不同操作。',blocks:[
 p(String.raw`若原命题是 $P\Rightarrow Q$，失败情形是 $P$ 真而 $Q$ 假，即 $P\land\neg Q$。不能把否定写成 $Q\Rightarrow P$；后者是逆命题，仍是一条新的条件承诺。要推翻“每个满足前提的对象都满足结论”，反例必须同时满足前提和结论的否定。`),
 p(String.raw`反证法则是为了证明原目标，暂时假定目标的精确否定，结合已知推出矛盾。否定写得过强时，推出矛盾只能排除那个更强的错误情形，不能自动排除原目标失败的全部可能。先写准否定，决定了后续推导能否完成真正的任务。`)
 ]}
 ],takeaways:['否定精确覆盖原主张失败的全部情形，而非随意选择更强的反面。','实数不等式的否定必须正确处理端点。','否定复合命题先识别括号，再交换且与或。','反例要满足前提并违反结论；逆命题不是否定。'],connections:[{id:'quantifier-negation',reason:'把精确否定从单个条件扩展到任意和存在。'},{id:'connectives',reason:'且与或决定复合条件怎样失败。'},{id:'contradiction',reason:'反证法需要假设目标的完整否定。'}]
},
{
  "id": "quantifiers",
  "minutes": 28,
  "sourcePages": [
    2,
    3
  ],
  "sourceRefs": [
    "§1.1.1 Quantifiers and Example 1.5 · printed pp.2–3",
    "Teaching expansion: scope, dependency, empty domains and estimates",
    "Teaching analogy: explicitly specified companionship matrix; not an empirical claim about relationships"
  ],
  "lead": "“每次需要时，都有人愿意出现”，与“有一个人，每次都愿意出现”，承诺的覆盖范围很不一样。量词把这个差别精确地表达出来。",
  "sections": [
    {
      "id": "start-here",
      "title": "Someone each time, or the same person every time?",
      "zh": "一句承诺，为什么换个顺序就变了？",
      "summary": "先分清：每次可以换人，还是同一个人承担全部时刻。",
      "blocks": [
        {
          "type": "p",
          "text": "设想三次需要陪伴的时刻。下面的“是”表示这个人当时愿意且能够出现，“否”表示不满足这项条件。我们把情况明确写全，便能检查承诺究竟覆盖了哪些对象。"
        },
        {
          "type": "table",
          "headers": [
            "Person",
            "First occasion",
            "Second occasion",
            "Third occasion"
          ],
          "rows": [
            [
              "A",
              "Yes",
              "No",
              "No"
            ],
            [
              "B",
              "No",
              "Yes",
              "No"
            ],
            [
              "C",
              "No",
              "No",
              "Yes"
            ]
          ]
        },
        {
          "type": "p",
          "text": "每个时刻都能找到一个合适的人，但没有同一个人在这三个时刻全部满足条件。差别来自见证是否允许随时刻改变。这里只比较命题的覆盖范围；意愿与能力被合并成一个真假明确的条件，现实中也可以把它们分别建模。"
        }
      ]
    },
    {
      "id": "scope",
      "title": "Definition: universal and existential quantifiers",
      "zh": "把时刻、人物与承诺翻译成符号",
      "summary": "每个符号都对应刚才表格中的一个对象或条件。",
      "blocks": [
        {
          "type": "callout",
          "title": "Universal and existential quantifiers",
          "text": "Let $A$ be a set and $P(x)$ a property defined for $x\\in A$. The statement $\\forall x\\in A,\\ P(x)$ asserts that every member satisfies $P$. The statement $\\exists x\\in A,\\ P(x)$ asserts that at least one member satisfies $P$.",
          "tone": "insight"
        },
        {
          "type": "p",
          "text": "令 T 是所讨论的时刻集合，B 是人物集合，H(p,t) 表示“p 在 t 时愿意且能够出现”。本例的 T 和 B 都非空。第一种承诺写成："
        },
        {
          "type": "math",
          "tex": "\\forall t\\in T\\ \\exists p\\in B:\\ H(p,t)."
        },
        {
          "type": "p",
          "text": "先取任意时刻 t，再寻找一个合适的人 p；不同 t 可以选不同 p。第二种承诺写成："
        },
        {
          "type": "math",
          "tex": "\\exists p\\in B\\ \\forall t\\in T:\\ H(p,t)."
        },
        {
          "type": "p",
          "text": "先固定同一个 p，再检查全部时刻。第二种成立时，重复使用这个人就满足第一种；刚才的表格说明反方向一般不成立。选择次序记录允许的依赖，不能随意交换。"
        }
      ]
    },
    {
      "id": "methods",
      "title": "Use the same dependency in a mathematical proof",
      "zh": "从陪伴的例子，走到数学中的见证构造",
      "summary": "外层输入固定后，内层响应才可以依赖它。",
      "blocks": [
        {
          "type": "p",
          "text": "把时刻与人物换成实数，结构仍然相同：对每个 x，都能找到比它更大的 y。为了找到见证，先整理目标 y>x；加上一个固定正数即可满足。"
        },
        {
          "type": "table",
          "headers": [
            "Task",
            "Valid evidence",
            "What does not suffice"
          ],
          "rows": [
            [
              "$\\forall x\\in A:P(x)$",
              "Take an arbitrary member and derive P using only allowed assumptions.",
              "A few successful examples."
            ],
            [
              "$\\exists x\\in A:P(x)$",
              "Construct or establish an admissible witness and verify P.",
              "A value outside A, or an unverified formula."
            ],
            [
              "$\\exists!x\\in A:P(x)$",
              "Prove existence and prove any two witnesses are equal.",
              "Existence alone."
            ]
          ]
        },
        {
          "type": "proof",
          "title": "A dependent witness",
          "given": "Let $x\\in\\mathbb R$ be arbitrary.",
          "goal": "Prove that $\\exists y\\in\\mathbb R$ such that $y>x$.",
          "steps": [
            {
              "title": "Construct after the input is fixed",
              "body": "Define $y=x+1$. Since $x\\in\\mathbb R$, we have $y\\in\\mathbb R$.",
              "why": "见证可以使用外层已经给出的 x；先检查它确实在规定范围内。"
            },
            {
              "title": "Check the target property",
              "body": "We have $y-x=1>0$, hence $y>x$. As $x$ was arbitrary, $\\forall x\\in\\mathbb R\\ \\exists y\\in\\mathbb R:y>x$.",
              "why": "构造式还不是结论，必须把它代入并验证要求。"
            }
          ],
          "conclusion": "Every real number has a larger real number."
        },
        {
          "type": "math",
          "tex": "\\forall x\\in\\mathbb R\\ \\exists y\\in\\mathbb R:\\ y>x\\qquad\\text{versus}\\qquad\\exists y\\in\\mathbb R\\ \\forall x\\in\\mathbb R:\\ y>x."
        },
        {
          "type": "p",
          "text": "前一句可用 y=x+1；后一句要求同一个 y 比所有实数都大，但对任何候选 y，x=y+1 都会击败它。这与表格中“每次换人”及“同一人照顾全部”的区别完全对应。逻辑依赖不要求你发现证明的时间顺序相同；草稿可以先猜，正式论证要说明选择依赖哪些已固定对象。"
        }
      ]
    },
    {
      "id": "binding",
      "title": "Scope and bound variables",
      "zh": "括号决定量词究竟管到哪里",
      "summary": "变量名称可变，绑定关系不能变。",
      "blocks": [
        {
          "type": "p",
          "text": "在 $\\forall x\\in A:P(x)$ 中，$x$ 被量词绑定；把整句一致地改成 $\\forall t\\in A:P(t)$ 不改变含义。名称只是占位符。若只改一处而让其他出现的 $x$ 游离出来，就会改变主张。"
        },
        {
          "type": "math",
          "tex": "\\forall x\\in A\\,(P(x)\\lor Q(x))"
        },
        {
          "type": "p",
          "text": "这句话允许不同对象通过不同分支。它通常不等价于 $(\\forall x\\in A:P(x))\\lor(\\forall x\\in A:Q(x))$。例如每个实数都满足 $x\\ge0$ 或 $x<0$，但并非所有实数都非负，也并非所有实数都负。把量词随意搬出括号，会强迫整族对象共用同一分支。"
        },
        {
          "type": "p",
          "text": "连续相同类型的量词，如对固定集合的 $\\forall x\\in A\\forall y\\in B$，可以交换；两个存在量词也可以交换。混合的全称和存在则不能凭这个类比交换。范围若本身依赖前一个变量，也必须连同这种依赖一起分析。"
        }
      ]
    },
    {
      "id": "unique-empty",
      "title": "Uniqueness and empty domains",
      "zh": "至少一个、恰好一个与没有对象",
      "summary": "量词自带的数量条件必须单独检查。",
      "blocks": [
        {
          "type": "math",
          "tex": "\\exists!x\\in A:P(x)\\ \\Longleftrightarrow\\ \\exists x\\in A\\,\\bigl(P(x)\\land\\forall z\\in A\\,(P(z)\\Rightarrow z=x)\\bigr)."
        },
        {
          "type": "p",
          "text": "唯一性分成两步：有一个合法见证；任何其他合法见证都与它相等。若 $P(x)$ 是 $x^2=1$ 且范围是实数，存在成立、唯一不成立；若范围改成正实数，则唯一成立。这个区别会出现在逆函数和唯一极限中。"
        },
        {
          "type": "callout",
          "title": "Vacuous truth",
          "text": "For any predicate on $\\varnothing$, the statement $\\forall x\\in\\varnothing:P(x)$ is true, whereas $\\exists x\\in\\varnothing:P(x)$ is false. There is no element that violates the universal claim, and there is no witness for the existential claim.",
          "tone": "insight"
        },
        {
          "type": "p",
          "text": "所以“所有对象都满足”本身不保证对象存在。若要从全称命题提取一个具体实例，必须先有一个合法对象。后续很多定理特意写 nonempty，正是为了避免需要构造对象时范围却为空。"
        }
      ]
    },
    {
      "id": "uniform",
      "title": "Uniform control is a quantifier pattern",
      "zh": "统一控制的本质就是量词顺序",
      "summary": "相同的不等式可以表达完全不同的强度。",
      "blocks": [
        {
          "type": "table",
          "headers": [
            "Pattern",
            "Allowed dependence",
            "Interpretation"
          ],
          "rows": [
            [
              "$\\forall x\\in A\\ \\exists M>0:|x|\\le M$",
              "M may depend on x",
              "Every individual real number has a finite bound."
            ],
            [
              "$\\exists M>0\\ \\forall x\\in A:|x|\\le M$",
              "M must work for all x",
              "The set A is bounded."
            ]
          ]
        },
        {
          "type": "p",
          "text": "第一行对任意实数集都成立，可选 $M=|x|+1$；第二行对 $A=\\mathbb R$ 不成立，因为给定 $M$ 后可以选择 $x=M+1$。这种差异也会区分连续与一致连续、逐点控制与统一估计。现在不必提前掌握那些定义，只要记住追踪“同一个常数究竟服务哪些对象”。"
        },
        {
          "type": "p",
          "text": "一个实用的阅读习惯是，遇到“choose”就问它允许依赖什么，遇到“for all”就问范围是什么。把这个习惯带到证明里，常常能在计算开始之前发现一个构造是否合法。"
        }
      ]
    },
    {
      "id": "transfer",
      "title": "Keep the request fixed, then choose a response",
      "zh": "换成误差要求，仍然追踪同一种依赖",
      "summary": "将同一逻辑带到收敛定义中，而不提前假设更多分析结论。",
      "blocks": [
        {
          "type": "pause",
          "question": "若每个正误差 ε 都能找到一个起点 N，是否自动存在同一个 N 适用于所有正误差？",
          "answer": "不自动成立。例如数列1/n：给定ε，可选N>1/ε；但固定任意N，再取ε=1/(2N)，第N项就不满足误差要求。若同一个N对所有正误差都有效，则尾部每一项到目标的距离都必须为零。这是更强的保证。"
        }
      ]
    }
  ],
  "takeaways": [
    "量词规定覆盖范围与见证的依赖：每次各有一个响应，通常弱于一个响应适用全部。",
    "读到 choose 就追踪允许依赖的对象；读到 for all 就核对范围，包括空范围。"
  ],
  "connections": [
    {
      "id": "quantifier-negation",
      "reason": "失败的量词承诺需要逐层精确否定。"
    },
    {
      "id": "bounded-sets",
      "reason": "共同的界必须独立于集合中正在变化的元素。"
    },
    {
      "id": "sequence-limit",
      "reason": "收敛定义中的指标由误差要求决定，不能反过来。"
    }
  ]
},
{
 id:'quantifier-negation',minutes:28,sourcePages:[3,3],sourceRefs:['Negation of statements with quantifiers; Examples 1.7–1.8 · printed p.3','Teaching expansion: bounded domains, failed boundedness and sequence-limit negation'],
 lead:"一个全称承诺的破口，可以只是一个例外；一个存在承诺的彻底失败，却需要排除所有候选。",
 sections:[
 {id:'failure-mechanism',title:'One failure versus no witness',zh:'全都成立的失败，与存在见证的失败',summary:'两种不同承诺，自然对应两种不同否定。',blocks:[
 {"type":"p","text":"设想课程说明写着“每一章都有配图”。发现一章没有配图就足以推翻它；若原话是“至少一章有配图”，则需要确认所有章节都没有配图，才能否定。"},
        {"type":"p","text":"以章节为范围，把“有配图”作为性质 P。否定时同时改变覆盖方式与内部性质，不能只把“有”改成“没有”而保留原来的量词。"},
        m(String.raw`\neg(\forall x\in A:P(x))\Longleftrightarrow\exists x\in A:\neg P(x).`),
 m(String.raw`\neg(\exists x\in A:P(x))\Longleftrightarrow\forall x\in A:\neg P(x).`),
 p(String.raw`第一条说：只要找到一个成员不满足，就能击破“全都满足”。第二条说：要保证一个见证也不存在，必须说明每个候选都失败。两条规律保留了变量范围；不存在于 $A$ 的失败者，不能推翻关于 $A$ 的全称命题。`),
 p(String.raw`若 $A$ 为空，第一条两侧都假，第二条两侧都真，规律仍然适用。规则不是依赖“总能选一个对象”的口头直觉，而是精确的真假对应。`)
 ]},
 {id:'nested',title:'Move the negation inward, one layer at a time',zh:'逐层推进，不交换变量原有顺序',summary:'先否定外层任务，再处理里面的任务。',blocks:[
 m(String.raw`\begin{aligned}\neg(\forall a\in A\ \exists b\in B:P(a,b))&\Longleftrightarrow\exists a\in A:\neg(\exists b\in B:P(a,b))\\&\Longleftrightarrow\exists a\in A\ \forall b\in B:\neg P(a,b).\end{aligned}`),
 p(String.raw`原句允许每个 $a$ 各找自己的 $b$。失败不是说所有 $a$ 都找不到，而是存在一个特定的 $a$，无论怎样选 $b$ 都无效。外层先选出的这个失败者必须固定，不能随着 $b$ 重新换一个 $a$。`),
 p(String.raw`反过来，$\neg(\exists a\in A\forall b\in B:P(a,b))$ 是 $\forall a\in A\exists b\in B:\neg P(a,b)$。每个候选统一见证都能被击败，但击败不同 $a$ 的 $b$ 可以不同。符号看似只换了两次，实际依赖关系完全不同。`)
 ]},
 {id:'example',title:'Read a complete example in both directions',zh:'一个被完整展开的量词否定',summary:'把符号转成可验证的具体构造。',blocks:[
 p(String.raw`考虑“每个实数都有平方等于它的实数”，即 $\forall a\in\mathbb R\exists b\in\mathbb R:b^2=a$。它的否定是存在一个实数 $a$，对每个实数 $b$ 都有 $b^2\ne a$。注意不是“每个数都没有平方根”，正数仍然可能有。`),
 proof('Negating a universal existence claim',String.raw`All variables range over $\mathbb R$.`,String.raw`Prove $\neg(\forall a\in\mathbb R\ \exists b\in\mathbb R:b^2=a)$.`,[
 {title:'Choose a failed input',body:String.raw`Take $a=-1\in\mathbb R$. Let $b\in\mathbb R$ be arbitrary.`,why:'先选一个固定的外层失败者，再允许内层候选任意变化。'},
 {title:'Exclude every inner witness',body:String.raw`Since $b^2\ge0>-1$, we have $b^2\ne-1$. Thus $\forall b\in\mathbb R:b^2\ne-1$.`,why:'不能只说某个 b 不行，必须排除这个 a 对应的全部实数候选。'},
 {title:'Assemble the quantified statement',body:String.raw`Hence $\exists a\in\mathbb R\ \forall b\in\mathbb R:b^2\ne a$, which is precisely the negation of the proposed statement.`,why:'把已经验证的依赖顺序重新写回完整目标。'}
 ],String.raw`The universal existence claim is false, with $a=-1$ as a failed input.`)
 ]},
 {id:'bounded-range',title:'Keep the domain, negate the property',zh:'范围不变，不是把集合也取补',summary:'有界量词中的成员资格限制了允许使用的对象。',blocks:[
 m(String.raw`\neg(\forall x\in A:P(x))\Longleftrightarrow\exists x\in A:\neg P(x),\quad\text{not }\exists x\notin A:\neg P(x).`),
 p(String.raw`若在一个更大的讨论范围 $U$ 中展开，全称限制写成 $\forall x\in U:(x\in A\Rightarrow P(x))$；否定蕴含得到 $\exists x\in U:(x\in A\land\neg P(x))$。成员资格仍为正面条件，因为反例必须真的属于原范围。`),
 p(String.raw`存在限制则写成 $\exists x\in U:(x\in A\land P(x))$。否定后是 $\forall x\in U:(x\notin A\lor\neg P(x))$，也就是对属于 $A$ 的对象都要求性质失败。两种展开解释了为什么全称限制常用蕴含，存在限制常用合取，不能机械使用同一种连接词。`)
 ]},
 {id:'unbounded',title:'Failure of a uniform bound',zh:'无上界为什么需要击败每个候选',summary:'否定已有深讲中的定义，得到准确的反向结构。',blocks:[
 m(String.raw`\neg(\exists u\in\mathbb R\ \forall a\in A:a\le u)\Longleftrightarrow\forall u\in\mathbb R\ \exists a\in A:a>u.`),
 p(String.raw`原句先固定上界，再检查整个集合。否定句允许对每个候选上界选择一个超过它的元素，元素可以依赖候选上界。展示 $100$ 不是上界只能击败一个候选；要证明无上界，就要让任意候选都失败。`),
 p(String.raw`对 $A=\mathbb R$，任意 $u$ 给出后选择 $a=u+1$ 即可。对 $A=(0,1)$ 则不能这样选，因为 $u+1$ 未必属于 $A$。合法范围检查与不等式检查缺一不可。这个例子也说明“存在越来越大的实数”不是对任意指定集合无界的证明。`)
 ]},
 {id:'limit-preview',title:'A later example: failure of convergence',zh:'同样的逻辑如何穿透长定义',summary:'教学预览：暂不证明收敛定理，只分析一个固定候选极限的否定。',blocks:[
 callout('Teaching expansion: a fixed candidate limit',String.raw`For a real sequence $(x_n)$ and a fixed $L\in\mathbb R$, convergence to $L$ means $\forall\varepsilon>0\ \exists N\in\mathbb N\ \forall n\in\mathbb N:\ n\ge N\Rightarrow|x_n-L|<\varepsilon$.`),
 m(String.raw`\neg(x_n\to L)\Longleftrightarrow\exists\varepsilon_0>0\ \forall N\in\mathbb N\ \exists n\in\mathbb N:\ n\ge N\ \land\ |x_n-L|\ge\varepsilon_0.`),
 p(String.raw`失败需要固定一个正误差阈值；无论尾部从哪里开始，都还能找到一个坏指标。不是说所有指标都坏，也不是每换一次 $N$ 都能换一个更小的误差。最后的“且”来自否定蕴含，等号来自否定严格不等式；每一层变化都有确切来源。`),
 callout('A fixed L is not every L',String.raw`The formula above says that the sequence does not converge to this particular $L$. To say that it has no real limit, one must exclude every $L\in\mathbb R$. A sequence may fail to converge to 0 while converging to 1.`,'caution'),
 p(String.raw`长定义可以先逐层加括号，再把否定从外往内推进。理解最后的句子是否准确描述原任务的失败，比只记“交换量词”更可靠；它会帮你检查范围、依赖与端点有没有一起处理正确。`)
 ]}
 ],takeaways:['否定全称得到一个失败者；否定存在需要排除全部候选。','逐层交换量词并否定内部性质，保留范围和原变量顺序。','反例必须在原范围内，量词否定不会自动把范围取补。','固定候选极限的失败，不等于排除所有可能极限。'],connections:[{id:'quantifiers',reason:'先读懂原承诺的依赖关系，才能准确描述失败。'},{id:'upper-bound',reason:'无上界就是每个候选上界都能被集合元素超过。'},{id:'sequence-limit',reason:'收敛的否定同时用到量词、蕴含与严格不等式的否定。'}]
},
{
 id:'connectives',minutes:24,sourcePages:[3,4],sourceRefs:['Definition 1.6 · printed p.3','Remark 1.9 · printed p.4','Teaching expansion: membership, distribution and the scope of conditions'],
 lead:"复杂条件的意义，来自它如何组合几个简单判断。一个“或”是否允许两者同时成立，就能改变整条规则。",
 sections:[
 {id:'combine',title:'Build a claim from smaller claims',zh:'复杂条件从小命题组合而来',summary:'连接词规定整个命题的真值如何依赖各部分。',blocks:[
 {"type":"p","text":"假设活动报名要求“社员或志愿者可以参加”。兼具两个身份的人通常仍符合规则；若要求“二者恰好一个”，那是另一条条件，必须另外说明。"},
        {"type":"p","text":"将两个身份分别记为 P、Q，逐项检查“并且”“或者”“若……则……”的真值。这里的或采用 inclusive or；日常语言的额外暗示不能代替形式定义。"},
        p(String.raw`“$x$ 在零与一之间”同时要求 $x>0$ 与 $x<1$；“$x$ 在区间外”则允许向左离开或向右离开。这些断言的计算对象仍是同一个 $x$，但组合方式不同。连接词告诉我们是必须同时满足要求，还是满足一个分支就足够。`),
 callout('Conjunction and disjunction',String.raw`For statements $P,Q$, their conjunction $P\land Q$ is true exactly when both are true. Their disjunction $P\lor Q$ is true exactly when at least one is true, including the case when both are true.`),
 p(String.raw`所有成分必须先具有明确意义。连接词不是让未定义表达式变得合法的工具。例如实数范围里使用 $1/x$，仍须先处理 $x=0$ 的定义域问题，不能依赖某个编程语言的短路求值习惯来省去数学上的定义。`)
 ]},
 {id:'inclusive',title:'Mathematical “or” is inclusive',zh:'数学中的或允许两者同时成立',summary:'“至少一个”与“恰好一个”需要不同表达式。',blocks:[
 table([String.raw`$P$`,String.raw`$Q$`,String.raw`$P\land Q$`,String.raw`$P\lor Q$`],[['T','T','T','T'],['T','F','F','T'],['F','T','F','T'],['F','F','F','F']]),
 p(String.raw`令 $P$ 为 $x\ge0$，$Q$ 为 $x\le0$。当 $x=0$ 时两个条件同时成立，所以“非负或非正”也成立。日常的“茶或咖啡”有时暗示二选一，但这种额外限制不包含在数学符号 $\lor$ 里。`),
 m(String.raw`\text{Exactly one of }P,Q:\quad(P\lor Q)\land\neg(P\land Q).`),
 p(String.raw`“恰好一个”先要求至少一个，再排除同时成立。对上面的两个不等式，这恰好排除了零；它不是原来的包含式或。读数学文本时，不能把生活中的互斥暗示带入正式的真值条件。`)
 ]},
 {id:'brackets',title:'Brackets determine the structure',zh:'括号决定哪两部分先组成整体',summary:'混用连接词时，不能只从左到右猜测。',blocks:[
 p(String.raw`通常否定优先于且，且优先于或，但复杂陈述最好明确写括号。$P\land(Q\lor R)$ 要求 $P$ 必真，另外两个至少一个真；$(P\land Q)\lor R$ 则可以只靠 $R$ 为真成立。取 $P$ 假、$R$ 真时，前者假、后者真，因此两句不能互换。`),
 m(String.raw`P\land(Q\lor R)\Longleftrightarrow(P\land Q)\lor(P\land R).`),
 p(String.raw`这条分配律把一个共同条件带入每个可行分支。例如 $x\ne0$ 且“$x>1$ 或 $x<-1$”，可以写成两个分支各自携带 $x\ne0$。若迁移时只保留其中一个分支的共同条件，就可能引入本来不允许的对象。`)
 ]},
 {id:'laws',title:'Why the basic laws work',zh:'从真假条件理解常用运算律',summary:'交换、结合、分配都应保持全部真值情况。',blocks:[
 proof('Distributing a common condition',String.raw`Let $P,Q,R$ be statements.`,String.raw`Prove $P\land(Q\lor R)\Longleftrightarrow(P\land Q)\lor(P\land R)$.`,[
 {title:'Forward direction',body:String.raw`Assume $P\land(Q\lor R)$. Then $P$ holds, and at least one of $Q,R$ holds. If $Q$ holds, then $P\land Q$ holds; if $R$ holds, then $P\land R$ holds. Thus $(P\land Q)\lor(P\land R)$ holds.`,why:'按或提供的两种可能分别处理；两者同时真时，这两个分支同样覆盖。'},
 {title:'Reverse direction',body:String.raw`Assume $(P\land Q)\lor(P\land R)$. In either case $P$ holds, and at least one of $Q,R$ holds. Hence $P\land(Q\lor R)$.`,why:'无论来自哪个分支，都能提取共同条件 P 和至少一个附加条件。'}
 ],String.raw`The two compound statements are equivalent.`),
 p(String.raw`交换律来自“都真”和“至少一个真”不依赖排列。结合律来自三个命题全部真，或三个中至少一个真，同样不依赖如何加括号。$P\land P$ 与 $P$ 等价，$P\lor P$ 也与 $P$ 等价：重复一个条件不会增加新要求。`)
 ]},
 {id:'negate',title:'Failure changes the connector',zh:'复合条件怎样失败',summary:'德摩根律来自同时要求和分支选择的不同失败机制。',blocks:[
 m(String.raw`\neg(P\land Q)\Longleftrightarrow\neg P\lor\neg Q,\qquad\neg(P\lor Q)\Longleftrightarrow\neg P\land\neg Q.`),
 p(String.raw`第一条是“至少有一个要求未达成”，第二条是“两个成功分支都不可用”。可以从上方四行真值表直接检查：把对应列真假翻转，再和右边逐行比较。不能只翻转各小命题而保留原连接词，否则会把“一个失败就够”错写成“两个必须都失败”。`),
 p(String.raw`例如 $|x|\ge1$ 等价于 $x\le-1$ 或 $x\ge1$；否定后是 $x>-1$ 且 $x<1$。不等号与连接词一起变化，才能恢复中间的开区间。这也是把数轴上的“外面”准确变成“里面”的逻辑步骤。`)
 ]},
 {id:'sets',title:'Connectives become set operations',zh:'元素层面的逻辑，就是集合运算的来源',summary:'并与交不是独立记忆的一套新规则。',blocks:[
 m(String.raw`x\in A\cap B\Longleftrightarrow(x\in A\land x\in B),\qquad x\in A\cup B\Longleftrightarrow(x\in A\lor x\in B).`),
 p(String.raw`先固定同一个讨论范围和同一个元素 $x$，集合关系就转成命题关系。逻辑分配律于是给出交对并的分配，德摩根律给出补集对并交的变换。后面的集合证明常用“take an arbitrary element”，就是为了进入这个可以使用逻辑的层面。`),
 p(String.raw`逻辑连接词组合的是真值，集合运算组合的是元素条件。把这两个层面对应起来，就能理解为什么证明两个集合相等需要检查同一个元素在两边的成员资格等价，而不是比较画出的两个轮廓是否看起来相似。`)
 ]}
 ],takeaways:['且要求同时成立，或要求至少一个成立并允许同时成立。','括号决定复合命题的结构，混合连接词不能随意重排。','否定且变成或，否定或变成且。','并交运算由元素资格的或与且解释。'],connections:[{id:'truth-tables',reason:'用全部真值组合验证连接规律。'},{id:'union',reason:'并集对应至少满足一个成员条件。'},{id:'intersection',reason:'交集对应同时满足成员条件。'},{id:'de-morgan',reason:'命题的否定规则转成集合补集规律。'}]
},
{
 id:'truth-tables',minutes:25,sourcePages:[3,5],sourceRefs:['§1.1.2 Tables of truth · printed pp.3–5','Remark 1.9 · printed p.4','Teaching expansion: exhaustive cases, tautology, validity and semantic limits'],
 lead:"真值表把有限个命题符号的全部真假组合列全，用穷尽检查验证逻辑形式。它不替这些命题证明现实内容。",
 sections:[
 {
  "id": "purpose",
  "title": "An exhaustive finite check",
  "zh": "列全输入，再逐层计算输出",
  "summary": "两个命题有四种赋值，三个命题有八种赋值。",
  "blocks": [
    {
      "type": "p",
      "text": "先固定原子命题的真假，再按括号从内向外计算复合命题。若两个逻辑形式在每一行取值都相同，它们就在所有真值赋值下等价；只列部分合意的行，无法完成这个检查。"
    },
    {
      "type": "math",
      "tex": "n\\text{ atomic propositions}\\quad\\longrightarrow\\quad 2^n\\text{ truth assignments}."
    },
    {
      "type": "p",
      "text": "行数由命题符号的数量决定。一个命题即使讨论无穷多个实数，作为整句也只有一个真值；确定这个真值可能需要另一个证明。真值表检查连接方式，不自动解决命题内部的问题。"
    }
  ]
},
 {id:'construction',title:'Read the syntax from the inside out',zh:'按括号逐层生成中间列',summary:'中间列能暴露错误发生在哪一步。',blocks:[
 table([String.raw`$P$`,String.raw`$Q$`,String.raw`$\neg P$`,String.raw`$P\lor Q$`,String.raw`$\neg(P\lor Q)$`,String.raw`$\neg P\land\neg Q$`],[['T','T','F','T','F','F'],['T','F','F','T','F','F'],['F','T','T','T','F','F'],['F','F','T','F','T','T']]),
 p(String.raw`这张表验证一条德摩根律。先计算 $P\lor Q$，再否定整列；右边则分别否定 $P,Q$，再取且。最后两列四行全部一致，才得到等价。若只检查 $P,Q$ 同真和同假，会漏掉两个混合情形；许多错误公式恰好在混合行失败。`),
 p(String.raw`构表时可固定顺序 TT、TF、FT、FF。顺序本身不影响结论，但不能有重复遗漏；比较两个公式时，同一行必须使用同一组输入。把不同赋值下恰好相同的结果放在一起，不能证明等价。`)
 ]},
 {id:'classification',title:'Tautology, contradiction and contingency',zh:'恒真、恒假与随输入变化',summary:'一列的整体形状对应三种逻辑性质。',blocks:[
 table(['Type','Every row','Example'],[
 ['Tautology','True',String.raw`$P\lor\neg P$`],
 ['Contradiction','False',String.raw`$P\land\neg P$`],
 ['Contingency','Some true and some false',String.raw`$P\land Q$`]]),
 p(String.raw`恒真不是说“通常对”，而是任何真值赋值都真。一个具体数学真命题也未必是命题逻辑的恒真式：$2+2=4$ 的真来自算术解释；若把它只当作一个不可拆的符号 $P$，逻辑本身仍允许给 $P$ 赋假。`),
 p(String.raw`相反，$P\lor\neg P$ 的真不依赖 $P$ 究竟在描述什么。这种区别让我们看见两类理由：形式结构强制结果成立，以及数学对象的性质保证某个原子命题成立。严谨证明常把这两类理由接在一起。`)
 ]},
 {id:'validity',title:'Test an inference, not just a conclusion',zh:'推理有效，要检查前提真时结论是否仍能假',summary:'只看到结论有一些真行，不能说明推理有效。',blocks:[
 table([String.raw`$P$`,String.raw`$Q$`,String.raw`$P\Rightarrow Q$`,String.raw`$P\land(P\Rightarrow Q)$`,'Can the premises hold while Q fails?'],[
 ['T','T','T','T','No: Q is true.'],['T','F','F','F','No: the implication premise fails.'],['F','T','T','F','No: P fails.'],['F','F','T','F','No: P fails.']]),
 p(String.raw`从 $P$ 和 $P\Rightarrow Q$ 推出 $Q$，叫 modus ponens。表中只有第一行同时满足两个前提，而该行 $Q$ 为真；所以没有前提全真、结论假的反例行。推理有效的标准正是排除这种行，不是要求结论脱离前提后仍恒真。`),
 callout('A misleading reverse inference',String.raw`From $P\Rightarrow Q$ and $Q$, one cannot in general infer $P$. The assignment $P=\mathrm F,Q=\mathrm T$ makes both premises true and the proposed conclusion false.`,'caution'),
 p(String.raw`例如“若是四的倍数，就是偶数”与“六是偶数”都成立，但六不是四的倍数。这是逻辑失败行的一个实际数学实现。指出推理形式无效，不表示它在每个实例都给出假结论，而是说前提不足以保证结论。`)
 ]},
 {id:'limits',title:'What a truth table cannot establish',zh:'真值表不能替代对象本身的数学',summary:'量词和数值关系的真假，需要另行证明。',blocks:[
 p(String.raw`要证明 $\forall x\in\mathbb R:x^2\ge0$，不能把 $x=0,1,-1$ 做成三行就结束，因为这些不是全部实数输入。命题逻辑真值表的有限穷尽，不能被偷换成对无限对象的有限抽查。这个全称断言需要使用实数次序与乘法性质。`),
 p(String.raw`同样，把 $P$ 定为“$x>3$”、$Q$ 定为“$x>1$”，表里形式上允许的 $P$ 真、$Q$ 假一行，实际上没有实数能够实现。表能说明一个一般蕴含在哪类赋值会失败；证明具体数值蕴含，则要用 $x>3>1$ 排除那个失败情形。`),
 callout('A precise boundary',String.raw`Truth tables decide equivalence and validity for formulas built from finitely many propositional atoms by truth-functional connectives. They do not, by themselves, decide quantified claims about an infinite mathematical domain.`)
 ]},
 {id:'carry-forward',title:'Use structure to audit a proof',zh:'把表的思路带回文字证明',summary:'没有必要为每句话列表，但要保留穷尽与失败情形的意识。',blocks:[
 p(String.raw`当一个逻辑式只有两三个原子命题，列表常常最直接；当它出现很多符号，可以先用已证明的等价规律化简，避免 $2^n$ 行的快速增长。文字证明中的分情况，也必须解释为什么已覆盖全部可能，而不能只选两个看似典型的情况。`),
 p(String.raw`真值表还提供一种审查方式：若有人声称从前提可推出结论，尝试设想前提全真而结论假。如果这种逻辑形状可实现，就需要找出缺失的数学条件；如果不能实现，要指出哪条前提或已知定理排除了它。这样，表不再只是符号练习，而是检查证明承诺的工具。`)
 ]}
 ],takeaways:['真值表要穷尽所有原子命题的真假组合，同一行使用同一赋值。','两列逐行一致证明命题形式等价。','推理有效排除前提全真而结论假的情况。','有限真值表不能把无限对象的抽查变成全称证明。'],connections:[{id:'connectives',reason:'所有中间列按连接词定义计算。'},{id:'implication',reason:'蕴含唯一失败行解释证明和反例的职责。'},{id:'equivalence',reason:'等价要求两个公式在同一输入下真假一致。'}]
},
{
 id:'implication',minutes:29,sourcePages:[4,5],sourceRefs:['Definition 1.10 and Example 1.11 · printed p.4','Examples 1.13–1.14 and proofs/disproofs · printed p.5','Teaching expansion: necessary and sufficient conditions, domains and inference errors'],
 lead:"“没抢到票就退押金”：有人抢到了票也拿到退款，算不算违反承诺？一句条件保证，究竟承诺了哪些情况？",
 sections:[
 {
  "id": "promise",
  "title": "Which outcome would actually break the promise?",
  "zh": "先找到真正的违约组合",
  "summary": "把触发条件与保证结果分开，再检查承诺覆盖的范围。",
  "blocks": [
    {
      "type": "p",
      "text": "假设活动明确承诺“没抢到票就退押金”，没有写“只有没抢到票才退”。现在看四种可能记录："
    },
    {
      "type": "table",
      "headers": [
        "No ticket P",
        "Refund Q",
        "Does this record violate the promise?"
      ],
      "rows": [
        [
          "Yes",
          "Yes",
          "No"
        ],
        [
          "Yes",
          "No",
          "Yes"
        ],
        [
          "No",
          "Yes",
          "No"
        ],
        [
          "No",
          "No",
          "No"
        ]
      ]
    },
    {
      "type": "p",
      "text": "真正的违约只有一格：没票，也没退款。抢到票后仍退款，是规则额外允许发生的情况；抢到票而不退款，也没有违反这句条件承诺。这里判断的是是否落入禁区，不是从某条记录推断主办方整体是否守信。"
    },
    {
      "type": "callout",
      "title": "Definition 1.10",
      "text": "For statements $P,Q$, the implication $P\\Rightarrow Q$ is false exactly when $P$ is true and $Q$ is false; it is true in all other cases. Here $P$ is the hypothesis and $Q$ the conclusion.",
      "tone": "insight"
    },
    {
      "type": "math",
      "tex": "(P\\Rightarrow Q)\\Longleftrightarrow(\\neg P\\lor Q),\\qquad \\neg(P\\Rightarrow Q)\\Longleftrightarrow(P\\land\\neg Q)."
    },
    {
      "type": "p",
      "text": "P是触发条件，Q是触发后必须满足的结果。当前P为假时，这份保证没有被触发，形式蕴含在该赋值下为真；这并不证明P一定会发生，也不证明Q由P造成。"
    },
    {
      "type": "p",
      "text": "数学定理也采用同一结构。要反驳“每个满足P的对象都满足Q”，应找满足P却不满足Q的对象；一个不满足P的例子不能独自构成反例。下面分别处理假前提、必要条件和推理方向。"
    }
  ]
},
 {id:'false-premise',title:'Why a false premise does not break a conditional',zh:'前提为假时，为何蕴含仍为真',summary:'条件承诺没有被违约，不表示结论单独成立。',blocks:[
 table([String.raw`$P$`,String.raw`$Q$`,String.raw`$P\Rightarrow Q$`,'Meaning'],[
 ['T','T','T','The premise holds and the guarantee is met.'],
 ['T','F','F','The premise holds but the guarantee fails.'],
 ['F','T','T','The premise is not met; no failure of the conditional.'],
 ['F','F','T','The premise is not met; no failure of the conditional.']]),
 p(String.raw`考虑对所有实数的断言 $x>3\Rightarrow x>1$。在 $x=0$ 处，两个不等式都假，但这并没有推翻“超过三的数都超过一”。若把假前提行设成假，这个有效的全称断言就会因为不满足前提的输入失败，无法准确表达条件保证。`),
 callout('The conclusion still needs its premise',String.raw`Knowing $P\Rightarrow Q$ does not establish $Q$ unless $P$ is also known. A true conditional with a false premise gives no independent evidence for its conclusion.`,'caution'),
 p(String.raw`“如果 $0=1$，那么 $2=3$”在经典命题逻辑下是真蕴含；这绝不构成 $2=3$ 的数学证明。条件整体的真值与脱离条件后结论的真值，是两个不同问题。`)
 ]},
 {id:'sufficient-necessary',title:'Sufficient and necessary point in opposite directions',zh:'充分条件能保证，必要条件不可缺',summary:'先画出推出方向，再给条件命名。',blocks:[
 m(String.raw`P\Rightarrow Q:\qquad P\text{ is sufficient for }Q;\quad Q\text{ is necessary for }P.`),
 p(String.raw`“$P$ 对 $Q$ 充分”表示拥有 $P$ 就足以保证 $Q$；“$Q$ 对 $P$ 必要”表示没有 $Q$ 就不可能有 $P$。例如四的倍数一定是偶数：四的倍数是偶数的充分条件，偶数是四的倍数的必要条件。六是偶数却不是四的倍数，说明必要条件未必足够。`),
 table(['Wording','Formal direction'],[
 ['P if Q',String.raw`$Q\Rightarrow P$`],['P only if Q',String.raw`$P\Rightarrow Q$`],
 ['P is sufficient for Q',String.raw`$P\Rightarrow Q$`],['P is necessary for Q',String.raw`$Q\Rightarrow P$`]]),
 p(String.raw`读 only if 时，可以改成“P 成立，只有在 Q 成立的情况下才可能”：因此 P 推出 Q。不要因为句子先出现 P 就一律认定它是前提；“P if Q”恰好由后面的 Q 给出条件。最可靠的办法是先把句子改成明确的 if–then 结构。`)
 ]},
 {id:'direct',title:'Prove the conditional within its hypothesis',zh:'直接证明怎样兑现保证',summary:'任取满足前提的对象，用允许的依据推出结论。',blocks:[
 proof('A nonnegative square estimate',String.raw`Let $x\in\mathbb R$ and assume $x\ge1$.`,String.raw`Prove $x^2\ge x$.`,[
 {title:'Extract usable inequalities',body:String.raw`From $x\ge1$ we get $x\ge0$ and $x-1\ge0$.`,why:'提取乘积非负所需的两个条件；不能对任意实数直接这样断言。'},
 {title:'Use order compatibility with multiplication',body:String.raw`The product of nonnegative real numbers is nonnegative, so $x(x-1)\ge0$. Thus $x^2-x\ge0$.`,why:'这里说明了不等式推导依赖的次序性质，而非只进行形式展开。'},
 {title:'State the promised conclusion',body:String.raw`Rearranging gives $x^2\ge x$. Since the argument applies to any real $x\ge1$, it proves $x\ge1\Rightarrow x^2\ge x$.`,why:'结论覆盖所有满足前提的对象，不需要对前提之外的对象另作证明。'}
 ],String.raw`For every $x\in\mathbb R$, $x\ge1$ implies $x^2\ge x$.`),
 p(String.raw`反方向并不成立：$x=0$ 满足 $x^2\ge x$，却不满足 $x\ge1$。把原证明的步骤倒读也不行，因为第一步从 $x\ge1$ 提取的非负条件并没有承诺可逆。每个单向推导都可能丢失信息。`)
 ]},
 {id:'refutation',title:'A counterexample must meet the premise',zh:'推翻蕴含，要找真正违约的对象',summary:'结论失败但前提也失败，不构成反例。',blocks:[
 p(String.raw`若有人声称对所有实数 $x$，$x>0\Rightarrow x>1$，取 $x=1/2$ 就得到前提真、结论假。取 $x=-1$ 虽然也不满足结论，却不满足前提，因而不能作为这条蕴含的反例。`),
 m(String.raw`\neg\bigl(\forall x\in A\,[P(x)\Rightarrow Q(x)]\bigr)\Longleftrightarrow\exists x\in A\,[P(x)\land\neg Q(x)].`),
 p(String.raw`这条公式把前面两种否定组合起来：先否定全称，找到一个失败对象；再否定它的蕴含，要求前提真且结论假。反例不是“找任何不喜欢的数”，而是对原定理全部假设的一次精确测试。`)
 ]},
 {id:'scope-and-inference',title:'Domains and valid inference',zh:'条件能支持什么，不能支持什么',summary:'逻辑方向与数学定义域都要保留。',blocks:[
 p(String.raw`在非零实数上，$xy=xz\Rightarrow y=z$ 可以通过除以 $x$ 证明。若没有 $x\ne0$，取 $x=0,y=1,z=2$，等式前提真而结论假。省去定义域条件会改变原定理，而不只是让证明“少写了一句”。`),
 p(String.raw`从 $P\Rightarrow Q$ 和 $P$ 推出 $Q$ 是有效推理；从 $Q$ 倒推 $P$ 则不可靠。从 $\neg Q$ 可以推出 $\neg P$，这是逆否方向。原命题和逆否命题等价，但逆命题 $Q\Rightarrow P$ 一般不等价。`),
 callout('Terminology in the notes',String.raw`The statement in Theorem 1.16 (printed p.5) is the equivalence between an implication and its contrapositive. Its heading uses “Proof by contradiction”, but contraposition and proof by contradiction should be distinguished.`),
 p(String.raw`以后学习证明方法时，再细分直接证明、逆否证明与反证法。此处先抓住共同标准：前提给出的信息是否足以排除结论失败，以及每次使用定理时其前提是否已经满足。`)
 ]}
 ],takeaways:[
  "条件保证只排除“前提真而结论假”；额外发生的好结果既不违约，也不证明全称承诺。",
  "P 推出 Q 时，P 对 Q 充分，Q 对 P 必要。",
  "假前提下蕴含为真，不允许直接宣布结论为真。",
  "反例必须在范围内满足所有前提，却违反结论。"
],connections:[{id:'equivalence',reason:'两个方向都成立才能从充分升级为充要。'},{id:'contrapositive',reason:'否定结论推出否定前提，保留原条件保证。'},{id:'counterexample',reason:'失败行要求前提真且结论假。'},{id:'direct-proof',reason:'直接证明在假设成立的范围内推出结论。'}]
},
{
 id:'equivalence',minutes:27,sourcePages:[4,5],sourceRefs:['Definition 1.12 · printed p.4','Equivalence truth table · printed p.5','Teaching expansion: solution sets, reversible operations and characterizations'],
 lead:"一个条件能推出结果，不代表结果能反过来识别这个条件。等价要求两条方向都走得通。",
 sections:[
 {id:'definition',title:'Definition: two conditional guarantees',zh:'两个方向合起来才是等价',summary:'一个方向成立，只说明信息能够向那一边传递。',blocks:[
 {"type":"p","text":"设想门禁制度明确规定：且仅当名单上有这个人时才允许通过。一旦允许其他例外，名单仍可能足以通行，却不再完整刻画谁能通行。"},
        {"type":"p","text":"令 P 为在名单上、Q 为允许通行。P iff Q 同时要求 P implies Q 与 Q implies P；这里比较的是规则的逻辑结构，不从实际门禁系统推断数学结论。"},
        callout('Definition 1.12',String.raw`Statements $P,Q$ are equivalent, written $P\Longleftrightarrow Q$, when both $P\Rightarrow Q$ and $Q\Rightarrow P$ hold. Equivalently, they have the same truth value.`),
 m(String.raw`(P\Longleftrightarrow Q)\Longleftrightarrow\bigl((P\Rightarrow Q)\land(Q\Rightarrow P)\bigr).`),
 p(String.raw`当这个记号用于带变量的数学条件时，通常是说对指定范围内每个对象，两个条件真值都相同。范围必须保持一致。两个句子在某个特例里碰巧都真，不足以证明它们作为条件对所有对象等价。`),
 p(String.raw`例如对实数 $x$，$x=2$ 蕴含 $x^2=4$；但 $x^2=4$ 也允许 $x=-2$。只有把后者写成 $x=2$ 或 $x=-2$，才完整保留两边的信息。等价的第二个方向正是在检查有没有多收或漏收对象。`)
 ]},
 {id:'truth',title:'Matching truth is different from truth itself',zh:'等价不要求两边都为真',summary:'真值相同包括同时为假的一行。',blocks:[
 table([String.raw`$P$`,String.raw`$Q$`,String.raw`$P\Rightarrow Q$`,String.raw`$Q\Rightarrow P$`,String.raw`$P\Longleftrightarrow Q$`],[['T','T','T','T','T'],['T','F','F','T','F'],['F','T','T','F','F'],['F','F','T','T','T']]),
 p(String.raw`在一个已固定的真假情形里，等价只比较真值，不证明任一边独立成立。若已知 $P\Longleftrightarrow Q$，还需要知道 $P$ 或 $Q$ 中的一边为真，才能推出另一边真。两个都假的句子也满足等价，但不会凭空变成真结论。`),
 p(String.raw`还要区分“这次解释里两边同真”与“两个命题形式在所有赋值下等价”。比如两个互不相关的真算术句子在通常解释里同真，不代表把它们抽象成 $P,Q$ 后，$P\Longleftrightarrow Q$ 就是恒真式。证明某种一般变换时，需要对所有允许输入保持真值。`)
 ]},
 {id:'two-directions',title:'Prove each direction with its own starting point',zh:'两边各自作为起点，不能循环使用结论',summary:'证明反方向时，重新列出可用假设。',blocks:[
 proof('Zero distance characterizes equality',String.raw`Let $a,b\in\mathbb R$.`,String.raw`Prove $|a-b|=0\Longleftrightarrow a=b$.`,[
 {title:'Forward direction',body:String.raw`Assume $|a-b|=0$. For any real $t$, $|t|=0$ implies $t=0$: if $t\ge0$, then $|t|=t$; if $t<0$, then $|t|=-t>0$, which is impossible here. Apply this to $t=a-b$ to obtain $a-b=0$, hence $a=b$.`,why:'先从绝对值的定义得到距离为零的含义，不能在这一步预先假设 a=b。'},
 {title:'Reverse direction',body:String.raw`Assume $a=b$. Then $a-b=0$ and $|a-b|=|0|=0$.`,why:'反方向以相等为新的假设，只需代入定义，不需要复制前一个方向的推导。'}
 ],String.raw`For all real $a,b$, zero distance is equivalent to equality.`),
 p(String.raw`两个方向篇幅可以很不对称：一个需要解释定义，一个只需代入。重要的是起点与目标是否清楚，不是排版必须对称。若两个方向都偷偷使用了待证的等价式，它们仍然可能共同构成循环论证。`)
 ]},
 {id:'transformations',title:'Reversible algebra preserves the solution set',zh:'等价变形保留全部解',summary:'每一次双箭头，都需要保证没有引入或排除解。',blocks:[
 m(String.raw`x^2=4\Longleftrightarrow(x-2)(x+2)=0\Longleftrightarrow(x=2\lor x=-2)\qquad(x\in\mathbb R).`),
 p(String.raw`第一步只移项和因式分解，反向展开即可恢复；第二步使用实数没有零因子的性质。每一步都双向有效，才能把最初方程与最后的解集完全等同。若只写 $x^2=4\Rightarrow x=2$，就丢掉负解，方向本身也不成立。`),
 callout('Squaring loses sign information',String.raw`For real $x$, $x=1$ implies $x^2=1$, but the converse fails at $x=-1$. Squaring both sides gives a necessary condition, not automatically an equivalent one.`,'caution'),
 p(String.raw`对非负的两边平方则可以保留等价，因为非负实数上平方是单射。除以表达式也需确认它非零：从 $x(x-1)=0$ 直接除以 $x$ 会丢掉 $x=0$。是否可以反向恢复，取决于操作的条件，而不是符号看起来是否简单。`)
 ]},
 {id:'sets-and-characterizations',title:'Equivalence as equality of admissible cases',zh:'把条件看成筛选对象的集合',summary:'同一范围内等价，就是选出完全相同的对象。',blocks:[
 m(String.raw`\bigl[\forall x\in U:\ P(x)\Longleftrightarrow Q(x)\bigr]\Longleftrightarrow\{x\in U:P(x)\}=\{x\in U:Q(x)\}.`),
 p(String.raw`从 $P$ 推出 $Q$，表示满足 $P$ 的对象全部落入满足 $Q$ 的对象集合；反方向再给出反向包含。双向包含带来集合相等，正对应双向蕴含带来条件等价。这把逻辑语言与集合语言连接成同一个结构。`),
 p(String.raw`定理说某性质“当且仅当”另一个性质时，就是给出另一种完整刻画。例如已有文章把有界性刻画为存在共同绝对值界：两种写法允许选择不同常数，却筛选出相同的集合对象。等价不要求字面相同，而要求在明确条件下有相同的成立范围。`)
 ]},
 {id:'chains',title:'Audit each link in a chain',zh:'长链中最弱的一步决定能否回头',summary:'单向步骤不能因为放在等价链中就自动可逆。',blocks:[
 p(String.raw`若 $P\Longleftrightarrow Q$ 且 $Q\Longleftrightarrow R$，则 $P\Longleftrightarrow R$：前进用两个正向蕴含，返回用两个反向蕴含。若其中一个环节只知道 $Q\Rightarrow R$，整条链通常只能保证 $P\Rightarrow R$。`),
 p(String.raw`证明需要“当且仅当”时，可以用两段独立论证，也可以用逐步等价变形；但每个双箭头都应有可逆依据。解方程时若过程只给必要条件，最后把候选解代回原方程，便是在补查被放宽的条件。`),
 callout('Avoid a circular characterization',String.raw`If a later theorem establishes $P\Longleftrightarrow Q$, it may be used after its proof. It cannot be used as an unexplained step to prove the very theorem on which that equivalence depends.`),
 p(String.raw`更高层看，等价允许我们在多个描述中选择当前最有用的一个，而不改变研究对象。严谨的自由来自已经完成的双向证明；保留范围、前提和可逆性，才能安心切换观点。`)
 ]}
 ],takeaways:['等价要求两个方向的蕴含，并不自动说明两边都真。','对含变量条件，等价必须在同一范围内逐个对象成立。','平方、约分等操作只有在合适条件下才保持等价。','双向蕴含对应满足条件的集合相等；长链必须逐环节可逆。'],connections:[{id:'implication',reason:'每个等价包含两个方向不同的条件保证。'},{id:'inclusion',reason:'集合相等可以通过成员条件的双向蕴含证明。'},{id:'bounded-sets',reason:'不同形式的界通过双向证明刻画相同性质。'},{id:'truth-tables',reason:'逐行比较真值可以验证逻辑形式的等价。'}]
}
];
