import {p,m,callout,proof,table,section as s} from './lesson-types';
import {linearLesson as L} from './mth107-authoring';
const t=String.raw;
export const linearOperatorPolynomialLessons=[
L('polynomial-operator','一个线性系统的当前状态、处理一次的状态、处理两次的状态，可以按不同权重叠加，组成一条新处理规则。算子多项式把这种“不同作用次数的配方”写成可运算的语言。',[172,173],[
 s('definition','Replace scalar powers with repeated composition','常数项对应恒等作用','不是给每个矩阵元素套同一个函数。',
  callout('Polynomial evaluation at an operator',t`For $p(t)=\sum_{j=0}^d a_jt^j$, define $p(T)=\sum_{j=0}^d a_jT^j$ with T⁰=I. Thus a constant polynomial c gives cI, and the zero polynomial gives the zero operator.`),
  p('例如p(t)=t²−3t+2对应T²−3T+2I。最后的2不是给每个输出分量加2；它表示把原输入乘2后叠加。整条规则仍线性。')),
 s('example','A polynomial can remove a multiplier while retaining its coupling','同一个公式辨别对角与Jordan行为','从可算的二阶例子开始。',
  m(t`A=\begin{pmatrix}2&1\\0&2\end{pmatrix}=2I+N,\quad N^2=0,\quad p(t)=t^2-3t+2,\quad p(A)=N.`),
  p('虽然p(2)=0，但p(A)并未归零。它在普通特征向量上为零，却仍检测到广义方向的耦合。这正说明“所有特征值都是p的根”不一定足够让p消灭整个算子。')),
 s('algebra','Polynomial arithmetic survives evaluation at one operator','为什么分解因子可以带入？','同一T的幂彼此交换。',
  proof('Evaluation preserves sums and products','p,q are scalar polynomials and T is an endomorphism.', 'Show (p+q)(T)=p(T)+q(T) and (pq)(T)=p(T)q(T).',[
   {title:'Add coefficients at each power',body:'The sum identity follows by collecting the coefficients of every Tʲ.',why:'同一次数对应同一条复合作用。'},
   {title:'Multiply finite sums',body:t`$p(T)q(T)=\sum_{i,j}a_ib_jT^{i+j}=(pq)(T)$.`,why:'TⁱTʲ=Tⁱ⁺ʲ，有限分配律足够，不存在收敛问题。'}
  ],'Scalar polynomial identities yield identities among polynomials in T.')),
 s('directions','Eigenvectors turn operator evaluation back into scalar evaluation','同一个方向怎样响应新规则？','普通特征向量上的信息很干净。',
  m(t`Tv=\lambda v\quad\Longrightarrow\quad p(T)v=p(\lambda)v.`),
  p('每个Tʲv=λʲv，逐项叠加得到公式。所以p(T)=0一定迫使每个实际特征值都是p的根。反向若要成立，需额外保证特征向量能覆盖全部空间，或因子具有足够高的重数。')),
 s('annihilator','An annihilating polynomial is a rule that gives zero for every input','消灭整个算子比消灭一个方向强','区分向量关系与算子恒等式。',
  p('p(T)v=0只说这个输入被新规则消去；p(T)=0要求对所有v都成立。例如T=diag(1,2)，(T−I)e₁=0，但T−I不是零算子。'),
  p('Cayley–Hamilton会给出一份必定消灭整个有限维算子的多项式，最小多项式再把这份关系压缩到最低次数。')),
 s('limits','One-operator commutativity does not extend to arbitrary substitutions','不能把标量因式分解无条件搬给两个矩阵','这个运算世界有明确范围。',
  p('(t−a)(t−b)的恒等式带入一个T没有问题，因为标量恒等与T交换。但对不交换的S、T，(S+T)²=S²+ST+TS+T²，不能把中间两项写成2ST。所有p(T)彼此交换，并不意味着它们与任意其他算子交换。'))
],['p(T)把标量幂换成复合幂，常数换成恒等算子倍数。','在同一个T上代入保加法与乘法。','p(T)v=p(λ)v只控制特征方向，不能忽略广义层。'],['cayley-hamilton','minimal-polynomial','diagonal-criterion'],15),

L('cayley-hamilton','反复处理一个有限维状态，新的作用次数会不会永远提供全新的规则？Cayley–Hamilton给出统一答案：维数为n的算子，第n次作用已经能用更低次作用的固定配方表达。',[173,174],[
 s('statement','Every finite operator obeys its own characteristic relation','这是整条规则的等式','不是每个矩阵元素单独代入。',
  callout('Cayley–Hamilton theorem',t`For T on a finite-dimensional vector space, $\chi_T(T)=0$. If $\chi_T(t)=t^n+c_{n-1}t^{n-1}+\cdots+c_0$, then $T^n=-c_{n-1}T^{n-1}-\cdots-c_0I$. The theorem holds over any field.`),
  p('这份关系对所有输入同时成立。n次不一定是第一次发生冗余，最小多项式可能更短；但χT一定提供一个可用上界。')),
 s('worked','The characteristic equation gives a recurrence for powers','二阶例子检查全部系数','先计算χ，再验证矩阵等式。',
  m(t`A=\begin{pmatrix}2&1\\0&3\end{pmatrix},\quad\chi_A(t)=t^2-5t+6,\quad A^2=\begin{pmatrix}4&5\\0&9\end{pmatrix},\quad A^2-5A+6I=0.`),
  p('因此Aᵐ⁺²=5Aᵐ⁺¹−6Aᵐ。等式并未声称A的四个元素分别满足t²−5t+6=0，例如元素1就不是这份多项式的根。')),
 s('proof','Prove the matrix identity by coefficient cancellation','避免“把矩阵直接代入行列式”的漏洞','使用经典余子式伴随，而不是共轭转置。',
  proof('Cayley–Hamilton via the adjugate identity','A is n×n with n≥1 over any field. Let χA(t)=Σcⱼtʲ, cₙ=1.', 'Show χA(A)=0 without assuming diagonalisation or Jordan form.',[
   {title:'Use the polynomial adjugate identity',body:t`Let $B(t)=\operatorname{adj}(tI-A)=\sum_{j=0}^{n-1}B_jt^j$. Cofactor expansion gives $(tI-A)B(t)=\chi_A(t)I$.`,why:'adj是余子式伴随矩阵；条目为标量多项式，经典行列式恒等式合法。'},
   {title:'Compare coefficients',body:'Set B₋₁=0 and Bₙ=0. For j=0,…,n, the coefficient of tʲ gives cⱼI=Bⱼ₋₁−ABⱼ.',why:'两侧均为形式矩阵多项式，同次系数相等。'},
   {title:'Multiply on the left and sum',body:t`$\chi_A(A)=\sum_{j=0}^n A^jB_{j-1}-\sum_{j=0}^n A^{j+1}B_j=0$.`,why:'第一和令i=j−1后与第二和逐项抵消，边界项因B₋₁=Bₙ=0消失。'},
   {title:'Transfer the identity to the operator',body:'A polynomial in a matrix represents the same polynomial in its operator, so χT(T)=0.',why:'矩阵表示保加法、标量倍与复合。'}
  ],'The cancellation is valid without assuming arbitrary coefficient matrices commute.')),
 s('inverse','A nonzero constant term yields an inverse polynomial','为什么可逆算子的逆也能写成自己的多项式？','常数项非零才可以除。',
  m(t`c_0\ne0\quad\Longrightarrow\quad T^{-1}=-c_0^{-1}(T^{n-1}+c_{n-1}T^{n-2}+\cdots+c_1I).`),
  p('由特征关系提取一个T就得到两侧逆，因为所有项均为T的多项式。若c₀=0，说明detT=0，不能用这份除法制造不存在的逆。')),
 s('nilpotent','A split polynomial with only the root zero forces nilpotence','补回前面反向命题的条件','没有分裂就不能省略隐藏因子。',
  p('若n维非零空间上χT分裂且唯一特征值为0，则χT=tⁿ，由定理Tⁿ=0。若只说“唯一实特征值为0”，却允许不可约二次因子，便不能得出χT=tⁿ。')),
 s('boundaries','A guaranteed relation need not be the shortest relation','维数提供上界，不提供精确复杂度','接到最小多项式。',
  p('对Iₙ，χ=(t−1)ⁿ，但一次关系T−I=0已经足够。零维空间约定χ=1，恒等算子与零算子均为唯一的空空间映射，结论仍可兼容；主线证明以n≥1展开。'))
],['有限维算子满足χT(T)=0，高次作用可由低次统一表示。','证明用系数消去，不能只把t=A代进一个未经解释的行列式。','χ给关系的上界；最小多项式负责找出真正最短关系。'],['minimal-polynomial','nilpotent','polynomial-operator'],19),

L('minimal-polynomial','同样是三维系统，一个可能只需“执行一次等于原样”就描述完，另一个却必须记录三层作用。最小多项式寻找消灭整条规则的最短首一关系，比特征值名单更接近系统的真实耦合深度。',[174,177],[
 s('definition','Choose the shortest monic annihilating relation','主线设V有限维且非零','首一消除无意义的常数倍歧义。',
  callout('Minimal polynomial',t`The minimal polynomial μT is the monic nonzero polynomial of least degree with μT(T)=0. Cayley–Hamilton guarantees existence. On a nonzero finite-dimensional space, 1≤degμT≤dimV.`),
  p('没有指定首一，任何非零倍数都同样消灭T。非零常数在非零空间给cI≠0，所以次数至少1。')),
 s('division','Why does the shortest relation divide every other one?','多项式除法把最短性变成结构','余式若不为零就会更短。',
  proof('Uniqueness and divisibility of the minimal polynomial','μT is monic of least degree and p(T)=0.', 'Show μT divides p and is unique.',[
   {title:'Divide by the minimal polynomial',body:'Write p=qμT+r with r=0 or degr<degμT.',why:'数域上的多项式除法合法。'},
   {title:'Evaluate the remainder',body:'r(T)=p(T)−q(T)μT(T)=0. A nonzero remainder could be made monic and would contradict minimality. Thus r=0.',why:'代入保乘法，最短关系排除非零低次余式。'},
   {title:'Compare two monic candidates',body:'Each divides the other because both annihilate T. Their degrees agree and their leading coefficients are 1, so they are equal.',why:'唯一性不是仅靠“挑一个最小次数”自动得到。'}
  ],'A polynomial annihilates T exactly when it is divisible by μT.')),
 s('comparison','The characteristic polynomial counts more than necessary','两张同χ的矩阵需要不同关系','把普通缩放与耦合分开。',
  m(t`\mu_{I_2}(t)=t-1,\qquad\mu_{J_2(1)}(t)=(t-1)^2,\qquad\chi_{I_2}(t)=\chi_{J_2(1)}(t)=(t-1)^2.`),
  p('剪切中J−I≠0但(J−I)²=0，因此二次才够。由整除性质与Cayley–Hamilton，还有μT|χT。相同μ和χ仍不保证完全相似，多个块的分配可不同。')),
 s('roots','The roots are the same eigenvalues, with different repetition counts','最小多项式不会漏掉倍率','也不会凭空添加原域内的根。',
  p('若Tv=λv且v≠0，0=μT(T)v=μT(λ)v，故μT(λ)=0。反向若μT=(t−λ)q而T−λI可逆，则0=(T−λI)q(T)迫使q(T)=0，违背最小性。因此μT的原域根恰是特征值。')),
 s('index','A single nilpotent part makes the exponent exact','最长需要多少次，因子就重复多少次','先用最小指数排除更短关系。',
  p('若T=λI+N，N的最小幂零指数为k，则μT=(t−λ)ᵏ。它整除(t−λ)ᵏ，只能是相同线性因子的某个幂；次数小于k会与最小幂零指数冲突。'),
  p('一般分裂情形，μT中每个(t−λ)的指数等于该广义部件的幂零指数，Jordan理论会把它解释成对应最长链。')),
 s('use','Reduce any high-degree polynomial to a short remainder','真正可用的压缩方式','不是只为了再记一个名字。',
  p('将p除以μT，p=qμT+r后有p(T)=r(T)，且degr<degμT。计算高次幂或迭代规则时，可始终只追踪这一小组低次作用。若讨论零空间，可另采用μ=1的约定；本课主定义针对非零空间。'))
],['μT是唯一首一最短消灭关系，且整除每份消灭多项式。','μT整除χT，原域内根恰好是特征值。','重复指数记录幂零作用深度，高次规则可按μT取余压缩。'],['diagonal-criterion','jordan-block','jordan-computation'],18),

L('diagonal-criterion','为什么同一倍率只出现一次的消灭关系，能保证没有隐藏的链式耦合？因为不同因子可以造出一套“只留下某个倍率”的筛选器，把每个输入直接分进普通特征空间。',[176,177],[
 s('statement','No repeated factor and no missing scalar roots','必须在当前数域分裂','无重根单独还不够。',
  callout('Minimal-polynomial criterion',t`On a nonzero finite-dimensional F-vector space, T is diagonalisable over F iff $\mu_T(t)=\prod_{j=1}^r(t-\lambda_j)$ for pairwise distinct λⱼ∈F.`),
  p('实旋转的最小多项式t²+1无重根，却在R上不分裂，因此不能实对角化。要求“不同线性因子的乘积”同时包括了分裂与无重根。')),
 s('forward','An eigenvector basis needs each distinct multiplier only once','必要性由全部基方向验证','不用先知道Jordan形。',
  proof('Diagonalisation implies a square-free split minimal polynomial','T has an eigenvector basis; λ₁,…,λᵣ are its distinct eigenvalues.', 'Show μT=∏(t−λⱼ).',[
   {title:'Annihilate every basis direction',body:'Let q=∏(t−λⱼ). On each eigenvector v, q(T)v=q(λ)v=0, so q(T)=0 on all V.',why:'基生成全部输入，线性把基上的零传到全空间。'},
   {title:'Apply divisibility and the root condition',body:'μT divides q and must contain every λⱼ as a root. Since q has each root exactly once, μT=q.',why:'既不能多出重复因子，也不能漏掉任一实际倍率。'}
  ],'Ordinary independent scaling requires no repeated factor.')),
 s('filters','Build one polynomial selector for each multiplier','每个筛选器在自己处取1，在别处取0','分母因倍率不同而非零。',
  m(t`\ell_j(t)=\prod_{i\ne j}\frac{t-\lambda_i}{\lambda_j-\lambda_i},\qquad \ell_j(\lambda_i)=\delta_{ij},\qquad\sum_j\ell_j(t)=1.`),
  p('最后一式因为左右之差次数小于r，却在r个不同点都为零，只能为零多项式。这个代数插值不要求实数排序或连续性，在任何满足这些不同标量的数域中都有效。')),
 s('converse','The selectors split every vector into ordinary eigenvectors','充分性把整体覆盖与直和连接','没有剩余的广义层。',
  proof('A square-free split minimal polynomial implies diagonalisation','μT=∏ⱼ(t−λⱼ), with distinct λⱼ; use the selector polynomials above.', 'Construct a spanning sum of eigenspaces.',[
   {title:'Decompose every input',body:t`For v∈V set vⱼ=ℓⱼ(T)v. Since Σℓⱼ=1, $v=\sum_jv_j$.`,why:'多项式恒等式经过代入后变成算子恒等式。'},
   {title:'Place each component in an ordinary eigenspace',body:t`$(t-\lambda_j)\ell_j(t)$ is a nonzero constant multiple of μT. Hence $(T-\lambda_jI)v_j=0$, so vⱼ∈Eλⱼ.`,why:'每个筛选后的分量一次移位就消失，不需要更多幂。'},
   {title:'Choose a basis from the eigenspaces',body:'The eigenspaces span V and their sum is direct by distinct-eigenvalue independence. Combining their bases yields an eigenvector basis.',why:'覆盖性由筛选器给出，无关性由已证定理给出。'}
  ],'T is diagonalisable over the same field.')),
 s('examples','Repeated roots distinguish persistent coupling','最小多项式比χ更直接','用反例避免只数特征值种类。',
  p('I₃的μ=t−1，虽然χ=(t−1)³，仍可对角化。J₂(1)的μ=(t−1)²不能通过判据。实矩阵diag(2,2,3)的μ=(t−2)(t−3)，只有两种倍率，也足够覆盖三维。')),
 s('boundaries','Diagonalisation is algebraic, not necessarily orthogonal','筛选器给直和而非垂直','不要把坐标资格扩大。',
  p('ℓⱼ(T)满足投影的代数关系，像为Eλⱼ，但一般不是正交投影。这个判据不要求内积，也不保证不同特征空间垂直，更不承诺新基的数值条件良好。'))
],['对角化等价于μT在原域分裂且各线性因子只出现一次。','多项式筛选器将任意输入拆进普通特征空间。','得到的是代数直和，不自动得到正交基或稳定的坐标计算。'],['diagonalisation','minimal-polynomial','jordan-existence'],20)
];
