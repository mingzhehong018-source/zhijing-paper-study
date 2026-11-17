import {p,m,callout,proof,table,section as s} from './lesson-types';
import {linearLesson as L} from './mth107-authoring';
import {linearOpenings} from './mth107-openings';
const t=String.raw;

export const linearBasisLessons=[
L('linear-combination','先沿一个方向走几份，再沿另一个方向走几份，就能得到一份合成位移。线性组合把这种“各取多少再叠加”的配方写成统一形式，向量可以是位移，也可以是整条函数。',[42,44],[
 s('recipe','Choose coefficients and add the contributions','材料固定，配方由系数决定','一次组合只使用有限多个非零系数。',
  callout('Linear combination',t`For vectors $v_1,\ldots,v_k$ in an F-vector space, a linear combination is a vector $\sum_{j=1}^k a_jv_j$ with $a_j\in\mathbb F$. For an infinite family, only finitely many coefficients are nonzero.`),
  p('aⱼ说明第j份材料使用多少。零系数表示不用，负系数表示取相反方向再缩放；系数不必非负，也不必加起来等于1。这与某些实际混合比例约束不同。')),
 s('worked','Read a concrete recipe','从符号回到一份可核对的结果','每个分量必须同时满足组合关系。',
  p(t`在R²取u=(1,1)、w=(1,−1)。则 $2u+3w=(5,-1)$。第一分量是2+3，第二分量是2−3；不能只看其中一项吻合，就说整份向量已被表示。`),
  m(t`au+bw=(a+b,a-b).`),
  p('这条等式也可反过来读：若想表示目标(x,y)，需要同时解决a+b=x、a−b=y。线性组合给出配方语言，是否有解、是否唯一则是接下来的问题。')),
 s('not-arrows','The same recipe applies to polynomials','对象换了，组合动作没有变','按空间定义的加法与缩放执行。',
  p(t`取p(x)=1+x、q(x)=1−x。则2p−q=1+3x。这里的向量是整条多项式；结果不是只在某个x算出的一个数，而是新的多项式对象。`),
  p('若材料是同尺寸矩阵，就逐位置执行同一系数配方；若是同域函数，就逐点执行。不要把“线性组合”误解成只对坐标箭头成立的特殊操作。')),
 s('allowed','Extra coefficient restrictions change the construction','为什么线性组合不是任意一种混合？','负系数与无限求和需要各自说明。',
  p(t`若要求aⱼ≥0，得到的是锥组合；再要求Σaⱼ=1，得到凸组合。它们可以描述不同应用，但通常不覆盖完整线性生成空间，例如非负倍的(1,0)到不了(−1,0)。`),
  p('代数向量空间也没有自动允许无穷多项相加。写出无限级数以后，需要额外说明在哪个意义下收敛；有限支持的定义正是为了不提前引入这些问题。')),
 s('zero','The zero recipe and a nontrivial zero recipe differ','组合成零是否意味着全部没用？','冗余会让不同材料互相抵消。',
  p(t`全部系数为零，总能得到零向量。但若u=(1,0)、w=(2,0)，则2u−w=0也成立，其中系数不是全零。这是材料之间的一份线性关系。`),
  p('后面的线性无关专门排除非平凡零关系。它不是禁止出现零结果，而是要求零结果只能来自全部零系数。')),
 s('next','One recipe, all reachable results, unique recipes','从一次组合走向三个核心概念','把存在与唯一分开思考。',
  p('一次线性组合是一份具体结果；把所有合法配方的结果收集起来，得到Span；问同一结果是否可能有两份系数，进入Independence；当全部目标可达且配方唯一，就得到Basis。'),
  p('这条主线让定义彼此连接：材料、配方、可达范围、冗余、完整描述系统，并不是五个各自独立的新名词。'))
],['线性组合先选允许数域里的系数，再做有限次叠加。','系数可以为负，不要求和为1；额外限制会改变可达范围。','非平凡零配方记录材料之间的冗余。'],['span','independence'],14),

L('span',linearOpenings['la-span'].lead,[42,45],[
 s('directions','More commands need not add a direction','指令数量与可达范围不同','先用移动模型识别什么才算新增能力。',
  ...linearOpenings['la-span'].paragraphs.slice(0,2).map(p)),
 s('definition','Collect all finite recipes','生成空间到底收集了什么？','既包含原材料，也包含一切有限线性组合。',
  callout('Span and spanning',t`For $S\subseteq V$, $\operatorname{span}(S)$ is the set of finite linear combinations of elements of S. A family spans V if its span equals V. The convention is $\operatorname{span}(\varnothing)=\{0_V\}$.`),
  p('“S生成V”是对整个V的承诺。证明一个目标能表示，只说明它属于span(S)；不能由一个成功例子推出全部目标都能表示。空族通过空组合仍生成零空间。')),
 s('minimal','Why is the span the smallest containing subspace?','线性组合怎样产生最小子空间？','先证明自己合法，再证明无法比它更小。',
  proof('Minimality of the span','Let S be a subset of an F-vector space V.','Prove span(S) is the smallest subspace containing S.',[
   {title:'Check the subspace condition',body:'The zero combination gives 0. A linear combination of two finite combinations is another finite combination, after grouping the finitely many terms. Hence span(S) is a subspace.',why:'有限项的组合仍有限，所有运算都合法。'},
   {title:'Keep the original materials',body:'Every s∈S equals 1·s, so S⊆span(S).',why:'原材料是最简单的一项配方。'},
   {title:'Compare with any containing subspace',body:'If U is a subspace containing S, closure forces U to contain every finite linear combination of S. Thus span(S)⊆U.',why:'任何保留这些材料的线性世界，都不能排除它们合法合成的结果。'}
  ],'The span adds exactly the combinations forced by linear closure.')),
 s('general-target','Solve for a completely arbitrary target','怎样证明两份材料生成整个平面？','不是画两个方向就结束，而是给出一般系数。',
  p(t`在R²取u=(1,1)、w=(1,−1)。对任意(x,y)，解a+b=x、a−b=y，得到a=(x+y)/2、b=(x−y)/2。于是每个目标都有配方：`),
  m(t`(x,y)=\frac{x+y}{2}(1,1)+\frac{x-y}{2}(1,-1).`),
  p('这里证明生成只需要配方存在；系数唯一是额外可以继续证明的性质，不应在概念上合并成同一要求。')),
 s('enlargement','A new vector helps exactly when it lies outside the old span','什么才算真正新增方向？','已经能拼出的材料不会扩展能力。',
  p(t`若w∈span(S)，则span(S∪{w})=span(S)：把任何配方里的w换回原材料，就没有新增结果。若w不在旧span中，它自己就成为一个原先到不了的新目标，所以范围严格扩大。`),
  p('因此机器人增加一百条与原方向平行的指令，能力仍可能只是一维。真正重要的是新增材料与原来的生成空间之间的关系。')),
 s('redundancy','Spanning does not guarantee uniqueness','够用不等于没有重复','完整材料表也可能带着多余项目。',
  p(t`R²里的族(e₁,e₂,e₁+e₂)生成整个平面，但第三项能由前两项组合出来，导致同一向量有不同配方。它生成，却不是基。`),
  p('回到移动模型：Span只回答能到哪里。若还想从最终位置唯一反推出各指令用量，就要再排除线性冗余。'))
],['Span收集全部有限线性组合，是包含材料的最小子空间。','生成要求每个目标都有表示，但不保证表示唯一。','向旧span外加入材料才会扩大可达范围。'],['independence','basis','finite-dimensional'],17),

L('independence',linearOpenings['la-independence'].lead,[45,48],[
 s('new-information','A new column may repeat old information','总分列为什么没有增加一份独立记录？','用精确关系识别冗余。',
  ...linearOpenings['la-independence'].paragraphs.slice(0,2).map(p)),
 s('definition','Only the trivial recipe may produce zero','线性无关究竟禁止什么？','不能把“能得到零”误当作失败。',
  callout('Linear independence',t`A family $(v_i)$ is linearly independent if every finite relation $\sum_i a_iv_i=0_V$ forces all aᵢ=0. It is dependent if there exists such a relation with at least one nonzero coefficient.`),
  p('全零系数总能给出零结果，所以无关不能说“没有零组合”。无关排除的是使用了非零系数却相互抵消的配方；这正是材料可以被其他材料替代的信号。')),
 s('example','Check every coefficient in a zero relation','二维里怎样直接验证？','让系数先保持任意。',
  p(t`在R²中，若a(1,1)+b(1,−1)=0，则a+b=0、a−b=0，相加得2a=0，因此a=b=0。这两向量线性无关。若改成(1,1)、(2,2)，则2(1,1)−(2,2)=0，立即得到相关。`),
  p('两向量互不为数倍可用于检查两项族；三项或更多时，不能只逐对比较，因为第三个方向可能是前两个的和。必须检查整份族的线性关系。')),
 s('uniqueness','Zero relations explain duplicate recipes','为什么无关等价于配方唯一？','把两份相同结果的表达式相减。',
  proof('Independence and unique coefficients','Let (v₁,…,vₙ) be a finite family.', 'Show independence iff each vector in its span has a unique coefficient tuple.',[
   {title:'Compare any two recipes',body:t`If $\sum a_jv_j=\sum b_jv_j$, subtract to obtain $\sum(a_j-b_j)v_j=0$. Under independence, every aⱼ−bⱼ=0.`,why:'所有可能的配方冲突都会转成零关系。'},
   {title:'Use the already known recipe for zero',body:'Conversely, if coefficients are unique, a zero relation must agree with the all-zero coefficient tuple. Thus every coefficient in it is zero.',why:'零向量本来就有一份全零配方，不能再有第二份。'}
  ],'Independence makes a representation unique wherever a representation exists.')),
 s('limits','Unique where reachable does not mean all targets are reachable','没有冗余仍可能缺少材料','存在性属于生成的职责。',
  p('R²里只有(1,0)的一项族线性无关，但到不了(0,1)。因此无关保证的唯一性只针对它已经能表示的向量，并不替你保证整个空间都能表示。'),
  p('含零向量的族必相关；重复同一向量也必相关。空族则无关，因为没有任何非平凡有限关系可供构造；它只生成零空间。')),
 s('statistical','Linear dependence is not statistical dependence','“信息独立”的类比止于哪里？','本篇检查的是精确代数关系。',
  p(linearOpenings['la-independence'].paragraphs[2]),
  p('实际数据近似满足关系，与数学上的精确相关还不同。数值计算可能需要容差或奇异值来讨论近似冗余，但本篇定义中的等号是精确等号。'))
],['无关排除非全零系数的零关系；相关只需一份这样的证据。','无关保证可表示目标的系数唯一，不保证覆盖整个空间。','线性无关不是概率意义上的独立，也不是简单的逐对不成比例。'],['basis','basis-exchange'],17),

L('coordinates','同一个地点可以用东、北位移描述，也可以用两条斜方向描述。坐标是一份按指定材料和顺序写出的配方，不是对象天生刻着的一串唯一数字。',[48,51],[
 s('definition','A coordinate tuple names the coefficients','先固定有序基，再谈坐标','存在与唯一由基保证。',
  callout('Coordinates in an ordered basis',t`Let $\mathcal B=(b_1,\ldots,b_n)$ be a basis of V. For $v=\sum_{j=1}^n c_jb_j$, define $[v]_{\mathcal B}=(c_1,\ldots,c_n)^T\in\mathbb F^n$.`),
  p('如果材料不生成，某些对象没有坐标；如果材料相关，某些对象有多份系数。只有基把这两个问题同时排除，坐标才是一套对全部V有效的可靠记录。')),
 s('worked','Solve for the recipe rather than copying components','标准分量不是所有基下的坐标','先写组合方程，再逐项求系数。',
  m(t`\mathcal B=((1,1),(1,-1)),\quad(3,2)=\frac52(1,1)+\frac12(1,-1),\quad[(3,2)]_{\mathcal B}=\begin{pmatrix}5/2\\1/2\end{pmatrix}.`),
  p('(3,2)是标准坐标下写出的目标，(5/2,1/2)是B下的材料用量。把两者都当成同一套方向下的向量分量，就会误以为对象改变了。')),
 s('order','The order of the basis is part of the code','交换材料位置以后，系数也要交换','名字与顺序共同确定解码方式。',
  p(t`若把B改成C=((1,−1),(1,1))，同一目标的坐标变为(1/2,5/2)。若保留旧系数却用新顺序解码，得到的是(3,−2)，已经不是原目标。`),
  p('因此传递坐标时不能只传一串数字，还要注明基或双方共同约定。对于矩阵表示，输入端和输出端的基都需要交代。')),
 s('linearity','The coordinate map preserves combinations','为什么坐标能把抽象对象变成数字列计算？','相同材料下，合成只需合成系数。',
  proof('The coordinate map is a linear bijection',t`Let B be a basis of V and let $\Phi_B(v)=[v]_B$.`,t`Prove $\Phi_B:V\to\mathbb F^n$ is linear and bijective.`,[
   {title:'Combine expansions',body:t`If $u=\sum a_jb_j$ and $v=\sum c_jb_j$, then $\alpha u+v=\sum(\alpha a_j+c_j)b_j$. Uniqueness gives $[\alpha u+v]_B=\alpha[u]_B+[v]_B$.`,why:'系数逐项组合，仍使用同一有序基。'},
   {title:'Reach every tuple',body:'For any tuple (cⱼ), the vector Σcⱼbⱼ has exactly that tuple as coordinates.',why:'每份数字配方都有合法的向量结果。'},
   {title:'Distinguish vectors',body:'If [u]_B=[v]_B, reconstructing from the same coefficients gives u=v.',why:'基的解码不会把两份对象混淆。'}
  ],'Coordinates give a reversible linear translation between V and Fⁿ.')),
 s('functions','A polynomial can have coordinates too','坐标并不要求对象本来就是数字列','选择基本材料以后，抽象对象一样可编码。',
  p(t`在P₂(R)取B=(1,x,x²)，多项式p=2−x+3x²的坐标是(2,−1,3)。若顺序改成(x²,1,x)，坐标变为(3,2,−1)。`),
  p('多项式和数字列仍是不同类型的对象，只是被坐标映射建立了线性对应。这个对应保留线性组合，不自动保留你另行选择的长度、内积或单位。')),
 s('next','Matrices describe what happens to coordinates','从记录对象，走到记录变换','矩阵的列将记录基方向的去向。',
  p('给线性映射的输入、输出都选好基以后，只需记录每个输入基向量被送到哪里，就能算出任意对象变换后的输出坐标。这是矩阵表示的来源。'),
  p('换基修改的是描述方式；主动把对象旋转或拉伸则修改对象本身。两件事常使用相似的矩阵记号，解释时要先说清正在改变什么。'))
],['坐标是相对于一组有序基的系数，必须连同基一起读。','坐标映射是线性双射，允许抽象对象转成数字列计算。','换描述方式与真正改变对象，是不同操作。'],['matrix-representation','change-basis'],16),

L('basis-exchange','一份材料表很长，不代表每一项都必要。如果某一项已能由其他材料拼出，删掉它并不会损失能力；反过来，想保留新的独立方向，也可以替换旧材料而不破坏覆盖。',[51,54],[
 s('removal','A dependency identifies a removable vector','零关系怎样告诉你哪项多余？','挑一个非零系数，把对应材料解出来。',
  callout('Linear dependence lemma',t`If a finite family $(v_1,\ldots,v_k)$ is dependent, some vⱼ lies in the span of the remaining vectors. Removing that vⱼ leaves the span unchanged.`),
  p('这个结论需要的是一份明确的非平凡零关系。不是随便删任何向量都行，而是删掉某个在该关系中系数非零、因而可以被解出的向量。')),
 s('proof-removal','Solve the relation and substitute it back','删掉以后为什么没有遗漏？','把旧配方中被删的部分换成其余材料。',
  proof('Removing a redundant vector',t`Suppose $\sum_{i=1}^k a_iv_i=0$ and aⱼ≠0.`, 'Prove deletion of vⱼ preserves the span.',[
   {title:'Express the chosen vector using the others',body:t`Divide by aⱼ to obtain $v_j=-\sum_{i\ne j}(a_i/a_j)v_i$.`,why:'数域里非零系数可逆，因此能合法解出该向量。'},
   {title:'Replace it in an arbitrary recipe',body:'Any combination Σcᵢvᵢ can have cⱼvⱼ replaced by the expression above, yielding a combination of the remaining vectors.',why:'不是只救回某个目标，而是救回任意旧目标。'},
   {title:'Check the reverse inclusion',body:'Every combination of the remaining vectors was already a combination of the original family, using coefficient 0 at position j.',why:'双包含确认两个生成空间完全相同。'}
  ],'A vector with a nonzero coefficient in a dependency can be removed without reducing the span.')),
 s('worked','Remove the sum rather than a needed direction','一个三项材料表可以缩成两项','删除选择有依据。',
  p(t`族(e₁,e₂,e₁+e₂)中，e₁+e₂−(e₁+e₂)=0，第三项可删。若要保留第三项，也可以删e₁，因为e₁=(e₁+e₂)−e₂。两种不同基都能描述R²。`),
  p('有限生成族只要仍相关，就还能删一项。每次数量减少，所以过程会停止；最后既生成又无关，便得到一组基。这给有限维空间的基存在性一份构造说明。')),
 s('exchange','Independent families cannot be longer than spanning families','为什么独立方向数量受到材料总数限制？','逐个换入想保留的独立向量。',
  callout('Finite exchange lemma',t`If $(v_1,\ldots,v_k)$ is independent and $(w_1,\ldots,w_m)$ spans V, then k≤m. Moreover, the v-vectors can replace k of the w-vectors while the resulting family still spans V.`),
  p('这不是靠“看起来维数应该如此”来证明，因为维数的可靠定义正要由它建立。关键是每换入一个独立方向，都能删掉一个旧方向，同时保持覆盖。')),
 s('proof-exchange','Replace one old direction at a time','换入时为什么总能找到一个旧项移走？','独立性防止新方向只靠已保留项表示。',
  proof('Finite exchange argument','Let the v-family be independent and the finite w-family span V.','Prove the exchange lemma.',[
   {title:'Maintain a spanning family',body:'After inserting v₁,…,vⱼ₋₁, suppose these vectors together with the remaining original w-vectors still span V. Express vⱼ using that spanning family.',why:'归纳维持覆盖，下一份独立向量才一定有表示。'},
   {title:'Find a nonzero old coefficient',body:'At least one remaining w-vector has a nonzero coefficient. Otherwise vⱼ would lie in span(v₁,…,vⱼ₋₁), contradicting independence.',why:'新向量不能只由已保留的新向量拼出。'},
   {title:'Solve and replace',body:'Solve this expression for a w-vector with nonzero coefficient. Remove that w-vector and insert vⱼ; the deleted vector can be reconstructed, so spanning is preserved.',why:'每一步用一换一，且不损失任何原先可达目标。'},
   {title:'Count the available replacements',body:'After m replacements, the m inserted v-vectors span V. A further independent v-vector cannot exist outside their span. Thus k≤m, and the process works for all k insertions.',why:'独立性与完整覆盖共同阻止换入次数超过原材料数。'}
  ],'An independent family fits inside any finite spanning budget.')),
 s('dimension','Exchange makes the number of basis directions intrinsic','为什么这一步是维数理论的支点？','把两组基互相比较。',
  p('若B和C都是基，B无关而C生成，交换引理给|B|≤|C|；反过来给|C|≤|B|。于是两组有限基有相同长度，维数才不依赖你选择哪套材料。'),
  p('删除、扩充与交换是三种相连动作：删冗余保住覆盖，添缺口保住独立，交换让你既保留想要的方向，又维持整个空间的表达能力。'))
],['非平凡零关系能解出一项冗余材料，删去它不改变span。','有限相关生成族可逐次删除成一组基。','交换引理证明独立族长度不超过生成族长度，为维数不依赖基提供依据。'],['finite-dimensional','dimension','basis-extension'],21)
];
