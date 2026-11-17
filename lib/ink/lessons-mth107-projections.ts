import {p,m,callout,proof,table,section as s} from './lesson-types';
import {linearLesson as L} from './mth107-authoring';
const t=String.raw;

export const linearProjectionLessons=[
L('projection','把一份记录简化一次以后，再用同一规则简化，为什么可能再也没有变化？投影的特征是：第一次已经把结果送进“保留范围”，后续操作只会让它保持原样。',[98,101],[
 s('definition','A second application changes nothing','投影首先是一份重复作用规律','先不要求最近，也不要求垂直。',
  callout('Algebraic projection',t`A linear operator P:V→V is a projection if P²=P. Equivalently, after a decomposition V=U⊕W is chosen, the projection onto U along W sends u+w to u.`),
  p('输入输出是同一个空间，才能把同一规则再执行一次。讲义先通过直和定义投影，再证明它等价于P²=P；两种描述会在像核分解章节完整接上。')),
 s('fixed','The image consists exactly of the fixed vectors','为什么落进保留范围后就不再改变？','第一次的输出可以再当作输入。',
  proof('Image equals the fixed-point set',t`Let P²=P.`,t`Prove ImP={u∈V:P(u)=u}.`,[
   {title:'Fix every reached output',body:'If u=P(v), then P(u)=P²(v)=P(v)=u.',why:'投影等式让已经产生的输出成为固定对象。'},
   {title:'Reach every fixed vector',body:'If P(u)=u, then u is an output of P using input u, so u∈ImP.',why:'固定点并不是保留范围外的额外对象。'}
  ],'A projection leaves precisely its image unchanged.')),
 s('oblique','Two projections onto the same line may disagree','保留同一条线，丢弃方向仍可不同','投影需要说明沿哪里压过去。',
  p(t`在R²取P(x,y)=(x,0)、Q(x,y)=(x+y,0)。它们的像都是横轴，且都满足二次作用等于一次；但P(3,2)=(3,0)，Q(3,2)=(5,0)。`),
  m(t`\ker P=\operatorname{span}\{(0,1)\},\qquad\ker Q=\operatorname{span}\{(1,-1)\}.`),
  p('第一次沿纵轴丢弃分量，第二次沿斜方向丢弃。保留范围相同并不指定唯一投影，还要知道哪部分被当作零。')),
 s('not-nearest','Idempotence does not imply best approximation','为什么投影不一定是最近点？','距离属于额外的内积几何。',
  p('在标准欧氏距离下，目标(3,2)到P输出(3,0)的距离为2，到Q输出(5,0)的距离为√8。Q照样满足Q²=Q，却没有给出最近点。'),
  p('正交投影进一步要求丢弃方向与保留空间正交，才会得到勾股分解和最近性。P²=P本身只是一份代数分解条件。')),
 s('linear-combinations','Projections do not form a vector subspace','两次不变这份性质，会被缩放保留吗？','线性映射的线性组合未必还是投影。',
  p(t`在实数域里取非零投影P。2P满足(2P)²=4P，通常不等于2P，所以不是投影。不要因为P属于L(V)，就把投影这一特殊集合也自动当作子空间。`),
  p('零算子与恒等算子都是投影，分别把全部方向丢弃和全部方向保留。它们的像、核与重复作用规律都符合相同定义。')),
 s('split','Every input contains a kept part and a discarded part','怎样从一个投影读出完整的分解？','P(v)与v−P(v)承担不同角色。',
  m(t`v=Pv+(v-Pv),\qquad Pv\in\operatorname{Im}P,\qquad P(v-Pv)=0.`),
  p('下一节点会证明这不只是写出一种分法，而是每个向量沿像与核的唯一分解。有限维中，选取这两部分各自的基，投影矩阵就会变成一块单位阵与一块零阵。'))
],['代数投影满足P²=P，像正好由固定向量组成。','同一像可以有不同投影，因为丢弃的核方向可以不同。','投影不自动正交或最近；像核分解将解释重复作用的本质。'],['projection-decomposition','orthogonal-projection','inverse-projections'],16),

L('projection-decomposition','一份记录经过投影以后，保留下来的部分与被丢掉的部分，能否准确分清？P²=P让答案成为唯一：每个输入恰好等于一个像中分量加一个核中分量。',[99,102],[
 s('theorem','A projection creates its own direct sum','为什么这次核与像可以直接相加？','它们都属于同一个算子的输入输出空间。',
  callout('Image–kernel decomposition of a projection',t`If P:V→V is linear and P²=P, then V=ImP⊕kerP. The unique decomposition of v is v=Pv+(v−Pv). This does not require finite-dimensional V.`),
  p('对一般T:V→W，核与像可能连所在空间都不同，不能照写V=kerT⊕ImT。这里能成立，是因为P是自空间算子，且额外满足投影等式。')),
 s('proof','Existence and uniqueness come from different checks','先证明有分解，再排除重叠','不能只写v=Pv+(v−Pv)就结束。',
  proof('Direct sum of image and kernel',t`Let P²=P.`,t`Prove V=ImP⊕kerP.`,[
   {title:'Locate the kept term',body:'Pv belongs to ImP by definition.',why:'它就是当前输入产生的实际输出。'},
   {title:'Locate the residual term',body:'P(v−Pv)=Pv−P²v=0, so v−Pv∈kerP.',why:'二次作用不再变化，才让残差恰好被消掉。'},
   {title:'Show the two subspaces have zero intersection',body:'If h∈ImP∩kerP, then h=Pz for some z and Ph=0. But Ph=P²z=Pz=h, so h=0.',why:'共同成员既被固定又被送到零，因此只能是零。'},
   {title:'Apply the direct-sum criterion',body:'Every v is a sum of the two located terms, and their intersection is zero. Therefore the decomposition is unique.',why:'覆盖负责存在，零交负责唯一。'}
  ],'The projection itself identifies both components without any ambiguity.')),
 s('worked','Read the decomposition for an oblique projection','斜投影同样有精确且唯一的分法','唯一不要求两项垂直。',
  p(t`对Q(x,y)=(x+y,0)，任意输入可分成(x+y,0)+(−y,y)。第一项在横轴，第二项在span{(1,−1)}，两空间交只有零。`),
  m(t`(3,2)=(5,0)+(-2,2).`),
  p('这份分解完全正确，只是标准距离下不正交。把它误当作垂足问题，会把代数唯一性与几何最优性混起来。')),
 s('converse','A direct sum also constructs a projection','从分解反向得到投影','定义良好先由唯一性保证。',
  proof('Projection from a chosen complement','Assume V=U⊕W and define P(u+w)=u.','Show P is linear, P²=P, ImP=U and kerP=W.',[
   {title:'Use unique decomposition',body:'Each input has exactly one u+w form, so P assigns exactly one output.',why:'不同配方不能导致不同保留分量。'},
   {title:'Combine the two components separately',body:'If v=u+w and v′=u′+w′, then av+v′=(au+u′)+(aw+w′). Hence P(av+v′)=aP(v)+P(v′).',why:'两子空间封闭，组合以后的分量仍合法。'},
   {title:'Read the image and kernel',body:'Every u∈U is fixed by P, and P(u+w)=0 iff u=0, leaving precisely w∈W. Fixing U also gives P²=P.',why:'保留与丢弃的定义直接定位像和核。'}
  ],'Projections and chosen direct-sum decompositions describe the same algebraic structure.')),
 s('complementary','I−P keeps exactly what P discards','两份互补记录怎样重新合成原对象？','保留与残差可以互换。',
  m(t`(I-P)^2=I-P,\quad P(I-P)=(I-P)P=0,\quad P+(I-P)=I.`),
  p('I−P也是投影，像为kerP、核为ImP。每个输入的两份记录相加回到原输入，任何一份再经过另一投影都变成零。这是互补投影的代数意义。')),
 s('matrix','An adapted basis makes the projection diagonal','为什么所有有限维投影都有简单矩阵？','先列保留方向，再列丢弃方向。',
  p(t`若ImP有基(u₁,…,uᵣ)、kerP有基(k₁,…,kₛ)，拼在一起就是V的基。在这组基中，P固定每个uᵢ、消掉每个kⱼ，因此矩阵为diag(Iᵣ,0ₛ)。`),
  p('所以有限维投影可对角化，特征值只可能为0或1。这个结论来自完整的像核基分解；一般算子即使拥有一些特征向量，也未必有足够方向形成基。'))
],['P²=P推出V=ImP⊕kerP，分量分别为Pv与v−Pv。','反过来，任何选定的直和分解都定义一个投影。','I−P是互补投影；有限维时适配基给出diag(I,0)。'],['direct-sum','inverse-projections','diagonalisation'],19),

L('left-right-inverse','把一个数字x记录成(x,0)，再读取第一项，就能恢复x；但任意给出(x,y)，读出第一项后重新记录，只会得到(x,0)，未必保留y。单侧可恢复与完整可逆，是两种不同承诺。',[102,104],[
 s('types','Two round trips begin in different spaces','先写清楚每条规则接收谁','左右逆取决于复合方向。',
  callout('Left and right inverse',t`Let T:V→W and S:W→V be linear. If ST=I_V, S is a left inverse of T. If TS=I_W, S is a right inverse of T. If both hold, S=T⁻¹.`),
  p('ST先做T再做S，从V出发并恢复V；TS则从W出发先反查再生成。两个恒等算子的下标不同，不能把其中一个等式当成另一个等式的简写。')),
 s('example','Embed and then read one coordinate','能恢复小输入，不代表覆盖全部大记录','一个具体非方形例子揭示区别。',
  p(t`取J:R→R²，J(x)=(x,0)，以及S:R²→R，S(a,b)=a。那么SJ=I_R，而JS(a,b)=(a,0)，不等于一般的(a,b)。`),
  p('S是J的左逆，J因而单射；但J不是满射，且没有右逆。与此同时J是S的右逆，所以S满射；S却把不同的第二分量合并，不单射。')),
 s('proof','Each inverse identity guarantees one property','左逆为什么给单射，右逆为什么给满射？','从复合等式直接落实定义。',
  proof('One-sided inverse implications',t`Let T:V→W and S:W→V satisfy one of the identities above.`, 'Derive the appropriate injectivity or surjectivity statement.',[
   {title:'A left inverse distinguishes sources',body:'If ST=I_V and T(u)=T(v), applying S gives u=STu=STv=v.',why:'恢复输入的能力排除了任何输入碰撞。'},
   {title:'A right inverse reaches every target',body:'If TS=I_W, for any w∈W choose v=S(w). Then T(v)=TS(w)=w.',why:'从每个目标先取S给出的来源，就能再命中目标。'}
  ],'A left inverse forces injectivity; a right inverse forces surjectivity.')),
 s('existence','Finite-dimensional maps admit the corresponding partial inverse','反过来，什么时候能构造这份逆？','选基与补空间给出具体规则。',
  p('在有限维同一数域上，若T单射，取V的基bⱼ，则T(bⱼ)无关。把这些像扩充成W的基，规定S(T(bⱼ))=bⱼ，其余新增基向量送到零。基延伸定理给S，且ST=I_V。'),
  p('若T满射，先取W的基cⱼ，为每个cⱼ选择来源vⱼ，再定义S(cⱼ)=vⱼ并线性延伸，就有TS=I_W。构造需要选择，因此单侧逆往往不唯一。')),
 s('both','When do the two partial promises merge?','同维有限时，一侧为何足够？','范围条件决定是否能借秩—零度补全。',
  p('若V与W同维且有限维，T单射或满射都会成为双射，所以任一单侧逆都等于唯一的完整逆。非方形矩阵不能无条件使用这条结论。'),
  p(t`若L和R分别是同一个T的左逆与右逆，则L=L(TR)=(LT)R=R。于是只要两种逆都存在，它们必然相同。`)),
 s('projection','The other round trip is often a projection','没有完全恢复的一侧还保留什么？','它把大空间压回可恢复的记录范围。',
  p('若ST=I_V，则W中的TS做两次仍等于一次。它保留由T真正生成的记录，把其余部分按S的选择压回去。下一节点会证明其像与核分别是什么。'),
  p('这也是为什么“有一次往返成功”不等于“什么输入都可无损恢复”。先说清楚从哪个空间出发，再判断另一侧留下的是恒等还是投影。'))
],['左逆ST=I_V保证T单射，右逆TS=I_W保证T满射。','有限维中可由基构造对应单侧逆，但一般不唯一。','同维有限下单侧逆成为完整逆；另一侧往返在更一般情形中通常是投影。'],['inverse-projections','invertible-matrix','rank-nullity'],18),

L('inverse-projections','一份数字被复制成两份，原始记录一定是“两边相同”的。面对后来出现的不一致记录，恢复再生成会把它拉回一致范围；这次往返做的是投影，而不是凭空恢复所有额外信息。',[102,106],[
 s('example','Decode and re-encode a redundant record','从复制记录看到投影怎样出现','先明确什么范围才是原系统能产生的。',
  p(t`在实数域取T(x)=(x,x)，S(a,b)=(a+b)/2。先T后S总回到x，所以ST=I_R；但先S后T得到((a+b)/2,(a+b)/2)，会把一般记录送到对角线。`),
  m(t`TS(2,6)=(4,4),\qquad TS(4,4)=(4,4).`),
  p('这个例子里的平均投影在标准内积下恰好正交，但下面的代数定理不保证正交。换一条合法解码S，丢弃方向也会改变。')),
 s('theorem','One exact inverse identity creates the other projection','ST=I如何控制TS？','留意两个复合算子作用在不同空间。',
  callout('Projection from a left inverse',t`Let T:V→W, S:W→V be linear and ST=I_V. Then P=TS is a projection on W, ImP=ImT and kerP=kerS. Consequently W=ImT⊕kerS.`),
  p('ST=I_V已经保证T单射、S满射。P不是V上的算子，而是W上的算子；每次公式变形都需要维持这个类型。')),
 s('proof','Identify the kept and discarded directions','投影等式、像与核怎样逐项推出？','先证明重复作用，再做两个集合比较。',
  proof('Structure of TS when ST=I_V',t`Let P=TS and ST=I_V.`,t`Prove P²=P, ImP=ImT, kerP=kerS.`,[
   {title:'Apply the middle inverse identity',body:'P²=TSTS=T(ST)S=TI_VS=TS=P.',why:'复合结合律允许把可恢复的中间往返归在一起。'},
   {title:'Compare the images',body:'Every P(w)=T(Sw) lies in ImT. Conversely, P(Tv)=TSTv=Tv, so every T-output lies in ImP.',why:'两向包含确认保留范围恰好是可生成记录。'},
   {title:'Compare the kernels',body:'If Sw=0, then Pw=T0=0. Conversely, if Pw=0, apply S: SPw=STSw=Sw=0.',why:'利用ST=I避免未经证明地约消T。'},
   {title:'Use projection decomposition',body:'Since P is a projection on W, W=ImP⊕kerP=ImT⊕kerS.',why:'像核直和此时属于同一个W，所以公式合法。'}
  ],'The failed identity is precisely a projection onto the recoverable records.')),
 s('choice','Different decoders can choose different discarded directions','同一个复制规则，也会有不同投影吗？','左逆的自由选择会传到另一侧往返。',
  p('对同一个T(x)=(x,x)，也可取S₀(a,b)=a。仍有S₀T=I，但TS₀(a,b)=(a,a)，它沿纵轴压向对角线，与取平均的投影不同。'),
  p('两者都能完整恢复真正由T产生的一致记录；它们只在原系统不可能产生的不一致记录上作出不同选择。')),
 s('right-inverse','Reverse the identities and the roles swap','若原来满足TS=I_W，会得到什么？','另一份投影现在作用在V上。',
  callout('Projection from a right inverse',t`If TS=I_W, then Q=ST is a projection on V with ImQ=ImS and kerQ=kerT, so V=ImS⊕kerT.`),
  p('证明可交换T与S的角色。此时S选择每个输出的一份代表来源，Q把任意输入移到被选中的代表部分；其与原输入的差落在kerT，因此输出不变。')),
 s('limits','Exact identities and approximate data are different claims','不一致或有噪声时，代数投影说明到哪里？','最优性需要另行给出标准。',
  p('ST=I是对理想规则的精确身份。投影定理只说明记录被映回某个线性可恢复范围，不自动保证真实状态、最小误差或统计无偏。平均解码之所以在该例给最近点，需要额外的欧氏距离论证。'),
  p('当两侧复合都为恒等，投影就退化为恒等，T成为完整同构。若两空间维数不同，单侧逆与非平凡投影则是更自然的结构。'))
],['ST=I_V时，TS是W上的投影，其像为ImT、核为kerS。','更换单侧逆可能改变丢弃方向，但不会破坏对真实可生成记录的恢复。','代数恢复不自动保证最近性；完整双侧恢复才是同构。'],['left-right-inverse','orthogonal-projection','projection-decomposition'],19),

L('infinite-matrices','把一个矩阵无限延长，为什么原来的乘法公式可能突然不再合法？问题不在表格画不完，而在一行结果可能要求你相加无限多个数，却没有任何收敛约定。本篇为兴趣拓展。',[204,206],[
 s('two-spaces','All sequences and finitely supported sequences differ','无限坐标不等于允许无限配方','先选择矩阵准备作用在哪个空间。',
  callout('Sequence spaces for algebraic coordinates',t`Write Fᴺ for all sequences (x₀,x₁,…), and F⁽ᴺ⁾ for the subspace with only finitely many nonzero entries. The standard family (e₀,e₁,…) is a basis of F⁽ᴺ⁾, not of all Fᴺ under finite linear combinations.`),
  p('本课N包含0。无限维基的每个代数坐标列仍只有有限支持；一条任意无限非零序列通常不能写成标准基的有限线性组合。')),
 s('column-finite','The image of each basis vector is one matrix column','什么条件保证有限支持输入仍得到有限支持输出？','一列就是Aeⱼ。',
  callout('Column-finite matrices',t`A matrix A=(aᵢⱼ) indexed by N×N is column-finite if each column has finitely many nonzero entries. Such a matrix defines a linear map F⁽ᴺ⁾→F⁽ᴺ⁾ by ordinary finite column combinations.`),
  proof('Why column-finiteness is exactly the required condition','Consider the standard finite-support coordinate space.','Characterise matrices that act on it by finite column combinations.',[
   {title:'Use a single basis input',body:'If A maps F⁽ᴺ⁾ into itself, then Aeⱼ, its jth column, must have finite support for every j.',why:'每个标准基输入都是合法对象，其输出不能离开目标空间。'},
   {title:'Combine finitely many columns',body:'Conversely, a finite-support input uses only finitely many columns. A finite sum of finite-support columns still has finite support, so Ax is well-defined and lies in F⁽ᴺ⁾.',why:'一次只需有限求和，并且有限并的支持仍有限。'}
  ],'Column-finiteness expresses the finite linear-combination requirement of algebraic bases.')),
 s('examples','Too strict and too loose are both possible','无限单位阵为什么合法，全1矩阵为什么可能失败？','总条目数不是正确的限制指标。',
  p('无限单位阵有无穷多个非零条目，但每列只一个，因此是合法恒等算子。若要求整张矩阵只有有限个非零条目，就会错误排除它。'),
  p('全1矩阵的每列都无限非零；把e₀送进去得到全1序列，不在F⁽ᴺ⁾中。因此它不能作为该空间的自映射。不过它可把有限支持输入线性送到全部序列空间Fᴺ，这说明陪域选择很重要。')),
 s('all-sequences','Column-finiteness alone does not allow arbitrary input sequences','允许全部序列时，行求和又会遇到什么？','不能悄悄把代数有限和换成无穷级数。',
  p('若矩阵仅第一行全为1、其余全为0，每列只有一个非零项，所以能作用于F⁽ᴺ⁾。但把全1序列送进去，第一分量要求计算1+1+1+……，在纯代数约定中没有定义。'),
  p('若每行只有有限个非零项，则逐行公式可为任意序列定义输出到Fᴺ。这是一份充分条件；若希望使用更一般无限求和，还需指定数域、收敛空间与作用范围，不能仅凭写出Σ符号就宣告合法。')),
 s('composition','Composition remains safe for column-finite maps','为什么这类无限矩阵可以稳定复合？','一个列向量经过两阶段后仍是有限组合。',
  p('若A、B都列有限，B的第j列只用有限个基本输入方向；再作用A，就得到A的有限多列的有限线性组合。因此AB的第j列仍有限支持，所有乘积条目也只需有限求和。'),
  p('对更一般指标集合，矩阵可看成指标对到F的函数，每列仍要求有限支持，同样的论证适用。无限表格本身不是障碍，未经说明的无限运算才是。')),
 s('shifts','Finite-square cancellation fails in infinite dimension','为什么一侧逆不再强制另一侧也恢复？','同一个无限空间可以缺掉一份方向仍保持单射。',
  p('在F⁽ᴺ⁾上，右移R(x₀,x₁,…)=(0,x₀,x₁,…)单射却不满射；左移L(x₀,x₁,…)=(x₁,x₂,…)满射却不单射。二者都是列有限线性算子。'),
  m(t`LR=I,\qquad RL(x_0,x_1,x_2,\ldots)=(0,x_1,x_2,\ldots)\ne I(x_0,x_1,x_2,\ldots)\text{ in general}.`),
  p('所以无限同维中，单射不自动满射，一侧逆不自动双侧逆。有限矩阵的迹、行列式与算法也不能无条件照搬到无限情形；本篇只建立代数坐标与支持条件。'))
],['无限基的代数坐标采用有限支持，不能与所有序列空间混同。','列有限恰好保证按基列组合得到F⁽ᴺ⁾上的线性自映射；无限单位阵合法。','更大输入范围需要重新检查行求和；无限维移位给出单射与满射不等价的反例。'],['finite-dimensional','matrix-product','left-right-inverse'],20)
];
