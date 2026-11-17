import type {Knowledge} from './content';
import {linearOpenings} from './mth107-openings';
type Entry={id:string;title:string;zh:string;pages:[number,number];description:string;definition:string;prerequisites:string[];kind:Knowledge['kind'];extension:boolean};
type Group={id:string;title:string;zh:string;entries:Entry[]};
type Chapter={id:string;title:string;zh:string;pages:[number,number];summary:string;groups:Group[]};
const e=(id:string,title:string,zh:string,page:number,description:string,definition:string,prerequisites:string[]=[],kind:Knowledge['kind']='concept',end=page,extension=false):Entry=>({id,title,zh,pages:[page,end],description,definition,prerequisites,kind,extension});
const g=(id:string,title:string,zh:string,...entries:Entry[]):Group=>({id,title,zh,entries});
const t=String.raw;
export const linearChapters:Chapter[]=[
{id:'foundations',title:'Sets & functions',zh:'集合与函数',pages:[1,16],summary:'把对象、规则与输入输出范围说清楚，为向量空间与线性映射建立语言。',groups:[
g('sets','Sets & operations','集合语言',
e('sets','Sets and membership','集合与成员',2,'集合只记录哪些对象属于它；成员关系与集合包含不是同一层判断。',t`For a set A, $x\in A$ means x is an element; $A\subseteq B$ means every element of A lies in B.`),
e('set-operations','Unions and intersections','并、交与差',3,'并保留至少满足一边的对象，交要求同一个对象同时满足条件，差集保留左侧范围。',t`$A\cup B=\{x:x\in A\text{ or }x\in B\}$; $A\cap B=\{x:x\in A\text{ and }x\in B\}$; $A\setminus B=\{x\in A:x\notin B\}$.`,['sets']),
e('families','Indexed families','指标族与有序族',4,'指标保存每个位置的对象，允许不同位置放同一个值。基采用有序族，不能直接当成无序集合。',t`A family $(x_i)_{i\in I}$ assigns an object to each index; distinct indices may carry equal objects.`,['sets']),
e('cartesian','Cartesian products','笛卡尔积',5,'一个输入可以是多个有序分量；分量位置也属于信息。',t`$A\times B=\{(a,b):a\in A,\ b\in B\}$. Equality of ordered pairs is componentwise.`,['sets']),
e('quantifiers','Quantifiers and proof language','量词与证明语言',6,'每个目标各有来源，与存在一个来源适合全部目标，量词顺序不同。后面生成与唯一性都要读准这份承诺。',t`$\forall x\in A\ \exists y\in B:P(x,y)$ allows y to depend on x. It does not in general imply $\exists y\in B\ \forall x\in A:P(x,y)$.`,['sets'])
),
g('maps','Maps and information','映射与可逆性',
e('functions','Functions and their ranges','函数、域与陪域',7,'同一公式换输入域或陪域，单射满射性质可能改变；先交代规则的完整范围。',t`A function $f:A\to B$ assigns exactly one $f(a)\in B$ to every $a\in A$.`,['cartesian']),
e('image-preimage','Image and preimage','像与原像',8,'像收集实际输出；原像把一个输出条件拉回所有合格输入，不要求存在逆函数。',t`$f(S)=\{f(s):s\in S\}$ and $f^{-1}(C)=\{a\in A:f(a)\in C\}$.`,['functions']),
e('injectivity','Injectivity','单射',9,'不同输入不会被合并；同一输出能识别来源至多一个。线性情形会由Kernel刻画。',t`f is injective if $f(a)=f(b)\Rightarrow a=b$ for all $a,b\in A$.`,['functions']),
e('surjectivity','Surjectivity','满射',10,'每个声明的目标都能实际到达，答案可以不唯一。',t`f is surjective if $\forall b\in B\ \exists a\in A:f(a)=b$.`,['image-preimage']),
e('bijections','Bijections and inverses','双射与逆',11,'满射保证反查存在，单射保证反查唯一，两份承诺合起来才可完整撤销。',t`A bijection is both injective and surjective; its inverse $f^{-1}:B\to A$ satisfies both inverse identities.`,['injectivity','surjectivity']),
e('composition','Composition','复合映射',13,'先发生的变换写在右边；中间输出必须被下一步接受。矩阵乘法随后会记录这条流程。',t`For $f:A\to B$ and $g:B\to C$, $(g\circ f)(a)=g(f(a))$.`,['functions']),
e('restrictions','Restrictions and identity','限制与恒等映射',15,'限制删去部分输入，恒等映射作为原样恢复的基准；两者都须注明作用范围。',t`For $S\subseteq A$, $f|_S:S\to B$ keeps the same values. The identity on A maps each a to itself.`,['functions'])
)]},
{id:'vector-spaces',title:'Vector spaces',zh:'向量空间',pages:[17,58],summary:'从可叠加、可缩放的对象，走到子空间、独立方向、坐标系统与自由度。',groups:[
g('spaces','Spaces and scalars','对象与数域',
e('real-vectors','Real coordinate spaces','实坐标向量',18,'向量的加法与缩放逐分量进行；几何箭头只是这些规则的一种可视化。',t`In $\mathbb R^m$, addition and scalar multiplication are componentwise.`),
e('complex-scalars','Complex scalars','复数与标量域',21,'同一批对象在不同标量域下可以有不同的独立方向与维数，数域不是可以省掉的背景。',t`A scalar field specifies the allowed coefficients. Over $\mathbb R$, $(1,i)$ is a basis of $\mathbb C$; over $\mathbb C$, $(1)$ is a basis.`,['real-vectors']),
e('vector-space','Abstract vector spaces','抽象向量空间',22,'多项式、矩阵和函数也能像箭头一样叠加与缩放，向量由运算结构定义。',t`An $\mathbb F$-vector space has addition and scalar multiplication satisfying the additive-group, distributive and scalar-compatibility axioms.`,['complex-scalars'], 'concept',26),
e('zero-vector','Zero and additive inverses','零向量与相反向量',27,'零向量是加法的中性对象，在多项式空间里是零多项式，并不一定长成某个坐标列。',t`The zero vector is the unique $0_V$ with $v+0_V=v$. Each v has a unique additive inverse.`,['vector-space']),
e('function-spaces','Polynomial and function spaces','多项式与函数空间',24,'向量可以是整条函数。有限次线性组合仍逐点进行，不自动允许任意无穷叠加。',t`Functions into $\mathbb F$ form a vector space under pointwise operations; polynomials of degree at most d form a subspace.`,['vector-space'])
),
g('subspaces','Subspaces and sums','子空间与分解',
e('subspace','Subspaces','子空间',28,'允许的向量集合只有在加法和缩放后仍不出界，才能继承同一线性结构。',t`A nonempty subset U of V is a subspace iff $\alpha u+v\in U$ for all $u,v\in U$ and $\alpha\in\mathbb F$.`,['vector-space']),
e('subspace-test','The subspace test','子空间判别',30,'检查零、线性组合封闭；只看集合长得像一条线并不够，不经过原点的直线会失败。',t`Check $0\in U$ and closure under $\alpha u+v$. Use the inherited operations of V.`,['subspace'],'method'),
e('subspace-sum','Sums of subspaces','子空间的和',34,'来自不同子空间的向量可以相加；和记录所有可组合的结果，并不是简单把两张名单并起来。',t`$U+W=\{u+w:u\in U,w\in W\}$. It is the smallest subspace containing both U and W.`,['subspace']),
e('direct-sum','Direct sums','直和与唯一分解',37,'能够拼成全部结果还不够，直和进一步要求每个结果的拼法唯一。',t`$V=U\oplus W$ means $V=U+W$ and $U\cap W=\{0\}$, equivalently every v has a unique decomposition $v=u+w$.`,['subspace-sum'],'concept',41),
e('complements','Complementary subspaces','补空间',40,'给定一个子空间，选择另一份方向来补全整个空间；补空间通常不唯一。',t`W is a complement of U in V when $V=U\oplus W$.`,['direct-sum']),
e('subspace-intersection','Intersections of subspaces','子空间的交',40,'同时满足多份线性约束仍保持线性；多个子空间的并却通常没有这份封闭性。',t`Any nonempty family of subspaces of a common V has an intersection that is a subspace of V.`,['subspace'])
),
g('bases','Span, independence and coordinates','方向与坐标',
e('linear-combination','Linear combinations','线性组合',42,'选择系数再叠加向量，表达能由现有方向拼出什么；这里一次只使用有限多个非零系数。',t`A linear combination is a finite sum $\sum_{j=1}^k a_jv_j$ with $a_j\in\mathbb F$.`,['vector-space']),
e('span','Spanning and span','生成空间',43,'生成说明所有目标都能拼出来，负责表示的存在性，却不保证拼法唯一。',t`$\operatorname{span}(S)$ consists of finite linear combinations of members of S and is the smallest subspace containing S.`,['linear-combination']),
e('independence','Linear independence','线性无关',46,'没有一份非零系数的组合能相互抵消成零，意味着已有方向没有线性冗余。',t`$(v_i)$ is independent if every finite relation $\sum_i a_iv_i=0$ forces all coefficients to vanish.`,['linear-combination']),
e('basis','Bases','基',48,'同一个向量不动，坐标却能随基改变。基让每个目标既能表达，又只有一种表达。',t`A basis of V over $\mathbb F$ is a family that is both linearly independent and spanning.`,['span','independence'],'concept',50),
e('coordinates','Coordinates in a basis','基下坐标',50,'坐标是按基的顺序排列的系数，不是向量天生写在身上的唯一标签。',t`For an ordered basis $\mathcal B=(b_1,\ldots,b_n)$, $[v]_{\mathcal B}=(c_1,\ldots,c_n)^T$ where $v=\sum c_ib_i$.`,['basis']),
e('basis-exchange','Removing redundant vectors','冗余删除与基的构造',52,'从生成族中删除多余方向，或向独立族加入缺失方向，是构造基的两条路线。',t`A dependent finite family contains a vector in the span of the others; removing that vector preserves the span.`,['span','independence'],'theorem')
),
g('dimension','Dimension and degrees of freedom','维数与自由度',
e('finite-dimensional','Finite-dimensional spaces','有限维空间',51,'有限维说的是有限个方向足以生成，不是空间只有有限多个向量。',t`V is finite dimensional if it has a finite spanning family. Otherwise V is infinite dimensional.`,['span']),
e('dimension','Dimension','维数',53,'不同的基可以长得不同，但有限维空间中它们的长度一致；这个长度才是内在自由度。',t`Every basis of a finite-dimensional space V has the same length, denoted $\dim V$; $\dim\{0\}=0$.`,['basis','finite-dimensional']),
e('basis-extension','Basis extension','独立族扩充为基',54,'已有的独立方向可以逐步补齐，不必推倒重来；有限维给出会结束的保证。',t`Every linearly independent family in a finite-dimensional V extends to a basis of V.`,['dimension','independence'],'theorem'),
e('dimension-formula','Dimension of a sum','和空间的维数公式',57,'把两份自由度相加时，重叠方向被算了两次，所以需要减去交的维数。',t`For finite-dimensional subspaces U,W, $\dim(U+W)=\dim U+\dim W-\dim(U\cap W)$.`,['dimension','subspace-sum','subspace-intersection'],'theorem',58),
e('direct-dimension','Dimension and direct sums','直和的维数',57,'交为零时，没有方向被重复计算，维数才可以直接相加。',t`If $V=U\oplus W$ is finite dimensional, $\dim V=\dim U+\dim W$.`,['direct-sum','dimension-formula'],'theorem')
),
g('space-enrichment','Beyond the main route','向量空间拓展',
e('quotient','Quotient spaces','商空间',42,'把相差一个子空间方向的向量视为同类。讲义明确将这一节列为兴趣拓展。',t`For a subspace U, $v\sim w$ iff $v-w\in U$; the equivalence classes form $V/U$.`,['subspace'],'concept',42,true),
e('other-fields','Fields beyond real and complex numbers','其他数域',200,'换一套标量运算，线性结构仍可成立，但涉及正定、大小或特征值的结论要重新检查。',t`A field supplies addition and multiplication, with inverses for nonzero elements; vector-space axioms may be imposed over any field.`,['vector-space'],'concept',203,true)
)]},
{id:'linear-maps',title:'Linear maps',zh:'线性映射',pages:[59,106],summary:'研究叠加结构如何被变换保留、压缩和表达，再用矩阵记录同一个几何过程。',groups:[
g('linearity','Maps, images and kernels','映射中的信息',
e('linear-map','Linear maps','线性映射',60,'变换与叠加、缩放可以交换次序。原点保持只是必要条件，不足以独自证明线性。',t`$T:V\to W$ is linear if $T(au+bv)=aT(u)+bT(v)$ for all vectors and scalars.`,['vector-space','functions']),
e('linear-map-space','The space of linear maps','线性映射空间',65,'两个线性规则可以相加与缩放，全部线性映射本身也构成向量空间。',t`$\mathcal L(V,W)$ is a vector space under pointwise addition and scalar multiplication.`,['linear-map']),
e('map-on-basis','A map determined by a basis','由基确定映射',64,'只需规定每个基方向的去向，就能由线性唯一确定整个空间中的变换。',t`Given a basis $(b_i)$ of V and arbitrary $w_i\in W$, there is a unique linear T with $T(b_i)=w_i$.`,['basis','linear-map'],'theorem'),
e('image','Image of a linear map','线性映射的像',67,'像记录真正可到达的输出方向，是陪域的子空间；满射等价于像填满声明目标。',t`$\operatorname{Im}T=\{T(v):v\in V\}\le W$, and T is onto W iff $\operatorname{Im}T=W$.`,['linear-map','surjectivity']),
e('kernel','Kernel and invisible differences','核',68,'两个输入得到同一输出，说明它们的差被抹掉。Kernel收集全部消失的输入方向。',t`$\ker T=\{v\in V:T(v)=0_W\}\le V$.`,['linear-map','subspace'],'concept',70),
e('kernel-injectivity','Kernel and injectivity','核与单射',69,'线性让所有碰撞都能搬回零点；核只有零时，其他地方也不可能发生合并。',t`A linear T is injective iff $\ker T=\{0_V\}$.`,['kernel','injectivity'],'theorem')
),
g('systems','Dimension through a map','自由度如何流动',
e('rank-nullity','Rank-nullity','秩—零度定理',70,'输入自由度拆成被抹掉的方向与实际输出方向，两份维数加回原空间。',t`If V is finite dimensional and T is linear, $\dim V=\dim\ker T+\dim\operatorname{Im}T$.`,['kernel','image','dimension'],'theorem'),
e('linear-systems','Solution sets of linear systems','线性方程组的解集',73,'一个特解给出位置，齐次核给出所有仍可自由移动而不改变输出的方向。',t`If $T(v_0)=b$, then $T^{-1}(\{b\})=v_0+\ker T$; otherwise the fibre is empty.`,['kernel','image']),
e('isomorphism','Isomorphisms','同构',74,'同构保留线性结构且可完整反查，是用另一套对象表示同一份线性关系。',t`A linear bijection $T:V\to W$ is an isomorphism; its inverse is linear.`,['linear-map','bijections']),
e('dimension-isomorphism','Dimension classifies finite spaces','维数与有限维同构',76,'同一数域上有限维空间维数相同，就能通过匹配基建立同构。',t`Finite-dimensional spaces V,W over the same field are isomorphic iff $\dim V=\dim W$.`,['isomorphism','dimension'],'theorem')
),
g('matrices','Matrices as representations','矩阵记录变换',
e('matrix-space','Matrix spaces','矩阵空间',78,'矩阵先是按行列排列的标量，也能逐项相加缩放；固定尺寸后才是一个向量空间。',t`$M_{m,n}(\mathbb F)$ has dimension mn under entrywise vector-space operations.`,['vector-space','dimension']),
e('matrix-representation','Matrix representation','映射的矩阵表示',81,'每一列记录一个输入基向量变换后的输出坐标；矩阵依赖两端的基。',t`For input basis B and output basis C, $[T(v)]_C=[T]_{C\leftarrow B}[v]_B$.`,['coordinates','map-on-basis']),
e('matrix-product','Matrix multiplication','矩阵乘法与复合',86,'列与行的配对规则来自先后变换的坐标传递，尺寸条件对应中间空间能接上。',t`$[S\circ T]_{D\leftarrow B}=[S]_{D\leftarrow C}[T]_{C\leftarrow B}$.`,['matrix-representation','composition']),
e('invertible-matrix','Invertible matrices','可逆矩阵',89,'方阵可逆意味着坐标变换没有丢方向也没有漏目标；非方阵应分别检查左右逆。',t`A square matrix A is invertible if a matrix B satisfies $AB=BA=I$.`,['matrix-product','isomorphism']),
e('change-basis','Change of basis','换基',93,'对象本身不动，换的是描述它的坐标系统；变换矩阵随输入输出的坐标约定一起调整。',t`If $[v]_B=P[v]_C$, then an operator with matrix A in B has matrix $P^{-1}AP$ in C.`,['matrix-representation','invertible-matrix']),
e('similarity','Similarity','矩阵相似',96,'两张不同矩阵可能记录同一个算子，只是用了不同的基；相似保留算子的内在信息。',t`Square matrices A,B are similar if $B=P^{-1}AP$ for an invertible P.`,['change-basis'])
),
g('projections','Projections and partial inverses','投影与部分反查',
e('projection','Algebraic projections','代数投影',98,'投影做一次后再做不会改变结果；它可以沿斜方向压缩，不天然代表垂直或最近。',t`A linear endomorphism P is a projection if $P^2=P$.`,['linear-map','composition']),
e('projection-decomposition','Image-kernel decomposition','投影的像核分解',100,'一次投影把保留部分与消失部分分开，每个输入等于投影结果加残差。',t`For $P^2=P$, $V=\operatorname{Im}P\oplus\ker P$ and $v=Pv+(v-Pv)$.`,['projection','direct-sum','kernel'],'theorem'),
e('left-right-inverse','Left and right inverses','左逆与右逆',102,'一侧能恢复输入，另一侧能覆盖输出；两个方向的承诺不能混成可逆。',t`$ST=I_V$ is a left-inverse identity and implies injectivity of T; $TS=I_W$ is a right-inverse identity and implies surjectivity.`,['matrix-product','injectivity','surjectivity']),
e('inverse-projections','Projections from one-sided inverses','由部分逆得到投影',104,'若一次往返在一侧完全恢复，另一侧往返通常只保留一个可恢复部分。',t`If $ST=I_V$, then $TS$ is a projection on W with image $\operatorname{Im}T$.`,['left-right-inverse','projection'],'theorem')
),
g('matrix-enrichment','Beyond finite matrices','矩阵拓展',
e('infinite-matrices','Infinite matrices','无限矩阵',204,'无限行列并不自动允许任意无穷求和；必须先说明向量支持与乘法何时有意义。',t`An infinite array needs additional support or convergence conditions before it defines a linear transformation by matrix multiplication.`,['matrix-product'],'concept',206,true)
)]},
{id:'inner-products',title:'Inner product spaces',zh:'内积空间',pages:[107,144],summary:'在线性结构上加入长度与角度，理解正交、投影和最佳近似为何能相互解释。',groups:[
g('geometry','Length and angle','长度与角度',
e('dot-product','Real dot products','实点积',108,'点积从坐标计算出长度与方向的关系，给抽象内积提供原型。',t`For real coordinate vectors, $u\cdot v=\sum u_iv_i$ and $\|v\|=\sqrt{v\cdot v}$.`,['real-vectors']),
e('complex-inner-product','Complex inner products','复内积与共轭',109,'复数情形需共轭来保证自身内积非负；本课规定第一个变量线性，第二个共轭线性。',t`The standard convention here is $\langle u,v\rangle=\sum u_i\overline{v_i}$, linear in the first variable.`,['complex-scalars']),
e('inner-product','Inner product spaces','内积空间',111,'内积不是任意双变量公式，需要正定、第一变量线性和共轭对称。',t`An inner product is positive definite, linear in its first variable, and satisfies $\langle u,v\rangle=\overline{\langle v,u\rangle}$.`,['vector-space','complex-inner-product']),
e('norm','Induced norms','范数与距离',113,'范数测大小，两个向量的差测距离；由内积诱导的范数具有几何恒等式。',t`$\|v\|=\sqrt{\langle v,v\rangle}$ and $d(u,v)=\|u-v\|$.`,['inner-product']),
e('orthogonality','Orthogonality','正交',115,'正交说的是内积为零，是独立方向的一种更强几何关系；零向量与所有向量都正交。',t`$u\perp v$ iff $\langle u,v\rangle=0$.`,['inner-product']),
e('pythagoras','Pythagoras in vector spaces','勾股定理',116,'正交让长度平方中的交叉项消失，是投影最佳性的关键。',t`If $u\perp v$, then $\|u+v\|^2=\|u\|^2+\|v\|^2$.`,['orthogonality','norm'],'theorem'),
e('cauchy-schwarz','Cauchy–Schwarz','柯西—施瓦茨不等式',119,'内积的大小被两者长度乘积控制，方向关系不会凭空超过总尺度。',t`$|\langle u,v\rangle|\le\|u\|\|v\|$, with equality iff u,v are linearly dependent.`,['inner-product','norm'],'theorem'),
e('angles','Angles and triangle inequality','角度与三角不等式',120,'实内积用归一化点积定义非零向量夹角；三角不等式则在实、复情形都控制组合长度。',t`Over $\mathbb R$, $\cos\theta=\langle u,v\rangle/(\|u\|\|v\|)$ for nonzero vectors; $\|u+v\|\le\|u\|+\|v\|$.`,['cauchy-schwarz'])
),
g('orthonormal','Orthonormal coordinates','正交坐标',
e('orthonormal-family','Orthonormal families','标准正交族',123,'方向互相正交且每个都归一化，保证没有冗余，但未必覆盖整个空间。',t`$(e_i)$ is orthonormal if $\langle e_i,e_j\rangle=\delta_{ij}$. Every finite orthonormal family is independent.`,['orthogonality','independence']),
e('orthonormal-basis','Orthonormal bases','标准正交基',125,'标准正交族还要生成整个空间，才能直接用内积读出每个坐标。',t`An orthonormal basis is an orthonormal family that spans V. For a finite such basis, $v=\sum_i\langle v,e_i\rangle e_i$.`,['basis','orthonormal-family']),
e('orthogonal-complement','Orthogonal complements','正交补',127,'把对某个子空间所有方向都垂直的向量收起来，得到与它互不重叠的一份方向。',t`$U^\perp=\{v\in V:\langle v,u\rangle=0\text{ for all }u\in U\}$.`,['subspace','orthogonality']),
e('orthogonal-projection','Orthogonal projections','正交投影',129,'目标向量无法直接落在允许子空间时，沿垂直残差找到唯一最近的可达向量。',t`For finite-dimensional U with orthonormal basis $(e_i)$, $P_Uv=\sum_i\langle v,e_i\rangle e_i$ and $v-P_Uv\in U^\perp$.`,['orthogonal-complement','orthonormal-basis','pythagoras'],'concept',132),
e('orthogonal-decomposition','Orthogonal decomposition','正交分解',129,'有限维子空间可以把任意向量唯一拆成内部部分与正交残差，不可把有限维条件随意删掉。',t`If U is a finite-dimensional subspace of an inner product space V, then $V=U\oplus U^\perp$.`,['orthogonal-complement','orthonormal-basis'],'theorem'),
e('gram-schmidt','Gram–Schmidt','格拉姆—施密特正交化',132,'每加入一个新方向，先减掉已有方向上的投影，再归一化，保留生成范围同时去掉重叠。',t`From independent $v_1,\ldots,v_n$, recursively subtract projections on earlier e-vectors and normalise the nonzero residual.`,['orthogonal-projection','independence'],'method',135)
),
g('least-squares','Matrices and best approximation','矩阵与最佳近似',
e('adjoint','Conjugate transpose','共轭转置',136,'转置交换输入输出坐标位置，共轭使复内积的传递关系保持正确。',t`$A^*=\overline A^{\,T}$ and $\langle Ax,y\rangle=\langle x,A^*y\rangle$.`,['matrix-product','complex-inner-product']),
e('orthogonal-matrix','Orthogonal and unitary matrices','正交矩阵与酉矩阵',137,'列向量标准正交的方阵保留内积与长度，逆矩阵可由共轭转置直接给出。',t`A square complex matrix Q is unitary if $Q^*Q=I$; a real such matrix is orthogonal.`,['adjoint','orthonormal-family']),
e('qr','QR decomposition','QR分解',139,'把原矩阵分成正交方向与上三角坐标系数，记录Gram–Schmidt背后的两层过程。',t`A matrix with independent columns admits a reduced factorisation $A=QR$, where $Q^*Q=I$ and R is invertible upper triangular.`,['gram-schmidt','matrix-representation'],'theorem'),
e('least-squares','Least-squares problems','最小二乘',140,'方程无解时，寻找让输出最接近目标的输入；最近输出唯一，不等于输入一定唯一。',t`Minimise $\|Ax-b\|$. A minimiser satisfies $A^*(Ax-b)=0$; it is unique when A has independent columns.`,['orthogonal-projection','adjoint']),
e('normal-equations','Normal equations and QR solving','正规方程与QR求解',142,'残差必须垂直列空间，转成正规方程；满列秩时也可沿QR化成上三角系统。',t`$A^*Ax=A^*b$. If $A=QR$ has full column rank, solve $Rx=Q^*b$.`,['least-squares','qr'],'method',144)
),
g('geometry-enrichment','Beyond the finite picture','内积空间拓展',
e('inner-product-fields','Other scalar structures','其他标量结构的内积',207,'正性、共轭和数域结构相互关联，不是把实内积公式照搬到任意数域就成立。',t`Inner-product axioms over other fields require suitable order or involution structures.`,['inner-product'],'concept',208,true)
)]},
{id:'eigen-theory',title:'Eigenvalues & structure',zh:'特征值与算子结构',pages:[145,193],summary:'寻找变换中不变的方向，再把复杂算子分成可以理解的独立部分与链式作用。',groups:[
g('eigenvectors','Invariant directions','不变方向',
e('endomorphism','Endomorphisms and powers','自同态与算子幂',147,'只有输入输出是同一个空间，才可以持续重复同一个算子并讨论不变子空间。',t`An endomorphism is a linear map $T:V\to V$; its powers are iterated compositions.`,['linear-map','composition']),
e('invariant-subspace','Invariant subspaces','不变子空间',147,'变换后仍留在原子空间，使整体问题可以限制到一个内部自洽部分。',t`U is T-invariant if $T(U)\subseteq U$.`,['endomorphism','subspace']),
e('eigenvalue','Eigenvalues and eigenvectors','特征值与特征向量',148,'非零向量变换后仍沿原来的直线，只改变倍率；零向量必须排除，才有辨识作用。',t`A nonzero v is an eigenvector with eigenvalue $\lambda$ if $Tv=\lambda v$.`,['endomorphism']),
e('eigenspace','Eigenspaces','特征空间',149,'同一倍率的全部方向加上零向量组成一个核；它位于原空间，而特征值位于标量域。',t`$E_\lambda(T)=\ker(T-\lambda I)$; $\lambda$ is an eigenvalue iff this kernel is nonzero.`,['eigenvalue','kernel']),
e('eigen-independence','Distinct eigenvalues and independence','不同特征值的独立性',151,'不同倍率对应的非零特征方向不能线性冗余，但同一特征值也可能拥有多个独立方向。',t`Eigenvectors belonging to pairwise distinct eigenvalues are linearly independent.`,['eigenvalue','independence'],'theorem'),
e('diagonalisation','Diagonalisation','对角化',153,'找到一组特征向量基，就让算子在每个基方向独立缩放；特征值存在本身还不够。',t`T is diagonalisable iff V has a basis of eigenvectors, equivalently its matrix is similar to a diagonal matrix.`,['eigenspace','basis','similarity'],'concept',155)
),
g('generalised','When eigenvectors are not enough','特征方向不足时',
e('nilpotent','Nilpotent operators','幂零算子',156,'反复作用有限次后全部变零，但一次作用不一定已经为零。',t`N is nilpotent if $N^k=0$ for some positive integer k.`,['endomorphism']),
e('generalised-eigenvector','Generalised eigenvectors','广义特征向量',159,'不直接被T−λI消灭的方向，可以在有限次作用后消失，补足普通特征向量缺少的信息。',t`A nonzero v is a generalised eigenvector for $\lambda$ if $(T-\lambda I)^kv=0$ for some $k\ge1$.`,['eigenvalue','nilpotent']),
e('generalised-eigenspace','Generalised eigenspaces','广义特征空间',160,'有限维里核链最终稳定，把对同一个λ最终消失的全部向量放在一起。',t`In finite dimension n, $G_\lambda(T)=\ker(T-\lambda I)^n$.`,['generalised-eigenvector','dimension']),
e('primary-decomposition','Decomposition by eigenvalues','广义特征空间分解',163,'当特征多项式在标量域上分裂时，整体可拆成各特征值的广义方向；不能省略数域条件。',t`If the characteristic polynomial splits over $\mathbb F$, then $V=\bigoplus_\lambda G_\lambda(T)$.`,['generalised-eigenspace','direct-sum','characteristic-polynomial'],'theorem',166)
),
g('operator-polynomials','Polynomials of an operator','算子的多项式',
e('determinant','Determinants as a tool','行列式作为工具',167,'本讲义在特征多项式中使用已知行列式。这里明确作为前置工具，零行列式刻画方阵不可逆。',t`For a square matrix A, $\det A=0$ iff A is singular. This tool is assumed in the characteristic-polynomial construction.`,['invertible-matrix']),
e('characteristic-polynomial','Characteristic polynomials','特征多项式',167,'把可能失去可逆性的标量λ收进一个多项式，根对应特征值；这里沿用讲义det(xI−A)约定。',t`$\chi_A(x)=\det(xI-A)$; for an operator, this is independent of the chosen basis.`,['determinant','eigenspace','similarity']),
e('algebraic-geometric','Algebraic and geometric multiplicity','代数重数与几何重数',170,'多项式里一个根重复几次，与对应特征空间里有多少独立方向，不是同一件事。',t`$1\le\dim E_\lambda\le m_\lambda$, where $m_\lambda$ is the multiplicity of $\lambda$ in $\chi_T$.`,['characteristic-polynomial','eigenspace','dimension']),
e('polynomial-operator','Polynomial evaluation at an operator','算子多项式代入',172,'把标量幂换成算子复合幂，常数项对应恒等算子；代入结果仍是一个算子。',t`For $p(x)=\sum a_jx^j$, define $p(T)=\sum a_jT^j$, with $T^0=I$.`,['endomorphism']),
e('cayley-hamilton','Cayley–Hamilton','凯莱—哈密顿定理',173,'每个有限维算子都使自己的特征多项式为零；不是说每个矩阵项各自代入多项式。',t`$\chi_T(T)=0$ for a finite-dimensional endomorphism T.`,['characteristic-polynomial','polynomial-operator'],'theorem'),
e('minimal-polynomial','Minimal polynomials','最小多项式',174,'从所有能消灭算子的多项式里，挑首一且次数最小的那个，记录真正必要的作用关系。',t`The minimal polynomial $\mu_T$ is the monic polynomial of least degree with $\mu_T(T)=0$; it divides every annihilating polynomial.`,['polynomial-operator','cayley-hamilton']),
e('diagonal-criterion','A polynomial criterion for diagonalisation','对角化的多项式判据',176,'最小多项式在原数域上分裂且没有重根，才对应全部方向都可由普通特征向量承担。',t`T is diagonalisable iff $\mu_T$ is a product of distinct linear factors over the scalar field.`,['minimal-polynomial','diagonalisation'],'theorem')
),
g('jordan','Jordan chains and blocks','若尔当链与块',
e('jordan-chain','Jordan chains','若尔当链',179,'某个方向经T−λI被送到前一个方向，逐层接力，直到链头变零。',t`A Jordan chain satisfies $(T-\lambda I)v_1=0$ and $(T-\lambda I)v_j=v_{j-1}$ for $j>1$.`,['generalised-eigenvector']),
e('jordan-block','Jordan blocks','若尔当块',180,'每一条链对应一个对角为λ、超对角为1的矩阵块，记录不能完全分开的耦合。',t`$J_k(\lambda)$ has $\lambda$ on the diagonal, 1 on the superdiagonal, and 0 elsewhere.`,['jordan-chain','matrix-representation']),
e('jordan-existence','Jordan normal form','若尔当标准形',179,'有限维且特征多项式在标量域分裂时，可以由若尔当链组成一组基，得到分块矩阵。',t`If $\chi_T$ splits over $\mathbb F$, T has a basis in which its matrix is a direct sum of Jordan blocks.`,['primary-decomposition','jordan-block'],'theorem',187),
e('jordan-computation','Computing Jordan structure','若尔当结构的计算',188,'核维数的增长告诉你有多少长链，再逐步选向量补出链，而不是只凭特征值猜块大小。',t`For fixed $\lambda$, $d_k=\dim\ker(T-\lambda I)^k$ has $d_k-d_{k-1}$ equal to the number of Jordan blocks of size at least k.`,['jordan-existence','rank-nullity'],'method',193)
),
g('eigen-enrichment','Further eigen-theory','特征理论拓展',
e('algebraically-closed','Algebraically closed fields','代数闭域与分裂条件',213,'复数保证每个非常数多项式分裂；实数情形可能需要不同的标准形，不应无条件照搬复数结论。',t`A field is algebraically closed if every nonconstant polynomial over it has a root in that field.`,['characteristic-polynomial'],'concept',216,true)
)]}
];
export const linearKnowledge:Knowledge[]=[{id:'mth107',title:'Advanced Linear Algebra',zh:'高等线性代数',kind:'course',parent:'',chapter:'',essence:'从方向与坐标，理解变换的结构。',description:'沿五个主题连接向量空间、线性映射、内积几何和特征理论。先建立整体框架，再沿前置关系阅读各知识点的定义、例子、推导与联系。',pages:[1,193],prerequisites:[],sample:false}];
for(const c of linearChapters){const cid='la-'+c.id;linearKnowledge.push({id:cid,title:c.title,zh:c.zh,kind:'chapter',parent:'mth107',chapter:cid,essence:c.zh,description:c.summary,pages:c.pages,prerequisites:[],sample:false});for(const group of c.groups){const gid='la-group-'+group.id;linearKnowledge.push({id:gid,title:group.title,zh:group.zh,kind:'group',parent:cid,chapter:cid,essence:group.zh,description:group.entries.every(x=>x.extension)?'这一组为讲义兴趣拓展，可在主线理解后再阅读。':`这一组连接${group.entries.map(x=>x.zh).join('、')}。`,pages:[Math.min(...group.entries.map(x=>x.pages[0])),Math.max(...group.entries.map(x=>x.pages[1]))],prerequisites:[],sample:false});for(const n of group.entries)linearKnowledge.push({id:'la-'+n.id,title:n.title,zh:n.zh,kind:n.kind,parent:gid,chapter:cid,essence:n.zh,description:n.description,definition:n.definition,opening:linearOpenings['la-'+n.id],pages:n.pages,prerequisites:n.prerequisites.map(x=>'la-'+x),sample:false});}}
export const linearExtensions=new Set(linearChapters.flatMap(c=>c.groups.flatMap(g=>g.entries.filter(n=>n.extension).map(n=>'la-'+n.id))));
