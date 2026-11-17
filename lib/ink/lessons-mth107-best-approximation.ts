import {p,m,callout,proof,table,section as s} from './lesson-types';
import {linearLesson as L} from './mth107-authoring';
const t=String.raw;
export const linearBestApproximationLessons=[
L('adjoint','一个方向先经过变换，再拿它与目标比较；能不能把“变换”挪到目标那一边，比较值仍然不变？共轭转置正是这份转移的矩阵规则。它不是在撤销变换，而是在转移内积中的作用。',[136,138],[
 s('definition','Move the map across the inner product','先核对输入输出的类型','伴随通常不是逆。',
  callout('Conjugate transpose',t`For $A\in\mathbb F^{m\times n}$, define $A^*=\overline A^{\,T}\in\mathbb F^{n\times m}$. With the standard inner products and first-variable linear convention, $\langle Ax,y\rangle=\langle x,A^*y\rangle$.`),
  p('A把n维输入送到m维，A*把m维测试向量送回n维，类型恰好允许另一侧比较。A即使不方、不可逆，也有共轭转置。实矩阵的A*就是转置。')),
 s('identity','Why conjugation and transposition appear together','不能只转置复矩阵','从坐标求和推出转移等式。',
  proof('Adjoint identity in standard coordinates',t`Let $A\in\mathbb F^{m\times n}$, x∈Fⁿ, y∈Fᵐ.`, 'Show ⟨Ax,y⟩=⟨x,A*y⟩.',[
   {title:'Expand the left-hand comparison',body:t`$\langle Ax,y\rangle=\sum_i\sum_j A_{ij}x_j\overline{y_i}$.`,why:'矩阵先合成每个输出坐标，再按内积共轭第二输入。'},
   {title:'Regroup by the input index',body:t`This equals $\sum_j x_j\overline{\sum_i\overline{A_{ij}}y_i}=\langle x,A^*y\rangle$.`,why:'把系数放进第二变量，需要同时取共轭；交换行列来自输入输出索引交换。'}
  ],'Conjugate transposition is forced by the comparison identity.'),
  p(t`若A=(1,i)是一行矩阵，则A*=(1,−i)ᵀ。把i漏成i会改变比较值。特别地，本课⟨u,v⟩=v*u，而不是u*v。`)),
 s('rules','Composition reverses order under the adjoint','转移整段流程，先后也要翻转','形状检查有助于发现错误。',
  m(t`(AB)^*=B^*A^*,\quad(A^*)^*=A,\quad(A+B)^*=A^*+B^*,\quad(aA)^*=\overline aA^*.`),
  p('若A为m×n，B为n×k，(AB)*为k×m，B*A*恰好k×m；A*B*一般连类型都接不上。术语adjugate或classical adjoint指余子式伴随矩阵，不能与这里的A*混用。')),
 s('kernel','Zero back-response identifies the perpendicular output directions','列空间的正交补为何是kerA*？','把所有测试输入都纳入比较。',
  m(t`\ker A^*=(\operatorname{col}A)^\perp.`),
  p('若A*y=0，则任意x都有⟨Ax,y⟩=⟨x,0⟩=0，所以y垂直全部列空间。反过来，若y垂直全部Ax，则对每个x都有⟨x,A*y⟩=0；取x=A*y，正定给A*y=0。两向包含都用到了。')),
 s('projection','Idempotence plus self-adjointness detects orthogonal projections','重复执行不变，还要沿垂直方向丢弃','这个判别相对于标准内积。',
  callout('Orthogonal projection matrix',t`In standard orthonormal coordinates, P is an orthogonal projection iff $P^2=P$ and $P^*=P$.`),
  proof('The self-adjoint projection criterion','P is a square matrix acting with the standard inner product.', 'Show the equivalence.',[
   {title:'Use self-adjointness to prove perpendicularity',body:'If P²=P=P*, take u=Px in ImP and k∈kerP. Then ⟨u,k⟩=⟨Px,k⟩=⟨x,Pk⟩=0. The algebraic projection decomposition is therefore orthogonal.',why:'幂等给直和，自伴随把核方向与像方向联系为垂直。'},
   {title:'Use an orthogonal split to compare both sides',body:'Conversely write x=p+r and y=q+s with p,q in the image and r,s in its perpendicular kernel. Then ⟨Px,y⟩=⟨p,q⟩=⟨x,Py⟩, so P*=P; projection already gives P²=P.',why:'对所有x,y比较相同，正定保证伴随的唯一。'}
  ],'Both idempotence and self-adjointness are necessary.')),
 s('coordinates','A matrix adjoint is tied to the coordinate geometry','一般基下不能机械转置','清楚区分矩阵与算子。',
  p('抽象有限维内积空间的算子也有唯一伴随；只有输入输出基均标准正交时，其矩阵直接等于原矩阵的共轭转置。'),
  p('例如实平面的横轴正交投影，在基((1,0),(1,1))下矩阵为[[1,1],[0,0]]，并不对称；算子仍是欧氏正交投影。不能脱离坐标度量，拿P*=P否定它的几何性质。'))
],['A*转移内积中的作用，通常不是逆，也不是余子式伴随。','kerA*恰好是列空间的正交补。','幂等且自伴随刻画正交投影矩阵，直接判别依赖标准正交坐标。'],['orthogonal-matrix','least-squares','normal-equations'],18),

L('orthogonal-matrix','把一幅图整体旋转，像素坐标会变，但任意两点的距离不该改变。正交矩阵描述这类保住内积的线性变化；它也允许镜像，所以“保距离”比“只是旋转”更宽。',[136,139],[
 s('definition','A full square matrix of orthonormal columns','列向量先说明了什么？','区分方阵与长方矩阵。',
  callout('Orthogonal / unitary matrix',t`A real n×n matrix Q is orthogonal if $Q^TQ=I$. A complex n×n matrix Q is unitary if $Q^*Q=I$. Equivalently, its columns are an orthonormal basis of the standard coordinate space.`),
  p('方阵时Q*Q=I给出Q⁻¹=Q*，也有QQ*=I。复矩阵不能一般把*换成T；对角矩阵diag(1,i)是酉矩阵，但QᵀQ=diag(1,−1)不是I。')),
 s('preservation','The matrix condition preserves every comparison','保内积比逐个保长度更完整','把矩阵移过一次内积。',
  proof('Unitary matrices preserve inner products and distances','Q is square and Q*Q=I.', 'Show Q preserves inner products, norms and distances.',[
   {title:'Transfer the first Q to the other slot',body:t`$\langle Qx,Qy\rangle=\langle x,Q^*Qy\rangle=\langle x,y\rangle$.`,why:'伴随等式与Q*Q=I正好配合。'},
   {title:'Specialise and subtract',body:t`Taking y=x gives $\|Qx\|=\|x\|$. Linearity then gives $\|Qx-Qy\|=\|Q(x-y)\|=\|x-y\|$.`,why:'范数来自自内积，距离来自差的范数。'}
  ],'No scale or angle information is distorted.'),
  p('反向也可逐个比较标准基：若全部内积保留，Q的列标准正交，便得到Q*Q=I。')),
 s('examples','Rotations and reflections both preserve geometry','保距不保证保朝向','展示两种不同变化。',
  m(t`Q_\theta=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix},\qquad H=\begin{pmatrix}1&0\\0&-1\end{pmatrix}.`),
  p('Qθ是平面旋转，H沿横轴反射。两者均满足QᵀQ=I，但反射改变朝向。相反diag(2,1)虽然可逆，却把横向长度加倍，因此不是正交矩阵。')),
 s('rectangular','Orthonormal columns can embed without covering the output','长方Q只保证左逆','QR会使用这种Q。',
  p(t`若Q为m×n且m≥n，Q*Q=Iₙ保证列标准正交与保长度，却不保证QQ*=Iₘ。取Q=(1,0)ᵀ，有Q*Q=1，QQ*=diag(1,0)。`),
  p('它把一维空间等距嵌入平面，却到不了纵轴。QQ*是投影到列空间的正交投影，只有方阵满空间时才成为恒等。不要把QR里的薄Q默认为可逆方阵。')),
 s('coordinates','Changing orthonormal coordinates preserves numerical geometry','哪些换基不扭曲标准点积？','从一套标准正交基到另一套。',
  p('换基矩阵的列是新基在旧基下的坐标。若两套基都标准正交，列也标准正交，因此换基矩阵酉（实情形正交）。同一向量的坐标长度与两向量的内积都保持一致。'),
  p('任意可逆换基矩阵只保证坐标翻译可靠，未必让坐标的标准点积保持。一般基需要额外记录度量。')),
 s('stability','Unitary transformations do not amplify Euclidean errors','这为何有计算价值？','理论性质与具体软件算法分开。',
  m(t`\|Q(x+\delta x)-Qx\|=\|\delta x\|.`),
  p('在精确算术下，输入扰动经过Q不会被放大。QR用这种方向系统组织问题，能避免某些不必要的数值恶化；浮点实现仍有舍入误差，不能因此承诺所有计算精确无误。'))
],['实正交、复酉方阵满足Q*Q=I，逆为Q*。','它们保内积、长度和距离，反射同样符合条件。','长方薄Q可以保长度而不满射；QQ*是列空间投影。'],['qr','change-basis','adjoint'],16),

L('qr','同一份材料可以用杂乱的原始方向记录，也可以拆成干净的单位方向与每个方向的用量。QR把这两层分开保存：Q记录正交方向，R记录原材料在这些方向中的配方。',[139,140],[
 s('statement','Separate directions from their triangular coordinates','先说明矩阵形状与秩','本篇使用薄QR。',
  callout('Reduced QR factorisation',t`Let $A\in\mathbb F^{m\times n}$ have n independent columns (m≥n). Then $A=QR$ with $Q\in\mathbb F^{m\times n}$, $Q^*Q=I_n$, and an invertible upper triangular n×n matrix R. Gram–Schmidt chooses positive real diagonal entries for R.`),
  p('Q的列只需生成colA，不必生成整个Fᵐ。上三角来自逐列处理顺序；R可逆来自每一列都真的带来新方向。')),
 s('construction','Each old column uses only directions already constructed','三角形从哪里来？','不是额外强行施加的格式。',
  proof('Reduced QR from Gram–Schmidt','A has independent columns v₁,…,vₙ.', 'Construct Q and an invertible upper triangular R with A=QR.',[
   {title:'Construct orthonormal directions',body:'Apply Gram–Schmidt to obtain e₁,…,eₙ with equal prefix spans; let Q have these columns.',why:'每列的生成范围只涉及前面已经出现的方向。'},
   {title:'Record each column expansion',body:t`For i≤j set $R_{ij}=\langle v_j,e_i\rangle$, and for i>j set Rᵢⱼ=0. Then $v_j=\sum_{i\le j}R_{ij}e_i$, hence A=QR.`,why:'第j列不需要任何未来方向。'},
   {title:'Check the diagonal',body:t`$R_{jj}=\|r_j\|>0$ because each Gram–Schmidt residual rⱼ is nonzero. Thus triangular R is invertible and Q*Q=I.`,why:'独立性排除对角元为零。'}
  ],'The factorisation records the orthogonalisation without losing the original columns.')),
 s('worked','A small three-by-two matrix reveals both factors','用已正交化的材料核对乘法','明确每个系数属于哪一列。',
  m(t`A=\begin{pmatrix}1&1\\1&0\\0&1\end{pmatrix},\quad Q=\begin{pmatrix}1/\sqrt2&1/\sqrt6\\1/\sqrt2&-1/\sqrt6\\0&2/\sqrt6\end{pmatrix},\quad R=\begin{pmatrix}\sqrt2&1/\sqrt2\\0&\sqrt{3/2}\end{pmatrix}.`),
  p('第一列为√2q₁=(1,1,0)。第二列为q₁/√2+√(3/2)q₂=(1,0,1)。Q*Q=I₂，但QQ*不等于I₃，它只投影到原列空间。')),
 s('projection','The orthogonal factor gives the projector directly','为什么Q会让投影简单？','坐标读数再重建。',
  m(t`P_{\operatorname{col}A}=QQ^*,\qquad Q^*A=R.`),
  p('Q*b逐项读取b在各单位列方向上的系数，Q把系数合成到列空间。因此QQ*b是最近可达输出。薄Q不是方阵，不能写Q⁻¹b；Q*承担读数，不是全空间的双侧逆。')),
 s('uniqueness','Diagonal sign and phase choices need a convention','QR的唯一性不是无条件的','本课构造采用正实对角。',
  p('若把Q的一列乘−1，同时把R相应行乘−1，乘积A不变。复数中还可用单位复相位。要求R对角全为正实数，会在固定列顺序、满列秩条件下消除这种歧义。'),
  p('若列相关，原步骤可能出现零残差，不能继续归一化；依然可以讨论其他QR变体，但不能再沿用这里“R可逆”的结论。')),
 s('solving','QR turns best approximation into a triangular solve','方向部分先处理，配方部分后求解','不用形成正规方程的平方矩阵。',
  p('对满列秩最小二乘，最近输出是QQ*b，所以QRx=QQ*b。左乘Q*得到Rx=Q*b，再用回代求x。这将在正规方程篇与同一数据的另一条推导逐项核对。'))
],['薄QR把满列秩矩阵拆成标准正交列与可逆上三角坐标表。','上三角结构来自每一步的前缀span保持。','Q*读数、Q重建；QQ*投影，不能把薄Q当作可逆方阵。'],['least-squares','normal-equations','gram-schmidt'],17),

L('least-squares','三次记录没有恰好落在同一条直线上，还能说哪条线“最好”吗？先规定最好指误差平方和最小，问题才有明确答案。最小二乘找的，是允许模型里离数据最近的输出。',[140,144],[
 s('model','Choose a model and an error measure before fitting','最好是相对于模型与损失而言','先避免把拟合当成规律证明。',
  p('在时刻t=0,1,2记录到20,24,22，采用直线模型a+ct，通常无法逐项命中。输出向量必须位于常数列与时间列生成的二维平面，真实数据b却可能在平面外。'),
  m(t`A=\begin{pmatrix}1&0\\1&1\\1&2\end{pmatrix},\quad x=\begin{pmatrix}a\\c\end{pmatrix},\quad b=\begin{pmatrix}20\\24\\22\end{pmatrix}.`),
  p('这里仅研究给定三项记录的线性拟合；没有因此声称未来仍沿直线发展，更没有得到因果关系。')),
 s('definition','Minimise the length of the residual','输出空间里的最近点问题','不是把每个方程随意平均。',
  callout('Least-squares problem',t`For $A\in\mathbb F^{m\times n}$ and b∈Fᵐ with the standard inner product, minimise $\|Ax-b\|^2$ over x∈Fⁿ. The fitted output is $p=P_{\operatorname{col}A}b$. Minimising the norm or its square has the same minimisers.`),
  p('允许输出全在colA里；这个空间有限维，所以p存在唯一。参数x可能有多个，因为不同参数可能被A送到同一个p。')),
 s('criterion','A best residual is perpendicular to every model direction','为什么导数可以让位于正交？','一个平方分解给出充分必要条件。',
  proof('Least-squares optimality is residual orthogonality','Let p=Ax and r=b−p.',t`Show x minimises iff $r\perp\operatorname{col}A$, equivalently A*(Ax−b)=0.`,[
   {title:'Use the unique nearest output',body:'The finite-dimensional projection theorem gives a unique nearest p₀∈colA with b−p₀ perpendicular to colA. Thus any minimising output must equal p₀.',why:'这一步使用已证明的最近点定理，不预设正规方程。'},
   {title:'Prove the converse directly',body:t`If r⊥colA, then for any z, $\|b-Az\|^2=\|r\|^2+\|Ax-Az\|^2\ge\|r\|^2$.`,why:'第二项仍在列空间中，与r正交。'},
   {title:'Translate the perpendicular condition',body:'Since (colA)⊥=kerA*, r⊥colA iff A*r=0, equivalently A*(Ax−b)=0.',why:'伴随把对所有列方向的条件压缩成一个矩阵方程。'}
  ],'The normal equations are an exact characterisation, even for dependent columns.')),
 s('worked','A best line leaves a balanced but nonzero residual','回到三项记录','残差可以为零均值，却不代表每项都小或都为零。',
  m(t`x=\begin{pmatrix}21\\1\end{pmatrix},\quad Ax=(21,22,23)^T,\quad r=b-Ax=(-1,2,-1)^T.`),
  p('残差与常数列内积为−1+2−1=0，与时间列内积为0+2−2=0，所以拟合最优。最小平方误差为1+4+1=6。两条正交条件分别排除了沿截距方向、斜率方向继续缩小误差的可能。')),
 s('uniqueness','One nearest output can have many parameter recipes','参数唯一性由核决定','拟合得最好不等于模型可识别。',
  p('若x₀给出最近输出p，则全部最小二乘解恰为x₀+kerA。若A列独立，核为零，参数唯一；若列相关，最近输出仍唯一，但参数可以不唯一。'),
  p(t`例如A=(1,1)是一行矩阵，b=2时所有x₁+x₂=2都达到误差0。不能因最佳输出只有一个，就宣称每个参数也已经确定。`)),
 s('limits','Changing the loss changes what best means','最小二乘不是所有情境的唯一选择','模型假设需要与应用相配。',
  p('平方会加重较大残差的影响，异常值可能明显牵动拟合。若各记录可靠程度不同，可用正权重改变内积；若改成绝对误差和，最优性一般不再由这份正交投影公式刻画。'),
  p('本篇只研究几何与代数结论，不需要正态分布假设。统计解释、预测能力和因果判断，需要另外的证据与假设。'))
],['最小二乘先固定允许输出与平方损失，再找最近输出。','最佳残差正交列空间，等价于正规方程。','最近输出唯一；参数唯一需要A列独立，全部解为一个特解加kerA。'],['normal-equations','orthogonal-projection','qr'],18),

L('normal-equations','看似无解的原方程，为什么换成A*Ax=A*b反而一定有解？新方程没有要求每个记录都被命中，而是在要求残差对全部允许方向都没有剩余响应。它是最优性条件，不是原方程的等价改写。',[138,144],[
 s('equations','Compress perpendicular residual conditions into a system','正规方程究竟改变了什么？','原方程一致时才可能精确命中。',
  callout('Normal equations',t`The least-squares minimisers of $\|Ax-b\|$ are exactly the solutions of $A^*Ax=A^*b$. If A has independent columns, A*A is invertible and the minimiser is unique.`),
  p('左乘A*可能丢掉输出空间里的部分信息；这里恰好丢掉垂直列空间的残差。因此正规方程对任意b都有解，但不能据此声称Ax=b也有解。')),
 s('invertible','Why independent columns make the Gram matrix invertible','核关系才是可逆性的原因','A可以不是方阵。',
  proof('The Gram matrix has the same kernel as A','Let A be any finite real or complex matrix.',t`Show $\ker(A^*A)=\ker A$, hence A*A is invertible iff A has independent columns.`,[
   {title:'One inclusion is immediate',body:'If Ax=0, then A*Ax=0.',why:'将零再送入A*仍是零。'},
   {title:'Use a self-product for the reverse inclusion',body:t`If A*Ax=0, then $0=x^*A^*Ax=(Ax)^*(Ax)=\|Ax\|^2$, so Ax=0.`,why:'复数情形必须共轭转置，正定把零平方量转成零向量。'},
   {title:'Apply the square-matrix criterion',body:'A*A is n×n, so it is invertible iff its kernel is {0}, equivalently kerA={0}, equivalently the columns of A are independent.',why:'有限维方阵的单射与可逆等价；A本身无需为方阵。'}
  ],'Column redundancy is exactly the obstruction to inverting A*A.')),
 s('worked','Solve the same data through the normal equations','与上一篇的最佳线逐项对照','写出全部矩阵而非只给答案。',
  p('本篇沿用直线拟合：在t=0,1,2时记录到20,24,22，参数a是截距，c是斜率。即使从图谱直接进入，也可从下面这三项数据开始。'),
  m(t`A=\begin{pmatrix}1&0\\1&1\\1&2\end{pmatrix},\quad x=\begin{pmatrix}a\\c\end{pmatrix},\quad b=\begin{pmatrix}20\\24\\22\end{pmatrix}.`),
  m(t`A^*A=\begin{pmatrix}3&3\\3&5\end{pmatrix},\qquad A^*b=\begin{pmatrix}66\\68\end{pmatrix}.`),
  p('于是3a+3c=66，3a+5c=68，相减得2c=2，故c=1、a=21。原三条方程仍不同时满足，最小平方误差仍为6。正规方程是把三条残差的两个方向条件合起来。')),
 s('qr','Solve in orthonormal coordinates instead','QR给出同一个最优性条件','不需要显式求逆。',
  m(t`A=QR\quad\Longrightarrow\quad Rx=Q^*b.`),
  p('因为最近输出为QQ*b，且A=QR，左乘Q*后得到上三角系统。也可由R*Rx=R*Q*b消去可逆R*，得到同一公式。'),
  m(t`Q=\begin{pmatrix}1/\sqrt3&-1/\sqrt2\\1/\sqrt3&0\\1/\sqrt3&1/\sqrt2\end{pmatrix},\quad R=\begin{pmatrix}\sqrt3&\sqrt3\\0&\sqrt2\end{pmatrix},\quad Q^*b=\begin{pmatrix}22\sqrt3\\\sqrt2\end{pmatrix}.`),
  p('第二行先得c=1，第一行再得a+c=22。这与正规方程同解，方向坐标的含义更直接。')),
 s('projector','The fitted output is a projection matrix applied to b','参数与输出公式分开','满列秩才允许写这个逆。',
  m(t`\widehat x=(A^*A)^{-1}A^*b,\qquad \widehat b=A(A^*A)^{-1}A^*b=QQ^*b.`),
  p('对P=A(A*A)⁻¹A*，有Py∈colA且A*(y−Py)=0，所以它正是列空间的正交投影。若列相关，A*A无逆，但最近输出仍存在，可以先选列空间的标准正交基Q再用QQ*；不要强行使用不存在的逆。')),
 s('numerics','An exact identity is not always the best numerical recipe','理论可解不等于显式求逆最合适','避免不必要的误差放大。',
  p('在满列秩的欧氏2范数条件数下，κ₂(A*A)=κ₂(A)²，所以近乎相关的列可能使正规方程更难稳定计算。实际求解通常采用QR、SVD或线性方程求解器，而非显式形成逆。'),
  p('这不影响正规方程作为准确最优性条件的价值。理解它负责解释“为什么最优”，选择数值算法负责“如何可靠算出”。'))
],['正规方程等价于最小二乘最优性，不等价于原方程必有精确解。','ker(A*A)=kerA，满列秩正好保证参数唯一。','QR可用Rx=Q*b求同一解；实际计算应避免不必要的显式求逆与条件数平方。'],['qr','adjoint','least-squares'],19)
];
