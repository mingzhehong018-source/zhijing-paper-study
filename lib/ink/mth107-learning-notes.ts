import {callout,p,type LessonSection} from './lesson-types';

// Deliberate pauses at conceptual hinges, rather than a mandatory exercise template.
const notes:Record<string,{after:string;question:string;answer:string;returnToOpening:string}>={
 'vector-space':{after:'example',question:'把“次数不超过2”换成“次数恰好为2”，多项式还能共享这套线性结构吗？先想一个会让它离开集合的操作。',answer:'不能。例如x²与−x²相加得到零多项式，已经不再是恰好二次；乘零也会离开集合。决定能否共享理论的，是叠加与缩放能否在集合内一致进行，不是对象都叫多项式。',returnToOpening:'现在回看声音、矩阵与多项式：我们没有把它们想象成同一种物体，而是抽出了共同的操作规则。以后使用“生成”“无关”“线性映射”时，先确认这些规则真的成立；长度与角度还需要另外加入内积。'},
 'independence':{after:'example',question:'已有e₁=(1,0)、e₂=(0,1)，再记录e₁+e₂。新的一项与前两项都不平行，为什么仍没有增加独立方向？',answer:'因为第三项由前两项精确重建：e₁+e₂−(e₁+e₂)=0，对应系数(1,1,−1)并非全零。删掉第三项不改变可表达范围。逐对不平行没有排除整份记录中的冗余，这与统计上随机变量是否独立是两回事。',returnToOpening:'回到开头的总分记录：总分可能方便阅读，却能由各项分数算出，因此没有增加一条独立的线性记录。“无关”衡量的是现有材料中有无可精确替代的项；能否覆盖全部目标，还要另外检查生成性。'},
 'matrix-representation':{after:'derivative',question:'在求导矩阵里，第三列(0,2)到底是输入x²，还是输出2x？为什么只有两行，却有三列？',answer:'第三列是D(x²)=2x在输出基(1,x)下的坐标，不是x²本身。三列分别登记三份输入基材料的去向；两行是每个输出所需的两项坐标。Col(A)记录可到达输出的坐标，不能拿它代替三维输入空间。',returnToOpening:'所以开头说“每列是一份材料的去向”，精确意思是：输入基确定材料，映射处理材料，输出基把结果编码成一列。只要说清这三件事，箭头、函数或多项式的矩阵都能用同一种方式读懂。'},
 'change-basis':{after:'worked',question:'同一段记录从(3,2)改写成(5/2,1/2)，什么变了、什么没变？把后一对数字直接当作原来的左右声道，还算仅仅换基吗？',answer:'改变的是描述同一对象的系数；(5/2)(1,1)+(1/2)(1,−1)仍重建出(3,2)。如果不经过这套基的解码，直接把新系数当旧基系数使用，就改变了所描述的对象。换基必须把坐标数值与对应的基一起理解。',returnToOpening:'回到中间、侧边声道：M与S不是把左右声道随意改小，而是改用“共同部分”和“差异部分”两种材料记录同一声音。P负责解码，P⁻¹负责重新编码；P⁻¹AP则把这两次翻译接在同一个处理规则的两端。'},
 'cauchy-schwarz':{after:'residual',question:'若u=−2v且v≠0，匹配方向相反，不等式还会取等号吗？先判断“剩余部分”有没有消失。',answer:'仍取等号：内积的绝对值消去了负号，且u全部来自模板方向，残差为零。取等号要求线性相关，不要求u=v或同向；复数情形也允许任意复数倍。“匹配”的类比在这里比较的是同一条线上的分量大小。',returnToOpening:'开头的“匹配上限”现在有了具体原因：模板方向的分量与垂直残差共同组成原对象，前者不能比整体拥有更多长度平方。只有没有剩余部分时，才把这个上限用满；这正是等号条件的来源。'},
 'gram-schmidt':{after:'worked',question:'如果只把v₁、v₂分别除以自身长度，不先做减法，能得到同一平面的标准正交基吗？',answer:'不能。原来v₁·v₂=1，分别归一化以后内积仍非零，缩放没有消除方向重叠。减去(1/2,1/2,0)才让v₂剩下(1/2,−1/2,1)，它垂直旧方向；最后归一化只负责把长度变成1。',returnToOpening:'回到“新增测量方向”：算法没有把第二份记录直接抛弃，而是把它拆成已有方向的贡献与真正新增的残差。保留旧方向与残差，就仍能重建全部原记录。正交化解决重叠，归一化解决尺度，两步各有职责。'},
 'generalised-eigenvector':{after:'worked',question:'e₂是这里的广义特征向量，是否意味着T²e₂=0？请先区分“反复执行原规则”与“扣掉共同倍率后的作用”。',answer:'不是。这里Te₂=e₁+2e₂，T²e₂=4e₁+4e₂，完全没有归零。归零的是N²e₂，其中N=T−2I。广义特征向量描述共同缩放之外的有限层耦合，并不承诺原系统本身最终消失。',returnToOpening:'回到开头的剪切：普通特征向量告诉我们哪些方向只缩放；广义方向告诉我们哪些方向还会把贡献传给别的方向。先扣掉共同倍率，再追踪这份传递，才能同时看见缩放与耦合，而不把它们混为一谈。'},
 'jordan-chain':{after:'worked',question:'求导链(1,x,x²/2)中的三项线性无关，为什么仍不能说它们“各自独立演化”？',answer:'无关说的是不存在非平凡线性配方得到零；演化说的是算子把每项送到哪里。D(x²/2)=x、D(x)=1，高层会把贡献传给低层。它们作为材料互不冗余，却在规则作用下相互耦合；每个从链头开始的前缀空间都保持不变，例如span{1}与span{1,x}；单独取一个高层向量的直线，一般不保持不变。',returnToOpening:'因此Jordan链没有假装所有方向都能单独缩放。它给耦合安排了清楚的层级：每层自己的倍率相同，额外贡献只流向前一层。链既保留基所需的独立材料，也保留原规则不能省掉的传递关系。'}
};
const layeredProofs=new Set(['primary-decomposition','cayley-hamilton','diagonal-criterion','jordan-existence']);
const proofIdeas:Record<string,string>={
 'primary-decomposition':'先针对一个倍率把空间拆成“有限步后消失的方向”和“剩余方向”；稳定核保证两者没有重叠，秩–零度保证覆盖。两部分都保持不变，因此可以在更小的剩余空间上重复。完整证明把这次拆分与归纳逐一落实。',
 'cayley-hamilton':'证明不把矩阵贸然塞进一个行列式。先把一个含标量变量t的合法恒等式按次数展开，比较系数；再按顺序乘上A的幂并相加，中间项恰好抵消，留下χA(A)=0。',
 'diagonal-criterion':'若最小多项式只有不同的一次因子，就能做出一组多项式筛选器：每个只保留一种倍率，所有筛选器相加仍是恒等规则。任意输入因此都能拆进普通特征空间，不再需要更高层的链。',
 'jordan-existence':'先把不同倍率隔离，问题便只剩幂零部分。抽出一条最长链还不够：要保证剩余部分不会向它泄漏。构造一个与算子交换的投影，就能得到保持不变的补空间，然后对更小空间重复。'
};

export function refineLinearSections(id:string,sections:LessonSection[]):LessonSection[]{
 const note=notes[id];
 const orders:Record<string,string[]>={
  'matrix-representation':['derivative','columns','action','correspondence','rank','frames'],
  'qr':['statement','worked','construction','projection','uniqueness','solving'],
  'jordan-chain':['definition','worked','from-top','independence','invariance','multiple']
 };
 const order=orders[id];
 const ordered=order?order.map(key=>sections.find(s=>s.id===key)!):sections;
 return ordered.map((section,index)=>{
  let blocks=section.blocks.map(block=>block.type==='proof'&&layeredProofs.has(id)?{...block,collapsed:true}:block);
  if(layeredProofs.has(id)&&index===0)blocks=[...blocks,callout('先抓住证明的主意',proofIdeas[id])];
  if(id==='cayley-hamilton'&&section.id==='proof')blocks=[p('本证明只借用一个行列式工具：代数余子式Cᵢⱼ是删去第i行、第j列后的行列式乘以(−1)ⁱ⁺ʲ；adj(M)的(i,j)项是Cⱼᵢ，即代数余子式矩阵的转置。按行或列展开可得M adj(M)=det(M)I。这里的adj不是共轭转置；M=tI−A时，各项是关于标量t的多项式。'),...blocks];
  if(note&&section.id===note.after)blocks=[...blocks,{type:'pause',question:note.question,answer:note.answer}];
  if(note&&index===sections.length-1)blocks=[...blocks,callout('回到开头',note.returnToOpening)];
  return {...section,blocks};
 });
}
