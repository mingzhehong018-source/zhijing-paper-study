import type { DeepLesson } from "./lesson-types";
import { p, m, callout, table, proof, visual } from "./lesson-types";

export const completenessLessons: DeepLesson[] = [
  {
    id: "approximation",
    lead: "一条边界如果真是最紧的上界，集合中的值就不能与它隔着一段固定空白。近似性质把“最紧”变成可寻找的见证。",
    minutes: 23,
    sourcePages: [25, 27],
    sourceRefs: ["Definition 3.5, printed p.25", "Consequences (i), printed p.27", "Worked examples and quantifier analysis: teaching expansion"],
    sections: [
      { id: "why-approximation", title: "From leastness to proximity", zh: "把最小上界变成可以找到的点", summary: "上界限制整个集合，逼近条件排除所有更小的上界。", blocks: [
        {"type":"p","text":"沿用效率只能取 (0,1) 的模型：无论把目标定在离 1 多近的位置，只要仍在 1 左侧，就能找到效率越过这个目标。若永远越不过 0.99，1 就不是最紧上界。"},
        {"type":"p","text":"把任意正余量记为 ε，目标写成 s−ε。supremum 的最小性保证这个目标不是上界，因而能选到真正属于 A 且超过它的元素。"},
        p(String.raw`设 $s$ 是集合 $A$ 的一个上界。仅知道所有 $a\in A$ 都满足 $a\le s$，还不能判断 $s$ 是否贴紧集合：例如 $2$ 和 $100$ 都是 $(0,1)$ 的上界，却都留出了多余空间。上确界要求删掉这段多余空间。定义的说法是：任何比 $s$ 小的数都不能继续做上界。`),
        p(String.raw`现在把任意较小的数写成 $s-\varepsilon$，其中 $\varepsilon>0$。它不是上界，展开“不是所有元素都小于等于它”的否定，就得到存在 $a\in A$ 使 $s-\varepsilon<a$。原有的上界条件又给出 $a\le s$。这便是一个宽度由我们指定、一定能碰到集合的窄带 $(s-\varepsilon,s]$。`),
        m(String.raw`s=\sup A\quad\Longleftrightarrow\quad \left[\forall a\in A,\ a\le s\right]\ \land\ \left[\forall\varepsilon>0\ \exists a_\varepsilon\in A:\ s-\varepsilon<a_\varepsilon\le s\right]`),
        p(String.raw`直观上，上界像天花板，逼近条件保证天花板下面没有一整条完全空着的水平带。但这幅图包含两件独立的事实：不能有元素穿过天花板，并且不能把天花板整体降低。只记第二件事，会漏掉定理的一半。`),
      ] },
      { id: "the-characterisation", title: "The epsilon characterisation", zh: "一个等价命题的两个方向", summary: "给定上界后，每个正误差都产生一个集合元素。", blocks: [
        callout("Theorem · Epsilon characterisation", String.raw`Let $\varnothing\ne A\subseteq\mathbb R$ and $s\in\mathbb R$. Then $s=\sup A$ if and only if (i) $s$ is an upper bound of $A$, and (ii) for every $\varepsilon>0$ there exists $a_\varepsilon\in A$ such that $s-\varepsilon<a_\varepsilon\le s$.`),
        proof("Proof · Both directions", String.raw`A nonempty set $A\subseteq\mathbb R$ and a candidate $s\in\mathbb R$.`, String.raw`Prove the equivalence between the supremum definition and conditions (i)–(ii).`, [
          { title: "Construction for the forward direction", body: String.raw`Assume $s=\sup A$. Fix an arbitrary $\varepsilon>0$ and form the smaller number $u=s-\varepsilon$.`, why: String.raw`要证明“每个误差都有见证”，先固定任意误差。构造 $u$ 的目的是使用上确界的最小性，而不是猜一个集合元素。` },
          { title: "Negate the upper-bound predicate", body: String.raw`Since $u<s$, the number $u$ is not an upper bound of $A$. Hence there exists $a_\varepsilon\in A$ with $u<a_\varepsilon$. Since $s$ is an upper bound, $a_\varepsilon\le s$.`, why: String.raw`这里把全称命题的否定准确转成存在命题；右侧不等式来自另一个条件，不能由“接近”自动得到。` },
          { title: "Construction for the reverse direction", body: String.raw`Assume (i)–(ii). Let $b$ be any upper bound of $A$. If $b<s$, choose $\varepsilon=s-b>0$.`, why: String.raw`反向目标是比较所有上界。假设某个上界更小后，误差不再任取，而是精确选择成两个候选数的距离。` },
          { title: "Use the witness against the smaller bound", body: String.raw`Condition (ii) gives $a_\varepsilon\in A$ with $b=s-\varepsilon<a_\varepsilon\le s$. This contradicts $a_\varepsilon\le b$. Thus $s\le b$ for every upper bound $b$.`, why: String.raw`同一个元素既必须在 $b$ 之上，又必须在 $b$ 之下。矛盾排除了所有小于 $s$ 的上界。` },
        ], String.raw`The number $s$ is an upper bound no larger than any other upper bound; therefore $s=\sup A$.`),
        p(String.raw`这个证明只使用有序域中的加减、次序与量词，没有用到实数完备性。因此若集合和候选数都在 $\mathbb Q$ 中，同样成立，但应将误差量词写为 $\varepsilon\in\mathbb Q$ 且 $\varepsilon>0$。它说明“一个已给定的候选数何时是确界”，并不保证这样的候选数一定存在。`),
      ] },
      { id: "quantifier-order", title: "A witness may depend on epsilon", zh: "依赖关系是逼近的核心", summary: "每次换误差可以换点，固定一个点则会强迫最大值出现。", blocks: [
        table(["Statement", "Meaning"], [
          [String.raw`$\forall\varepsilon>0\ \exists a_\varepsilon\in A:\ s-\varepsilon<a_\varepsilon\le s$`, "先给精度，再找到适合该精度的点；不同精度可以使用不同的点。"],
          [String.raw`$\exists a\in A\ \forall\varepsilon>0:\ s-\varepsilon<a\le s$`, "先固定一个点，它对所有精度同时有效；这个点必须恰好等于 s。"],
        ]),
        p(String.raw`第二行为什么强得多：若固定的 $a<s$，就取 $\varepsilon=(s-a)/2$。于是 $s-\varepsilon=(s+a)/2>a$，与要求的严格不等式相反。因此第二行只能由 $a=s\in A$ 实现。再结合全局上界条件，它说的是 $s=\max A$。第一行则允许集合无限接近边界，却永远不取到边界。`),
        p(String.raw`例如 $A=(0,1)$，对于每个 $\varepsilon>0$，令 $\delta=\min\{\varepsilon/2,1/2\}$，取 $a_\varepsilon=1-\delta$。由于 $0<\delta<\varepsilon$ 且 $\delta\le1/2$，这个点属于 $(0,1)$ 并满足 $1-\varepsilon<a_\varepsilon<1$。当误差缩小时，见证点可以继续向右移动；不存在一个固定的内部点适应所有精度。`),
        callout("Quantifier discipline", String.raw`不能把完整谓词中的 $a_\varepsilon\le s$ 删掉后再比较量词。也不能把“每个 ε 有一个点”读成“有一个点适用于每个 ε”。依赖顺序本身就是结论的一部分。`),
      ] },
      { id: "global-bound", title: "Why the upper bound stays separate", zh: "窄带中有点并不控制其他点", summary: "逼近是一种存在性；上界是一种全局限制。", blocks: [
        p(String.raw`即使每个窄带 $(s-\varepsilon,s]$ 都含有集合元素，也不代表整个集合都在 $s$ 以下。存在量词只挑出一个合适的元素，无法禁止另外一些元素远远位于右边。两种量词控制的范围不同，必须分别检查。`),
        callout("Counterexample · Proximity without a global bound", String.raw`Take $A=(0,1)\cup\{2\}$ and $s=1$. For every $\varepsilon>0$, choose $a_\varepsilon=1-\min\{\varepsilon/2,1/2\}$. Then $a_\varepsilon\in A$ and $1-\varepsilon<a_\varepsilon\le1$, but $2\in A$ and $2>1$. Thus $1$ is not an upper bound, and $\sup A=2$.`, "caution"),
        p(String.raw`这个反例保留了逼近谓词的全部不等式，故障仍然发生。错误不在于见证点选得不好，而在于它没有代表所有点。在实际证明中，最可靠的写法是分成两段：先用任意 $a\in A$ 证明 $a\le s$；再用任意 $\varepsilon>0$ 构造一个专门的 $a_\varepsilon$。`),
      ] },
      { id: "infimum-and-errors", title: "Lower edges and error estimates", zh: "反向刻画与可量化的逼近", summary: "下确界使用右侧窄带，同样需要全局下界。", blocks: [
        callout("Theorem · Infimum characterisation", String.raw`Let $\varnothing\ne A\subseteq\mathbb R$ and $t\in\mathbb R$. Then $t=\inf A$ if and only if $t\le a$ for every $a\in A$ and, for every $\varepsilon>0$, there exists $a_\varepsilon\in A$ such that $t\le a_\varepsilon<t+\varepsilon$.`),
        p(String.raw`把集合中每个元素乘以 $-1$，左右次序交换，上确界版本立即变成下确界版本。这里的严格号出现在外侧：我们要求能够进入距离边界小于 $\varepsilon$ 的窄带；边界一侧允许等号，因为确界可能就是集合元素。`),
        m(String.raw`0\le s-a_\varepsilon<\varepsilon,\qquad 0\le a_\varepsilon-t<\varepsilon`),
        p(String.raw`这两个式子把次序信息改写为误差估计。若 $s=\sup A$，对每个正整数 $n$ 选择 $a_n\in A$ 满足 $s-1/n<a_n\le s$，便得到误差小于 $1/n$ 的逼近点。这些点不必递增；如果以后需要单调逼近，可令 $c_n=\max\{a_1,\ldots,a_n\}$。有限个元素的最大值仍是其中一个元素，因此 $c_n\in A$，并且 $c_n$ 递增且误差仍小于 $1/n$。`),
      ] },
      { id: "worked-construction", title: "Designing a witness", zh: "从目标不等式反推元素选择", summary: "把误差条件转成一个可由阿基米德性质满足的指标条件。", blocks: [
        proof("Worked example · A supremum not attained", String.raw`Let $A=\{1-1/n:n\in\mathbb N\}\subseteq\mathbb R$. Use the Archimedean property.`, String.raw`Show that $\sup A=1$ and that $A$ has no maximum.`, [
          { title: "Construction from the desired error", body: String.raw`Fix $\varepsilon>0$. Choose $n\in\mathbb N$ such that $n>1/\varepsilon$, and set $a_\varepsilon=1-1/n$.`, why: String.raw`目标 $1-\varepsilon<1-1/n$ 等价于 $1/n<\varepsilon$。先反推，再由阿基米德性质找到整数，避免盲目猜点。` },
          { title: "Verify both required properties", body: String.raw`Every element $1-1/k$ is less than $1$, so $1$ is an upper bound. The chosen point satisfies $1-\varepsilon<a_\varepsilon<1$. The epsilon characterisation yields $\sup A=1$.`, why: String.raw`先检查全局上界，再检查针对误差的特定元素。两部分共同完成确界证明。` },
          { title: "Separate supremum from maximum", body: String.raw`For every $k\in\mathbb N$, $1-1/k<1-1/(k+1)$, and both numbers lie in $A$. Thus no element of $A$ is a maximum.`, why: String.raw`更大的集合元素可以直接构造，所以不只是说“看上去到不了 1”。确界存在和最大值存在是不同的命题。` },
        ], String.raw`The least upper bound is $1$, but it is not attained by any element of $A$.`),
      ] },
      { id: "higher-view", title: "The prototype of epsilon arguments", zh: "从确界走向极限语言", summary: "先给容许误差，再构造满足它的对象。", blocks: [
        p(String.raw`这节展示了分析学反复使用的句法：对方先给任意精度，我们再依精度选择对象，并证明误差落入要求范围。确界逼近只需要为每个精度找一个集合元素；数列收敛则要求找到一个指标，使之后所有项都符合精度。两者都依赖量词次序，但后者多了对整个尾部的一致控制。`),
        p(String.raw`还要区分逻辑刻画和存在定理。ε 刻画能够验证某个 $s$，完备性才保证在实数中非空有上界的集合必有这样的 $s$。在有理数中，刻画仍然正确，却可能没有任何有理数通过验证。因此这个工具既能证明候选边界正确，也能帮助发现某个数系缺少边界。`),
        callout("Proof architecture", String.raw`“全局界 + 任意精度的见证”是一个可复用的结构。先确定什么必须对所有元素成立，再确定什么可以随误差改变；这比只记住一条公式更有助于组织证明。`),
      ] },
    ],
    takeaways: ["确界的 ε 刻画包含全局上界与任意逼近两个独立条件。", "见证元素可以依赖 ε；若一个固定元素满足所有精度，它必定等于确界。", "ε 刻画验证候选数，完备性保证候选数存在。"],
    connections: [{ id: "supremum", reason: "把最小上界定义改写成可构造的逼近条件。" }, { id: "completeness", reason: "区分确界的刻画与确界的存在。" }, { id: "sequence-limit", reason: "比较依赖精度选择一点与控制整个数列尾部。" }],
  },
  {
  "id": "completeness",
  "lead": "误差可以比任意指定精度更小，精确答案却仍可能不在允许的数系里。完备性关心的是：逼近所指向的边界，有没有一个数能真正接住。",
  "minutes": 25,
  "sourcePages": [
    24,
    27
  ],
  "sourceRefs": [
    "Axiom of Completeness and Remark 3.9, printed p.26",
    "Exercise 3.10, printed p.26",
    "Proof of the infimum property and separator formulation: teaching expansion"
  ],
  "sections": [
    {
      "id": "need-an-axiom",
      "title": "Better approximations, but still no admissible answer",
      "zh": "为什么一直能更精确，仍可能交不出答案？",
      "summary": "把“任意精度可逼近”与“同一数系内存在精确边界”分开。",
      "blocks": [
        {
          "type": "p",
          "text": "假设一个设计任务要求正方形面积恰好为2，但边长只许填写整数之比。填1.4，面积是1.96；填1.41，面积是1.9881；继续寻找分数，可以把面积误差压得越来越小。为什么精度已经任意高，仍可能永远交不出精确答案？"
        },
        {
          "type": "p",
          "text": "原因不靠试算多少位小数来决定。无理性的证明已经排除了所有平方等于2的有理数：分数格式本身无法表示这个边长。然而有理数的加减乘除和次序比较都正常，任意两个不同有理数之间也还有有理数。能运算、能继续插入候选，并没有保证所有边界都在场。"
        },
        {
          "type": "math",
          "tex": "A_{\\mathbb Q}=\\{q\\in\\mathbb Q:q>0,\\ q^2<2\\}."
        },
        {
          "type": "p",
          "text": "这个集合有成员，也有有理上界；缺少的是一个位于有理数内部的最小上界。有理数缺口一节会直接检查每个候选为什么失败，不把尚待构造的平方根当作现成答案。实数的完备性则额外承诺：非空且上方有界的实数集合，一定有实数边界。"
        },
        {
          "type": "callout",
          "title": "Axiom · Completeness of the real numbers",
          "text": "Every nonempty subset $A\\subseteq\\mathbb R$ that is bounded above has a supremum in $\\mathbb R$.",
          "tone": "insight"
        },
        {
          "type": "math",
          "tex": "A\\subseteq\\mathbb R,\\quad A\\ne\\varnothing,\\quad \\exists M\\in\\mathbb R\\ \\forall a\\in A:\\ a\\le M\\quad\\Longrightarrow\\quad \\exists s\\in\\mathbb R:\\ s=\\sup A"
        },
        {
          "type": "p",
          "text": "本课程把实数视为完备有序域，因此这是一条出发点，不是由前面的域公理推导出来的定理。后面可以证明其他表述与它等价，但“等价”仍要明确在哪些背景假设下成立，不能循环地用结论证明公理。"
        },
        {
          "type": "p",
          "text": "还要分清边界属于哪里：完备性保证 s 在实数中，不保证 s 属于原来的候选集合 A。它让边界存在；最优候选是否达到边界，仍是另外的问题。"
        }
      ]
    },
    {
      "id": "three-hypotheses",
      "title": "Every hypothesis has a job",
      "zh": "逐一检查存在定理的输入",
      "summary": "非空、上有界和实数环境各自排除一种障碍。",
      "blocks": [
        {
          "type": "table",
          "headers": [
            "Hypothesis",
            "What it prevents",
            "Failure if omitted"
          ],
          "rows": [
            [
              "$A\\ne\\varnothing$",
              "没有元素可提供底部约束。",
              "$\\varnothing$ 的每个实数都是上界，但不存在最小实数。"
            ],
            [
              "Bounded above",
              "集合不断越过每个有限候选上界。",
              "$\\mathbb R$ 自身无上界；若 $M$ 是候选，$M+1$ 便超过它。"
            ],
            [
              "$A\\subseteq\\mathbb R$; supremum in $\\mathbb R$",
              "边界可能位于所讨论数系之外。",
              "$\\{q\\in\\mathbb Q:q>0,\\ q^2<2\\}$ 在 $\\mathbb Q$ 中无上确界。"
            ]
          ]
        },
        {
          "type": "p",
          "text": "对空集，问题不是找不到上界，而是上界太多：若 $b$ 是一个上界，$b-1$ 也是，所以不可能选出最小者。对向上无界的集合，问题恰好相反：没有任何实数上界可供取最小值。两种失败原因必须分清。"
        },
        {
          "type": "p",
          "text": "“有上界”只要求存在一个上界，不要求我们已经知道最优上界，也不要求集合有下界。譬如 $(-\\infty,3)$ 向下无界，但它仍满足完备性公理的输入条件，并且上确界为 $3$。如果目标只是上确界，额外要求双侧有界会不必要地缩小定理范围。"
        }
      ]
    },
    {
      "id": "infimum-property",
      "title": "Obtaining infima by reflection",
      "zh": "用取负号建立下确界存在性",
      "summary": "上方存在性经由次序反转成为下方存在性。",
      "blocks": [
        {
          "type": "callout",
          "title": "Theorem · Infimum property",
          "text": "Every nonempty subset of $\\mathbb R$ that is bounded below has an infimum in $\\mathbb R$.",
          "tone": "insight"
        },
        {
          "type": "proof",
          "title": "Proof · Reflect the set",
          "given": "Let $A\\subseteq\\mathbb R$ be nonempty and let $\\ell$ be a lower bound of $A$. Assume the completeness axiom.",
          "goal": "Construct $\\inf A$ from a supremum.",
          "steps": [
            {
              "title": "Construction",
              "body": "Define $-A=\\{-a:a\\in A\\}$. This set is nonempty, and $-a\\le-\\ell$ for every $a\\in A$. By completeness, let $s=\\sup(-A)$ and set $t=-s$.",
              "why": "取负号把下界变成上界。必须先验证新集合非空且有上界，才能合法使用公理。"
            },
            {
              "title": "Show that the candidate is a lower bound",
              "body": "For each $a\\in A$, the inequality $-a\\le s$ gives $t=-s\\le a$. Thus $t$ is a lower bound of $A$.",
              "why": "先验证下确界定义的第一半：候选数不能超过任何集合元素。"
            },
            {
              "title": "Compare with every lower bound",
              "body": "If $b$ is any lower bound of $A$, then $-b$ is an upper bound of $-A$. Hence $s\\le-b$, which implies $b\\le-s=t$.",
              "why": "下界 $b$ 是任意的。通过反射后的最小上界性质，得到原集合中的最大下界性质。"
            }
          ],
          "conclusion": "Therefore $\\inf A=-\\sup(-A)$."
        },
        {
          "type": "p",
          "text": "反过来，如果以“每个非空有下界集合都有下确界”为公理，也可以对 $-A$ 应用它，并令 $\\sup A=-\\inf(-A)$。所以这两个存在性原则等价。这里的对称性来自取负号反转次序，不是因为上确界与下确界恰好长得相似。"
        }
      ]
    },
    {
      "id": "existence-versus-attainment",
      "title": "A boundary need not belong to the set",
      "zh": "公理保证实数存在，不保证极值被取得",
      "summary": "确界属于环境数系，最大值还要求属于原集合。",
      "blocks": [
        {
          "type": "p",
          "text": "完备性的结论是 $s\\in\\mathbb R$，并不是 $s\\in A$。对 $A=(0,1)$，$1$ 是上界；若 $b<1$，可以在 $\\max\\{b,0\\}$ 与 $1$ 之间取平均数，它属于 $A$ 且大于 $b$，故 $1$ 是最小上界。然而 $1\\notin A$，因此它不是最大值。"
        },
        {
          "type": "p",
          "text": "另一个例子 $B=\\{1/n:n\\in\\mathbb N\\}$ 有最大值 $1$，但没有最小值：每个 $1/n$ 后面还有更小的 $1/(n+1)$。它的下确界为 $0$；$0$ 属于实数却不属于 $B$。集合可以只取得一端，也可以两端都不取得，完备性在这些情形下一样适用。"
        },
        {
          "type": "callout",
          "title": "Existence is not a formula",
          "text": "知道 $s=\\sup A$ 存在，并不意味着已经拥有它的十进制展开或简洁公式。公理允许先得到一个对象，再用它的定义证明性质；这正是构造根、极限和最优化边界时常用的方式。",
          "tone": "insight"
        }
      ]
    },
    {
      "id": "separators",
      "title": "A separator between two sides",
      "zh": "把没有缺口写成精确命题",
      "summary": "上确界可在彼此有序的两组数之间提供一个实数分界。",
      "blocks": [
        {
          "type": "callout",
          "title": "Theorem · Separator form",
          "text": "Let $L,U\\subseteq\\mathbb R$ be nonempty. If $l\\le u$ for every $l\\in L$ and every $u\\in U$, then there exists $c\\in\\mathbb R$ such that $l\\le c\\le u$ for all $l\\in L$ and $u\\in U$.",
          "tone": "insight"
        },
        {
          "type": "proof",
          "title": "Teaching expansion · Construct a separator",
          "given": "Nonempty sets $L,U\\subseteq\\mathbb R$ satisfy $l\\le u$ for all $l\\in L$, $u\\in U$.",
          "goal": "Find a real number separating the two sets.",
          "steps": [
            {
              "title": "Construction",
              "body": "Choose $u_0\\in U$. It is an upper bound of $L$, so completeness gives $c=\\sup L$.",
              "why": "选一个右侧元素只是为了确认左侧集合有上界；真正构造的分界点是左侧集合的上确界。"
            },
            {
              "title": "Control the left side",
              "body": "Since $c$ is an upper bound of $L$, every $l\\in L$ satisfies $l\\le c$.",
              "why": "这是上确界定义的上界部分。"
            },
            {
              "title": "Control the entire right side",
              "body": "For each $u\\in U$, the hypothesis makes $u$ an upper bound of $L$. The leastness of $c$ yields $c\\le u$.",
              "why": "不能只证明 $c\\le u_0$ 就结束；要分隔两组数，必须对每一个右侧元素重新使用最小性。"
            }
          ],
          "conclusion": "The number $c$ separates $L$ and $U$."
        },
        {
          "type": "p",
          "text": "这个分界点未必唯一。例如 $L=(0,1)$、$U=(2,3)$ 之间的每个 $c\\in[1,2]$ 都能分隔两边。只有当两侧把中间空间压缩到一个位置时，分界才唯一。因此“存在分界”与“唯一分界”依然是两层信息。闭区间套证明会把同样的思想用于所有左端点与所有右端点。"
        }
      ]
    },
    {
      "id": "where-completeness-enters",
      "title": "Locating the completeness step",
      "zh": "在长证明中认出真正的存在性入口",
      "summary": "完备性通常只在关键一行出现，其余步骤负责验证这个对象。",
      "blocks": [
        {
          "type": "p",
          "text": "许多分析证明采用同一个流程。先从问题构造集合，检查它非空、有上界，然后写出 $s=\\sup A$ 存在。接下来再用有序域代数、ε 逼近或反证法，证明 $s$ 具有想要的性质。例如构造平方等于 $2$ 的正实数时，先取平方小于 $2$ 的正数集合，再证明其上确界既不能平方小于 $2$，也不能平方大于 $2$。"
        },
        {
          "type": "p",
          "text": "这个流程有助于避免循环论证。在证明根存在之前，不能用 $\\sqrt2$ 为集合命名后就把它当作已知实数边界；在证明自然数无上界之前，也不能悄悄使用阿基米德性质。一个清楚的依赖链是：完备性保证假定的上确界，ε 刻画提供接近它的自然数，再加一产生矛盾，随后才得到阿基米德性质。"
        },
        {
          "type": "table",
          "headers": [
            "Task",
            "Completeness contributes",
            "Further reasoning contributes"
          ],
          "rows": [
            [
              "Construct a positive root",
              "提供平方小于目标值的集合的确界。",
              "扰动候选数，排除平方过小和过大。"
            ],
            [
              "Prove the nested interval property",
              "提供左端点的上确界。",
              "跨指标比较保证它位于每一个右端点左侧。"
            ],
            [
              "Prove monotone convergence",
              "提供有界值域的上确界。",
              "ε 逼近与单调性把一个接近点变成整个尾部的控制。"
            ]
          ]
        }
      ]
    },
    {
      "id": "not-just-density",
      "title": "Completeness is stronger than density",
      "zh": "处处有点不等于边界齐全",
      "summary": "有理数的稠密性与实数的完备性回答不同问题。",
      "blocks": [
        {
          "type": "p",
          "text": "稠密性处理已经给定的两个不同实数之间是否有某类数；完备性处理某个由集合确定的边界是否存在于当前数系。$\\mathbb Q$ 在 $\\mathbb R$ 中稠密，所以不存在一整段非空实开区间完全没有有理数。但有理数仍然可能漏掉某个分割边界。这不是一个有正长度的空洞，而是缺少一个本应承接两侧次序的点。"
        },
        {
          "type": "p",
          "text": "从更高一层看，完备性把无限多条不等式压缩为一个存在性结论。一个上确界同时回应集合中所有元素与所有上界；一个区间套公共点同时满足无限多个区间约束。有限次计算无法替代这个原则，因此实分析需要在有序域结构之外单独规定它。"
        },
        {
          "type": "callout",
          "title": "Logical boundary",
          "text": "在任意有序域中讨论其他完备性表述时，要逐项说明附加假设。特别是用闭区间套性质反推上确界公理的本课程证明还需要阿基米德性质；不能把这个前提省略。",
          "tone": "insight"
        },
        {
          "type": "p",
          "text": "因此，“数轴有缺口”在这里不是说缺了一段正长度区间。有理数已经能进入每个实数开窗口，却仍会漏掉某个精确边界。这个设计任务把密与完备的差别集中在同一目标上。"
        }
      ]
    }
  ],
  "takeaways": [
    "任意精度的近似不能替代同一数系内的存在保证；密、完备与最优值取得分别回答不同问题。",
    "非空且有上界的实数集合有实上确界，但未必有最大值。",
    "下确界存在性通过取负号得到；分界思想将连接区间套与极限。"
  ],
  "connections": [
    {
      "id": "rational-gap",
      "reason": "用一个具体集合看见有序域为何不自动完备。"
    },
    {
      "id": "root-existence",
      "reason": "把公理提供的确界进一步验证为正平方根。"
    },
    {
      "id": "nested-intervals",
      "reason": "用确界同时满足无限多个闭区间约束。"
    }
  ]
},
  {
    id: "rational-gap",
    lead: "越来越精细的近似，不一定把缺失的精确对象变成现有成员。有理数的缺口揭示了“稠密”仍然不够。",
    minutes: 26,
    sourcePages: [23, 27],
    sourceRefs: ["Theorem 3.3, printed pp.23–24", "Example 3.11, printed p.26", "Rational perturbation proof and Dedekind-boundary interpretation: teaching expansion"],
    sections: [
      { id: "define-without-root", title: "Describe the boundary without naming it", zh: "不先借用根号二", summary: "集合用平方不等式定义，所有输入都已经是有理数。", blocks: [
        {"type":"p","text":"设想测量面积为 2 的正方形边长，只允许用分数记录。分数可以不断逼近边长，但“记录精度任意高”不等于某个分数恰好就是它。"},
        {"type":"p","text":"证明时不先借用尚待建立的平方根对象，而从正有理数中平方小于 2 的集合出发。检查任何候选有理边界为何失败，才能在有理数内部看清缺口。"},
        p(String.raw`如果要证明有理数缺少某个边界，直接写“这个集合的上确界就是 $\sqrt2$”会把关键问题藏起来：$\sqrt2$ 是否已经作为实数存在，又为什么恰好是这个边界。这里从一个只含整数与有理运算的集合开始，使论证不依赖尚未完成的实数构造。`),
        m(String.raw`A=\{q\in\mathbb Q:q>0\ \text{and}\ q^2<2\}`),
        p(String.raw`这个集合非空，因为 $1\in A$。它在 $\mathbb Q$ 中有上界，例如 $2$：如果正有理数 $q\ge2$，则 $q^2\ge4>2$，所以不可能属于 $A$。我们面对的不是空集，也不是无界集，完备性公理在有理数中的对应输入条件完全成立。剩下的问题只在于最小上界能否仍是有理数。`),
        callout("Theorem · A rational set without a rational supremum", String.raw`The set $A=\{q\in\mathbb Q:q>0,\ q^2<2\}$ is nonempty and bounded above in $\mathbb Q$, but has no supremum in $\mathbb Q$.`),
        visual("rational-gap"),
      ] },
      { id: "candidate-trichotomy", title: "Every candidate faces three cases", zh: "让每个有理候选边界接受检查", summary: "平方小于、等于或大于二，穷尽所有候选。", blocks: [
        p(String.raw`假设某个 $s\in\mathbb Q$ 是 $A$ 的上确界。因为 $1\in A$，首先得到 $s\ge1$，这保证接下来所有分母为正，也保证比较平方时可以使用正数的次序。全序性给出恰好三种情形：$s^2<2$、$s^2=2$、$s^2>2$。证明会逐一排除它们。`),
        table(["Candidate", "Required contradiction", "Why it is enough"], [
          [String.raw`$s^2<2$`, String.raw`构造 $r\in A$ 且 $r>s$。`, "这直接否定 s 的上界资格。"],
          [String.raw`$s^2>2$`, String.raw`构造有理上界 $r<s$。`, "这否定 s 在所有有理上界中的最小性。"],
          [String.raw`$s^2=2$`, "证明不存在这样的有理数。", "奇偶性与最简分数互相矛盾。"],
        ]),
        p(String.raw`两侧情形的矛盾不同。平方太小时，我们把候选往右推，找到一个仍在集合内的数。平方太大时，我们把候选往左压，找到一个仍然盖住集合的上界。第二种情形不能只找一个更小的数，还必须证明它确实是所有元素的上界。`),
      ] },
      { id: "rational-perturbation", title: "One rational transformation handles both sides", zh: "用同一个构造控制位移与平方", summary: "构造不需要极限，也不需要先知道目标根。", blocks: [
        p(String.raw`直接尝试 $s+\delta$ 或 $s-\delta$ 时，需要估计展开式中的误差项。这里选择一个特别的分式，使位移和平方误差都有精确的因式分解。由于 $s$ 有理且 $s+2>0$，构造出的 $r$ 自动还是正有理数。`),
        m(String.raw`r=\frac{2s+2}{s+2},\qquad r-s=\frac{2-s^2}{s+2},\qquad r^2-2=\frac{2(s^2-2)}{(s+2)^2}`),
        p(String.raw`第一个差式决定移动方向：如果 $s^2<2$，分子为正，所以 $r>s$；如果 $s^2>2$，则 $r<s$。第二个差式说明平方误差保留符号：原来在 $2$ 下方，变换后仍在下方；原来在上方，变换后仍在上方。因此这个构造向边界移动，却不会穿越边界。`),
        p(String.raw`两个恒等式都可直接验算。第一个将分子合并为 $2s+2-s(s+2)=2-s^2$；第二个展开 $(2s+2)^2-2(s+2)^2$，中间的一次项抵消，留下 $2s^2-4$。这种“选一个让关键项抵消的表达式”是构造证明的常见策略，不是依靠小数近似碰运气。`),
        callout("Construction insight", String.raw`我们并不需要宣称这个变换最自然或最快。证明所需的是三个可检查的性质：结果仍在 $\mathbb Q$，移动方向正确，平方不等式保持正确。找到满足任务的构造，就足以排除候选。`),
      ] },
      { id: "exclude-both-sides", title: "Eliminate the two strict cases", zh: "分别否定上界性与最小性", summary: "使用同一分式，但两个矛盾针对确界定义的不同部分。", blocks: [
        proof("Proof · No candidate can lie on either side", String.raw`Assume $s\in\mathbb Q$ is $\sup_{\mathbb Q}A$. Then $s\ge1$.`, String.raw`Rule out $s^2<2$ and $s^2>2$.`, [
          { title: "Construction", body: String.raw`Set $r=(2s+2)/(s+2)\in\mathbb Q$. Since $s\ge1$, both its numerator and denominator are positive, so $r>0$.`, why: String.raw`先验证构造对象在正确数系内，并且为正。后面的平方比较依赖正性。` },
          { title: "Case one: the square is too small", body: String.raw`If $s^2<2$, then $r-s=(2-s^2)/(s+2)>0$ and $r^2-2=2(s^2-2)/(s+2)^2<0$. Thus $r\in A$ and $r>s$, contradicting that $s$ is an upper bound.`, why: String.raw`同一个点同时满足“属于原集合”和“超过候选上界”，因此直接破坏上界定义。` },
          { title: "Case two: construct a smaller upper bound", body: String.raw`If $s^2>2$, then $0<r<s$ and $r^2>2$. For any $q\in A$, if $q\ge r$ then $q^2\ge r^2>2$, contradicting $q^2<2$. Hence every $q\in A$ satisfies $q<r$.`, why: String.raw`平方大于 2 还需转换为对所有集合元素的比较。由于双方为正，平方保持次序，从而证明 $r$ 真的是上界。` },
          { title: "Contradict leastness", body: String.raw`The rational number $r$ is an upper bound of $A$ with $r<s$. This contradicts the leastness of $s$.`, why: String.raw`候选数即使仍然是上界，也因存在更小的有理上界而不能是上确界。` },
        ], String.raw`Any rational supremum would have to satisfy $s^2=2$.`),
      ] },
      { id: "exclude-equality", title: "The equality case fails by parity", zh: "剩下的边界不能写成最简分数", summary: "不存在有理平方根与实平方根存在是两项不同结论。", blocks: [
        proof("Proof · No rational square equals two", String.raw`Suppose $s\in\mathbb Q$ and $s^2=2$.`, String.raw`Derive a contradiction using a reduced fraction.`, [
          { title: "Construction of a reduced representation", body: String.raw`Write $s=p/q$ with integers $p,q$, $q>0$, and $\gcd(p,q)=1$. Then $p^2=2q^2$.`, why: String.raw`把有理性转化成整数整除信息。选择最简分数让最后发现公因子时产生真正的矛盾。` },
          { title: "The numerator must be even", body: String.raw`The integer $p^2$ is even. An odd integer has an odd square, so $p$ is even. Write $p=2k$.`, why: String.raw`“平方偶则原数偶”的依据是奇数平方仍为奇数；不是把平方根运算用于整除关系。` },
          { title: "The denominator must also be even", body: String.raw`Substituting $p=2k$ into $p^2=2q^2$ gives $q^2=2k^2$. Hence $q$ is even as well. Thus $p$ and $q$ share the factor $2$, contradicting $\gcd(p,q)=1$.`, why: String.raw`同一奇偶性论证传到分母，使最简表示不可能存在。` },
        ], String.raw`There is no $s\in\mathbb Q$ with $s^2=2$. Together with the two strict cases, this proves that $A$ has no supremum in $\mathbb Q$.`),
        p(String.raw`这一步只说有理数无法承载目标边界，没有证明另一个数系中一定存在这个边界。要得到正实数 $s$ 满足 $s^2=2$，仍需使用实数完备性构造确界，再排除两种严格不等式。只有完成存在性之后，才可以把这个正实数记作 $\sqrt2$。`),
      ] },
      { id: "gap-versus-density", title: "A missing boundary is not an empty interval", zh: "精确理解有理数的缺口", summary: "有理数稠密，却不包含每个戴德金分界。", blocks: [
        p(String.raw`“有理数有缺口”容易被误听成“数轴上有一小段区间完全没有有理数”。这是错误的：有理数在实数中稠密，每个非空实开区间都有有理数。在有理数内部，任意两个不同有理数的平均数也仍是有理数。无论从哪一侧接近，都不会遇到一个最后的有理数或最靠近边界的有理数。`),
        p(String.raw`这里缺少的是一种次序分割的边界，而不是正长度的空白。可以把有理数分成左侧 $L=\{q\in\mathbb Q:q\le0\text{ or }q^2<2\}$ 与右侧 $U=\{q\in\mathbb Q:q>0,\ q^2>2\}$。由于没有有理数平方等于 $2$，两侧覆盖所有有理数；每个左侧数都小于每个右侧数，但没有一个有理数能够担当它们共同逼近的分界。`),
        p(String.raw`这就是戴德金分割观点的雏形：用已经存在的数描述一个边界，再问数系是否包含承接它的数。完整的实数构造超出本节范围，但这个例子已经解释为什么“无限细密”与“完备”是不同性质。可数性又是另一回事：它讨论能否列成清单，而不讨论间隔或边界。`),
      ] },
      { id: "higher-structure", title: "What this counterexample proves", zh: "从一个集合区分两种数系", summary: "失败发生在存在性公理，而不是有理运算或次序规则。", blocks: [
        p(String.raw`整个反证过程中，我们只做了有理运算与整数奇偶性推理。没有哪条有序域规则失效：恰恰是因为这些规则有效，才使每个有理候选都能被精确地排除。因此 $\mathbb Q$ 是一个完整满足有序域运算结构、却不满足上确界完备性的例子。它严格说明后者不是前者的自动推论。`),
        p(String.raw`把同一个 $A$ 放到 $\mathbb R$ 中，非空与有上界依然成立，实数完备性便提供实上确界。环境改变了“允许哪些数作为候选边界”，没有改变 $A$ 中的有理元素。因此写 $\sup_{\mathbb Q}A$ 与 $\sup_{\mathbb R}A$ 可以提醒自己：确界的存在性相对于所讨论的数系。`),
        callout("Transferable method", String.raw`要证明候选边界不成立，先判断需破坏哪一条定义：寻找更大的集合元素，或寻找更小的上界。这个二分策略之后也会用于根的存在性、函数极值与单调极限。`),
      ] },
    ],
    takeaways: ["集合 {q∈ℚ:q>0,q²<2} 非空且有有理上界，却没有有理上确界。", "平方太小会失去上界性，平方太大会失去最小性，平方恰为二被奇偶性排除。", "有理数缺少的是分割边界；稠密性排除了空开区间，却不保证完备。"],
    connections: [{ id: "ordered-field", reason: "有理数满足有序域公理而不满足完备性。" }, { id: "root-existence", reason: "用实数完备性补上这项边界的存在性。" }, { id: "rational-density", reason: "区分任意区间有点与每个分割有边界。" }],
  },
  {
    id: "real-intervals",
    lead: "如果两个状态都允许，它们之间的每个中间状态也允许，这种“不漏中间”的结构才是区间的本质。",
    minutes: 20,
    sourcePages: [30, 31],
    sourceRefs: ["Definition 3.17, printed p.31", "Degenerate intervals, order-convexity, and intersection proof: teaching expansion"],
    sections: [
      { id: "between-points", title: "Intervals preserve everything in between", zh: "区间的本质是中间不漏点", summary: "用次序性质统一有界、无界和退化情形。", blocks: [
        {"type":"p","text":"假设设备允许温度从 10 到 20 度连续调节，而不是只允许 10、15、20 三档。两种规则即使共享端点，允许状态的集合也完全不同。"},
        {"type":"p","text":"将温度理想化为实数；interval 要求任意两个集合成员之间的所有实数也属于集合。端点是否允许由括号决定，中间不能漏点由区间性质决定。"},
        p(String.raw`在实数轴上，区间表达连续的一段允许位置。如果两个允许的位置之间漏掉一个数，得到的集合便不再是一个区间。这个“中间不漏点”的性质比具体括号更根本，因为它同时描述有限区间、射线、整条实线和只有一个点的集合。`),
        callout("Definition · Interval", String.raw`A set $I\subseteq\mathbb R$ is an interval if, whenever $x,y\in I$ and $x<z<y$, one has $z\in I$. This order-convexity condition also allows the empty set and singleton sets.`),
        p(String.raw`例如 $[0,2]$ 包含 $0$ 和 $2$ 之间的每个实数，所以是区间；$[0,1]\cup[2,3]$ 不是，因为 $1,2$ 属于它，$3/2$ 却不属于它。$\mathbb Q$ 作为 $\mathbb R$ 的子集也不是区间：即使它稠密，两个有理数之间仍有不属于它的无理数。稠密只要求中间找得到点，区间要求中间每个点都在。`),
      ] },
      { id: "four-bounded-forms", title: "Four ways to treat finite endpoints", zh: "四种有限端点约定", summary: "方括号包括端点，圆括号排除端点。", blocks: [
        callout("Definition · Bounded intervals", String.raw`For real numbers $a<b$, define $[a,b]=\{x\in\mathbb R:a\le x\le b\}$, $(a,b)=\{x\in\mathbb R:a<x<b\}$, $[a,b)=\{x\in\mathbb R:a\le x<b\}$, and $(a,b]=\{x\in\mathbb R:a<x\le b\}$.`),
        table(["Interval", "Left endpoint", "Right endpoint", "Extrema for a < b"], [
          [String.raw`$[a,b]$`, "included", "included", String.raw`$\min=a,\ \max=b$`],
          [String.raw`$(a,b)$`, "excluded", "excluded", "no minimum; no maximum"],
          [String.raw`$[a,b)$`, "included", "excluded", String.raw`$\min=a$; no maximum`],
          [String.raw`$(a,b]$`, "excluded", "included", String.raw`no minimum; $\max=b$`],
        ]),
        p(String.raw`这四个非空区间的下确界都是 $a$，上确界都是 $b$。改变括号不会改变边界的位置，却会改变边界是否被集合取得。以 $(a,b)$ 为例，任意内部点 $x$ 都有更大的内部点 $(x+b)/2$ 和更小的内部点 $(a+x)/2$，所以它不可能有最大值或最小值。`),
        p(String.raw`括号也必须与文字和不等式保持一致。$[a,b)$ 的右端点被排除，通常称为右半开或左闭右开区间；“半开”不意味着只保留了一半长度，而是描述两端不同的归属约定。`),
      ] },
      { id: "degenerate-and-empty", title: "Degenerate and empty intervals", zh: "端点相等时发生什么", summary: "一个点与没有点，必须由不等式分别判断。", blocks: [
        p(String.raw`当 $a=b$ 时，不应继续凭图形猜测。把端点代入集合定义：$a\le x\le a$ 强迫 $x=a$，因此 $[a,a]=\{a\}$；而 $a<x<a$ 不可能成立，所以 $(a,a)=\varnothing$。同理，$[a,a)$ 和 $(a,a]$ 都是空集，因为各自至少包含一个不可能与另一侧同时成立的严格不等式。`),
        m(String.raw`[a,a]=\{a\},\qquad (a,a)=[a,a)=(a,a]=\varnothing`),
        p(String.raw`单点集满足区间的中间不漏点性质，因为其中根本没有两个不同的点可以夹住第三点；空集同样如此。这叫作全称条件的空真，并不意味着空集有端点或确界。标准实数确界理论下，空集没有实上确界或实下确界。`),
        p(String.raw`本课的有限端点写法通常约定 $a\le b$。若有人按集合描述公式扩展到 $a>b$，这四个集合都会为空；这是一种记号扩展，需要讲清约定。闭区间套中的“非空闭区间”则明确要求 $a_n\le b_n$，允许零长度的单点区间，但不允许空区间。`),
      ] },
      { id: "infinite-endpoints", title: "Infinity marks a direction", zh: "无穷表示无界延伸", summary: "正负无穷不是实数，也不是区间中的元素。", blocks: [
        table(["Notation", "Set-builder meaning", "Finite boundary"], [
          [String.raw`$(a,\infty)$`, String.raw`$\{x\in\mathbb R:x>a\}$`, "a excluded"],
          [String.raw`$[a,\infty)$`, String.raw`$\{x\in\mathbb R:x\ge a\}$`, "a included"],
          [String.raw`$(-\infty,b)$`, String.raw`$\{x\in\mathbb R:x<b\}$`, "b excluded"],
          [String.raw`$(-\infty,b]$`, String.raw`$\{x\in\mathbb R:x\le b\}$`, "b included"],
          [String.raw`$(-\infty,\infty)$`, String.raw`$\mathbb R$`, "no finite endpoint"],
        ]),
        p(String.raw`圆括号出现在无穷一侧，不是因为那里有一个被我们排除的实数，而是因为 $\pm\infty$ 根本不是实数元素。“向正无穷延伸”表示没有任何实数能够成为上界；它没有一个最后的位置。写 $[a,+\infty]$ 并把 $+\infty$ 当成区间元素，不属于本课的实数区间约定。`),
        callout("Endpoint notation and closed sets", String.raw`区间 $[a,\infty)$ 虽然有一个圆括号，但它在 $\mathbb R$ 的拓扑意义下是闭集。有限端点的括号能反映是否保留有限边界；无穷方向的括号不能被机械地当成“这个集合不是闭集”。`, "caution"),
      ] },
      { id: "intersection-structure", title: "Intersections keep the interval structure", zh: "用任意中间点证明区间交仍是区间", summary: "交集可能为空；但它不会在中间挖洞。", blocks: [
        proof("Teaching expansion · Intersections of intervals", String.raw`Let $\{I_\lambda\}_{\lambda\in\Lambda}$ be a family of intervals in $\mathbb R$.`, String.raw`Show that $J=\bigcap_{\lambda\in\Lambda}I_\lambda$ is an interval, possibly empty.`, [
          { title: "Construction of an arbitrary intermediate point", body: String.raw`Take any $x,y\in J$ and any $z\in\mathbb R$ such that $x<z<y$.`, why: String.raw`要证明区间性质，就从交集中任意两个点出发，并固定任意一个中间点。若没有两个不同点，定义自动满足。` },
          { title: "Work inside each interval", body: String.raw`For every $\lambda\in\Lambda$, both $x$ and $y$ belong to $I_\lambda$. Since $I_\lambda$ is an interval, $z\in I_\lambda$.`, why: String.raw`交集成员意味着对每个指标都成立，因此同一个中间点能逐一进入所有区间。` },
          { title: "Return to the intersection", body: String.raw`Since $z\in I_\lambda$ for every $\lambda\in\Lambda$, one has $z\in J$.`, why: String.raw`把所有逐项成员关系重新合并成一个交集成员关系。` },
        ], String.raw`The intersection is order-convex and hence is an interval. This statement alone does not imply that the intersection is nonempty.`),
        p(String.raw`例如 $[0,1]\cap[2,3]=\varnothing$，所以保持区间结构不等于保证公共点。两个区间的并也不一定是区间：只有当并集没有留下中间空隙时才成立。集合运算的结论要靠定义证明，不能只根据集合名称推断。`),
      ] },
      { id: "length-versus-location", title: "Length does not determine inclusion", zh: "长度和位置是不同信息", summary: "区间套需要两端同时向内，单看长度会丢失方向。", blocks: [
        p(String.raw`有界闭区间 $[a,b]$ 的长度是 $b-a\ge0$。长度只记录两端间的距离，不记录区间放在哪里。比如 $[0,2]$ 比 $[3,4]$ 长，但前者并不包含后者。即使一列区间长度趋于零，它们仍可能不停移动，彼此没有公共点。`),
        m(String.raw`[c,d]\subseteq[a,b]\quad\Longleftrightarrow\quad a\le c\le d\le b\qquad(c\le d)`),
        p(String.raw`这个包含判据把“更靠里面”分解成两项：左端点不能向左逃走，右端点不能向右逃走。条件 $c\le d$ 则保证被包含区间非空。下一节中的嵌套区间就是反复应用这个判据，使左端点向右走、右端点向左走。`),
        callout("Geometric distinction", String.raw`长度描述精度，位置描述约束。缩短误差范围需要控制长度；保留之前的限制需要控制包含关系。二分法同时维护这两项，才能把近似过程转化成可靠的存在性证明。`),
      ] },
      { id: "boundary-role", title: "Why endpoint membership matters later", zh: "端点归属决定无限交的命运", summary: "闭区间保留逼近时可能留下的边界。", blocks: [
        p(String.raw`考虑 $[0,1/n]$ 与 $(0,1/n]$。每一项看起来只差一个点，但所有闭区间共同保留 $0$，而所有半开区间的交集为空。原因是任何正数 $x$ 都会在 $n$ 足够大时超过 $1/n$；非正数又不属于半开区间。于是唯一可能留下的边界恰好被删除了。`),
        p(String.raw`这说明“去掉单独一个端点”在无限过程里可能改变存在性结论。有限画图通常难以暴露这个差别，因为每一步都有很多点；真正的公共点必须在全部步骤之后仍然保留。闭区间套定理将用完备性证明，这种保留端点、双侧有界、逐层嵌套的结构确实足够。`),
        p(String.raw`从更高的角度看，实数区间是次序和拓扑相遇的最简单对象。它们的中间不漏点性质会连接到连通性；闭且有界的条件会连接到紧致性；端点递进的区间套会连接到存在性和不可数性证明。本节的集合定义是这些结论共同的起点。`),
      ] },
    ],
    takeaways: ["区间包含其任意两点之间的所有实数，稠密集合未必是区间。", "端点相等时闭区间是单点集，其余三种有限形式为空。", "无穷表示无界方向；长度变小不能替代区间嵌套。"],
    connections: [{ id: "nested", reason: "把包含关系翻译成左右端点的单调变化。" }, { id: "maximum-minimum", reason: "区间括号决定确界是否被集合取得。" }, { id: "connected", reason: "中间不漏点的次序性质将对应实数上的连通性。" }],
  },
  {
    id: "nested",
    lead: "不断增加限制，应该只排除旧候选，而不把已经淘汰的对象重新加回。嵌套记录的就是这种单向收缩。",
    minutes: 21,
    sourcePages: [31, 32],
    sourceRefs: ["Nested family in Theorem 3.18, printed p.31", "Exercise 3.19, printed p.32", "Cross-index lemma and finite-intersection discussion: teaching expansion"],
    sections: [
      { id: "nested-definition", title: "Successive constraints", zh: "每一层保留前面全部条件", summary: "递减指集合包含，不是元素值或集合长度的变化。", blocks: [
        {"type":"p","text":"设想第一轮保留所有可用场地，第二轮剔除太远的，第三轮再剔除容量不足的。后轮候选都来自前轮，名单可以暂时不变，但不能换入此前已排除的场地。"},
        {"type":"p","text":"把各轮剩余集合写成 E_n，方向是 $E_{n+1}\\subseteq E_n$。每轮都非空与最终存在一个通过全部轮次的候选，仍是不同的保证。"},
        callout("Definition · Decreasing nested sets", String.raw`A sequence of sets $(E_n)_{n\in\mathbb N}$ is decreasing and nested if $E_{n+1}\subseteq E_n$ for every $n\in\mathbb N$. Equivalently, $E_m\subseteq E_n$ whenever $m\ge n$.`),
        p(String.raw`如果 $E_n$ 表示第 $n$ 步仍然允许的候选对象，嵌套就是说后来只排除候选，不重新加入先前已经排除的候选。属于后面一层的对象会自动满足所有较早限制。符号方向尤其要注意：指标越来越大，集合却越来越小，写成 $E_1\supseteq E_2\supseteq E_3\supseteq\cdots$。`),
        p(String.raw`集合相等也允许，所以嵌套不要求每一步都严格缩小。常数列 $E_n=[0,1]$ 是嵌套的。还有递增嵌套 $E_n\subseteq E_{n+1}$ 的约定，但闭区间套讨论的是递减方向；不说明方向，只说“越来越多层”容易掩盖真正的包含关系。`),
      ] },
      { id: "quantifiers-in-intersection", title: "One point for all stages", zh: "所有阶段各有点与有一个公共点", summary: "无限交集把逐项存在改成同一对象满足所有约束。", blocks: [
        m(String.raw`x\in\bigcap_{n\in\mathbb N}E_n\quad\Longleftrightarrow\quad\forall n\in\mathbb N,\ x\in E_n`),
        table(["Statement", "Meaning"], [
          [String.raw`$\forall n\in\mathbb N\ \exists x_n\in E_n$`, "每一层各有一个对象；对象可以随层数改变。"],
          [String.raw`$\exists x\ \forall n\in\mathbb N:\ x\in E_n$`, "同一个对象必须留在所有层中，即无限交集非空。"],
        ]),
        p(String.raw`从第一行到第二行不能直接交换量词。例子 $E_n=(0,1/n)$ 中，$x_n=1/(2n)$ 每次都能作见证；但任意固定正数最终会超过右端点，零又始终被排除，所以没有共同见证。嵌套只是让条件彼此越来越严格，不能独自补上缺失的边界。`),
        p(String.raw`这也解释了为什么无穷多个非空集合的交可能为空。每一步“还有剩余”是一个有限时刻的事实；公共点要求存在一个对象永远不被删除，是更强的整体结论。闭区间套定理需要额外的几何与完备性条件来跨过这道量词障碍。`),
      ] },
      { id: "endpoints", title: "Nested intervals move their endpoints inward", zh: "端点必须满足完整的夹持关系", summary: "左端点递增、右端点递减，并且每个区间非空。", blocks: [
        callout("Proposition · Endpoint criterion", String.raw`Let $I_n=[a_n,b_n]$ with $a_n\le b_n$. Then $I_{n+1}\subseteq I_n$ if and only if $a_n\le a_{n+1}\le b_{n+1}\le b_n$.`),
        p(String.raw`必要性来自两个端点都属于后一个区间，因此也必须属于前一个区间。充分性则来自传递性：若 $a_{n+1}\le x\le b_{n+1}$，把完整链条接起来便得到 $a_n\le x\le b_n$。这个短论证说明端点不是图上大致向内移动，而是需要满足具体的不等式。`),
        visual("nested"),
        p(String.raw`仅说 $a_n$ 递增、$b_n$ 递减仍要保留 $a_n\le b_n$，否则端点可能交叉而产生空区间。合法的区间套允许两端最终相遇；一旦某项成为单点 $[c,c]$，后续每个非空子区间也只能是同一个单点。`),
      ] },
      { id: "cross-index", title: "Every left endpoint lies below every right endpoint", zh: "跨指标不等式是区间套证明的关节", summary: "同下标比较不够；用共同的较后阶段连接任意两个指标。", blocks: [
        proof("Lemma · Cross-index comparison", String.raw`The nonempty intervals $I_n=[a_n,b_n]$ are nested: $I_{n+1}\subseteq I_n$.`, String.raw`Show that $a_m\le b_n$ for every pair $m,n\in\mathbb N$.`, [
          { title: "Construction of a common later index", body: String.raw`Fix arbitrary $m,n\in\mathbb N$ and set $k=\max\{m,n\}$.`, why: String.raw`两个端点可能来自不同阶段，先选一个同时晚于这两个阶段的区间，把它们放到同一个比较框架中。` },
          { title: "Use nesting on both sides", body: String.raw`Since $k\ge m$ and $k\ge n$, nesting yields $a_m\le a_k$ and $b_k\le b_n$. Since $I_k$ is nonempty, $a_k\le b_k$.`, why: String.raw`左端点随指标不减，右端点随指标不增；中间的不等式由非空性提供。三个条件各有自己的作用。` },
          { title: "Join the inequalities", body: String.raw`Consequently, $a_m\le a_k\le b_k\le b_n$.`, why: String.raw`链条将任意左端点与任意右端点连接，而不只比较同一层的端点。` },
        ], String.raw`Every right endpoint $b_n$ is an upper bound of the entire set $\{a_m:m\in\mathbb N\}$.`),
        p(String.raw`这条结论比 $a_n\le b_n$ 强得多。后者仅保证每个单独区间非空，不能说明一个固定右端点盖住所有左端点。即将取左端点集合的上确界时，恰恰需要整个集合的上界。因此这不是可省略的技术细节，而是从逐项约束通向统一候选点的关键。`),
      ] },
      { id: "finite-versus-infinite", title: "Finite compatibility comes for free", zh: "有限交等于最晚的一层", summary: "有限阶段总能落到一个最小集合，无限阶段没有最后一层。", blocks: [
        m(String.raw`\bigcap_{n=1}^{N}E_n=E_N\qquad\text{for a decreasing nested family}`),
        p(String.raw`因为 $E_N$ 包含于此前所有集合，所以它的每个元素都属于有限交；反过来，属于有限交当然必须属于其中的 $E_N$。这就证明了等式。只要每层非空，任意有限多个阶段便一定兼容。即使选择的指标不是连续的，取其中最大的指标也能得到同样结论。`),
        p(String.raw`无穷交无法这样处理，因为自然数没有最大指标，不存在一个“最后的集合”自动代表所有约束。$E_n=(0,1/n]$ 的每个有限交都是非空的 $(0,1/N]$，无限交却为空：正数会被足够靠后的上界排除，零和负数从一开始就不在集合里。`),
        callout("Finite is not infinite", String.raw`“所有有限交非空”是值得保留的重要结构，但一般情况下不能直接推出无限交非空。后续紧致性理论会说明，在哪些额外条件下能够完成这个推论。`),
      ] },
      { id: "shrinking-and-moving", title: "Shrinking size does not create nesting", zh: "长度缩小与集合包含必须分开验证", summary: "一个区间可以越来越短，同时一直向远处移动。", blocks: [
        p(String.raw`取 $I_n=[n,n+1/n]$。每个区间闭、有界、非空，长度 $1/n$ 趋于零。但是 $I_2=[2,5/2]$ 不包含于 $I_1=[1,2]$；后面的区间向右移动而不是留在前面里面。更直接地，$I_1\cap I_3=\varnothing$，所以全体交集为空。长度趋零没有修复缺失的包含关系。`),
        p(String.raw`反方向也不成立：嵌套不保证长度趋零。$I_n=[0,1+1/n]$ 逐层嵌套，长度却趋于 $1$，公共部分是整个 $[0,1]$。证明交集恰为 $[0,1]$ 时，一方面所有这些点都属于每层；另一方面若 $x>1$，由阿基米德性质取 $1/n<x-1$，便得到 $x>1+1/n$，从某层开始被排除。负数则始终被左端点排除。`),
        table(["Property", "Controls", "Does not by itself ensure"], [
          ["Nesting", "后续约束保留前面约束。", "公共点存在，或公共点唯一。"],
          ["Lengths tend to zero", "同层内任意两点的距离最终很小。", "不同层的位置兼容，或交集非空。"],
          ["Nonempty, closed, bounded real intervals plus nesting", "所有条件共同启动区间套定理。", "唯一性仍需额外的长度信息。"],
        ]),
      ] },
      { id: "preparing-existence", title: "From nested geometry to completeness", zh: "把几何限制交给确界处理", summary: "先找可统一比较的端点集合，再调用实数存在性。", blocks: [
        p(String.raw`对非空闭区间套，令 $A=\{a_n:n\in\mathbb N\}$。它非空，而且跨指标比较表明每个 $b_n$ 都是 $A$ 的上界。完备性于是给出 $\alpha=\sup A$。由于 $\alpha$ 大于等于每个左端点，又小于等于每一个右端点，它恰好成为所有阶段共用的点。`),
        p(String.raw`这条思路也解释为什么不能从“都是闭集”就随手照搬区间端点证明。一般闭集可能有洞，两个极端位置之间的点未必属于集合，所以满足端点不等式并不一定保证成员关系。非空嵌套紧集确实有更一般的公共点定理，但它是需要相应假设与证明的推广，不能当作这里区间形式的原句。`),
        p(String.raw`嵌套的更高层含义是把逐步筛选组织成一套不会自相矛盾的约束。闭区间的结构让全部约束可以由两端压缩表示，完备性则保证无限筛选之后还留有对象。这一组合之后会用于寻找零点、构造不可枚举的实数，以及从有界数列中提取收敛行为。`),
      ] },
    ],
    takeaways: ["嵌套表示后项包含于前项，允许相等；长度变小是另一项性质。", "任意左端点不超过任意右端点，须通过共同较后指标证明。", "有限交非空不自动推出无限交非空；实闭区间还需完备性提供公共点。"],
    connections: [{ id: "indexed-sets", reason: "把公共点翻译成一个对象满足所有指标的成员关系。" }, { id: "nested-intervals", reason: "端点比较为确界构造公共点准备全部输入。" }, { id: "compact", reason: "把有限兼容提升为无限公共点，需要额外的紧致结构。" }],
  },
  {
    id: "nested-intervals",
    lead: "每一轮都有幸存者，为什么可能没有任何一个候选能坚持到全部轮次？逐轮可行，与同时满足无限约束之间，还隔着一个存在性问题。",
    minutes: 33,
    sourcePages: [31, 32],
    sourceRefs: ["Theorem 3.18, printed p.31", "Exercises 3.19–3.20, printed p.32", "Full cross-index proof, exact intersection, uniqueness, and repaired converse: teaching expansion"],
    sections: [
      {
  "id": "statement-and-purpose",
  "title": "A different survivor each time is not a common survivor",
  "zh": "先让每轮都有解，再找永久有效的见证",
  "summary": "只改变端点是否保留，观察哪一个候选终于能留下。",
  "blocks": [
    {
      "type": "p",
      "text": "第n轮只保留0<x<1/n。每轮都能选出一个候选，但它是否必须随轮数改变？下面先看排除端点的情况，再保留端点，比较“前几层有共同点”与“所有层有共同点”。"
    },
    {
      "type": "visual",
      "kind": "nested-repair"
    },
    {
      "type": "p",
      "text": "没有共同点的原因现在具体了：任意固定正数迟早被排除，唯一可能的边界0又不被允许。把端点补回来，就为这列区间保住了0。要把这个观察推广到任意区间套，还需保留其余假设："
    },
    {
      "type": "callout",
      "title": "Theorem 3.18 · Nested Interval Property",
      "text": "Let $I_n=[a_n,b_n]$ be nonempty bounded closed intervals in $\\mathbb R$, with $I_{n+1}\\subseteq I_n$ for every $n\\in\\mathbb N$. Then $\\bigcap_{n\\in\\mathbb N}I_n\\ne\\varnothing$.",
      "tone": "insight"
    },
    {
      "type": "p",
      "text": "长度趋零另外负责共同点唯一，并不负责整个存在性保证。后面用所有左端点的上确界构造公共点，再分别检验存在、唯一与各条件的作用。"
    }
  ]
},
      {
  "id": "construct-the-point",
  "title": "Build a common point from the left endpoints",
  "zh": "上确界同时回应全部区间",
  "summary": "先证明每个右端点都是全部左端点的上界。",
  "blocks": [
    {
      "type": "p",
      "text": "要找一个能活过全部轮次的点，就需要它同时不低于所有左端点、又不高于任何右端点。先把全部左端点收起来取上确界：这个选择不是猜出的中点，而是对所有左侧约束的统一回应。"
    },
    {
      "type": "proof",
      "title": "Proof · Completeness gives a common point",
      "given": "The intervals $I_n=[a_n,b_n]$ are nonempty, bounded, closed, and nested in $\\mathbb R$. Assume the completeness axiom.",
      "goal": "Construct $\\alpha\\in\\bigcap_{n\\in\\mathbb N}I_n$.",
      "steps": [
        {
          "title": "Construction of the endpoint set",
          "body": "Let $A=\\{a_n:n\\in\\mathbb N\\}$. To compare arbitrary indices $m,n$, set $k=\\max\\{m,n\\}$.",
          "why": "要取左端点集合的确界，必须知道整个集合有上界。任意两个指标之间的关系需要一个共同较后的阶段来连接。"
        },
        {
          "title": "Establish the cross-index inequality",
          "body": "Nesting and nonemptiness give $a_m\\le a_k\\le b_k\\le b_n$. Thus $a_m\\le b_n$ for every $m,n\\in\\mathbb N$.",
          "why": "这一步明确证明每个 $b_n$ 都能盖住所有左端点；只写 $a_n\\le b_n$ 无法得到这个结论。"
        },
        {
          "title": "Invoke completeness",
          "body": "The set $A$ is nonempty and bounded above by $b_1$. Therefore $\\alpha=\\sup A$ exists in $\\mathbb R$.",
          "why": "这是证明中调用实数完备性的地方：先核查两个假设，再得到一个真正存在的实数候选点。"
        },
        {
          "title": "Verify membership in every interval",
          "body": "For any fixed $n$, the upper-bound property of $\\alpha$ gives $a_n\\le\\alpha$. Since $b_n$ is an upper bound of all of $A$, leastness gives $\\alpha\\le b_n$. Thus $\\alpha\\in[a_n,b_n]$.",
          "why": "候选点在每个左端点右侧，同时在每个右端点左侧。闭区间允许等号，所以这两项不等式足以保证成员关系。"
        }
      ],
      "conclusion": "The same real number $\\alpha$ belongs to every $I_n$, so the intersection is nonempty."
    },
    {
      "type": "callout",
      "title": "Do not skip the cross-index step",
      "text": "从 $\\alpha\\le b_1$ 不能直接推出 $\\alpha\\le b_n$ 对所有 $n$ 成立。正确理由是：先对任意 $m,n$ 证明 $a_m\\le b_n$，再把每个 $b_n$ 识别成整个左端点集合的上界。",
      "tone": "caution"
    }
  ]
},
      { id: "exact-intersection", title: "Identify the entire intersection", zh: "交集恰好由两个确界确定", summary: "不仅找得到点，还能证明所有公共点组成哪个闭区间。", blocks: [
        callout("Theorem · Exact intersection", String.raw`Under the hypotheses above, let $\alpha=\sup\{a_n:n\in\mathbb N\}$ and $\beta=\inf\{b_n:n\in\mathbb N\}$. Then $\alpha\le\beta$ and $\bigcap_{n\in\mathbb N}[a_n,b_n]=[\alpha,\beta]$.`),
        proof("Teaching expansion · Prove both inclusions", String.raw`A nonempty nested family $[a_n,b_n]$ with real finite endpoints. The cross-index inequality $a_m\le b_n$ has been established.`, String.raw`Show that the intersection equals $[\alpha,\beta]$.`, [
          { title: "Construction of the two boundaries", body: String.raw`Let $\alpha=\sup\{a_n\}$ and $\beta=\inf\{b_n\}$. The latter exists because $\{b_n\}$ is nonempty and bounded below by $a_1$. Since $\alpha\le b_n$ for every $n$, $\alpha$ is a lower bound of $\{b_n\}$, so $\alpha\le\beta$.`, why: String.raw`先保证右端点下确界存在，再用最大下界性质比较两个新边界。这也说明 $[\alpha,\beta]$ 非空。` },
          { title: "Every point between the boundaries is common", body: String.raw`If $x\in[\alpha,\beta]$, then for every $n$, $a_n\le\alpha\le x\le\beta\le b_n$. Hence $x\in\bigcap_n[a_n,b_n]$.`, why: String.raw`这给出一个方向的包含，证明边界之间没有任何点被某层排除。` },
          { title: "Every common point lies between the boundaries", body: String.raw`If $x\in\bigcap_n[a_n,b_n]$, then $a_n\le x$ for every $n$, so $x$ is an upper bound of $\{a_n\}$ and $\alpha\le x$. Also $x\le b_n$ for every $n$, so $x$ is a lower bound of $\{b_n\}$ and $x\le\beta$.`, why: String.raw`反方向必须证明：仅展示一个闭区间包含于交集，还不足以识别整个交集。确界的最优性排除了额外公共点。` },
        ], String.raw`Both inclusions hold; therefore $\bigcap_n[a_n,b_n]=[\alpha,\beta]$.`),
      ] },
      {
  "id": "when-unique",
  "title": "Vanishing lengths give uniqueness",
  "zh": "长度趋零负责唯一性，不负责存在性",
  "summary": "两个不同公共点之间的固定距离无法装进任意窄区间。",
  "blocks": [
    {
      "type": "callout",
      "title": "Corollary · A unique common point",
      "text": "If, in addition, $b_n-a_n\\to0$, then $\\bigcap_{n\\in\\mathbb N}[a_n,b_n]$ consists of exactly one point.",
      "tone": "insight"
    },
    {
      "type": "proof",
      "title": "Proof · Compare any two common points",
      "given": "The nested interval hypotheses hold, and for every $\\varepsilon>0$ the widths eventually satisfy $b_n-a_n<\\varepsilon$.",
      "goal": "Show that there cannot be two distinct common points.",
      "steps": [
        {
          "title": "Construction of a separating scale",
          "body": "Existence is already guaranteed. Suppose $x<y$ are both common points, and set $\\varepsilon=y-x>0$. Choose $n$ with $b_n-a_n<\\varepsilon$.",
          "why": "两个不同点给出一个固定正距离，把它直接当成需要击破的宽度阈值。"
        },
        {
          "title": "Use membership in the same narrow interval",
          "body": "Since $a_n\\le x<y\\le b_n$, one has $y-x\\le b_n-a_n<\\varepsilon=y-x$, a contradiction.",
          "why": "区间内任意两点的距离都不超过区间长度，因而不可能容纳这两个点。"
        }
      ],
      "conclusion": "At most one common point exists; together with the nested interval property, exactly one exists."
    },
    {
      "type": "p",
      "text": "例如 $I_n=[-1/n,1/n]$ 的公共点唯一为 $0$。相比之下，$I_n=[0,1+1/n]$ 的交集是 $[0,1]$，长度并不趋零。存在性的证明在两个例子中都适用；只有唯一性的附加步骤在第二个例子中失效。若某一层已经是单点，则嵌套与非空直接强迫后面都保持同一点，无需再做误差估计。"
    },
    {
      "type": "visual",
      "kind": "nested"
    }
  ]
},
      {
  "id": "necessary-hypotheses",
  "title": "How the conclusion can fail",
  "zh": "逐项删除假设的完整反例",
  "summary": "每个反例保留其余关键结构，并指出公共点为什么不可能存在。",
  "blocks": [
    {
      "type": "p",
      "text": "删除闭性：$I_n=(0,1/n]$ 非空、有界、嵌套，但交集为空。假如 $x$ 属于全部区间，则 $x>0$ 且 $x\\le1/n$ 对所有 $n$ 成立。阿基米德性质给出 $n>1/x$，于是 $1/n<x$，矛盾。唯一可能的边界 $0$ 被每一层排除了。"
    },
    {
      "type": "p",
      "text": "删除有界性：$I_n=[n,\\infty)$ 是非空闭区间并逐层嵌套。若实数 $x$ 属于全部区间，则它必须大于等于每个自然数；取自然数 $n>x$ 即矛盾。因此交集为空。右侧无限延伸不能提供一个实数上界来控制所有左端点。"
    },
    {
      "type": "p",
      "text": "删除嵌套：取 $I_n=[2n,2n+1/n]$。每项非空、闭、有界，长度甚至趋零；但第一项位于 $[2,3]$，第二项位于 $[4,9/2]$，它们已经不相交，所以无限交为空。控制长度无法阻止区间位置彼此分离。"
    },
    {
      "type": "p",
      "text": "删除非空性：令每个 $I_n=\\varnothing$，包含关系仍成立，交集当然为空。它们不再是以 $a_n\\le b_n$ 定义的非空闭区间，所以不能作为原定理的输入。把端点写反而产生空集，也不能靠“括号是闭的”来补救。"
    },
    {
      "type": "callout",
      "title": "Scope of the theorem",
      "text": "The theorem concerns closed bounded intervals in $\\mathbb R$. It is not the claim that every nested sequence of arbitrary nonempty closed sets has a common point. Nonempty nested compact sets admit a related theorem, but that extension requires its own compactness hypotheses and proof.",
      "tone": "caution"
    },
    {
      "type": "p",
      "text": "开区间套并非必然无共同点：每层都等于(0,1)时，交集仍为(0,1)。刚才的失败说明“非空、嵌套、有界”不足以单独支持普遍保证；它没有把闭性说成每一个成功区间套的必要条件。"
    }
  ]
},
      { id: "converse-construction", title: "Reverse direction: build intervals around a supremum", zh: "用二分法把区间套变回上确界", summary: "反向证明同时假设区间套性质和阿基米德性质。", blocks: [
        callout("Theorem · Converse with the Archimedean property", String.raw`In an ordered field, the nested interval property together with the Archimedean property implies the least-upper-bound property.`),
        p(String.raw`这一方向不可以直接假设确界存在，否则会循环。设 $A$ 非空且有上界，选 $a_1\in A$ 与一个上界 $b_1$。我们要维护两个不变量：每个左端点 $a_n$ 都是真正的集合元素，每个右端点 $b_n$ 都是整个 $A$ 的上界。这样的区间把“已能达到的位置”和“全部元素不能越过的位置”夹在一起。`),
        proof("Teaching expansion · The bisection construction", String.raw`Assume the nested interval property and the Archimedean property in an ordered field. Let $A$ be nonempty and bounded above.`, String.raw`Construct nested intervals $[a_n,b_n]$ with $a_n\in A$, each $b_n$ an upper bound of $A$, and widths tending to zero.`, [
          { title: "Construction of the initial bracket", body: String.raw`Choose $a_1\in A$ and an upper bound $b_1$. If $a_1=b_1$, then $a_1=\max A=\sup A$, and the proof is complete. Otherwise $a_1<b_1$.`, why: String.raw`零宽度不能被后续严格误差选择忽略。若两端已经相遇，左端点既属于集合又是上界，目标已经完成。` },
          { title: "Bisect while preserving both invariants", body: String.raw`For each nondegenerate bracket, put $m_n=(a_n+b_n)/2$. If $m_n$ is an upper bound of $A$, set $a_{n+1}=a_n$ and $b_{n+1}=m_n$. Otherwise choose $x_n\in A$ with $x_n>m_n$, and set $a_{n+1}=x_n$, $b_{n+1}=b_n$.`, why: String.raw`判断中点是否为上界。如果不是，上界命题的否定精确提供一个超过中点的集合元素，作为新的左端点。` },
          { title: "Check nesting and the width estimate", body: String.raw`In the second case, $m_n<x_n\le b_n$, because $b_n$ bounds all of $A$. Thus both cases give $[a_{n+1},b_{n+1}]\subseteq[a_n,b_n]$ and $0\le b_{n+1}-a_{n+1}\le(b_n-a_n)/2$. If a zero-width bracket occurs, keep that singleton thereafter.`, why: String.raw`第二种分支的左端点严格超过中点，因此长度可能小于一半，而不是必定等于一半。“至多一半”才是准确的统一结论。` },
          { title: "Use the Archimedean property for shrinking", body: String.raw`Writing $D=b_1-a_1$, induction gives $0\le b_n-a_n\le D/2^{n-1}$. For $D>0$ and $\varepsilon>0$, choose $N\in\mathbb N$ with $N>D/\varepsilon$. Since $2^{n-1}\ge n$ for $n\ge1$, every $n\ge N$ gives $b_n-a_n\le D/n\le D/N<\varepsilon$.`, why: String.raw`几何缩小要变成“任意正精度都能达到”，在任意有序域背景下需要阿基米德性质。这里明确说明它进入证明的位置。` },
        ], String.raw`The construction produces a nested family of nonempty closed bounded intervals with arbitrarily small widths, while preserving $a_n\in A$ and the upper-bound property of $b_n$.`),
      ] },
      { id: "converse-verification", title: "Verify that the common point is the supremum", zh: "共同点还需通过确界定义的两项检查", summary: "利用宽度小于一个假定差距，分别排除漏掉元素和上界过大。", blocks: [
        proof("Teaching expansion · Recover the least upper bound", String.raw`The constructed intervals satisfy $a_n\in A$, every $b_n$ is an upper bound of $A$, and $b_n-a_n\to0$. Assume the nested interval property.`, String.raw`Show that a common point $c$ equals $\sup A$.`, [
          { title: "Construction of the candidate", body: String.raw`By the nested interval property, choose $c\in\bigcap_n[a_n,b_n]$. Hence $a_n\le c\le b_n$ for every $n$.`, why: String.raw`这次存在性来自区间套性质，而非上确界公理。获得候选后才开始检查它的性质。` },
          { title: "No element of A can exceed the candidate", body: String.raw`Suppose $a\in A$ and $a>c$. Choose $n$ with $b_n-a_n<a-c$. Since $c\ge a_n$, one has $b_n-c\le b_n-a_n<a-c$, so $b_n<a$. This contradicts that $b_n$ is an upper bound of $A$.`, why: String.raw`把“候选漏掉了一个更大的元素”所产生的正差距当作误差阈值。窄区间会迫使右端点也小于该元素，立即与已维护的上界不变量冲突。` },
          { title: "No upper bound can lie below the candidate", body: String.raw`Suppose $u$ is an upper bound of $A$ and $u<c$. Choose $n$ with $b_n-a_n<c-u$. Since $c\le b_n$, one has $c-a_n\le b_n-a_n<c-u$, so $u<a_n$. This contradicts $a_n\in A$ and $a_n\le u$.`, why: String.raw`另一侧使用左端点确实属于 $A$ 的不变量。若只知道左端点是某个抽象下界，这一步便没有足够信息形成矛盾。` },
        ], String.raw`The point $c$ is an upper bound of $A$ and is no larger than any other upper bound. Therefore $c=\sup A$.`),
        p(String.raw`这个证明不需要另分“集合是否有最大值”的情形。任何声称 $a>c$ 的集合元素都会直接与 $b_n$ 的上界性冲突；若集合恰有最大值，共同点自然等于它。把矛盾直接写成 $a>b_n$，可以使证明的逻辑保持统一，也避免在中途引入无关分支。`),
      ] },
      { id: "higher-view", title: "Completeness as simultaneous feasibility", zh: "同一实数同时满足无限多个约束", summary: "正向用确界造点，反向用逐层夹持造确界。", blocks: [
        p(String.raw`正向证明把无限多个左端点收集为一个集合，再取其上确界。反向证明则把有望成为上确界的位置限制在越来越窄的上下夹持中，再用区间套获得一个点。两种表达都把许多局部不等式转化成一个全局存在的对象，但它们的依赖关系必须清楚：本课的反向方向需要区间套性质与阿基米德性质共同参与。`),
        p(String.raw`区间套还提供一种可持续构造的思路。每一步选一个仍保留目标性质的闭子区间，保证不为空，并控制其长度；于是无限构造不会凭空失去所有候选。这会用于避免一份假定完整的实数列表，从而证明实数不可数，也会在二分寻找连续函数零点时再次出现。`),
        p(String.raw`从概念上说，闭性保留可能的边界，有界性防止候选逃向无穷，嵌套使各步约束兼容，实数完备性保证无限约束仍可实现。长度趋零则进一步把可行集合压缩为一个点。把这些角色拆开，才不会把所有存在性现象都误归结为“越来越小”。`),
      ] },
    ],
    takeaways: [
  "每轮各有一个可行点，不等于存在一个点同时满足所有轮次；定理条件负责跨过这道量词差异。",
  "交集恰为 [sup aₙ, inf bₙ]；长度趋零只负责把它缩成单点。",
  "反向从区间套推出确界公理需配合阿基米德性质，并维护左端点属于集合、右端点是上界。"
],
    connections: [{ id: "completeness", reason: "正向由上确界公理构造公共点，反向在阿基米德背景下恢复公理。" }, { id: "archimedean", reason: "把二分产生的几何长度变成任意精度的控制。" }, { id: "uncountable-reals", reason: "用嵌套闭区间构造避开整个可数列表的实数。" }],
  },
];
