import {p,m,callout,proof,table,section as s} from './lesson-types';
import {linearLesson as L} from './mth107-authoring';
import {linearOpenings} from './mth107-openings';
const t=String.raw;

export const linearMatrixLessons=[
L('matrix-space','一张二维表格，为什么也算一个向量？如果表格尺寸固定、每个格子都来自同一数域，逐格相加和统一缩放就保留了全部线性规则；它不需要长成一支箭头。',[78,80],[
 s('definition','Fix the shape before defining the operations','行列位置是记录结构的一部分','不同尺寸不能直接相加。',
  callout('Matrix space',t`For nonnegative integers m,n, $M_{m,n}(\mathbb F)$ is the set of m×n matrices with entries in F. Addition and scalar multiplication are entrywise: $(A+B)_{ij}=a_{ij}+b_{ij}$ and $(cA)_{ij}=ca_{ij}$.`),
  p('m是行数，n是列数。M₂,₃里的元素虽然含六个条目，仍是一整张2×3矩阵；把它看成向量空间元素，并不把行列位置抹掉。')),
 s('operations','The table inherits the field arithmetic','逐格运算怎样形成向量空间？','每个位置接受相同系数。',
  m(t`\begin{pmatrix}1&2\\0&-1\end{pmatrix}+2\begin{pmatrix}0&3\\4&1\end{pmatrix}=\begin{pmatrix}1&8\\8&1\end{pmatrix}.`),
  p('零向量是同尺寸零矩阵，相反向量逐格变号。加法结合、交换和分配律都在每个位置继承自F，封闭性则由同一尺寸与相同数域保证。')),
 s('basis','One matrix can isolate one cell','标准基为什么有mn项？','每个格子提供一份独立方向。',
  callout('Standard matrix units',t`Let Eᵢⱼ have entry 1 in position (i,j) and 0 elsewhere. Then $A=\sum_{i=1}^m\sum_{j=1}^n a_{ij}E_{ij}$. The mn matrix units form a basis of Mₘ,ₙ(F).`),
  proof('The matrix units form a basis','Let A be an arbitrary m×n matrix.','Show the Eᵢⱼ family spans and is independent.',[
   {title:'Reconstruct every entry',body:t`In $\sum a_{ij}E_{ij}$, the (r,s) entry is exactly aᵣₛ, so the sum equals A.`,why:'每个基本矩阵只负责一个格子，得到一般目标的完整配方。'},
   {title:'Read a zero relation entry by entry',body:t`If $\sum c_{ij}E_{ij}=0$, comparison of the (r,s) entry gives cᵣₛ=0 for every r,s.`,why:'不同格子的贡献不能互相抵消，因此没有冗余。'}
  ],'The basis has mn members, so dim Mₘ,ₙ(F)=mn.')),
 s('subspaces','Entry constraints can create matrix subspaces','限制某些格子以后，还能线性组合吗？','零条件常能保住封闭性。',
  p('在2×2矩阵空间中，对角矩阵组成二维子空间，因为两个非对角条目必须为零。实对称矩阵组成三维子空间，基可选E₁₁、E₂₂、E₁₂+E₂₁。'),
  p('所有可逆矩阵却不是子空间：非零尺寸下I与−I均可逆，和为零矩阵却不可逆。形状限制、线性等式限制与可逆性限制，对运算的反应不同。')),
 s('two-operations','Matrix multiplication is extra structure','为什么“矩阵作为向量”不等于“逐项相乘”？','向量空间公理只规定加法与标量乘法。',
  p('同尺寸矩阵可以逐格相加；两个矩阵做通常乘法，则需要前者列数等于后者行数。矩阵乘法不是向量空间定义的一部分，也不是逐格相乘。'),
  p('把矩阵摊平成Fᵐⁿ中的坐标列，可以保留加法与缩放。除非额外定义对应运算，这份线性同构不会自动把矩阵乘法也翻译成逐项乘法。')),
 s('maps','A matrix can represent a rule after bases are chosen','表格怎样开始记录线性映射？','尺寸对应输入与输出的方向数量。',
  p('当输入空间n维、输出空间m维时，映射矩阵需要m行n列：每个输入基向量对应一列，每列存m个输出坐标。这解释了L(V,W)与Mₘ,ₙ(F)之间的线性对应。'),
  p('矩阵首先是一份有位置结构的数据；只有连同基与输入输出范围，才能知道它记录哪一条抽象变换。'))
],['固定尺寸矩阵在逐项加法与标量缩放下构成向量空间。','标准矩阵单位Eᵢⱼ形成mn项基，故维数为mn。','矩阵乘法是额外运算；解释映射矩阵还需给出输入输出基。'],['matrix-representation','matrix-product'],16),

L('matrix-representation','为什么一个矩阵的每一列，都能解释成一支箭头的去向？因为输入已经由基分成基本材料：矩阵只需记录每种材料处理后变成什么，再按原配方重建全部结果。',[80,86],[
 s('columns','Record the images of the input basis','每列在保存哪一份信息？','列号对应输入材料，行号对应输出坐标。',
  callout('Matrix of a linear map',t`Let B=(b₁,…,bₙ) be a basis of V and C=(c₁,…,cₘ) a basis of W. For T:V→W linear, define $A=[T]_{C\leftarrow B}$ by taking its jth column to be $[T(b_j)]_C$. Then A has m rows and n columns.`),
  p('箭头C←B明确表示：输入使用B坐标，输出使用C坐标。输出基和输入基可能属于不同空间，甚至维数不同。')),
 s('action','Why does multiplying by coordinates produce the output?','矩阵乘向量的公式从哪里来？','先把输入分解，再应用线性。',
  proof('The coordinate-action identity',t`Let A=[T]_(C←B) and v=Σxⱼbⱼ.`,t`Show $[T(v)]_C=A[v]_B$.`,[
   {title:'Expand the input in its own basis',body:t`$T(v)=T(\sum x_jb_j)=\sum x_jT(b_j)$.`,why:'线性保留原配方中的各项系数。'},
   {title:'Read the output coordinates',body:t`If $T(b_j)=\sum_i a_{ij}c_i$, then $T(v)=\sum_i(\sum_j a_{ij}x_j)c_i$.`,why:'将各列对应的输出材料按行归组。'},
   {title:'Identify matrix multiplication',body:t`The ith output coordinate is $\sum_j a_{ij}x_j$, exactly the ith entry of Ax, where x=[v]B.`,why:'行列求和来自坐标传递，不是另加的一条随意规则。'}
  ],'The matrix acts on coordinate columns, while T acts on the original vectors.')),
 s('derivative','An operator on polynomials also has a matrix','向量不是箭头时，列的意义仍然成立','把每份多项式材料的去向写下来。',
  p(t`对D:P₂(R)→P₁(R)，D(p)=p′，选B=(1,x,x²)、C=(1,x)。三份输入材料分别变成0、1、2x，所以`),
  m(t`[D]_{C\leftarrow B}=\begin{pmatrix}0&1&0\\0&0&2\end{pmatrix},\quad[D(3-x+2x^2)]_C=\begin{pmatrix}0&1&0\\0&0&2\end{pmatrix}\begin{pmatrix}3\\-1\\2\end{pmatrix}=\begin{pmatrix}-1\\4\end{pmatrix}.`),
  p('输出列(−1,4)在C下重建为−1+4x，正是导数。若不知道输出基，把数字列直接当成原多项式对象，就会混淆表示与被表示的对象。')),
 s('correspondence','Every matrix gives one linear map in the chosen frames','为什么规则空间与矩阵空间同构？','两边的数据可以相互重建。',
  p('固定B、C以后，任给m×n矩阵，就把第j列按C解码为wⱼ，再指定T(bⱼ)=wⱼ。基延伸定理给出唯一T。因此每个矩阵有一个规则，每个规则也有一个矩阵。'),
  p(t`(aT+S)的基输出坐标等于a倍T的列加上S的列，所以这份对应本身线性。由此得到 $\mathcal L(V,W)\cong M_{m,n}(F)$，维数为mn。`)),
 s('rank','Columns and null vectors describe the same old geometry','矩阵里的核与列空间对应什么？','坐标同构保留线性关系。',
  p('A的列空间是ImT在C下的坐标记录；Ax=0中的x则是kerT在B下的坐标。因此矩阵秩等于映射秩，列无关等价于输入无非零核方向。'),
  p('注意列空间Col(A)对应的是像空间Im(T)的输出坐标，不是输入空间或某个集合的原像。输出基C的坐标映射把Im(T)线性同构地送到Col(A)；多项式与它的数字坐标列是不同类型的对象，需要经过这次翻译。')),
 s('frames','Changing the bases changes the table','同一个算子为什么有不同矩阵？','固定表格不足以固定抽象解释。',
  p('换输入基会改变列所对应的材料；换输出基会改变每列使用的坐标。T本身可以完全不变，表格里的数却会改变。后面的换基公式将记录这份翻译。'),
  p('若输入输出使用同一个空间与同一组基，恒等映射的矩阵是I；若同一空间的两端使用不同基，恒等映射的矩阵则是换基矩阵，未必长成单位阵。'))
],['每列保存一个输入基向量的输出坐标，矩阵尺寸为输出维数×输入维数。','[T(v)]C=A[v]B来自线性展开；矩阵作用于坐标而非自动等于对象本身。','固定两端基以后，线性映射与矩阵一一线性对应。'],['matrix-product','change-basis','similarity'],19),

L('matrix-product','先把照片拉宽再剪切，与先剪切再拉宽，结果会一样吗？矩阵乘法记录的是变换的先后流程，次序不同，每一步收到的输入就可能不同。',[86,89],[
 s('pipeline','Follow one coordinate column through two stages','右边的矩阵先执行','相乘尺寸就是流程能否接上的检查。',
  callout('Matrix product',t`Let A be m×n and B be p×m. Define BA to be p×n with $(BA)_{ij}=\sum_{k=1}^{m}b_{ik}a_{kj}$. If A represents T and B represents S in compatible middle coordinates, BA represents S∘T.`),
  p('A先接收n项输入并交出m项中间坐标，B再把这m项变成p项输出。若前后使用的中间基不一致，还要先插入换基，不能只因尺寸相同就忽略坐标含义。')),
 s('derive','The entry formula follows from composition','为什么必须是行与列相乘再相加？','逐分量展开中间变量。',
  proof('Matrix multiplication represents composition',t`For a coordinate column x, let y=Ax and z=By.`,t`Show z=(BA)x.`,[
   {title:'Expand the two stages',body:t`$y_k=\sum_j a_{kj}x_j$, hence $z_i=\sum_k b_{ik}(\sum_j a_{kj}x_j)$.`,why:'分别使用每一步已经建立的坐标作用。'},
   {title:'Regroup the finite sums',body:t`$z_i=\sum_j(\sum_k b_{ik}a_{kj})x_j$. The coefficient of xⱼ is the (i,j) entry of BA.`,why:'有限求和允许交换归组，得到完整复合的输入输出系数。'}
  ],'The row-column rule is forced by composing linear maps.')),
 s('order','A shear and a stretch need not commute','两条看似简单的规则，也不能随便换序','用同一输入观察差别。',
  p(t`在R²中令A代表剪切(x,y)↦(x+y,y)，B代表横向拉伸(x,y)↦(2x,y)。则`),
  m(t`A=\begin{pmatrix}1&1\\0&1\end{pmatrix},\quad B=\begin{pmatrix}2&0\\0&1\end{pmatrix},\quad BA=\begin{pmatrix}2&2\\0&1\end{pmatrix},\quad AB=\begin{pmatrix}2&1\\0&1\end{pmatrix}.`),
  p('对(1,1)，先A后B得到(4,1)，先B后A得到(3,1)。不是矩阵乘法故意复杂，而是两条实际流程确实不同。')),
 s('columns','The jth product column follows the jth input direction','怎样不逐格背公式也能读乘积？','先取右矩阵的一列，再经过左矩阵。',
  m(t`(BA)_{\cdot j}=B(A_{\cdot j}).`),
  p('A的第j列是第j份输入材料在中间空间里的去向；再让B处理这份中间结果，就是完整流程的第j列。这也解释了为什么BA的列都落在B的列空间中。')),
 s('laws','Associativity preserves the pipeline order','改括号为什么可以，换顺序为什么不行？','分组与先后是两种不同变化。',
  p('对尺寸合法的三阶段流程，C(BA)=(CB)A，因为二者都对输入依次执行A、B、C。分配律同样来自线性处理叠加。单位阵则表示对应坐标空间里的恒等操作。'),
  p('逆向撤销时次序反过来：(BA)⁻¹=A⁻¹B⁻¹，因为最终先撤销B，再撤销A。这里须先保证A、B分别可逆。')),
 s('limits','A zero product need not have a zero factor','把数乘经验搬到矩阵会在哪里失败？','方向可能被前后两次变换分别压掉。',
  p(t`取P=diag(1,0)、Q=diag(0,1)，两者均非零，却有PQ=0。Q只输出纵轴方向，而P恰好把这些方向全部消灭。`),
  p('所以从AB=AC不能随意约掉A；若A单射或具有相应左逆，才有可靠消去依据。矩阵的消去与可逆性，仍然来自输入输出结构。'))
],['BA先做A后做B，尺寸与中间坐标都要相容。','行列公式来自线性映射复合，结合律不代表交换律。','零乘积不要求某个因子为零，约消需要单射或相应逆的支持。'],['invertible-matrix','left-right-inverse','image'],18),

L('invertible-matrix','一个变形做完以后，能否用另一条规则把每份输入完整恢复？可逆矩阵要求既没有合并不同来源，也没有漏掉声明的目标；撤销要在两个方向都有效。',[89,91],[
 s('definition','Undo the rule from both ends','两侧都恢复，才是一份完整逆','这里先固定方阵与有限维坐标空间。',
  callout('Invertible matrix',t`A square matrix A∈Mₙ,ₙ(F) is invertible if there exists B with AB=BA=Iₙ. The matrix B is denoted A⁻¹. Equivalently, x↦Ax is a linear isomorphism Fⁿ→Fⁿ.`),
  p('BA=I恢复输入，AB=I覆盖输出；两边一般不是同一条承诺。对同维有限方阵，它们会互相推出，但这需要定理，不能当作任意矩阵的习惯。')),
 s('worked','Reverse a shear without guessing','把输出重新解回输入','求逆本质上是给任意输出找唯一来源。',
  p(t`若A把(x,y)送到(x+y,y)，记输出为(u,v)，则y=v、x=u−v。因此`),
  m(t`A=\begin{pmatrix}1&1\\0&1\end{pmatrix},\qquad A^{-1}=\begin{pmatrix}1&-1\\0&1\end{pmatrix}.`),
  p('直接相乘可验证两侧都是I。这个逆不是逐个条目取倒数；矩阵逆要撤销整套混合关系。')),
 s('criteria','Several familiar tests describe one structure','满秩、无核与可逆怎样连接？','条件的等价依赖方阵有限维。',
  table(['Condition for an n×n matrix A','Structural meaning'],[['kerA={0}','Different inputs stay distinguishable'],['rankA=n','Every output is reachable and all input directions survive'],['Columns form a basis of Fⁿ','Each target has one coefficient recipe'],['Ax=b has exactly one solution for every b','A complete reverse rule exists']]),
  p('这些条件由基、核与秩—零度连起来。熟悉行列式时，还可加入detA≠0；行列式在此是判别工具，不改变可逆性的原始含义。')),
 s('one-side','Why does one inverse identity suffice for square matrices?','只有AB=I，为什么这里也能得到BA=I？','先由覆盖推出同维有限下的单射。',
  proof('A right inverse of a finite square matrix is two-sided',t`Let A,B be n×n matrices with AB=Iₙ.`,t`Prove BA=Iₙ.`,[
   {title:'Reach every output',body:'For any y∈Fⁿ, set x=By. Then Ax=ABy=y, so A is surjective.',why:'AB=I提供全部目标的来源。'},
   {title:'Use equal finite dimensions',body:'Rank–nullity makes A injective because its domain and codomain both have finite dimension n.',why:'这一步是方阵有限维条件真正被使用的位置。'},
   {title:'Cancel a forced zero difference',body:t`For any x, $A(BAx-x)=ABAx-Ax=0$. Injectivity forces BAx−x=0, so BA=I.`,why:'不是形式上随便约掉A，而是用平凡核确认差为零。'}
  ],'One-sided invertibility becomes two-sided in finite square dimension.')),
 s('singular','A lost direction prevents any full reverse','一个非零核方向为何足以否定可逆？','原输出已经无法区分两种来源。',
  p(t`若Ak=0且k≠0，则A(x+k)=Ax。任何反查规则面对同一输出，无法同时唯一恢复x与x+k，因此不存在两侧逆。`),
  p('非方阵可以有左逆或右逆而没有两侧逆；无限维同一空间上的算子也可能只有一侧逆。不能把有限n×n结论原样推广。')),
 s('basis-change','Invertibility is the condition for a lossless coordinate translation','为什么换基矩阵一定可逆？','两份完整配方可以来回翻译。',
  p('两组基都能唯一表示整个空间，因此由一组坐标到另一组坐标的翻译线性且双射。它的矩阵必可逆，反向换基给出逆矩阵。'),
  p('这也提醒你，存在逆不保证数值计算稳定。若两输入方向几乎重叠，精确数学中虽仍可逆，近似数据的微小误差却可能放大；稳定性需要额外分析。'))
],['可逆方阵对应线性同构，必须能够两侧撤销。','有限方阵的单射、满射、满秩与可逆等价。','非方阵或无限维算子的一侧逆不自动是两侧逆；精确可逆也不自动保证数值稳定。'],['change-basis','left-right-inverse','linear-systems'],18),

L('change-basis',linearOpenings['la-change-basis'].lead,[93,96],[
 s('stereo','Store the same samples in another coordinate language','左右声道与中间、侧边的两种记录','对象不动，改变的是配方。',
  ...linearOpenings['la-change-basis'].paragraphs.slice(0,2).map(p)),
 s('direction','Name the direction of the translation first','P究竟把哪组坐标翻译成哪组？','先写作用关系，再记公式。',
  callout('Change-of-coordinate matrix',t`Let B,C be ordered bases of the same n-dimensional space. Define $P=[I]_{B\leftarrow C}$ by $[v]_B=P[v]_C$. Its jth column is $[c_j]_B$, and $[v]_C=P^{-1}[v]_B$.`),
  p('P的输入是C坐标，输出是B坐标。口头说“从B换到C”常有两种习惯，因此本篇始终以这个等式为准；遇到教材记号时，也先确认它作用在哪一份坐标列。')),
 s('worked','Reconstruct and encode using two explicit frames','用同一对象核对正向与反向','注意这是实数例子。',
  m(t`B=(e_1,e_2),\ C=((1,1),(1,-1)),\quad P=\begin{pmatrix}1&1\\1&-1\end{pmatrix},\quad P^{-1}=\frac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}.`),
  p(t`对v=(3,2)，C坐标为(5/2,1/2)，乘P回到标准坐标(3,2)。在双声道例子里，M、S正是两条斜方向上的系数。直接把M、S当成左右声道播放，已不是仅仅更改记录语言。`)),
 s('operator','Translate in, apply the rule, translate out','算子的换基公式为什么是P⁻¹AP？','把三步流程按顺序接起来。',
  proof('Conjugation under a common basis change',t`Let A=[T]_(B←B), D=[T]_(C←C), and [v]B=P[v]C.`,t`Prove D=P⁻¹AP.`,[
   {title:'Translate the input to old coordinates',body:t`Given x=[v]C, the old input coordinates are Px.`,why:'A只接受旧基B的坐标，所以先翻译输入。'},
   {title:'Apply the original matrix',body:'The old output coordinates are APx.',why:'此时改变对象的是T，矩阵A本身仍使用原坐标约定。'},
   {title:'Translate the output back',body:t`New output coordinates are P⁻¹APx. Since this holds for every x, D=P⁻¹AP.`,why:'输入输出都使用同一组新基，才会在两侧出现互逆的翻译。'}
  ],'The operator stays fixed while its matrix changes with the coordinate language.')),
 s('simplify','A suitable basis can remove the mixing','为什么值得费力换一套基？','找到规则自身适合的方向。',
  m(t`A=\begin{pmatrix}3&1\\1&3\end{pmatrix},\qquad P^{-1}AP=\begin{pmatrix}4&0\\0&2\end{pmatrix}.`),
  p('在标准坐标里两项互相混合；在(1,1)、(1,−1)这两条方向上，它们分别只乘4和2。同一个变换得到更容易理解的表达，这会走向特征向量与对角化。')),
 s('two-frames','Different input and output changes use different matrices','什么时候不能机械套同一个P？','一般线性映射可能连接两个不同空间。',
  p(t`若T:V→W，旧矩阵为A，输入坐标关系x旧=Px新，输出坐标关系y旧=Qy新，则新矩阵是Q⁻¹AP。只有同一算子两端使用同一换基时，才变成P⁻¹AP。`),
  p('换基不等于主动旋转对象。前者更换描述，后者作用于向量；两者可能用到相似矩阵，但应先说清楚究竟哪一件事保持不变。'))
],['换基先固定坐标翻译方向，P的列记录新基在旧基下的坐标。','同一算子两端一起换基，矩阵变为P⁻¹AP。','一般输入输出分别换基应使用Q⁻¹AP；坐标改变与对象改变要区分。'],['similarity','diagonalisation','coordinates'],20),

L('similarity','两张数字完全不同的矩阵，会不会描述同一个变换？会：就像同一个地点能有不同坐标，矩阵也可能只是换了一套语言。相似关系区分的是表示的差异与算子本身的差异。',[96,98],[
 s('definition','Two tables can encode one operator','相似是一份可逆的坐标翻译','必须是相同尺寸的方阵。',
  callout('Similarity',t`Square matrices A,B over the same field are similar if there exists an invertible P with B=P⁻¹AP. Equivalently, there exists invertible Q with B=QAQ⁻¹, taking Q=P⁻¹.`),
  p('讲义采用B=PAP⁻¹的写法；本篇沿用上一节点的坐标方向写为P⁻¹AP。因为可逆矩阵的逆仍可逆，两种存在性定义完全等价，区别只是给翻译矩阵起了不同方向的名字。')),
 s('example','A mixed rule and a diagonal rule can agree structurally','表格不同，作用规律却可互译','在实数域中，用之前的换基结果作为明确证据。',
  m(t`A=\begin{pmatrix}3&1\\1&3\end{pmatrix},\quad D=\begin{pmatrix}4&0\\0&2\end{pmatrix},\quad P=\begin{pmatrix}1&1\\1&-1\end{pmatrix},\quad D=P^{-1}AP.`),
  p('在这个实数例子里，A在标准方向上混合两分量，D在斜基上分别缩放。它们不是条目相等，而是通过一份可逆坐标语言描述同一线性作用。')),
 s('equivalence','Why does similarity form a consistent equivalence relation?','来回翻译与多次翻译都不会破坏关系','三种性质来自可逆复合。',
  proof('Similarity is an equivalence relation','Let all matrices be n×n over F.','Show reflexivity, symmetry and transitivity.',[
   {title:'Translate by the identity',body:'A=I⁻¹AI, so A is similar to itself.',why:'不换坐标也是合法翻译。'},
   {title:'Reverse a translation',body:'If B=P⁻¹AP, then A=PBP⁻¹, which has the required form using the invertible matrix P⁻¹.',why:'坐标翻译可以完整撤销。'},
   {title:'Compose two translations',body:t`If B=P⁻¹AP and C=Q⁻¹BQ, then $C=(PQ)^{-1}A(PQ)$.`,why:'先后换坐标合成为一份可逆换坐标。'}
  ],'Similarity groups all coordinate representations of a linear operator.')),
 s('invariants','An invariant survives the coordinate change','哪些性质不该随表格改写而改变？','把原方程通过P互相翻译。',
  p(t`若B=P⁻¹AP，则B−λI=P⁻¹(A−λI)P。于是B的特征方程(B−λI)x=0与A的方程(A−λI)(Px)=0线性对应，核维数相同；取λ=0也看到秩与零度不变。`),
  p('可逆性、特征值、各特征空间维数，以及之后的特征多项式、最小多项式，都记录算子的内在结构。行列式和迹也保留，但不能只凭某个相同数值就断言相似。')),
 s('insufficient','Equal eigenvalues can still hide different structure','同一批倍率为什么还不够？','独立方向数量可能不同。',
  m(t`I=\begin{pmatrix}1&0\\0&1\end{pmatrix},\qquad J=\begin{pmatrix}1&1\\0&1\end{pmatrix}.`),
  p('二者都只有特征值1，迹均为2，行列式均为1。但I−I的核为整个二维空间，J−I的核只有横轴，维数分别2与1。这个不变量不同，足以证明它们不相似。')),
 s('distinguish','Independent changes at two ends are a different relation','为什么普通行列操作不一定构成相似？','同一算子的两端必须配套换语言。',
  p('一般矩阵等价允许输入与输出分别使用不同可逆变换，形式为Q⁻¹AP。相似则要求同一个P同时负责两端，这是一份更强的结构要求。'),
  p('消元能把许多矩阵改写为简单阶梯形，却不一定保持特征值。寻找对角形或若尔当形时，关心的是相似下的简化，不能把任意消元结果当作同一个算子的换基表示。'))
],['相似方阵通过一份可逆的共同换基表示同一线性结构。','谱与各移位核的维数等内在性质保留；相同特征值、迹、行列式不足以保证相似。','两端独立的矩阵等价与相似不同，任意消元不保证保持谱。'],['eigenvalue','diagonalisation','jordan-existence'],19)
];
