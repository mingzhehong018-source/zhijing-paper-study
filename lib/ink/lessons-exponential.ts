import {type DeepLesson,section as s,p,m,callout,table,proof} from './lesson-types';

export const exponentialLessons:DeepLesson[]=[
{
 id:'am-gm',minutes:30,sourcePages:[87,87],sourceRefs:['Theorem 9.1 · printed p.87','Teaching expansion: fixed-mean induction, zero cases and preservation of positivity in smoothing'],
 lead:"同一根12米的绳子围成长方形，为什么越接近正方形，围出的面积反而越大？总量没有增加，改变的是两边怎样配合。",
 sections:[
 {
  "id": "statement",
  "title": "The same perimeter can enclose more area",
  "zh": "从最长的一边拿一点给最短的一边",
  "summary": "固定的是和，变化的是乘积。",
  "blocks": [
    {
      "type": "p",
      "text": "忽略绳子厚度，把12米全部用作长方形边界。长宽1米与5米，面积5平方米；3米与3米，面积9平方米。两组长宽的和都是6，乘积却差很多。面积奖励的不是一边特别长，而是两边共同提供的伸展。"
    },
    {
      "type": "math",
      "tex": "a,b\\ge0,\\quad a+b=6:\\qquad ab=\\left(\\frac{a+b}{2}\\right)^2-\\left(\\frac{a-b}{2}\\right)^2=9-\\frac{(a-b)^2}{4}\\le9."
    },
    {
      "type": "p",
      "text": "这不是凭图猜“均衡更好”：公式把失去的面积精确写成两边差距的平方。只有a=b时，损失才为零。把6换成任意固定总量，就得到两项的算术平均不小于几何平均；一般n项版本则需要进一步证明。"
    },
    {
      "type": "callout",
      "title": "Arithmetic–geometric mean inequality",
      "text": "For $n\\in\\mathbb N$ and $a_1,\\ldots,a_n\\ge0$, let $A=(a_1+\\cdots+a_n)/n$ and $G=(a_1\\cdots a_n)^{1/n}$, using the nonnegative nth root. Then $G\\le A$, with equality if and only if $a_1=\\cdots=a_n$.",
      "tone": "insight"
    },
    {
      "type": "p",
      "text": "这里讨论的是非负因子与固定和下的乘积，不是所有资源分配都应平均的普遍建议。n=1时恒等；全零时两种平均均为零；有零项但不全零时，不等式严格成立。下面从两项的平衡机制出发，保留一般n项的完整证明。"
    }
  ]
},
 {
  "id": "intuition",
  "title": "Balancing two unequal entries increases their product at fixed sum",
  "zh": "总和不变，乘积向均衡靠近",
  "summary": "先看二元机制，再把它嵌入多元证明。",
  "blocks": [
    {
      "type": "math",
      "tex": "\\left(\\frac{u+v}{2}\\right)^2-uv=\\frac{(u-v)^2}{4}\\ge0."
    },
    {
      "type": "p",
      "text": "两数总和固定时，越均衡乘积越大。不过多元情形不能仅说“不断平均直到相等”，因为那会引入一个未证明收敛的无限过程。下面每次直接把一个位置变成固定平均值，用有限整数参数的归纳结束。"
    },
    {
      "type": "p",
      "text": "开头长方形的面积损失，就是这条恒等式的两项版本。推广时要保留“总和不变、乘积增大”的操作，而不能只凭两个数字的例子断言任意多项都成立。"
    }
  ]
},
 s('proof','Fix the mean and reduce the number of unequal entries','归纳的是偏离平均的位置数','每次替换后都核对总和、正性与乘积。',
 proof('AM–GM by finite smoothing',String.raw`Fix $n$ and a nonnegative list with mean $A$. Let $k$ count indices for which $a_i\ne A$.`,String.raw`Prove $G\le A$ and the equality characterisation.`,[
 {title:'Handle the base and zero cases',body:String.raw`If $k=0$, every entry equals $A$ and $G=A$. If any entry is zero while $A>0$, then $G=0<A$. It remains to consider positive entries with $k>0$.`,why:'先移除零乘积，后面乘其他项时才能保留严格不等式。'},
 {title:'Find entries on both sides of the mean',body:String.raw`Because $\sum_i(a_i-A)=0$ and not all deviations vanish, some $a_i<A<a_j$. Replace these two entries by $a_i'=a_i+a_j-A$ and $a_j'=A$. Both are positive, their sum is unchanged, and the new list has fewer than $k$ entries unequal to $A$.`,why:'平均两侧都必须有成员；新左项等于正的 a_i 加上 a_j−A，因此保持正性。'},
 {title:'Compare products and invoke strong induction',body:String.raw`The difference $a_ia_j-A(a_i+a_j-A)=(a_i-A)(a_j-A)<0$. Multiplying by the other positive entries shows the new product is strictly larger. By strong induction on $k$, its geometric mean $G'$ satisfies $G'\le A$. Thus $G<G'\le A$.`,why:'至少一个偏离位置被消除，所以是有限归纳，而非无限平滑过程。'},
 {title:'Identify equality',body:String.raw`Every nonconstant list gave $G<A$, while every constant list gave equality.`,why:'等号双向都已覆盖，包括全零与单元素情形。'}
 ],String.raw`Therefore $G\le A$, with equality exactly for equal entries.`)),
 s('uses','Choose the list to manufacture the expression you need','加一个一就能连接相邻指数逼近项','不是所有应用都直接输入原来的数。',
 p(String.raw`对固定 $x$ 和足够大的 $n$，把一个 $1$ 与 $n$ 个 $1+x/n$ 放进 AM–GM。它们的平均恰是 $1+x/(n+1)$，乘积恰是 $(1+x/n)^n$，所以比较的两端自然变成相邻逼近项。`),
 p(String.raw`如果 $x=0$，这组数全部等于一，只有等号；若 $x\ne0$，它们不全相等，因此产生严格递增。这解释了为什么等号条件会影响后面构造的准确陈述。`)),
 s('boundaries','Nonnegativity and the chosen root are essential','几何平均采用非负主根','负数例子不能直接套本定理。',
 p(String.raw`例如两项都为负时，算术平均为负而乘积的非负平方根为正，原不等式会失败。奇数项的实根即使可定义，也不是把非负版本无条件扩展过去的理由。`),
 p(String.raw`固定总和的最大乘积结论也要保留非负约束。对正数列表，等号是全部相等；“至少两项相等”远不够使多元不等式取等号。`)),
 s('connections','A finite inequality helps construct an infinite function','平均与乘积之间的桥梁','存在性最终仍靠完备性。',
 p(String.raw`AM–GM 给指数逼近项之间的次序与一个固定上界；单调收敛定理再给实数极限。有限代数负责估计，完备性负责目标存在，这两层职责不能混成一句“显然收敛”。`),
 p(String.raw`它也解释几何平均为何不大于算术平均，但这里不反用已依赖指数构造的实幂性质。先前的整数根存在性已足以支持整个证明。`))
 ],takeaways:['AM–GM 对非负实数成立，等号当且仅当全部相等。','固定平均的有限平滑归纳避免假设无限过程收敛。','零乘积需先处理，以保留后续严格比较。','把表达式设计成一组数的乘积与平均，可为指数构造提供次序。'],connections:[{id:'induction',reason:'对偏离固定平均的位置数作强归纳。'},{id:'inverse-elementary',reason:'非负整数次根已由连续性与介值定理建立。'},{id:'exp-sequence',reason:'特制列表把 AM–GM 转成相邻逼近项比较。'}]
},
{
 id:'exp-sequence',minutes:32,sourcePages:[87,88],sourceRefs:['Lemma 9.2 and Definition 9.3 · printed pp.87–88','Corrections: x=0 gives a constant sequence; use the valid fixed upper bound (1−x/M)^(−M), not the unsupported bound in the lemma heading','Teaching expansion: positive tail threshold and explicit lower bound'],
 lead:"同样标着总参数1，分两次按当前数量更新，为什么会比一次更新得到更多？拆细的不只是步骤，还改变了后来每一步乘到的基数。",
 sections:[
 {
  "id": "setup",
  "title": "Splitting an update changes what later steps act on",
  "zh": "参数固定，不代表最终总涨幅已被固定",
  "summary": "从有限次乘法出发，检查细分过程是否真的有极限。",
  "blocks": [
    {
      "type": "p",
      "text": "只讨论一个理想倍率规则：把参数1分成n份，每次让当前数量乘以1+1/n。初始100，一次更新得到200；分两次得到100×1.5²=225；分十二次约为261.30。总参数始终为1，后一次却会作用在前面已经增加的数量上。"
    },
    {
      "type": "math",
      "tex": "u_n(x)=\\left(1+\\frac{x}{n}\\right)^n,\\qquad n\\in\\mathbb N."
    },
    {
      "type": "p",
      "text": "当n继续增大，倍率会不会仍越来越大到无界？需要证明，不能由几次数值猜定。这里固定实参数x，对足够大的n先保证底数为正，再用AM–GM建立单调性与共同上界。只有这些有限模型的极限确实存在，后面才有资格把它定义为exp(x)。"
    }
  ]
},
 s('monotonicity','AM–GM compares adjacent approximants','零参数只有等号','其他参数在正尾部严格递增。',
 proof('The positive tail is nondecreasing, strictly so when x is nonzero',String.raw`Fix $x\in\mathbb R$ and $n\ge N>|x|$.`,String.raw`Compare $u_n(x)$ and $u_{n+1}(x)$.`,[
 {title:'Build a list with the right average',body:String.raw`Apply AM–GM to $1$ and $n$ copies of $1+x/n$. Their product is $u_n(x)$ and their average is $1+x/(n+1)$.`,why:'列表项全部为正，且恰好有 n+1 个，分母不能仍写 n。'},
 {title:'Raise to a positive integer power',body:String.raw`Thus $u_n(x)^{1/(n+1)}\le1+x/(n+1)$, hence $u_n(x)\le u_{n+1}(x)$. Equality holds exactly when $x=0$.`,why:'两边为正，整数次幂保持次序；等号条件由原列表是否全相等决定。'}
 ],String.raw`The tail is nondecreasing; it is strictly increasing if $x\ne0$, and identically one if $x=0$.`)),
 s('bound','A fixed second block provides a genuine common upper bound','M 固定后不再跟 n 一起变化','同一有限常数约束所有晚项。',
 proof('A finite upper bound independent of n',String.raw`Fix an integer $M>|x|$ and consider $n\ge N>|x|$.`,String.raw`Show $u_n(x)\le(1-x/M)^{-M}$.`,[
 {title:'Add a compensating block',body:String.raw`Use AM–GM on $n$ copies of $1+x/n$ and $M$ copies of $1-x/M$. Both types are positive. Their sum is $n+x+M-x=n+M$, so their average is one.`,why:'两种相反扰动使总和精确抵消，M 的固定性给共同界。'},
 {title:'Recover the product bound',body:String.raw`Their product satisfies $u_n(x)(1-x/M)^M\le1$. Divide by the fixed positive factor to obtain $u_n(x)\le(1-x/M)^{-M}<\infty$.`,why:'上界确实不含自由指标 n，才可用于单调收敛。'}
 ],String.raw`Every term in the positive tail shares this finite upper bound.`)),
 s('limit','Monotonicity, a finite bound and one positive term give a positive limit','非负极限不自动严格正','单调正尾部保留起点下界。',
 m(String.raw`0<u_N(x)\le u_n(x)\le\left(1-\frac{x}{M}\right)^{-M}\qquad(n\ge N).`),
 p(String.raw`单调收敛给有限实数 $L_x$，而极限次序保留 $L_x\ge u_N(x)>0$。不能只说“每项正所以极限正”，因为 $1/n$ 的极限正好为零。这里真正保证严格正的是固定的正下界。`)),
 s('source-boundary','Check the proposed upper bound on negative parameters','讲义标题的上界不由其证明得到','保留已实际推导的正确版本。',
 p(String.raw`讲义引理标题写出的 $(1+x/m)^{m+1}$ 并非这里得到的通用上界。取 $x=-2$，对任意 $m\ge3$，有 $(1-1/m)^2>1-2/m>0$，因此 $u_{2m}(-2)>(1-2/m)^m>(1-2/m)^{m+1}$。这说明即使 m 任意大，这个表达式仍不能统一约束 n 的尾部；例如 m=3 的候选值为 $1/81$，而 $u_6(-2)=64/729$ 已超过它。`),
 p(String.raw`上面 AM–GM 真正给的是 $(1-x/M)^{-M}$，只需固定 $M>|x|$ 即可。另一个修正是 $x=0$：逼近列恒一，因此“对每个 x 最终严格递增”需要补上非零条件。`)),
 s('construction','A separate existence argument is needed at every real input','尚未使用任何指数函数性质','定义前不能先调用指数连续性。',
 p(String.raw`整个构造只用了整数次幂、非负整数根、AM–GM、阿基米德性质和单调收敛。没有提前使用 $e^x$ 的导数、连续性、幂级数或对数。`),
 p(String.raw`现在每个固定 $x$ 的正有限目标都已存在，才可以把 $x\mapsto L_x$ 命名为一个函数。之后的加法法则与连续性都要从这个定义重新建立。`))
 ],takeaways:['固定参数后先选择底数为正的尾部。','逼近列非减，非零参数时才严格递增。','固定补偿块产生有效且与 n 无关的上界。','固定正下界加单调收敛给严格正的有限目标。'],connections:[{id:'am-gm',reason:'两种列表分别给相邻比较与固定上界。'},{id:'monotone-convergence',reason:'有界单调尾部保证域内有限极限。'},{id:'exp-definition',reason:'已建立的每个参数目标将定义指数函数。'}]
},
{
 id:'exp-definition',minutes:25,sourcePages:[88,88],sourceRefs:['Definition 9.3 · printed p.88','Teaching expansion: positivity, pointwise construction, naming e and avoiding a circular power definition'],
 lead:"指数函数不必从一个神秘的常数开始。可以先证明细分增长的累计倍率有极限，再把这个极限命名为 exp。",
 sections:[
 {
  "id": "definition",
  "title": "The exponential is the limit of its positive-tail approximants",
  "zh": "存在性是前篇已经证明的条件",
  "summary": "先定义函数，再命名记号。",
  "blocks": [
    {
      "type": "callout",
      "title": "Definition of exp",
      "text": "For each $x\\in\\mathbb R$, define $\\exp(x)=\\lim_{n\\to\\infty}(1+x/n)^n$. The preceding construction proves this limit exists and belongs to $(0,\\infty)$. Thus $\\exp:\\mathbb R\\to(0,\\infty)$ is well defined.",
      "tone": "insight"
    },
    {
      "type": "p",
      "text": "写下一个极限并不自动给定义合法性。前篇的正尾部、共同上界与固定正下界正是这个定义的许可；如果这些步骤还没完成，不能只用“熟悉的指数极限”作存在性说明。"
    }
  ]
},
 s('normalisation','Zero and positive inputs give immediate checks','零输入精确为一','正输入的下界来自有限 Bernoulli。',
 proof('Initial values and a positive-input lower bound',String.raw`Use the approximant definition of exp.`,String.raw`Show $\exp(0)=1$ and $\exp(x)\ge1+x>1$ for $x>0$.`,[
 {title:'Evaluate zero exactly',body:String.raw`For every $n$, $(1+0/n)^n=1$, so the limit is one.`,why:'不需要另一个定理推导归一化。'},
 {title:'Use a finite inequality for positive input',body:String.raw`For $x>0$, Bernoulli gives $(1+x/n)^n\ge1+x$ for every $n$. Passing to the limit preserves $\exp(x)\ge1+x>1$.`,why:'先对有限整数幂成立，再传递到已知存在的有限极限。'}
 ],String.raw`These checks use only the construction, without logarithms or exponential continuity.`)),
 s('notation','The number e is a value of the constructed function','记号 e^x 此时是 exp(x) 的别名','一般实数幂稍后独立定义。',
 m(String.raw`e:=\exp(1)=\lim_{n\to\infty}\left(1+\frac1n\right)^n,\qquad e^x:=\exp(x).`),
 p(String.raw`第一条给一个确定实数，第二条暂时只是函数记号。之后证明加法法则，会确认整数、有理指数与原有的乘法和取根规则一致；再用 log 定义任意正底数的实指数幂。`),
 p(String.raw`例如 $u_1(1)=2$，$u_2(1)=9/4$，而非零参数的逼近列严格增加，所以 $e>9/4>2$。取固定补偿指标 $M=2$ 又给 $e\le4$，已足以定位这个新常数，无需十进制展开。`)),
 s('pointwise','One fixed parameter limit does not prove all function properties','n 与 x 的角色必须分开','逐点存在不是连续性的证明。',
 p(String.raw`此时已知对每个固定 x，$n\to\infty$ 时逼近项有目标；但要研究 $x\to a$ 时 $\exp(x)$ 怎样变化，还需要另一段论证。不能在没有统一估计时交换两个极限。`),
 p(String.raw`同样，$(1+x/n)^n(1+y/n)^n$ 的极限虽然可用乘积法则，但它与 $\exp(x+y)$ 是否相同，需要精确分离一个微小扰动。下一篇与加法法则篇会完成这个工作。`)),
 s('domain','The construction covers every real input and stays positive','负输入也合法，但不是负输出','正性来自完整存在性链。',
 p(String.raw`负 x 的早期底数可能不正，不影响正尾部极限。所得 $\exp(x)$ 仍严格正，因尾部被固定正项从下方约束。`),
 p(String.raw`这个阶段还不依赖倒数法则证明负输入正性；反过来，后面正是先有正性，才能从 $\exp(x)\exp(-x)=1$ 合法地除以 $\exp(x)$。逻辑次序不能反转。`)),
 s('roadmap','Build algebra before continuity and inversion','每一步只使用已经得到的结构','对数与实幂从最终双射进入。',
 p(String.raw`后续链条为：小扰动极限→指数加法法则→严格递增与连续→正值域满射→逆函数 log→正底数实幂。每一步为下一步提供实际条件。`),
 p(String.raw`幂级数也能构造指数，但这是另一条路线。本课程的数列路线展示了完备性如何让有限乘法逼近产生一个完整函数，不需要微积分作为起点。`))
 ],takeaways:['exp 的定义先依赖每个固定参数的正有限极限。','exp(0)=1，正输入满足 exp(x)≥1+x>1。','e 是 exp(1)，e^x 先作为 exp(x) 的记号。','逐点构造不自动给连续性、加法法则或可逆性。'],connections:[{id:'exp-sequence',reason:'单调有界正尾部建立定义合法性。'},{id:'exp-perturbation',reason:'微小累积误差将连接两个输入的乘积。'},{id:'exp-laws',reason:'加法法则使函数记号具有预期的指数代数。'}]
},
{
  "id": "exp-perturbation",
  "minutes": 29,
  "sourcePages": [
    88,
    89
  ],
  "sourceRefs": [
    "Lemma 9.4 and its use in Theorem 9.5 · printed pp.88–89",
    "Teaching expansion: a single absolute-error sandwich for both signs, reciprocal legality and the redundancy of a_n→0"
  ],
  "lead": "每次只偏一点，重复一万次之后还可以忽略吗？误差的大小要连同它被重复的次数一起看。",
  "sections": [
    {
      "id": "statement",
      "title": "A vanishing error can leave a lasting effect",
      "zh": "每次误差都趋零，总影响为什么还可能留下？",
      "summary": "比较同样趋零的两种单次扰动，再寻找正确的累积尺度。",
      "blocks": [
        {
          "type": "p",
          "text": "设想一段本应保持数量不变的过程，却在每次更新时多乘了一个1+aₙ。整个第n版方案重复同一个倍率n次，总倍率便是(1+aₙ)ⁿ。注意aₙ表示这一版的单次误差，不是在同一个乘积中依次使用a₁、a₂、……。"
        },
        {
          "type": "table",
          "headers": [
            "Plan",
            "Error per repetition",
            "Repetitions",
            "Total multiplier"
          ],
          "rows": [
            [
              "First",
              "1/n",
              "n",
              "(1+1/n)ⁿ"
            ],
            [
              "Second",
              "1/n²",
              "n",
              "(1+1/n²)ⁿ"
            ]
          ]
        },
        {
          "type": "p",
          "text": "两种单次误差都趋零，但第一种总倍率趋向exp(1)，严格大于1；第二种才趋向1。你若只检查aₙ→0，就看不出两版过程留下的差别。应当把重复次数n也放进误差尺度中。"
        },
        {
          "type": "math",
          "tex": "a_n=\\frac1n:\\ na_n=1;\\qquad a_n=\\frac1{n^2}:\\ na_n=\\frac1n\\longrightarrow0."
        },
        {
          "type": "callout",
          "title": "Perturbation lemma",
          "text": "If $(a_n)$ is real and $n a_n\\to0$, then $(1+a_n)^n\\to1$. In particular, $a_n\\to0$ follows and $1+a_n>0$ eventually.",
          "tone": "insight"
        },
        {
          "type": "p",
          "text": "为什么看n aₙ？一阶累计直觉给出这个候选尺度，完整证明还必须控制乘法中的高阶项。下面用Bernoulli不等式把总倍率夹在1−n|aₙ|与1/(1−n|aₙ|)之间，两端都趋向1，才真正兑现“可以忽略”。"
        }
      ]
    },
    {
      "id": "bounds",
      "title": "Bernoulli bounds both signs through the absolute error",
      "zh": "先让所有分母严格正",
      "summary": "再用一个统一夹逼。",
      "blocks": [
        {
          "type": "math",
          "tex": "t_n=|a_n|,\\qquad 1-nt_n\\le(1+a_n)^n\\le\\frac1{1-nt_n}\\quad\\text{eventually}."
        },
        {
          "type": "p",
          "text": "因为 $nt_n\\to0$，最终 $nt_n<1/2$，于是 $t_n<1$、$1-nt_n>0$。这些条件既保证负扰动的底数为正，也保证上界取倒数合法。"
        },
        {
          "type": "proof",
          "title": "The finite Bernoulli inequality used here",
          "given": "Let $t\\ge-1$ and $r\\in\\mathbb N$.",
          "goal": "Show $(1+t)^r\\ge1+rt$.",
          "steps": [
            {
              "title": "Start with one factor",
              "body": "For $r=1$ the statement is equality.",
              "why": "归纳不需要预先假定指数函数或对数。"
            },
            {
              "title": "Multiply by a nonnegative factor",
              "body": "If $(1+t)^r\\ge1+rt$, multiply by $1+t\\ge0$ to obtain $(1+t)^{r+1}\\ge(1+rt)(1+t)=1+(r+1)t+rt^2\\ge1+(r+1)t$.",
              "why": "即使线性下界本身为负，乘非负数仍保持次序，平方项则非负。"
            }
          ],
          "conclusion": "Induction proves the inequality for all positive integers r."
        }
      ]
    },
    {
      "id": "proof",
      "title": "Control the whole repeated product without logarithms",
      "zh": "下界直接用 Bernoulli",
      "summary": "上界先控制倒数，再反转。",
      "blocks": [
        {
          "type": "proof",
          "title": "A two-sided perturbation sandwich",
          "given": "Assume $na_n\\to0$ and set $t_n=|a_n|$. Work after $nt_n<1/2$.",
          "goal": "Prove $(1+a_n)^n\\to1$.",
          "steps": [
            {
              "title": "Obtain the lower bound",
              "body": "Since $1+a_n\\ge1-t_n>0$, $(1+a_n)^n\\ge(1-t_n)^n\\ge1-nt_n$ by Bernoulli.",
              "why": "把正负扰动统一收进绝对值下界，整数幂保持正底数的次序。"
            },
            {
              "title": "Obtain the upper bound",
              "body": "We have $(1+t_n)^{-n}=(1-t_n/(1+t_n))^n\\ge1-nt_n/(1+t_n)\\ge1-nt_n>0$. Taking reciprocals yields $(1+t_n)^n\\le1/(1-nt_n)$, and $(1+a_n)^n\\le(1+t_n)^n$.",
              "why": "上界不是直接假定的标准式；正倒数反转次序，并明确检查分母。"
            },
            {
              "title": "Squeeze the repeated product",
              "body": "Both $1-nt_n$ and $1/(1-nt_n)$ tend to one. The squeeze theorem therefore gives $(1+a_n)^n\\to1$.",
              "why": "对全部晚指标成立的夹逼控制整列，不只是选中的子列。"
            }
          ],
          "conclusion": "The perturbation disappears after n repetitions."
        }
      ]
    },
    {
      "id": "scale",
      "title": "An error of order 1/n need not disappear after n repetitions",
      "zh": "普通趋零条件不够",
      "summary": "二阶误差与一阶误差有不同效果。",
      "blocks": [
        {
          "type": "table",
          "headers": [
            "Perturbation",
            "Accumulated scale",
            "Limit of the repeated product"
          ],
          "rows": [
            [
              "$a_n=c/n^2$",
              "$na_n=c/n\\to0$",
              "1 by the lemma"
            ],
            [
              "$a_n=1/n$",
              "$na_n=1$",
              "$\\exp(1)=e>1$"
            ],
            [
              "$a_n=0$",
              "$na_n=0$",
              "Identically 1"
            ]
          ]
        },
        {
          "type": "p",
          "text": "第二行保留 $a_n\\to0$ 却去掉累积条件，结果不再为一，说明“每次误差越来越小”不是足够理由。本引理是一个有明确尺度的充分条件。"
        },
        {
          "type": "p",
          "text": "还需防止一个常见误读：n aₙ是帮助判断总倍率能否回到1的控制量，并没有说总误差精确等于n aₙ。比如aₙ=1/n时，这个量等于1，总倍率却趋向exp(1)，并不是2。"
        }
      ]
    },
    {
      "id": "normalisation",
      "title": "Factor a relative perturbation, not just the visible extra term",
      "zh": "附着在变化基底上的误差需要除以基底",
      "summary": "精确等式先于量级直觉。",
      "blocks": [
        {
          "type": "math",
          "tex": "\\left(1+\\frac{x+y}{n}+\\frac{xy}{n^2}\\right)^n=\\left(1+\\frac{x+y}{n}\\right)^n(1+b_n)^n,\\quad b_n=\\frac{xy}{n^2(1+(x+y)/n)}."
        },
        {
          "type": "p",
          "text": "不能只看见 $xy/n^2$ 就直接把原式拆成另一个基底乘 $(1+xy/n^2)^n$，那不是精确因式分解。正确的相对误差是 $b_n$，其分母最终靠近一，因而 $nb_n\\to0$。"
        }
      ]
    },
    {
      "id": "dependence",
      "title": "The lemma must precede the exponential addition law",
      "zh": "不提前使用 log 或指数连续性",
      "summary": "有限不等式提供独立的支点。",
      "blocks": [
        {
          "type": "p",
          "text": "用 log 把幂转成 $n\\log(1+a_n)$ 也能启发理解，但当前 log 还没有定义，而且其小量性质需要后续证明。在构造阶段用它会造成依赖循环。"
        },
        {
          "type": "p",
          "text": "这里全部估计来自有限 Bernoulli、次序与夹逼。它能在不预用指数法则的情况下证明指数法则，因此是整条构造链中必要的连接。"
        }
      ]
    }
  ],
  "takeaways": [
    "单次误差趋零不够；重复n次的乘法扰动以n aₙ→0作为可忽略的充分条件。",
    "用绝对值统一夹逼，可同时处理两种符号。",
    "取倒数前必须确认下界与分母严格正。",
    "加法法则所需的扰动是精确因式分解后的相对误差。"
  ],
  "connections": [
    {
      "id": "squeeze",
      "reason": "两条都趋一的边界提供重复乘积极限。"
    },
    {
      "id": "induction",
      "reason": "有限 Bernoulli 由归纳证明，独立制造两侧界。"
    },
    {
      "id": "exp-laws",
      "reason": "二阶乘积误差的相对形式满足引理条件。"
    }
  ]
},
{
 id:'exp-laws',minutes:32,sourcePages:[88,89],sourceRefs:['Theorem 9.5 and Corollary 9.6 · printed pp.88–89','Correction: exp takes values in (0,∞), not (0,1)','Teaching expansion: exact relative perturbation, integer multiples and rational agreement for base e'],
 lead:"将增长参数相加，为什么对应累计倍率相乘？指数法则将加法结构翻译成乘法结构。",
 sections:[
 s('statement','Input addition becomes output multiplication','任意两个固定实数输入','不需要把它们限制成正数。',
 {"type":"p","text":"先经历参数 x 的连续累计阶段，再经历参数 y 的阶段，总倍率相乘。若要断言它等于参数 x+y 的一次累计，必须证明细分模型中的误差不会留下额外影响。"},
        {"type":"p","text":"核心等式是 $\\exp(x+y)=\\exp(x)\\exp(y)$。从已构造的整数幂逼近与扰动控制推出它，再解释零、负参数和其他法则，避免用待证法则循环证明。"},
        callout('Exponential addition law',String.raw`For all $x,y\in\mathbb R$, $\exp(x+y)=\exp(x)\exp(y)$. Consequently $\exp(0)=1$ and $\exp(-x)=1/\exp(x)$.`),
 p(String.raw`这是整个指数结构的核心。实数指数的乘法记号将由它得到合理性，但证明本身仍从构造的整数幂逼近出发。`)),
 s('proof','Compare the product with the approximant at x+y','多出来的 xy/n² 要精确归一化','两侧极限都已有合法来源。',
 proof('The exponential addition law',String.raw`Fix $x,y\in\mathbb R$ and use the positive-tail construction of exp and the perturbation lemma.`,String.raw`Prove $\exp(x)\exp(y)=\exp(x+y)$.`,[
 {title:'Factor the exact finite product',body:String.raw`For sufficiently large $n$, $(1+x/n)^n(1+y/n)^n=(1+(x+y)/n)^n(1+b_n)^n$, where $b_n=xy/[n^2(1+(x+y)/n)]$. The denominator is eventually positive.`,why:'普通有限幂法则给精确等式，不能把未归一化的二阶项直接当乘法因子。'},
 {title:'Verify the perturbation hypothesis',body:String.raw`Since $1+(x+y)/n\to1$, eventually its absolute value is at least $1/2$. Hence $|nb_n|\le2|xy|/n\to0$. The lemma gives $(1+b_n)^n\to1$.`,why:'固定参数使分子是常数，统一分母下界把量级直觉变成实际估计。'},
 {title:'Take finite-product limits on both sides',body:String.raw`The left side tends to $\exp(x)\exp(y)$. The right side tends to $\exp(x+y)\cdot1$. Equality for every sufficiently large $n$ therefore gives equality of these finite limits.`,why:'每个因子先证明收敛，再使用固定两个数列的乘积法则。'}
 ],String.raw`Thus $\exp(x+y)=\exp(x)\exp(y)$ for all real x,y.`)),
 s('reciprocal','Negative inputs give positive reciprocal outputs','正性已经由构造得到','不能把值域误写成零到一。',
 proof('The reciprocal law',String.raw`Use $\exp(0)=1$, the addition law and $\exp(x)>0$.`,String.raw`Show $\exp(-x)=1/\exp(x)$.`,[
 {title:'Add opposite inputs',body:String.raw`$1=\exp(0)=\exp(x+(-x))=\exp(x)\exp(-x)$.`,why:'加法法则对负数同样成立。'},
 {title:'Divide by a nonzero value',body:String.raw`The construction gives $\exp(x)>0$, so division yields the claimed reciprocal.`,why:'讲义末句的 (0,1) 值域排印有误；需要的是正且非零，并非小于一。'}
 ],String.raw`Every negative input is handled by a positive reciprocal.`)),
 s('integer-rational','Repeated addition recovers familiar integer and rational exponents','先对底数 e 验证一致性','一般正底数在 log 定义后处理。',
 p(String.raw`整数 $k\ge1$ 时归纳给 $\exp(kx)=\exp(x)^k$；$k=0$ 用归一化，负整数再用倒数。若 $q\in\mathbb N$，则 $\exp(x/q)^q=\exp(x)$，且左边底数正，所以它就是唯一正 q 次根。`),
 p(String.raw`因此对整数 p、正整数 q，$\exp(p/q)^q=e^p$。正根唯一性确认 $\exp(p/q)$ 与初等意义的 $e^{p/q}$ 相同，不必提前假定一般实数幂的所有规则。`)),
 s('misuse','The addition law does not distribute exp over addition','输入加法变乘法，不能再改成相加','简单值足以分清规则。',
 p(String.raw`一般 $\exp(x+y)\ne\exp(x)+\exp(y)$：取 $x=y=0$，左边为一，右边为二。也不能从 $\exp(xy)$ 擅自得到 $\exp(x)\exp(y)$，后者对应的是输入 $x+y$。`),
 p(String.raw`同样，有限近似 $(1+x/n)^n$ 本身并不精确满足指数加法法则。误差只在极限中消失；证明明确记录这个差别，而非把性质反投到每个有限阶段。`)),
 s('translation','The law reduces local behaviour to behaviour near zero','研究任意点只需乘一个固定正值','连续性与严格递增即将由此建立。',
 m(String.raw`\exp(a+h)=\exp(a)\exp(h),\qquad \frac{\exp(b)}{\exp(a)}=\exp(b-a).`),
 p(String.raw`第一式把任意点 a 的变化转成零附近的小输入 h；第二式把两个输出的大小转成正差值的输出。结合正输入大于一，可得严格递增；结合零附近夹逼，可得处处连续。`))
 ],takeaways:['先精确分离相对扰动，再由引理让误差因子趋一。','加法法则对任意实数输入成立。','正性保证倒数法则合法，值域是所有正数的子集。','整数与有理指数先与 exp 相容，连续性仍需另证。'],connections:[{id:'exp-perturbation',reason:'相对二阶误差在 n 次重复后趋一。'},{id:'sequence-algebra',reason:'已收敛的有限个数列可合法相乘。'},{id:'exp-bijection',reason:'平移和输出比值将建立连续与严格次序。'}]
},
{
 id:'exp-bijection',minutes:35,sourcePages:[90,91],sourceRefs:['Theorem 9.7 and its four-step proof · printed pp.90–91','Teaching expansion: derive the near-zero upper bound by reciprocal Bernoulli and distinguish continuity from strict monotonicity'],
 lead:"一个函数严格增长，左端接近零、右端走向无穷，为什么仍可能漏掉某个正数？如果中途允许跳跃，“能夹住”就还没变成“能取到”。",
 sections:[
 {
  "id": "statement",
  "title": "Bracketing a target does not yet mean reaching it",
  "zh": "严格增长管唯一，连续性管中途不遗漏",
  "summary": "把存在性与唯一性分成两份证明。",
  "blocks": [
    {
      "type": "p",
      "text": "设一条正值递增规则在某处从小于1的输出突然跳到2，之后继续增长。即使它能在两端接近零与无穷，1.5仍可能被整个跳过。首尾范围与严格次序，没有自动补上中间输出。"
    },
    {
      "type": "p",
      "text": "指数函数的双射性因此要几层一起工作：严格递增保证每个目标至多一个来源；两端极限找到一低一高的有限输入；连续性再用介值定理把每个正目标真正取到。"
    },
    {
      "type": "p",
      "text": "当这三步完成后，才可对每个y>0唯一反查参数。零虽能无限接近，却从不被取到，所以它不能混入对数的定义域。下面逐步证明这些保证，不把“越长越大”当成完整的值域论证。"
    },
    {
      "type": "callout",
      "title": "Order, continuity and range",
      "text": "The function $\\exp:\\mathbb R\\to(0,\\infty)$ is continuous and strictly increasing. Moreover $\\lim_{x\\to-\\infty}\\exp(x)=0$ and $\\lim_{x\\to+\\infty}\\exp(x)=+\\infty$. Its image is exactly $(0,\\infty)$, so it is bijective.",
      "tone": "insight"
    }
  ]
},
 s('order','A positive input gap gives an output ratio greater than one','先由 Bernoulli 得 exp(h)>1','再用加法法则传递次序。',
 proof('Strict monotonicity of exp',String.raw`Let $a<b$. We already know $\exp(t)\ge1+t>1$ for $t>0$.`,String.raw`Show $\exp(a)<\exp(b)$.`,[
 {title:'Use the positive input gap',body:String.raw`Put $h=b-a>0$. Then $\exp(h)>1$.`,why:'严格性来自正的输入差，而非仅知道函数值非负。'},
 {title:'Translate by the addition law',body:String.raw`$\exp(b)=\exp(a)\exp(h)>\exp(a)$ because $\exp(a)>0$.`,why:'乘固定正值保持严格次序。'}
 ],String.raw`Thus exp is strictly increasing, hence injective.`)),
 s('continuity','Prove continuity at zero and transport it everywhere','夹逼先在有限逼近式上建立','不从单调性直接推出连续性。',
 proof('Continuity of exp without derivatives',String.raw`Use the construction, Bernoulli and the addition/reciprocal laws.`,String.raw`Show exp is continuous at every real input.`,[
 {title:'Derive bounds for a small positive input',body:String.raw`Fix $0<h<1$. Bernoulli gives $(1+h/n)^n\ge1+h$. Also $(1+h/n)^{-n}=(1-h/(n+h))^n\ge1-nh/(n+h)\ge1-h>0$, hence $(1+h/n)^n\le1/(1-h)$. Taking $n\to\infty$ gives $1+h\le\exp(h)\le1/(1-h)$.`,why:'所谓标准上界在这里从有限倒数估计推导，避免把连续性隐藏进前提。'},
 {title:'Obtain the two-sided zero limit',body:String.raw`As $h\to0^+$, both bounds tend to one, so $\exp(h)\to1$. For $h<0$, put $t=-h>0$ and use $\exp(h)=1/\exp(t)\to1$. Thus $\exp(h)\to1=\exp(0)$ as $h\to0$.`,why:'只证明右极限不够，负侧用已证倒数法则补齐。'},
 {title:'Translate continuity to an arbitrary point',body:String.raw`For fixed $a$ and $h\to0$, $\exp(a+h)=\exp(a)\exp(h)\to\exp(a)$.`,why:'平移公式把任意点的问题归约到零处，并仅乘一个固定有限值。'}
 ],String.raw`Exp is continuous on all of R.`)),
 s('ends','The positive and negative ends have different limiting targets','下界给无穷增长，倒数给趋零','趋零不等于取到零。',
 p(String.raw`$x>0$ 时 $\exp(x)\ge1+x$。给任意高度 H，只要 x 足够大使 $1+x>H$，便得到 $\exp(x)\to+\infty$。`),
 p(String.raw`当 $x\to-\infty$，$-x\to+\infty$，于是 $\exp(x)=1/\exp(-x)\to0$。所有有限输入处的输出仍严格正，因此零只是远端极限，不是一个实际函数值。`)),
 s('onto','Continuity turns bracketing into attainment','目标 c 是任意正数','严格递增再负责唯一性。',
 proof('Surjectivity onto the positive reals',String.raw`Fix $c>0$. Use continuity and the two end limits.`,String.raw`Find exactly one $x\in\mathbb R$ such that $\exp(x)=c$.`,[
 {title:'Choose finite input endpoints',body:String.raw`The negative-end limit gives $a<0$ with $\exp(a)<c$. The positive-end limit gives $b>0$ with $\exp(b)>c$, so $a<b$.`,why:'介值定理要实际有限闭区间，而不是把正负无穷当区间端点。'},
 {title:'Apply the intermediate value theorem',body:String.raw`Exp is continuous on $[a,b]$. Since $\exp(a)<c<\exp(b)$, IVT supplies $x\in(a,b)$ with $\exp(x)=c$.`,why:'没有连续性，即使单调且两端逃逸也可能跳过某些目标。'},
 {title:'Use injectivity for uniqueness',body:String.raw`Strict monotonicity rules out two distinct inputs with the same output c.`,why:'存在与唯一是分开的证明义务。'}
 ],String.raw`Exp is a bijection from R onto (0,∞).`)),
 s('inverse','The completed range statement licenses a logarithm','一般单调函数仍可能有跳跃','逆函数定理还将提供连续性。',
 p(String.raw`例如 $f(x)=x$（$x<0$）而 $f(x)=x+1$（$x\ge0$）严格递增，且两端走向正负无穷，却漏掉整个 $[0,1)$。它展示单调性与远端行为不能代替连续性。`),
 p(String.raw`现在 exp 在区间上连续且严格单调，并且像恰为 $(0,\infty)$。连续逆函数定理使它的逆也连续且严格递增；这个逆正是下一篇的 log。`))
 ],takeaways:['正输入差的指数大于一，使 exp 严格递增。','零附近夹逼加平移法则建立处处连续。','两端极限提供有限夹持端点，IVT 给每个正数的原像。','零从不被取到，log 的定义域因此恰为正实数。'],connections:[{id:'intermediate-value',reason:'有限区间上的连续性保证正目标被实际取到。'},{id:'continuous-inverse',reason:'区间上的连续严格单调双射有连续逆。'},{id:'log-definition',reason:'完整双射结论才使全域 log 定义合法。'}]
}
];
