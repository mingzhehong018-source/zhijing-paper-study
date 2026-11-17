import {p,m,callout,table,proof,section,type DeepLesson} from './lesson-types';
const t=String.raw;

export const eigenIntroLessons:DeepLesson[]=[{
 id:'la-eigenvalue',
 lead:'一张照片被横向拉宽，斜着的栏杆会变得更平，水平线和竖直线却仍沿原来的方向。为什么同一次变形，有些方向改变了，有些方向却保留下来？特征向量找的，正是变换中只需调整倍数的那些方向。',
 minutes:25,sourcePages:[148,155],
 sourceRefs:[
  'Definition 5.1.7; Lemma 5.1.8 · printed pp.148–149',
  'Lemma 5.1.10; Proposition 5.1.11 · printed pp.149–150',
  'Exercise 5.1.12; Theorem 5.1.13; Remark 5.1.14 · printed pp.150–151',
  'Definition 5.1.22; Remark 5.1.23; Theorem 5.1.24 · printed pp.154–155',
  'Teaching examples: ideal horizontal image stretch, reflection, collapse, quarter-turn and shear; repeated action and original explanatory proofs'
 ],sections:[
 section('stretch','Which directions survive a stretch?','照片拉宽后，哪些方向保留下来？','把图像变形中的线段位移，当作向量来观察。',
  p('想象把照片横向拉到原来的两倍，竖向长度不变。先只观察线段的位移：原来横向走x、竖向走y，变形后就变成横向走2x、竖向仍走y。同一个规则，作用在不同方向上，结果并不相同。'),
  m(t`T:\mathbb R^2\to\mathbb R^2,\qquad T(x,y)=(2x,y).`),
  p('斜方向(1,1)原来横向、竖向各走一份，变形后成为(2,1)，倾斜程度改变了。但水平方向只变长，竖直方向连长度都没有改变。'),
  m(t`T(1,1)=(2,1),\qquad T(1,0)=2(1,0),\qquad T(0,1)=1(0,1).`),
  p('普通向量变换后，往往需要重新交代它指向哪里。对后两种特殊方向，整件事只需一个倍数就能说完。如果能找到足够多这样的方向，理解整个变换就会容易很多。')),
 section('definition','An eigenvector turns an operator into one scalar','在一个特殊方向上，整个变换只剩一个数','先固定同一个空间、线性算子与标量域。',
  callout('Eigenvalue and eigenvector',t`Let V be a vector space over $\mathbb F$ and let $T:V\to V$ be linear. A scalar $\lambda\in\mathbb F$ is an eigenvalue of T if there exists $v\in V\setminus\{0_V\}$ such that $T(v)=\lambda v$. Such a v is an eigenvector corresponding to $\lambda$.`),
  p('Eigenvector 是非零向量，Eigenvalue 是标量；它们不是同一种对象。水平方向的(1,0)对应特征值2，竖直方向的(0,1)对应特征值1。每个非零水平向量都满足同一倍率，不只那一支单位箭头。'),
  p(t`必须排除零向量，因为 $T(0_V)=\lambda0_V$ 对每个标量都成立，无法识别这个算子有什么特殊作用。但特征值可以是零：一个非零向量也可能被完全压成零。`),
  table(['Real eigenvalue','What happens to a nonzero eigenvector'],[['λ > 0','Stays on the same ray; its length is multiplied by λ'],['λ < 0','Reverses direction; its length is multiplied by |λ|'],['λ = 0','Collapses to the zero vector']]),
  p('所以“方向不变”只是实数情形的简说。更准确的是：原来的一维子空间不会被送出自身；可以反向，也可以被压成零。复数情形继续使用数乘等式，不把它硬解释成实平面里同一根箭头的伸缩。')),
 section('find-all','Why are there no other eigen-directions here?','怎样排除漏掉的方向？','用一般向量检查，而不是只列两个看起来特殊的例子。',
  p(t`要找横向拉伸的全部特征向量，取一般非零向量 $v=(x,y)$，要求 $T(v)=\lambda v$。逐项相等，得到：`),
  m(t`(2x,y)=(\lambda x,\lambda y)\iff (2-\lambda)x=0,\quad(1-\lambda)y=0.`),
  p('若x与y都非零，第一式要求λ=2，第二式又要求λ=1，矛盾。因此斜方向不可能是特征向量。若x非零、y为零，就得到λ=2；若x为零、y非零，就得到λ=1。这两种情形穷尽所有非零向量。'),
  m(t`E_2(T)=\operatorname{span}\{(1,0)\},\qquad E_1(T)=\operatorname{span}\{(0,1)\}.`),
  p('Eigenspace 把同一个特征值的所有特征向量连同零向量收集起来。零不是特征向量，却必须加入特征空间，才能得到子空间。若λ既不是1也不是2，本例的Eλ只有零，因而λ不是特征值。')),
 section('kernel-and-lines','A preserved line is a shifted-kernel question','从保持一条线，走到核的判别','把特征方程搬到零点，就接上前面的Kernel。',
  m(t`T(v)=\lambda v\iff(T-\lambda I)v=0,\qquad E_\lambda(T)=\ker(T-\lambda I).`),
  p('T−λI表示先计算T(v)，再减去λv。寻找λ的特征向量，就是寻找这条新线性规则会消掉的非零输入。核里只有零，说明这个λ没有找到任何特征向量；核里存在非零向量，才说明λ是特征值。'),
  proof('Eigenvectors describe invariant one-dimensional subspaces',t`Let $T:V\to V$ be linear, let $v\ne0_V$, and set $L=\operatorname{span}\{v\}$.`,t`Show that $T(L)\subseteq L$ iff v is an eigenvector of T.`,[
   {title:'Start from a preserved line',body:t`If $T(L)\subseteq L$, then $T(v)\in L$. By the definition of span, $T(v)=\lambda v$ for some $\lambda\in\mathbb F$. Since v is nonzero, it is an eigenvector.`,why:'一维空间里，每个元素都是同一非零生成向量的数倍。'},
   {title:'Extend one vector to its whole line',body:t`Conversely, suppose $T(v)=\lambda v$. Any $u\in L$ has the form $u=av$. Linearity gives $T(u)=aT(v)=a\lambda v\in L$.`,why:'一次验证借助线性覆盖整条一维子空间，包括零向量。'},
   {title:'Keep inclusion distinct from equality',body:t`If $\lambda=0$, then $T(L)=\{0_V\}\subseteq L$; if $\lambda\ne0$, then $T(L)=L$.`,why:'不离开原来的线，不意味着这条线上的每个点都能继续到达。'}
  ],'A nonzero eigenvector is exactly a generator of an invariant one-dimensional subspace.'),
  p(t`有限维时，还可以把“$T-\lambda I$ 有非零核”转成“不可逆”，再用矩阵行列式寻找候选特征值。但这套计算只是帮助找出λ；对应方向仍要由核求出。无限维时，不可逆不一定意味着有非零核，不能省略有限维条件。`)),
 section('repeated-action','A repeated transformation becomes repeated multiplication','为什么找到这些方向就能简化反复作用？','对特征向量，每一轮都只多乘一次同一个数。',
  proof('Repeated action on an eigenvector',t`Suppose $T(v)=\lambda v$ with $v\ne0_V$.`,t`Prove $T^nv=\lambda^n v$ for every integer $n\ge1$.`,[
   {title:'Verify the first action',body:t`For n=1, the identity is exactly $T(v)=\lambda v$.`,why:'从定义本身开始，不预设反复作用的公式。'},
   {title:'Add one more action',body:t`If $T^nv=\lambda^n v$, then $T^{n+1}v=T(\lambda^n v)=\lambda^nT(v)=\lambda^{n+1}v$.`,why:'把已知结果代入，再用线性把标量提出。'},
   {title:'Conclude by induction',body:t`The base case and induction step establish the formula for all $n\ge1$.`,why:'零特征值也合法，从第一次作用起结果便始终为零。'}
  ],'Along an eigenvector, repeated application of T is governed by a scalar power.'),
  p(t`照片反复横向拉宽n次后，水平方向乘上 $2^n$，竖直方向乘上 $1^n=1$。一般向量 $(x,y)$ 虽不一定是特征向量，却可拆成两种特征方向，因此 $T^n(x,y)=(2^nx,y)$。`),
  p('这也是特征向量超出“寻找特殊箭头”的用途：一旦对象能拆成这些方向，反复执行一个变换，就能分解成几条容易追踪的数乘规律。')),
 section('boundaries','Special directions may be missing or insufficient','有特征值，不代表已经看懂整个变换','数域、零向量与独立方向的数量分别检查。',
  callout('A real rotation can have no eigenvectors',t`For $R(x,y)=(-y,x)$ on $\mathbb R^2$, the equations $(-y,x)=\lambda(x,y)$ imply $(1+\lambda^2)x=0$. For real λ this forces x=0, then y=0. Thus R has no real eigenvectors. If the same matrix acts on $\mathbb C^2$, it has eigenvalues i and −i; for example $R(1,-i)=i(1,-i)$.`,'caution'),
  p('旋转90度时，每条非零实方向都被转开，所以没有真实不变的一维方向。换到复数域，允许的向量和系数都改变，结论也会改变。非零有限维复向量空间上的算子一定有特征值；讲义也提醒，这不能无条件推广到无限维。'),
  p(t`反过来，恒等映射满足 $I(v)=1v$，每个非零向量都是特征向量，却只有一个特征值1。因此“特征值有几个”和“独立特征方向有几个”是不同问题。`),
  p(t`更值得警惕的是剪切 $S(x,y)=(x+y,y)$。若 $S(x,y)=\lambda(x,y)$ 且 $(x,y)\ne0$，当y非零时第二式要求λ=1，第一式又迫使y=0，矛盾。因此只有y=0、λ=1的情形：它有特征向量，却都挤在同一条横轴上，不能组成二维空间的一组基。`)),
 section('diagonalisation','Enough eigenvectors make the whole transformation separable','特殊方向够多时，整个变换就可以拆开','从一个方向的倍率，走到一组基上的独立倍率。',
  p(t`如果有限维V有一组特征向量基 $(v_1,\ldots,v_n)$，每个目标都能唯一写成 $v=\sum c_jv_j$。由线性：`),
  m(t`T(v)=\sum_{j=1}^n c_j\lambda_jv_j,\qquad [T]_{\mathcal B\leftarrow\mathcal B}=\operatorname{diag}(\lambda_1,\ldots,\lambda_n).`),
  p('在这套基里，每个分量各乘自己的倍率，不必与其他分量混合。这就是Diagonalisation的核心：找到一套足够完整、又彼此独立的特殊方向，让整个算子显露出分开作用的结构。'),
  p('回到照片：横向和竖向恰好构成一组基，因而足以解释全部拉伸。对剪切，只有一条特征方向，无法用普通特征向量完成同样的分解。下一个问题不只是“有没有特征值”，而是“能不能找到一整组特征向量基”。'))
 ],takeaways:[
  '特征向量是非零向量；算子对它的作用只需一个标量倍率来描述。',
  '实数情形可伸缩、反向或压成零；不要把方向不变理解为只能沿原射线前进。',
  'Eλ(T)=ker(T−λI)包含零；λ是特征值要求这个核还包含非零向量。',
  '沿特征向量反复作用T，等价于反复乘λ；特征向量基使整个变换可对角化。',
  '实数域可能没有特征值；有特征值也不保证有足够多的独立特征向量。'
 ],connections:[
  {id:'la-kernel',reason:'把特征方程转成T−λI的非零核。'},
  {id:'la-eigenspace',reason:'把同一倍率的全部向量组织成子空间。'},
  {id:'la-invariant-subspace',reason:'特征向量生成一个经算子作用后仍不离开的一维子空间。'},
  {id:'la-diagonalisation',reason:'判断特殊方向能否组成整个空间的一组基。'}
 ]
}];
