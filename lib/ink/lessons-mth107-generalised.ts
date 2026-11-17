import {p,m,callout,proof,table,section as s} from './lesson-types';
import {linearLesson as L} from './mth107-authoring';
const t=String.raw;
export const linearGeneralisedLessons=[
L('nilpotent','一份多项式反复求导，次数会逐层下降，最终全部变成零。幂零研究的不是“变化越来越小”，而是存在统一的有限次数，让整个系统的所有输入都精确归零。',[156,159],[
 s('definition','One uniform number of steps erases every input','统一次数是量词核心','“趋向零”与“最终等于零”不同。',
  callout('Nilpotent operator',t`An operator N:V→V is nilpotent if $N^k=0$ for some integer k≥1. On a nonzero space, the smallest such k is its nilpotency index. The equality means Nᵏv=0 for every v.`),
  p('先存在同一个k，再对所有v成立。不能把“每个输入各有一个可能不同的消失次数”直接换成幂零，更不能用数值很小替代精确为零。')),
 s('worked','Differentiation moves down a finite ladder','固定最高次数后才有统一界','不为一般函数作同样保证。',
  p(t`在P₂(R)上，D(a+bx+cx²)=b+2cx，D²(a+bx+cx²)=2c，D³=0而D²(x²)=2≠0，所以指数为3。`),
  m(t`[D]_{(1,x,x^2)}=\begin{pmatrix}0&1&0\\0&0&2\\0&0&0\end{pmatrix}.`),
  p('若输入改成全体实多项式，每一个多项式最终都会消失，却没有统一次数：任意k都有Dᵏ(xᵏ)=k!≠0。那是局部幂零，不是这里的幂零。')),
 s('eigenvalues','A nilpotent map cannot have a nonzero eigenvalue','倍率无法在有限次后凭空归零','域中非零数的幂仍非零。',
  proof('Eigenvalues of a nilpotent operator','Nᵏ=0 and Nv=λv with v≠0.', 'Prove λ=0.',[
   {title:'Iterate the eigenvector equation',body:'0=Nᵏv=λᵏv.',why:'同一方向的每次作用都只乘同一个倍率。'},
   {title:'Use the nonzero vector',body:'Thus λᵏ=0, which forces λ=0 in a field.',why:'域没有非零的幂零标量。'}
  ],'Zero is the only possible eigenvalue.')),
 s('dimension','A chain cannot outgrow finite dimension','n维的幂零指数不超过n','次数上界来自无关性。',
  p('设最小指数为k，选w使Nᵏ⁻¹w≠0。链(Nᵏ⁻¹w,…,Nw,w)无关：若有关系，先施Nᵏ⁻¹消掉最高层w的系数，再逐次降次，最终所有系数为零。因此k≤dimV。'),
  p('零算子在非零空间上的最小正指数是1。不同输入的消失层数可以更短，但最长链决定统一指数。')),
 s('inverse','A nilpotent correction can still have an invertible total map','N不可逆，不代表I+N不可逆','有限几何级数提供逆。',
  m(t`(I-N)(I+N+\cdots+N^{k-1})=I-N^k=I.`),
  p('因此I−N可逆，I+N也可用交错符号得到逆。后面T=λI+N在λ≠0时同样可逆；“有幂零部分”不等于整个算子最终消失。')),
 s('converse','Only zero eigenvalues need a field condition in the converse','实数里可能藏着没有实特征值的部分','不能凭可见特征值列表判断。',
  p('在R³取A=diag(0,R)，其中R是二维90度旋转。它唯一的实特征值为0，却在旋转平面永不归零。有限维复空间或特征多项式已分裂时，“唯一特征值为0”才能进一步推出幂零；Cayley–Hamilton会解释原因。'))
],['幂零要求统一有限次数使整个算子等于零。','有限维幂零指数受维数限制，链记录逐层消失。','幂零只可能有特征值0，反向需要分裂等条件；I加幂零项可以可逆。'],['generalised-eigenvector','jordan-chain','cayley-hamilton'],16),

L('generalised-eigenvector','剪切每执行一次，竖直方向都会额外带出一点水平位移。普通特征向量只看到了保住的水平线；广义特征向量则把那份“先送到特征方向，再消失”的耦合也记录下来。',[159,161],[
 s('shift','Remove the common multiplier before examining the coupling','先研究T−λI','不是要求T本身最终消失。',
  p(t`为什么普通特征向量不够？先看下方的二维算子：$T(x,y)=(2x+y,2y)$。若要求$T(x,y)=2(x,y)$，就只能有y=0，所以倍率2的普通特征向量只有横轴方向；若倍率不是2，两坐标方程又会迫使x=y=0，不会得到非零特征向量。它们凑不出二维空间的基。我们需要保留竖直方向，同时记录它怎样把额外贡献传到横轴。`),
  callout('Generalised eigenvector',t`A nonzero v is a generalised eigenvector of T for λ if $(T-\lambda I)^kv=0$ for some k≥1. The least such k is its order (height). Order 1 gives an ordinary eigenvector.`),
  p('先把共同缩放λI扣掉，再看剩余作用能否在有限次后消失。条件里用的是(T−λI)ᵏ，不是Tᵏ−λI，也不是Tᵏ−λᵏI。')),
 s('worked','A shear has a missing direction with height two','补上的方向如何连接普通特征向量？','用实际输出区分T与移位算子。',
  m(t`T=\begin{pmatrix}2&1\\0&2\end{pmatrix},\quad N=T-2I=\begin{pmatrix}0&1\\0&0\end{pmatrix},\quad Ne_2=e_1,\quad Ne_1=0.`),
  p('e₁是普通特征向量；e₂不是，因为Te₂=e₁+2e₂，却是阶2的广义特征向量。T可逆而且反复作用可能增长，但扣掉2I后的N两次便为零。')),
 s('head','Every generalised vector leads down to an ordinary one','广义方向不会对应不存在的特征值','最小阶保证链头非零。',
  proof('A generalised eigenvector produces an eigenvector','Let S=T−λI and let v have least order k.', 'Show Sᵏ⁻¹v is a nonzero eigenvector for λ.',[
   {title:'Use minimality of the order',body:'w=Sᵏ⁻¹v is nonzero, since otherwise k would not be minimal.',why:'特征向量必须非零，不能只检查下一步为零。'},
   {title:'Take one final shifted step',body:'Sw=Sᵏv=0, so Tw=λw.',why:'移位零方程恰好是普通特征向量方程。'}
  ],'The same λ is an actual eigenvalue.')),
 s('iteration','Coupling creates extra terms in repeated action','只看λᵏ可能漏掉什么？','λI与N交换，才可用二项展开。',
  m(t`T^me_2=2^me_2+m2^{m-1}e_1\quad(m\ge1).`),
  p('因为N²=0，(2I+N)ᵐ中只有0次与1次N留下。除了倍率2ᵐ，还出现次数m的额外因子。普通特征方向不足时，这种耦合正是对角模型遗漏的信息。')),
 s('layers','Sums need not retain the same height','高度是最大允许层数还是精确阶？','抵消可以使层数下降。',
  p('上例e₂与e₁−e₂都是阶2，但和为e₁，阶降成1。所有阶不超过k的向量连同零组成ker(T−λI)ᵏ；“阶恰好为k”的非零向量集合通常不是子空间。')),
 s('next','A whole ladder of kernels organises the new directions','从单个输入走到广义特征空间','有限维最终会稳定。',
  m(t`\ker S\subseteq\ker S^2\subseteq\cdots.`),
  p('每一层加入需要更多次移位作用才消失的方向。下一篇会证明，在n维空间内，n次已经足够收集全部广义特征方向，而不必无限试下去。'))
],['广义特征向量在扣掉λI后有限次消失，普通向量是阶1特例。','最小阶产生一条以非零普通特征向量为头的链。','阶不超过k形成核子空间，精确阶不一定对相加封闭。'],['generalised-eigenspace','jordan-chain','jordan-block'],15),

L('generalised-eigenspace','给一个方向多一次机会，它可能才露出自己最终属于哪种倍率结构。广义特征空间把“第一次就纯缩放”放宽为“扣掉倍率以后，有限次能消失”，收齐普通特征空间漏掉的层。',[160,163],[
 s('definition','Collect all finite-height directions for one multiplier','本篇设V有限维','一个统一幂可以替代无限并集。',
  callout('Generalised eigenspace',t`Let dimV=n and S=T−λI. Define $G_\lambda(T)=\bigcup_{k\ge1}\ker S^k=\ker S^n$. It is a T-invariant subspace containing Eλ. If λ is not an eigenvalue, Gλ={0}.`),
  p('并集这里能成为子空间，依赖各核逐层包含；任意两个互不包含的子空间的并，一般不是子空间。')),
 s('stabilisation','Once a kernel stops growing, it never restarts','维数不是只负责估计','一个相等阶段会传播到后面。',
  proof('Finite kernel chains stabilise by dimension n','S:V→V is linear and dimV=n.',t`Prove $\ker S^n=\ker S^{n+j}$ for all j≥0.`,[
   {title:'Establish an increasing chain',body:'If Sᵏv=0 then Sᵏ⁺¹v=0; start with kerS⁰={0}.',why:'同一个零再送入S仍是零。'},
   {title:'Propagate one equality',body:'If kerSᵏ=kerSᵏ⁺¹ and Sᵏ⁺²v=0, then Sv∈kerSᵏ⁺¹=kerSᵏ. Hence v∈kerSᵏ⁺¹. Repeating gives every later equality.',why:'相等后不会隔几层又长出新方向。'},
   {title:'Use the dimension ceiling',body:'There can be at most n strict increases from dimension zero. Thus equality occurs by the n-th stage, and kerSⁿ contains every later kernel.',why:'每次严格包含至少增加一个维度。'}
  ],'The union is exactly kerSⁿ.')),
 s('worked','Ordinary and generalised dimensions can differ','同一个倍率里有多少层？','以一条三层链为例。',
  m(t`T=\begin{pmatrix}2&1&0\\0&2&1\\0&0&2\end{pmatrix},\quad \dim\ker(T-2I)^k=\min(k,3).`),
  p('E₂只有span{e₁}，G₂却是整个三维空间。e₂第一步进入e₁，e₃先进入e₂。广义空间并没有把T变成2I；它只说明剩余耦合是幂零的。')),
 s('invariant','The shifted part is nilpotent within its own component','为什么能单独研究这个空间？','算子与自己的移位幂交换。',
  p('若Sⁿv=0，则Sⁿ(Tv)=T(Sⁿv)=0，故Tv∈Gλ。限制N=(T−λI)|Gλ后有Nⁿ=0，因而这部分T=λI+N，由共同缩放加上有限层耦合组成。')),
 s('other-values','Other scalar shifts are invertible on this component','不同倍率为何能被分离？','一个非零标量加幂零项。',
  m(t`(cI+N)^{-1}=c^{-1}\sum_{j=0}^{r-1}(-N/c)^j\qquad(c\ne0,\ N^r=0).`),
  p('在Gλ上，T−μI=(λ−μ)I+N。若μ≠λ，这个算子可逆，所以同一非零向量不能同时属于Gλ与Gμ。多部分的整体直和还需要下一篇的完整证明。')),
 s('boundaries','A fixed finite dimension is doing real work','无限维不能简单拿n次代替并集','也不要把广义与普通空间混同。',
  p('有限维时n是安全上界，实际可能更早稳定。全体多项式上的求导，kerDᵏ会持续加入更高次多项式，没有有限一次收齐全部。即使Gλ=V，也可能Eλ很小、T不可对角化。'))
],['有限维Gλ等于稳定核ker(T−λI)ⁿ。','在Gλ内，T是λI加幂零算子，因而保持该空间不变。','普通特征空间可能远小于广义空间；不同倍率的广义部分需要分别处理。'],['primary-decomposition','jordan-chain','algebraic-geometric'],17),

L('primary-decomposition','方向不够独立缩放，并不意味着整个系统只能混在一起看。只要特征多项式在所用数域里分裂，仍可先按不同倍率拆成互不干扰的大部件，再在每个部件里研究链式耦合。',[163,166],[
 s('statement','Separate multipliers before separating their internal chains','广义分解比对角化要求更弱','先把共同倍率归到同一块。',
  callout('Primary decomposition by eigenvalues',t`Let T act on finite-dimensional V over F, and assume χT splits into linear factors over F. Then $V=\bigoplus_\lambda G_\lambda(T)$. On each summand T=λI+Nλ with Nλ nilpotent.`),
  p('对角化要求各块内幂零部分全为0；广义分解允许块内仍有耦合。本证明使用特征多项式的根判别与块行列式性质，尚不使用Cayley–Hamilton或Jordan形，避免循环论证。需要时先读特征多项式篇。')),
 s('split-lemma','A stable kernel and stable image split the whole space','先针对一个倍率构造两部分','这是分解的线性代数支点。',
  proof('Stable kernel–image decomposition','Let S=T−λI and n=dimV.',t`Show $V=\ker S^n\oplus\operatorname{Im}S^n$, with both parts T-invariant.`,[
   {title:'Use stabilisation at powers n and 2n',body:'Let K=kerSⁿ and W=ImSⁿ. If x∈K∩W, write x=Sⁿy. Then S²ⁿy=0, so stabilisation gives Sⁿy=0 and x=0.',why:'核链稳定使看似不同次数的消失条件相同。'},
   {title:'Count to prove coverage',body:'Rank–nullity gives dimK+dimW=n. Combined with zero intersection, this proves V=K⊕W.',why:'零交负责唯一，维数相加负责覆盖。'},
   {title:'Check invariance and remove λ from W',body:'T commutes with Sⁿ, so K and W are T-invariant. If w∈W and Sw=0 then w∈K∩W, so w=0; thus λ is not an eigenvalue of T|W.',why:'剩余部分已经不含刚剥离的倍率。'}
  ],'One multiplier can be isolated from all remaining directions.')),
 s('proof','Repeat the split until no directions remain','按环境维数做归纳','关键是剩余空间仍满足分裂条件。',
  proof('Existence of the full primary decomposition','χT splits over F; use the stable kernel–image lemma.', 'Show V is the direct sum of all its Gλ.',[
   {title:'Choose an eigenvalue on a nonzero space',body:'A split monic polynomial of positive degree has a root λ∈F. The root criterion gives a nonzero eigenspace, so K=Gλ≠{0}.',why:'若V={0}用空直和；否则确实有部件可剥离。'},
   {title:'Keep the hypothesis on the remainder',body:'In the invariant decomposition V=K⊕W, the matrix is block diagonal, so χT=χT|K χT|W. Hence χT|W also splits. Since dimW<n, apply induction on W.',why:'分裂多项式的因子也分裂，归纳不会失去所需数域条件。'},
   {title:'Identify the remaining components with the global ones',body:'For μ≠λ, T−μI is invertible on K because it is a nonzero scalar plus a nilpotent map. Thus a vector killed by any power of T−μI has zero K-component; it lies in W. Kernel stabilisation then identifies the restricted Gμ with the original Gμ.',why:'不是只得到一组名字相似的局部空间，而是正好得到全局广义特征空间。'},
   {title:'Combine the invariant direct sums',body:'Attach K to the direct sum obtained inside W. All parts are precisely the Gμ and their sum is V.',why:'先有K与W的直和，再有W内部直和，整体表示仍唯一。'}
  ],'Every vector has a unique decomposition by generalised multiplier components.')),
 s('worked','A coupled two-dimensional part can coexist with a simple part','分解不是强迫所有块一维','用一个三维例子核对。',
  m(t`A=\begin{pmatrix}2&1&0\\0&2&0\\0&0&3\end{pmatrix},\quad G_2=\operatorname{span}\{e_1,e_2\},\quad G_3=\operatorname{span}\{e_3\}.`),
  p('v=(a,b,c)唯一拆成(a,b,0)+(0,0,c)。两部分互不泄漏，但G₂内部仍有e₂向e₁的耦合；因此有完整广义分解却不能对角化。')),
 s('field','Splitting is the actual hypothesis, not the word complex','实矩阵有时也能用','只需该算子的特征多项式已在原域分裂。',
  p('所有有限维复算子都满足分裂条件；实矩阵若特征多项式全是实线性因子，也能用这个定理。90度实旋转的t²+1不分裂，在R上没有这样的特征值分解；到C上才出现两块。')),
 s('next','Jordan theory studies the nilpotent part within each block','大拆分已经完成，难点转向内部','根重数与链长将提供两种不同信息。',
  p('每块的总维数会等于相应特征值的代数重数。块内需要多少条链由普通特征空间的维数决定，最长链则由最小多项式中相应因子的指数决定。这些关系会在多项式与Jordan章节分别推出。'))
],['分裂条件保证整体是各Gλ的直和，而非必定可对角化。','稳定核与像先隔离一个倍率，归纳剥离全部倍率。','每个部件是共同缩放加幂零耦合，Jordan理论继续研究块内结构。'],['characteristic-polynomial','jordan-existence','minimal-polynomial'],21)
];
