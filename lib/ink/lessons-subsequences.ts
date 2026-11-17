import {type DeepLesson,section as s,p,m,callout,table,proof} from './lesson-types';
export const subsequenceLessons:DeepLesson[]=[
{
 id:'subsequence-definition',minutes:22,sourcePages:[75,75],sourceRefs:['Definition 7.19 and properties · printed p.75','Teaching expansion: strict index growth, repeated values and nested selections'],
 lead:"抽样可以跳过一些记录，却必须始终向后走。子列保留原来的时间顺序，不能通过重排制造想看的走势。",
 sections:[
 s('definition','Select terms by strictly increasing indices','选择规则作用于位置，而不是数值大小','常数值也可构成合法子列。',
 {"type":"p","text":"从每日数据中只取偶数天，是合法抽样；反复拿第一天来凑无限份，或把高低读数重新排序，就不是原数列的子列。"},
        {"type":"p","text":"用严格递增的指标 $n_k$ 选 $a_{n_k}$。索引持续向后保证 $n_k$→∞，为后面把原列的尾部控制传给子列提供关键连接。"},
        callout('Subsequence',String.raw`A subsequence of $(a_n)$ is $(a_{n_k})$, where $n_k\in\mathbb N$ and $n_{k+1}>n_k$ for every k. The selected values need not be distinct or monotone.`),
 p(String.raw`偶数指标给 $a_{2},a_{4},a_{6},\ldots $；平方指标给 $a_{1},a_{4},a_{9},\ldots $。恒定选择 $n_k=1$ 不合法，因为没有持续向后；即使原列恒一，也仍需选不同指标。`)),
 s('growth','Strictly increasing natural indices satisfy n_k≥k','每一步至少前进一','这就是继承尾部性质的桥。',
 proof('The index-growth lemma',String.raw`Let $n_k$ be strictly increasing positive integers.`,String.raw`Show $n_k\ge k$ for every k.`,[
 {title:'Start at the first index',body:String.raw`$n_{1}\ge 1$ because $n_{1}\in N$.`,why:'本课程自然数从一开始。'},
 {title:'Use integer spacing',body:String.raw`If $n_k\ge k$, then $n_{k+1}\ge n_k+1\ge k+1$. Induction gives the result.`,why:'严格递增整数之间至少相差一，不能只把严格实数递增直接套用。'}
 ],String.raw`In particular, $k\ge N$ implies $n_k\ge N$.`)),
 s('examples','Values may repeat while positions remain new','子列不承诺保留全部不同值','选择会丢掉信息。',
 p(String.raw`对 $a_n=(-1)^{n}$，偶数子列恒一，奇数子列恒负一，两条子列都合法。对常数列，任意严格递增指标也产生同样常数值。`),
 p(String.raw`将值按大小重新排序不是一般意义的子列：它可能改变原始次序，甚至没有能实现该排列的递增指标。只说“挑出一些数”缺少最重要的顺序条件。`)),
 s('composition','A subsequence of a subsequence is still a subsequence','两个指标函数复合','这条结构会用在唯一聚值证明。',
 proof('Nested selections preserve the subsequence relation',String.raw`Let $b_k=a_{n_k}$ and $c_j=b_{m_j}$, with both index sequences strictly increasing.`,String.raw`Show $c_j$ is a subsequence of $a_n$.`,[
 {title:'Write the composite index',body:String.raw`$c_j=a_{n_{m_j}}$. Since $m_{j+1}>m_j$ and $n_k$ is strictly increasing, $n_{m_{j+1}}>n_{m_j}$.`,why:'先后两次保序选择仍保留原指标顺序。'},
 {title:'Check the definition',body:String.raw`Each composite index is natural and the composite sequence is strictly increasing, so the selection is legal.`,why:'子子列极限因此也属于原列的聚值。'}
 ],String.raw`Every subsequence of a subsequence is a subsequence of the original sequence.`)),
 s('finite-changes','A finite prefix can always be avoided','子列必须无限，不能只取前十项','任意有限异常不会永久困住指标。',
 p(String.raw`由 $n_k\ge k$，任何固定前段 {1,…,N−1} 都会被子列最终越过。因此最终保号、最终比较、尾部界等性质都会传给任意子列。`),
 p(String.raw`但从原列取无限子列可能丢掉无限多项，故反向不能仅凭一个好子列推出整列具有同一性质。交替列的恒定子列已经展示了这一点。`)),
 s('purpose','Subsequences isolate recurring tail behaviours','它是观察局部尾部的工具','存在一个收敛子列与整列收敛不同。',
 p(String.raw`有界性将保证至少有一个收敛子列；整列若已收敛，则全部子列共享那个目标；不同子列若趋向不同目标，整列便不能有限收敛。`),
 p(String.raw`这三句话分别是 BW、极限继承和反例识别，所用量词不同。正式建立指标规则后，后续证明才能准确知道每条选出的序列是否真来自原列。`))
 ],takeaways:['子列由严格递增自然数指标选取，数值允许重复。','n_k≥k 保证子列最终进入原列任意尾部。','子子列通过指标复合仍是原列子列。','一个子列的好行为不足以代表整列。'],connections:[{id:'sequence-definition',reason:'数列保留位置与重复，子列改变的是指标选择。'},{id:'subsequence-convergence',reason:'指标增长让极限保证传给子列。'},{id:'cluster-limits',reason:'收敛子列的目标形成聚值。'}]
},
{
  "id": "subsequence-convergence",
  "minutes": 22,
  "sourcePages": [
    75,
    76
  ],
  "sourceRefs": [
    "Property (i) following Definition 7.19; Remark 7.22 · printed pp.75–76",
    "Teaching expansion: direct finite/infinite proofs and one-subsequence counterexample"
  ],
  "lead": "一份只保留好时刻的剪辑，可以把反复失常呈现得始终稳定。子列让我们看清：抽样能继承什么，又可能遮掉什么。",
  "sections": [
    {
      "id": "statement",
      "title": "What does a highlight reel leave out?",
      "zh": "看到的样本都很好，为什么还不能判断整体？",
      "summary": "把挑选规则写出来，再区分整列保证与一条抽样路径。",
      "blocks": [
        {
          "type": "p",
          "text": "设想一条按演出次序排列的假想误差记录：第一次0，第二次1，第三次0，第四次1，如此延续。编辑只保留奇数次演出，看到的误差就始终为0；原记录却仍反复出现同样大的偏差。"
        },
        {
          "type": "table",
          "headers": [
            "Original index n",
            "1",
            "2",
            "3",
            "4",
            "5",
            "6"
          ],
          "rows": [
            [
              "Error aₙ",
              "0",
              "1",
              "0",
              "1",
              "0",
              "1"
            ],
            [
              "Odd-index selection",
              "Keep",
              "Skip",
              "Keep",
              "Skip",
              "Keep",
              "Skip"
            ]
          ]
        },
        {
          "type": "p",
          "text": "将选择无限延续，原指标 nₖ=2k−1 严格增长，抽出的 aₙₖ 就是一条子列。这里的无限记录是数学模型；有限剪辑的作用，是让我们注意到被跳过的部分。"
        },
        {
          "type": "p",
          "text": "反过来，若原来的全部晚期误差都已小于 ε，那么再怎样保持次序地抽取，足够晚的样本也不会跑出误差带。整体收敛对每一条合法子列都作出保证："
        },
        {
          "type": "callout",
          "title": "Subsequence limit inheritance",
          "text": "If $a_n\\to L\\in\\mathbb R$ and $(a_{n_k})$ is any subsequence, then $a_{n_k}\\to L$. The same implication holds for $+\\infty $, $-\\infty $ and magnitude escape.",
          "tone": "insight"
        },
        {
          "type": "p",
          "text": "因此两句话的方向完全不同：“整列稳定，所以任意子列稳定”成立；“找到一条稳定子列，所以整列稳定”不成立。证明里最关键的一步，是说明抽样指标最终必越过原列的起点 N。"
        }
      ]
    },
    {
      "id": "proof",
      "title": "Use the original threshold with the index-growth lemma",
      "zh": "无需重新估计函数值",
      "summary": "同一个 N 就能服务子列尾部。",
      "blocks": [
        {
          "type": "proof",
          "title": "Finite limits pass to every subsequence",
          "given": "Assume $a_n\\to L$ and $n_k$ is strictly increasing in N.",
          "goal": "Show $a_{n_k}\\to L$.",
          "steps": [
            {
              "title": "Obtain the original tail guarantee",
              "body": "For $ε>0$ choose N so that $n\\ge N$ implies $|a_n-L|<ε$.",
              "why": "原列给的是全部晚指标，不挑选特定路径。"
            },
            {
              "title": "Enter the tail through index growth",
              "body": "For $k\\ge N$, $n_k\\ge k\\ge N$, so $|a_{n_k}-L|<ε$.",
              "why": "严格指标增长补上从子列指标 k 到原列指标 n_k 的桥。"
            }
          ],
          "conclusion": "The subsequence converges to the same L."
        }
      ]
    },
    {
      "id": "infinite",
      "title": "Threshold escape also survives selection",
      "zh": "输出很大这个保证不依赖是否漏项",
      "summary": "仍须保持原有符号结论。",
      "blocks": [
        {
          "type": "p",
          "text": "若 $a_n\\to +\\infty $，给 $H>0$，取原列的 $N$。$k\\ge N$ 时 $n_k\\ge N$，便有 $a_{n_k}>H$。负无穷与绝对值无穷完全同理，只需替换输出条件。"
        },
        {
          "type": "p",
          "text": "模长趋无穷不能自动升级为每个子列都正向无穷；$(-1)^{n}n$ 的偶数、奇数子列方向相反，但它们的绝对值都逃逸。"
        }
      ]
    },
    {
      "id": "counterexample",
      "title": "One convergent subsequence cannot certify the full sequence",
      "zh": "被跳过的无限部分仍可能阻碍收敛",
      "summary": "同一反例同时显示量词区别。",
      "blocks": [
        {
          "type": "p",
          "text": "上面的0、1剪辑已经否定了逆命题。再把两种状态换成−1与1，得到同一机制的标准反例：两条抽样各自稳定，却给出不同目标。"
        },
        {
          "type": "p",
          "text": "$a_n=(-1)^{n}$ 的偶数子列恒一，收敛到一；奇数子列恒负一。原列并不收敛。因此“存在一个收敛子列”比“所有子列收敛到同一目标”弱得多。"
        },
        {
          "type": "p",
          "text": "若真的知道每个子列都趋同一 L，则原列也趋 L，因为取 $n_k=k$ 就把原列本身作为一个合法子列。另一种常用充分条件是：每个子列都还能抽出趋 L 的子子列，反向可用固定误差的坏子列反证。"
        }
      ]
    },
    {
      "id": "nonconvergence",
      "title": "Two incompatible subsequence limits rule out a finite limit",
      "zh": "无需遍历全部可能目标",
      "summary": "唯一性统一排除所有候选。",
      "blocks": [
        {
          "type": "p",
          "text": "若两条子列分别趋 L 与 $K$，$L\\ne K$，而原列若趋 T，则继承定理迫使两条都趋 T；唯一性给 $L=T=K$，矛盾。"
        },
        {
          "type": "p",
          "text": "对 $a_n=(-1)^{n}+1/n$，偶数子列趋一、奇数子列趋负一，故整列无有限极限。这比只反驳目标零更强，因为一次排除了全部有限目标。"
        }
      ]
    },
    {
      "id": "tail-properties",
      "title": "Inheritance is broader than convergence",
      "zh": "最终界与最终不等式也保留",
      "summary": "反方向仍要关注选择丢掉的信息。",
      "blocks": [
        {
          "type": "p",
          "text": "最终 $|a_n|\\le M$、最终 $a_n>0$ 或最终 $a_n\\le b_n$，都可在相同的递增指标上继承。若把两数列选不同指标，就不能直接沿用原来同指标的比较。"
        },
        {
          "type": "p",
          "text": "这个细节在比较子列、Cauchy 估计和 BW 构造中会反复出现：需要确认比较对象是否仍使用同一条合法指标链。"
        }
      ]
    }
  ],
  "takeaways": [
    "整列收敛控制每条合法子列；一条好子列无法替被遗漏的记录作保证。",
    "证明依赖 n_k≥k，而不需重做数值估计。",
    "一条好子列不够，两条不同目标子列可排除整列收敛。",
    "同指标的尾部比较要在同一条选取链上使用。"
  ],
  "connections": [
    {
      "id": "subsequence-definition",
      "reason": "指标增长是继承证明的核心。"
    },
    {
      "id": "sequence-uniqueness",
      "reason": "不同子列目标通过唯一性排除整列极限。"
    },
    {
      "id": "unique-cluster",
      "reason": "有界条件下唯一聚值才能反过来控制整列。"
    }
  ]
},
{
 id:'monotone-subsequence',minutes:26,sourcePages:[75,76],sourceRefs:['Proposition 7.20 and proof · printed pp.75–76','Teaching expansion: no-floor-index case and deterministic least-index selections'],
 lead:"无论一串实数怎样上下乱跳，为什么总能只向后挑出一条不再来回的无限路线？证明的关键，是找出哪些位置此后再也不会被跌破。",
 sections:[
 {
  "id": "statement",
  "title": "Every chaotic sequence contains an ordered route",
  "zh": "留在某些位置，或不断找到更低的后来项",
  "summary": "先按未来比较分类，不凭有限图形猜趋势。",
  "blocks": [
    {
      "type": "p",
      "text": "把满足aₙ≤所有后来项的位置叫作“地板指标”。如果这种位置无限多，按指标顺序把它们取出，数值自然非递减：前一个地板不高于后一个地板。"
    },
    {
      "type": "p",
      "text": "如果地板指标只有有限个，就选一个起点，使它之后不再有地板指标；若一个地板指标也没有，直接从开头选。此后每个位置后面都还能找到一个严格更低的项，于是可以一直向后、向下选择，得到严格递减子列。这两种情况覆盖全部可能。"
    },
    {
      "type": "p",
      "text": "因此总有非严格单调子列，不需要先假设有界。要进一步得到收敛，才须添加有界性；常数数列也提醒我们，不能把普遍结论擅自加强为“严格单调”。下面逐步写清每次选择为何还能继续。"
    },
    {
      "type": "callout",
      "title": "Monotone subsequence theorem",
      "text": "Every real sequence has a nondecreasing or nonincreasing subsequence. No boundedness assumption is required.",
      "tone": "insight"
    }
  ]
},
 s('floor','A floor index is no larger than every future term','名称描述相对后段的位置','不是向下取整函数 floor。',
 m(String.raw`F=\{k\in\mathbb N:\ a_k\le a_m\text{ for every }m\ge k\}.`),
 p(String.raw`某个 k 属于 F，意味着从 k 往后没有更低的项。若 k 不在 F，则存在更晚 $m>k$ 满足 $a_m<a_k$；不能只说“还有更低项”却不保证指标确实更晚。`)),
 s('infinite-case','Infinitely many floor indices give a nondecreasing selection','按指标顺序枚举这些位置','无限自然数子集在每个位置后还有成员。',
 proof('The infinite-floor case',String.raw`Suppose F is infinite.`,String.raw`Construct a nondecreasing subsequence.`,[
 {title:'Select successive floor positions',body:String.raw`Let $n_{1}=\operatorname{min}$ F and recursively $n_{j+1}=\operatorname{min}\{n\in F:n>n_j\}$. Each candidate set is nonempty because only finitely many naturals are $\le n_j$.`,why:'自然数良序给确定选择，无限性保证不会用完。'},
 {title:'Compare the selected values',body:String.raw`Since $n_j$ is a floor index and $n_{j+1}>n_j$, $a_{n_j}\le a_{n_{j+1}}$.`,why:'地板性质直接作用于全部更晚指标。'}
 ],String.raw`Thus the selected subsequence is nondecreasing.`)),
 s('finite-case','After finitely many floor indices, a decreasing chain is possible','地板位置一个都没有也要覆盖','每步选择最早的更低后项。',
 proof('The finite-floor case',String.raw`Suppose F is finite, possibly empty.`,String.raw`Construct a strictly decreasing subsequence.`,[
 {title:'Start after all floor positions',body:String.raw`Choose $N=1$ if F is empty, otherwise $N=1+\operatorname{max}$ F. Set $n_{1}=N$. Every index $\ge N$ is not in F.`,why:'空有限集没有 max，必须分开处理。'},
 {title:'Continue to a lower later value',body:String.raw`Given $n_j\ge N$, it is not a floor index, so some $m>n_j$ has $a_m<a_{n_j}$. Let $n_{j+1}$ be the least such m.`,why:'否定地板定义提供合法后项，自然数最小值令递归明确。'},
 {title:'Verify both requirements',body:String.raw`The indices strictly increase and the selected values strictly decrease at every step.`,why:'需要同时核对“真子列”和“单调方向”。'}
 ],String.raw`This produces a decreasing subsequence.`)),
 s('strictness','A nonstrict direction is the universal conclusion','常数列阻止任意严格化','一个分支严格不代表整个定理严格。',
 p(String.raw`无限地板分支可能取到许多相等值，常数数列就只有常数子列。因此不能将 theorem 改成每个数列必有严格递增或严格递减子列。`),
 p(String.raw`原列是否有界也没有用于指标分类，说明这是次序与自然数组织的结果。完备性要等到用有界单调列产生极限时才真正进入。`)),
 s('bw','Add boundedness to turn order into convergence','两个独立定理完成数列 BW','不要在此预先使用 BW。',
 p(String.raw`若原列有界，选出的单调子列继承相同界，单调收敛定理便给有限极限。这形成数列版 BW 的直接路线。`),
 p(String.raw`反向用 BW 来“证明”这个选择定理，再由它证明 BW，会造成循环。本篇的地板指标构造完全独立，使依赖顺序清楚。`))
 ],takeaways:['任意实数列都有非严格单调子列，无需有界。','无限地板指标产生非递减子列。','有限或空地板集之后可递归选严格下降链。','有界性再配合 MCT，才将单调子列变成收敛子列。'],connections:[{id:'well-ordering',reason:'最早合法指标使递归选择明确。'},{id:'monotone-sequences',reason:'比较相邻选取值建立单调。'},{id:'bw-sequences',reason:'有界继承与单调收敛给出有限子列极限。'}]
},
{
 id:'cluster-limits',minutes:30,sourcePages:[76,78],sourceRefs:['Definition 7.21; Lemma 7.23; Remarks 7.22–7.24; Example 7.32(1) · printed pp.76–78','Correction: reverse tail characterisation retains k≥N','Teaching expansion: range accumulation versus infinitely repeated values'],
 lead:"一条记录可能没有统一终点，却有某些值被越来越晚的样本反复逼近。聚值描述的是可以沿子列抵达的目标。",
 sections:[
 s('definition','A cluster limit is a finite subsequence target','不要求整列收敛','讲义也称 oscillation limit。',
 {"type":"p","text":"读数 1、−1、1、−1……没有整列极限，但只取奇数项可到达 1，只取偶数项可到达 −1。抽样目标不等于整个过程的共同目标。"},
        {"type":"p","text":"cluster limit 是某个合法子列的有限极限。要证明它存在，需要构造越来越晚且越来越近的索引；有限次靠近同一值并不够。"},
        callout('Cluster limit',String.raw`$L\in R$ is a cluster limit of $(a_n)$ if there is a subsequence $a_{n_k}\to L$. The term does not mean that the original sequence must oscillate.`),
 p(String.raw`常数列也有唯一聚值。收敛列的全部子列同目标，因此它的唯一聚值正是原极限；不收敛列则可能有多个、无穷多个乃至所有实数作为聚值。`)),
 s('criterion','A cluster limit is revisited arbitrarily late at every precision','∀ε 后还有 ∀N','不能把后项条件 k≥N 删掉。',
 m(String.raw`L\text{ is a cluster limit}\iff\forall\varepsilon>0\ \forall N\in\mathbb N\ \exists k\ge N:\ |a_k-L|<\varepsilon.`),
 p(String.raw`有限收敛要求从某个起点后所有项近；聚值只要求每个尾部里仍有一个近项。若删掉 $k\ge N$，永远重复引用第一项就可能虚假地通过检查。`)),
 s('proof','The tail criterion constructs strictly increasing good indices','精度缩小与指标前进同时安排','只缩小误差并不能保证真子列。',
 proof('Equivalence with the tail characterisation',String.raw`Use the cluster-limit definition above.`,String.raw`Prove both directions of the displayed criterion.`,[
 {title:'From a convergent subsequence to late visits',body:String.raw`Given $ε>0$ and N, choose j sufficiently large that $|a_{n_j}-L|<ε$ and $j\ge N$. Since $n_j\ge j$, $k=n_j\ge N$ is a witness.`,why:'子列收敛与指标增长分别保证精度和晚度。'},
 {title:'Construct the indices from the criterion',body:String.raw`Choose $n_{1}$ with $|a_{n_{1}}-L|<1$. After $n_{j-1}$, use $ε=1/j$ and $N=n_{j-1}+1$ to choose $n_j\ge N$ with $|a_{n_j}-L|<1/j$.`,why:'起点主动推到旧指标之后，排除反复取同一位置。'},
 {title:'Verify convergence',body:String.raw`For any $ε>0$ choose J with $1/J<ε$. For $j\ge J$ the selected error is less than $1/j\le 1/J<ε$.`,why:'AP 把构造的倒数误差变成完整尾部定义。'}
 ],String.raw`The two characterisations agree.`)),
 s('range','Range limit points and repeated values are different sources','数列保留出现次数，集合不保留','常数列与倒数列说明两类来源。',
 p(String.raw`令 $A=\{a_n:n\in N\}$。聚值全体恰为 A′ 加上在原列中出现无限多次的值。若 $L\in A^{\prime}$，每个邻域有无限多个不同值，有限前段装不完它们，故尾部判据成立；若 L 无限重复，也有恒定子列。`),
 p(String.raw`反过来，若 L 是聚值却不在 A′，某个去心邻域不含 A；趋 L 的子列最终只能等于 L，所以该值无限出现。常数一的值域没有聚点，却有聚值一，正是重复次数的贡献。`)),
 s('many','One sequence can have every real number as a cluster limit','用有理数的无重复枚举','稠密加无限局部供给保证任意晚见证。',
 p(String.raw`将 Q 无重复地枚举为 $q_{1},q_{2},\ldots $。每个实数 L 的每个开邻域都含无限多个有理数，删去任意有限前段后仍有一个，所以尾部判据使每个 $L\in R$ 都成为聚值。`),
 p(String.raw`这不与数列只有可数项冲突：聚值可能不属于值域，一个数列可以从不同子列靠近不可数多个外部目标。不要把“出现过的值”与“可逼近的极限”数目混同。`)),
 s('nonconvergence','Different cluster limits rule out a full finite limit','唯一聚值仍须注意有界前提','局部尾部可能与逃逸同时存在。',
 p(String.raw`$a_n=(-1)^{n}+1/n$ 的奇偶子列分别趋 −1、1，故不收敛。若 $a_{2k-1}=0$、$a_{2k}=k$，则只有一个有限聚值零，整列仍不收敛，因为偶数尾部逃逸。`),
 p(String.raw`有界性将排除这种逃逸，并使唯一聚值足以控制所有项。下一篇会从固定误差的坏子列出发给出完整反证。`))
 ],takeaways:['聚值是某条收敛子列的目标，不是整列必有的极限。','每个精度、每个尾部仍有近项是精确等价条件。','值域聚点与无限重复值共同组成聚值来源。','唯一有限聚值不足以收敛，除非另有有界条件。'],connections:[{id:'subsequence-definition',reason:'构造近项时必须保留严格递增指标。'},{id:'limit-point',reason:'集合聚点只记录不同值，不能代替数列重复结构。'},{id:'unique-cluster',reason:'有界性把唯一聚值升级为整列收敛。'}]
},
{
 id:'bw-sequences',minutes:28,sourcePages:[77,77],sourceRefs:['Theorems 7.27 and 7.30 · printed p.77','Teaching expansion: monotone-subsequence route, finite range and explicit distinct-value extraction'],
 lead:"一段永远不停止的记录，即使整体毫无稳定趋势，只要始终被关在有限区间里，就一定能从中选出一条趋于稳定的子列。为什么混乱里藏不住所有秩序？",
 sections:[
 {
  "id": "statement",
  "title": "Can every infinite bounded record hide a stable subsequence?",
  "zh": "不要求整列安静，也能找到越来越靠近的记录",
  "summary": "有限空间与无限多项，共同制造可抽取的目标。",
  "blocks": [
    {
      "type": "p",
      "text": "先看最不安定的简单记录：−1、1、−1、1……。整列不收敛，隔一次取一项却能得到恒定子列。这还容易；定理更大胆：不管记录多杂乱，只要它是有界的无限实数列，总存在某种选法让子列收敛。"
    },
    {
      "type": "p",
      "text": "一种寻找思路是不断二分容纳它的闭区间。若左右两半都只含有限多个指标对应的项，整段也只会剩有限多个指标；所以至少一半保留无限多项。继续选择，每轮仍能取到更晚的一项，区间长度却不断缩小。这里数的是项的指标，重复出现同一个值也算不同记录。"
    },
    {
      "type": "callout",
      "title": "Sequential Bolzano–Weierstrass",
      "text": "Every bounded real sequence $(a_n)$ has a subsequence $a_{n_k}$ converging to some $L\\in R$.",
      "tone": "insight"
    },
    {
      "type": "p",
      "text": "有界性给出最初的有限空间；实数完备性让不断收缩的闭区间留住一个位置。图上看到几次聚集还不是证明，关键是这个选择可以持续到任意轮。这里先用二分区间说明为什么有希望不断挑出靠近的项；下面的正式证明改用另一条已具备前置知识的路线。两条路线都在完成“选择子列、保证目标存在”这两项任务，不需要把它们拼成同一个证明：正式路线先抽出单调子列，再继承原列的界，最后调用有界单调收敛定理。"
    },
    {
      "type": "p",
      "text": "不要把结论倒读：选出一条稳定记录，不能证明其余记录也稳定。BW保证的是“存在一条可收敛的子列”，这份较弱但普遍的保证，正是它后来能被反复使用的原因。"
    }
  ]
},
 s('order-proof','Select monotone order and then use completeness','子列定理与 MCT 分工清楚','无需先假设任何聚值存在。',
 proof('Sequential BW from monotone subsequences',String.raw`Let $|a_n|\le M$ for every n.`,String.raw`Find a finite convergent subsequence.`,[
 {title:'Choose a monotone subsequence',body:String.raw`The independent monotone subsequence theorem gives a nondecreasing or nonincreasing selection $a_{n_k}$.`,why:'这一步只组织指标次序，不使用 BW 自己。'},
 {title:'Inherit the bound',body:String.raw`Each selected value is an original term, so $|a_{n_k}|\le M$.`,why:'同一个共同界无需重新计算。'},
 {title:'Apply monotone convergence',body:String.raw`The selected sequence is monotone and bounded in R, hence has a finite limit.`,why:'完备性通过单调收敛定理提供实际目标。'}
 ],String.raw`Thus every bounded sequence has a convergent subsequence.`)),
 s('set-route','The set-based route must split finite and infinite ranges','有限值域仍能产生常数子列','无限值域的邻域见证要进入晚指标。',
 p(String.raw`若值域 A 有限，至少一个值出现无限多次，否则有限个有限出现次数无法覆盖无限指标。按出现位置顺序选取，得到常数子列。`),
 p(String.raw`若 A 无限，集合 BW 给 $L\in A^{\prime}$。在每个半径 1/k 的窗口里有无限多个不同值，有限前段只有有限值，因此可递归选 $n_k>n_{k-1}$ 且 $|a_{n_k}-L|<1/k$，建立收敛。`)),
 s('reverse','Sequential BW also recovers the set theorem','先选互异成员，才能得到真正集合聚点','恒定重复不能制造去心见证。',
 proof('Sequential BW implies set BW',String.raw`Let A⊆R be infinite and bounded, under the course's usual recursive choice background.`,String.raw`Show A has a limit point.`,[
 {title:'Choose distinct members',body:String.raw`Recursively choose $a_n\in A$ outside the finitely many earlier choices. The resulting sequence is bounded and has pairwise distinct terms.`,why:'无限集合保证每次有限删除后仍非空。'},
 {title:'Extract a convergent subsequence',body:String.raw`Sequential BW supplies $a_{n_k}\to L$.`,why:'同一环境 R 保证子列目标仍是实数。'},
 {title:'Give punctured neighbourhood witnesses',body:String.raw`For $ε>0$, late selected terms satisfy $|a_{n_k}-L|<ε$. At most one selected term equals L because all terms are distinct, so choose a later unequal one. Then $0<|a_{n_k}-L|<ε$.`,why:'去心要求不能只靠“非最终常数”口号略过，互异性给出明确排除。'}
 ],String.raw`Thus $L\in A^{\prime}$, proving set BW.`)),
 s('location','A closed domain retains every extracted finite limit','紧集能把子列极限留在域内','有界本身不保证原值域收齐目标。',
 p(String.raw`$a_n=1/n$ 的 BW 子列可趋零，零不在值域。若所有项落在闭集 K，则子列极限属于 cl $K=K$。因而紧集内每条数列都有一个在 K 内收敛的子列。`),
 p(String.raw`这是闭性与有界性各自作用的另一种组合：有界给提取，闭给保留。不能只因某个提取目标在 R 中存在，就默认它属于原来的非闭域。`)),
 s('uses','BW is the compactness engine for later contradictions','坏子列仍有有限目标时就能反驳唯一性','Cauchy 会再把一条好子列拉成整列。',
 p(String.raw`有界且唯一聚值时，假设仍有远离目标的坏尾项，BW 会从坏子列中提取第二种聚值。Cauchy 情形则用尾项彼此接近，把 BW 的一个目标传给所有后项。`),
 p(String.raw`两种应用都先保留有界条件，再使用提取定理；若原列可逃逸，BW 不能替你保证每条坏子列都有有限目标。`))
 ],takeaways:['有界实数列有至少一条有限收敛子列。','单调子列加 MCT 给出独立证明路线。','集合路线需分别处理重复值与无限值域。','反推集合 BW 必须选互异成员并核对去心见证。'],connections:[{id:'monotone-subsequence',reason:'独立的指标选择定理产生有序子列。'},{id:'monotone-convergence',reason:'有界的单调子列得到有限极限。'},{id:'bw-sets',reason:'两种 BW 可互推，但重复项需要额外处理。'}]
},
{
 id:'unique-cluster',minutes:26,sourcePages:[75,77],sourceRefs:['Subsequence property (iii) · printed p.75; Remarks 7.22–7.24 and sequential BW · pp.76–77','Correction: unique finite cluster limit implies convergence only with boundedness','Teaching expansion: bad-subsequence proof and explicit unbounded counterexample'],
 lead:"一段记录只有一个能被子列反复逼近的有限目标，为什么仍可能不收敛？因为没去第二个地方，不代表其余项没有一路逃走。",
 sections:[
 {
  "id": "theorem",
  "title": "One finite destination, but no full convergence",
  "zh": "唯一聚值，为什么还管不住整列？",
  "summary": "先找漏掉的去向，再理解有界性补上了什么。",
  "blocks": [
    {
      "type": "p",
      "text": "把数列写成0、1、0、2、0、3……。它无数次回到零，零当然是聚值；偶数位置却一路走向无穷。任何收敛到有限值的子列最终不能保留这些越来越大的偶数项，所以唯一有限聚值就是零，但整列并不趋于零。"
    },
    {
      "type": "math",
      "tex": "a_{2k-1}=0,\\qquad a_{2k}=k\\qquad(k\\ge1)."
    },
    {
      "type": "p",
      "text": "聚值只需一部分越来越晚的项接近它；整列收敛却要求全部足够晚的项都接近它。中间漏掉的那一半，足以让结论失败。若额外给整列加上有界条件，这种向无穷逃走的出口才被堵住。"
    },
    {
      "type": "callout",
      "title": "Unique-cluster criterion",
      "text": "For a bounded real sequence, $a_n\\to L$ iff L is its unique finite cluster limit. Equivalently, a bounded sequence converges iff it has exactly one cluster limit.",
      "tone": "insight"
    },
    {
      "type": "p",
      "text": "为什么堵住出口就够了？若仍有无穷多项远离唯一聚值L，把它们抽成“坏子列”；它仍有界，BW就迫使它再抽出一个有限收敛目标，而且这个目标不能是L。于是出现第二个聚值，矛盾。下面的证明会逐步落实这个距离保证。"
    }
  ]
},
 s('forward','Convergence already fixes every subsequence target','原列本身也提供一个见证子列','不需要额外有界性完成这一方向。',
 p(String.raw`若 $a_n\to L$，取 $n_k=k$，$L$ 是聚值；任意收敛子列都必须继承原极限，再由唯一性其目标只能 L。前篇还保证收敛列自动有界。`),
 p(String.raw`关键反方向才使用有界性：它保证从任何坏子列继续抽取时，不会只剩下无穷逃逸。`)),
 s('proof','A failed full limit creates a bad subsequence with another cluster limit','固定坏精度与严格递增指标同时构造','子子列仍属于原列。',
 proof('Bounded unique cluster implies convergence',String.raw`Let $(a_n)$ be bounded with unique cluster limit L.`,String.raw`Show $a_n\to L$.`,[
 {title:'Assume a fixed error persists arbitrarily late',body:String.raw`If $a_n$ does not tend to L, some $ε_{0}>0$ satisfies: for every N there is $n\ge N$ with $|a_n-L|\ge ε_{0}$. Choose increasing bad indices $n_k$ recursively.`,why:'否定收敛只保证任意晚仍有坏项，足够构造真子列。'},
 {title:'Apply BW to the bounded bad sequence',body:String.raw`The sequence $b_k=a_{n_k}$ is bounded, so it has a convergent subsequence $b_{k_j}\to K$. By index composition this is also an original subsequence.`,why:'有界性就在这里提供第二次提取的有限目标。'},
 {title:'Use uniqueness and contradict the bad errors',body:String.raw`K is a cluster limit of the original sequence, hence $K=L$. But every selected term has distance at least $ε_{0}$ from L, which forbids convergence to L.`,why:'无需预设 K 的位置；唯一性强迫目标后，固定误差直接矛盾。'}
 ],String.raw`The original sequence must converge to L.`)),
 {
  "id": "counterexample",
  "title": "An unbounded sequence can have exactly one finite cluster limit",
  "zh": "零与增长交错保留一个局部目标",
  "summary": "有界前提不能从结论里删掉。",
  "blocks": [
    {
      "type": "p",
      "text": "回看开头的0、1、0、2、0、3……：它已经有且仅有一个有限聚值，缺的只是有界性。这个反例因此精确指出不能删除哪项假设，而不是声称“聚值唯一”毫无作用。"
    },
    {
      "type": "p",
      "text": "于是零确是唯一有限聚值，而非仅展示了一个聚值。缺失的正是约束逃逸的共同界，说明讲义相关简写需要补上条件。"
    }
  ]
},
 s('all-subsequences','A useful reformulation quantifies over every subsequence','每条坏路径都必须还有好路径','这比只存在一条好子列强。',
 p(String.raw`更一般，$a_n\to L$ 当且仅当每个子列都还能抽出一个趋 L 的子子列。正向由继承成立；反向若失败，用上面的坏子列，其所有项距 L 至少 $ε_{0}$，就不可能再含趋 L 的子子列。`),
 p(String.raw`这个表述本身无需先假设有界，但它把“所有子列”的要求写得更强。当前有界唯一聚值定理借 BW 自动为任意坏子列提供必要提取。`)),
 s('meaning','A finite cluster limit describes visits, not complete tail control','重复回来仍可能夹杂逃逸','完整收敛必须排除所有坏尾项。',
 p(String.raw`聚值判据是每个尾部里存在近项；收敛要求某个尾部里全部项近。唯一性加有界性将这个量词差距补起来，而唯一性单独做不到。`),
 p(String.raw`在更复杂的极限证明中，先证明所有可能聚值相同，再证明有界以防逃逸，是一种有明确逻辑依据的结构，不是“看起来只剩一个答案”的猜测。`))
 ],takeaways:['有界实数列恰有一个聚值时才可据此推出收敛。','坏子列加 BW 与唯一性构成反向证明。','无界交错列可只有聚值零却不收敛。','聚值是反复访问，收敛是全尾部控制，两者量词不同。'],connections:[{id:'cluster-limits',reason:'唯一性需要先分清聚值的存在与尾部访问。'},{id:'bw-sequences',reason:'有界坏子列必有有限子子列目标。'},{id:'subsequence-definition',reason:'严格指标选择与子子列复合保证论证合法。'}]
},
{
 id:'unbounded-subsequence',minutes:23,sourcePages:[77,77],sourceRefs:['Proposition 7.31 · printed p.77','Teaching expansion: every tail remains unbounded and uniform magnitude versions'],
 lead:"偶尔出现任意高的记录，可以挑成一条真正持续逃向高处的子列；挑选后的保证比原列本身更强。",
 sections:[
 s('statement','One-sided unboundedness yields a signed escaping subsequence','不承诺原列本身逃逸','只有绝对值无界时还需选择方向。',
 {"type":"p","text":"读数 1、0、2、0、3、0……整体不断回零，但取出 1、2、3……就得到趋向正无穷的子列。选择不是宣称被跳过的项也有同样表现。"},
        {"type":"p","text":"有限前段不能承担整列的无上界性，所以总能在更晚处越过更高阈值。逐步同时提高阈值与索引，才构成合法的逃逸子列。"},
        callout('Unbounded subsequence principle',String.raw`If $(a_n)$ is unbounded above, it has a subsequence tending to $+\infty $. If unbounded below, it has one tending to $-\infty $.`),
 p(String.raw`原列可以在大值之间不断回零；子列则特意选出越来越晚、越来越高的部分。结论的存在量词不能替代对原列全部后项的全称要求。`)),
 s('tail-lemma','Removing finitely many terms cannot remove unboundedness','有限前段有一个有限最大值','这是递归能持续向后的理由。',
 p(String.raw`若从 N 开始的尾部有上界 B，前 N−1 项也能取有限最大值 C，则 max{B,C} 会成为整列上界（$N=1$ 时直接用 B）。与向上无界矛盾。`),
 p(String.raw`所以任意尾部都向上无界。不能只说“整列有很大项”，然后默认那个大项的指标自动比刚选的更晚。`)),
 s('proof','Prescribe both a later index and a larger height','用 a_{n_k}>k 给出直接阈值证明','最小合格指标使选择明确。',
 proof('Build a subsequence tending to +∞',String.raw`Assume $(a_n)$ is unbounded above.`,String.raw`Construct increasing $n_k$ with $a_{n_k}\to +\infty $.`,[
 {title:'Choose successive late large terms',body:String.raw`Choose $n_{1}$ with $a_{n_{1}}>1$. Given $n_k$, the tail starting at $n_k+1$ is unbounded above, so choose the least $n_{k+1}>n_k$ with $a_{n_{k+1}}>k+1$.`,why:'尾部引理保证候选非空，自然数良序保证最小选择。'},
 {title:'Verify escape for all selected late terms',body:String.raw`For $H>0$ choose $K\in N$ with $K>H$. Then $k\ge K$ implies $a_{n_k}>k\ge K>H$.`,why:'不是仅个别选中项很大，而是选出子列的全部后项都越过阈值。'}
 ],String.raw`The selected subsequence tends to $+\infty $. Apply this to $-a_n$ for the negative case.`)),
 s('magnitude','Absolute unboundedness has at least one signed direction','两侧若都有界则整体有界','可以进一步选出模长严格增长。',
 p(String.raw`若数列既向上有界又向下有界，就有统一绝对值界。因此绝对值无界至少意味着向上无界或向下无界，得到相应有符号逃逸子列，也就得到模长趋无穷的子列。`),
 p(String.raw`若只想构造模长版本，可递归要求 $|a_{n_{k+1}}|>\operatorname{max}\{k+1,|a_{n_k}|+1\}$ 且指标更晚。每个尾部仍模长无界，保证这种选择可继续。`)),
 s('examples','Escaping pieces can coexist with finite cluster limits','看见一条逃逸路径不决定全部','比较不同指标类别。',
 p(String.raw`$a_{2k}=k$、$a_{2k-1}=0$ 同时有趋正无穷的偶数子列与恒零子列。原列不趋正无穷，也不有限收敛。`),
 p(String.raw`$a_n=(-1)^{n}n$ 则正负两侧都无界，可分别抽出趋 $+\infty $ 与 $-\infty $ 的子列；原列模长趋无穷。两个例子虽然都无界，完整尾部行为不同。`)),
 s('role','Bounded and unbounded sequences have complementary extraction tools','BW 给有限目标，尾部无界给逃逸','不要跨用前提。',
 p(String.raw`实数列有界时可用 BW 提取有限收敛子列；若无界，则存在有符号无穷子列。这个分类帮助检查“只有一个有限聚值却不收敛”的逃逸可能。`),
 p(String.raw`但任意一条子列的结论都不自动变成原列结论。必须额外有单调、Cauchy 或对所有子列的控制，才能从提取结果恢复完整尾部。`))
 ],takeaways:['无界尾部不会被有限删除消除。','递归同时要求指标更晚与数值更大，才得到合法逃逸子列。','绝对值无界至少有一个有符号无界方向。','逃逸子列可以与有限聚值共存，不能代表整列。'],connections:[{id:'sequence-infinity',reason:'提取后需满足完整的阈值尾部定义。'},{id:'subsequence-definition',reason:'递归严格递增指标不可遗漏。'},{id:'unique-cluster',reason:'无界逃逸解释唯一有限聚值条件的失效。'}]
}
];
