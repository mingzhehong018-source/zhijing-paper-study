import {p,m,callout,proof,table,section as s} from './lesson-types';
import {linearLesson as L} from './mth107-authoring';
const t=String.raw;
export const linearEigenFieldLessons=[
L('algebraically-closed','一个真实的平面旋转没有任何停留在原直线上的实方向，为什么同一矩阵写到复数里就能拆成两种倍率？不是变换偷偷变了，而是允许的标量与方向变多了。代数闭域让特征多项式不再缺根。',[213,216],[
 s('definition','Every nonconstant polynomial has a root in the field','这是可选拓展','并非长度、序或极限的条件。',
  callout('Algebraically closed field',t`A field F is algebraically closed if every nonconstant polynomial in F[t] has a root in F. Equivalently, every nonconstant polynomial splits into linear factors over F. C is algebraically closed; R is not, since t²+1 has no real root.`),
  p('复数的结论是代数基本定理，本篇作为已知定理使用，不把它的完整证明伪装成几句几何直觉。对某一个算子，通常只需它自己的特征多项式分裂，未必要求整个域代数闭。')),
 s('equivalence','One root at a time gives all the linear factors','为什么有根与全分裂等价？','有限次数下降支持归纳。',
  proof('Root property implies complete splitting','Every nonconstant polynomial over F has a root in F.', 'Show every such polynomial splits over F.',[
   {title:'Extract one factor',body:'For nonconstant p choose a root λ∈F. Polynomial division gives p(t)=(t−λ)q(t).',why:'根使除法余数p(λ)为零。'},
   {title:'Repeat on the smaller degree',body:'If q is nonconstant it again has a root. Induction on degree terminates at a constant, yielding only linear factors.',why:'每次确实降低次数；无需无限过程或极限。'},
   {title:'Read the reverse implication',body:'A split polynomial of positive degree visibly has at least one linear factor and therefore a root in F.',why:'反方向同样需要说明。'}
  ],'The two definitions are equivalent.')),
 s('rotation','The same real entries act on a larger coordinate space','复化改变允许对象','原来的实向量仍在其中。',
  m(t`R=\begin{pmatrix}0&-1\\1&0\end{pmatrix},\quad\chi_R(t)=t^2+1,\quad R(1,-i)=i(1,-i),\quad R(1,i)=-i(1,i).`),
  p('在R²中无法用实倍率找到这两条方向；在C²中它们独立并组成复基。同一实矩阵的复特征向量可用于理解振荡结构，但不能把含i的基当成一组实二维坐标基。')),
 s('conditions','Keep three increasingly strong conclusions separate','有根、可Jordan化、可对角化不同','数量与耦合条件仍需检查。',
  table(['Claim','What it requires in finite nonzero dimension'],[['At least one eigenvalue','At least one root of χ in the field'],['Jordan form over F','χ splits over F'],['Diagonalisation over F','μ splits into distinct linear factors']]),
  p('复数保证前两项的根条件，却不抹掉Jordan耦合；J₂(1)在C上照样不可对角化。数域足够大不等于算子足够简单。')),
 s('geometry','Algebraic closure is not analytic completeness','不要把代数的“闭”与拓扑的“闭”混为一谈','相同词汇不代表相同定义。',
  p('R在通常距离下完备，但不是代数闭域；C是代数闭域，却不能作为有序域。特征分解需要的是多项式根，正定内积需要的是共轭与正性，极限存在又是另一份结构。不能用一个资格代替其他资格。')),
 s('course','Return to the central question about structure','这份拓展怎样帮助主线？','把假设贴在结论上读。',
  p('今后看到“必有特征值”“有Jordan基”“可对角化”，先检查有限维、数域以及分裂或重根条件。若只是计算一个实矩阵，先算它的特征多项式；它若已经在R上分裂，就可以直接在R内继续，不必机械地引入复数。'))
],['代数闭指多项式根不缺失，等价于每个多项式完全分裂。','Jordan形只需该算子的χ分裂；对角化还需无重复的最小因子。','代数闭、拓扑闭、完备与正定是不同概念，应用时分别核查。'],['characteristic-polynomial','jordan-existence','diagonal-criterion'],15)
];
