export type Question={id:string;title:string;prompt:string;options:string[];correct:number;explanation:string;hint:string};
export const questions:Record<string,Question>={
 logic:{id:"logic",title:"否定一个全称命题",prompt:"命题“∀x ∈ ℝ，x² > 0”的准确否定是哪一个？",options:["∀x ∈ ℝ，x² ≤ 0","∃x ∈ ℝ，x² ≤ 0","∃x ∈ ℝ，x² < 0"],correct:1,explanation:"否定“对所有对象成立”，就是“至少存在一个对象不成立”。同时，> 的否定是 ≤。量词和不等式都需要改变。",hint:"先否定量词，再否定它后面的条件。"},
 sets:{id:"sets",title:"从包含关系出发",prompt:"已知 A ⊆ B，下列哪一个等式一定成立？",options:["A ∩ B = A","A ∪ B = A","A ∩ B = B"],correct:0,explanation:"A 的每一个元素都在 B 中，所以 A 与 B 的公共部分恰好就是 A。可以分别证明两个方向的包含关系。",hint:"想一想：A 中的元素，是否也都在 B 里？"},
 functions:{id:"functions",title:"先看定义域与陪域",prompt:"对于 f : ℝ → ℝ，f(x) = x²，下列描述正确的是？",options:["既是单射，也是满射","是单射，但不是满射","既不是单射，也不是满射"],correct:2,explanation:"f(1) = f(−1)，所以不是单射；负实数没有原像，所以也不是到 ℝ 的满射。",hint:"分别用两个不同输入，以及一个负数目标，检查定义。"},
 countability:{id:"countability",title:"无限，也可以枚举",prompt:"有理数集合 ℚ 属于下面哪一种情况？",options:["可数无穷集","有限集","不可数集"],correct:0,explanation:"有理数可以写成整数与正整数之比。按对角线枚举分子与分母的组合、去掉重复，就能把它们排成一列。",hint:"无穷并不等于不可数；关键在于能否找到枚举方式。"},
 supremum:{id:"supremum",title:"上确界，一定能取到吗？",prompt:"令 A = (0, 1)。关于它的上确界与最大值，哪一个描述正确？",options:["sup A = 1，且 max A = 1","sup A = 1，但 A 没有最大值","A 不包含 1，所以没有上确界"],correct:1,explanation:"1 能盖住 A 中所有元素，且任何比 1 小的数都不能继续成为上界；但 1 不属于 A，因此 A 没有最大值。",hint:"把“是最小的上界”与“属于集合”分开判断。"},
 intervals:{id:"intervals",title:"层层收拢之后",prompt:"对每个 n ≥ 1，令 Iₙ = [0, 1/n]。所有这些区间的交集是什么？",options:["空集","(0, 1)","{0}"],correct:2,explanation:"0 属于每个区间。对任意 x > 0，都能选足够大的 n 使 1/n < x，所以没有正数属于全部区间。交集恰好是 {0}。",hint:"先找一个始终被包含的点，再排除其他点。"}
};
