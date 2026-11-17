import {p,m,callout,proof,table,section as s} from './lesson-types';
import {linearLesson as L} from './mth107-authoring';
const t=String.raw;
export const linearJordanLessons=[
L('jordan-chain','有些方向不能独立行动，却能排成一条明确的传递链：扣掉共同倍率后，第三层送到第二层，第二层送到第一层，第一层归零。Jordan链把“缺少独立特征方向”改写成一种可追踪的耦合结构。',[179,182],[
 s('definition','Each shifted step moves down exactly one level','链头是普通特征向量','顺序决定矩阵里1的位置。',
  callout('Jordan chain',t`For S=T−λI, a Jordan chain of length k is an ordered list (v₁,…,vₖ) with v₁≠0, Sv₁=0 and Svⱼ=vⱼ₋₁ for j≥2. Thus Tvⱼ=λvⱼ+vⱼ₋₁, with v₀=0.`),
  p('本站把最先归零的链头放最前面，最高层放最后。反向排列会改变矩阵中1在上对角还是下对角的位置，不能一边倒序一边保留原矩阵。')),
 s('from-top','A highest-order vector generates the whole chain','可以从最后一层往下制造','最小阶保证头部非零。',
  m(t`S^kv=0,\ S^{k-1}v\ne0\quad\Longrightarrow\quad(v_1,\ldots,v_k)=(S^{k-1}v,S^{k-2}v,\ldots,v).`),
  p('不是任选k个不同广义向量就构成链。它们还必须严格满足每次作用接到前一项的方程；这份相容性比“各自最终都消失”更强。')),
 s('independence','A genuine chain has no repeated linear information','为什么一条链可以放进基？','逐次施幂从最高层开始读系数。',
  proof('Vectors in a Jordan chain are independent','Sv₁=0, Svⱼ=vⱼ₋₁ and v₁≠0.', 'Show v₁,…,vₖ are linearly independent.',[
   {title:'Apply the highest useful power',body:'From Σaⱼvⱼ=0, apply Sᵏ⁻¹. All terms vanish except aₖv₁, so aₖ=0.',why:'最高层比其余项多存活一步，能被单独隔离。'},
   {title:'Repeat downward',body:'Remove that term and apply Sᵏ⁻² to get aₖ₋₁=0. Continue until a₁=0.',why:'同一论证逐层排除全部系数。'}
  ],'Each level supplies an independent direction, although the levels are dynamically coupled.')),
 s('worked','A normalised polynomial ladder gives a concrete chain','求导模型里为什么要调整系数？','满足前一项系数恰好为1。',
  p(t`在P₂(R)上，D的链可取(1,x,x²/2)，因为D(1)=0、D(x)=1、D(x²/2)=x。若直接用(1,x,x²)，最后一步得到2x，不满足本站链关系中的单位系数。`),
  p('这不表示原来的多项式基无效，而是调整尺度后，耦合系数可以标准化为1。Jordan基是有特别作用关系的一组基。')),
 s('invariance','A chain span is an invariant coupled component','独立向量不等于独立演化','每个输出仍落在整条链内。',
  p('由Tvⱼ=λvⱼ+vⱼ₋₁可知链的span不变，前j层的span也不变。但单独取高层vⱼ的直线一般不保持不变，因为输出多出前一层。这正是Jordan块不能当作若干独立一维倍率的原因。')),
 s('multiple','Different chains must also be independent of one another','各链内部无关不保证整体无关','选链要覆盖且不能重复。',
  p('从同一顶层v与2v各造一条链，每条都内部独立，拼起来却重复。求完整Jordan基时，不仅要寻找高层向量，还要检查各链合起来生成每个广义特征空间；核维数会给出所需链数与长度。'))
],['链由移位算子逐层传递，链头必须非零。','一条链的所有层自动无关，链span保持不变。','多条链的整体独立与覆盖仍需检查，不能重复选同一份方向。'],['jordan-block','jordan-existence','jordan-computation'],15),

L('jordan-block','对角矩阵只记录各方向自己的倍率；Jordan块多出的一排1，记录上一层怎样收到下一层的贡献。看懂这排1，就能看懂为什么相同特征值的系统，重复作用后仍可能截然不同。',[179,182],[
 s('definition','The matrix records one ordered chain','列仍是各基向量的去向','上对角的1来自前一层。',
  callout('Jordan block',t`The k×k Jordan block $J_k(\lambda)=\lambda I+N$ has λ on its diagonal, 1 on its superdiagonal, and zero elsewhere. In the chain basis (v₁,…,vₖ), column j records Tvⱼ=λvⱼ+vⱼ₋₁.`),
  m(t`J_3(\lambda)=\begin{pmatrix}\lambda&1&0\\0&\lambda&1\\0&0&\lambda\end{pmatrix}.`)),
 s('kernel','One block has one ordinary direction and k generalised layers','块大小与特征空间维数不同','直接看移位矩阵如何推坐标。',
  p('N把e₁送到0、e₂送到e₁、…、eₖ送到eₖ₋₁。因此Nᵏ=0而Nᵏ⁻¹≠0，kerN只有span{e₁}，kerNʲ维数为min(j,k)。'),
  p('所以块的代数重数是k，几何重数是1，广义特征空间是整个块空间。k=1时没有耦合，正好退化为普通对角项。')),
 s('polynomials','The block fixes characteristic and minimal powers','同一因子为什么有时重复很多次？','总维数与最长作用层数在单块中一致。',
  proof('Polynomials of one Jordan block',t`J=Jₖ(λ) on a k-dimensional space.`, 'Find χJ and μJ.',[
   {title:'Use the triangular diagonal',body:'The characteristic polynomial is χJ(t)=(t−λ)ᵏ.',why:'三角行列式只需乘对角元。'},
   {title:'Use the exact nilpotent index',body:'J−λI=N has index k, so (t−λ)ᵏ annihilates J but a lower power does not. The minimal polynomial divides that power and must therefore equal it.',why:'所有首一因子均是(t−λ)的幂，最短指数由链顶存活次数决定。'}
  ],'For one block, both polynomials are (t−λ)ᵏ.')),
 s('iteration','Repeated action creates polynomial growth factors','为什么单看倍率可能漏掉风险？','这里讨论精确数学迭代。',
  m(t`J_k(\lambda)^m=\sum_{j=0}^{\min(m,k-1)}\binom mj\lambda^{m-j}N^j\quad(m\ge0).`),
  p('这是λI与N交换后的有限二项式展开，指数均非负，常数幂按多项式约定取1。λ=0时直接是Nᵐ，有限次归零。J₂(1)ᵐ=[[1,m],[0,1]]，只有倍率1却可能线性增长；当实或复|λ|<1时，固定次数的多项式因子仍被指数衰减压过，幂最终趋零。')),
 s('many','Separate blocks share a multiplier without sharing a chain','总大小、块数与最大大小各管一件事','把三个数字并排记。',
  table(['For a fixed λ','Jordan meaning'],[['Algebraic multiplicity','Sum of block sizes'],['Geometric multiplicity','Number of blocks'],['Exponent in μT','Largest block size']]),
  p('多个块的特征多项式相乘，最小多项式取各块关系的最小公倍式。因此最长块控制相应因子指数，不能把所有块长度相加当作μ中的指数。')),
 s('boundaries','Jordan form records algebraic structure, not a physical geometry','相似变换一般不保长度','标准形不能替代数值误差分析。',
  p('Jordan基通常不正交，坐标翻译P可能把小误差放大。精确相似分类与浮点数值计算是不同任务；近乎重合的特征值或微小扰动，可能改变精确块结构。理解块的作用后，实际软件通常还需更稳定的分解方式。'))
],['一个Jordan块就是一条链的矩阵，共同倍率外加逐层耦合。','块大小决定核增长；多块时块数、总大小、最大大小分别对应不同不变量。','相同倍率下仍可有不同迭代增长，Jordan基不自动保几何或数值稳定。'],['jordan-computation','minimal-polynomial','jordan-existence'],17),

L('jordan-existence','普通特征向量不够用时，能不能总用有限条链把缺口填满？在特征多项式分裂的有限维世界里，答案是可以。难点不是造出一条链，而是证明剩下的方向也能拆成互不重复的链。',[179,187],[
 s('statement','A split spectrum admits a complete chain basis','明确数域与有限维条件','实数情形不能无条件照搬。',
  callout('Jordan normal form',t`If χT splits over F and V is finite dimensional, there is a basis consisting of Jordan chains. Its matrix is a direct sum of Jordan blocks. The multiset of blocks is unique up to block ordering; the Jordan basis need not be unique.`),
  p('先用广义特征空间分解把不同λ分开，每块内T=λI+N、N幂零。因此存在性的核心变成：每个有限维幂零算子都能找到完整链基。')),
 s('strategy','Split off a longest chain with an invariant complement','任意补空间不够用','补空间也必须在N作用下保持。',
  p('最长链本身无关且不变，但随便补成一组基，剩下方向可能仍向链里泄漏。下面构造一个与N交换的投影P，让kerP成为所需的不变补空间；再对更小空间归纳。'),
  p('这是一份抽象存在证明，适合解释“为什么总有”；具体计算仍以核与链的选择更直接。')),
 s('nilpotent-proof','Construct a commuting projection onto a longest chain','完整落实不变补空间','使用基延伸来选择一个线性读数。',
  proof('Every finite-dimensional nilpotent operator has a chain basis','N is nilpotent on nonzero finite-dimensional V; use induction on dimV.', 'Split a longest chain and apply induction to its invariant complement.',[
   {title:'Choose a longest chain',body:'Let k be the least positive integer with Nᵏ=0. Choose w with Nᵏ⁻¹w≠0 and put bᵢ=Nᵏ⁻ⁱw for i=1,…,k. The chain is independent; let C be its span.',why:'最小指数给出非零链头，链独立性已在前篇证明。'},
   {title:'Choose a coordinate functional',body:'Extend (b₁,…,bₖ) to a basis and define a linear f:V→F with f(b₁)=1, f(bᵢ)=0 for i>1 and f=0 on the added basis vectors.',why:'基上可自由指定标量输出并唯一线性延伸。'},
   {title:'Build a projection fixing the chain',body:t`Define $P(v)=\sum_{i=1}^k f(N^{i-1}v)b_i$. For every j, only i=j survives on bⱼ, so P(bⱼ)=bⱼ. Thus ImP=C and P²=P.`,why:'这份读数逐层匹配链的系数，不是随便挑一个补空间。'},
   {title:'Verify commutation',body:t`$PNv=\sum_{i=1}^{k-1}f(N^iv)b_i=NPv$, since Nᵏ=0 and Nbᵢ=bᵢ₋₁.`,why:'最高次项为零，两个求和只相差一次索引移动。'},
   {title:'Obtain an invariant complement',body:'V=C⊕kerP by the projection decomposition. If v∈kerP, then P(Nv)=N(Pv)=0, so kerP is N-invariant.',why:'交换性阻止剩余方向向已分出的链泄漏。'},
   {title:'Finish by induction',body:'If kerP={0}, the chain is already a basis. Otherwise N restricted to kerP is nilpotent on a smaller-dimensional space, so induction gives a chain basis there. Attach the basis of C.',why:'两份不变空间直和，链的并仍无关且覆盖V；零维归纳终点用空基。'}
  ],'The nilpotent space splits into a direct sum of chain spans.')),
 s('whole','Apply the chain construction to every multiplier component','从幂零结论回到原算子','各部分已由主分解隔离。',
  p('在每个Gλ上对Nλ=T−λI使用刚证明的链基，再把各空间的基拼起来。对这些链，T的矩阵分别为Jk(λ)，不同Gλ之间没有交叉块，故得到完整Jordan形。'),
  p('这个证明不要求内积，不使用长度归一化；链系数的标准化来自线性代数，因此只要特征多项式分裂，就不必限定数域为C。')),
 s('uniqueness','Kernel dimensions determine the blocks uniquely','唯一的是块名单，不是选向量的方式','每条链对核的贡献可直接计数。',
  m(t`d_j=\dim\ker(T-\lambda I)^j,\quad d_0=0,\qquad d_j-d_{j-1}=\#\{\lambda\text{-blocks of size at least }j\}.`),
  p('单个λ块长度r对第j个核贡献min(j,r)；其他倍率块的移位可逆，不贡献核。因此连续差值逐个给出长块数量，再相减得到恰好各长度的块数，唯一确定全部块。')),
 s('boundaries','A missing field root blocks the one-dimensional chain picture','不是任何实矩阵都有实Jordan形','数值矩阵还需另外谨慎。',
  p('实90度旋转的t²+1不分裂，不能用实标量Jordan块表示；复化后才有i与−i两块。实数上可以使用不同形式的实标准形，但那不是这里同一套标量块。重复块可换顺序、链可换选择，不改变其多重集合。'))
],['分裂条件与有限维保证存在完整Jordan链基。','存在证明的关键是为最长链构造一个不变补空间。','核维数增长唯一确定块的多重集合；基与块顺序仍可不同。'],['jordan-computation','primary-decomposition','algebraically-closed'],24),

L('jordan-computation','只知道一种倍率出现了三次，还不知道它是一条三层链，还是两层加一层。多做一次移位作用，观察又有多少方向进入核，就能把隐藏的链长度逐层读出来。',[188,193],[
 s('route','Count first, then choose chains, then verify the basis','把结构判断与实际向量选择分开','全过程必须用精确一致的链关系。',
  callout('Jordan reconstruction route',t`Assuming $\chi_A$ splits: find each eigenvalue and its algebraic multiplicity; compute $d_j=\dim\ker((A-\lambda I)^j)$ until stabilisation; infer block sizes; choose compatible chain vectors; assemble invertible P; verify $AP=PJ$.`),
  p('先由核维数确定需要什么链，再选向量实现它。不能只看到几个广义特征向量就随便排列成P；最后的AP=PJ是对整组链的明确核对。')),
 s('counts','Kernel increments count chains that still reach that level','差值为什么不是另一份口诀？','逐块看min(j,r)的增长。',
  proof('Kernel growth determines exact block counts','A has a Jordan form; fix λ, set d₀=0 and dⱼ=dimker(A−λI)ʲ.', 'Derive counts of blocks of each size.',[
   {title:'Measure a single block',body:'A λ-block of size r contributes min(j,r) to dⱼ; all other-eigenvalue blocks contribute zero because their shifted matrices are invertible.',why:'每次幂只能从链头多吞掉一层，吞完整块后不再增加。'},
   {title:'Take the first difference',body:'dⱼ−dⱼ₋₁ counts exactly the λ-blocks with r≥j.',why:'只有仍有第j层的链在这一步新增一个方向。'},
   {title:'Subtract the next difference',body:t`The number of blocks of size exactly j is $2d_j-d_{j-1}-d_{j+1}$.`,why:'至少j层减去至少j+1层，留下恰好j层。'}
  ],'The nonnegative nonincreasing first differences reconstruct all block sizes.')),
 s('worked','A four-dimensional example with genuine coupling','先确定块，再计算链','两种倍率，只有一处二层耦合。',
  m(t`A=\begin{pmatrix}2&1&1&0\\0&2&0&0\\0&0&2&0\\0&0&0&3\end{pmatrix},\qquad\chi_A(t)=(t-2)^3(t-3).`),
  table(['λ','d₁','d₂','d₃','Block sizes'],[['2','2','3','3','2 and 1'],['3','1','1','1','1']]),
  p('对λ=2，第一次有两条链头，第二次只有一条链再多一层，所以块为2+1；对λ=3是一条一层链。最小多项式因此为(t−2)²(t−3)。')),
 s('choose','Build chains without repeating their head directions','核维数给目标，方程给向量','检查每一步的去向。',
  p('对λ=2，取二层链b₁=e₁、b₂=e₂，因为(A−2I)e₂=e₁。再取单层b₃=e₃−e₂，因为(A−2I)(e₃−e₂)=0，且它不在已有链span中。对λ=3取b₄=e₄。'),
  m(t`P=(b_1\ b_2\ b_3\ b_4)=\begin{pmatrix}1&0&0&0\\0&1&-1&0\\0&0&1&0\\0&0&0&1\end{pmatrix}.`),
  p('detP=1，故四个方向确实组成基。若把第三列再取e₁，只会重复同一头部，无法覆盖原空间。')),
 s('verify','Check the final intertwining identity','不必先求P⁻¹才能检查','逐列比较更直接。',
  m(t`J=\begin{pmatrix}2&1&0&0\\0&2&0&0\\0&0&2&0\\0&0&0&3\end{pmatrix},\qquad AP=PJ.`),
  p('四列分别核对Ab₁=2b₁，Ab₂=b₁+2b₂，Ab₃=2b₃，Ab₄=3b₄。结合P可逆，就得到P⁻¹AP=J。验证覆盖了链方向、系数和排列，远比只比特征多项式充分。')),
 s('ambiguity','Too few invariants can leave several possible block lists','何时必须继续算更高次核？','停止条件是稳定，不是凭经验。',
  p('aλ=4、gλ=2时，(3,1)与(2,2)都可能；前者d₂=3，后者d₂=4，多算一次就能区分。某个λ的核稳定到aλ后应停止；在全空间中稳定值是dimGλ，不一定是总维数。'),
  p('浮点数据里“接近零”如何判秩会影响精确块判断。本文展示精确代数方法；带噪声数据不应未经误差分析就硬套整数链结构。'))
],['先由核增长确定块数和长度，再选相容链。','第一差统计至少该长度的块，第二差给恰好该长度的块。','最后必须检查P可逆与AP=PJ；相同特征值或重数都不够。'],['jordan-existence','minimal-polynomial','algebraic-geometric'],20)
];
linearJordanLessons.find(l=>l.id==='la-jordan-existence')!.sourceRefs.push('Existence-proof perspective also follows the alternative invariant-complement construction in Appendix A.5.2, printed pp.212–213; the explicit commuting-projection formula and expanded steps are teaching elaborations.');
