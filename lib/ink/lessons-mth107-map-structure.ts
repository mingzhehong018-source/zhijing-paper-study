import {p,m,callout,proof,table,section as s} from './lesson-types';
import {linearLesson as L} from './mth107-authoring';
import {linearOpenings} from './mth107-openings';
const t=String.raw;

export const linearMapStructureLessons=[
L('rank-nullity',linearOpenings['la-rank-nullity'].lead,[70,73],[
 s('information','Count visible and invisible directions','一份维数账怎样描述规则损失？','先在明确的线性模型中数方向。',
  ...linearOpenings['la-rank-nullity'].paragraphs.slice(0,2).map(p)),
 s('theorem','State the finite-dimensional accounting identity','定理需要哪些条件？','只需输入空间有限维，不强求陪域有限维。',
  callout('Rank–nullity theorem',t`Let T:V→W be linear over F and let V be finite dimensional. Then $\dim V=\dim\ker T+\dim\operatorname{Im}T$. The two dimensions on the right are called nullity and rank.`),
  p('因为像由有限个输入基向量的输出生成，所以即使W很大，ImT仍然有限维。定理数的是线性方向，不是文件字节数、测量精度或概率信息量。')),
 s('basis-construction','Begin with the invisible directions','为什么先取核的一组基？','把所有不会影响输出的方向先单独记下。',
  p(t`取kerT的基(k₁,…,kₐ)，扩充为V的基(k₁,…,kₐ,v₁,…,vᵣ)。我们将证明T(v₁),…,T(vᵣ)恰好形成像的一组基，于是输入方向数a+r被拆成核方向a与像方向r。`),
  p('这些新增vⱼ不是一个唯一指定的名单；它们取决于扩充时的选择。但最后的数量只由核与像决定，这正是维数定理的内在性。')),
 s('proof','The remaining basis images form an image basis','去掉核以后，为什么既不漏输出也不重复？','分别证明生成与无关。',
  proof('Basis proof of rank–nullity',t`Let (k₁,…,kₐ) be a basis of kerT, extended by (v₁,…,vᵣ) to a basis of V.`,t`Show (T(v₁),…,T(vᵣ)) is a basis of ImT and conclude the identity.`,[
   {title:'Span all reachable outputs',body:t`Every input has the form $x=\sum\alpha_i k_i+\sum\beta_jv_j$. Since T(kᵢ)=0, $T(x)=\sum\beta_jT(v_j)$.`,why:'全部输出都由新增方向的像生成，核部分在输出中消失。'},
   {title:'Lift an output zero relation to the kernel',body:t`If $\sum c_jT(v_j)=0$, then $\sum c_jv_j\in\ker T$, so $\sum c_jv_j=\sum d_i k_i$.`,why:'输出出现抵消，意味着对应输入组合属于核。'},
   {title:'Use independence of the full input basis',body:t`Subtract to get $\sum c_jv_j-\sum d_i k_i=0$. Independence forces all coefficients to be zero, hence every cⱼ=0.`,why:'新增方向不能用核方向伪装，因此输出族没有冗余。'},
   {title:'Count the two bases',body:t`$\dim V=a+r$, $\dim\ker T=a$, and $\dim\operatorname{Im}T=r$, yielding the theorem.`,why:'现在每一份计数都有已验证的基，而不是只凭图像猜测。'}
  ],'Each input basis direction is accounted for by kernel size plus image size.')),
 s('worked','A three-input, two-output rule','从定义把两边都数出来','输出个数给上限，不自动给真实秩。',
  p(t`取T(x,y,z)=(x+y,y+z)。它覆盖R²，因为(a,b)可由(a,0,b)产生，所以rankT=2。核满足x=−y、z=−y，故kerT=span{(−1,1,−1)}，零度为1。于是3=1+2。`),
  p(t`若改成S(x,y,z)=(x+y,2x+2y)，虽然仍写两个输出分量，像却只有一维，核为x+y=0的二维平面，于是3=2+1。不能只数矩阵行数就宣布秩。`)),
 s('consequences','When do injectivity and surjectivity become equivalent?','同维有限空间里，两个承诺为何联动？','维数条件与线性条件缺一不可。',
  p(t`若dimV=dimW=n<∞，T单射意味着核维数0，于是秩n，像等于W；T满射意味着秩n，于是核维数0。故同维有限空间之间的线性映射，单射、满射、可逆等价。`),
  p(linearOpenings['la-rank-nullity'].paragraphs[2]),
  p('在无限维里，移位映射可以单射而不满射，或满射而不单射。若输入输出维数不同，有限维也不能把这些资格混为一谈。'))
],['有限维输入的方向数等于核的维数加像的维数。','证明通过扩充核的基，并验证其余基向量的像形成像的一组基。','同维有限空间上的线性映射才可由单射、满射任一条件推出可逆；核与像仍位于不同空间。'],['linear-systems','dimension-isomorphism','projection-decomposition'],20),

L('linear-systems','你找到了一组能满足记录的原始数据，就能说已经恢复真相了吗？如果系统存在看不见的变化，沿这些变化移动，结果仍然满足同一份记录。方程组的解，正是一份来源加上全部这种自由变化。',[73,74],[
 s('two-questions','Existence and uniqueness are separate questions','先问有没有，再问是不是唯一','像与核分别承担两项判断。',
  callout('Solution set of a linear system',t`For T:V→W linear and b∈W, the equation T(x)=b is consistent iff b∈ImT. If x₀ is one solution, then $\{x:T(x)=b\}=x_0+\ker T$.`),
  p('b不在像里时，解集为空；b在像里时，选择一份已知来源作为位置，核给出不改变输出的全部自由变化。解集不是核本身，除非b=0。')),
 s('worked','Describe every source of a two-number record','一个例子从特解写到全部解','参数要覆盖所有可能输入。',
  p(t`取T(x,y,z)=(x+y,y+z)，目标b=(2,5)。把中间分量y记为t，则x=2−t、z=5−t，所以全部解为`),
  m(t`(x,y,z)=(2,0,5)+t(-1,1,-1),\qquad t\in\mathbb R.`),
  p('第一项是一份特解，后面的方向是核的基。每个参数都给合法解；反过来，任何解的中间分量都可取作t，所以没有遗漏。')),
 s('proof','Prove both containments of the solution description','为什么一个特解加核就已经完整？','不仅生成一些解，还要收齐所有解。',
  proof('The full fibre is a translated kernel',t`Let T be linear and assume T(x₀)=b.`,t`Prove T⁻¹({b})=x₀+kerT.`,[
   {title:'Take an arbitrary solution',body:t`If T(x)=b, then T(x−x₀)=T(x)−T(x₀)=0. Hence x−x₀∈kerT and x=x₀+k for some k∈kerT.`,why:'每份可能解都必须与特解相差一份不可见变化。'},
   {title:'Check every proposed kernel shift',body:t`For any k∈kerT, T(x₀+k)=T(x₀)+T(k)=b+0=b.`,why:'核给出的全部候选都合法，证明反向包含。'}
  ],'A nonempty solution set is exactly a translate of the kernel.')),
 s('affine','A translated subspace need not be a subspace','非齐次解集为什么通常不能相加？','平移保留自由方向，却可能丢掉原点。',
  p('若b≠0，零输入不是解，因此解集不是子空间；两份解相加后输出为2b，也通常不再满足原方程。在上面的例子里，零和变化组成核，而总记录(2,5)确定一条不经过原点的仿射直线。'),
  p('差却始终有意义：任意两份解之差都在核里。非空解集的仿射维数等于核维数，正是尚未被记录固定的自由参数数目。')),
 s('dimension','Rank counts how many input choices are constrained','未知数多，不等于每项都自由','先检查一致，再数解的自由度。',
  p(t`对m×n矩阵A，若Ax=b有解，解的自由度为n−rankA。若A有独立列，则核为零，任意一致系统的解唯一；若rankA<n，实数或复数情形下一旦有解，就有无穷多解。`),
  p('是否有解还要检查b是否在列空间。即使核为零，某些b仍可能到不了；“至多一个解”与“每个目标恰有一个解”需要分别表达。')),
 s('row-operations','Elimination reorganises conditions rather than changing their meaning','消元为什么可以保留解集？','必须对整个方程的两侧做可逆操作。',
  p('交换两条方程、给一条方程乘非零系数、把另一条方程的倍数加过来，都可撤销，因此不会新增或删除解。矩阵形式是把Ax=b改成EAx=Eb，其中E可逆。'),
  p('只改变A却不相应改变b，一般会改变问题。消元负责重写约束；像、核与特解加核的结构，解释的是重写背后始终保留的本质。'))
],['一致性由b是否属于像决定，解的自由变化由核决定。','非空解集等于一个特解加核，通常是仿射集合而非子空间。','唯一解只保证在有解时唯一；可逆消元必须同时作用于方程两侧。'],['rank-nullity','matrix-representation','least-squares'],18),

L('isomorphism','同一首曲子可以写成乐谱，也可以编码成一串数字；但仅能一一对应还不够。线性同构要求你换一种表达以后，相加与缩放仍然完全对应，才能放心把一边的问题搬到另一边。',[74,77],[
 s('structure','A reversible correspondence must preserve the algebra','一一配对与保留线性结构不同','同构要求两种承诺同时成立。',
  callout('Linear isomorphism',t`An isomorphism T:V→W between F-vector spaces is a bijective linear map. Write V≅W if such a map exists. Its inverse T⁻¹:W→V is also linear.`),
  p('乐谱与声音的类比只提示“换表达”的动机；真实演奏包含复杂处理，本篇的正式对象是保持全部线性组合且可逆的数学对应。')),
 s('coordinates','Polynomial coefficients give an exact example','抽象对象怎样无损变成数字列？','选择基以后，系数可以精确重建对象。',
  p(t`定义Φ:P₂(R)→R³，Φ(a+bx+cx²)=(a,b,c)。每个多项式有唯一系数，所以Φ是双射；组合多项式时系数逐项组合，所以Φ线性。`),
  m(t`\Phi(\alpha p+q)=\alpha\Phi(p)+\Phi(q),\qquad\Phi^{-1}(a,b,c)=a+bx+cx^2.`),
  p('对象外形不同，但线性关系可以在两边互译。这个同构依赖选定的基；换一套多项式材料，对应的数字列也会改变。')),
 s('inverse','Why is the reverse translation automatically linear?','逆向恢复为什么也保留组合？','对输出的组合找一份唯一来源。',
  proof('The inverse of a linear bijection is linear',t`Let T:V→W be a linear bijection, S=T⁻¹.`,t`Prove S(ay+z)=aS(y)+S(z) for all y,z∈W, a∈F.`,[
   {title:'Use the unique sources',body:'Set u=S(y), v=S(z). Then T(u)=y and T(v)=z.',why:'满射提供来源，单射使这份来源唯一。'},
   {title:'Process the candidate combination',body:t`T(au+v)=aT(u)+T(v)=ay+z.`,why:'线性保证组合来源产生所需组合输出。'},
   {title:'Apply uniqueness of the inverse image',body:'Since S(ay+z) is the unique source of ay+z, it must equal au+v=aS(y)+S(z).',why:'不是猜测逆也线性，而是由反查唯一性强制得到。'}
  ],'Both directions of an isomorphism preserve the vector-space structure.')),
 s('bases','A basis is carried to a basis','哪些性质可以穿过同构？','生成与无关都不会丢失。',
  p(t`若B=(bⱼ)是V的基，任意w=T(v)都可写成ΣcⱼT(bⱼ)，所以T(B)生成W。若ΣcⱼT(bⱼ)=0，单射给Σcⱼbⱼ=0，进而全部系数为零，所以输出族无关。`),
  p('因此同构把子空间、线性关系与维数一同传过去。它还把零送到零，不可能把原点平移到一个非零位置。')),
 s('not-geometry','Preserving linear structure does not imply preserving length','拉伸为什么仍可以是同构？','长度与夹角需要额外要求。',
  p(t`T:R²→R²，T(x,y)=(2x,y)，有逆S(a,b)=(a/2,b)，所以是同构。但(1,0)的长度从1变成2，不能叫保距或正交变换。`),
  p('同构还要求两边使用同一数域。C作为实空间与R²同构；若把C当作复空间而不给R²指定复标量作用，就不能直接拿两者作复线性同构比较。')),
 s('composition','Compose translations and keep their reversibility','多次换表达仍是同一种关系','恒等、逆与复合构成一致的等价关系。',
  p('恒等映射说明V与自身同构；逆映射说明同构可以反向；若T:U→V、S:V→W都是同构，S∘T也线性且双射，所以U与W同构。'),
  p('有限维同一数域上，维数将完整决定这种线性结构是否能够互译。这个结论不是说两个空间的对象相同，而是说它们的线性组织方式相同。'))
],['同构是线性双射，逆映射也线性。','基、线性关系和维数由同构保留，长度与角度则未必。','具体坐标同构依赖基选择，并要求两边具有相同数域。'],['dimension-isomorphism','matrix-representation','change-basis'],17),

L('dimension-isomorphism','一份二次多项式和一根三维箭头，看起来毫无关系，却各由三个独立实数决定。有限维线性代数里，只要数域相同、独立方向数量相同，它们就能建立完整的线性翻译。',[75,78],[
 s('theorem','Dimension classifies finite linear structure','同维意味着哪一种相同？','相同的是线性结构，不是对象类型或几何度量。',
  callout('Finite-dimensional classification',t`Finite-dimensional vector spaces V,W over the same field F are isomorphic iff dimV=dimW. In particular, any n-dimensional F-vector space is isomorphic to Fⁿ after a basis is chosen.`),
  p('必须同时保留“有限维”“同一数域”和“线性同构”。一般集合的一一对应不负责保留线性结构，具体的内积也不由维数自动确定。')),
 s('construction','Match one basis with another','怎样亲手构造这份翻译？','把材料一一配对，再保持系数。',
  p(t`取V的基(v₁,…,vₙ)和W的基(w₁,…,wₙ)，规定T(vⱼ)=wⱼ。对任意x=Σcⱼvⱼ，定义T(x)=Σcⱼwⱼ。唯一的坐标配方让规则可靠。`),
  m(t`\sum c_jv_j\longmapsto\sum c_jw_j.`),
  p('这份构造不仅说明“存在某个神秘同构”，还说明如何编码和解码：读出原基坐标，再用同一份坐标在另一组基里重建。')),
 s('proof','Prove necessity and sufficiency','同构与同维怎样互相推出？','一边追踪基，一边直接构造。',
  proof('Isomorphism iff equal finite dimension','Let V,W be finite-dimensional over the same field.','Prove the classification theorem.',[
   {title:'Carry a basis through an isomorphism',body:'If T is an isomorphism, the image of a basis of V is a basis of W: surjectivity gives spanning and injectivity transfers zero relations back to V. The two bases have the same length.',why:'由同构推出同维，不能仅凭双射时元素一样多。'},
   {title:'Construct a map from equal-length bases',body:'If dimV=dimW=n, match their bases as above. The linear extension theorem gives one linear map T.',why:'基的去向决定整条规则，保证存在且线性。'},
   {title:'Verify bijectivity',body:'Every W-basis coefficient tuple has a source with the same tuple in V. If the output is zero, W-basis independence forces every input coefficient to be zero. Thus T is surjective and injective.',why:'分别落实可达性与可区分性，而不把它们混成一个结论。'}
  ],'Equal finite dimension is exactly the condition for linear equivalence over a fixed field.')),
 s('worked','A matrix can be a vector with four coordinates','用不同外形识别同一线性空间','坐标排列顺序需要固定。',
  p(t`M₂,₂(R)中的矩阵A有四个自由条目，可以对应到R⁴中的(a₁₁,a₁₂,a₂₁,a₂₂)。这个逐条目记录是线性双射，所以M₂,₂(R)与R⁴同构，也与P₃(R)同构。`),
  p('它并不把矩阵乘法变成R⁴的某种天然逐项乘法。同构在本篇只要求保留向量加法与标量乘法，不能把额外运算一并默认为已保留。')),
 s('choice','Many translations are possible','同构存在，为什么通常不唯一？','选不同基就会给出不同的配对规则。',
  p('把R²第一基向量送到(1,0)或(2,0)，都可能参与构造一个同构。两条规则保留同样的线性结构，却不产生相同输出。维数提供存在标准，没有指定唯一的自然翻译。'),
  p('零空间与零空间之间只有唯一映射，它同时是线性双射。维数为0的边界与定理一致，不必额外排除。')),
 s('limits','Equal cardinality is weaker than linear equivalence','为什么不能只数集合元素？','连续无限多个对象仍可能拥有不同自由度。',
  p('R与R²作为集合可以有一一对应，但作为实向量空间维数为1与2，不可能线性同构。集合配对可以任意打乱加法关系；线性同构受到结构的严格限制。'),
  p('同理，dim_R C=2与dim_C C=1并不矛盾，因为比较采用了不同标量域。判断之前先固定哪一种系数允许参与组合。'))
],['同一数域上的有限维空间同构，当且仅当维数相等。','构造通过匹配基并保留坐标实现，通常不唯一。','线性同构不自动保留额外乘法、长度，也不能由集合等势替代。'],['matrix-space','matrix-representation','similarity'],17)
];
