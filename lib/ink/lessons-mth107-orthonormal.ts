import {p,m,callout,proof,table,section as s} from './lesson-types';
import {linearLesson as L} from './mth107-authoring';
const t=String.raw;
export const linearOrthonormalLessons=[
L('orthonormal-family','一套测量方向若互不串扰，而且每个方向都用同一份单位，读数就特别干净。标准正交族把这两件事同时落实，但“干净的测量方向”还不意味着已经覆盖所有可能对象。',[123,125],[
 s('definition','Separate mutual perpendicularity from unit length','标准正交有两个要求','每个方向还必须长度为1。',
  callout('Orthonormal family',t`A family $(e_i)$ is orthonormal if $\langle e_i,e_j\rangle=\delta_{ij}$, where δᵢⱼ=1 for i=j and 0 otherwise. Thus every member has norm 1 and distinct members are orthogonal.`),
  p('Orthogonal只要求不同成员内积零；orthonormal还把各自长度归一。零向量可放进某些正交族，却永远不能成为标准正交族成员。')),
 s('example','Normalising removes scale but not overlap','把箭头缩短不等于正交化','方向关系与长度分别处理。',
  p(t`(1,1)、(1,−1)彼此正交，但长度都是√2。各除以√2，得到e₁=(1,1)/√2、e₂=(1,−1)/√2，才是标准正交族。`),
  p('若原来是(1,0)、(1,1)，分别除以自己的长度后内积仍为1/√2。单独归一化不会消除重叠，必须先扣除已有方向的贡献。')),
 s('identity','The coefficient norm becomes the vector norm','标准正交让系数各自记账','这也直接排除冗余。',
  proof('Norm of a finite orthonormal combination','Let e₁,…,eₖ be orthonormal and aⱼ∈F.',t`Show $\|\sum_j a_je_j\|^2=\sum_j|a_j|^2$, hence independence.`,[
   {title:'Apply Pythagoras to the scaled directions',body:t`The vectors aⱼeⱼ remain pairwise orthogonal. Thus $\|\sum_j a_je_j\|^2=\sum_j\|a_je_j\|^2=\sum_j|a_j|^2$.`,why:'每个eⱼ长度为1，所有交叉项为零。'},
   {title:'Inspect a zero combination',body:'If the combination is zero, the sum of nonnegative |aⱼ|² is zero, so every coefficient vanishes.',why:'无关性来自平方和的正定，不靠向量数量猜测。'}
  ],'An orthonormal family has no finite linear redundancy.')),
 s('coefficients','Inner products recover coefficients within the span','能表示的对象可以直接读取系数','不是任意对象都已进入span。',
  m(t`v=\sum_{j=1}^k a_je_j\quad\Longrightarrow\quad \langle v,e_i\rangle=a_i.`),
  p('把展开式放在第一变量，只有第i项留下。若v不在这组方向的span里，同样能算内积，但这些数字只描述其投影部分，不能保证重新合成v。')),
 s('bessel','Partial measurements cannot contain more squared size than the whole','有限方向读数的上限','Bessel不等式把缺失部分写出来。',
  m(t`p=\sum_{j=1}^k\langle v,e_j\rangle e_j,\quad r=v-p,\quad \|v\|^2=\sum_{j=1}^k|\langle v,e_j\rangle|^2+\|r\|^2.`),
  p('逐个计算⟨r,eᵢ⟩=0，所以r与p正交，再用勾股得到等式。去掉非负残差便有有限Bessel不等式。等号恰好表示v已在这组方向的span里。')),
 s('basis','Independent directions need not be enough directions','标准正交族不一定是基','生成仍需单独检查。',
  p('R³中只有e₁=(1,0,0)、e₂=(0,1,0)时，它们标准正交但生成不了(0,0,1)。若V有限维且族有dimV个成员，无关与长度计数才保证它们生成V。'),
  p('无限族的无关性仍按每个有限关系检查；它与允许无限级数展开是两种不同问题。'))
],['标准正交同时要求互相垂直与单位长度。','有限线性组合的长度平方等于系数模平方和。','内积读数只保证重建span内的对象；成为基还需生成整个空间。'],['orthonormal-basis','gram-schmidt','orthogonal-projection'],15),

L('orthonormal-basis','普通坐标需要解一份配方；标准正交坐标却能把每份用量直接测出来。原因不是某个计算捷径，而是每个测量方向只响应自己，对其他方向的响应都为零。',[125,126],[
 s('definition','A complete collection of clean measuring directions','标准正交加上足够使用','本篇以有限维为主。',
  callout('Orthonormal basis',t`An orthonormal basis of V is an orthonormal family that spans V. For a finite ordered orthonormal basis $(e_1,\ldots,e_n)$, every v has $v=\sum_j\langle v,e_j\rangle e_j$.`),
  p('它首先是一组基，所以对象确有唯一展开；标准正交再让系数可以直接读取。存在与唯一不是由读数公式凭空产生。')),
 s('proof','Read one coefficient without solving the whole system','为什么一个内积就能读一个坐标？','先使用已有展开，再隔离一项。',
  proof('Orthonormal coordinates and Parseval identity','Let E=(e₁,…,eₙ) be an orthonormal basis of V.','Recover the coefficients and the squared norm.',[
   {title:'Use the basis expansion',body:t`Write $v=\sum_j a_je_j$ using the basis property.`,why:'生成性与无关性保证存在唯一系数。'},
   {title:'Test against one direction',body:t`$\langle v,e_i\rangle=\sum_j a_j\langle e_j,e_i\rangle=a_i$.`,why:'使用本站第一变量线性的约定，标准正交消去其余项。'},
   {title:'Measure the whole expansion',body:t`By Pythagoras, $\|v\|^2=\sum_j|a_j|^2=\sum_j|\langle v,e_j\rangle|^2$.`,why:'所有方向都覆盖后，Bessel残差变成零。'}
  ],'The coordinate map preserves inner products and norms.')),
 s('worked','The same vector gets new readable coordinates','对象不动，读数方向旋转','用重建核对读数。',
  m(t`e_1=\frac{(1,1)}{\sqrt2},\quad e_2=\frac{(1,-1)}{\sqrt2},\quad v=(3,2),\quad [v]_E=\begin{pmatrix}5/\sqrt2\\1/\sqrt2\end{pmatrix}.`),
  p('重建得到(5/2)(1,1)+(1/2)(1,−1)=(3,2)。系数平方和25/2+1/2=13，等于原长度平方9+4。这同时检查了方向与归一化因子。')),
 s('nonunit','Orthogonal but nonunit bases need a denominator','漏掉单位长度会多算多少？','普通正交基仍可快速读数，但公式不同。',
  m(t`v=\sum_j\frac{\langle v,b_j\rangle}{\langle b_j,b_j\rangle}b_j\qquad\text{for a finite orthogonal basis }(b_j).`),
  p('若用b₁=(1,1)、b₂=(1,−1)，v=(3,2)的内积读数是5与1，系数却是5/2与1/2。若基连正交都没有，则各项会互相响应，不能再逐个除以自己的长度解决。')),
 s('inner-products','The whole geometry becomes coordinate arithmetic','不仅长度能读取','两份展开还保留彼此的内积。',
  m(t`u=\sum_i a_ie_i,\quad v=\sum_i b_ie_i\quad\Longrightarrow\quad\langle u,v\rangle=\sum_i a_i\overline{b_i}.`),
  p('正是这个等式，使共轭转置矩阵与抽象算子伴随能够在标准正交坐标里直接对应。换成一般基，需要把基之间的度量关系也带进去。')),
 s('existence','Finite-dimensional spaces admit such bases','为什么这种好坐标并非空想？','Gram–Schmidt给出构造。',
  p('任取一组有限基，依次扣去先前方向再归一化，Gram–Schmidt会保留每一步的span，最终得到标准正交基。零空间使用空基，展开与平方和都为空。'),
  p('无限维一般不能直接宣称存在一组代数意义的标准正交基。Hilbert空间的级数意义正交基与本课有限线性组合的基需区分；本站此处不把二者混写。'))
],['标准正交基同时保证完整表达和直接读系数。','Parseval等式表明全部坐标的模平方和就是长度平方。','非单位正交基要除以自身内积；一般基不能直接用同一公式。'],['gram-schmidt','adjoint','orthogonal-matrix'],15),

L('orthogonal-complement','如果一组测量只看某个子空间中的方向，还有哪些变化对这些测量全部没有响应？正交补把这些方向完整收集起来：“对一个方向无响应”和“对全部允许方向无响应”有很大差别。',[127,130],[
 s('definition','Perpendicular to every vector in the subspace','量词是整个定义的关键','先明确环境空间与内积。',
  callout('Orthogonal complement',t`For U⊆V in an inner product space, $U^\perp=\{v\in V:\langle v,u\rangle=0\text{ for every }u\in U\}$. The result is a subspace of V, even when U is only a subset.`),
  p('v必须同时满足全部条件。正交补相对于V定义：同一条直线放在R²和R³中，剩余正交方向的数量不同。')),
 s('worked','A plane of measurements leaves one perpendicular line','把全部条件压缩到一组生成向量','解的是同时成立的方程。',
  p(t`在标准R³令U=span{(1,1,0),(0,1,1)}。w=(a,b,c)属于U⊥，当且仅当a+b=0且b+c=0，所以`),
  m(t`U^\perp=\operatorname{span}\{(1,-1,1)\}.`),
  p('只检查第一条方程会得到一张平面，其中很多向量并不垂直第二个方向。生成族可以缩短检查，但不能漏掉其中的独立条件。')),
 s('subspace','Zero response survives linear combinations','为什么正交补本身是子空间？','从量词定义逐个验证。',
  proof('The orthogonal complement is a subspace','Let U be any subset of V.','Prove U⊥ is a subspace of V.',[
   {title:'Keep zero',body:'For every u∈U, ⟨0,u⟩=0, so 0∈U⊥.',why:'即使U为空，条件也真空成立，此时U⊥=V。'},
   {title:'Check an arbitrary combination against every u',body:t`For v,w∈U⊥ and a∈F, $\langle av+w,u\rangle=a\langle v,u\rangle+\langle w,u\rangle=0$ for every u∈U.`,why:'对任意测试方向都为零，才得到整个量词条件。'}
  ],'The zero-response directions form a subspace.')),
 s('intersection','A subspace and its perpendicular part share only zero','为什么分解若存在就唯一？','自身也属于测试方向。',
  p('若u∈U∩U⊥且U是子空间，则u与自己正交，正定迫使u=0。更一般地，任意子集U也有每个同时属于U与U⊥的成员只能为零；只是U未必含零。'),
  p('当U是子空间时，这给出直和所需的零交。要宣布V=U⊕U⊥，还必须另外证明两者之和覆盖V。零交本身不保证覆盖。')),
 s('reverse','More tests leave fewer invisible directions','包含关系会反过来','同时看到双正交补的边界。',
  m(t`U\subseteq W\ \Longrightarrow\ W^\perp\subseteq U^\perp,\qquad U\subseteq(U^\perp)^\perp.`),
  p('第一式因为W里的测试更多，全部通过更难。第二式由正交的对称性得到。若U是有限维子空间，正交分解会进一步给(U⊥)⊥=U；任意子集则不能直接写等号。')),
 s('dimensions','Count what remains only after proving a decomposition','有限维时维数怎样相加？','不是从图形直觉跳到一般无限维结论。',
  p('若V有限维、U为子空间，正交分解给dimU⊥=dimV−dimU。端点检验：{0}⊥=V，V⊥={0}。后面的伴随矩阵会把列空间的正交补写成kerA*，让零响应方向变成可算的线性系统。'))
],['U⊥要求与U中每个向量正交，生成族可用来检验全部条件。','正交补是环境V中的子空间，包含关系反转。','零交保证可能分解的唯一，覆盖性仍需证明；有限维条件不可省略。'],['orthogonal-decomposition','adjoint','orthogonal-projection'],16),

L('orthogonal-decomposition','一份信号既有你允许模型表达的部分，也有模型怎么调都表达不了的部分。正交分解把两者唯一分开：模型内部留下可表达成分，外部留下对所有模型方向都垂直的残差。',[128,130],[
 s('statement','A finite-dimensional target subspace gives a full split','有限维要求放在U上','环境V可以仍是无限维。',
  callout('Orthogonal decomposition theorem',t`Let U be a finite-dimensional subspace of a real or complex inner product space V. Then $V=U\oplus U^\perp$. Every v has a unique v=p+r with p∈U and r∈U⊥.`),
  p('若U有标准正交基e₁,…,eₖ，候选p就是Σ⟨v,eⱼ⟩eⱼ，r=v−p。这个公式给出存在性的构造，而不是只说分解应该有。')),
 s('proof','Construct the two parts, then rule out a second split','存在与唯一分别完成','每一步对应直和的一个要求。',
  proof('Existence and uniqueness of the orthogonal split','U has a finite orthonormal basis e₁,…,eₖ.', 'Show every v has exactly one decomposition in U+U⊥.',[
   {title:'Build the component inside U',body:t`Set $p=\sum_j\langle v,e_j\rangle e_j\in U$ and r=v−p.`,why:'有限线性组合保证p确实属于U。'},
   {title:'Test the residual on the basis',body:t`For every i, $\langle r,e_i\rangle=\langle v,e_i\rangle-\langle v,e_i\rangle=0$. Thus r⊥U.`,why:'与生成族正交就与整个U正交。'},
   {title:'Subtract two decompositions',body:'If v=p+r=p′+r′, then p−p′=r′−r belongs to U∩U⊥={0}. Therefore p=p′ and r=r′.',why:'正定让两部分唯一，不依赖选了哪组标准正交基。'}
  ],'The constructed components give V=U⊕U⊥.')),
 s('worked','Separate the mean from zero-sum variation','三个测量值拆成基线与变化','同一例子连接投影与分解。',
  m(t`v=(2,4,6),\quad U=\operatorname{span}\{(1,1,1)\},\quad p=(4,4,4),\quad r=(-2,0,2).`),
  p('p是常数基线，r分量和为0，与所有常数三元组正交。长度平方56=48+8。这里的“无法表达”只相对于常数模型；更换允许子空间，就会改变分解。')),
 s('double','The split explains the double-complement identity','为什么再取一次正交补能回到U？','用残差检测是否还存在外部部分。',
  p('对w∈(U⊥)⊥，写w=p+r，其中p∈U、r∈U⊥。因为w也与r正交，有0=⟨w,r⟩=⟨r,r⟩，故r=0、w∈U。结合U⊆(U⊥)⊥，得到等号。'),
  p('若V有限维，再由直和维数相加得到dimU+dimU⊥=dimV。证明先建立结构，数量才有可靠依据。')),
 s('failure','An infinite-dimensional subspace need not have such a split','有限维条件为何不能随意删掉？','一个明确的有限支持序列反例。',
  p('令V为实数有限支持序列空间，内积为坐标乘积之和；令U为其中坐标总和为0的序列。U是恰当子空间，因为e₁不在U。'),
  p('但U⊥={0}：若w与每个eᵢ−eⱼ正交，则所有wᵢ相等；有限支持迫使这个共同值为0。因此U+U⊥=U≠V，分解失败。这里所有计算仍是有限和。')),
 s('best','Existence of a nearest point is also at stake','不能只把它看成证明中的技术条件','无限维反例还会失去最近点。',
  p(t`上例取uₙ=e₁−(e₁+⋯+eₙ)/n∈U，则||e₁−uₙ||=1/√n→0。但e₁不在U，距离下确界0没有达到。`),
  p('在Hilbert空间中，闭子空间有相应的正交分解定理；那需要完备性与闭性，属于另一份条件。当前有限维定理已经足够支持本课程的矩阵与最小二乘问题。'))
],['有限维子空间U让任意环境向量唯一拆成U分量与垂直残差。','存在来自正交基构造，唯一来自U∩U⊥={0}。','无限维子空间可能既不覆盖分解，也没有最近点；需额外条件。'],['orthogonal-projection','least-squares','gram-schmidt'],17),

L('gram-schmidt','第二个测量方向里，有多少只是重复了第一个方向已经记录的内容？Gram–Schmidt每次先减掉旧方向的贡献，只留下真正新增的方向，再把它换成单位长度。',[132,135],[
 s('procedure','Keep the new part of each arriving direction','正交化不是单独缩放','先消除重叠，再归一化。',
  callout('Gram–Schmidt procedure',t`Given a finite independent list $v_1,\ldots,v_n$, define $r_j=v_j-\sum_{i<j}\langle v_j,e_i\rangle e_i$ and $e_j=r_j/\|r_j\|$. For j=1 the sum is empty. Every rⱼ is nonzero, and span(e₁,…,eⱼ)=span(v₁,…,vⱼ).`),
  p('重点是每一步都保住同一份生成范围。新向量减去旧span里的内容，不会改变把旧方向与它一起使用时能表达什么。')),
 s('worked','Orthogonalise a plane inside three coordinates','看一次完整数值过程','不必把环境也占满。',
  m(t`v_1=(1,1,0),\quad v_2=(1,0,1),\quad e_1=\frac{(1,1,0)}{\sqrt2}.`),
  p(t`先算重叠量：$\langle v_2,e_1\rangle=(1\cdot1+0\cdot1+1\cdot0)/\sqrt2=1/\sqrt2$。沿旧单位方向的部分是$(1/\sqrt2)e_1=(1/2,1/2,0)$；减掉这部分以后，再把剩余向量归一化。`),
  m(t`r_2=v_2-\frac1{\sqrt2}e_1=(1/2,-1/2,1),\quad\|r_2\|=\sqrt{3/2},\quad e_2=\frac{(1,-1,2)}{\sqrt6}.`),
  p('e₁·e₂=0，两者长度1；原v₂=(1/√2)e₁+√(3/2)e₂。这样既验证正交性，也确认原材料没有被丢掉。结果是一张平面的标准正交基，不是R³的完整基。')),
 s('proof','Why the residual is both perpendicular and nonzero','算法为何可以持续？','用归纳保持三项事实。',
  proof('Correctness of finite Gram–Schmidt','v₁,…,vₙ are independent in an inner product space.', 'Show the procedure is defined and preserves every prefix span.',[
   {title:'Assume earlier unit directions are correct',body:'Suppose e₁,…,eⱼ₋₁ are orthonormal and span the previous v-vectors. The first step uses v₁≠0.',why:'独立族不含零，归纳从合法归一化开始。'},
   {title:'Cancel each old-direction coefficient',body:t`For k<j, $\langle r_j,e_k\rangle=\langle v_j,e_k\rangle-\langle v_j,e_k\rangle=0$.`,why:'标准正交保证减法一次精确消掉一个方向。'},
   {title:'Exclude a zero residual',body:'If rⱼ=0, then vⱼ belongs to the span of its predecessors, contradicting independence. Hence normalisation is allowed.',why:'新材料有独立贡献，不能全被旧方向扣光。'},
   {title:'Preserve the prefix span in both directions',body:'rⱼ is vⱼ minus an old-span vector, and vⱼ is rⱼ plus that vector. Scaling rⱼ by a nonzero number does not change its line.',why:'两份族互相表达，保证span相同。'}
  ],'The result is orthonormal and retains each prefix span.')),
 s('dependence','A zero residual detects a redundant input','输入不无关时怎么办？','不能除以零硬继续。',
  p('若v₂=2v₁，则扣去第一方向后r₂=0。这不是数值巧合，而是v₂没有新增方向。若目标只求给定span的标准正交基，可以跳过精确为零的残差；若声称一对一输出同样数量的单位方向，就必须先有独立性。')),
 s('order','A canonical answer is not promised','顺序改变，得到的好坐标可能不同','相同的是生成空间。',
  p('先从v₁开始会把第一方向固定为v₁的单位化；交换输入顺序通常得到另一组标准正交基。算法不承诺唯一结果。复数情形也必须按本课使用⟨vⱼ,eᵢ⟩，不能把两个位置交换。')),
 s('qr','The subtraction coefficients become a triangular matrix','算法还在记录一张坐标表','这正是QR的来源。',
  p('第j个原向量只用到前j个单位方向，因此它的坐标列在第j行下面全为0。把这些列排在一起，得到上三角矩阵R；把单位方向排成Q，就得到A=QR。'),
  p('浮点计算中，几乎相关的列可能使残差很小，舍入误差会影响正交性。精确代数证明不自动保证数值稳定；实际软件常采用Householder等方法，不能把这一点误当成理论算法失效。'))
],['每一步扣掉旧span中的投影，再归一化新增残差。','独立性保证残差非零，每个前缀span保持不变。','顺序影响所得基；记录各步系数会产生QR分解。'],['qr','normal-equations','orthonormal-basis'],18)
];
