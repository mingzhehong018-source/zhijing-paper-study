import {type DeepLesson,p,m,callout,table,proof} from './lesson-types';

export const mapLessons:DeepLesson[]=[
{
 id:'cartesian',minutes:25,sourcePages:[10,10],sourceRefs:['Definitions 1.40–1.41 · printed p.10','Correction: swapped pairs or products need not always be different','Teaching expansion: projections, empty factors and product inclusion'],
 lead:"有序对保留分量的位置；笛卡尔积列出两个范围之间的全部允许配对。先分清配对与把成员合在一起的并集。",
 sections:[
 {
  "id": "ordered",
  "title": "Coordinates are part of the object",
  "zh": "交换分量一般会改变有序对",
  "summary": "有序对相等，要逐个位置比较。",
  "blocks": [
    {
      "type": "callout",
      "title": "Ordered pairs",
      "text": "An ordered pair $(a,b)$ has first component $a$ and second component $b$. Its defining equality rule is $(a,b)=(c,d)$ if and only if $a=c$ and $b=d$.",
      "tone": "insight"
    },
    {
      "type": "p",
      "text": "无序集合满足 $\\{1,2\\}=\\{2,1\\}$，有序对却有 $(1,2)\\ne(2,1)$。若两分量相同，$(1,1)$ 交换后仍不变；因此准确说法是不能任意交换，并非每次交换都必然产生新对象。"
    },
    {
      "type": "p",
      "text": "下面用A×B收集第一坐标来自A、第二坐标来自B的全部有序对。坐标范围各自检查，配对后的对象本身成为乘积集合的成员。"
    }
  ]
},
 {id:'definition',title:'Definition: all admissible pairs',zh:'两个分量各自通过自己的范围条件',summary:'笛卡尔积收集所有合法搭配。',blocks:[
 callout('Definition 1.40',String.raw`For sets $A,B$, define $A\times B=\{(a,b):a\in A,\ b\in B\}$. Thus $(x,y)\in A\times B$ exactly when $x\in A$ and $y\in B$.`),
 p(String.raw`若 $A=\{1,2\}$、$B=\{u,v\}$，积有 $(1,u),(1,v),(2,u),(2,v)$ 四个元素。每个元素是一个整体有序对，两个输入的选择彼此独立。相反，交集要求同一个对象同时在两边，不会创造新的配对对象。`),
 m(String.raw`A\times\varnothing=\varnothing=\varnothing\times A.`),
 p(String.raw`任何一个来源没有候选，就不存在完整配对。对有限集合，独立选择给出 $|A\times B|=|A|\,|B|$；重复列出同一个分量不会产生新元素，因为集合不记录重复。`)
 ]},
 {id:'reverse',title:'Swapping gives a bijection, not generally equality',zh:'交换分量可以对应，却未必是原集合',summary:'等势与相等不能混用。',blocks:[
 proof('The coordinate swap',String.raw`Let $A,B$ be sets and define $s:A\times B\to B\times A$ by $s(a,b)=(b,a)$.`,String.raw`Show that s is a bijection.`,[
 {title:'Check its value and reverse',body:String.raw`For $(a,b)\in A\times B$, $(b,a)\in B\times A$. Define $t:B\times A\to A\times B$ by $t(b,a)=(a,b)$.`,why:'先检查交换后落入新的目标范围，再明确反向法则。'},
 {title:'Check both reversals',body:String.raw`For every $(a,b)$, $t(s(a,b))=(a,b)$; similarly $s(t(b,a))=(b,a)$. Thus s has a two-sided inverse and is bijective.`,why:'每个搭配都能无损恢复，既没有合并不同输入，也没有遗漏目标配对。'}
 ],String.raw`The two products have the same cardinality.`),
 p(String.raw`$\{1\}\times\{2\}=\{(1,2)\}$ 与反向积不同，但可以通过交换一一对应。若 $A=B$，两个积本来就相等；若某个因子空，两边也都空。所以不能把讲义的 $A\times B\ne B\times A$ 当成没有例外的定理。`)
 ]},
 {id:'geometry',title:'Intervals produce regions with separate coordinate rules',zh:'区间的积如何成为平面区域',summary:'每条边的开闭来自相应分量的条件。',blocks:[
 p(String.raw`$[0,1]\times(2,3)$ 是所有满足 $0\le x\le1$、$2<y<3$ 的点 $(x,y)$。左右边界允许，水平上下边界不允许。两个区间是否相交与这个积是否非空无关；这里它们互不相交，但有许多合法配对。`),
 p(String.raw`$A\times A$ 也不只是对角线。对角线 $\{(a,a):a\in A\}$ 只保留两个分量相同的配对；积允许分别选择两个不同成员。函数图像则在积中再挑出符合输出规则的那些配对。`)
 ]},
 {id:'inclusion',title:'Product inclusion and its empty-set boundary',zh:'分量包含能推出积包含，反向需要非空',summary:'空积会隐藏关于因子的全部信息。',blocks:[
 m(String.raw`A\subseteq C,\ B\subseteq D\quad\Longrightarrow\quad A\times B\subseteq C\times D.`),
 p(String.raw`任取左边配对，两个分量分别进入对应目标，就得到右边成员资格。反方向若已知 $A\times B\subseteq C\times D$ 且 $A,B$ 都非空，则固定一个 $b_0\in B$ 可证明每个 $a\in A$ 属于 $C$，再固定一个 $a_0\in A$ 证明 $B\subseteq D$。`),
 callout('Why nonempty matters',String.raw`If $B=\varnothing$, then $A\times B=\varnothing$ is contained in every product, regardless of whether $A\subseteq C$. One cannot extract coordinate information from a pair that does not exist.`,'caution')
 ]},
 {id:'higher',title:'Products provide a language for relations',zh:'从配对空间走向函数',summary:'积是可能搭配的范围，关系再选择其中一部分。',blocks:[
 p(String.raw`一个从 $A$ 到 $B$ 的关系可以看成 $A\times B$ 的子集。函数要求每个输入恰好出现一个输出配对；一般关系则可以有输入没有配对，也可以对应多个输出。笛卡尔积先提供讨论所有这些关系的共同空间。`),
 p(String.raw`在三重积中，$((a,b),c)$ 与 $(a,(b,c))$ 按字面是不同嵌套对象，但可以自然对应到同一个三分量记录。省略括号写 $A\times B\times C$ 是约定，不应把自然对应误说成任意编码下字面相等。`)
 ]}
 ],takeaways:['有序对的相等按位置分别判断。','笛卡尔积搭配两个分量，交集检查同一个元素。','交换分量总给出双射，但产品一般不相等，也并非永远不相等。','从积包含恢复因子包含，需要防止空因子隐藏信息。'],connections:[{id:'membership',reason:'成员对象现在是一个完整的有序对。'},{id:'function-definition',reason:'函数图像是在积中满足恰好一个输出条件的子集。'},{id:'bijection',reason:'交换分量展示可逆对应与集合相等的区别。'}]
},
{
 id:'function-definition',minutes:26,sourcePages:[11,12],sourceRefs:['Definitions 2.1–2.2 and Example 2.6 · printed pp.11–12','Teaching expansion: totality, uniqueness, graphs and empty domains'],
 lead:"同一条“平方”公式，为什么一会儿能反查、一会儿不能，甚至连能否覆盖目标都变了？函数不只是一行计算规则，还包含允许问什么、承诺答到哪里。",
 sections:[
 {
  "id": "three-data",
  "title": "The same formula can define different maps",
  "zh": "公式一样，映射的性质为什么不一样？",
  "summary": "先把定义域、陪域和每次输出写齐。",
  "blocks": [
    {
      "type": "p",
      "text": "平方从实数到实数，2与−2同样输出4，还永远输出不了−1。若把陪域改为非负实数，就不再遗漏任何声明目标；再把输入也限制为非负实数，每个输出才有唯一来源。公式始终是x²，改变的是两端的范围。"
    },
    {
      "type": "p",
      "text": "函数的最低承诺只是：每个允许输入都得到恰好一个合法输出。多个输入共用一个结果完全允许；能否反查、是否覆盖整个陪域，是更强的附加性质。有限查表或分段规则也能履行同一承诺，不必先有初等公式。"
    },
    {
      "type": "callout",
      "title": "Function as a map",
      "text": "A function $f:A\\to B$ assigns to each $a\\in A$ exactly one element $f(a)\\in B$. Its data include the domain A, the codomain B and the assignment rule.",
      "tone": "insight"
    }
  ]
},
 {id:'graph',title:'The graph condition is an existence-and-uniqueness statement',zh:'图像作为积的子集，需要额外约束',summary:'任意一组配对不一定是函数。',blocks:[
 m(String.raw`G_f\subseteq A\times B,\qquad\forall a\in A\ \exists!b\in B:\ (a,b)\in G_f.`),
 p(String.raw`每个输入至少有一个配对是 totality，每个输入至多有一个输出是 uniqueness。图像 $\{(0,1)\}$ 对域 $\{0,1\}$ 缺少输入一的输出；图像 $\{(0,1),(0,2)\}$ 对域 $\{0\}$ 则给同一个输入两个不同输出。两者各违反一项要求。`),
 p(String.raw`图像法则已经给出所有配对后，输出陪域仍是映射声明的一部分。按本课的带类型映射约定，仅仅图像相同而陪域不同，仍需区分映射；陪域无法只从实际到达的点中恢复。`)
 ]},
 {id:'construction',title:'Verify a rule before studying its properties',zh:'先证明是映射，再讨论单满射',summary:'公式值存在、唯一并落入目标，是第一道检查。',blocks:[
 proof('A square rule with a valid target',String.raw`Define $f:\mathbb R\to[0,\infty)$ by $f(x)=x^2$.`,String.raw`Verify that the rule defines a function.`,[
 {title:'Existence and target membership',body:String.raw`For every real x, multiplication defines a real value $x^2$, and the order properties give $x^2\ge0$. Thus $x^2\in[0,\infty)$.`,why:'实际输出必须属于声明的陪域，而不仅是某个实数。'},
 {title:'Uniqueness of the output',body:String.raw`The rule assigns the single value obtained by multiplying x by itself. If a pair belongs to the graph, its second component must equal that value.`,why:'同一个输入不允许依照未说明的选择得到多个值。'}
 ],String.raw`The square rule is well defined with this domain and codomain.`),
 p(String.raw`若将陪域改为 $(0,\infty)$ 而保留输入零，这个规则连映射都不是，因为 $f(0)=0$ 不在目标内。先补救合法性，再谈“是否满射”；不能把目标不合法误归类为单纯不满射。`)
 ]},
 {id:'multivalued',title:'A relation may need a branch choice',zh:'方程关系不自动给出单值函数',summary:'唯一性需要规则，而不能靠任意挑选。',blocks:[
 p(String.raw`关系 $y^2=x$ 在 $x>0$ 时允许两个实数输出。写 $x\mapsto\pm\sqrt x$ 并没有给出到实数的单值函数。选取非负根得到 $x\mapsto\sqrt x$，则需要规定 $x\ge0$ 与输出非负；选择负根则是另一条规则。`),
 p(String.raw`反过来，不同输入得到同一个输出完全允许。常值函数对每个输入都给相同值，仍然满足“每个输入恰好一个输出”。函数唯一性约束的是固定一个输入后的输出，不是限制不同输入之间能否共用输出；后者属于单射。`)
 ]},
 {id:'empty',title:'The empty map tests the quantifiers',zh:'空域与空陪域的边界',summary:'没有输入时，恰好一个输出的要求是空范围全称。',blocks:[
 table(['Domain and codomain','Does a map exist?','Reason'],[
 [String.raw`$\varnothing\to B$`,'Yes, exactly one empty assignment','No input needs an output.'],
 [String.raw`$A\to\varnothing$ with $A\ne\varnothing$`,'No','Any chosen input would require a member of the empty target.'],
 [String.raw`$\varnothing\to\varnothing$`,'Yes','The empty assignment satisfies the condition.']]),
 p(String.raw`空映射不是“存在一个未定义输出”的映射，而是根本没有输入要求被违反。这个边界会影响空集上的单射、满射、双射及基数比较，因此不能在证明中未经说明就从任意域取一个元素。`)
 ]},
 {id:'higher',title:'Functions connect structure to behavior',zh:'从对应结构走向分析性质',summary:'连续、单调和可逆都建立在映射合法之后。',blocks:[
 p(String.raw`连续性比较附近输入的输出，单调性比较输入次序与输出次序，可逆性要求从输出找回输入。它们不是函数定义本身自动保证的性质。先分清基本映射与附加条件，才能避免看到熟悉图像就默认光滑或可逆。`),
 p(String.raw`读一个新映射，先检查域、陪域、法则和恰好一个输出，再判断实际像、纤维和额外性质。这样，复杂规则与简单公式接受的是同一套定义，而不是凭外观决定能否成为函数。`)
 ]}
 ],takeaways:['函数包含域、陪域与对应法则。','每个输入的存在性与唯一性都必须满足。','不同输入可以共用输出，这不违反函数定义。','空域允许空映射，非空域不能映入空陪域。'],connections:[{id:'cartesian',reason:'图像是输入输出配对的特殊子集。'},{id:'domain-image',reason:'声明的目标范围与实际输出集合需要分开。'},{id:'injectivity',reason:'不同输入共用输出是单射要排除的现象。'}]
},
{
 id:'dirichlet',minutes:27,sourcePages:[11,11],sourceRefs:['Example 2.3 · printed p.11','Teaching expansion: density-based proof of discontinuity at every real point','Dependencies: rational and irrational density are identified, not silently assumed'],
 lead:"规则可以精确到每一个实数，图像却在任何放大倍率下都无法变成一条局部平稳的线。定义明确，为什么完全不保证连续？",
 sections:[
 {
  "id": "definition",
  "title": "A perfectly defined function that is nowhere continuous",
  "zh": "再缩小输入窗口，也关不掉另一种输出",
  "summary": "用有理与无理的稠密性，解释有限采样图为什么不够。",
  "blocks": [
    {
      "type": "p",
      "text": "规定有理输入输出1，无理输入输出0。每个精确实数都恰好属于其中一类，所以函数完全合法；但任何小区间内都同时存在这两类输入，两种相差1的输出永远混在一起。"
    },
    {
      "type": "math",
      "tex": "D:\\mathbb R\\to\\{0,1\\},\\qquad D(x)=\\begin{cases}1,&x\\in\\mathbb Q,\\\\0,&x\\notin\\mathbb Q.\\end{cases}"
    },
    {
      "type": "p",
      "text": "若程序只代入有限位小数，它们全是有理数，采样图甚至可能让你误以为函数恒为1。这不是原函数连续，而是采样方式漏掉了整个分支。下面用“每个窗口内都存在”的数学保证证明不连续，不把有限位测量当成有理性判定器。"
    }
  ]
},
 {id:'image',title:'Two values, many inputs',zh:'像集很小，输入结构却很丰富',summary:'相同输出不意味着输入相近或相同。',blocks:[
 p(String.raw`像集恰好为 $\{0,1\}$，因为有理数与无理数都存在。映射到这个两点陪域是满射，却不是单射，例如零和一都映到一。若把陪域扩成实数，就不再满射；规则与实际像仍然相同。`),
 m(String.raw`D^{-1}(\{1\})=\mathbb Q,\qquad D^{-1}(\{0\})=\mathbb R\setminus\mathbb Q.`),
 p(String.raw`这两个原像组织了全部输入。原像记号不表示 D 有逆函数：每个输出都有许多来源，所以不能从一唯一找回某个有理数。`)
 ]},
 {id:'density',title:'Every neighborhood contains both branches',zh:'任何小区间都有两种输入',summary:'“稠密”是这里不能省略的数学依据。',blocks:[
 callout('Density facts used here',String.raw`Every nonempty open interval in $\mathbb R$ contains a rational and an irrational number. Therefore, for every $a\in\mathbb R$ and every $\delta>0$, there are both types of input within distance $\delta$ of a.`),
 p(String.raw`这不是说每个点同时有理又无理，而是说围绕任何点的小区间都无法只留下其中一种类型。稠密性与集合有多少元素是不同性质；有理数虽可数，仍然能出现在每个非空开区间里。相关证明在稠密性节点展开。`),
 p(String.raw`若还要求输入与中心不同，可在中心一侧取一个更小的非空开区间，例如 $(a,a+\delta)$，其中同样有两种类型。这样既满足距离要求，也避开了把中心点自己当作附近输入的漏洞。`)
 ]},
 {id:'proof',title:'A full proof of discontinuity',zh:'固定半个单位误差，任何输入阈值都会失败',summary:'两种中心情况分别选择相反分支。',blocks:[
 proof('D is discontinuous at every real point',String.raw`Use rational and irrational density. Continuity at a requires: for every $\varepsilon>0$ there is $\delta>0$ such that $|x-a|<\delta$ implies $|D(x)-D(a)|<\varepsilon$.`,String.raw`Show D is not continuous at any $a\in\mathbb R$.`,[
 {title:'Fix an output tolerance',body:String.raw`Fix arbitrary $a\in\mathbb R$ and set $\varepsilon_0=1/2$. Let $\delta>0$ be arbitrary.`,why:'否定连续性需要一个固定正误差，对每个候选阈值都能找到坏输入。'},
 {title:'Select the opposite type',body:String.raw`If a is rational, choose an irrational $x\in(a,a+\delta)$. If a is irrational, choose a rational x in that interval. Density supplies the required input in either case.`,why:'根据中心的分支选择相反分支，确保输出差始终为一。'},
 {title:'Verify the failed estimate',body:String.raw`In both cases $0<|x-a|<\delta$ while $|D(x)-D(a)|=1\ge\varepsilon_0$. Thus no positive delta works for this tolerance.`,why:'同一个输入同时满足距离前提并违反输出误差结论。'}
 ],String.raw`Since a was arbitrary, D is discontinuous everywhere.`)
 ]},
 {id:'graph',title:'A plotted picture cannot list all the points',zh:'图像直觉应尊重集合定义',summary:'两条稠密点列不是两条完整水平线。',blocks:[
 p(String.raw`函数图像是 $\{(x,1):x\in\mathbb Q\}\cup\{(x,0):x\notin\mathbb Q\}$。图像在两条水平线上分别稠密，但并不包含整条任一水平线；例如 $(\sqrt2,1)$ 不在图像中。屏幕像素无法分辨任意小尺度中的两种点。`),
 p(String.raw`因此用有限采样画图可能极具误导：若采样点都由有理数计算，画出的值可能全是一。这里应该让定义与稠密性控制直觉，而不是让绘图软件的有限采样取代函数的实际图像。`)
 ]},
 {id:'boundaries',title:'What this example separates',zh:'函数、满射、有界与连续是不同层次',summary:'规则很明确，仍可以处处不连续。',blocks:[
 p(String.raw`D 有界，且只有两个输出，却处处不连续。可见有界不控制附近输出是否接近，输出有限也不自动保证连续。另一方面，在有理数子域上限制 D，得到常值一；在无理数子域上限制，则得到常值零。相对域改变时，附近输入的要求也改变。`),
 p(String.raw`这个例子不说明分段函数必然不连续，也不说明复杂规则比简单公式更“不合法”。它给出的是一个精确边界：函数定义保证单值对应，连续性还需要额外的局部误差保证。`)
 ]}
 ],takeaways:['有理与无理两个分支定义了合法单值映射。','满射与否依赖陪域；原像存在不意味着逆函数存在。','两类数的稠密性保证任意阈值下都能找到相反分支。','有限采样图不能替代这个稠密图像的精确定义。'],connections:[{id:'function-definition',reason:'每个输入恰好进入一个分支，证明规则合法。'},{id:'rational-density',reason:'任意小区间都能提供有理输入。'},{id:'irrational-density',reason:'任意小区间同样提供无理输入。'},{id:'continuity',reason:'输出误差无法由输入阈值控制。'}]
},
{
 id:'domain-image',minutes:24,sourcePages:[11,13],sourceRefs:['Definition 2.2 and Example 2.7 · printed pp.11–13','Teaching expansion: images of subsets, fibers and empty images'],
 lead:"一条规则允许接收什么、声明输出到哪里、实际上输出了什么，是三个不同的问题。",
 sections:[
 {id:'definitions',title:'Three sets with different roles',zh:'输入、目标与实际到达',summary:'陪域是声明，像集是由规则决定的结果。',blocks:[
 {"type":"p","text":"设想将每位学生映到其选定导师。学校的全部导师是可选输出范围，但这一届学生可能只选到其中一部分；那部分才是实际像集。"},
        {"type":"p","text":"domain 是输入范围，codomain 是声明的输出范围，image 是真正出现的 f(x)。满射比较 image 与 codomain，不能把两者在定义时就默认相等。"},
        callout('Definition 2.2',String.raw`For $f:A\to B$, the domain is A, the codomain is B, and the image is $f(A)=\{b\in B:\exists a\in A,\ f(a)=b\}$. Always $f(A)\subseteq B$.`),
 p(String.raw`域内每个输入必须有输出；陪域中某个点却可能没有任何输入到达。这不违反函数定义，只会影响满射判断。像集不能任意指定，需要由法则与整个域共同决定。`)
 ]},
 {id:'squares',title:'The square rule exposes all three roles',zh:'平方映射怎样随范围改变',summary:'改变陪域不会改变已允许输入的计算值。',blocks:[
 table(['Declared map','Image','Surjective?'],[
 [String.raw`$\mathbb R\to\mathbb R,\ x\mapsto x^2$`,String.raw`$[0,\infty)$`,'No: negative targets are missed.'],
 [String.raw`$\mathbb R\to[0,\infty),\ x\mapsto x^2$`,String.raw`$[0,\infty)$`,'Yes.'],
 [String.raw`$[0,1]\to\mathbb R,\ x\mapsto x^2$`,String.raw`$[0,1]$`,'No.']]),
 p(String.raw`“平方不可能输出负数”只给出了像包含于非负实数；要说像恰好是整个非负半轴，还须对每个 $y\ge0$ 找到 $x=\sqrt y$。求像也有两个方向：排除不可能输出，以及验证所有声称可到达的目标。`)
 ]},
 {id:'proof',title:'Compute an image with both inclusions',zh:'求像不是只估计上下范围',summary:'每个合法目标都需要一个来源。',blocks:[
 proof('The image of a closed interval under squaring',String.raw`Let $f:\mathbb R\to\mathbb R$ be $f(x)=x^2$, and let $E=[-2,1]$.`,String.raw`Show $f(E)=[0,4]$.`,[
 {title:'Bound every output',body:String.raw`For $x\in E$, $|x|\le2$, so $0\le x^2\le4$. Hence $f(E)\subseteq[0,4]$.`,why:'先统一控制所有允许输入的输出。'},
 {title:'Reach every proposed target',body:String.raw`For $y\in[0,4]$, choose $x=-\sqrt y$. Then $-2\le x\le0\le1$, so $x\in E$ and $f(x)=y$.`,why:'选择负根，才能保证整个目标范围对应的来源都落在原区间内。'}
 ],String.raw`Both inclusions yield $f([-2,1])=[0,4]$.`)
 ]},
 {id:'subset-image',title:'Images of subsets collect attainable outputs',zh:'子集的像仍然是输出集合',summary:'把 E 中每个输入代入后，重复输出只保留一次。',blocks:[
 m(String.raw`f(E)=\{f(x):x\in E\}\quad(E\subseteq A),\qquad E\subseteq F\Rightarrow f(E)\subseteq f(F).`),
 p(String.raw`取更大的输入集合，旧的来源仍然允许，所以像只能扩大或保持。但像相等不保证输入子集相等：平方下 $\{-1\}$ 与 $\{1\}$ 有相同像 $\{1\}$。丢失输入信息正是非单射造成的合并。`),
 p(String.raw`空输入子集的像为空。反过来，若 $E$ 有成员，函数定义给这个成员一个输出，所以 $f(E)$ 不为空。因此像为空恰好对应原输入子集为空，前提是 f 确实在 E 上定义。`)
 ]},
 {id:'fiber',title:'Fibers describe how outputs are reached',zh:'一个目标背后有多少来源',summary:'像集记录到没到达，纤维记录由谁到达。',blocks:[
 callout('Fiber',String.raw`For $b\in B$, the fiber over b is $f^{-1}(\{b\})=\{a\in A:f(a)=b\}$. It may be empty, a singleton or have multiple elements.`),
 p(String.raw`对实数平方，负数的纤维为空，零的纤维是 $\{0\}$，正数 y 的纤维是 $\{-\sqrt y,\sqrt y\}$。于是满射要求每条目标纤维非空，单射要求每条纤维至多有一个成员，双射要求每条纤维恰有一个成员。`)
 ]},
 {id:'higher',title:'Separate declarations from consequences',zh:'先给映射，再研究它真正到达哪里',summary:'不要把同一个词同时用于目标与结果。',blocks:[
 p(String.raw`图像是配对集合 $\{(a,f(a)):a\in A\}$，像集则是输出集合 $f(A)$，它们不是同一层对象。一个点 $(a,b)$ 属于图像的条件，不能简化成只有 $b$ 属于像，因为还需检查它由这个特定 a 产生。`),
 p(String.raw`将陪域改成像集会自动获得满射，称作 corestriction；限制定义域则改变允许来源。两种操作可以组合，却承担不同作用。后续逆函数定义在像集上的写法，正是为了不要求未到达目标也有来源。`)
 ]}
 ],takeaways:['域规定输入，陪域规定目标，像集记录实际输出。','求像的等式需要两个方向：输出都在范围内，范围内目标都能到达。','像相等不保证输入子集相等。','目标纤维把单射、满射与双射统一到来源个数。'],connections:[{id:'surjectivity',reason:'满射就是实际像等于声明的陪域。'},{id:'preimage',reason:'纤维是单点目标集的原像。'},{id:'restriction',reason:'减少允许输入可能缩小实际像。'}]
},
{
 id:'preimage',minutes:29,sourcePages:[11,11],sourceRefs:['Definition 2.2(4) · printed p.11','Teaching expansion: inverse-image identities, direct-image inclusions and fibers'],
 lead:"平方没有定义在整条实轴上的逆函数，为什么我们仍然可以写f⁻¹({4})={−2,2}？原像不是强行撤销一次计算，而是把所有合格来源一起找回来。",
 sections:[
 {
  "id": "definition",
  "title": "No inverse function, but a perfectly valid preimage",
  "zh": "反查一个集合，不要求反查唯一输入",
  "summary": "结果条件向前算，合格输入向后收集。",
  "blocks": [
    {
      "type": "p",
      "text": "对f(x)=x²，看到结果4无法唯一恢复输入；可“哪些输入会得到4”仍是明确的问题，答案就是−2与2。若把输出条件放宽为0≤f(x)≤4，所有合格输入就组成[−2,2]。"
    },
    {
      "type": "math",
      "tex": "f^{-1}(\\{4\\})=\\{-2,2\\},\\qquad f^{-1}([0,4])=[-2,2]\\qquad(f:\\mathbb R\\to\\mathbb R,\\ f(x)=x^2)."
    },
    {
      "type": "p",
      "text": "原像始终收集定义域里的输入，可以有多个、一个或没有。上标−1在这里不预设逆函数存在。先固定候选x，算f(x)，再检查它是否满足目标条件，这个方向会把输出端的逻辑条件完整拉回输入端。"
    },
    {
      "type": "callout",
      "title": "Definition 2.2(4)",
      "text": "For $f:A\\to B$ and $C\\subseteq B$, define $f^{-1}(C)=\\{a\\in A:f(a)\\in C\\}$. This inverse-image notation is defined for every function, whether or not an inverse function exists.",
      "tone": "insight"
    }
  ]
},
 {id:'example',title:'Solve inequalities to compute a preimage',zh:'原像把目标区间翻译成输入条件',summary:'多分支要完整保留，端点按原不等式判断。',blocks:[
 table(['For f(x)=x² on R','Preimage'],[
 [String.raw`$f^{-1}([1,4])$`,String.raw`$[-2,-1]\cup[1,2]$`],
 [String.raw`$f^{-1}(\{0\})$`,String.raw`$\{0\}$`],
 [String.raw`$f^{-1}((-\infty,0))$`,String.raw`$\varnothing$`]]),
 p(String.raw`第一行要解 $1\le x^2\le4$，得到 $1\le|x|\le2$，正负两条分支都满足。只写 $[1,2]$ 会漏掉负来源。这里 f 不是单射，但每个原像仍然定义清楚，这正说明原像与逆函数有不同任务。`)
 ]},
 {id:'laws',title:'Preimages preserve logical operations exactly',zh:'同一个输入的输出，支持完整并交规律',summary:'无需单射或满射，也能得到相等。',blocks:[
 proof('Preimages of intersections and complements',String.raw`Let $f:A\to B$ and $C,D\subseteq B$. Complements are taken in B for targets and in A for inputs.`,String.raw`Show $f^{-1}(C\cap D)=f^{-1}(C)\cap f^{-1}(D)$ and $f^{-1}(B\setminus C)=A\setminus f^{-1}(C)$.`,[
 {title:'Intersection membership',body:String.raw`For any $a\in A$, $a\in f^{-1}(C\cap D)$ iff $f(a)\in C$ and $f(a)\in D$, iff $a\in f^{-1}(C)\cap f^{-1}(D)$.`,why:'两项条件都作用于同一个输出 f(a)，不会出现不同来源被混用的问题。'},
 {title:'Complement membership',body:String.raw`For $a\in A$, $f(a)\in B$ always. Thus $a\in f^{-1}(B\setminus C)$ iff $f(a)\notin C$, iff $a\notin f^{-1}(C)$, iff $a\in A\setminus f^{-1}(C)$.`,why:'输入和输出的补集环境不同，必须分别写成 A 与 B。'}
 ],String.raw`The pointwise equivalences prove both identities.`),
 p(String.raw`同样 $f^{-1}(\bigcup_i C_i)=\bigcup_i f^{-1}(C_i)$，对非空或空指标都采用已声明的环境相对约定。任意交也保持：把“f(a) 属于每个 C_i”翻成每个原像条件即可。`)
 ]},
 {id:'image-contrast',title:'Direct images behave differently',zh:'直接像可能把不同输入合并',summary:'原像的交集等式不能照搬到直接像。',blocks:[
 m(String.raw`f(E\cap F)\subseteq f(E)\cap f(F).`),
 p(String.raw`若同一个输入同时在 E 与 F，它的输出自然同时在两边像内；反向却可能来自不同输入。平方映射下取 $E=\{-1\},F=\{1\}$，左边为空，右边是 $\{1\}$。这个反例精确暴露了非单射合并来源的问题。`),
 p(String.raw`直接像仍保持并：输出由并集内某个输入产生，就来自至少一边。若 f 单射，交集等式也恢复，因为同一个输出的两份来源必须相等。不要把“所有集合操作都保持”当成像与原像共有的性质。`)
 ]},
 {id:'round-trip',title:'Going out and coming back may enlarge or trim',zh:'像与原像往返，何时能恢复原集合',summary:'没有来源的目标会被删掉，共用输出的输入会被补进来。',blocks:[
 m(String.raw`f(f^{-1}(C))=C\cap f(A),\qquad E\subseteq f^{-1}(f(E))\quad(E\subseteq A).`),
 p(String.raw`第一式从目标集合 C 中只保留真正到达的点；若 f 满射，它就等于 C。第二式包含原来 E，但还会纳入所有与 E 成员共用输出的输入；若 f 单射，就不会增加额外来源。平方下 $E=\{1\}$ 往返后变成 $\{-1,1\}$。`)
 ]},
 {id:'analysis',title:'Preimages translate structure between spaces',zh:'从输出条件研究输入位置',summary:'分析中的连续性将反复使用这套语言。',blocks:[
 p(String.raw`要求 $|f(x)-L|<\varepsilon$，就是要求输入落在目标邻域 $(L-\varepsilon,L+\varepsilon)$ 的原像中。连续性可以研究这些原像是否具有适当的开集结构。这不是先假定 f 可逆，而是把输出条件精确地拉回输入。`),
 p(String.raw`读到 $f^{-1}(C)$，先看括号内是否是集合；若是，按原像定义读取。若写 $f^{-1}(b)$ 并指逆函数值，则必须已经建立可逆性并说明其定义域。相同上标的两种用法，需要用对象类型和上下文区分。`)
 ]}
 ],takeaways:['原像对任何函数都定义，不要求有逆函数。','原像位于输入域，目标集合可以含未到达点。','原像精确保持并、交与相对补，直接像的交通常只有包含。','往返是否恢复集合，分别受满射与单射控制。'],connections:[{id:'inverse',reason:'逆函数值要求可逆，原像集合则不要求。'},{id:'intersection',reason:'同一个输出同时满足条件，给出原像交集等式。'},{id:'injectivity',reason:'单射排除往返时增加共用输出的额外来源。'},{id:'continuity',reason:'输出邻域可以通过原像变成输入条件。'}]
},
{
 id:'elementary-functions',minutes:25,sourcePages:[11,12],sourceRefs:['Elementary-function discussion · printed pp.11–12','Teaching expansion: natural domains, cancellation holes and branch restrictions','Exponential and logarithmic constructions remain in their later course nodes'],
 lead:"熟悉的函数名字并不能代替定义域检查。一条表达式只有在所有运算合法时，才真正给出对应的输出。",
 sections:[
 {id:'families',title:'Familiar expressions are families of maps',zh:'初等公式是起点，不是免检通行证',summary:'先给实数范围，再检查每种运算的要求。',blocks:[
 {"type":"p","text":"若模型用“面积的平方根”表示正方形边长，负面积不能作为实数输入；若用数量的倒数表示平均分摊，零数量也必须先排除。"},
        {"type":"p","text":"将表达式逐层拆成基本运算，并追踪各层允许的输入。图像的整体形状帮助理解，domain 和每一步运算的条件则负责保证公式有意义。"},
        table(['Expression family','Real-domain requirement'],[
 ['Polynomial','Every real input is allowed.'],
 ['Rational expression p(x)/q(x)','The denominator must be nonzero.'],
 ['Even root','The radicand must be nonnegative.'],
 ['Logarithm','The argument is positive; the base is positive and different from 1.'],
 ['Tangent','The cosine denominator must not vanish.']]),
 p(String.raw`本节把指数、对数、三角函数作为已经熟悉的实函数使用；它们的严格构造会在后续相应节点给出。承认这种依赖，比把熟悉图像当作所有性质的证明更清楚。`)
 ]},
 {id:'natural-domain',title:'A natural domain is the largest admissible input set',zh:'自然定义域由全部运算条件共同决定',summary:'“最大的合法范围”不排除以后主动限制。',blocks:[
 p(String.raw`例如 $r(x)=\sqrt{x-1}/(x-2)$ 要求 $x\ge1$ 且 $x\ne2$，自然定义域为 $[1,2)\cup(2,\infty)$。根式与分母两个条件必须同时满足，不能分别给出范围后再取并。`),
 m(String.raw`\operatorname{Dom}\!\left(\frac{\sqrt{x-1}}{x-2}\right)=\{x\in\mathbb R:x\ge1,\ x\ne2\}.`),
 p(String.raw`自然定义域是根据当前表达式选择的习惯，不是函数只能使用这个域。可以在合法范围的子集上定义限制映射，但不能无说明把非法输入也纳入。陪域还需要另外声明，它不是定义域计算的产物。`)
 ]},
 {id:'cancellation',title:'Cancellation does not fill a missing input',zh:'约分保留合法点上的值，不恢复被排除的点',summary:'同一公式形状不一定代表同一个映射。',blocks:[
 proof('A removable algebraic hole',String.raw`Let $f:\mathbb R\setminus\{1\}\to\mathbb R$ be $f(x)=(x^2-1)/(x-1)$, and let $g:\mathbb R\to\mathbb R$ be $g(x)=x+1$.`,String.raw`Show f equals the restriction of g, while f and g are not the same declared map.`,[
 {title:'Simplify on the valid domain',body:String.raw`For $x\ne1$, $x-1\ne0$, so $f(x)=(x-1)(x+1)/(x-1)=x+1=g(x)$.`,why:'约分之前明确非零条件，保证代数操作合法。'},
 {title:'Compare the domains',body:String.raw`The map g is defined at 1 and has value 2 there; f has no input 1 in its domain. Thus $f=g|_{\mathbb R\setminus\{1\}}$, but the declared domains differ.`,why:'点上法则一致不抹去映射的域数据。'}
 ],String.raw`Cancellation gives equality on the common domain, not an automatic extension.`)
 ]},
 {id:'composition',title:'Nested expressions require inside-out domain checks',zh:'先检查内层，再检查输出能否进入外层',summary:'每层合法不代表任意组合都合法。',blocks:[
 p(String.raw`$\log(\sqrt x)$ 先要求 $x\ge0$，再要求 $\sqrt x>0$，最终是 $x>0$。$\sqrt{\log x}$ 则先要求 $x>0$，再要求 $\log x\ge0$；以自然对数为例，最终是 $x\ge1$。次序改变，合法范围也改变。`),
 p(String.raw`不能先把所有符号看成在实数上无条件可算，再在最后检查结果。函数复合要求中间输出属于下一层的域，这条结构性条件比逐例记公式更能迁移到新表达式。`)
 ]},
 {id:'branches',title:'Inverse notation may hide a restricted branch',zh:'根号和反三角函数都包含选择',summary:'多值关系需要限制才能变成单值映射。',blocks:[
 p(String.raw`实数中的 $\sqrt x$ 按定义取非负根，所以 $\sqrt{x^2}=|x|$，并非对所有实数都等于 x。若没有非负根约定，同一个正数会有两个候选输出，无法成为通常意义的实值函数。`),
 p(String.raw`sin 在整个实数轴上不单射，因此 arcsin 作为逆映射使用时，要对应 sin 在 $[-\pi/2,\pi/2]$ 的限制。这样 $\arcsin(\sin x)=x$ 仅在该限制域上成立；而 $\sin(\arcsin y)=y$ 在 $y\in[-1,1]$ 上成立。两个往返式的范围不同。`)
 ]},
 {id:'higher',title:'A formula is useful only with its conditions attached',zh:'条件跟随恒等式，才能在证明中安全使用',summary:'合法范围、陪域与性质要分开处理。',blocks:[
 p(String.raw`对数公式 $\log(x^q)=q\log x$ 在实分析中的常用版本要求 $x>0$；不能看到 $x^q$ 对某个负数碰巧有意义，就忽略右边对数的定义域。每次变形都要确认左右两边同时有定义。`),
 p(String.raw`初等函数会为后续极限与连续性提供重要例子，但熟悉公式不替代这些性质的证明。先控制域、分支与可逆性，再研究变化规律，可以避免把计算习惯误当成普遍定理。`)
 ]}
 ],takeaways:['自然定义域是全部运算条件的交，而不是各条件范围的并。','约分只在非零分母处成立，不自动扩展函数域。','复合表达式要由内向外检查中间值范围。','根号与反三角函数的分支约定影响往返恒等式。'],connections:[{id:'function-definition',reason:'表达式仍需域和陪域才能确定映射。'},{id:'restriction',reason:'主动选择较小域可以建立所需分支。'},{id:'composition',reason:'嵌套表达式的合法性来自中间值要求。'},{id:'inverse',reason:'反向规则必须在单值分支上定义。'}]
},
{
 id:'injectivity',minutes:27,sourcePages:[12,13],sourceRefs:['Definition 2.5(1), Examples 2.6–2.7 · printed pp.12–13','Teaching expansion: fibers, domain restriction and inverse existence on the image'],
 lead:"只知道两人的平均分是50，你还能还原他们各自的分数吗？一个结果可能合并不同来源，单射正是在检查这种信息损失。",
 sections:[
 {
  "id": "definition",
  "title": "What was lost in the average?",
  "zh": "输出很确定，为什么来源仍不确定？",
  "summary": "从碰撞看清函数与单射承担不同要求。",
  "blocks": [
    {
      "type": "p",
      "text": "两人得40与60，平均50；两人各得50，平均也为50。两组原始记录不同，却被同一条平均规则压成了同一个输出。若只保留这个50，就无法在没有额外信息时唯一恢复原记录。"
    },
    {
      "type": "math",
      "tex": "f(a,b)=\\frac{a+b}{2},\\qquad f(40,60)=f(50,50)=50,\\quad(40,60)\\ne(50,50)."
    },
    {
      "type": "p",
      "text": "这个规则仍是合法函数：每一组输入都会给出唯一平均。它欠缺的是反向识别能力——同一个输出50有不止一个输入来源。这种碰撞正是单射不允许的情况。"
    },
    {
      "type": "callout",
      "title": "Definition 2.5(1)",
      "text": "A map $f:A\\to B$ is injective if for all $x,y\\in A$, $f(x)=f(y)$ implies $x=y$. Equivalently, $x\\ne y$ implies $f(x)\\ne f(y)$.",
      "tone": "insight"
    },
    {
      "type": "p",
      "text": "这里的一个输入是整对分数(a,b)，不是单独的a或b。若用x、y表示两组输入，检查f(x)=f(y)能否迫使x=y；若找出不同的x、y却输出相同，就已否定单射。"
    }
  ]
},
 {id:'proof',title:'Start with equal outputs',zh:'把待排除的碰撞作为起点',summary:'任意两个输入的相等输出都必须被处理。',blocks:[
 proof('An affine map with nonzero slope is injective',String.raw`Let $c,d\in\mathbb R$ with $c\ne0$, and define $f:\mathbb R\to\mathbb R$ by $f(x)=cx+d$.`,String.raw`Show f is injective.`,[
 {title:'Take arbitrary equal-output inputs',body:String.raw`Let $x,y\in\mathbb R$ and assume $f(x)=f(y)$. Then $cx+d=cy+d$, so $c(x-y)=0$.`,why:'输入任意，唯一附加假设就是定义要求检查的输出相等。'},
 {title:'Use the nonzero coefficient',body:String.raw`Since $c\ne0$, division by c gives $x-y=0$, hence $x=y$.`,why:'非零斜率是保留输入信息的关键，不能省略。'}
 ],String.raw`Thus f is injective.`),
 p(String.raw`若 $c=0$，f 是常值，零和一的输出相同而输入不同，便给出反例。单射证明与否定需要不同证据：证明处理所有可能输入对，否定只需一对合法碰撞。`)
 ]},
 {id:'squaring',title:'A collision can disappear after restriction',zh:'减少输入，可以恢复区分能力',summary:'平方的非单射来自正负输入合并。',blocks:[
 p(String.raw`实数平方不是单射，因为 $f(-1)=f(1)=1$。限制到 $[0,\infty)$ 后，若 $x^2=y^2$，则 $(x-y)(x+y)=0$。若 $x+y>0$，得到 $x=y$；若 $x+y=0$，两者都非负又迫使 $x=y=0$。`),
 p(String.raw`这里不能无条件除以 $x+y$，否则会漏掉零输入。非负范围也不能省略：在整个实数域上，另一个因子为零允许 $y=-x$。域的选择决定哪些碰撞必须被排除。`)
 ]},
 {id:'fibers',title:'Each fiber has at most one member',zh:'从来源集合读单射',summary:'空纤维允许，遗漏目标不影响单射。',blocks:[
 m(String.raw`f\text{ injective}\Longleftrightarrow\forall b\in B:\ f^{-1}(\{b\})\text{ has at most one element}.`),
 p(String.raw`“至多一个”包括零个，所以单射不保证满射。$n\mapsto2n$ 从正整数到正整数是单射，但遗漏所有奇数。将陪域扩大而不改变现有输出，也不会创造输入碰撞，因此单射不受这种合法扩大影响。`),
 p(String.raw`相反，改变域会改变输入对。限制域保留单射，但扩大域可能引入原来不存在的碰撞。函数性质应始终与明确范围一起陈述。`)
 ]},
 {
  "id": "inverse",
  "title": "Injectivity permits reversal on the image",
  "zh": "实际到达的输出可以唯一找回来源",
  "summary": "未到达目标仍然不能反算。",
  "blocks": [
    {
      "type": "p",
      "text": "对单射 f，若 $b\\in f(A)$，像的定义提供至少一个来源，单射再保证这个来源至多一个，所以恰好一个。于是反向对应 $f(A)\\to A$ 成为函数。若 $b\\in B\\setminus f(A)$，则没有来源，因此不能把这个反向规则无条件定义在整个 B 上。"
    },
    {
      "type": "p",
      "text": "这解释了为什么单射足以在像集上可逆，却不一定在陪域上可逆。逆函数的存在性由满射补齐，唯一性由单射补齐；两种性质各解决一个不同问题。"
    },
    {
      "type": "p",
      "text": "在平均分模型里，若额外知道两人的分差，就多了一条可用于恢复的信息；但那已改变保留的输出内容。不能把事后加入的信息，当成原先只记录平均值的规则本来就可逆。"
    }
  ]
},
 {id:'cancel',title:'Injectivity is a valid cancellation rule',zh:'相同输出能约去共同外层函数',summary:'约去函数需要单射，不是普遍代数操作。',blocks:[
 m(String.raw`f(u)=f(v),\quad f\text{ injective}\quad\Longrightarrow\quad u=v.`),
 p(String.raw`如果把平方函数“从等式两边约去”却没有限制输入，就可能从 $(-1)^2=1^2$ 错推负一等于一。单射正是允许这种信息恢复的条件。后续复合映射证明也会反复用到这个取消规则。`),
 p(String.raw`单射并不意味着单调或连续。它首先是集合层面的信息条件；在实区间上结合连续性后才能推出某些次序性质。不要把熟悉的递增函数例子当作定义中的额外要求。`)
 ]}
 ],takeaways:[
  "函数保证每个输入输出唯一；单射额外保证一个输出至多一个来源，防止反向识别时的碰撞。",
  "证明常从任意相等输出出发，反例只需一个碰撞对。",
  "域限制可能恢复单射，陪域合法扩大不改变碰撞情况。",
  "单射使反向规则在像集上单值，并支持约去外层映射。"
],connections:[{id:'function-definition',reason:'单射是合法函数之外的额外条件。'},{id:'inverse',reason:'唯一来源保证反向规则单值。'},{id:'restriction',reason:'缩小域可以排除碰撞。'},{id:'composition-properties',reason:'复合证明利用单射取消规则。'}]
},
{
 id:'surjectivity',minutes:27,sourcePages:[12,13],sourceRefs:['Definition 2.5(2) and Example 2.7 · printed pp.12–13','Teaching expansion: quantified witnesses, target dependence and empty cases'],
 lead:"一个规则能处理每个输入，不代表它能生成每个预期输出。满射检查的是输出范围有没有被遗漏。",
 sections:[
 {id:'definition',title:'Definition: no target is missed',zh:'陪域中的每个对象都有来源',summary:'定义直接比较声明目标与实际像。',blocks:[
 {"type":"p","text":"假设学生分配到三个研讨班，规则给每位学生一个班级，但第三个班无人被分配。规则仍是函数，却没有覆盖全部预先声明的班级。"},
        {"type":"p","text":"surjective 要求每个 codomain 中的 y 都能找到至少一个输入 x 使 f(x)=y。可以多个人对应同一个 y；关键是一个输出候选也不遗漏。"},
        callout('Definition 2.5(2)',String.raw`A function $f:A\to B$ is surjective if $\forall b\in B\ \exists a\in A:f(a)=b$. Equivalently, $f(A)=B$.`),
 p(String.raw`顺序是先给任意目标 b，再选可依赖 b 的来源 a。定义没有要求一个输入同时映到所有目标，也没有要求每个目标只有一个来源。后者是单射负责的条件。`)
 ]},
 {id:'proof',title:'Construct a source from an arbitrary target',zh:'从目标反求，再验证来源合法',summary:'解出公式只是构造候选，还不是完整证明。',blocks:[
 proof('An affine map is onto R when its slope is nonzero',String.raw`Let $f:\mathbb R\to\mathbb R$ be $f(x)=cx+d$, with $c\ne0$.`,String.raw`Show f is surjective.`,[
 {title:'Fix the target and construct',body:String.raw`Let $y\in\mathbb R$ be arbitrary. Define $x=(y-d)/c$. Since c is nonzero, this is a real number.`,why:'先固定任意目标，再检查构造出的输入属于域。'},
 {title:'Verify the output',body:String.raw`Then $f(x)=c((y-d)/c)+d=y$. Thus every real y has a preimage.`,why:'代回规则验证承诺的等式，而不只停在反求公式。'}
 ],String.raw`Hence f maps onto its entire codomain R.`)
 ]},
 {id:'codomain',title:'Surjectivity changes when the target changes',zh:'同一法则可以满射，也可以不满射',summary:'陪域不是无关的装饰。',blocks:[
 p(String.raw`平方从实数到实数不满射，因为负一没有来源。改成到 $[0,\infty)$ 就满射：给定任意 $y\ge0$，正根或负根都能提供来源。改陪域为 $(0,\infty)$ 却不能保留输入零，因为输出零不在声明目标中，规则先失去合法性。`),
 p(String.raw`非负实数域上 $x\mapsto x+1$ 到非负实数不满射，因为零没有来源；从目标方程形式上得到 $x=-1$，恰好暴露输入不合法。寻找逆公式时，域检查不能被代数求解替代。`)
 ]},
 {id:'fibers',title:'Every fiber is nonempty',zh:'多对一仍然可以满射',summary:'满射只排除空纤维，不排除大纤维。',blocks:[
 m(String.raw`f\text{ surjective}\Longleftrightarrow\forall b\in B:\ f^{-1}(\{b\})\ne\varnothing.`),
 p(String.raw`$x\mapsto x^2$ 从实数到非负实数就是多对一的满射。一个常值函数到单元素陪域也满射，即使域有很多元素。相反，一个单射可能遗漏许多目标。单射和满射分别控制来源唯一与来源存在，不能相互代替。`)
 ]},
 {id:'empty',title:'Empty domains and targets expose the existence condition',zh:'空域不能覆盖非空目标',summary:'先确认函数是否存在，再判断满射。',blocks:[
 table(['Map','Surjective?','Reason'],[
 [String.raw`$\varnothing\to B$ with $B\ne\varnothing$`,'No','A target exists but no source does.'],
 [String.raw`$\varnothing\to\varnothing$`,'Yes','There is no missed target.'],
 [String.raw`$A\to\varnothing$ with $A\ne\varnothing$`,'No such map exists','A required source cannot receive any value.']]),
 p(String.raw`不能把最后一行仅说成“不满射”，因为它连给每个输入赋值都做不到。对于已经存在的映射，若陪域为空，域也必须为空，这个唯一情形是双射。空情况让存在量词与全称量词的职责变得可见。`)
 ]},
 {id:'higher',title:'Onto statements are construction tasks',zh:'满射证明也是一种统一的存在性证明',summary:'任意目标都要处理，但每个目标可以使用自己的来源。',blocks:[
 p(String.raw`否定满射是存在一个目标 b，对所有合法输入 a 都有 $f(a)\ne b$。展示“某个输入没有映到 b”远远不够，必须排除 b 的全部来源。平方到实数的负目标反例之所以有效，是因为任意实数平方都非负。`),
 p(String.raw`把陪域缩到实际像能自动得到满射，但那是新的目标声明，不是证明原来的映射已经满射。研究一个映射时，可先求像，再比较它与陪域；两种路线最终都应明确处理所有目标的来源。`)
 ]}
 ],takeaways:['满射要求每个陪域目标有至少一个合法来源。','来源可依赖目标，不要求唯一。','求出候选逆公式后仍要检查输入域与输出等式。','陪域改变会改变满射，目标不合法则先违反函数定义。'],connections:[{id:'domain-image',reason:'满射等价于像与陪域完全相等。'},{id:'bijection',reason:'满射提供逆函数所需的存在性。'},{id:'quantifier-negation',reason:'不满射需要一个目标排除所有来源。'}]
}
];
