import {p,m,callout,proof,table,section as s} from './lesson-types';
import {linearLesson as L} from './mth107-authoring';
import {linearOpenings} from './mth107-openings';
const t=String.raw;

export const linearDimensionLessons=[
L('finite-dimensional','一张平面里有无穷多个点，却只需要两种基本方向。有限维中的“有限”，限制的是表达全部对象所需的材料数量，而不是空间里对象的数量。',[51,54],[
 s('definition','Finite generators can describe infinitely many objects','有限材料与有限成员是两回事','系数变化可以产生无穷多个向量。',
  callout('Finite-dimensional space',t`A vector space V is finite dimensional if there exists a finite family whose span is V. If no such family exists, V is infinite dimensional.`),
  p('R²由e₁、e₂生成，即使它包含无穷多个向量。P₂(R)由1、x、x²生成，即使三个实系数各有无穷多种选择。有限维是一份可表达性的约束，不是一份对象计数。')),
 s('basis-exists','Remove redundant generators until none remain','为什么有限生成一定能得到有限基？','每次删除至少减少一项，过程必然停止。',
  proof('A finite spanning family contains a basis','Let (v₁,…,vₘ) span V.','Prove V has a finite basis.',[
   {title:'Start with the available generators',body:'If the family is independent, it is already a basis because it also spans V.',why:'基的两个要求已经同时成立。'},
   {title:'Delete a redundant vector when needed',body:'If the family is dependent, the dependence lemma allows removal of one vector without changing the span.',why:'删掉的是已能由其他材料替代的方向。'},
   {title:'Use finiteness to finish',body:'Repeat while dependence remains. The number of vectors strictly decreases, so the process ends at an independent spanning family, possibly the empty family when V={0}.',why:'不能在有限名单里无限次删除，终点既够用又无冗余。'}
  ],'Finite generation guarantees a finite basis.')),
 s('infinite-polynomials','No finite polynomial list can cover every degree','多项式空间为什么无限维？','有限材料存在共同的次数上限。',
  proof('The full polynomial space is infinite dimensional','Let P(F) be the space of formal polynomials over a field F.','Show no finite family spans P(F).',[
   {title:'Fix any proposed finite family',body:'Choose a nonnegative integer d bounding the degree of every nonzero polynomial in the family; zero polynomials cause no problem.',why:'有限多份材料总有一个共同次数上界。'},
   {title:'Track every possible combination',body:'Any finite linear combination of these polynomials has no nonzero coefficient above degree d.',why:'加法与缩放不能凭空创造原材料中没有的更高次项。'},
   {title:'Exhibit a missing target',body:'The formal polynomial x^(d+1) is outside the span. Since the proposed finite family was arbitrary, no finite spanning family exists.',why:'不是某一份材料表选坏了，而是任何有限材料表都会缺目标。'}
  ],'The unbounded degree creates infinitely many independent directions.')),
 s('finite-support','Infinite-dimensional vectors still use finite recipes','无限维不等于每个向量都写无限项','对象的表示规则与材料总量不同。',
  p('在P(F)中，1、x、x²……作为无限材料族生成所有多项式，但每个多项式只用有限个非零系数。无限维描述不存在统一的有限材料表，不是说单个对象必须涉及无限和。'),
  p('全部函数的空间更大，其中许多函数不能用有限个单项式表示。若使用无穷级数表达函数，需要另外说明收敛，而不是只靠无限维这三个字。')),
 s('subspaces','A subspace cannot hide unlimited independent directions','有限维环境会限制内部自由度','从独立族数量理解维数上界。',
  p('若V由m个向量生成，交换引理保证V中任意独立族最多m项。子空间U中的独立族也在V中，因此同样受此上界限制；不断添加U中的缺失方向，最终会得到U的一组有限基。'),
  p('这说明有限维空间的每个子空间也有限维。这个结论来自独立方向受限，不能只用“子集比原集合小”来替代线性证明。')),
 s('scope','Finiteness is what makes these procedures terminate','哪些结论真正用到了有限？','删除与逐步添加的停止性要有依据。',
  p('在有限维内，构造基、比较维数、把独立族扩充为基都能用有限步完成。对一般无限维空间，基的存在与任意扩充涉及选择公理等更深的集合论原则。'),
  p('本课主线先把有限维论证做清楚。遇到无限维例子时，保留有限线性组合的规则，另外检查每一步存在性与停止性是否仍然成立。'))
],['有限维限制生成材料数，不限制向量总数。','有限生成族可删去冗余成基；全体形式多项式因次数无界而无限维。','有限维使逐步删减与扩充过程有停止保证。'],['dimension','basis-extension'],17),

L('dimension',linearOpenings['la-dimension'].lead,[52,55],[
 s('freedom','Count independent choices rather than recorded entries','三个余额变化为什么只剩两个自由参数？','先用具体约束识别真正的独立选择。',
  ...linearOpenings['la-dimension'].paragraphs.slice(0,2).map(p)),
 s('definition','Dimension counts the vectors in a basis','为什么这个数字不依赖材料选法？','先证明基长度不变，定义才可靠。',
  callout('Dimension',t`For a finite-dimensional F-vector space V, $\dim_{\mathbb F}V$ is the number of vectors in any basis of V. All bases have the same finite length. In particular $\dim\{0\}=0$.`),
  p('这里的“任意一组基”需要定理支持。若换一组基可能改变长度，维数就只是某份材料表的属性，而不是空间本身的属性。交换引理正好排除这种不确定。')),
 s('well-defined','Compare two bases in both directions','基长度为什么必然相同？','一边使用独立性，另一边使用生成性。',
  proof('Basis length is intrinsic','Let B and C be finite bases of V, with lengths n and m.','Prove n=m.',[
   {title:'Use B as independent and C as spanning',body:'The exchange lemma gives n≤m.',why:'独立方向数量不能超过一份完整生成名单的长度。'},
   {title:'Reverse the roles',body:'C is independent and B spans, so m≤n.',why:'同一引理反向比较，不能只证明一个不等式。'},
   {title:'Combine the inequalities',body:'Thus n=m. If an alleged basis were infinite while a finite n-element basis exists, choosing n+1 of its vectors would contradict the exchange bound; hence every basis here is finite.',why:'同时排除无限基混入有限维空间的可能。'}
  ],'The basis length depends on the space and field, not the chosen basis.')),
 s('examples','Count parameters only after proving uniqueness','参数数量怎样变成维数？','冗余参数不能直接计入。',
  table(['Space','A basis','Dimension'],[['R³','e₁,e₂,e₃','3'],['P₂(R)','1,x,x²','3'],['{(x,y,z):x+y+z=0}','(1,0,−1),(0,1,−1)','2'],['{0}','empty family','0']]),
  p('若写成a(1,0)+b(2,0)，虽然有两个参数，实际只控制同一条横轴：a+2b相同就产生同一结果。参数必须既覆盖全部对象又没有冗余，才可直接拿数量当维数。')),
 s('field','A dimension needs its scalar field','同样的集合为什么会有两个正确答案？','系数规则改变会改变独立方向数。',
  p('C作为实空间需要1与i两份材料，dim_R C=2；作为复空间，只用1就能由复数系数表达全部元素，dim_C C=1。省略下标只是在数域已约定时简写，不代表它无关紧要。'),
  p(linearOpenings['la-dimension'].paragraphs[2])),
 s('equal-size','Equal dimension only gives equality inside a containment','同维不自动意味着同一个空间','子空间关系与维数必须一起用。',
  p('横轴和纵轴都一维，却不是同一子空间。若U⊆V且二者有限维、维数相同，才有U=V：U的一组基已经有dimV个独立向量，所以也生成V。'),
  p('后面“单射等价满射”的结论，也会依赖输入输出同维与有限维，不能只背下一个无条件的口号。'))
],['维数是固定数域上基的长度，交换引理保证它不依赖基选择。','参数数量只有在表达完整且唯一时才等于维数。','同维加上子空间包含才能推出相等；数域与有限维条件不可省。'],['basis-extension','dimension-formula','rank-nullity'],18),

L('basis-extension','已经找到几种彼此独立的表达材料，为什么还要推倒重来？有限维空间允许你把它们保留下来，只补真正缺少的方向，直到形成完整的基。',[54,55],[
 s('goal','Keep what is independent and add what is missing','扩充保留的是已有独立方向','不是把相关材料也强行一起保留。',
  callout('Basis extension theorem',t`Every linearly independent family in a finite-dimensional vector space V can be extended to a basis of V.`),
  p('前提是已经线性无关。若原名单含有冗余，再加任何向量也不会让那份旧零关系消失，因此不可能在保留全部原项的同时变成一组基。')),
 s('one-step','A vector outside the span adds exactly one independent direction','怎样挑新材料才不会引入冗余？','必须从原生成空间之外选取。',
  proof('Appending a vector outside the span',t`Let (v₁,…,vₖ) be independent and let w∉span(v₁,…,vₖ).`,'Prove (v₁,…,vₖ,w) is independent.',[
   {title:'Assume a zero relation',body:t`Suppose $\sum a_iv_i+bw=0$. If b≠0, solving gives $w=-\sum(a_i/b)v_i$, contradicting the choice of w.`,why:'非零新系数会迫使新材料其实来自旧span。'},
   {title:'Use the original independence',body:'Thus b=0. The remaining relation among the original v-vectors forces every aᵢ=0.',why:'新项系数清零后，旧族仍受原独立性控制。'}
  ],'A genuinely missing direction can be added without losing independence.')),
 s('termination','Why must the extension process finish?','有限维给出可添加次数的上限','每次增加一份独立方向，不能无限继续。',
  proof('Basis extension by finite augmentation',t`Let dimV=n and let the initial independent family have k elements.`,'Construct a basis containing that family.',[
   {title:'Check whether anything is missing',body:'If the current span is V, the independent family is already a basis. Otherwise choose w outside the current span.',why:'生成失败的定义恰好提供一个尚未能表示的目标。'},
   {title:'Append without losing independence',body:'Use the preceding lemma to append w. Repeat whenever the span is still proper.',why:'每次只补缺口，保留已有向量。'},
   {title:'Use the dimension bound',body:'An independent family in V has at most n elements. Therefore after at most n−k additions the process must span V; otherwise another independent vector could be appended beyond the bound.',why:'停止不是凭经验，而是由独立族数量上界强制发生。'}
  ],'The original family is preserved inside a basis.')),
 s('worked','Complete a concrete direction in three dimensions','一份可验证的扩充结果','仍需检查新族的独立与覆盖。',
  p(t`在R³保留v₁=(1,1,0)，可以加入v₂=(1,−1,0)、v₃=(0,0,1)。任意(x,y,z)都有表示`),
  m(t`(x,y,z)=\frac{x+y}{2}v_1+\frac{x-y}{2}v_2+zv_3.`),
  p('逐分量也能验证系数唯一，因此形成基。补法不唯一；加入其他不在当前生成空间中的方向，也可能得到另一组合法基。')),
 s('size-n','At the full dimension, one condition is enough','什么时候只查生成或只查无关就够？','必须先知道空间维数，且名单长度刚好。',
  p('在n维空间中，n个无关向量必为基，否则还能再添一个，超出上界。n个生成向量也必为基，否则删去一项后仍生成，却会与n个独立基方向的交换下界矛盾。'),
  p('若向量数量不是n，这个快捷结论不成立；一条线在R²里的一项独立族仍不生成整个平面。')),
 s('complement','The added vectors identify a complementary space','扩充怎样给出补空间？','把一组全基拆成旧方向与新方向。',
  p('若先取子空间U的基，再扩充成V的基，新加入向量的生成空间W满足V=U⊕W。覆盖来自全基，零交来自整组基的无关。'),
  p('因此补空间存在与基扩充是同一份结构的两个视角。选不同新增方向，会得到不同的补空间，而不是一个唯一的“剩余集合”。'))
],['独立族可以通过逐次添加旧span之外的向量扩充成基。','有限维限制添加次数，保证过程结束。','n维空间中，恰有n项时，生成或无关任查一个即可推出是基。'],['complements','dimension-formula'],18),

L('dimension-formula','两个团队的能力有重叠，把人数直接相加会重复计算；子空间的方向也一样。和空间的维数等于两边相加，再减去共同方向，但这里要数的是独立方向，不是向量名单长度。',[55,57],[
 s('overlap','Two planes need not provide four directions','为什么两个二维平面合起来只有三维？','共享方向被两边各计算了一次。',
  p(t`在R³取U=span{e₁,e₂}、W=span{e₂,e₃}。U+W=R³，而U∩W=span{e₂}。两边各二维，合起来三维，少掉的那一维正是重复出现的e₂方向。`),
  p('团队类比只提示重复计数的直觉；真正计数时，需要用基把“共同方向”与“各自新增方向”分开，不能直接数集合中的向量。')),
 s('statement','State the finite-dimensional identity','维数公式的适用范围','需要共同环境空间与有限维。',
  callout('Dimension formula',t`For finite-dimensional subspaces U,W of a common vector space, $\dim(U+W)=\dim U+\dim W-\dim(U\cap W)$.`),
  p('两边都是子空间时，交与和才有对应的线性结构。任意两份向量名单、一般曲线或非线性约束集合，不能只因为外形相似就套公式。')),
 s('construction','Start with the shared basis and extend on both sides','怎样让重叠只出现一次？','先给共同方向统一命名。',
  p(t`取U∩W的一组基 $(c_1,\ldots,c_k)$。分别扩充为U的基 $(c_1,\ldots,c_k,u_1,\ldots,u_r)$ 和W的基 $(c_1,\ldots,c_k,w_1,\ldots,w_s)$。候选的和空间基只保留一份c族：`),
  m(t`\mathcal B=(c_1,\ldots,c_k,u_1,\ldots,u_r,w_1,\ldots,w_s).`)),
 s('proof','The combined list is a basis','为什么这个计数名单确实无冗余？','不能只证明生成，还要检查无关。',
  proof('Basis proof of the dimension formula',t`Let $(c_1,\ldots,c_k)$ be a basis of $U\cap W$, extended by $(u_1,\ldots,u_r)$ to a basis of U and by $(w_1,\ldots,w_s)$ to a basis of W. Let B be the concatenated c,u,w list.`,t`Show B is a basis of $U+W$ and count its length.`,[
   {title:'Span the sum',body:t`Every $u\in U$ expands in the c,u list and every $w\in W$ expands in the c,w list. Thus $u+w$ expands in the combined list B.`,why:'任何和空间元素都能由候选材料表达。'},
   {title:'Move the extra U part into the intersection',body:t`Suppose $\sum a_ic_i+\sum b_ju_j+\sum d_lw_l=0$. Then $h=\sum b_ju_j$ lies in U and, by rearranging the relation, also in W. Hence $h\in U\cap W$ and $h=\sum e_ic_i$.`,why:'只有同时属于两边的部分，才可能造成跨两份新增材料的抵消。'},
   {title:'Apply independence on each side',body:t`The U-basis relation $\sum b_ju_j-\sum e_ic_i=0$ forces every $b_j$ and $e_i$ to be zero. The remaining W-basis relation forces every $a_i$ and $d_l$ to be zero. Thus B is independent.`,why:'先用U的基清掉新增U项，再用W的基清掉其余项。'},
   {title:'Count once rather than twice',body:t`$\dim(U+W)=k+r+s=(k+r)+(k+s)-k=\dim U+\dim W-\dim(U\cap W)$.`,why:'共同的k项在两边维数相加时被计算了两次。'}
  ],'The overlap correction follows from an explicit basis, not just a picture.')),
 s('consequences','A dimension count can force overlap','公式不只用来算一个数字','超过环境容量的方向必须共享。',
  p(t`因U+W⊆V，若V有限维，则 $\dim(U\cap W)\ge\dim U+\dim W-\dim V$。R³里的两个二维子空间至少交于一维，不可能只交于零。`),
  p('若W⊆U，公式给dim(U+W)=dimU；若交为零，则维数直接相加。极端情形帮助确认公式里减掉的确实是交，而不是并。')),
 s('three-spaces','Do not copy set inclusion-exclusion to arbitrary sums','三个子空间能直接照搬容斥吗？','集体冗余不只由成对交决定。',
  p('R²里的三条不同过原点直线，任意两条交都为零，三重交也为零，但总和仍只有二维。若照搬集合的三项容斥，会错误得到3。'),
  p('需要时可以先把U+W当成一个子空间，再与Z应用两项公式；新的交(U+W)∩Z会记录仅靠成对交看不见的集体关系。'))
],['和空间维数要减去交空间维数，重叠只计算一次。','证明通过先取交的基，再分别扩充，得到无冗余的和空间基。','不能把两项公式无条件改成三项集合容斥。'],['direct-dimension','rank-nullity'],20),

L('direct-dimension','两份独立能力能够无歧义地拼起来，它们的方向数量才可以直接相加。直和的维数公式，是唯一分解在计数上的表现。',[57,58],[
 s('statement','No overlap means no correction term','直和为什么让维数直接相加？','排除共享方向以后，不再重复计数。',
  callout('Dimension of a direct sum',t`If $V=U\oplus W$ is finite dimensional, then $\dim V=\dim U+\dim W$. More generally, for a finite direct sum $V=U_1\oplus\cdots\oplus U_r$, dimensions add.`),
  p('关键在⊕，不是看到加号就相加。普通的和可能让同一方向在两边重复，直和用唯一分解消除了这份冗余。')),
 s('basis-proof','Join bases from the two parts','两份基怎样变成全空间的一份基？','生成与独立都来自直和条件。',
  proof('Concatenated bases for a direct sum','Let Bᵤ be a basis of U, B𝑤 a basis of W, and V=U⊕W.','Prove the concatenated family is a basis of V.',[
   {title:'Span all of V',body:'Every v=u+w expands using the two bases, so their combined list spans V.',why:'直和首先保证每个目标有两部分分解。'},
   {title:'Separate a zero relation',body:'Any zero relation in the combined list can be grouped as u+w=0 with u∈U,w∈W. Since zero also has decomposition 0+0, uniqueness gives u=w=0.',why:'先用直和唯一性拆开跨空间的抵消。'},
   {title:'Use each basis independently',body:'The coefficients within u and within w must each be zero by the independence of their respective bases.',why:'再分别清掉内部可能的冗余。'},
   {title:'Count the list',body:'The basis length is the sum of the two original basis lengths, so dimV=dimU+dimW.',why:'合并名单中没有重叠方向需要再减。'}
  ],'Unique decomposition turns two coordinate recipes into one complete recipe.')),
 s('converse','A dimension equality needs the sum hypothesis','只看到维数相加，还能断言直和吗？','必须保证两边确实共同覆盖目标。',
  p('在R²里取U=W=横轴，dimU+dimW=2=dimR²，但U+W仍是横轴，当然不是R²的直和。数字碰巧相等，不提供覆盖。'),
  p(t`若已知V=U+W且有限维，再有dimV=dimU+dimW，维数公式才推出dim(U∩W)=0，从而交只有零，得到直和。`)),
 s('coordinates','The dimension count reflects separated parameters','每份参数为什么能单独归属？','一个空间的配方分成各部分的配方。',
  p(t`例如R³=span{e₁,e₂}⊕span{e₃}，目标(x,y,z)有两部分(x,y,0)与(0,0,z)。前两项参数属于平面，最后一项属于补线，正好2+1=3。`),
  p('如果把补线换成斜线，只要仍是直和，维数相加不变；几何角度改变的是分解的具体坐标，不改变各部分独立方向数量。')),
 s('many','Several summands need collective uniqueness','多份空间为什么不能只逐对检查？','整体零关系决定总参数是否冗余。',
  p('R²中的span{e₁}、span{e₂}、span{e₁+e₂}成对零交，却不能把维数相加成3。第三条线由前两条合成，产生集体冗余。'),
  p('有限个子空间的真正直和要求任意跨空间零和都逐项为零。满足这个条件后，把各组基拼在一起的证明才可以原样推广。')),
 s('maps','Rank–nullity will count a hidden decomposition','从直和计数走向映射的信息分配','核外面的补空间与像线性对应。',
  p('有限维线性映射T的核可选一个补空间W，使V=kerT⊕W。T限制到W后，与像建立线性一一对应，因此输入维数拆成核维数与像维数。'),
  p('这里核与W在输入空间，像在输出空间。秩—零度定理是一份维数账，不是无条件写V=kerT⊕ImT；后一句通常连所在空间都不一致。'))
],['直和允许把各部分的基拼成全空间基，因而维数相加。','反推直和时，维数等式还需要和确实覆盖V的前提。','多部分需要整体唯一分解；核与像不能无条件写成输入空间的直和。'],['rank-nullity','projection-decomposition'],17)
];
