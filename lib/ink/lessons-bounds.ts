import { type DeepLesson, p, m, callout, table, proof, visual } from "./lesson-types";

export const boundsLessons: DeepLesson[] = [
  {
    id: "bounded-sets", minutes: 28, sourcePages: [24, 30],
    sourceRefs: ["Definition 3.4 · printed p.24", "Remark 3.16 · printed p.30", "Teaching expansion: uniform bounds and finite unions"],
    lead: "逐个看，每次支出都有限；放在一起，却未必有一个共同上限。有界性问的是能否用同一范围约束所有可能值。",
    sections: [
      {id:"uniform-control",title:"One interval for the whole set",zh:"为什么要控制整个集合",summary:"从单个元素的大小转向一个共同适用的范围。",blocks:[
        {"type":"p","text":"设想所有允许方案的成本都不超过一万元，这是一份统一保证。只知道每个方案都有某个有限成本，则允许方案成本越来越高，不能推出同样结论。"},
        {"type":"p","text":"把全部可能成本收成集合 A，再找不随所选方案改变的界。这个模型只展示统一上界；实数集的有界性还需同时控制下方。"},
        p(String.raw`研究一个集合时，逐个知道元素是实数并不能提供整体信息。即使每个元素都有限，元素仍可能不断向右或向左延伸。分析中真正需要的常常是一个统一范围：不论后来选到哪个元素，事先给出的两道边界都能把它夹住。这里的“事先”不是时间要求，而是逻辑上界不能依赖于正在检查的元素。`),
        p(String.raw`例如 $A=\{1/n:n\in\mathbb N\}$ 有无穷多个不同元素，但全部落在 $[0,1]$ 中；无穷多不等于无界。相反，$[0,\infty)$ 中每个元素都是普通实数，却没有共同上界。集合的元素个数、是否包含端点与能否装入有限区间，是三个需要分开的判断。`),visual("bounds")
      ]},
      {id:"definition",title:"Definition: boundedness",zh:"用包含关系表达统一控制",summary:"两侧存在有限的共同边界，就得到有界性。",blocks:[
        callout("Definition 3.4",String.raw`Let $\varnothing\ne A\subseteq\mathbb R$. The set $A$ is bounded if there exist $l,u\in\mathbb R$ such that $A\subseteq[l,u]$. It is bounded above if some $u$ satisfies $a\le u$ for every $a\in A$, and bounded below if some $l$ satisfies $l\le a$ for every $a\in A$.`),
        m(String.raw`\exists l,u\in\mathbb R\ \forall a\in A:\quad l\le a\le u.`),
        p(String.raw`包含式与双重不等式描述同一件事。区间的端点只是可用的界，不必属于 $A$，也不必尽量贴近 $A$。证明有界时，找到一对容易验证的端点就足够；此时追求最紧的边界反而可能增加无关工作。由于 $A$ 非空，从任意 $a\in A$ 可知 $l\le a\le u$，所以端点顺序也自动正确。`),
        p(String.raw`“有上界”只控制右边，“有下界”只控制左边。“有界”必须把这两个存在性条件同时满足。不同方向的界可以来自不同论证；把它们合在一起，就得到一个共同的封闭区间。`)
      ]},
      {id:"quantifier-order",title:"Quantifier order is the content",zh:"每个元素的界不等于整个集合的界",summary:"交换存在与全称量词，会把强条件削弱成几乎没有信息的陈述。",blocks:[
        table(["Statement","Meaning","Strength"],[
          [String.raw`$\exists M>0\ \forall a\in A:\ |a|\le M$`,"先固定同一个 M，再检查所有元素","有界性"],
          [String.raw`$\forall a\in A\ \exists M>0:\ |a|\le M$`,"每个元素允许单独选 M","每个实数都满足"]
        ]),
        p(String.raw`第二行总可选 $M=|a|+1$，它没有排除元素越来越大的可能。第一行则不允许随着 $a$ 改变 $M$。读一个证明时，如果作者先取任意 $a$，再把最终的界定义成含有 $a$ 的表达式，就应检查这是否真的给出了统一常数；若没有消除这种依赖，证明尚未完成。`),
        callout("Fully explained counterexample",String.raw`Take $A=\mathbb R$. Every $a\in A$ has its own bound $M_a=|a|+1$. But for any proposed common $M>0$, the element $a=M+1\in A$ satisfies $|a|=M+1>M$. Thus the elementwise statement is true while boundedness is false. The counterexample attacks exactly the reversed quantifiers.`,"caution"),
        p(String.raw`这里的反例构造有明确目的：对方先提出共同的 $M$，我们再选超过它的元素。要否定存在统一界，必须能击败每一个候选界，而不是只展示某个常数不够大。`)
      ]},
      {id:"symmetric-form",title:"From an interval to an absolute bound",zh:"为什么绝对值能统一两侧",summary:"完整证明 Remark 3.16，并明确共同常数如何构造。",blocks:[
        p(String.raw`绝对值记录到原点的距离，所以 $|a|\le M$ 同时压住正方向和负方向。这是后续估计里常用的写法。即使原来的包围区间很不对称，也可把它放进一个以零为中心的更大区间；我们只需保留存在性，不必保持最优长度。`),
        proof("Boundedness and absolute values",String.raw`Let $\varnothing\ne A\subseteq\mathbb R$.`,String.raw`Prove that $A$ is bounded if and only if there exists $M>0$ such that $|a|\le M$ for every $a\in A$.`,[
          {title:"Construct a common radius",body:String.raw`Assume $A\subseteq[l,u]$ for some real $l,u$. Set $M=\max\{|l|,|u|\}+1$. Then $M>0$, $-M\le l$, and $u\le M$.`,why:"只用已有的两个端点构造 M，保证它不会依赖于集合中的某个元素；加一保证严格正数。"},
          {title:"Verify every element",body:String.raw`For arbitrary $a\in A$, we have $-M\le l\le a\le u\le M$. Hence $|a|\le M$. Since $a$ was arbitrary, the same $M$ works for all of $A$.`,why:"先固定常数、后取任意元素，严格遵循有界性的量词次序。"},
          {title:"Reverse the argument",body:String.raw`Conversely, suppose $M>0$ and $|a|\le M$ for all $a\in A$. The absolute-value inequality gives $-M\le a\le M$ for every $a\in A$, so $A\subseteq[-M,M]$.`,why:"把绝对值不等式展开成左右两侧，便直接得到定义要求的包围区间。"}
        ],String.raw`Thus $A$ is bounded exactly when it admits a positive uniform absolute bound.`),
        p(String.raw`这段证明既没有求上确界，也没有使用实数完备性。它只用了次序、绝对值与两个数的最大者。把“有界的定义”与“最优边界存在”分清，可以避免证明中的循环依赖。`)
      ]},
      {id:"one-sided",title:"One-sided control and its limits",zh:"一侧有界还差另一侧",summary:"用具体集合把三种有界性分开。",blocks:[
        table(["Set","Bounded above?","Bounded below?","Bounded?"],[
          [String.raw`$(-\infty,2]$`,"Yes: 2","No","No"],
          [String.raw`$[0,\infty)$`,"No","Yes: 0","No"],
          [String.raw`$(-3,5)$`,"Yes: 5","Yes: −3","Yes"],
          [String.raw`$\mathbb R$`,"No","No","No"]
        ]),
        p(String.raw`第一行的无下界可以直接检验：给定任意候选 $l$，选 $a=\min\{l-1,2\}$，则 $a\le2$ 且 $a<l$。第二行的无上界也可直接选 $a=\max\{u+1,0\}$。这些选择比一句“显然向无穷延伸”更精确，因为它们把任意候选界如何失败写了出来。`),
        p(String.raw`另一个容易混淆之处是开区间：端点不在集合内并不妨碍它们成为界。判断有界性只检查所有集合元素是否落在范围内，不要求范围的端点实际出现。端点能否出现，将由最大值与最小值负责。`)
      ]},
      {id:"operations",title:"Bounds under subsets and finite unions",zh:"集合运算怎样保留统一控制",summary:"教学拓展：追踪常数，比记结论更可靠。",blocks:[
        p(String.raw`若非空 $B\subseteq A$ 且 $A\subseteq[l,u]$，则同一个区间也包住 $B$。删去元素只会减少需要检查的不等式，因此非空子集继承有界性。反过来，一个有界子集无法控制更大的集合；例如 $\{0\}\subseteq\mathbb R$。`),
        p(String.raw`若 $A\subseteq[l_1,u_1]$、$B\subseteq[l_2,u_2]$，那么 $A\cup B\subseteq[\min(l_1,l_2),\max(u_1,u_2)]$。并集需要同时照顾两个集合，所以向外选择端点。有限多个有界集合可逐次重复这个构造。这个结论的关键是能够从有限多个常数中选出共同的最大范围。`),
        callout("Teaching expansion: an infinite union",String.raw`For each $t\in\mathbb R$, the singleton $A_t=\{t\}$ is bounded. However, $\bigcup_{t\in\mathbb R}A_t=\mathbb R$ is unbounded. Separate bounds for each member of a family do not automatically give one bound for the whole family.`,"caution"),
        p(String.raw`无限并集失败的机制再次是量词顺序：对每个指标存在一个界，并没有承诺对所有指标存在同一个界。若事先知道整族集合都位于同一 $[-M,M]$，则无论并多少个，有界性都能保留。`)
      ]},
      {id:"empty-and-ambient",title:"Nonempty sets and the ambient number system",zh:"定义的边界与约定",summary:"讲义采用非空实数集；推广时应明说约定。",blocks:[
        p(String.raw`本节按照 Definition 3.4 讨论非空实数集合。非空性在后面的上确界公理里尤其重要：需要有实际元素，才能讨论一个有意义的最小上界问题。界也必须是所在数系中的数；在本课程中写成 $l,u\in\mathbb R$，不能把“无穷大”当成一个满足定义的实数端点。`),
        callout("Convention extension: the empty set",String.raw`If the formula $\exists M>0\ \forall a\in A:\ |a|\le M$ is extended to $A=\varnothing$, it is true vacuously. Under this common extension, the empty set is bounded. This does not give it a real supremum or a real infimum: every real number is an upper and lower bound, and $\mathbb R$ has no least or greatest element.`),
        p(String.raw`这个约定拓展不改变讲义的非空前提。它提醒我们，同一组符号在不同教材中可能配有略不同的适用范围。检查定义时应同时检查对象范围、量词顺序和常数所属的数系，而不只盯着最后的不等式。`)
      ]},
      {id:"higher-view",title:"Uniform estimates as an analysis habit",zh:"从集合的界走向分析的估计",summary:"有界性是一种可重复使用的证明结构。",blocks:[
        p(String.raw`许多分析命题都在重复本节的逻辑：先找到与变化对象无关的常数，再用它控制所有允许的对象。数列有界就是其值域有界；函数在一个集合上有界，就是那个集合的像被一个共同区间包住。此时必须写清究竟在哪个定义域、哪个指标范围内共同有效。`),
        p(String.raw`有界性提供的是粗控制，并不承诺元素有顺序地接近某一点，也不承诺最大元素存在。它的价值在于先限制可能性，随后才能讨论最优边界、聚点或收敛。读到新的估计时，可以追踪常数依赖哪些已知参数、不能依赖哪些正在变化的量；这比只记“有界”两个字更能迁移到后面的证明。`)
      ]}
    ],
    takeaways:["有界要求一个有限区间同时包含所有元素。","存在共同常数与每个元素各有常数的量词次序不同。","有界等价于存在统一的正数绝对值界；不需要先求确界。","有限并保留有界性，无限并需要额外的统一控制。"],
    connections:[{id:"quantifiers",reason:"共同常数必须先于任意元素选择。"},{id:"absolute-value",reason:"绝对值把左右两侧的界合并为距离估计。"},{id:"supremum",reason:"有上界之后，才有寻找最小上界的问题。"}]
  },
  {
    id:"upper-bound",minutes:27,sourcePages:[24,25],
    sourceRefs:["Definition 3.4(ii) · printed p.24","Definition 3.6 · printed p.25","Remark 3.7 · printed p.25","Teaching expansion: upward closure and inclusion reversal"],
    lead:"预算线不必真的被花到，仍然可以约束全部方案。上界保证不超线，不保证这条线最贴近实际。",
    sections:[
      {id:"why-a-bound",title:"A ceiling is a universal guarantee",zh:"上界为什么比大数更精确",summary:"一个数是否足够大，必须相对于整个集合判断。",blocks:[
        {"type":"p","text":"假设所有可选方案的成本都小于一万元，一万元与两万元都能作预算上限；后者更宽松，却没有因此变成错误的上界。"},
        {"type":"p","text":"A 收录允许的成本，u 是候选上界。必须对每个 $a\\in A$ 检查 a≤u；u 不必属于 A，最小的可用上界还要另外研究。"},
        p(String.raw`“这个数很大”不是一个数学上界判断。对于 $A=(0,1)$，数 $2$ 足够大；对于 $B=(0,3)$，同一个 $2$ 就不够。上界不是数自身携带的标签，而是数与集合之间的一种关系。它表达一个可验证的承诺：无论从集合中挑哪个元素，都不会超过它。`),
        p(String.raw`为什么要允许上界不在集合里？因为很多集合没有最右边的元素，却仍有清楚的右侧限制。例如 $(0,1)$ 永远到不了 $1$，但所有元素都在 $1$ 左侧。若定义先要求界属于集合，就会把“限制大小”和“取得最大值”混成同一件事，无法描述这种最常见的情形。`),visual("bounds")
      ]},
      {id:"formal-definition",title:"Definition: upper bounds and U.B.(A)",zh:"从一个候选数到所有候选数",summary:"集合描述法把无限多个不等式组织为一个对象。",blocks:[
        callout("Definitions 3.4 and 3.6",String.raw`Let $\varnothing\ne A\subseteq\mathbb R$. A real number $u$ is an upper bound of $A$ if $a\le u$ for every $a\in A$. Define $\operatorname{U.B.}(A)=\{u\in\mathbb R:\forall a\in A,\ a\le u\}$. The set $A$ is bounded above exactly when $\operatorname{U.B.}(A)\ne\varnothing$.`),
        m(String.raw`u\in\operatorname{U.B.}(A)\quad\Longleftrightarrow\quad\forall a\in A,\ a\le u.`),
        p(String.raw`左边是成员关系，右边是全称不等式。证明一个候选数属于上界集合时，需要让任意元素通过检验；排除候选数时，只需给出一个超过它的元素。这种“证明需全部、否定只需一个”的不对称，来自全称命题与其否定的逻辑结构。`),
        p(String.raw`注意“有上界”是存在性命题，而“$u$ 是上界”是针对指定数的判断。前者只需要某个见证，后者必须检验这个具体见证。写证明时区分这两种任务，可以避免已经证明 $2$ 可用，却未经论证就宣称 $1$ 也可用。`)
      ]},
      {id:"upward-closure",title:"All larger ceilings also work",zh:"上界集合必然向上延伸",summary:"上界不是唯一的；一个上界带来整条向右的射线。",blocks:[
        p(String.raw`若 $u$ 已经控制所有元素，把它提高到 $v\ge u$ 不会破坏任何一个不等式。对任意 $a\in A$，传递性给出 $a\le u\le v$。所以一旦有一个上界，就有无穷多个上界；“找到了一个上界”和“找到了最小上界”显然是不同工作。`),
        m(String.raw`u\in\operatorname{U.B.}(A),\quad v\ge u\quad\Longrightarrow\quad v\in\operatorname{U.B.}(A).`),
        p(String.raw`这种性质叫向上封闭。它不是说上界集合包含所有实数，而是说从其中任何一点继续向右，始终留在其中。对于 $(0,1)$，所有上界恰好组成 $[1,\infty)$。有序结构把原集合的所有形状压缩成了一个“从哪里开始可行”的问题，而这个开始位置就是下一节要定义的上确界。`),
        callout("Boundary of the statement",String.raw`The implication cannot be reversed toward smaller numbers: $2\in\operatorname{U.B.}((0,1))$, but $1/2\notin\operatorname{U.B.}((0,1))$ because $3/4\in(0,1)$ and $3/4>1/2$.`,"caution")
      ]},
      {id:"inclusion-reversal",title:"More elements mean fewer upper bounds",zh:"包含关系为什么反向",summary:"完整证明上界集合的反变性，并检验反向结论。",blocks:[
        p(String.raw`把原集合扩大，就要给每个候选上界增加检验条件，因此可用的上界可能减少。这解释了一个表面上反直觉的方向：若 $A\subseteq B$，不是上界集合也同向包含，而是 $\operatorname{U.B.}(B)\subseteq\operatorname{U.B.}(A)$。先用“条件更多、合格者更少”的语言理解，再写元素证明。`),
        proof("Inclusion reverses the set of upper bounds",String.raw`Let $\varnothing\ne A\subseteq B\subseteq\mathbb R$.`,String.raw`Prove $\operatorname{U.B.}(B)\subseteq\operatorname{U.B.}(A)$.`,[
          {title:"Choose an arbitrary candidate",body:String.raw`Let $u\in\operatorname{U.B.}(B)$. Then every $b\in B$ satisfies $b\le u$.`,why:"证明集合包含，要从左侧集合任取一个元素；这里元素是候选上界 u。"},
          {title:"Transfer membership of the tested element",body:String.raw`Let $a\in A$ be arbitrary. Since $A\subseteq B$, we have $a\in B$, and therefore $a\le u$.`,why:"把 A 的元素转入 B，才能合法调用 u 对 B 的控制。"},
          {title:"Return to the definition",body:String.raw`Thus $a\le u$ for every $a\in A$, so $u\in\operatorname{U.B.}(A)$. Since the original $u$ was arbitrary, the desired inclusion follows.`,why:"先关闭关于 a 的全称检验，再关闭关于 u 的包含证明，两个层级不能混写。"}
        ],String.raw`Every upper bound of $B$ is an upper bound of $A$.`),
        callout("Fully explained counterexample to the reverse inclusion",String.raw`Take $A=\{0\}$ and $B=\{0,2\}$. Then $A\subseteq B$, and $1\in\operatorname{U.B.}(A)$ because $0\le1$. But $1\notin\operatorname{U.B.}(B)$ because $2\in B$ and $2>1$. Thus the upper-bound sets need not have the same inclusion direction as the original sets.`,"caution"),
        p(String.raw`注意这个结论不需要任何集合已经有上界。若 $B$ 无上界，左侧为空集，包含仍成立。命题证明的是候选关系，并没有凭空创造一个候选数。`)
      ]},
      {id:"calculate-all",title:"Finding every upper bound",zh:"为什么必须证明两个方向",summary:"用开区间完整计算上界集合。",blocks:[
        p(String.raw`声称 $\operatorname{U.B.}((0,1))=[1,\infty)$，是在声称两个集合相等。必须既证明右边所有数都合格，又证明右边以外所有数都不合格。只检查 $1$ 是上界，最多得到 $[1,\infty)\subseteq\operatorname{U.B.}((0,1))$，还没有排除更小上界。`),
        p(String.raw`当 $u\ge1$ 时，每个 $a\in(0,1)$ 都满足 $a<1\le u$，所以 $u$ 合格。当 $u<1$ 时，令 $c=\max\{u,0\}$，再取 $a=(c+1)/2$。因为 $0\le c<1$，故 $0<a<1$；又因 $c<a$ 且 $u\le c$，故 $u<a$，所以 $u$ 失败。这里先取最大值，是为了让构造在 $u$ 很负时也落在区间内部。`),
        m(String.raw`\operatorname{U.B.}((0,1))=\operatorname{U.B.}([0,1])=[1,\infty).`),
        p(String.raw`开闭区间在右端点是否属于原集合上有区别，却可能有完全相同的上界集合。上界只能记录外部控制，无法单凭它判断边界是否取得；这个信息差就是“上确界”与“最大值”需要分别命名的原因。`)
      ]},
      {id:"negation",title:"What it means to have no upper bound",zh:"无上界是对每个候选者的击败",summary:"否定量词后，得到可直接用于构造的目标。",blocks:[
        m(String.raw`\operatorname{U.B.}(A)=\varnothing\quad\Longleftrightarrow\quad\forall u\in\mathbb R\ \exists a\in A:\ a>u.`),
        p(String.raw`否定“存在一个数控制全部元素”时，先把存在换成全称，再把全称换成存在，最后把 $a\le u$ 换成严格的 $a>u$。这解释了为什么展示几个特别大的元素并不能证明无上界：它们仍可能全部被更大的一个常数控制。证明必须让候选 $u$ 保持任意。`),
        p(String.raw`例如对 $A=[0,\infty)$，给定任意实数 $u$，取 $a=\max\{u+1,0\}$。若 $u\ge-1$，则 $a=u+1>u$；若 $u<-1$，则 $a=0>u$。两种情况下 $a\in A$，所以每个候选都失败。这个构造也说明，无上界不要求所有元素都很大，甚至不排除集合含有零和很小的数。`)
      ]},
      {id:"bounds-and-members",title:"When an upper bound lies inside the set",zh:"内部上界为何只能有一个",summary:"Remark 3.7 把成员关系与最大值相连。",blocks:[
        p(String.raw`若 $u\in A\cap\operatorname{U.B.}(A)$，则 $u$ 一方面是实际元素，另一方面大于等于所有实际元素，所以它正是最大值。若还有 $v$ 也在这个交集中，由于两者都是元素且都是上界，得到 $u\le v$ 与 $v\le u$，反对称性迫使 $u=v$。因此这个交集只能为空或只含一个最大值。`),
        m(String.raw`A\cap\operatorname{U.B.}(A)=\begin{cases}\varnothing,&A\text{ has no maximum},\\\{\max A\},&A\text{ has a maximum}.\end{cases}`),
        p(String.raw`这不是说上界本身唯一。对 $A=[0,1]$，上界有所有 $u\ge1$，但同时属于 $A$ 的上界只有 $1$。把“唯一的内部上界”误读成“唯一的上界”，会抹掉定义中最关键的成员条件。`)
      ]},
      {id:"towards-sup",title:"The feasibility set behind the supremum",zh:"从可行边界到最优边界",summary:"教学拓展：先判断可行，再考虑最小化。",blocks:[
        p(String.raw`把 $\operatorname{U.B.}(A)$ 看作所有可行天花板，它自然向上延伸。上确界问题就是这个可行集合有没有最小元素。在实数中，非空原集合且有上界时，完备性保证最小者存在。这个保证不是向上封闭本身给出的：例如 $(1,\infty)$ 也向上封闭，却没有最小元素。`),
        p(String.raw`由此可看出一个常见证明顺序：先提供一个粗上界，确保可行集合非空；再用完备性得到最小上界；最后用原集合的结构辨认它是多少。第一步通常不需要最优估计。把三个任务分开，可以让涉及根的存在性、区间交或极限的证明更清楚。`)
      ]}
    ],
    takeaways:["上界需要对所有元素成立，但不要求属于原集合。","上界集合向上封闭，所以上界通常很多。","扩大原集合会缩小可用上界集合。","无上界的严格表达是每个候选都能被某个元素超过。"],
    connections:[{id:"inclusion",reason:"上界集合的反向包含用元素法直接证明。"},{id:"quantifier-negation",reason:"无上界正是存在—全称命题的否定。"},{id:"supremum",reason:"上确界是上界集合中的最小元素。"},{id:"maximum-minimum",reason:"属于原集合的上界就是最大值。"}]
  },
  {
    id:"lower-bound",minutes:27,sourcePages:[24,25],
    sourceRefs:["Definition 3.4(iii) · printed p.24","Definition 3.6 · printed p.25","Remark 3.7 · printed p.25","Teaching expansion: reflection and reciprocal control"],
    lead:"底线的作用，是保证所有可能值都不会落得更低；它不必是某个方案真正达到的数值。",
    sections:[
      {id:"why-floor",title:"A floor that every element respects",zh:"共同底线的作用",summary:"下界约束所有元素，不只是说明某个元素比较小。",blocks:[
        {"type":"p","text":"设想一组生产方案的单位成本都大于两元。两元可以作为成本底线，一元也能提供较松的底线；仅凭这些信息不能说有方案恰好花两元。"},
        {"type":"p","text":"把成本集合记为 A，l 是一个对所有成员都有效的 lower bound。这里先求共同控制，随后再区分最高的底线与实际最小值。"},
        p(String.raw`当一个量可能变化时，我们常常需要保证它不会下降得太远。集合下界把这种要求精确化：同一个实数必须位于所有集合元素的左侧或与它们重合。这个底线可以很宽松，甚至远离实际元素；它的首要任务是统一控制，而不是最优估计。`),
        p(String.raw`例如 $(0,1)$ 的所有元素都大于零，所以零是一个下界；$-10$ 也同样是下界。集合中没有最左边的元素，并不妨碍存在共同底线。另一方面，集合 $(-\infty,1]$ 虽然具有最大值，却没有下界。这说明左右两侧控制彼此独立，取得某一侧的极值不能自动解决另一侧的问题。`)
      ]},
      {id:"formal",title:"Definition: lower bounds and L.B.(A)",zh:"向下封闭的候选集合",summary:"下界集合由所有通过全称检验的实数组成。",blocks:[
        callout("Definitions 3.4 and 3.6",String.raw`Let $\varnothing\ne A\subseteq\mathbb R$. A real number $l$ is a lower bound of $A$ if $l\le a$ for every $a\in A$. Define $\operatorname{L.B.}(A)=\{l\in\mathbb R:\forall a\in A,\ l\le a\}$. The set $A$ is bounded below exactly when $\operatorname{L.B.}(A)\ne\varnothing$.`),
        m(String.raw`l\in\operatorname{L.B.}(A),\quad t\le l\quad\Longrightarrow\quad t\in\operatorname{L.B.}(A).`),
        p(String.raw`候选下界一旦成立，任何更小的数也成立，因为 $t\le l\le a$。所以下界集合向下封闭。对非空 $A$，任一下界 $l$ 与任一上界 $u$ 还满足 $l\le u$：选一个实际元素 $a\in A$，放在中间就得到 $l\le a\le u$。这里非空条件提供了连接两侧的桥梁。`),
        p(String.raw`如果只写“所有元素都不小”，必须说明相对于哪个统一数。数学中的下界可以为负、为零或为正；只有下界严格为正时，才能额外保证整个集合与零保持一段共同的距离。`)
      ]},
      {id:"reflection",title:"Reflection reverses order",zh:"取负号为何交换上下界",summary:"完整证明界在反射集合下的对应。",blocks:[
        p(String.raw`定义反射集合 $-A=\{-a:a\in A\}$。在数轴上，这是把所有点关于原点翻转：右侧变左侧，大数变小数。因此控制 $A$ 左侧的数，取负之后应控制 $-A$ 右侧。证明时每次乘以负一都必须翻转不等号，不能只在公式前机械加负号。`),
        proof("Lower bounds become upper bounds under reflection",String.raw`Let $\varnothing\ne A\subseteq\mathbb R$ and $l\in\mathbb R$. Write $-A=\{-a:a\in A\}$.`,String.raw`Prove $l\in\operatorname{L.B.}(A)$ if and only if $-l\in\operatorname{U.B.}(-A)$.`,[
          {title:"Reflect an arbitrary element",body:String.raw`Assume $l\le a$ for every $a\in A$. Let $b\in-A$. By definition, $b=-a$ for some $a\in A$. Multiplication by $-1$ gives $b=-a\le-l$.`,why:"先把反射集合中的任意元素写回原集合，才能使用原来的下界条件。"},
          {title:"Complete the forward implication",body:String.raw`Since every $b\in-A$ satisfies $b\le-l$, the number $-l$ is an upper bound of $-A$.`,why:"反射后的不等式必须对所有 b 成立，才足以确认上界身份。"},
          {title:"Reflect back",body:String.raw`Conversely, suppose $-l$ is an upper bound of $-A$. For arbitrary $a\in A$, the element $-a$ belongs to $-A$, so $-a\le-l$. Multiplying by $-1$ gives $l\le a$.`,why:"第二次翻转不等号恢复原来的方向，这一步保证得到的是等价而非单向联系。"}
        ],String.raw`Therefore $l\in\operatorname{L.B.}(A)\iff-l\in\operatorname{U.B.}(-A)$. In particular, $A$ is bounded below if and only if $-A$ is bounded above.`),
        p(String.raw`这个对应不仅节省记忆，更为下确界的存在性提供方法：把下方问题反射为上方问题，使用实数的上确界公理，再反射回来。要得到的是负的上确界，而不是原集合上确界的负数；中间的集合必须也一并反射。`)
      ]},
      {id:"positive-versus-uniform",title:"Positive is not uniformly positive",zh:"每个元素为正与共同正下界",summary:"两个量词次序代表截然不同的控制强度。",blocks:[
        table(["Property","Formula","What it guarantees"],[
          ["Every element is positive",String.raw`$\forall a\in A:\ a>0$`,"元素不等于零，但可任意靠近零"],
          ["A positive uniform lower bound exists",String.raw`$\exists c>0\ \forall a\in A:\ a\ge c$`,"整个集合与零至少相隔 c"]
        ]),
        p(String.raw`第二个条件推出第一个，反方向却失败。对 $A=(0,1)$，每个元素都严格为正，但任给 $c>0$，取 $a=\min\{c/2,1/2\}$，就有 $0<a<1$ 且 $a<c$。因此没有任何正数能做共同下界。这里的零虽然不是元素，却是所有下界中最靠右的一个。`),
        callout("Fully explained counterexample",String.raw`The set $(0,1)$ satisfies $a>0$ for every element, yet no $c>0$ is a lower bound: $a=\min\{c/2,1/2\}$ is an element below $c$. This disproves the claim that a set of positive real numbers must have a positive lower bound.`,"caution"),
        p(String.raw`这个差别在除法中尤其重要。每个分母不为零，只保证每一次除法有意义；要让所有倒数由同一个常数控制，还需要所有分母一起远离零。一个是逐点合法性，一个是统一估计，不能互相替代。`)
      ]},
      {id:"reciprocal",title:"A positive floor controls reciprocals",zh:"下界怎样变成倒数的上界",summary:"教学拓展：倒数反转正数的大小。",blocks:[
        m(String.raw`a\ge c>0\quad\Longrightarrow\quad 0<\frac1a\le\frac1c.`),
        p(String.raw`这条估计必须附带正性条件。因为 $ac>0$，把 $a\ge c$ 除以 $ac$，得到 $1/c\ge1/a$。若对所有 $a\in A$ 都有同一个 $c>0$，那么 $1/c$ 就是所有倒数的共同上界。这里的控制不依赖选中哪个分母，这才是能在后续误差估计中反复使用的部分。`),
        p(String.raw`反方向也成立：若 $A\subseteq(0,\infty)$ 非空，且对所有 $a\in A$ 有 $1/a\le M$，则 $M$ 必为正，因为任一个 $1/a$ 都严格为正。乘以正数 $a$ 得 $1\le Ma$，再除以 $M>0$ 得 $a\ge1/M$。因此正数集合的倒数有上界，恰好等价于原集合有共同正下界。`),
        callout("The failed estimate on (0,1)",String.raw`For any proposed real upper bound $M$ on the reciprocals of $(0,1)$, set $a=1/(\max\{M,0\}+2)$. Then $0<a<1$, while $1/a=\max\{M,0\}+2>M$. Hence the reciprocals are unbounded above, although every individual reciprocal is a finite real number.`,"caution"),
        p(String.raw`这不是说接近零的每个表达式一定发散，而是说仅靠“分母正”无法提供所需的统一倒数界。额外的分子信息可能改变整个商的行为；下界分析先明确自己究竟控制了哪一部分。`)
      ]},
      {id:"subset-and-negation",title:"Fewer elements permit more lower bounds",zh:"包含关系和无下界的表达",summary:"沿着量词检查方向，比凭图形记忆稳妥。",blocks:[
        p(String.raw`若非空 $A\subseteq B$，则 $\operatorname{L.B.}(B)\subseteq\operatorname{L.B.}(A)$：一个数低于 $B$ 的所有元素，当然低于 $A$ 的所有元素。与上界一样，原集合越大，候选者要通过的条件越多；上下界集合在包含关系上都反向。区别只在候选者各自向哪一侧封闭。`),
        m(String.raw`\operatorname{L.B.}(A)=\varnothing\quad\Longleftrightarrow\quad\forall l\in\mathbb R\ \exists a\in A:\ a<l.`),
        p(String.raw`例如 $A=(-\infty,1]$，任给候选 $l$，取 $a=\min\{l-1,1\}$，便同时满足 $a\in A$ 与 $a<l$。写“没有下界”时不能只说存在负数，也不能只说存在特别小的某个数。一个很小但固定的数仍可能被更小的数做下界；必须能击败任意候选。`)
      ]},
      {id:"lower-versus-min",title:"A lower bound may be outside the set",zh:"下界与最小值之间的成员条件",summary:"最小值是一个实际取得的下界。",blocks:[
        p(String.raw`若 $l\in A$ 且 $l\le a$ 对所有 $a\in A$ 成立，$l$ 就是最小值。其唯一性来自反对称性：若 $l$ 与 $k$ 都满足条件，互相代入得到 $l\le k$ 和 $k\le l$。因此 Remark 3.7 给出 $A\cap\operatorname{L.B.}(A)$ 只能为空集或含有唯一最小值的单点集。`),
        table(["Set","All lower bounds","Minimum"],[
          [String.raw`$(0,1)$`,String.raw`$(-\infty,0]$`,"Does not exist"],
          [String.raw`$[0,1)$`,String.raw`$(-\infty,0]$`,"0"],
          [String.raw`$\{2,5\}$`,String.raw`$(-\infty,2]$`,"2"]
        ]),
        p(String.raw`前两行有相同的全部下界，但最小值存在性不同。由此可以看出，下界回答“整个集合不能低过哪里”，成员条件回答“这个边缘有没有真正出现”。后面的下确界先解决最优边缘，最小值再添加实际出现的要求。`)
      ]},
      {id:"higher",title:"Lower bounds as stability information",zh:"底线估计的更高视角",summary:"下界能够防止退化，但需要看清所控制的对象。",blocks:[
        p(String.raw`在分析中，一个正下界常常承担防止退化的作用：分母不至于趋近零，距离不至于缩到零，某个量不会无限变小。这比仅知道一个量有有限值更有力。不过下界本身不提供上界，例如 $[1,\infty)$ 有良好的正下界，而元素仍可任意大。`),
        p(String.raw`把下界问题与上界问题通过反射联系起来，是有序结构的一种对偶思考。它并不意味着所有公式只换几个符号就行；必须追踪集合变成了什么、量词有没有保留、乘负数时方向如何变化。这样的逐项核查会在下确界证明与负倍数估计中继续发挥作用。`)
      ]}
    ],
    takeaways:["下界是对所有元素共同有效的底线，下界集合向下封闭。","l 是 A 的下界，当且仅当 −l 是 −A 的上界。","每个元素为正不保证存在统一的正下界。","对于非空正数集合，倒数有上界等价于原集合有正的共同下界。"],
    connections:[{id:"upper-bound",reason:"反射把下界问题精确变为上界问题。"},{id:"infimum",reason:"下确界是在所有下界中选最大的一个。"},{id:"function-algebra",reason:"商的定义与统一倒数估计需要分开处理。"},{id:"quantifiers",reason:"逐点正性与统一正下界的差别属于量词层面。"}]
  },
  {
  "id": "supremum",
  "minutes": 40,
  "sourcePages": [
    25,
    27
  ],
  "sourceRefs": [
    "Definition 3.5(i) · printed p.25",
    "Definition 3.6 · printed p.25",
    "Axiom of Completeness · printed p.26",
    "Supremum characterisation, Consequences (i) · printed p.27",
    "Teaching expansion: uniqueness and diagnostic counterexamples"
  ],
  "lead": "明知售价有一道上限，却找不到一个最优售价：每个能成交的价格，都还可以再提高。上确界描述的正是这种没有最佳成员的精确边缘。",
  "sections": [
    {
      "id": "start-here",
      "title": "A price ceiling without a best price",
      "zh": "每个方案都能再改进，边界却仍然存在",
      "summary": "区分最高可成交价格，与所有可成交价格的最紧上界。",
      "blocks": [
        {
          "type": "p",
          "text": "设想一个连续价格模型：买家只在价格严格低于100元时购买，等于或高于100元就不买；卖家希望在成交的前提下收入尽量高。99元能成交，99.5元也能，99.99元也能。究竟哪一个才是最优售价？"
        },
        {
          "type": "p",
          "text": "任取一个合法价格 p，都可以取它与100的中点 q。q仍低于100，仍能成交，而且比p带来更高收入。因此不是暂时没找到最好价格，而是这份规则下根本没有最大合法价格。"
        },
        {
          "type": "math",
          "tex": "0<p<100\\quad\\Longrightarrow\\quad p<\\frac{p+100}{2}<100."
        },
        {
          "type": "p",
          "text": "100本身不能成交，却压住了所有可成交价格；任何低于100的数又都压不住全部价格。这两件事共同刻画100作为上确界。此处允许价格取任意实数、忽略分币，专门研究“有边界却取不到”的结构。"
        },
        {
          "type": "p",
          "text": "以100元为一个单位，把价格写成 a=p/100，可行集合就变成 A=(0,1)。下面图中的1是归一化后的价格边界。a∈A表示可选价格，a≤u表示上界u压住这个价格。"
        },
        {
          "type": "visual",
          "kind": "supremum"
        }
      ]
    },
    {
      "id": "definition",
      "title": "Definition: the least upper bound",
      "zh": "两层全称条件各自负责什么",
      "summary": "一层比较原集合元素，一层比较所有上界。",
      "blocks": [
        {
          "type": "callout",
          "title": "Definition 3.5(i)",
          "text": "Let $\\varnothing\\ne A\\subseteq\\mathbb R$. A real number $s$ is the supremum of $A$, written $s=\\sup A$, if (1) $a\\le s$ for every $a\\in A$, and (2) $s\\le u$ for every upper bound $u$ of $A$.",
          "tone": "insight"
        },
        {
          "type": "math",
          "tex": "s\\in\\operatorname{U.B.}(A)\\quad\\text{and}\\quad\\forall u\\in\\operatorname{U.B.}(A),\\ s\\le u."
        },
        {
          "type": "p",
          "text": "第一条把 $s$ 放进上界集合，第二条让它成为该集合的最小元素。注意比较对象发生了层级变化：不是只拿 $s$ 与 $A$ 中的数比，还要拿它与所有可行边界比。写“$s$ 是最小的”却不注明在哪个集合中最小，会遮住这个核心结构。"
        },
        {
          "type": "p",
          "text": "等价地，第一条保证没有元素跑到 $s$ 右边；第二条保证任何 $b<s$ 都不再是上界。因此证明最小性时，可任选 $b<s$ 并构造某个 $a\\in A$ 满足 $a>b$。这往往比直接面对所有上界更易操作。"
        },
        {
          "type": "p",
          "text": "回到交易模型：若只证明100是上界，200也满足这条要求；要排除多余空间，必须再证明每个低于100的候选都会被某个可成交价格超过。定义中的第二层比较负责这份“不能更低”。"
        }
      ]
    },
    {
      "id": "interval-proof",
      "title": "Find a legal witness, then prove leastness",
      "zh": "先尝试，再修正构造，最后验证",
      "summary": "目标是对每个 b<1，找到属于(0,1)且超过 b 的元素。",
      "blocks": [
        {
          "type": "p",
          "text": "先试 a=(b+1)/2：它总超过 b，却可能不在集合内。把 b 取为−3，观察遗漏了哪个要求。"
        },
        {
          "type": "visual",
          "kind": "sup-witness"
        },
        {
          "type": "p",
          "text": "修正分两步：c=max{b,0} 保证 c≥0 且 c≥b；再取 a=(c+1)/2，保证0<a<1且a>c≥b。max 处理合法范围，中点处理严格超过。"
        },
        {
          "type": "proof",
          "title": "The supremum of (0,1)",
          "given": "Let $A=(0,1)$.",
          "goal": "Prove $\\sup A=1$.",
          "steps": [
            {
              "title": "Verify the proposed upper bound",
              "body": "For every $a\\in A$, we have $a<1$, hence $a\\le1$. Therefore $1\\in\\operatorname{U.B.}(A)$.",
              "why": "先完成定义第一条，不能仅靠后来逼近 1 的构造来代替全局控制。"
            },
            {
              "title": "Construct a witness against every smaller candidate",
              "body": "Let $b<1$ be arbitrary. Put $c=\\max\\{b,0\\}$ and $a=(c+1)/2$. Since $0\\le c<1$, we obtain $0<a<1$, so $a\\in A$.",
              "why": "最大值修正保证 b 无论多负，构造出的见证都留在 (0,1) 内。"
            },
            {
              "title": "Show that the candidate fails",
              "body": "Because $c<1$, we have $c<(c+1)/2=a$. Since $b\\le c$, it follows that $b<a$. Thus $b$ is not an upper bound of $A$.",
              "why": "要否定一个候选上界，只需找到一个严格超过它的集合元素。"
            },
            {
              "title": "Convert failure into leastness",
              "body": "Every real number smaller than $1$ fails to be an upper bound. Consequently, any upper bound $u$ must satisfy $1\\le u$. Combined with the first step, this proves that $1$ is the least upper bound.",
              "why": "把排除所有更小者重新翻译为定义要求的对所有上界的比较。"
            }
          ],
          "conclusion": "Therefore $\\sup(0,1)=1$, although $1\\notin(0,1)$."
        }
      ]
    },
    {
      "id": "uniqueness",
      "title": "Uniqueness comes from order",
      "zh": "为什么不会有两个上确界",
      "summary": "存在需要完备性，唯一性只需要定义与反对称性。",
      "blocks": [
        {
          "type": "p",
          "text": "假设 $s$ 与 $t$ 都是 $A$ 的上确界。由于 $t$ 是上界，而 $s$ 不大于任何上界，得到 $s\\le t$。交换角色同理得到 $t\\le s$。实数次序的反对称性立即给出 $s=t$。这里没有诉诸图形，也不需要知道具体数值。"
        },
        {
          "type": "math",
          "tex": "s=\\sup A,\\ t=\\sup A\\quad\\Longrightarrow\\quad s\\le t\\text{ and }t\\le s\\quad\\Longrightarrow\\quad s=t."
        },
        {
          "type": "p",
          "text": "这个论证说明“如果存在，便唯一”，但没有证明一定存在。实数完备性额外保证：当 $A\\subseteq\\mathbb R$ 非空且有上界时，实数上确界存在。把唯一性与存在性拆开，是理解公理究竟增加了什么的重要一步；在有理数中，同样的唯一性证明仍成立，但某些非空有界集合却没有有理数上确界。"
        }
      ]
    },
    {
      "id": "epsilon",
      "title": "Every band below the supremum is reached",
      "zh": "任意逼近与最小上界为何等价",
      "summary": "上界保证不越界，ε 条件保证没有空隙。",
      "blocks": [
        {
          "type": "math",
          "tex": "s=\\sup A\\quad\\Longleftrightarrow\\quad\\left[\\forall a\\in A,\\ a\\le s\\right]\\ \\land\\ \\left[\\forall\\varepsilon>0\\ \\exists a\\in A:\\ s-\\varepsilon<a\\le s\\right]."
        },
        {
          "type": "p",
          "text": "右侧第一项是全局保证：整个集合都在 $s$ 左侧。第二项是局部逼近：无论指定多窄的左侧带状区间 $(s-\\varepsilon,s]$，其中总能找到集合元素。元素可以随着 $\\varepsilon$ 改变，也可以恰好等于 $s$；这个条件并没有要求严格小于 $s$。"
        },
        {
          "type": "proof",
          "title": "The epsilon characterisation",
          "given": "Let $\\varnothing\\ne A\\subseteq\\mathbb R$ and $s\\in\\mathbb R$.",
          "goal": "Prove that $s=\\sup A$ exactly when $s$ is an upper bound and every $\\varepsilon>0$ admits $a\\in A$ with $s-\\varepsilon<a\\le s$.",
          "steps": [
            {
              "title": "Start from leastness",
              "body": "Suppose $s=\\sup A$. It is an upper bound by definition. Given $\\varepsilon>0$, the number $s-\\varepsilon<s$ cannot be an upper bound, so there exists $a\\in A$ with $s-\\varepsilon<a$. The upper-bound condition also gives $a\\le s$.",
              "why": "比最小上界更小的数必然失败；失败所提供的见证就是需要的逼近元素。"
            },
            {
              "title": "Turn a hypothetical smaller bound into an epsilon",
              "body": "Conversely, assume both stated conditions. Let $u$ be an upper bound of $A$. If $u<s$, choose $\\varepsilon=s-u>0$. Then some $a\\in A$ satisfies $u=s-\\varepsilon<a\\le s$.",
              "why": "把假设中的正差 s−u 精确用作 epsilon，使逼近条件刚好越过候选 u。"
            },
            {
              "title": "Exclude the smaller bound",
              "body": "The inequality $a>u$ contradicts that $u$ is an upper bound. Therefore every upper bound satisfies $s\\le u$. Since $s$ itself is an upper bound, it is the least one.",
              "why": "矛盾只排除小于 s 的上界；加上原先保留的上界条件，定义才完整。"
            }
          ],
          "conclusion": "The two conditions together are equivalent to $s=\\sup A$."
        }
      ]
    },
    {
      "id": "counterexamples",
      "title": "Test the two conditions separately",
      "zh": "每个条件究竟防止哪种错误",
      "summary": "保留一个条件，检查另一个遗漏会发生什么。",
      "blocks": [
        {
          "type": "callout",
          "title": "Counterexample: the whole epsilon band is not enough",
          "text": "Let $A=(0,1)$ and $s=1/2$. For every $\\varepsilon>0$, choose the same $a=1/2\\in A$. Then $s-\\varepsilon<a\\le s$ holds. Nevertheless $s$ is not an upper bound, since $3/4\\in A$ and $3/4>s$. Thus even the full band condition does not replace the global upper-bound condition.",
          "tone": "caution"
        },
        {
          "type": "p",
          "text": "这个反例比只满足左侧不等式更有针对性：它连 $a\\le s$ 都满足，却仍然不是上确界。原因是存在量词只要求找出一个合适元素，并没有检查其他元素。全局上界条件的全称量词，不能从一个局部存在见证中推出来。"
        },
        {
          "type": "callout",
          "title": "Counterexample: an upper bound need not be least",
          "text": "For $A=(0,1)$, the number $2$ is an upper bound. Taking $\\varepsilon=1/2$, the band $(2-\\varepsilon,2]=(3/2,2]$ contains no element of $A$. Hence $2$ fails the approximation condition and is not the supremum.",
          "tone": "caution"
        },
        {
          "type": "p",
          "text": "两个反例的失败原因不同：$1/2$ 的天花板太低，仍有元素越界；$2$ 的天花板太高，下方留有一整段空隙。上确界同时排除这两种错误，才能精确锁定边缘。"
        },
        {
          "type": "pause",
          "question": "如果 A 只有一个元素0，上确界存在吗？“任意逼近”是否要求有无穷多个不同元素？",
          "answer": "sup{0}=0。它是上界；任何 b<0 都被元素0超过。对每个 ε>0，同一个元素 a=0 都满足 −ε<a≤0。因此逼近可以选到边界本身，不要求不同误差对应不同元素，也不要求集合无限。"
        }
      ]
    },
    {
      "id": "existence-boundaries",
      "title": "Existence, attainment, and ambient space",
      "zh": "有限上确界何时得到保证",
      "summary": "非空、有上界、实数环境缺一不可。",
      "blocks": [
        {
          "type": "p",
          "text": "实数完备性只需上方有界，不要求两侧都有界。例如 $(-\\infty,1)$ 没有下界，却有上确界 $1$。若集合无上界，例如 $\\mathbb R$，便不可能有实数上确界，因为上确界首先必须是一个实数上界。符号 $+\\infty$ 可在扩充实数约定中使用，但不是本定义中的实数。"
        },
        {
          "type": "p",
          "text": "集合非空且有上界，保证的是实数上确界存在，不保证它属于原集合。属于时才称最大值。对于空集，若采用全称命题的常见拓展，则所有实数都是上界，而所有实数组成的集合没有最小元，因此空集没有实数上确界。这个空集说明属于约定拓展，不应拿来悄悄删除讲义的非空条件。"
        },
        {
          "type": "p",
          "text": "环境数系同样重要。有理数集可以出现有界却缺少有理数上确界的情形；这不是最小上界定义失效，而是存在性保证失效。定义说明什么对象算上确界，完备性说明哪些集合一定拥有这样的对象，两者职责不同。"
        }
      ]
    },
    {
      "id": "explain-without-the-interval",
      "title": "Explain the boundary for a different set",
      "zh": "换成离散集合，再解释两项条件",
      "summary": "用 A={1−1/n:n∈ℕ} 检验理解，不依赖整段开区间的图形。",
      "blocks": [
        {
          "type": "pause",
          "question": "A={1−1/n:n∈ℕ} 的上确界为什么是1？1是不是最大值？",
          "answer": "每项都小于1，所以1是上界。任取 b<1，由阿基米德性质选 n>1/(1−b)，得到 1−1/n>b，故任何更低候选都失败。每一项都不等于1，因此1不是最大值。这里的 n 随候选 b 改变。"
        },
        {
          "type": "p",
          "text": "若把交易规则改成“价格不超过100就买”，100便从集合外的边界变成集合内的最大值；上确界仍是100。只改一个端点是否允许，边界不变，最优方案的存在性却改变了。"
        }
      ]
    }
  ],
  "takeaways": [
    "没有最大可行方案，不代表没有精确的最优边界；上确界需要同时验证上界与最紧性。",
    "任意逼近是最小性的可操作表达，必须与上界条件一起使用。"
  ],
  "connections": [
    {
      "id": "upper-bound",
      "reason": "上确界是上界集合的最小元素。"
    },
    {
      "id": "approximation",
      "reason": "任意小左侧带都含有元素是最小性的可操作表达。"
    },
    {
      "id": "completeness",
      "reason": "完备性保证满足条件的集合真的有上确界。"
    },
    {
      "id": "rational-gap",
      "reason": "更换环境数系会改变确界存在性。"
    },
    {
      "id": "maximum-minimum",
      "reason": "上确界属于原集合时才是最大值。"
    }
  ]
},
  {
    id:"infimum",minutes:30,sourcePages:[25,27],
    sourceRefs:["Definition 3.5(ii) · printed p.25","Definition 3.6 · printed p.25","Exercise 3.10 · printed p.26","Supremum characterisation, Consequences (i) · printed p.27","Teaching expansion: reflection proof and infimum approximation"],
    lead:"寻找最低成本时，可能不断接近一条底线，却永远没有哪个方案恰好达到它。下确界保留了这条精确边界。",
    sections:[
      {id:"why-best-floor",title:"Raise the floor until no further rise is possible",zh:"为什么还需要最优的下界",summary:"下界很多，下确界记录集合的精确左侧边缘。",blocks:[
        {"type":"p","text":"设想所有允许成本恰好组成开区间 (2,5)。可以把成本压到 2.1、2.01 等，却不能选到 2；将底线抬到任何大于 2 的位置，又都会漏掉某些允许方案。"},
        {"type":"p","text":"A 是允许成本集合，i 是共同下界。infimum 还要求任何更高的候选都不再是下界；是否存在成本等于 i 的方案，要另查 minimum。"},
        p(String.raw`对于 $(2,5)$，数 $0$、$1$ 与 $2$ 都是下界。它们都提供正确的底线，但只有 $2$ 紧贴集合的左侧边缘。若试图把底线抬到任何大于 $2$ 的位置，便会有集合元素落到它下面。下确界正是用精确的次序条件描述这种“已经抬到最高”的状态。`),
        p(String.raw`这个边缘不必是实际元素。$(2,5)$ 的元素可以无限靠近 $2$，却没有任何一个恰好等于 $2$。因此最小值可能不存在，而对非空且有下界的实数集合，下确界仍然存在。它保留的是整个集合的位置结构，而不是强行选出一个最小成员。`)
      ]},
      {id:"definition",title:"Definition: the greatest lower bound",zh:"两条条件确定最大的下界",summary:"“是下界”与“最大”必须同时验证。",blocks:[
        callout("Definition 3.5(ii)",String.raw`Let $\varnothing\ne A\subseteq\mathbb R$. A real number $i$ is the infimum of $A$, written $i=\inf A$, if (1) $i\le a$ for every $a\in A$, and (2) $l\le i$ for every lower bound $l$ of $A$.`),
        m(String.raw`i\in\operatorname{L.B.}(A)\quad\text{and}\quad\forall l\in\operatorname{L.B.}(A),\ l\le i.`),
        p(String.raw`第一条防止候选太高而超过某些元素；第二条防止候选太低而留出可以继续抬高的空间。最大是指在下界集合中最大，不是原集合中最大。若一个数高于所有下界，却本身不是下界，它就不符合定义。例如 $10$ 高于 $(2,5)$ 的所有下界，但完全不能充当它的下确界。`),
        p(String.raw`与上确界同样，唯一性来自两次比较：若 $i,j$ 都是最大的下界，则 $i\le j$ 与 $j\le i$ 同时成立，故 $i=j$。这证明最多只有一个答案。要证明一定有答案，需要把存在性与上确界完备性联系起来。`)
      ]},
      {id:"reflect-existence",title:"Constructing the infimum from the supremum",zh:"完整追踪反射中的符号",summary:"不用额外的公理，就能得到下确界存在性。",blocks:[
        p(String.raw`设 $A$ 非空且有下界。把元素全部取负，得到 $-A=\{-a:a\in A\}$。原来的下界取负后成为上界，因而 $-A$ 满足实数上确界公理。关键不是直接对 $A$ 取上确界，而是先反射整个集合，构造 $s=\sup(-A)$，再反射这个边界。`),
        proof("Existence of the infimum by reflection",String.raw`Let $\varnothing\ne A\subseteq\mathbb R$ have a lower bound $l_0$.`,String.raw`Construct a real infimum of $A$ and prove $\inf A=-\sup(-A)$.`,[
          {title:"Construct a nonempty set bounded above",body:String.raw`Set $B=-A$. Since $A\ne\varnothing$, also $B\ne\varnothing$. For $b=-a\in B$, the inequality $l_0\le a$ gives $b=-a\le-l_0$. Thus $-l_0$ is an upper bound of $B$. By completeness, $s=\sup B\in\mathbb R$ exists. Define $i=-s$.`,why:"先逐项验证非空与有上界，才能调用完备性；候选 i 的构造由反射方向决定。"},
          {title:"Show that the candidate is a lower bound",body:String.raw`For any $a\in A$, we have $-a\in B$, hence $-a\le s$. Multiplying by $-1$ reverses the inequality and gives $i=-s\le a$. Therefore $i$ is a lower bound of $A$.`,why:"上确界的上界性质经过反射，正好给出候选下确界的第一条条件。"},
          {title:"Compare with every other lower bound",body:String.raw`Let $l$ be any lower bound of $A$. For every $a\in A$, $l\le a$ implies $-a\le-l$, so $-l$ is an upper bound of $B$. Since $s$ is its least upper bound, $s\le-l$. Multiplying by $-1$ gives $l\le-s=i$.`,why:"任意其他下界也要反射成上界；先用最小性比较，再反射，才得到正确的最大性方向。"},
          {title:"Apply the definition",body:String.raw`The number $i$ is a lower bound of $A$, and every lower bound $l$ satisfies $l\le i$. Therefore $i=\inf A$.`,why:"最后明确两条定义条件都已完成，避免把一个普通下界误称下确界。"}
        ],String.raw`Every nonempty real set bounded below has a real infimum, and $\inf A=-\sup(-A)$.`)
      ]},
      {id:"sign-diagnostic",title:"Reflect the set before reflecting the answer",zh:"一个负号不能替代整个反射过程",summary:"用不对称区间检查容易记错的公式。",blocks:[
        callout("Fully explained counterexample to a false formula",String.raw`Take $A=(2,5)$. Then $\inf A=2$ and $\sup A=5$, so the formula $\inf A=-\sup A$ would incorrectly give $2=-5$. The correct reflected set is $-A=(-5,-2)$; its supremum is $-2$, and therefore $-\sup(-A)=2$.`,"caution"),
        p(String.raw`这个反例没有对称中心在零，因而能立即暴露漏掉集合反射的错误。反射区间时端点顺序也要翻转：若 $2<a<5$，取负得到 $-5<-a<-2$，所以结果是 $(-5,-2)$，不是 $(-2,-5)$。式子正确与否应从元素不等式推出，不应只靠视觉记忆。`),
        m(String.raw`\inf A=-\sup(-A),\qquad \sup A=-\inf(-A)`),
        p(String.raw`两条式子在相应有限确界存在时适用。第一条只要求 $A$ 非空且有下界，第二条只要求 $A$ 非空且有上界。不必为了使用第一条额外要求 $A$ 有上界；反射已经把所需的单侧控制转到正确方向。`)
      ]},
      {id:"epsilon-right",title:"Approaching the infimum from the right",zh:"下确界的任意逼近带",summary:"反射上确界逼近式，得到右侧的窄带。",blocks:[
        m(String.raw`i=\inf A\quad\Longleftrightarrow\quad\left[\forall a\in A,\ i\le a\right]\ \land\ \left[\forall\varepsilon>0\ \exists a\in A:\ i\le a<i+\varepsilon\right].`),
        p(String.raw`如果 $i$ 是最大的下界，那么任意 $i+\varepsilon$ 都太高，不能再是下界。它失败就意味着存在某个 $a\in A$ 满足 $a<i+\varepsilon$；再结合 $i$ 的全局下界性质，得到 $i\le a<i+\varepsilon$。这解释了为什么严格不等号在右边，而左边允许等号。`),
        p(String.raw`反向也可以完整检查：假定 $i$ 是下界且每个正 $\varepsilon$ 都有上述见证。任取其他下界 $l$，若 $l>i$，选择 $\varepsilon=l-i>0$，便有 $a\in A$ 满足 $a<i+\varepsilon=l$，与 $l\le a$ 矛盾。因此所有下界都满足 $l\le i$，所以 $i$ 是最大的下界。`),
        p(String.raw`也可直接反射上确界的公式：从 $s-\varepsilon<b\le s$ 与 $b=-a$、$i=-s$，取负得到 $i\le a<i+\varepsilon$。无论采用哪条路线，全局下界条件都不能省略。存在一个落入每个窄带的元素，并不能保证集合其余元素都在候选值右侧。`)
      ]},
      {id:"worked-positive",title:"A positive set can have infimum zero",zh:"逼近边缘不等于包含边缘",summary:"用 (0,1) 明确计算下确界并判断是否取得。",blocks:[
        p(String.raw`对于 $A=(0,1)$，零是下界，因为所有元素严格大于零。若想证明零是最大的下界，就取任意 $l>0$，令 $a=\min\{l,1\}/2$。此时 $0<a\le1/2<1$，而 $a<l$：若 $l\le1$，则 $a=l/2<l$；若 $l>1$，则 $a=1/2<l$。因此任何正候选都不是下界，故 $\inf A=0$。`),
        p(String.raw`虽然下确界是零，集合内仍然没有零，所以没有最小值。这同时说明“所有元素都严格为正”不能推出“下确界严格为正”。若确实需要正下确界，就必须额外证明存在某个共同正下界，例如 $A\subseteq[c,\infty)$ 且 $c>0$；这时最大下界自然满足 $\inf A\ge c>0$。`),
        table(["Set","Infimum","Is the infimum attained?"],[
          [String.raw`$(0,1)$`,"0","No"],
          [String.raw`$[0,1)$`,"0","Yes"],
          [String.raw`$[2,\infty)$`,"2","Yes, despite no upper bound"]
        ])
      ]},
      {id:"domain-limits",title:"What the existence theorem does and does not say",zh:"实数、非空、单侧有界的精确范围",summary:"不能把无穷符号当成讲义中的实数答案。",blocks:[
        p(String.raw`上面的构造只保证非空且有下界的实数集合具有实数下确界。对无下界集合，任何实数候选都会被某个元素突破，所以不可能先满足下界条件。若写 $\inf\mathbb R=-\infty$，那是在扩充实数的约定下说话，并非得到一个普通实数下确界。`),
        callout("Convention extension: the empty set",String.raw`If lower bounds are defined for the empty set by the same universal formula, then $\operatorname{L.B.}(\varnothing)=\mathbb R$. Since every real candidate $l$ has a larger real number $l+1$, this set has no greatest element. Thus the empty set has no real infimum under that extension.`),
        p(String.raw`此外，下确界存在不意味着最小元素存在，也不意味着集合有上界，更不意味着集合有限。把这些附加要求不加区分地塞进定理，会掩盖真正所需的最少前提。对每个应用，先核对非空与下方控制，再判断是否还需要取得性。`)
      ]},
      {id:"order-comparison",title:"Infima reverse the direction of inclusion",zh:"集合扩大时左边缘可能下降",summary:"教学拓展：与上确界比较方向形成清晰对应。",blocks:[
        p(String.raw`若非空 $A\subseteq B$ 且 $B$ 有下界，则 $\inf B$ 也是 $A$ 的下界，因此 $\inf B\le\inf A$。原集合扩大，可能增加更小元素，最优底线于是只能下降或保持。与之相对，在上方有界条件下，$\sup A\le\sup B$。两者共同描述集合扩大时左右边缘向外移动。`),
        p(String.raw`反射方法展现了数学中一种有用的工作方式：建立精确的结构对应，然后把已经证明的结论传过去。它不只是减少重复证明；更能解释为何下确界的存在性与上确界完备性具有同样的力量。日后面对负倍数、反向不等式或单调递减变换，先检查这种顺序反转，就能避免大量符号错误。`)
      ]}
    ],
    takeaways:["下确界是最大的下界，不要求属于原集合。","对非空且有下界的实数集合，inf A = −sup(−A)。","反射集合、比较上界、再反射数值，三个步骤都不可漏。","下确界的右侧任意窄带都有集合元素，同时必须保留全局下界条件。"],
    connections:[{id:"lower-bound",reason:"下确界从全部下界中选出最大的一个。"},{id:"supremum",reason:"反射集合的上确界构造原集合的下确界。"},{id:"completeness",reason:"下确界存在性由上确界公理推出。"},{id:"maximum-minimum",reason:"下确界取得时才得到最小值。"}]
  },
  {
    id:"maximum-minimum",minutes:32,sourcePages:[25,26],
    sourceRefs:["Definition 3.5 · printed p.25","Remark 3.7 · printed p.25","Example 3.8 · printed p.26","Teaching expansion: finite-set extrema and attainment"],
    lead:"一个最优数值只有真正被允许方案实现，才是最大值或最小值。“任意接近”还没有完成这件事。",
    sections:[
      {id:"why-attainment",title:"A best value must actually occur",zh:"最优边缘与实际赢家是两种信息",summary:"最大值的关键额外条件是属于原集合。",blocks:[
        {"type":"p","text":"设想允许的完成率是 [0,1)。再接近百分之百也能继续改善，百分之百却始终不被允许。若把它加入允许范围，最大值才在这个例子中出现。"},
        {"type":"p","text":"极值必须同时满足两件事：属于集合，并且不小于或不大于其他所有成员。确界只刻画边界，成员资格决定最优值是否 attained。"},
        p(String.raw`若允许的数是 $(0,1)$，我们可以选择 $0.9$，再选择 $0.99$，继续改进，却永远不能选到 $1$。上确界告诉我们最优边缘在哪里，但当问题要求“给出一个允许的最好选择”时，这还不够。最大值负责保证边缘本身就是可选择对象；最小值在左侧承担同样职责。`),
        p(String.raw`因此，“数值上可以无限接近”和“某次真正达到”必须分开。即使允许任意精度，仍然可能没有一个选择同时达到精确边缘。优化、函数极值与存在性证明经常都卡在这一步：得到了最优值的界，还需要证明这个界能由原集合中的元素实现。`)
      ]},
      {id:"definition",title:"Definitions: maximum and minimum",zh:"两个条件一起定义极值",summary:"成员资格与全局比较缺一不可。",blocks:[
        callout("Definitions consistent with Definition 3.5",String.raw`Let $\varnothing\ne A\subseteq\mathbb R$. A real number $M$ is the maximum of $A$ if $M\in A$ and $a\le M$ for every $a\in A$. A real number $m$ is the minimum of $A$ if $m\in A$ and $m\le a$ for every $a\in A$. Write $M=\max A$ and $m=\min A$.`),
        m(String.raw`\max A\in A\cap\operatorname{U.B.}(A),\qquad \min A\in A\cap\operatorname{L.B.}(A)\quad\text{when they exist}.`),
        p(String.raw`最大值不是任何上界，也不是任何很大的成员。前者可能不属于集合，后者可能仍被其他成员超过。只有同时满足两项条件，才完成定义。最小值同理。最大值存在时唯一：若 $M,N$ 都是最大值，利用成员资格互相代入得到 $M\le N$ 与 $N\le M$，所以二者相等。`),
        p(String.raw`这里的比较是对整个集合全称进行的。若只与某个邻域内的元素比较，就进入后面函数局部极值的不同概念。本节的最大、最小始终是全局次序概念，不应与图形上一个局部高点或低点混用。`)
      ]},
      {id:"relation-sup",title:"Attained suprema are exactly maxima",zh:"证明极值与确界的精确联系",summary:"Remark 3.7 的交集描述解释了为何最多只有一个。",blocks:[
        proof("Maximum equals an attained supremum",String.raw`Let $\varnothing\ne A\subseteq\mathbb R$ and $M\in\mathbb R$.`,String.raw`Prove that $M=\max A$ if and only if $M=\sup A$ and $M\in A$.`,[
          {title:"Start from an actual maximum",body:String.raw`Suppose $M=\max A$. Then $M\in A$, and every $a\in A$ satisfies $a\le M$, so $M$ is an upper bound.`,why:"最大值的两个条件分别提供成员资格与上界身份。"},
          {title:"Compare with every other upper bound",body:String.raw`Let $u$ be any upper bound of $A$. Since $M\in A$, the upper-bound property applied to this particular element gives $M\le u$. Hence $M$ is the least upper bound, so $M=\sup A$.`,why:"最小上界性正是借助 M 属于 A 得到；若没有成员条件，这一步就不能用。"},
          {title:"Recover the maximum from attainment",body:String.raw`Conversely, suppose $M=\sup A$ and $M\in A$. Since every supremum is an upper bound, every $a\in A$ satisfies $a\le M$. Together with $M\in A$, this is exactly the definition of a maximum.`,why:"从确界到最大值只差取得性；一旦加入成员条件，定义立即完整。"}
        ],String.raw`Therefore $\max A$ exists exactly when the real supremum exists and belongs to $A$. Likewise, $\min A$ exists exactly when the real infimum exists and belongs to $A$.`),
        p(String.raw`下确界与最小值的对应可同样逐步检查：若 $m$ 是最小值，它是下界；任何其他下界 $l$ 对元素 $m\in A$ 都满足 $l\le m$，故 $m$ 是最大下界。反过来，属于 $A$ 的下确界已经是一个实际的下界，于是就是最小值。`),
        m(String.raw`A\cap\operatorname{U.B.}(A)=\varnothing\ \text{or}\ \{\max A\},\qquad A\cap\operatorname{L.B.}(A)=\varnothing\ \text{or}\ \{\min A\}.`)
      ]},
      {id:"open-counterexample",title:"Boundedness does not guarantee a winner",zh:"开区间为何两端都不能取得",summary:"完整反例通过改进任意候选来排除极值。",blocks:[
        callout("Fully explained counterexample: (0,1)",String.raw`The nonempty set $A=(0,1)$ is bounded because $A\subseteq[0,1]$. For every candidate $a\in A$, define $b=(a+1)/2$ and $c=a/2$. Then $0<c<a<b<1$, so $b,c\in A$. Thus $a$ is neither a maximum nor a minimum. Since this works for every candidate, $A$ has neither extremum, despite having $\sup A=1$ and $\inf A=0$.`,"caution"),
        p(String.raw`反例必须排除所有可能的集合成员，而不只是指出端点不在集合里。单说 $1\notin A$，若尚未证明它是上确界，就还没有排除别的成员成为最大值。中点构造直接击败任意 $a$，因此独立、完整而且可复用。`),
        p(String.raw`这个例子同时满足非空、两侧有界、实数环境三个条件，所以不能靠补上这些前提修复“有界必有最大最小值”的错误命题。失败的准确位置是取得性：最优边界存在，但没有被包含。理解反例的作用，关键是确认它保留了哪些前提，违反了哪一个结论。`)
      ]},
      {id:"finite-proof",title:"Finite nonempty sets do have extrema",zh:"有限比较为何一定能结束",summary:"教学拓展：通过归纳构造实际的最大与最小成员。",blocks:[
        p(String.raw`有限集合与无限集合的差别不是元素是否很大，而是逐项比较能否在有限步内完成。对有限个实数，保留当前最大者与最小者，再与下一个数比较，最终留下的候选仍来自原集合。这个成员资格不会在有限比较中丢失。`),
        proof("Extrema of a nonempty finite real set",String.raw`Let $A=\{a_1,\ldots,a_n\}\subseteq\mathbb R$ with $n\ge1$.`,String.raw`Construct elements of $A$ that are respectively at least and at most every element of $A$.`,[
          {title:"Initialize the candidates",body:String.raw`Set $M_1=m_1=a_1$. Both candidates belong to $\{a_1\}$, and $m_1\le a_1\le M_1$.`,why:"从一个真实元素开始，避免引入不属于集合的假想初始最大值或最小值。"},
          {title:"Construct the next pair",body:String.raw`For $1\le k<n$, define $M_{k+1}=\max\{M_k,a_{k+1}\}$ and $m_{k+1}=\min\{m_k,a_{k+1}\}$. The total order ensures each is one of the two compared numbers.`,why:"两个实数可比较，所以每一步选中的仍是此前元素或新元素，成员资格得到保留。"},
          {title:"Verify the induction step",body:String.raw`Suppose $m_k\le a_j\le M_k$ for $1\le j\le k$. Then $m_{k+1}\le m_k\le a_j\le M_k\le M_{k+1}$ for those indices. By construction, also $m_{k+1}\le a_{k+1}\le M_{k+1}$. Both new candidates belong to $\{a_1,\ldots,a_{k+1}\}$.`,why:"归纳不变量既包含控制全部已读元素，也包含候选确实已出现，两部分都要传递。"},
          {title:"Finish at the final index",body:String.raw`After the finite number of steps, $M_n,m_n\in A$ and $m_n\le a_j\le M_n$ for every $1\le j\le n$. Hence $M_n=\max A$ and $m_n=\min A$.`,why:"有限性保证存在最后一步 n；对无限枚举，不能凭空假设有一个最后候选。"}
        ],String.raw`Every nonempty finite subset of $\mathbb R$ has a maximum and a minimum, and is therefore bounded.`),
        p(String.raw`这个证明只使用实数的全序与有限归纳，并不依赖完备性。无限集合也可能有极值，例如 $[0,1]$；正确结论是有限非空足以保证存在，而不是无限必然不存在。`)
      ]},
      {id:"endpoint-table",title:"Same infimum and supremum, different attainment",zh:"端点成员资格独立控制两端",summary:"四种区间具有相同确界，却有四种取得情形。",blocks:[
        table(["Set","Infimum / supremum","Minimum","Maximum"],[
          [String.raw`$(0,1)$`,"0 / 1","None","None"],
          [String.raw`$[0,1)$`,"0 / 1","0","None"],
          [String.raw`$(0,1]$`,"0 / 1","None","1"],
          [String.raw`$[0,1]$`,"0 / 1","0","1"]
        ]),
        p(String.raw`四行的共同界没有变化，因为区间内部已经任意逼近零和一；把端点加进去只改变是否取得。最大值和最小值的存在也彼此独立：左闭右开只保证左端取得，右闭左开只保证右端取得。一个集合有最大值并不迫使它有最小值。`),
        p(String.raw`单侧无界时也可能有另一侧的极值。例如 $(-\infty,1]$ 有最大值 $1$，但没有下界，更没有最小值；$[0,\infty)$ 有最小值 $0$，却没有最大值。反方向始终成立：一旦有最大值，就自动有上界；一旦有最小值，就自动有下界。`)
      ]},
      {id:"changes",title:"Adding or removing an extreme element",zh:"集合微小改动为何可能改变存在性",summary:"教学拓展：确界可以保持，取得性却消失。",blocks:[
        p(String.raw`从 $(0,1]$ 删除唯一的最大元素 $1$，得到 $(0,1)$。新集合的上确界依旧是 $1$，却不再有最大值。这说明删去一个点可能不改变最优数值，但改变“最优选择是否存在”。反过来，给 $(0,1)$ 加入点 $1$，便立即实现最大值，而不会改变上确界。`),
        p(String.raw`不能因此推断删除最大值总会使新集合没有最大值。例如从 $\{1,2,3\}$ 删除 $3$，剩下的集合有新最大值 $2$。区别在于其他元素是否还有一个最大的。处理这种改动时，应重新检查新集合的定义条件，不能把一个典型反例误提升为普遍规律。`),
        p(String.raw`对两个都具有最大值的非空集合，其并集的最大值就是两个最大值中较大的一个，因为这个数来自其中一集合，又能控制双方全部元素。若只知道二者有上确界，则并集也有相应最优边界，但取得性仍需另查。`)
      ]},
      {id:"higher-optimization",title:"From set extrema to optimization",zh:"把最优值和取得最优值的对象分开",summary:"函数问题通过像集转化为集合极值问题。",blocks:[
        p(String.raw`给定函数 $f:D\to\mathbb R$，问最大函数值，就是问像集 $f(D)$ 是否有最大元素；问在哪里取得最大值，则还要找某个 $x_*\in D$ 满足 $f(x_*)=\max f(D)$。最大值作为实数唯一，但取得它的输入可以有多个。例如常值函数在每个输入处都取得同一个最大值。`),
        p(String.raw`对 $f(x)=x$ 且 $D=(0,1)$，上确界是 $1$，但不存在使 $f(x)=1$ 的允许输入。将定义域改成 $[0,1]$，就可以在 $x=1$ 处取得。后续关于连续函数与闭有界区间的定理，会提供保证取得性的额外条件；这些条件的职责正是弥补单纯有界性在本节反例中暴露的缺口。`),
        p(String.raw`空集没有最大值或最小值，因为根本没有可满足成员条件的对象。这一点不依赖是否采用“空集有界”的约定。学习极值时，始终先问候选是否真实存在于集合，再问它能否完成全局比较，便能把界、确界与极值三个层次稳定地区分开。`)
      ]}
    ],
    takeaways:["最大值、最小值都必须属于原集合，并分别控制所有元素。","最大值就是取得的上确界，最小值就是取得的下确界。","有界实数集合可以没有任何极值；(0,1) 由中点构造给出完整反例。","非空有限集合总有极值，无限集合的取得性需要具体判断。"],
    connections:[{id:"supremum",reason:"最大值与上确界只差取得性，但这个差别决定最优选择是否存在。"},{id:"infimum",reason:"最小值是属于原集合的下确界。"},{id:"induction",reason:"有限极值的构造通过归纳保留控制与成员资格。"},{id:"function-extrema",reason:"函数极值是像集中的最大最小值，取得点还需要回到定义域。"}]
  },
];
