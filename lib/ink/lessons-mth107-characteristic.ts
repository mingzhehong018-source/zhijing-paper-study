import {p,m,callout,proof,table,section as s} from './lesson-types';
import {linearLesson as L} from './mth107-authoring';
const t=String.raw;
export const linearCharacteristicLessons=[
L('determinant','一张平面图被拉伸、翻转或压成一条线，发生的事情不同。实数行列式记录有向面积的缩放；其中最关键的零值，告诉你某个方向已经被压掉，变换再也不能完整恢复。',[167,168],[
 s('tool','A prerequisite tool for the characteristic polynomial','行列式在这里作为前置工具','明确公式与资格。',
  callout('Determinant',t`For an n×n matrix A over a field, $\det A=\sum_{\sigma\in S_n}\operatorname{sgn}(\sigma)\prod_{i=1}^n A_{i,\sigma(i)}$. It satisfies det(AB)=detA·detB and detI=1. In particular, detA≠0 iff A is invertible.`),
  p('讲义在这里使用已知行列式来定义特征多项式。本篇补足后续需要的含义、运算与奇异判别，不假装用几条口诀替代完整的行列式理论。')),
 s('example','Signed area differs from ordinary size','绝对值是面积倍率，符号是朝向','二维原型帮助读数。',
  m(t`\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc,\quad\det\begin{pmatrix}2&0\\0&3\end{pmatrix}=6,\quad\det\begin{pmatrix}1&0\\0&-1\end{pmatrix}=-1.`),
  p('第一个变换把单位面积变为6倍，反射的有向倍率为−1而普通面积不变。行列式为1不表示长度与角度都不变：剪切[[1,1],[0,1]]保面积，却改变许多长度。')),
 s('operations','Track how elementary row operations change the value','运算不是都能随意保行列式','用规则核对计算。',
  table(['Row operation','Effect on determinant'],[['Swap two rows','Changes sign'],['Multiply one row by c','Multiplies determinant by c'],['Add c times another row to a row','Leaves determinant unchanged']]),
  p('三角矩阵的行列式为对角元乘积；可通过消元追踪倍率。复数或一般数域上仍能用代数公式，但“有向体积”主要是实几何动机，不能替代一般定义。')),
 s('singular','Why zero determinant detects lost directions','零与非零比具体数值更关键','用可逆行变换连接到秩。',
  proof('Determinant criterion for invertibility','A is a square matrix over a field; use the elementary row-operation rules.', 'Show detA=0 iff A is singular.',[
   {title:'Reduce using invertible elementary operations',body:'Gaussian elimination carries A to a row echelon form. Each operation changes det only by a nonzero multiplier or a sign.',why:'消元中的除数非零，所以零与非零的资格保持。'},
   {title:'Separate full rank from deficient rank',body:'If rankA=n, the resulting triangular matrix has all nonzero pivots and nonzero determinant. If rankA<n, echelon form has a zero row and zero determinant.',why:'方阵满秩等价于可逆，零行使每个排列乘积为零。'}
  ],'The determinant vanishes precisely when a nonzero input direction is lost.')),
 s('blocks','Block triangular structure lets factors separate','特征理论需要的另一份工具','不变子空间将产生这种形状。',
  m(t`\det\begin{pmatrix}B&C\\0&D\end{pmatrix}=\det B\,\det D,\qquad\det(P^{-1}AP)=\det A.`),
  p('第一式来自排列公式：左下零块限制了能留下的项。第二式用乘法性与detP⁻¹·detP=1。它们保证算子在换基后具有同一特征多项式，并让不变部件的特征因子相乘。')),
 s('limits','A single number does not describe the whole transformation','行列式不是信息总表','从工具进入特征多项式。',
  p('I₂与[[1,1],[0,1]]行列式都为1，却有不同特征空间与迭代行为。奇异矩阵的秩可以是0、1或更高，det=0不能告诉你究竟丢掉多少维。接下来把λI−A的行列式随λ变化全部记录，得到更丰富的多项式。'))
],['行列式是方阵标量工具，非零等价于可逆。','实数下其绝对值记录体积倍率，符号记录朝向。','乘法、相似不变与块三角规则支撑特征多项式，但单个值不能刻画全部结构。'],['characteristic-polynomial','invertible-matrix','algebraic-geometric'],15),

L('characteristic-polynomial','把变换T与“统一放大λ倍”相减，什么时候会丢掉一个方向？恰好是某个非零方向原本就按λ行动。特征多项式把所有这样的倍率收进同一份代数记录。',[167,171],[
 s('definition','Record where the shifted map becomes singular','本站使用det(tI−A)约定','符号顺序固定后全篇一致。',
  callout('Characteristic polynomial',t`For an n×n matrix A, define $\chi_A(t)=\det(tI-A)$. It is monic of degree n. For T on an n-dimensional space, χT is the characteristic polynomial of any matrix of T in a basis.`),
  p('t是形式变量，不是某个已选特征值。另一些教材用det(A−tI)，与本站相差(−1)ⁿ；根相同，但不能在展开与Cayley–Hamilton公式里混用系数符号。')),
 s('root','A root is exactly a nontrivial shifted kernel','根为何对应特征向量？','把行列式、可逆性与核连接。',
  proof('Eigenvalues are roots of the characteristic polynomial','A is an n×n matrix and λ belongs to its scalar field.', 'Show χA(λ)=0 iff λ is an eigenvalue.',[
   {title:'Translate a zero determinant',body:'χA(λ)=det(λI−A)=0 iff λI−A is singular.',why:'使用方阵行列式判别。'},
   {title:'Translate singularity into a nonzero kernel vector',body:'In finite dimension this is equivalent to (λI−A)v=0 for some v≠0, equivalently Av=λv.',why:'方阵不单射正好给出非零特征方向。'}
  ],'The polynomial roots in the chosen field are precisely the eigenvalues.')),
 s('basis','Changing coordinates leaves the polynomial unchanged','同一个算子不应因换基改倍率','完整核对相似关系。',
  m(t`B=P^{-1}AP\quad\Longrightarrow\quad tI-B=P^{-1}(tI-A)P\quad\Longrightarrow\quad\chi_B(t)=\chi_A(t).`),
  p('因此χT定义良好。它是相似不变量，但反向不成立：相同特征多项式不保证相似，普通特征空间和链长还可能不同。')),
 s('worked','A repeated root need not supply repeated independent directions','三角矩阵先读对角元','再解核才能知道方向。',
  m(t`A=\begin{pmatrix}2&1&0\\0&2&0\\0&0&3\end{pmatrix},\qquad\chi_A(t)=(t-2)^2(t-3).`),
  p('三角行列式直接给出根2、3及其重数；但E₂只有span{e₁}，不是二维。多项式告诉你总量分配，不能替代求特征空间。')),
 s('coefficients','Degree, trace and determinant provide quick checks','几个系数有直接含义','它们帮助发现展开符号错误。',
  m(t`\chi_A(t)=t^n-(\operatorname{tr}A)t^{n-1}+\cdots+(-1)^n\det A.`),
  p('若在原域分裂，所有根连同代数重数相加为迹，相乘为行列式。若不分裂，形式系数关系仍成立，只是不能假装根已经属于原域。')),
 s('splitting','A polynomial may have fewer visible roots in the original field','实数根与复数根不能混为一谈','分裂是结构定理真正需要的条件。',
  p('实90度旋转的χ=t²+1，没有实根，在C中才分裂为(t−i)(t+i)。一般有限维复算子必有复特征值；零维空间χ=1没有根，也没有特征向量。不要遗漏非零维度条件。'))
],['χA(t)=det(tI−A)首一且次数为维数。','χA(λ)=0等价于移位核非零，根取决于所用数域。','特征多项式在相似下不变，但相同多项式并不足以刻画相似类型。'],['algebraic-geometric','cayley-hamilton','primary-decomposition'],16),

L('algebraic-geometric','名单里同一个倍率写了两次，真的意味着系统有两条独立方向按它行动吗？代数重数统计根在多项式里占了多少份，几何重数统计你实际上能取出多少普通特征方向。',[170,172],[
 s('definitions','Count polynomial slots and independent directions separately','两个数字回答不同问题','先固定一个实际特征值。',
  callout('Algebraic and geometric multiplicity',t`For an eigenvalue λ, its algebraic multiplicity aλ is the exponent of (t−λ) in χT. Its geometric multiplicity is $g_\lambda=\dim\ker(T-\lambda I)$. Always $1\le g_\lambda\le a_\lambda$.`),
  p('几何重数不是你随便列出来的特征向量个数，而是整个Eλ的维数。把同一方向放大写成无穷多个向量，并不会增加一个独立方向。')),
 s('worked','The same repeated root can have different geometry','用最小的一对矩阵比较','同样的特征多项式，不同的答案。',
  table(['Matrix','a₁','g₁','Diagonalisable?'],[['I₂','2','2','Yes'],['[[1,1],[0,1]]','2','1','No']]),
  p('I₂任意方向都按1不动；剪切只有横轴方向纯粹按1行动。另一个方向属于广义层，不能靠重复记录横轴来补足。')),
 s('bound','Why can the eigenspace not exceed the root multiplicity?','把Eλ的基放到矩阵最前面','不需要先假设Jordan形。',
  proof('Geometric multiplicity is at most algebraic multiplicity','Let dimEλ=g≥1 in an n-dimensional space.', 'Show (t−λ)ᵍ divides χT.',[
   {title:'Extend an eigenspace basis',body:t`Begin a basis with g vectors of Eλ. The operator matrix has form $\begin{pmatrix}\lambda I_g&C\\0&B\end{pmatrix}$.`,why:'前g个基方向分别只乘λ，不向外泄漏。'},
   {title:'Factor the block determinant',body:t`$\chi_T(t)=(t-\lambda)^g\det(tI-B)$. Hence aλ≥g.`,why:'块上三角行列式把对应因子完整取出。'}
  ],'At least one polynomial slot is needed for each independent eigen-direction.')),
 s('generalised','The missing ordinary directions remain inside the generalised part','为什么代数重数等于广义空间维数？','此处使用已经证明的分裂分解。',
  p('若χT在原域分裂，V是各Gλ的直和。在Gλ上T=λI+N且N幂零，因此这个限制只有λ一种可能特征值；其特征多项式又是χT的分裂因子，只能为(t−λ)^dimGλ。各块相乘后得到aλ=dimGλ。'),
  p('所以aλ−gλ表示普通方向数量的缺口，而非完全不存在的维度。Jordan链会把这些额外层组织起来。')),
 s('criterion','Diagonalisation requires no missing ordinary dimensions','分裂与重数条件都要满足','不是只查每个已看到的实根。',
  p('有限维下，T可对角化当且仅当χT在原域分裂，并且对每个根都有gλ=aλ。因为Σaλ=n，而不同Eλ之和为直和，等号让它们覆盖全空间。'),
  p('若只在R上检查所有实特征值的重数，却忽略了不可约二次因子，就可能错误判断实对角化。必须先确认根覆盖整份多项式。')),
 s('chains','Two multiplicities are still not a full classification','知道缺口大小还不知道怎样耦合','更细的信息来自核增长。',
  p('同一λ上尺寸(3,1)与(2,2)的两组Jordan块都有aλ=4、gλ=2，最长链却不同。因此代数与几何重数都相同，仍可能不相似；要再看(T−λI)各次幂的核维数或最小多项式。'))
],['代数重数统计多项式因子，几何重数统计普通特征空间维数。','总有1≤gλ≤aλ；分裂时aλ=dimGλ。','对角化需分裂且每个根都满足gλ=aλ，链的细节还需更多信息。'],['minimal-polynomial','diagonal-criterion','jordan-computation'],17)
];
