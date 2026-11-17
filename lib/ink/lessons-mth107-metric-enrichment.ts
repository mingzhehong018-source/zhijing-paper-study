import {p,m,callout,proof,table,section as s} from './lesson-types';
import {linearLesson as L} from './mth107-authoring';
const t=String.raw;
export const linearMetricEnrichmentLessons=[
L('inner-product-fields','线性方程在很多数域上都能算，为什么一谈长度，数域的选择突然变得重要？因为长度不只需要加减乘除，还需要“非负”、共轭与平方根。熟悉的几何公式背后，藏着这些额外结构。',[207,208],[
 s('scope','This is an optional boundary of the core theory','拓展的目标是看清假设','主课程仍以R与C为准。',
  callout('Optional enrichment',t`Generalising inner products beyond R and C requires appropriate scalar structure. Positivity needs an ordered setting; conjugate symmetry needs an involution; taking norms inside the scalar setting also requires suitable nonnegative square roots. These are additional assumptions, not consequences of being a field.`),
  p('本篇不把所有数域上的双线性形式都叫内积。一般的bilinear form可以研究正交等代数关系，却未必给出正定长度或最近点几何。')),
 s('order','An ordered field gives meaning to positive squares','先问什么叫非负','序必须与加法乘法相容。',
  p('有序域的全序需要满足加同一数保序、非负数相乘仍非负。R与Q都有这样的标准序；在其中，非零平方必为正。'),
  proof('Why C cannot be an ordered field','Assume an order compatible with field operations exists on C.','Derive a contradiction.',[
   {title:'Use positivity of nonzero squares',body:'In an ordered field, 1=1²>0 and also −1=i²>0.',why:'i非零，假设的有序域规律会让它的平方为正。'},
   {title:'Add the positive quantities',body:'Then 0=1+(−1)>0, a contradiction.',why:'正数相加必须严格为正。'}
  ],'Complex positivity cannot be based on ordering all complex scalars.')),
 s('roots','A squared length can exist without an internal length','Q里的简单障碍','平方根可能需要走到更大的域。',
  m(t`v=(1,1)\in\mathbb Q^2,\qquad \langle v,v\rangle=2\in\mathbb Q,\qquad \sqrt2\notin\mathbb Q.`),
  p('有理点积的平方量完全合法，但归一化v/√2会离开Q²。若允许范数取R中的值，仍能借Q⊂R定义长度；若要求平方根与归一化系数留在原域，就缺了条件。'),
  p('这不表示Q上所有内积论证都失败。只用加减乘除、正性与平方量的部分仍可能有效；标准正交化的归一化步骤则要另外核查。')),
 s('star','An involution generalises complex conjugation','不需要给全部复数排序','把自内积放进一个可排序的实部环境。',
  callout('Scalar involution',t`A scalar involution * satisfies $(a+b)^*=a^*+b^*$, $(ab)^*=b^*a^*$, $1^*=1$ and $(a^*)^*=a$. In a suitable generalisation one also specifies an ordered subfield E fixed by *, and requires self-products to lie in E and be positive definite.`),
  p('R取恒等映射，C取普通共轭且E=R。仅仅给一个域配上*还不保证任意正定内积存在，更不保证所有需要平方根或极限的结果自动成立。')),
 s('finite','Finite fields reveal why algebra and metric geometry differ','平方和可以给非零向量零值','这不是数值误差。',
  p(t`在F₂上，1+1=0，因此v=(1,1)非零却满足v·v=1²+1²=0。标准平方和不正定。有限域也不能成为有序域：反复相加正数1最终回到0，与保序矛盾。`),
  p('在这些域上，矩阵、核、像和基仍可正常研究；只是不能照搬实欧氏几何。线性结构的适用范围大于正定度量结构。')),
 s('boundary','Check exactly which operation a proof uses','迁移结论要按依赖检查','不要从一个相似定义推全部理论。',
  table(['A step in a proof','What must be available'],[['A linear combination','Field operations and a vector space'],['A nonnegative self-product','A compatible positive-definite scalar setting'],['Normalisation to unit length','An allowed nonzero square root and its inverse'],['An infinite expansion or limit','A specified topology and convergence/completeness assumptions']]),
  p('实代数数域包含其非负元素的平方根，是比Q更接近欧氏几何的例子；但不能因此把所有依赖R完备性或三角函数值的结论原样搬过来。掌握主课程后，这份依赖检查比扩充术语更有价值。'))
],['域的运算本身不足以定义正定长度，还需序或合适的共轭结构。','平方量存在不保证平方根与归一化留在原域。','结论迁移要逐步核查正性、平方根与极限条件；这是可选拓展。'],['other-fields','complex-inner-product','gram-schmidt'],14)
];
