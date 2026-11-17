import {p,m,callout,proof,table,section as s} from './lesson-types';
import {linearLesson as L} from './mth107-authoring';
const t=String.raw;
export const linearEigenDirectionLessons=[
L('endomorphism','一张图连续经过同一个滤镜，第二次还能用第一次的输出继续处理吗？只有输入输出属于同一个空间，才谈得上反复执行同一规则。自同态把“处理一次”变成可以研究长期作用的系统。',[147,148],[
 s('definition','The output must be a valid next input','重复作用需要类型闭合','线性与同一空间都不可少。',
  callout('Endomorphism / linear operator',t`An endomorphism of an F-vector space V is a linear map $T:V\to V$. Define $T^0=I_V$ and $T^{k+1}=T\circ T^k$ for k≥0. Its powers satisfy $T^{a+b}=T^aT^b$.`),
  p('T²表示执行两次，不是逐个坐标平方。若T从R³到R²，输出不能原样再次喂给需要三分量输入的同一个T，T²就没有这样的类型意义。')),
 s('example','Repeated mixing can reveal persistent and fading modes','一个理想的两通道混合器','这里研究线性规则，不增加非线性限幅。',
  m(t`A=\begin{pmatrix}3/4&1/4\\1/4&3/4\end{pmatrix},\quad A(x,y)=\left(\frac{3x+y}{4},\frac{x+3y}{4}\right).`),
  p('两通道每次各留自己四分之三，再混入对方四分之一。(1,1)不变，(1,−1)每次缩成一半。任意输入可拆成这两份，所以长期两边会趋向同一个平均值。这个结论来自当前明确模型，不能推广成所有混合都会趋同。')),
 s('powers','Composition powers retain linear structure','为什么每次仍是线性处理？','先证明复合，再做归纳。',
  proof('Powers of a linear operator are linear','T:V→V is linear.', 'Show Tᵏ is linear for every k≥0.',[
   {title:'Start with the identity',body:'T⁰=I is linear because it leaves every input combination unchanged.',why:'零次作用不意味着零映射。'},
   {title:'Compose one more time',body:t`If Tᵏ is linear, $T^{k+1}(au+bv)=T(aT^ku+bT^kv)=aT^{k+1}u+bT^{k+1}v$.`,why:'连续使用Tᵏ与T的线性，输入输出始终在V内。'}
  ],'Iteration remains inside the space L(V).')),
 s('eigen','A persistent direction turns iteration into scalar powers','为什么寻找特征向量？','一个方向的复杂重复变成倍率重复。',
  m(t`Tv=\lambda v\quad\Longrightarrow\quad T^kv=\lambda^kv\quad(k\ge0).`),
  p('沿一个特征方向，计算长期行为只需看λᵏ。实数下负倍率还会反向；复数下相位可以旋转。对没有特征向量基的算子，不能把所有方向都用这一种单独缩放描述。')),
 s('noncommuting','Two different operators need not share this simplicity','同一算子的幂可交换，不代表任意算子可交换','区分来自同一规则的代数与一般复合。',
  p('TᵃTᵇ=TᵇTᵃ，因为两边都是Tᵃ⁺ᵇ。换成不同的S、T则一般ST≠TS，也通常不能用普通二项式将(S+T)ᵏ按标量方式展开，除非两者交换。')),
 s('boundaries','Iteration does not imply invertibility or convergence','能够重复与能够恢复是两回事','零次、正次与负次分别定义。',
  p('零算子也可无限次重复，却不可逆（非零V上）。T⁻ᵏ只有T可逆时才定义。即便可逆，Tᵏ也未必收敛：2I会放大，−I会来回翻转。定义自同态只是打开研究迭代的入口，不替你保证长期结果。'))
],['自同态是同一空间上的线性规则，幂表示复合次数。','零次幂是恒等算子；负次幂要求可逆。','特征方向把迭代转成标量幂，但并不自动覆盖整个空间。'],['invariant-subspace','eigenvalue','polynomial-operator'],14),

L('invariant-subspace','一个系统里，能否找到一部分状态，让它无论处理多少次都不跑出这部分？不变子空间让你先研究一个内部自洽的小系统，再判断这些小系统能不能拼成整体。',[147,148],[
 s('definition','The system stays inside a chosen subspace','不变不表示逐点不动','要求输出仍属于U。',
  callout('Invariant subspace',t`A subspace U⊆V is T-invariant if $T(U)\subseteq U$. Then the restriction $T|_U:U\to U$ is an endomorphism. Invariance does not require T(U)=U or Tu=u.`),
  p('若T把U内全部向量缩成0，U仍然不变。若T把U内向量放大两倍，U也不变。只要没有跑出这个子空间，就满足定义。')),
 s('example','A line may remain intact even when its points move','剪切保住一条线，却把另一方向混进来','用具体输出检查包含。',
  m(t`A=\begin{pmatrix}1&1\\0&1\end{pmatrix},\quad U=\operatorname{span}\{e_1\},\quad Ae_1=e_1,\quad Ae_2=e_1+e_2.`),
  p('横轴U不变，纵轴span{e₂}却不变失败，因为e₂的输出离开纵轴。只检查图像“大致还是一条线”不够，要比较输出是否留在原来指定的同一条线。')),
 s('matrix','An invariant part produces a zero matrix block','用适配U的基记录变换','一块为零还不是全部解耦。',
  proof('Block form for an invariant subspace','U is a finite-dimensional subspace of finite-dimensional V.', 'Relate invariance to the matrix in a basis beginning with a basis of U.',[
   {title:'Extend a basis of U',body:'Choose u₁,…,uᵣ for U and extend it to a basis of V. The first r columns record T(uⱼ).',why:'矩阵列保存基向量输出的坐标。'},
   {title:'Read the outside-U coordinates',body:t`T(U)⊆U iff those first r columns have zero entries in the remaining rows. Thus $[T]=\begin{pmatrix}B&C\\0&D\end{pmatrix}$.`,why:'前r个输入方向没有漏到补方向。'}
  ],'Invariant U corresponds to a block upper triangular matrix.')),
 s('complement','An arbitrary complement need not be invariant','分成直和不等于变换也独立','上面的C记录单向混合。',
  p('V=U⊕W只保证向量有唯一分解。要让矩阵成为块对角，还需T(W)⊆W；否则W里的状态可以向U泄漏。刚才的剪切有横轴不变，却没有另一条不同的实不变直线提供一维不变补空间。')),
 s('sources','Kernels and images of commuting rules give invariant spaces','哪些子空间自然会留下来？','交换性是机制。',
  p('若S与T交换，v∈kerS给S(Tv)=T(Sv)=0，故kerS不变；若v=Sx∈ImS，则Tv=S(Tx)仍在ImS。特别地，取S=T−λI及其幂，就得到特征空间与广义特征空间的不变性。')),
 s('iteration','Once inside, every later iterate stays inside','局部分析如何接到整体？','先隔离，再判断是否有足够部件。',
  p('由T(U)⊆U归纳得到Tᵏ(U)⊆U。若整体分成多个T不变子空间的直和，每个部分便可单独演化。特征空间是最简单的倍率部件；Jordan链会描述不能进一步拆成独立倍率方向的耦合部件。'))
],['不变要求T(U)⊆U，既不要求满射到U，也不要求逐点固定。','适配基给块上三角；块对角还需补空间同样不变。','与T交换的算子的核与像自然T不变。'],['eigenspace','primary-decomposition','jordan-chain'],14),

L('eigenspace','一次变换可以让整张平面上的所有方向都放大两倍，也可以只让一条线如此。一个特征值告诉你倍率，特征空间才告诉你：究竟有多少独立方向按这个倍率行动。',[149,151],[
 s('definition','Collect every vector obeying one multiplier','零向量属于空间，却不是特征向量','区分集合里的零与识别倍率的非零见证。',
  callout('Eigenspace',t`For λ∈F, define $E_\lambda(T)=\ker(T-\lambda I)=\{v:Tv=\lambda v\}$. This is a T-invariant subspace. λ is an eigenvalue iff Eλ≠{0}; its eigenvectors are exactly the nonzero members of Eλ.`),
  p('即使λ不是特征值，Eλ也有定义，只是退化为{0}。不能说“特征空间为空”，也不能把空间里必须有的零算作一个额外特征方向。')),
 s('kernel','One shifted kernel packages all same-rate directions','为什么它们能相加？','同一倍率使线性组合仍受相同规则控制。',
  proof('The eigenspace is an invariant subspace','T is linear and λ is a scalar.', 'Show the claimed structure of Eλ.',[
   {title:'Use the shifted linear map',body:'T−λI is linear, so its kernel is a subspace. Directly, T(au+bv)=λ(au+bv) whenever Tu=λu and Tv=λv.',why:'共同倍率可以从组合中提出。'},
   {title:'Check invariance',body:'For v∈Eλ, Tv=λv lies in Eλ because it is closed under scalar multiplication.',why:'输出只是在同一个子空间内缩放。'}
  ],'Same-rate directions and zero form a genuine linear space.')),
 s('worked','Solve for the whole space, not one eigenvector','用一个核方程得到全部方向','重复根不等于只剩一条线。',
  m(t`A=\operatorname{diag}(2,2,3),\quad E_2=\{(x,y,0):x,y\in F\},\quad E_3=\operatorname{span}\{(0,0,1)\}.`),
  p('倍率2对应整张二维平面，可以取两个独立方向；倍率3对应一条直线。列出一个向量(1,0,0)只能证明2确为特征值，不能完成对E₂的描述。')),
 s('different','Adding different-rate directions usually leaves both eigenspaces','不同倍率的和为何不是新特征方向？','比较各独立部分。',
  p('对上例u=e₁、v=e₃，有A(u+v)=2u+3v，不可能等于一个共同μ乘(u+v)。只要两部分均非零且倍率不同，就不能把不同倍率当成同一空间里的任意叠加。'),
  p('E₂与E₃的交只有零。更多特征值的空间之和还具有整体直和性质，这比只说两两零交更强。')),
 s('field','A kernel is solved over the declared scalar field','数域改变，可用方向也会改变','复方向不必是实方向。',
  p(t`$R=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$在R²上没有实特征值；在C²上，Eᵢ=span{(1,−i)}、E₋ᵢ=span{(1,i)}。`),
  p('没有实特征向量不表示没有实线性结构；它表示这份实结构不能拆成实的一维倍率方向。')),
 s('dimension','Count directions before promising diagonalisation','特征空间的维数衡量真正的可用方向','与根重数分开记录。',
  p('若有限维空间能由各Eλ生成，就能从各空间取基拼成特征向量基，实现对角化。若某些倍率虽出现多次，却没有提供足够独立方向，就需要广义特征空间和链式结构。'))
],['Eλ是T−λI的核，特征向量是其中非零成员。','一个特征值可对应多于一个独立方向。','核方程必须在指定数域求解；维数决定可用于对角化的方向数量。'],['eigen-independence','diagonalisation','algebraic-geometric'],14),

L('eigen-independence','如果几种成分经过同一系统后按不同倍率改变，它们能不能原本只是彼此重复的描述？不同特征值保证这些非零成分没有线性冗余；你可以用一次“执行再减去倍率”逐个剥离它们。',[151,153],[
 s('statement','Distinct multipliers force independent directions','是充分条件，不是必要条件','同一倍率也可能有很多独立方向。',
  callout('Independence theorem',t`If nonzero eigenvectors v₁,…,vₖ have pairwise distinct eigenvalues λ₁,…,λₖ, then v₁,…,vₖ are linearly independent. No finite-dimensional assumption on V is needed for this finite list.`),
  p('必须是全部倍率两两不同，不能只拿“有两种不同倍率”套到一个任意长的向量族。反向也不成立：恒等算子的任意一组基都独立，却共同只有倍率1。')),
 s('mechanism','A shifted operator erases one mode but not the others','T−λₖI充当一次筛选','非零差值保证不会误删其余倍率。',
  m(t`(T-\lambda_kI)v_i=(\lambda_i-\lambda_k)v_i.`),
  p('当i=k时变成0，其他项只乘一个非零系数。若原向量有零关系，筛选后便会留下更短的零关系，适合用归纳证明。')),
 s('proof','Reduce every possible relation to a shorter one','覆盖任意系数组合','不预先假定哪个系数非零。',
  proof('Eigenvectors for distinct eigenvalues are independent','Tvᵢ=λᵢvᵢ, vᵢ≠0 and the λᵢ are pairwise distinct.', 'Prove every zero combination has all coefficients zero.',[
   {title:'Start the induction',body:'One nonzero vector is independent. Assume the statement for k−1 vectors.',why:'最短情形来自定义，不需要维数计数。'},
   {title:'Apply a shifted operator to a relation',body:t`From $\sum_{i=1}^k a_iv_i=0$, obtain $\sum_{i<k}a_i(\lambda_i-\lambda_k)v_i=0$.`,why:'T−λₖI消掉最后一项。'},
   {title:'Use the shorter independent list',body:'Induction gives aᵢ(λᵢ−λₖ)=0 for i<k. Each scalar difference is nonzero, so those aᵢ vanish.',why:'数域中非零元素可除。'},
   {title:'Return to the original relation',body:'It reduces to aₖvₖ=0. Since vₖ≠0, aₖ=0 as well.',why:'不能只消去前k−1项便遗漏最后系数。'}
  ],'There is no nontrivial finite redundancy among these directions.')),
 s('spaces','Whole eigenspaces also form a direct sum','不只是一组特征向量独立','要验证集体零关系。',
  p('若Σuᵢ=0，其中uᵢ∈Eλᵢ，删去零项后每个uᵢ都是不同倍率的非零特征向量，定理迫使其余项也为零。因此各特征空间的和是直和。'),
  p('这一步提供了“各空间取基后拼起来仍独立”的理由。仅仅知道任意两空间交为零，不足以替代多空间的直和检验。')),
 s('count','Finite dimension limits distinct multipliers','n维最多有n种不同特征值','不要把倍率数量与向量数量混为一谈。',
  p('每种倍率至少取一个非零向量便得到独立族，因此n维最多有n种特征值。若恰好有n种，就有n个独立特征向量组成基；但少于n种时，仍可能靠高维特征空间完成一组基。')),
 s('orthogonal','Independent does not mean perpendicular','几何资格需要额外条件','一般算子不负责保角度。',
  p(t`$A=\begin{pmatrix}1&1\\0&2\end{pmatrix}$有特征向量e₁对应1，(1,1)对应2。它们独立，标准点积却是1，并不正交。`),
  p('实对称或复自伴随等更特殊算子有正交结论，但那需要额外结构。不能把不同特征值的独立性升级成无条件的正交性。'))
],['不同倍率的非零特征向量必独立，反向不成立。','各不同特征值的特征空间形成直和。','n种不同特征值足够使n维算子对角化，但不必要，也不自动保证正交。'],['diagonalisation','algebraic-geometric','primary-decomposition'],16),

L('diagonalisation','重复混合两个通道，看上去每次都要重新计算一张矩阵。如果改用“共同成分”和“差异成分”描述，同一个过程却变成两条互不干扰的缩放。对角化是在找这样的描述系统。',[153,156],[
 s('definition','Choose coordinates in which every direction scales alone','换描述不等于改变系统','必须找到完整的一组特征向量基。',
  callout('Diagonalisation',t`A finite-dimensional operator T is diagonalisable over F iff V has a basis of eigenvectors. For a matrix A this means $A=PDP^{-1}$ with invertible P and diagonal D over F; columns of P are the corresponding eigenvectors.`),
  p('P把特征坐标翻译回原坐标，P⁻¹先读出输入配方，D分别缩放。可逆性必须来自基，随便排几列特征向量并不能保证P可逆。')),
 s('equivalence','A diagonal representation is exactly an eigenvector basis','矩阵的列把等价说清楚','按AP=PD逐列读取。',
  proof('Diagonal matrix representation iff eigenvector basis','A represents T on a finite-dimensional space.', 'Prove the equivalence.',[
   {title:'Build P from an eigenvector basis',body:t`If columns pⱼ form a basis with Apⱼ=λⱼpⱼ, let D=diag(λⱼ). Then AP=PD and $P^{-1}AP=D$.`,why:'矩阵相等可按每一列的输出核对。'},
   {title:'Read the columns in reverse',body:'If P is invertible and P⁻¹AP=D is diagonal, AP=PD implies Apⱼ=Dⱼⱼpⱼ. Invertible P supplies independent nonzero columns spanning the whole space.',why:'没有遗漏存在、无关与生成这三个要求。'}
  ],'Diagonalisation is precisely a full decomposition into one-dimensional eigen-directions.')),
 s('worked','Mean and difference decouple a mixing rule','回到两通道模型','跟开篇同一矩阵，验证每个方向。',
  m(t`A=\begin{pmatrix}3/4&1/4\\1/4&3/4\end{pmatrix},\quad P=\begin{pmatrix}1&1\\1&-1\end{pmatrix},\quad D=\operatorname{diag}(1,1/2).`),
  m(t`A^kv=\frac{x+y}{2}(1,1)+2^{-k}\frac{x-y}{2}(1,-1),\qquad v=(x,y).`),
  p('共同成分保留，差异成分衰减。Aᵏ=P DᵏP⁻¹，因为相邻P⁻¹P逐次消去；不是把A每个元素分别取k次幂。')),
 s('repeated','Repeated eigenvalues can succeed or fail','根重复本身没有作出判断','比较同样特征值的两张矩阵。',
  m(t`I_2=\begin{pmatrix}1&0\\0&1\end{pmatrix},\qquad J=\begin{pmatrix}1&1\\0&1\end{pmatrix}.`),
  p('I₂的E₁是整个平面，所以可对角化。J的E₁只有横轴，只有一个独立特征方向，不能凑出二维基。两者特征多项式均(t−1)²，故仅看根的列表不够。')),
 s('criterion','Count dimensions of the ordinary eigenspaces','检验充足性，而非凑向量','不同空间的直和保证可相加。',
  p('对n维V，对角化当且仅当所有不同特征值的dimEλ相加等于n。充分性来自各空间直和后覆盖V，必要性来自基向量全部属于这些空间。n种不同特征值是其中一种足够情形，不是唯一情形。')),
 s('field','The field can change the answer','同一实矩阵可以在C上成功','不要混用实基与复基。',
  p('90度旋转在R上没有特征向量基，所以不可实对角化；在C上有不同特征值i、−i，因此可复对角化。对角化也不保证P标准正交，更不单独说明迭代稳定；长期行为仍需检查倍率和是否存在Jordan耦合。'))
],['对角化等价于存在特征向量基；P的列就是这份基。','不同特征空间维数总和必须覆盖全维数。','重复根可能成功也可能失败，数域与方向数量共同决定答案。'],['nilpotent','algebraic-geometric','diagonal-criterion'],17)
];
