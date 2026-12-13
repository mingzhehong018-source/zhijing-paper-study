export const freshmanData = {
  "courses": [
    "mth026",
    "mth028"
  ],
  "nodes": [
    {
      "id": "mth026",
      "title": "Calculus I",
      "zh": "微积分 I",
      "kind": "course",
      "parent": "",
      "chapter": "",
      "essence": "微积分 I",
      "description": "80 个核心知识点，已接入 72 篇学生端正文；未取得正文的节点保留课程概览。",
      "pages": [
        1,
        100
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-chapter-1",
      "title": "Functions",
      "zh": "函数",
      "kind": "chapter",
      "parent": "mth026",
      "chapter": "mth026-chapter-1",
      "essence": "函数",
      "description": "从本章知识组依次探索。",
      "pages": [
        1,
        1
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-section-1-5",
      "title": "Functions",
      "zh": "函数",
      "kind": "group",
      "parent": "mth026-chapter-1",
      "chapter": "mth026-chapter-1",
      "essence": "函数",
      "description": "§1.5 · 函数、定义域与值域、奇偶性与分段函数",
      "pages": [
        1,
        1
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-function-domain",
      "title": "Functions, Domain and Range",
      "zh": "函数、定义域与值域",
      "kind": "concept",
      "parent": "mth026-section-1-5",
      "chapter": "mth026-chapter-1",
      "essence": "函数、定义域与值域",
      "description": "函数定义、图像、自然定义域与值域",
      "pages": [
        2,
        30
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-function-properties",
      "title": "Parity and Piecewise Functions",
      "zh": "奇偶性与分段函数",
      "kind": "concept",
      "parent": "mth026-section-1-5",
      "chapter": "mth026-chapter-1",
      "essence": "奇偶性与分段函数",
      "description": "对称性、绝对值、分段定义",
      "pages": [
        31,
        33
      ],
      "prerequisites": [
        "mth026-function-domain"
      ],
      "sample": false
    },
    {
      "id": "mth026-section-1-6",
      "title": "Operations and Inverses",
      "zh": "函数运算与反函数",
      "kind": "group",
      "parent": "mth026-chapter-1",
      "chapter": "mth026-chapter-1",
      "essence": "函数运算与反函数",
      "description": "§1.6 · 函数代数运算、复合函数、反函数、初等函数",
      "pages": [
        1,
        1
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-function-operations",
      "title": "Algebraic Operations on Functions",
      "zh": "函数代数运算",
      "kind": "concept",
      "parent": "mth026-section-1-6",
      "chapter": "mth026-chapter-1",
      "essence": "函数代数运算",
      "description": "四则运算、幂与定义域",
      "pages": [
        5,
        5
      ],
      "prerequisites": [
        "mth026-function-domain"
      ],
      "sample": false
    },
    {
      "id": "mth026-composition",
      "title": "Composition of Functions",
      "zh": "复合函数",
      "kind": "concept",
      "parent": "mth026-section-1-6",
      "chapter": "mth026-chapter-1",
      "essence": "复合函数",
      "description": "复合次序、定义域、分解与函数相等",
      "pages": [
        6,
        9
      ],
      "prerequisites": [
        "mth026-function-operations"
      ],
      "sample": false
    },
    {
      "id": "mth026-inverse-functions",
      "title": "Inverse Functions",
      "zh": "反函数",
      "kind": "concept",
      "parent": "mth026-section-1-6",
      "chapter": "mth026-chapter-1",
      "essence": "反函数",
      "description": "一一对应、水平线检验、反函数、单调性与消去公式",
      "pages": [
        10,
        36
      ],
      "prerequisites": [
        "mth026-composition"
      ],
      "sample": false
    },
    {
      "id": "mth026-elementary-functions",
      "title": "Elementary Functions",
      "zh": "初等函数",
      "kind": "concept",
      "parent": "mth026-section-1-6",
      "chapter": "mth026-chapter-1",
      "essence": "初等函数",
      "description": "基本初等函数及有限运算复合",
      "pages": [
        37,
        38
      ],
      "prerequisites": [
        "mth026-composition"
      ],
      "sample": false
    },
    {
      "id": "mth026-section-1-7",
      "title": "Exponential and Logarithmic Functions",
      "zh": "指数与对数函数",
      "kind": "group",
      "parent": "mth026-chapter-1",
      "chapter": "mth026-chapter-1",
      "essence": "指数与对数函数",
      "description": "§1.7 · 指数与对数函数",
      "pages": [
        1,
        1
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-exponential-log",
      "title": "Exponential and Logarithmic Functions",
      "zh": "指数与对数函数",
      "kind": "concept",
      "parent": "mth026-section-1-7",
      "chapter": "mth026-chapter-1",
      "essence": "指数与对数函数",
      "description": "图像、定义域、互逆关系、换底",
      "pages": [
        39,
        41
      ],
      "prerequisites": [
        "mth026-inverse-functions"
      ],
      "sample": false
    },
    {
      "id": "mth026-section-1-8",
      "title": "Trigonometric Functions",
      "zh": "三角函数",
      "kind": "group",
      "parent": "mth026-chapter-1",
      "chapter": "mth026-chapter-1",
      "essence": "三角函数",
      "description": "§1.8 · 三角函数",
      "pages": [
        1,
        1
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-trigonometric-functions",
      "title": "Trigonometric Functions",
      "zh": "三角函数",
      "kind": "concept",
      "parent": "mth026-section-1-8",
      "chapter": "mth026-chapter-1",
      "essence": "三角函数",
      "description": "单位圆、六种函数、弧度、周期、奇偶性和恒等式",
      "pages": [
        17,
        44
      ],
      "prerequisites": [
        "mth026-function-properties"
      ],
      "sample": false
    },
    {
      "id": "mth026-section-1-9",
      "title": "Inverse Trigonometric Functions",
      "zh": "反三角函数",
      "kind": "group",
      "parent": "mth026-chapter-1",
      "chapter": "mth026-chapter-1",
      "essence": "反三角函数",
      "description": "§1.9 · 反三角函数",
      "pages": [
        1,
        1
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-inverse-trigonometric",
      "title": "Inverse Trigonometric Functions",
      "zh": "反三角函数",
      "kind": "concept",
      "parent": "mth026-section-1-9",
      "chapter": "mth026-chapter-1",
      "essence": "反三角函数",
      "description": "主值区间、三种反三角函数、复合求值",
      "pages": [
        20,
        46
      ],
      "prerequisites": [
        "mth026-inverse-functions",
        "mth026-trigonometric-functions"
      ],
      "sample": false
    },
    {
      "id": "mth026-chapter-2",
      "title": "Limits and Continuity",
      "zh": "极限与连续",
      "kind": "chapter",
      "parent": "mth026",
      "chapter": "mth026-chapter-2",
      "essence": "极限与连续",
      "description": "从本章知识组依次探索。",
      "pages": [
        2,
        2
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-section-2-1",
      "title": "The Limit Concept",
      "zh": "极限概念",
      "kind": "group",
      "parent": "mth026-chapter-2",
      "chapter": "mth026-chapter-2",
      "essence": "极限概念",
      "description": "§2.1 · 极限概念、单侧极限",
      "pages": [
        2,
        2
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-limit-concept",
      "title": "Concept of a Limit",
      "zh": "极限概念",
      "kind": "concept",
      "parent": "mth026-section-2-1",
      "chapter": "mth026-chapter-2",
      "essence": "极限概念",
      "description": "瞬时变化与几何逼近动机、直观定义、函数值与极限区别、振荡与跳跃",
      "pages": [
        2,
        37
      ],
      "prerequisites": [
        "mth026-function-domain"
      ],
      "sample": false
    },
    {
      "id": "mth026-one-sided-limits",
      "title": "One-Sided Limits",
      "zh": "单侧极限",
      "kind": "concept",
      "parent": "mth026-section-2-1",
      "chapter": "mth026-chapter-2",
      "essence": "单侧极限",
      "description": "左右极限及双侧极限存在条件",
      "pages": [
        18,
        19
      ],
      "prerequisites": [
        "mth026-limit-concept",
        "mth026-function-properties"
      ],
      "sample": false
    },
    {
      "id": "mth026-section-2-3",
      "title": "Limit Laws",
      "zh": "极限法则",
      "kind": "group",
      "parent": "mth026-chapter-2",
      "chapter": "mth026-chapter-2",
      "essence": "极限法则",
      "description": "§2.3 · 极限运算法则、代数极限计算、局部保号性、夹逼定理",
      "pages": [
        2,
        2
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-limit-laws",
      "title": "Main Limit Theorem",
      "zh": "极限运算法则",
      "kind": "theorem",
      "parent": "mth026-section-2-3",
      "chapter": "mth026-chapter-2",
      "essence": "极限运算法则",
      "description": "常数、恒等、四则、幂根运算及条件",
      "pages": [
        11,
        24
      ],
      "prerequisites": [
        "mth026-limit-concept",
        "mth026-function-operations"
      ],
      "sample": false
    },
    {
      "id": "mth026-algebraic-limits",
      "title": "Algebraic Evaluation of Limits",
      "zh": "代数极限计算",
      "kind": "concept",
      "parent": "mth026-section-2-3",
      "chapter": "mth026-chapter-2",
      "essence": "代数极限计算",
      "description": "直接代入、因式分解、有理化、分段和绝对值",
      "pages": [
        25,
        39
      ],
      "prerequisites": [
        "mth026-limit-laws",
        "mth026-one-sided-limits"
      ],
      "sample": false
    },
    {
      "id": "mth026-local-sign",
      "title": "Local Sign Preservation",
      "zh": "局部保号性",
      "kind": "concept",
      "parent": "mth026-section-2-3",
      "chapter": "mth026-chapter-2",
      "essence": "局部保号性",
      "description": "非零极限的局部符号及不等式极限",
      "pages": [
        33,
        33
      ],
      "prerequisites": [
        "mth026-limit-concept"
      ],
      "sample": false
    },
    {
      "id": "mth026-squeeze-theorem",
      "title": "Squeeze Theorem",
      "zh": "夹逼定理",
      "kind": "theorem",
      "parent": "mth026-section-2-3",
      "chapter": "mth026-chapter-2",
      "essence": "夹逼定理",
      "description": "上下界同极限、夹逼证明及例子",
      "pages": [
        34,
        35
      ],
      "prerequisites": [
        "mth026-limit-laws"
      ],
      "sample": false
    },
    {
      "id": "mth026-section-2-4",
      "title": "Infinite Limits and Asymptotes",
      "zh": "无穷极限与渐近线",
      "kind": "group",
      "parent": "mth026-chapter-2",
      "chapter": "mth026-chapter-2",
      "essence": "无穷极限与渐近线",
      "description": "§2.4 · 无穷远处的极限、数列极限、无穷极限、水平与垂直渐近线",
      "pages": [
        2,
        2
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-limits-at-infinity",
      "title": "Limits at Infinity",
      "zh": "无穷远处的极限",
      "kind": "concept",
      "parent": "mth026-section-2-4",
      "chapter": "mth026-chapter-2",
      "essence": "无穷远处的极限",
      "description": "正负无穷远、最高次幂、有理化、绝对值符号",
      "pages": [
        2,
        41
      ],
      "prerequisites": [
        "mth026-algebraic-limits"
      ],
      "sample": false
    },
    {
      "id": "mth026-sequence-limits",
      "title": "Limits of Sequences",
      "zh": "数列极限",
      "kind": "concept",
      "parent": "mth026-section-2-4",
      "chapter": "mth026-chapter-2",
      "essence": "数列极限",
      "description": "数列定义、收敛发散及函数极限推出数列极限",
      "pages": [
        11,
        13
      ],
      "prerequisites": [
        "mth026-limits-at-infinity"
      ],
      "sample": false
    },
    {
      "id": "mth026-infinite-limits",
      "title": "Infinite Limits",
      "zh": "无穷极限",
      "kind": "concept",
      "parent": "mth026-section-2-4",
      "chapter": "mth026-chapter-2",
      "essence": "无穷极限",
      "description": "无界趋势、单侧符号、无限意义与有限极限区分",
      "pages": [
        14,
        18
      ],
      "prerequisites": [
        "mth026-one-sided-limits",
        "mth026-local-sign"
      ],
      "sample": false
    },
    {
      "id": "mth026-asymptotes",
      "title": "Horizontal and Vertical Asymptotes",
      "zh": "水平与垂直渐近线",
      "kind": "concept",
      "parent": "mth026-section-2-4",
      "chapter": "mth026-chapter-2",
      "essence": "水平与垂直渐近线",
      "description": "定义、计算、两端行为",
      "pages": [
        19,
        23
      ],
      "prerequisites": [
        "mth026-limits-at-infinity",
        "mth026-infinite-limits"
      ],
      "sample": false
    },
    {
      "id": "mth026-section-2-5",
      "title": "Trigonometric Limits",
      "zh": "三角极限",
      "kind": "group",
      "parent": "mth026-chapter-2",
      "chapter": "mth026-chapter-2",
      "essence": "三角极限",
      "description": "§2.5 · 三角函数极限、第一重要极限",
      "pages": [
        2,
        2
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-trig-limits",
      "title": "Limits of Trigonometric Functions",
      "zh": "三角函数极限",
      "kind": "concept",
      "parent": "mth026-section-2-5",
      "chapter": "mth026-chapter-2",
      "essence": "三角函数极限",
      "description": "直接代入定理及自学证明",
      "pages": [
        24,
        43
      ],
      "prerequisites": [
        "mth026-trigonometric-functions",
        "mth026-squeeze-theorem"
      ],
      "sample": false
    },
    {
      "id": "mth026-first-important-limit",
      "title": "First Important Limit",
      "zh": "第一重要极限",
      "kind": "concept",
      "parent": "mth026-section-2-5",
      "chapter": "mth026-chapter-2",
      "essence": "第一重要极限",
      "description": "sin x/x、相关余弦极限、几何夹逼与变形",
      "pages": [
        27,
        36
      ],
      "prerequisites": [
        "mth026-trig-limits",
        "mth026-squeeze-theorem"
      ],
      "sample": false
    },
    {
      "id": "mth026-section-2-6",
      "title": "Exponential Limits",
      "zh": "指数极限",
      "kind": "group",
      "parent": "mth026-chapter-2",
      "chapter": "mth026-chapter-2",
      "essence": "指数极限",
      "description": "§2.6 · 指数与对数极限、自然常数 e 与第二重要极限",
      "pages": [
        2,
        2
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-exp-log-limits",
      "title": "Exponential and Logarithmic Limits",
      "zh": "指数与对数极限",
      "kind": "concept",
      "parent": "mth026-section-2-6",
      "chapter": "mth026-chapter-2",
      "essence": "指数与对数极限",
      "description": "有限点及无穷远极限、反函数极限条件；仅按 Teaching Plan §2.6，不含双曲函数。",
      "pages": [
        2,
        6
      ],
      "prerequisites": [
        "mth026-exponential-log",
        "mth026-limits-at-infinity",
        "mth026-infinite-limits"
      ],
      "sample": false
    },
    {
      "id": "mth026-e-limit",
      "title": "The Number e and Second Important Limit",
      "zh": "自然常数 e 与第二重要极限",
      "kind": "concept",
      "parent": "mth026-section-2-6",
      "chapter": "mth026-chapter-2",
      "essence": "自然常数 e 与第二重要极限",
      "description": "数列定义、等价极限、1 的无穷次幂、连续复利；仅按 Teaching Plan §2.6，不含双曲函数。",
      "pages": [
        7,
        39
      ],
      "prerequisites": [
        "mth026-sequence-limits",
        "mth026-exp-log-limits"
      ],
      "sample": false
    },
    {
      "id": "mth026-section-2-7",
      "title": "Continuity",
      "zh": "连续性",
      "kind": "group",
      "parent": "mth026-chapter-2",
      "chapter": "mth026-chapter-2",
      "essence": "连续性",
      "description": "§2.7 · 连续性与间断点、初等函数连续性、介值定理与零点定理",
      "pages": [
        2,
        2
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-continuity-point",
      "title": "Continuity and Discontinuities",
      "zh": "连续性与间断点",
      "kind": "concept",
      "parent": "mth026-section-2-7",
      "chapter": "mth026-chapter-2",
      "essence": "连续性与间断点",
      "description": "三条件、可去与不可去间断、补定义",
      "pages": [
        15,
        20
      ],
      "prerequisites": [
        "mth026-one-sided-limits",
        "mth026-algebraic-limits"
      ],
      "sample": false
    },
    {
      "id": "mth026-continuity-rules",
      "title": "Continuity of Elementary Functions",
      "zh": "初等函数连续性",
      "kind": "concept",
      "parent": "mth026-section-2-7",
      "chapter": "mth026-chapter-2",
      "essence": "初等函数连续性",
      "description": "运算、复合、变量替换、单侧与区间连续性",
      "pages": [
        21,
        32
      ],
      "prerequisites": [
        "mth026-continuity-point",
        "mth026-elementary-functions",
        "mth026-exp-log-limits",
        "mth026-trig-limits"
      ],
      "sample": false
    },
    {
      "id": "mth026-intermediate-value",
      "title": "Intermediate Value and Zero Point Theorems",
      "zh": "介值定理与零点定理",
      "kind": "concept",
      "parent": "mth026-section-2-7",
      "chapter": "mth026-chapter-2",
      "essence": "介值定理与零点定理",
      "description": "闭区间连续、取值存在及异号零点",
      "pages": [
        33,
        36
      ],
      "prerequisites": [
        "mth026-continuity-rules"
      ],
      "sample": false
    },
    {
      "id": "mth026-chapter-3",
      "title": "Differentiation",
      "zh": "导数与求导",
      "kind": "chapter",
      "parent": "mth026",
      "chapter": "mth026-chapter-3",
      "essence": "导数与求导",
      "description": "从本章知识组依次探索。",
      "pages": [
        3,
        3
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-section-3-1",
      "title": "Tangents and Velocity",
      "zh": "切线与速度",
      "kind": "group",
      "parent": "mth026-chapter-3",
      "chapter": "mth026-chapter-3",
      "essence": "切线与速度",
      "description": "§3.1 · 切线与瞬时速度",
      "pages": [
        3,
        3
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-tangent-velocity",
      "title": "Tangent Lines and Instantaneous Velocity",
      "zh": "切线与瞬时速度",
      "kind": "concept",
      "parent": "mth026-section-3-1",
      "chapter": "mth026-chapter-3",
      "essence": "切线与瞬时速度",
      "description": "割线斜率、差商极限、切线方程",
      "pages": [
        2,
        5
      ],
      "prerequisites": [
        "mth026-limit-concept"
      ],
      "sample": false
    },
    {
      "id": "mth026-section-3-2",
      "title": "The Derivative",
      "zh": "导数",
      "kind": "group",
      "parent": "mth026-chapter-3",
      "chapter": "mth026-chapter-3",
      "essence": "导数",
      "description": "§3.2 · 导数定义、可导性与连续性",
      "pages": [
        3,
        3
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-derivative-definition",
      "title": "The Derivative",
      "zh": "导数定义",
      "kind": "concept",
      "parent": "mth026-section-3-2",
      "chapter": "mth026-chapter-3",
      "essence": "导数定义",
      "description": "导函数、等价差商、Leibniz 记号、变化率",
      "pages": [
        6,
        41
      ],
      "prerequisites": [
        "mth026-tangent-velocity",
        "mth026-algebraic-limits"
      ],
      "sample": false
    },
    {
      "id": "mth026-differentiability",
      "title": "Differentiability and Continuity",
      "zh": "可导性与连续性",
      "kind": "concept",
      "parent": "mth026-section-3-2",
      "chapter": "mth026-chapter-3",
      "essence": "可导性与连续性",
      "description": "可导推出连续、反例、分段函数可导性、导函数图像",
      "pages": [
        37,
        49
      ],
      "prerequisites": [
        "mth026-derivative-definition",
        "mth026-continuity-point"
      ],
      "sample": false
    },
    {
      "id": "mth026-section-3-3",
      "title": "Differentiation Rules",
      "zh": "求导法则",
      "kind": "group",
      "parent": "mth026-chapter-3",
      "chapter": "mth026-chapter-3",
      "essence": "求导法则",
      "description": "§3.3 · 基本求导与线性性、乘积与商的求导、实数幂求导",
      "pages": [
        3,
        3
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-basic-derivative-rules",
      "title": "Basic Derivative Rules and Linearity",
      "zh": "基本求导与线性性",
      "kind": "concept",
      "parent": "mth026-section-3-3",
      "chapter": "mth026-chapter-3",
      "essence": "基本求导与线性性",
      "description": "常数、恒等、幂、和差及常数倍；整数幂证明",
      "pages": [
        13,
        52
      ],
      "prerequisites": [
        "mth026-derivative-definition",
        "mth026-function-operations"
      ],
      "sample": false
    },
    {
      "id": "mth026-product-quotient",
      "title": "Product and Quotient Rules",
      "zh": "乘积与商的求导",
      "kind": "concept",
      "parent": "mth026-section-3-3",
      "chapter": "mth026-chapter-3",
      "essence": "乘积与商的求导",
      "description": "乘积、商、倒数规则与条件",
      "pages": [
        18,
        18
      ],
      "prerequisites": [
        "mth026-basic-derivative-rules"
      ],
      "sample": false
    },
    {
      "id": "mth026-real-power-rule",
      "title": "General Power Rule",
      "zh": "实数幂求导",
      "kind": "method",
      "parent": "mth026-section-3-3",
      "chapter": "mth026-chapter-3",
      "essence": "实数幂求导",
      "description": "任意实指数的证明及定义域限制",
      "pages": [
        14,
        14
      ],
      "prerequisites": [
        "mth026-exp-log-derivatives"
      ],
      "sample": false
    },
    {
      "id": "mth026-section-3-4",
      "title": "Trigonometric Derivatives",
      "zh": "三角函数求导",
      "kind": "group",
      "parent": "mth026-chapter-3",
      "chapter": "mth026-chapter-3",
      "essence": "三角函数求导",
      "description": "§3.4 · 三角函数求导",
      "pages": [
        3,
        3
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-trig-derivatives",
      "title": "Trigonometric Derivatives",
      "zh": "三角函数求导",
      "kind": "concept",
      "parent": "mth026-section-3-4",
      "chapter": "mth026-chapter-3",
      "essence": "三角函数求导",
      "description": "六种公式，利用第一重要极限与商法则",
      "pages": [
        19,
        23
      ],
      "prerequisites": [
        "mth026-product-quotient",
        "mth026-first-important-limit"
      ],
      "sample": false
    },
    {
      "id": "mth026-section-3-5",
      "title": "Chain Rule",
      "zh": "链式法则",
      "kind": "group",
      "parent": "mth026-chapter-3",
      "chapter": "mth026-chapter-3",
      "essence": "链式法则",
      "description": "§3.5 · 链式法则",
      "pages": [
        3,
        3
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-chain-rule",
      "title": "Chain Rule",
      "zh": "链式法则",
      "kind": "method",
      "parent": "mth026-section-3-5",
      "chapter": "mth026-chapter-3",
      "essence": "链式法则",
      "description": "复合函数求导、多层复合及部分证明",
      "pages": [
        24,
        38
      ],
      "prerequisites": [
        "mth026-composition",
        "mth026-basic-derivative-rules"
      ],
      "sample": false
    },
    {
      "id": "mth026-section-3-6",
      "title": "Higher Derivatives",
      "zh": "高阶导数",
      "kind": "group",
      "parent": "mth026-chapter-3",
      "chapter": "mth026-chapter-3",
      "essence": "高阶导数",
      "description": "§3.6 · 高阶导数",
      "pages": [
        3,
        3
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-higher-derivatives",
      "title": "Higher-Order Derivatives",
      "zh": "高阶导数",
      "kind": "concept",
      "parent": "mth026-section-3-6",
      "chapter": "mth026-chapter-3",
      "essence": "高阶导数",
      "description": "二阶及更高阶记号、速度与加速度",
      "pages": [
        32,
        36
      ],
      "prerequisites": [
        "mth026-chain-rule",
        "mth026-trig-derivatives"
      ],
      "sample": false
    },
    {
      "id": "mth026-section-3-9",
      "title": "Inverse, Exponential and Logarithmic Derivatives",
      "zh": "反函数、指数与对数的导数",
      "kind": "group",
      "parent": "mth026-chapter-3",
      "chapter": "mth026-chapter-3",
      "essence": "反函数、指数与对数的导数",
      "description": "§3.9 · 反函数求导定理、指数对数求导",
      "pages": [
        3,
        3
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-inverse-derivative",
      "title": "Inverse Function Theorem",
      "zh": "反函数求导定理",
      "kind": "theorem",
      "parent": "mth026-section-3-9",
      "chapter": "mth026-chapter-3",
      "essence": "反函数求导定理",
      "description": "严格单调保证反函数、对应点导数互为倒数",
      "pages": [
        2,
        6
      ],
      "prerequisites": [
        "mth026-inverse-functions",
        "mth026-differentiability",
        "mth026-basic-derivative-rules"
      ],
      "sample": false
    },
    {
      "id": "mth026-exp-log-derivatives",
      "title": "Exponential and Logarithmic Derivatives",
      "zh": "指数对数求导",
      "kind": "concept",
      "parent": "mth026-section-3-9",
      "chapter": "mth026-chapter-3",
      "essence": "指数对数求导",
      "description": "ln、exp、一般底数与 ln 绝对值、证明",
      "pages": [
        7,
        33
      ],
      "prerequisites": [
        "mth026-inverse-derivative",
        "mth026-e-limit",
        "mth026-chain-rule"
      ],
      "sample": false
    },
    {
      "id": "mth026-section-3-10",
      "title": "Inverse Trigonometric Derivatives",
      "zh": "反三角函数的导数",
      "kind": "group",
      "parent": "mth026-chapter-3",
      "chapter": "mth026-chapter-3",
      "essence": "反三角函数的导数",
      "description": "§3.10 · 反三角函数求导",
      "pages": [
        3,
        3
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-inverse-trig-derivatives",
      "title": "Inverse Trigonometric Derivatives",
      "zh": "反三角函数求导",
      "kind": "concept",
      "parent": "mth026-section-3-10",
      "chapter": "mth026-chapter-3",
      "essence": "反三角函数求导",
      "description": "arcsin、arccos、arctan 公式及主值范围",
      "pages": [
        10,
        11
      ],
      "prerequisites": [
        "mth026-inverse-derivative",
        "mth026-inverse-trigonometric",
        "mth026-trig-derivatives"
      ],
      "sample": false
    },
    {
      "id": "mth026-section-3-7",
      "title": "Implicit Differentiation",
      "zh": "隐式求导",
      "kind": "group",
      "parent": "mth026-chapter-3",
      "chapter": "mth026-chapter-3",
      "essence": "隐式求导",
      "description": "§3.7 · 隐函数求导、对数求导法",
      "pages": [
        3,
        3
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-implicit-differentiation",
      "title": "Implicit Differentiation",
      "zh": "隐函数求导",
      "kind": "method",
      "parent": "mth026-section-3-7",
      "chapter": "mth026-chapter-3",
      "essence": "隐函数求导",
      "description": "显式与隐式、两边求导、切线计算",
      "pages": [
        12,
        17
      ],
      "prerequisites": [
        "mth026-chain-rule",
        "mth026-product-quotient"
      ],
      "sample": false
    },
    {
      "id": "mth026-logarithmic-differentiation",
      "title": "Logarithmic Differentiation",
      "zh": "对数求导法",
      "kind": "method",
      "parent": "mth026-section-3-7",
      "chapter": "mth026-chapter-3",
      "essence": "对数求导法",
      "description": "变指数幂、乘积商及对数化简",
      "pages": [
        18,
        32
      ],
      "prerequisites": [
        "mth026-implicit-differentiation",
        "mth026-exp-log-derivatives"
      ],
      "sample": false
    },
    {
      "id": "mth026-section-3-8",
      "title": "Related Rates",
      "zh": "相关变化率",
      "kind": "group",
      "parent": "mth026-chapter-3",
      "chapter": "mth026-chapter-3",
      "essence": "相关变化率",
      "description": "§3.8 · 相关变化率",
      "pages": [
        3,
        3
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-related-rates",
      "title": "Related Rates",
      "zh": "相关变化率",
      "kind": "concept",
      "parent": "mth026-section-3-8",
      "chapter": "mth026-chapter-3",
      "essence": "相关变化率",
      "description": "变量依赖时间、建模、求导、代入及单位",
      "pages": [
        23,
        29
      ],
      "prerequisites": [
        "mth026-implicit-differentiation",
        "mth026-trig-derivatives"
      ],
      "sample": false
    },
    {
      "id": "mth026-chapter-4",
      "title": "Applications of Derivatives",
      "zh": "导数应用",
      "kind": "chapter",
      "parent": "mth026",
      "chapter": "mth026-chapter-4",
      "essence": "导数应用",
      "description": "从本章知识组依次探索。",
      "pages": [
        4,
        4
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-section-4-1",
      "title": "Extreme Values",
      "zh": "极值",
      "kind": "group",
      "parent": "mth026-chapter-4",
      "chapter": "mth026-chapter-4",
      "essence": "极值",
      "description": "§4.1 · 全局最值与存在性、临界点定理、闭区间最值求法",
      "pages": [
        4,
        4
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-extreme-values",
      "title": "Global Extrema and Existence",
      "zh": "全局最值与存在性",
      "kind": "concept",
      "parent": "mth026-section-4-1",
      "chapter": "mth026-chapter-4",
      "essence": "全局最值与存在性",
      "description": "最值定义、闭区间连续保证取到最值",
      "pages": [
        2,
        5
      ],
      "prerequisites": [
        "mth026-continuity-rules"
      ],
      "sample": false
    },
    {
      "id": "mth026-critical-points",
      "title": "Critical Point Theorem",
      "zh": "临界点定理",
      "kind": "theorem",
      "parent": "mth026-section-4-1",
      "chapter": "mth026-chapter-4",
      "essence": "临界点定理",
      "description": "端点、驻点、奇异点；必要性与证明",
      "pages": [
        6,
        11
      ],
      "prerequisites": [
        "mth026-extreme-values",
        "mth026-differentiability",
        "mth026-local-sign"
      ],
      "sample": false
    },
    {
      "id": "mth026-closed-interval-extrema",
      "title": "Closed-Interval Extrema",
      "zh": "闭区间最值求法",
      "kind": "concept",
      "parent": "mth026-section-4-1",
      "chapter": "mth026-chapter-4",
      "essence": "闭区间最值求法",
      "description": "枚举候选点并比较函数值",
      "pages": [
        12,
        16
      ],
      "prerequisites": [
        "mth026-critical-points",
        "mth026-basic-derivative-rules"
      ],
      "sample": false
    },
    {
      "id": "mth026-section-4-2",
      "title": "Monotonicity and Concavity",
      "zh": "单调性与凹凸性",
      "kind": "group",
      "parent": "mth026-chapter-4",
      "chapter": "mth026-chapter-4",
      "essence": "单调性与凹凸性",
      "description": "§4.2 · 导数与单调性、单调性应用、凹凸性、拐点",
      "pages": [
        4,
        4
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-derivative-monotonicity",
      "title": "Monotonicity Theorem",
      "zh": "导数与单调性",
      "kind": "theorem",
      "parent": "mth026-section-4-2",
      "chapter": "mth026-chapter-4",
      "essence": "导数与单调性",
      "description": "导数符号、单调区间、孤立零点；不预设 MVT 证明",
      "pages": [
        17,
        26
      ],
      "prerequisites": [
        "mth026-basic-derivative-rules",
        "mth026-continuity-rules"
      ],
      "sample": false
    },
    {
      "id": "mth026-monotonicity-applications",
      "title": "Applications of Monotonicity",
      "zh": "单调性应用",
      "kind": "concept",
      "parent": "mth026-section-4-2",
      "chapter": "mth026-chapter-4",
      "essence": "单调性应用",
      "description": "证明不等式、结合零点定理证明唯一根",
      "pages": [
        27,
        30
      ],
      "prerequisites": [
        "mth026-derivative-monotonicity",
        "mth026-intermediate-value"
      ],
      "sample": false
    },
    {
      "id": "mth026-concavity",
      "title": "Concavity",
      "zh": "凹凸性",
      "kind": "concept",
      "parent": "mth026-section-4-2",
      "chapter": "mth026-chapter-4",
      "essence": "凹凸性",
      "description": "导函数单调性与二阶导数符号",
      "pages": [
        31,
        41
      ],
      "prerequisites": [
        "mth026-derivative-monotonicity",
        "mth026-higher-derivatives"
      ],
      "sample": false
    },
    {
      "id": "mth026-inflection-points",
      "title": "Inflection Points",
      "zh": "拐点",
      "kind": "concept",
      "parent": "mth026-section-4-2",
      "chapter": "mth026-chapter-4",
      "essence": "拐点",
      "description": "凹凸性改变、连续条件、候选点不是充分条件",
      "pages": [
        36,
        41
      ],
      "prerequisites": [
        "mth026-concavity"
      ],
      "sample": false
    },
    {
      "id": "mth026-section-4-3",
      "title": "Derivative Tests",
      "zh": "导数判别",
      "kind": "group",
      "parent": "mth026-chapter-4",
      "chapter": "mth026-chapter-4",
      "essence": "导数判别",
      "description": "§4.3 · 局部极值、一阶导数判别法、二阶导数判别法、开区间最值",
      "pages": [
        4,
        4
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-local-extrema",
      "title": "Local Extrema",
      "zh": "局部极值",
      "kind": "concept",
      "parent": "mth026-section-4-3",
      "chapter": "mth026-chapter-4",
      "essence": "局部极值",
      "description": "局部与全局、端点约定、驻点与奇异点",
      "pages": [
        2,
        5
      ],
      "prerequisites": [
        "mth026-critical-points"
      ],
      "sample": false
    },
    {
      "id": "mth026-first-derivative-test",
      "title": "First Derivative Test",
      "zh": "一阶导数判别法",
      "kind": "method",
      "parent": "mth026-section-4-3",
      "chapter": "mth026-chapter-4",
      "essence": "一阶导数判别法",
      "description": "符号变化与极值判别",
      "pages": [
        6,
        31
      ],
      "prerequisites": [
        "mth026-local-extrema",
        "mth026-derivative-monotonicity"
      ],
      "sample": false
    },
    {
      "id": "mth026-second-derivative-test",
      "title": "Second Derivative Test",
      "zh": "二阶导数判别法",
      "kind": "method",
      "parent": "mth026-section-4-3",
      "chapter": "mth026-chapter-4",
      "essence": "二阶导数判别法",
      "description": "驻点处二阶符号、证明及零值失效",
      "pages": [
        11,
        31
      ],
      "prerequisites": [
        "mth026-first-derivative-test",
        "mth026-higher-derivatives",
        "mth026-local-sign"
      ],
      "sample": false
    },
    {
      "id": "mth026-open-interval-extrema",
      "title": "Extrema on Open Intervals",
      "zh": "开区间最值",
      "kind": "concept",
      "parent": "mth026-section-4-3",
      "chapter": "mth026-chapter-4",
      "essence": "开区间最值",
      "description": "唯一驻点条件、端点趋势及取不到的界",
      "pages": [
        15,
        17
      ],
      "prerequisites": [
        "mth026-first-derivative-test",
        "mth026-limits-at-infinity"
      ],
      "sample": false
    },
    {
      "id": "mth026-section-4-4",
      "title": "Optimization",
      "zh": "最优化",
      "kind": "group",
      "parent": "mth026-chapter-4",
      "chapter": "mth026-chapter-4",
      "essence": "最优化",
      "description": "§4.4 · 实际优化问题",
      "pages": [
        4,
        4
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-optimization",
      "title": "Optimization",
      "zh": "实际优化问题",
      "kind": "concept",
      "parent": "mth026-section-4-4",
      "chapter": "mth026-chapter-4",
      "essence": "实际优化问题",
      "description": "目标函数、约束、可行域、验证全局最值",
      "pages": [
        18,
        33
      ],
      "prerequisites": [
        "mth026-closed-interval-extrema",
        "mth026-open-interval-extrema",
        "mth026-second-derivative-test"
      ],
      "sample": false
    },
    {
      "id": "mth026-section-4-5",
      "title": "Curve Sketching",
      "zh": "曲线绘制",
      "kind": "group",
      "parent": "mth026-chapter-4",
      "chapter": "mth026-chapter-4",
      "essence": "曲线绘制",
      "description": "§4.5 · 微积分综合绘图",
      "pages": [
        4,
        4
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-curve-sketching",
      "title": "Graphing Functions Using Calculus",
      "zh": "微积分综合绘图",
      "kind": "concept",
      "parent": "mth026-section-4-5",
      "chapter": "mth026-chapter-4",
      "essence": "微积分综合绘图",
      "description": "综合定义域、渐近线、导数符号、凹凸性",
      "pages": [
        34,
        40
      ],
      "prerequisites": [
        "mth026-asymptotes",
        "mth026-inflection-points",
        "mth026-first-derivative-test"
      ],
      "sample": false
    },
    {
      "id": "mth026-section-4-6",
      "title": "Mean Value Theorem",
      "zh": "中值定理",
      "kind": "group",
      "parent": "mth026-chapter-4",
      "chapter": "mth026-chapter-4",
      "essence": "中值定理",
      "description": "§4.6 · 罗尔定理、微分中值定理、微分中值定理推论",
      "pages": [
        4,
        4
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-rolles-theorem",
      "title": "Rolle's Theorem",
      "zh": "罗尔定理",
      "kind": "theorem",
      "parent": "mth026-section-4-6",
      "chapter": "mth026-chapter-4",
      "essence": "罗尔定理",
      "description": "条件、存在性与极值证明",
      "pages": [
        2,
        47
      ],
      "prerequisites": [
        "mth026-critical-points",
        "mth026-extreme-values"
      ],
      "sample": false
    },
    {
      "id": "mth026-mean-value-theorem",
      "title": "Mean Value Theorem for Derivatives",
      "zh": "微分中值定理",
      "kind": "theorem",
      "parent": "mth026-section-4-6",
      "chapter": "mth026-chapter-4",
      "essence": "微分中值定理",
      "description": "割线平移构造、证明、物理解释及条件反例",
      "pages": [
        4,
        47
      ],
      "prerequisites": [
        "mth026-rolles-theorem",
        "mth026-tangent-velocity"
      ],
      "sample": false
    },
    {
      "id": "mth026-mvt-applications",
      "title": "Consequences of the Mean Value Theorem",
      "zh": "微分中值定理推论",
      "kind": "theorem",
      "parent": "mth026-section-4-6",
      "chapter": "mth026-chapter-4",
      "essence": "微分中值定理推论",
      "description": "单调性证明、同导数函数相差常数",
      "pages": [
        10,
        11
      ],
      "prerequisites": [
        "mth026-mean-value-theorem"
      ],
      "sample": false
    },
    {
      "id": "mth026-section-4-7",
      "title": "L’Hôpital’s Rule",
      "zh": "洛必达法则",
      "kind": "group",
      "parent": "mth026-chapter-4",
      "chapter": "mth026-chapter-4",
      "essence": "洛必达法则",
      "description": "§4.7 · 洛必达法则：零比零",
      "pages": [
        4,
        4
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-lhopital-zero-zero",
      "title": "L'Hopital's Rule: 0/0",
      "zh": "洛必达法则：零比零",
      "kind": "method",
      "parent": "mth026-section-4-7",
      "chapter": "mth026-chapter-4",
      "essence": "洛必达法则：零比零",
      "description": "未定式识别、分子分母分别求导、重复使用与停止条件",
      "pages": [
        12,
        23
      ],
      "prerequisites": [
        "mth026-algebraic-limits",
        "mth026-exp-log-derivatives",
        "mth026-trig-derivatives"
      ],
      "sample": false
    },
    {
      "id": "mth026-section-4-8",
      "title": "Indeterminate Forms",
      "zh": "未定式",
      "kind": "group",
      "parent": "mth026-chapter-4",
      "chapter": "mth026-chapter-4",
      "essence": "未定式",
      "description": "§4.8 · 洛必达法则：无穷比无穷、其他未定式",
      "pages": [
        4,
        4
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-lhopital-infinity",
      "title": "L'Hopital's Rule: Infinity over Infinity",
      "zh": "洛必达法则：无穷比无穷",
      "kind": "method",
      "parent": "mth026-section-4-8",
      "chapter": "mth026-chapter-4",
      "essence": "洛必达法则：无穷比无穷",
      "description": "无穷比无穷、重写表达式、增长速度比较",
      "pages": [
        24,
        33
      ],
      "prerequisites": [
        "mth026-lhopital-zero-zero",
        "mth026-limits-at-infinity"
      ],
      "sample": false
    },
    {
      "id": "mth026-other-indeterminate-forms",
      "title": "Other Indeterminate Forms",
      "zh": "其他未定式",
      "kind": "concept",
      "parent": "mth026-section-4-8",
      "chapter": "mth026-chapter-4",
      "essence": "其他未定式",
      "description": "乘积、差、幂型转换及非未定式辨别",
      "pages": [
        34,
        44
      ],
      "prerequisites": [
        "mth026-lhopital-infinity",
        "mth026-exp-log-limits"
      ],
      "sample": false
    },
    {
      "id": "mth026-section-4-10",
      "title": "Antiderivatives",
      "zh": "原函数",
      "kind": "group",
      "parent": "mth026-chapter-4",
      "chapter": "mth026-chapter-4",
      "essence": "原函数",
      "description": "§4.10 · 原函数与不定积分、基本原函数公式、不定积分换元法、积分前的代数变形",
      "pages": [
        4,
        4
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-antiderivative",
      "title": "Antiderivatives and Indefinite Integrals",
      "zh": "原函数与不定积分",
      "kind": "concept",
      "parent": "mth026-section-4-10",
      "chapter": "mth026-chapter-4",
      "essence": "原函数与不定积分",
      "description": "原函数定义、任意常数、区间及记号",
      "pages": [
        2,
        4
      ],
      "prerequisites": [
        "mth026-mvt-applications",
        "mth026-basic-derivative-rules"
      ],
      "sample": false
    },
    {
      "id": "mth026-basic-antiderivatives",
      "title": "Basic Antidifferentiation Formulas",
      "zh": "基本原函数公式",
      "kind": "concept",
      "parent": "mth026-section-4-10",
      "chapter": "mth026-chapter-4",
      "essence": "基本原函数公式",
      "description": "幂、指数、对数、三角与反三角标准形式、线性性",
      "pages": [
        5,
        49
      ],
      "prerequisites": [
        "mth026-antiderivative",
        "mth026-real-power-rule",
        "mth026-inverse-trig-derivatives"
      ],
      "sample": false
    },
    {
      "id": "mth026-indefinite-substitution",
      "title": "Substitution for Indefinite Integrals",
      "zh": "不定积分换元法",
      "kind": "concept",
      "parent": "mth026-section-4-10",
      "chapter": "mth026-chapter-4",
      "essence": "不定积分换元法",
      "description": "反向链式法则、广义幂、微分、选取变量、线性换元与对数形式",
      "pages": [
        11,
        47
      ],
      "prerequisites": [
        "mth026-basic-antiderivatives",
        "mth026-chain-rule"
      ],
      "sample": false
    },
    {
      "id": "mth026-integral-algebra",
      "title": "Algebraic Preparation for Integration",
      "zh": "积分前的代数变形",
      "kind": "concept",
      "parent": "mth026-section-4-10",
      "chapter": "mth026-chapter-4",
      "essence": "积分前的代数变形",
      "description": "多项式长除法、配方化为标准形式",
      "pages": [
        18,
        19
      ],
      "prerequisites": [
        "mth026-indefinite-substitution"
      ],
      "sample": false
    },
    {
      "id": "mth026-chapter-5",
      "title": "Integration",
      "zh": "积分",
      "kind": "chapter",
      "parent": "mth026",
      "chapter": "mth026-chapter-5",
      "essence": "积分",
      "description": "从本章知识组依次探索。",
      "pages": [
        5,
        5
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-section-5-1",
      "title": "Area Approximation",
      "zh": "面积逼近",
      "kind": "group",
      "parent": "mth026-chapter-5",
      "chapter": "mth026-chapter-5",
      "essence": "面积逼近",
      "description": "§5.1 · 面积的逼近",
      "pages": [
        5,
        5
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-area-approximation",
      "title": "Area by Approximation",
      "zh": "面积的逼近",
      "kind": "concept",
      "parent": "mth026-section-5-1",
      "chapter": "mth026-chapter-5",
      "essence": "面积的逼近",
      "description": "面积逼近动机、等距分割、内外接矩形、Sigma 记号与具体面积极限；仅作 Riemann Sums 衔接，不重复一般分割、任意取样点及和式极限定义。",
      "pages": [
        20,
        51
      ],
      "prerequisites": [
        "mth026-sequence-limits",
        "mth026-function-domain"
      ],
      "sample": false
    },
    {
      "id": "mth026-section-5-2",
      "title": "Definite Integrals",
      "zh": "定积分",
      "kind": "group",
      "parent": "mth026-chapter-5",
      "chapter": "mth026-chapter-5",
      "essence": "定积分",
      "description": "§5.2 · 定积分定义、定积分几何意义、定积分性质、速度的积分",
      "pages": [
        5,
        5
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-definite-integral",
      "title": "The Definite Integral",
      "zh": "定积分定义",
      "kind": "concept",
      "parent": "mth026-section-5-2",
      "chapter": "mth026-chapter-5",
      "essence": "定积分定义",
      "description": "Riemann Sums 主讲：任意分割、子区间宽度、取样点、和式构造、最大子区间宽度趋零；由和式极限过渡到定积分定义、可积性、记号及连续函数可积。",
      "pages": [
        28,
        30
      ],
      "prerequisites": [
        "mth026-area-approximation",
        "mth026-continuity-rules"
      ],
      "sample": false
    },
    {
      "id": "mth026-signed-integral",
      "title": "Geometric Interpretation of Definite Integrals",
      "zh": "定积分几何意义",
      "kind": "concept",
      "parent": "mth026-section-5-2",
      "chapter": "mth026-chapter-5",
      "essence": "定积分几何意义",
      "description": "有向面积、积分上下限与几何计算",
      "pages": [
        31,
        35
      ],
      "prerequisites": [
        "mth026-definite-integral"
      ],
      "sample": false
    },
    {
      "id": "mth026-integral-properties",
      "title": "Properties of Definite Integrals",
      "zh": "定积分性质",
      "kind": "concept",
      "parent": "mth026-section-5-2",
      "chapter": "mth026-chapter-5",
      "essence": "定积分性质",
      "description": "区间可加、比较、有界性、线性性",
      "pages": [
        36,
        55
      ],
      "prerequisites": [
        "mth026-signed-integral"
      ],
      "sample": false
    },
    {
      "id": "mth026-integral-motion",
      "title": "Integration of Velocity",
      "zh": "速度的积分",
      "kind": "concept",
      "parent": "mth026-section-5-2",
      "chapter": "mth026-chapter-5",
      "essence": "速度的积分",
      "description": "从速度累积到路程与位置，限定速度非负的例子",
      "pages": [
        52,
        54
      ],
      "prerequisites": [
        "mth026-signed-integral",
        "mth026-area-approximation"
      ],
      "sample": false
    },
    {
      "id": "mth026-section-5-3",
      "title": "Accumulation and the First FTC",
      "zh": "累积函数与微积分基本定理 I",
      "kind": "group",
      "parent": "mth026-chapter-5",
      "chapter": "mth026-chapter-5",
      "essence": "累积函数与微积分基本定理 I",
      "description": "§5.3 · 累积函数、第一微积分基本定理、变限积分求导",
      "pages": [
        5,
        5
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-accumulation-function",
      "title": "Accumulation Functions",
      "zh": "累积函数",
      "kind": "concept",
      "parent": "mth026-section-5-3",
      "chapter": "mth026-chapter-5",
      "essence": "累积函数",
      "description": "变上限积分、哑变量及三种积分符号区别",
      "pages": [
        2,
        11
      ],
      "prerequisites": [
        "mth026-definite-integral",
        "mth026-integral-properties",
        "mth026-antiderivative"
      ],
      "sample": false
    },
    {
      "id": "mth026-first-ftc",
      "title": "First Fundamental Theorem of Calculus",
      "zh": "第一微积分基本定理",
      "kind": "theorem",
      "parent": "mth026-section-5-3",
      "chapter": "mth026-chapter-5",
      "essence": "第一微积分基本定理",
      "description": "连续函数的累积函数导数、夹逼证明、原函数存在性",
      "pages": [
        6,
        36
      ],
      "prerequisites": [
        "mth026-accumulation-function",
        "mth026-derivative-definition",
        "mth026-extreme-values",
        "mth026-squeeze-theorem"
      ],
      "sample": false
    },
    {
      "id": "mth026-variable-limit-derivatives",
      "title": "Differentiation of Variable-Limit Integrals",
      "zh": "变限积分求导",
      "kind": "method",
      "parent": "mth026-section-5-3",
      "chapter": "mth026-chapter-5",
      "essence": "变限积分求导",
      "description": "上下限为函数、链式法则与符号",
      "pages": [
        17,
        36
      ],
      "prerequisites": [
        "mth026-first-ftc",
        "mth026-chain-rule"
      ],
      "sample": false
    },
    {
      "id": "mth026-section-5-4",
      "title": "Evaluation and Substitution",
      "zh": "积分计算与换元",
      "kind": "group",
      "parent": "mth026-chapter-5",
      "chapter": "mth026-chapter-5",
      "essence": "积分计算与换元",
      "description": "§5.4 · 第二微积分基本定理、定积分换元法",
      "pages": [
        5,
        5
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-second-ftc",
      "title": "Second Fundamental Theorem of Calculus",
      "zh": "第二微积分基本定理",
      "kind": "theorem",
      "parent": "mth026-section-5-4",
      "chapter": "mth026-chapter-5",
      "essence": "第二微积分基本定理",
      "description": "Newton–Leibniz 公式、证明与计算",
      "pages": [
        13,
        40
      ],
      "prerequisites": [
        "mth026-first-ftc",
        "mth026-mvt-applications",
        "mth026-basic-antiderivatives"
      ],
      "sample": false
    },
    {
      "id": "mth026-definite-substitution",
      "title": "Substitution for Definite Integrals",
      "zh": "定积分换元法",
      "kind": "concept",
      "parent": "mth026-section-5-4",
      "chapter": "mth026-chapter-5",
      "essence": "定积分换元法",
      "description": "换变量、微分和上下限，定积分换元定理",
      "pages": [
        24,
        39
      ],
      "prerequisites": [
        "mth026-second-ftc",
        "mth026-indefinite-substitution"
      ],
      "sample": false
    },
    {
      "id": "mth026-section-5-5",
      "title": "Integral Properties",
      "zh": "积分性质",
      "kind": "group",
      "parent": "mth026-chapter-5",
      "chapter": "mth026-chapter-5",
      "essence": "积分性质",
      "description": "§5.5 · 函数平均值、积分中值定理、定积分对称性、定积分周期性",
      "pages": [
        5,
        5
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-integral-average",
      "title": "Average Value of a Function",
      "zh": "函数平均值",
      "kind": "concept",
      "parent": "mth026-section-5-5",
      "chapter": "mth026-chapter-5",
      "essence": "函数平均值",
      "description": "区间平均值、计算与有向面积意义",
      "pages": [
        2,
        4
      ],
      "prerequisites": [
        "mth026-second-ftc"
      ],
      "sample": false
    },
    {
      "id": "mth026-integral-mvt",
      "title": "Mean Value Theorem for Integrals",
      "zh": "积分中值定理",
      "kind": "theorem",
      "parent": "mth026-section-5-5",
      "chapter": "mth026-chapter-5",
      "essence": "积分中值定理",
      "description": "连续条件、存在性、通过 FFTC 与微分 MVT 证明",
      "pages": [
        5,
        9
      ],
      "prerequisites": [
        "mth026-integral-average",
        "mth026-first-ftc",
        "mth026-mean-value-theorem"
      ],
      "sample": false
    },
    {
      "id": "mth026-integral-symmetry",
      "title": "Symmetry in Definite Integrals",
      "zh": "定积分对称性",
      "kind": "concept",
      "parent": "mth026-section-5-5",
      "chapter": "mth026-chapter-5",
      "essence": "定积分对称性",
      "description": "奇偶函数在对称区间的积分、换元证明",
      "pages": [
        56,
        57
      ],
      "prerequisites": [
        "mth026-function-properties",
        "mth026-definite-substitution"
      ],
      "sample": false
    },
    {
      "id": "mth026-integral-periodicity",
      "title": "Periodicity in Definite Integrals",
      "zh": "定积分周期性",
      "kind": "concept",
      "parent": "mth026-section-5-5",
      "chapter": "mth026-chapter-5",
      "essence": "定积分周期性",
      "description": "平移、整周期积分及绝对值正弦例子",
      "pages": [
        15,
        18
      ],
      "prerequisites": [
        "mth026-definite-substitution",
        "mth026-integral-properties",
        "mth026-trigonometric-functions"
      ],
      "sample": false
    },
    {
      "id": "mth026-chapter-6",
      "title": "Integration Techniques",
      "zh": "积分技巧",
      "kind": "chapter",
      "parent": "mth026",
      "chapter": "mth026-chapter-6",
      "essence": "积分技巧",
      "description": "从本章知识组依次探索。",
      "pages": [
        6,
        6
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-section-7-2",
      "title": "Integration by Parts",
      "zh": "分部积分",
      "kind": "group",
      "parent": "mth026-chapter-6",
      "chapter": "mth026-chapter-6",
      "essence": "分部积分",
      "description": "§7.2 · 分部积分法、重复与循环分部积分、积分递推公式",
      "pages": [
        6,
        6
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-integration-by-parts",
      "title": "Integration by Parts",
      "zh": "分部积分法",
      "kind": "concept",
      "parent": "mth026-section-7-2",
      "chapter": "mth026-chapter-6",
      "essence": "分部积分法",
      "description": "逆乘积法则、定积分与不定积分、LIPET 选择",
      "pages": [
        27,
        53
      ],
      "prerequisites": [
        "mth026-product-quotient",
        "mth026-second-ftc",
        "mth026-basic-antiderivatives"
      ],
      "sample": false
    },
    {
      "id": "mth026-repeated-parts",
      "title": "Repeated and Cyclic Integration by Parts",
      "zh": "重复与循环分部积分",
      "kind": "concept",
      "parent": "mth026-section-7-2",
      "chapter": "mth026-chapter-6",
      "essence": "重复与循环分部积分",
      "description": "多次分部、回到原积分时解方程",
      "pages": [
        38,
        43
      ],
      "prerequisites": [
        "mth026-integration-by-parts"
      ],
      "sample": false
    },
    {
      "id": "mth026-reduction-formulas",
      "title": "Reduction Formulas",
      "zh": "积分递推公式",
      "kind": "concept",
      "parent": "mth026-section-7-2",
      "chapter": "mth026-chapter-6",
      "essence": "积分递推公式",
      "description": "正弦幂次递推、与换元及恒等式比较",
      "pages": [
        54,
        59
      ],
      "prerequisites": [
        "mth026-repeated-parts",
        "mth026-indefinite-substitution",
        "mth026-trigonometric-functions"
      ],
      "sample": false
    },
    {
      "id": "mth026-section-7-1",
      "title": "Integration Formulas",
      "zh": "积分公式",
      "kind": "group",
      "parent": "mth026-chapter-6",
      "chapter": "mth026-chapter-6",
      "essence": "积分公式",
      "description": "§7.1 · 部分分式分解初例",
      "pages": [
        6,
        6
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth026-partial-fractions-intro",
      "title": "Partial Fraction Decomposition: Example",
      "zh": "部分分式分解初例",
      "kind": "concept",
      "parent": "mth026-section-7-1",
      "chapter": "mth026-chapter-6",
      "essence": "部分分式分解初例",
      "description": "仅讲义中两个不同一次因子的示例，不扩展全章",
      "pages": [
        52,
        52
      ],
      "prerequisites": [
        "mth026-integral-algebra"
      ],
      "sample": false
    },
    {
      "id": "mth028",
      "title": "Linear Algebra",
      "zh": "线性代数",
      "kind": "course",
      "parent": "",
      "chapter": "",
      "essence": "线性代数",
      "description": "69 个核心知识点，已接入 63 篇学生端正文；未取得正文的节点保留课程概览。",
      "pages": [
        1,
        100
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth028-chapter-1",
      "title": "Systems and Vectors",
      "zh": "方程组与向量",
      "kind": "chapter",
      "parent": "mth028",
      "chapter": "mth028-chapter-1",
      "essence": "方程组与向量",
      "description": "从本章知识组依次探索。",
      "pages": [
        1,
        1
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth028-section-1-1",
      "title": "Systems and Matrix Notation",
      "zh": "方程与矩阵语言",
      "kind": "group",
      "parent": "mth028-chapter-1",
      "chapter": "mth028-chapter-1",
      "essence": "方程与矩阵语言",
      "description": "§1.1 · 线性方程组、解的存在与数量、系数矩阵与增广矩阵、初等行变换",
      "pages": [
        1,
        1
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth028-linear-systems",
      "title": "Systems of Linear Equations",
      "zh": "线性方程组",
      "kind": "concept",
      "parent": "mth028-section-1-1",
      "chapter": "mth028-chapter-1",
      "essence": "线性方程组",
      "description": "线性方程、解与解集、等价方程组",
      "pages": [
        10,
        13
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth028-solution-types",
      "title": "Consistency and Solution Types",
      "zh": "解的存在与数量",
      "kind": "concept",
      "parent": "mth028-section-1-1",
      "chapter": "mth028-chapter-1",
      "essence": "解的存在与数量",
      "description": "一致与不一致、三种解的情况、二维及三维几何意义",
      "pages": [
        14,
        33
      ],
      "prerequisites": [
        "mth028-linear-systems"
      ],
      "sample": false
    },
    {
      "id": "mth028-matrix-notation",
      "title": "Coefficient and Augmented Matrices",
      "zh": "系数矩阵与增广矩阵",
      "kind": "concept",
      "parent": "mth028-section-1-1",
      "chapter": "mth028-chapter-1",
      "essence": "系数矩阵与增广矩阵",
      "description": "矩阵尺寸、元素、系数与常数列",
      "pages": [
        16,
        17
      ],
      "prerequisites": [
        "mth028-linear-systems"
      ],
      "sample": false
    },
    {
      "id": "mth028-row-operations",
      "title": "Elementary Row Operations",
      "zh": "初等行变换",
      "kind": "concept",
      "parent": "mth028-section-1-1",
      "chapter": "mth028-chapter-1",
      "essence": "初等行变换",
      "description": "消元动机、三种行变换、行等价与解集保持",
      "pages": [
        18,
        31
      ],
      "prerequisites": [
        "mth028-matrix-notation",
        "mth028-linear-systems"
      ],
      "sample": false
    },
    {
      "id": "mth028-section-1-2",
      "title": "Elimination and Solutions",
      "zh": "消元与解的结构",
      "kind": "group",
      "parent": "mth028-chapter-1",
      "chapter": "mth028-chapter-1",
      "essence": "消元与解的结构",
      "description": "§1.2 · 阶梯形与简化阶梯形、主元位置与主元列、行化简算法、基本变量与自由变量、存在唯一性定理",
      "pages": [
        1,
        1
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth028-echelon-forms",
      "title": "Echelon Forms",
      "zh": "阶梯形与简化阶梯形",
      "kind": "concept",
      "parent": "mth028-section-1-2",
      "chapter": "mth028-chapter-1",
      "essence": "阶梯形与简化阶梯形",
      "description": "REF、RREF、唯一性及区别",
      "pages": [
        3,
        6
      ],
      "prerequisites": [
        "mth028-row-operations"
      ],
      "sample": false
    },
    {
      "id": "mth028-pivots",
      "title": "Pivot Positions and Columns",
      "zh": "主元位置与主元列",
      "kind": "concept",
      "parent": "mth028-section-1-2",
      "chapter": "mth028-chapter-1",
      "essence": "主元位置与主元列",
      "description": "原矩阵位置、主元与主元列的区别",
      "pages": [
        7,
        9
      ],
      "prerequisites": [
        "mth028-echelon-forms"
      ],
      "sample": false
    },
    {
      "id": "mth028-row-reduction",
      "title": "Row Reduction Algorithm",
      "zh": "行化简算法",
      "kind": "method",
      "parent": "mth028-section-1-2",
      "chapter": "mth028-chapter-1",
      "essence": "行化简算法",
      "description": "前向与后向消元、完整算法",
      "pages": [
        8,
        11
      ],
      "prerequisites": [
        "mth028-pivots"
      ],
      "sample": false
    },
    {
      "id": "mth028-free-variables",
      "title": "Basic and Free Variables",
      "zh": "基本变量与自由变量",
      "kind": "concept",
      "parent": "mth028-section-1-2",
      "chapter": "mth028-chapter-1",
      "essence": "基本变量与自由变量",
      "description": "参数化标量解、几何意义",
      "pages": [
        12,
        14
      ],
      "prerequisites": [
        "mth028-row-reduction"
      ],
      "sample": false
    },
    {
      "id": "mth028-existence-uniqueness",
      "title": "Existence and Uniqueness Theorem",
      "zh": "存在唯一性定理",
      "kind": "theorem",
      "parent": "mth028-section-1-2",
      "chapter": "mth028-chapter-1",
      "essence": "存在唯一性定理",
      "description": "增广列主元判据、自由变量、含参数系统及多右端求解",
      "pages": [
        15,
        22
      ],
      "prerequisites": [
        "mth028-free-variables",
        "mth028-solution-types"
      ],
      "sample": false
    },
    {
      "id": "mth028-section-1-3",
      "title": "Vectors and Span",
      "zh": "向量与张成",
      "kind": "group",
      "parent": "mth028-chapter-1",
      "chapter": "mth028-chapter-1",
      "essence": "向量与张成",
      "description": "§1.3 · 实向量与运算、线性组合、张成",
      "pages": [
        1,
        1
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth028-vectors",
      "title": "Vectors in R^n",
      "zh": "实向量与运算",
      "kind": "concept",
      "parent": "mth028-section-1-3",
      "chapter": "mth028-chapter-1",
      "essence": "实向量与运算",
      "description": "列向量、加法、数乘、零向量及几何意义、运算性质",
      "pages": [
        2,
        9
      ],
      "prerequisites": [
        "mth028-matrix-notation"
      ],
      "sample": false
    },
    {
      "id": "mth028-linear-combinations",
      "title": "Linear Combinations",
      "zh": "线性组合",
      "kind": "concept",
      "parent": "mth028-section-1-3",
      "chapter": "mth028-chapter-1",
      "essence": "线性组合",
      "description": "权重、几何网格、向量方程与消元",
      "pages": [
        10,
        14
      ],
      "prerequisites": [
        "mth028-vectors",
        "mth028-row-reduction"
      ],
      "sample": false
    },
    {
      "id": "mth028-span",
      "title": "Span",
      "zh": "张成",
      "kind": "concept",
      "parent": "mth028-section-1-3",
      "chapter": "mth028-chapter-1",
      "essence": "张成",
      "description": "所有线性组合的集合、成员判定及直线平面几何",
      "pages": [
        15,
        20
      ],
      "prerequisites": [
        "mth028-linear-combinations",
        "mth028-existence-uniqueness"
      ],
      "sample": false
    },
    {
      "id": "mth028-section-1-4",
      "title": "Matrix Equations",
      "zh": "矩阵方程",
      "kind": "group",
      "parent": "mth028-chapter-1",
      "chapter": "mth028-chapter-1",
      "essence": "矩阵方程",
      "description": "§1.4 · 矩阵向量乘积、矩阵方程、列向量张成判据、矩阵向量乘积的线性性质",
      "pages": [
        1,
        1
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth028-matrix-vector-product",
      "title": "Matrix-Vector Product",
      "zh": "矩阵向量乘积",
      "kind": "concept",
      "parent": "mth028-section-1-4",
      "chapter": "mth028-chapter-1",
      "essence": "矩阵向量乘积",
      "description": "列组合定义、行计算、尺寸及单位矩阵",
      "pages": [
        21,
        25
      ],
      "prerequisites": [
        "mth028-linear-combinations"
      ],
      "sample": false
    },
    {
      "id": "mth028-matrix-equation",
      "title": "The Matrix Equation Ax = b",
      "zh": "矩阵方程",
      "kind": "concept",
      "parent": "mth028-section-1-4",
      "chapter": "mth028-chapter-1",
      "essence": "矩阵方程",
      "description": "三种等价表达、增广矩阵与解集",
      "pages": [
        26,
        27
      ],
      "prerequisites": [
        "mth028-matrix-vector-product",
        "mth028-existence-uniqueness"
      ],
      "sample": false
    },
    {
      "id": "mth028-spanning-criterion",
      "title": "Spanning Criterion for Matrix Columns",
      "zh": "列向量张成判据",
      "kind": "theorem",
      "parent": "mth028-section-1-4",
      "chapter": "mth028-chapter-1",
      "essence": "列向量张成判据",
      "description": "对每个 b 可解、每行有主元、张成整个目标空间",
      "pages": [
        28,
        33
      ],
      "prerequisites": [
        "mth028-matrix-equation",
        "mth028-span",
        "mth028-pivots"
      ],
      "sample": false
    },
    {
      "id": "mth028-matrix-vector-linearity",
      "title": "Linearity of Matrix-Vector Products",
      "zh": "矩阵向量乘积的线性性质",
      "kind": "concept",
      "parent": "mth028-section-1-4",
      "chapter": "mth028-chapter-1",
      "essence": "矩阵向量乘积的线性性质",
      "description": "加法与数乘保持及证明",
      "pages": [
        31,
        33
      ],
      "prerequisites": [
        "mth028-matrix-vector-product"
      ],
      "sample": false
    },
    {
      "id": "mth028-section-1-5",
      "title": "Parametric Solution Sets",
      "zh": "参数解集",
      "kind": "group",
      "parent": "mth028-chapter-1",
      "chapter": "mth028-chapter-1",
      "essence": "参数解集",
      "description": "§1.5 · 齐次方程组、参数向量形式、非齐次方程组解集",
      "pages": [
        1,
        1
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth028-homogeneous-systems",
      "title": "Homogeneous Linear Systems",
      "zh": "齐次方程组",
      "kind": "concept",
      "parent": "mth028-section-1-5",
      "chapter": "mth028-chapter-1",
      "essence": "齐次方程组",
      "description": "平凡解、非平凡解与自由变量",
      "pages": [
        2,
        7
      ],
      "prerequisites": [
        "mth028-matrix-equation",
        "mth028-free-variables"
      ],
      "sample": false
    },
    {
      "id": "mth028-parametric-vector-form",
      "title": "Parametric Vector Form",
      "zh": "参数向量形式",
      "kind": "concept",
      "parent": "mth028-section-1-5",
      "chapter": "mth028-chapter-1",
      "essence": "参数向量形式",
      "description": "齐次解集的向量参数化、直线平面与张成",
      "pages": [
        4,
        7
      ],
      "prerequisites": [
        "mth028-homogeneous-systems",
        "mth028-span"
      ],
      "sample": false
    },
    {
      "id": "mth028-nonhomogeneous-solutions",
      "title": "Solution Sets of Nonhomogeneous Systems",
      "zh": "非齐次方程组解集",
      "kind": "concept",
      "parent": "mth028-section-1-5",
      "chapter": "mth028-chapter-1",
      "essence": "非齐次方程组解集",
      "description": "特解加齐次解、证明、平移与求解步骤",
      "pages": [
        8,
        29
      ],
      "prerequisites": [
        "mth028-parametric-vector-form",
        "mth028-matrix-vector-linearity"
      ],
      "sample": false
    },
    {
      "id": "mth028-section-1-7",
      "title": "Linear Independence",
      "zh": "线性相关性",
      "kind": "group",
      "parent": "mth028-chapter-1",
      "chapter": "mth028-chapter-1",
      "essence": "线性相关性",
      "description": "§1.7 · 线性无关与相关、线性相关判据",
      "pages": [
        1,
        1
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth028-linear-independence",
      "title": "Linear Independence and Dependence",
      "zh": "线性无关与相关",
      "kind": "concept",
      "parent": "mth028-section-1-7",
      "chapter": "mth028-chapter-1",
      "essence": "线性无关与相关",
      "description": "定义、齐次方程与主元列判定、相关关系",
      "pages": [
        16,
        19
      ],
      "prerequisites": [
        "mth028-homogeneous-systems",
        "mth028-pivots"
      ],
      "sample": false
    },
    {
      "id": "mth028-dependence-criteria",
      "title": "Characterization of Linear Dependence",
      "zh": "线性相关判据",
      "kind": "concept",
      "parent": "mth028-section-1-7",
      "chapter": "mth028-chapter-1",
      "essence": "线性相关判据",
      "description": "单个及两个向量、前序向量线性组合、零向量及数量判据",
      "pages": [
        20,
        29
      ],
      "prerequisites": [
        "mth028-linear-independence",
        "mth028-span"
      ],
      "sample": false
    },
    {
      "id": "mth028-chapter-2",
      "title": "Linear Maps and Matrix Algebra",
      "zh": "线性映射与矩阵代数",
      "kind": "chapter",
      "parent": "mth028",
      "chapter": "mth028-chapter-2",
      "essence": "线性映射与矩阵代数",
      "description": "从本章知识组依次探索。",
      "pages": [
        2,
        2
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth028-section-1-8",
      "title": "Linear Transformations",
      "zh": "线性映射",
      "kind": "group",
      "parent": "mth028-chapter-2",
      "chapter": "mth028-chapter-2",
      "essence": "线性映射",
      "description": "§1.8 · 映射与矩阵变换、线性变换、投影与剪切",
      "pages": [
        2,
        2
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth028-transformations",
      "title": "Transformations and Matrix Transformations",
      "zh": "映射与矩阵变换",
      "kind": "concept",
      "parent": "mth028-section-1-8",
      "chapter": "mth028-chapter-2",
      "essence": "映射与矩阵变换",
      "description": "定义域、陪域、像、值域、原像",
      "pages": [
        3,
        7
      ],
      "prerequisites": [
        "mth028-matrix-equation",
        "mth028-span"
      ],
      "sample": false
    },
    {
      "id": "mth028-linear-transformations",
      "title": "Linear Transformations",
      "zh": "线性变换",
      "kind": "concept",
      "parent": "mth028-section-1-8",
      "chapter": "mth028-chapter-2",
      "essence": "线性变换",
      "description": "定义、保持线性组合、零向量及反例",
      "pages": [
        8,
        10
      ],
      "prerequisites": [
        "mth028-transformations",
        "mth028-matrix-vector-linearity"
      ],
      "sample": false
    },
    {
      "id": "mth028-projection-shear",
      "title": "Projection and Shear",
      "zh": "投影与剪切",
      "kind": "concept",
      "parent": "mth028-section-1-8",
      "chapter": "mth028-chapter-2",
      "essence": "投影与剪切",
      "description": "具体矩阵作用及几何图像",
      "pages": [
        11,
        12
      ],
      "prerequisites": [
        "mth028-linear-transformations"
      ],
      "sample": false
    },
    {
      "id": "mth028-section-1-9",
      "title": "Matrix Representations",
      "zh": "矩阵表示与映射性质",
      "kind": "group",
      "parent": "mth028-chapter-2",
      "chapter": "mth028-chapter-2",
      "essence": "矩阵表示与映射性质",
      "description": "§1.9 · 线性变换的标准矩阵、几何线性变换、满射、单射",
      "pages": [
        2,
        2
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth028-standard-matrix",
      "title": "The Standard Matrix of a Linear Transformation",
      "zh": "线性变换的标准矩阵",
      "kind": "concept",
      "parent": "mth028-section-1-9",
      "chapter": "mth028-chapter-2",
      "essence": "线性变换的标准矩阵",
      "description": "标准基向量的像、存在唯一性证明及构造",
      "pages": [
        13,
        17
      ],
      "prerequisites": [
        "mth028-linear-transformations",
        "mth028-matrix-vector-product"
      ],
      "sample": false
    },
    {
      "id": "mth028-geometric-transformations",
      "title": "Geometric Linear Transformations",
      "zh": "几何线性变换",
      "kind": "concept",
      "parent": "mth028-section-1-9",
      "chapter": "mth028-chapter-2",
      "essence": "几何线性变换",
      "description": "反射、旋转、缩放及单位正方形图像",
      "pages": [
        18,
        23
      ],
      "prerequisites": [
        "mth028-standard-matrix"
      ],
      "sample": false
    },
    {
      "id": "mth028-onto",
      "title": "Onto Mappings",
      "zh": "满射",
      "kind": "concept",
      "parent": "mth028-section-1-9",
      "chapter": "mth028-chapter-2",
      "essence": "满射",
      "description": "值域等于陪域、每行主元判据",
      "pages": [
        24,
        33
      ],
      "prerequisites": [
        "mth028-standard-matrix",
        "mth028-spanning-criterion"
      ],
      "sample": false
    },
    {
      "id": "mth028-one-to-one",
      "title": "One-to-one Mappings",
      "zh": "单射",
      "kind": "concept",
      "parent": "mth028-section-1-9",
      "chapter": "mth028-chapter-2",
      "essence": "单射",
      "description": "原像唯一、零空间条件（不提前使用零空间术语）、列无关与维数限制",
      "pages": [
        24,
        33
      ],
      "prerequisites": [
        "mth028-standard-matrix",
        "mth028-linear-independence"
      ],
      "sample": false
    },
    {
      "id": "mth028-section-2-1",
      "title": "Matrix Algebra",
      "zh": "矩阵代数",
      "kind": "group",
      "parent": "mth028-chapter-2",
      "chapter": "mth028-chapter-2",
      "essence": "矩阵代数",
      "description": "§2.1 · 矩阵加法与数乘、矩阵乘法、变换复合、矩阵乘法性质、矩阵幂、转置与对称矩阵",
      "pages": [
        2,
        2
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth028-matrix-addition",
      "title": "Matrix Addition and Scalar Multiplication",
      "zh": "矩阵加法与数乘",
      "kind": "concept",
      "parent": "mth028-section-2-1",
      "chapter": "mth028-chapter-2",
      "essence": "矩阵加法与数乘",
      "description": "矩阵相等、零矩阵、对角矩阵及运算性质",
      "pages": [
        2,
        6
      ],
      "prerequisites": [
        "mth028-matrix-notation",
        "mth028-vectors"
      ],
      "sample": false
    },
    {
      "id": "mth028-matrix-multiplication",
      "title": "Matrix Multiplication",
      "zh": "矩阵乘法",
      "kind": "concept",
      "parent": "mth028-section-2-1",
      "chapter": "mth028-chapter-2",
      "essence": "矩阵乘法",
      "description": "列定义、行列规则、尺寸、行列观察",
      "pages": [
        7,
        12
      ],
      "prerequisites": [
        "mth028-matrix-vector-product"
      ],
      "sample": false
    },
    {
      "id": "mth028-composition",
      "title": "Composition of Transformations",
      "zh": "变换复合",
      "kind": "concept",
      "parent": "mth028-section-2-1",
      "chapter": "mth028-chapter-2",
      "essence": "变换复合",
      "description": "复合顺序与矩阵乘积的关系",
      "pages": [
        9,
        9
      ],
      "prerequisites": [
        "mth028-standard-matrix",
        "mth028-matrix-multiplication"
      ],
      "sample": false
    },
    {
      "id": "mth028-matrix-product-laws",
      "title": "Properties of Matrix Multiplication",
      "zh": "矩阵乘法性质",
      "kind": "concept",
      "parent": "mth028-section-2-1",
      "chapter": "mth028-chapter-2",
      "essence": "矩阵乘法性质",
      "description": "结合分配律、单位矩阵、非交换、消去律失效、零乘积",
      "pages": [
        13,
        16
      ],
      "prerequisites": [
        "mth028-composition",
        "mth028-matrix-addition"
      ],
      "sample": false
    },
    {
      "id": "mth028-matrix-powers",
      "title": "Powers of a Matrix",
      "zh": "矩阵幂",
      "kind": "concept",
      "parent": "mth028-section-2-1",
      "chapter": "mth028-chapter-2",
      "essence": "矩阵幂",
      "description": "非负整数幂及重复作用",
      "pages": [
        17,
        17
      ],
      "prerequisites": [
        "mth028-matrix-product-laws"
      ],
      "sample": false
    },
    {
      "id": "mth028-transpose",
      "title": "Transpose and Symmetric Matrices",
      "zh": "转置与对称矩阵",
      "kind": "concept",
      "parent": "mth028-section-2-1",
      "chapter": "mth028-chapter-2",
      "essence": "转置与对称矩阵",
      "description": "转置、对称与反对称、乘积转置逆序",
      "pages": [
        18,
        22
      ],
      "prerequisites": [
        "mth028-matrix-multiplication",
        "mth028-matrix-addition"
      ],
      "sample": false
    },
    {
      "id": "mth028-section-2-2",
      "title": "Inverse Matrices",
      "zh": "逆矩阵",
      "kind": "group",
      "parent": "mth028-chapter-2",
      "chapter": "mth028-chapter-2",
      "essence": "逆矩阵",
      "description": "§2.2 · 逆矩阵、二阶矩阵求逆、用逆矩阵解方程组、初等矩阵、增广矩阵求逆",
      "pages": [
        2,
        2
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth028-inverse-matrix",
      "title": "The Inverse of a Matrix",
      "zh": "逆矩阵",
      "kind": "concept",
      "parent": "mth028-section-2-2",
      "chapter": "mth028-chapter-2",
      "essence": "逆矩阵",
      "description": "定义、唯一性、奇异矩阵与例子",
      "pages": [
        23,
        26
      ],
      "prerequisites": [
        "mth028-matrix-product-laws"
      ],
      "sample": false
    },
    {
      "id": "mth028-inverse-two-by-two",
      "title": "Inverse of a 2 by 2 Matrix",
      "zh": "二阶矩阵求逆",
      "kind": "concept",
      "parent": "mth028-section-2-2",
      "chapter": "mth028-chapter-2",
      "essence": "二阶矩阵求逆",
      "description": "ad-bc 判据、公式与证明；不依赖一般行列式",
      "pages": [
        27,
        29
      ],
      "prerequisites": [
        "mth028-inverse-matrix",
        "mth028-row-operations"
      ],
      "sample": false
    },
    {
      "id": "mth028-inverse-linear-system",
      "title": "Solving Linear Systems with an Inverse",
      "zh": "用逆矩阵解方程组",
      "kind": "concept",
      "parent": "mth028-section-2-2",
      "chapter": "mth028-chapter-2",
      "essence": "用逆矩阵解方程组",
      "description": "唯一解及逆矩阵运算性质",
      "pages": [
        30,
        33
      ],
      "prerequisites": [
        "mth028-inverse-matrix",
        "mth028-matrix-equation",
        "mth028-transpose"
      ],
      "sample": false
    },
    {
      "id": "mth028-elementary-matrices",
      "title": "Elementary Matrices",
      "zh": "初等矩阵",
      "kind": "concept",
      "parent": "mth028-section-2-2",
      "chapter": "mth028-chapter-2",
      "essence": "初等矩阵",
      "description": "行操作与左乘、逆初等矩阵、右乘与列操作",
      "pages": [
        34,
        38
      ],
      "prerequisites": [
        "mth028-inverse-matrix",
        "mth028-row-operations"
      ],
      "sample": false
    },
    {
      "id": "mth028-inverse-algorithm",
      "title": "Algorithm for Finding an Inverse",
      "zh": "增广矩阵求逆",
      "kind": "method",
      "parent": "mth028-section-2-2",
      "chapter": "mth028-chapter-2",
      "essence": "增广矩阵求逆",
      "description": "可逆判据、初等矩阵乘积、A 与 I 同时化简、指定列求解",
      "pages": [
        39,
        45
      ],
      "prerequisites": [
        "mth028-elementary-matrices",
        "mth028-row-reduction"
      ],
      "sample": false
    },
    {
      "id": "mth028-section-2-3",
      "title": "Invertibility",
      "zh": "可逆性统一",
      "kind": "group",
      "parent": "mth028-chapter-2",
      "chapter": "mth028-chapter-2",
      "essence": "可逆性统一",
      "description": "§2.3 · 可逆矩阵定理、可逆线性变换",
      "pages": [
        2,
        2
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth028-invertible-matrix-theorem",
      "title": "Invertible Matrix Theorem",
      "zh": "可逆矩阵定理",
      "kind": "theorem",
      "parent": "mth028-section-2-3",
      "chapter": "mth028-chapter-2",
      "essence": "可逆矩阵定理",
      "description": "方阵等价条件、证明链、单侧逆与综合判断",
      "pages": [
        46,
        56
      ],
      "prerequisites": [
        "mth028-inverse-algorithm",
        "mth028-onto",
        "mth028-one-to-one",
        "mth028-inverse-linear-system"
      ],
      "sample": false
    },
    {
      "id": "mth028-invertible-transformations",
      "title": "Invertible Linear Transformations",
      "zh": "可逆线性变换",
      "kind": "concept",
      "parent": "mth028-section-2-3",
      "chapter": "mth028-chapter-2",
      "essence": "可逆线性变换",
      "description": "逆映射与逆矩阵的对应",
      "pages": [
        54,
        55
      ],
      "prerequisites": [
        "mth028-invertible-matrix-theorem",
        "mth028-composition"
      ],
      "sample": false
    },
    {
      "id": "mth028-chapter-3",
      "title": "Subspaces and Dimension",
      "zh": "空间结构与维数",
      "kind": "chapter",
      "parent": "mth028",
      "chapter": "mth028-chapter-3",
      "essence": "空间结构与维数",
      "description": "从本章知识组依次探索。",
      "pages": [
        3,
        3
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth028-section-2-8",
      "title": "Subspaces and Bases",
      "zh": "子空间与基",
      "kind": "group",
      "parent": "mth028-chapter-3",
      "chapter": "mth028-chapter-3",
      "essence": "子空间与基",
      "description": "§2.8 · 实向量空间的子空间、零空间、列空间、核与值域、子空间的基、零空间的基、列空间的基",
      "pages": [
        3,
        3
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth028-subspaces",
      "title": "Subspaces of R^n",
      "zh": "实向量空间的子空间",
      "kind": "concept",
      "parent": "mth028-section-2-8",
      "chapter": "mth028-chapter-3",
      "essence": "实向量空间的子空间",
      "description": "零向量、封闭性、反例、环境空间区别、Span 为子空间",
      "pages": [
        2,
        10
      ],
      "prerequisites": [
        "mth028-span",
        "mth028-linear-independence"
      ],
      "sample": false
    },
    {
      "id": "mth028-null-space",
      "title": "Null Space",
      "zh": "零空间",
      "kind": "concept",
      "parent": "mth028-section-2-8",
      "chapter": "mth028-chapter-3",
      "essence": "零空间",
      "description": "定义、子空间证明与齐次方程联系",
      "pages": [
        11,
        13
      ],
      "prerequisites": [
        "mth028-subspaces",
        "mth028-parametric-vector-form",
        "mth028-matrix-vector-linearity"
      ],
      "sample": false
    },
    {
      "id": "mth028-column-space",
      "title": "Column Space",
      "zh": "列空间",
      "kind": "concept",
      "parent": "mth028-section-2-8",
      "chapter": "mth028-chapter-3",
      "essence": "列空间",
      "description": "定义、成员判定、与值域及可解性联系",
      "pages": [
        12,
        13
      ],
      "prerequisites": [
        "mth028-subspaces",
        "mth028-spanning-criterion"
      ],
      "sample": false
    },
    {
      "id": "mth028-kernel-range",
      "title": "Kernel and Range",
      "zh": "核与值域",
      "kind": "concept",
      "parent": "mth028-section-2-8",
      "chapter": "mth028-chapter-3",
      "essence": "核与值域",
      "description": "映射术语与 Nul、Col 对应",
      "pages": [
        15,
        15
      ],
      "prerequisites": [
        "mth028-column-space",
        "mth028-null-space",
        "mth028-one-to-one"
      ],
      "sample": false
    },
    {
      "id": "mth028-basis",
      "title": "Basis for a Subspace",
      "zh": "子空间的基",
      "kind": "concept",
      "parent": "mth028-section-2-8",
      "chapter": "mth028-chapter-3",
      "essence": "子空间的基",
      "description": "张成与无关两个条件、标准基",
      "pages": [
        16,
        17
      ],
      "prerequisites": [
        "mth028-subspaces",
        "mth028-linear-independence"
      ],
      "sample": false
    },
    {
      "id": "mth028-null-space-basis",
      "title": "Basis for Null Space",
      "zh": "零空间的基",
      "kind": "concept",
      "parent": "mth028-section-2-8",
      "chapter": "mth028-chapter-3",
      "essence": "零空间的基",
      "description": "从参数向量形式提取基",
      "pages": [
        18,
        19
      ],
      "prerequisites": [
        "mth028-basis",
        "mth028-null-space"
      ],
      "sample": false
    },
    {
      "id": "mth028-column-space-basis",
      "title": "Basis for Column Space",
      "zh": "列空间的基",
      "kind": "concept",
      "parent": "mth028-section-2-8",
      "chapter": "mth028-chapter-3",
      "essence": "列空间的基",
      "description": "原矩阵主元列、行等价保持相关关系但不保持列空间",
      "pages": [
        20,
        25
      ],
      "prerequisites": [
        "mth028-basis",
        "mth028-column-space",
        "mth028-pivots"
      ],
      "sample": false
    },
    {
      "id": "mth028-section-2-9",
      "title": "Coordinates, Dimension and Rank",
      "zh": "坐标、维数与秩",
      "kind": "group",
      "parent": "mth028-chapter-3",
      "chapter": "mth028-chapter-3",
      "essence": "坐标、维数与秩",
      "description": "§2.9 · 基下坐标、子空间维数、秩与秩零化度关系、基定理、满秩与可逆性、基大小的交换证明、秩的补充定理",
      "pages": [
        3,
        3
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth028-coordinates",
      "title": "Coordinate Vectors",
      "zh": "基下坐标",
      "kind": "concept",
      "parent": "mth028-section-2-9",
      "chapter": "mth028-chapter-3",
      "essence": "基下坐标",
      "description": "表示唯一性、坐标向量、不同基的坐标、同构",
      "pages": [
        2,
        8
      ],
      "prerequisites": [
        "mth028-basis",
        "mth028-matrix-equation"
      ],
      "sample": false
    },
    {
      "id": "mth028-dimension",
      "title": "Dimension of a Subspace",
      "zh": "子空间维数",
      "kind": "concept",
      "parent": "mth028-section-2-9",
      "chapter": "mth028-chapter-3",
      "essence": "子空间维数",
      "description": "基的等势证明、零空间维数约定、几何分类及例题；首轮样稿以维数为主：基大小不变、零子空间维数及几何分类；秩仅作列空间维数的概念衔接，不提前证明秩定理。",
      "pages": [
        9,
        14
      ],
      "prerequisites": [
        "mth028-basis",
        "mth028-matrix-multiplication",
        "mth028-dependence-criteria"
      ],
      "sample": false
    },
    {
      "id": "mth028-rank",
      "title": "Rank and Rank-Nullity",
      "zh": "秩与秩零化度关系",
      "kind": "concept",
      "parent": "mth028-section-2-9",
      "chapter": "mth028-chapter-3",
      "essence": "秩与秩零化度关系",
      "description": "列空间维数、主元数、自由变量数及秩定理；秩的正式主讲节点：列空间维数、主元数、自由变量数与 Rank-Nullity；承接维数样稿，不重复基大小证明，不另列首轮样稿。",
      "pages": [
        15,
        17
      ],
      "prerequisites": [
        "mth028-dimension",
        "mth028-column-space-basis",
        "mth028-null-space-basis"
      ],
      "sample": false
    },
    {
      "id": "mth028-basis-theorem",
      "title": "The Basis Theorem",
      "zh": "基定理",
      "kind": "theorem",
      "parent": "mth028-section-2-9",
      "chapter": "mth028-chapter-3",
      "essence": "基定理",
      "description": "维数已知时张成或无关的充分判据及证明",
      "pages": [
        18,
        20
      ],
      "prerequisites": [
        "mth028-dimension",
        "mth028-dependence-criteria"
      ],
      "sample": false
    },
    {
      "id": "mth028-full-rank",
      "title": "Full Rank and Invertibility",
      "zh": "满秩与可逆性",
      "kind": "concept",
      "parent": "mth028-section-2-9",
      "chapter": "mth028-chapter-3",
      "essence": "满秩与可逆性",
      "description": "矩形满秩、方阵可逆定理的维数与秩扩展",
      "pages": [
        21,
        24
      ],
      "prerequisites": [
        "mth028-rank",
        "mth028-basis-theorem",
        "mth028-invertible-matrix-theorem"
      ],
      "sample": false
    },
    {
      "id": "mth028-basis-exchange-proof",
      "title": "Exchange Proof of Basis Size",
      "zh": "基大小的交换证明",
      "kind": "concept",
      "parent": "mth028-section-2-9",
      "chapter": "mth028-chapter-3",
      "essence": "基大小的交换证明",
      "description": "自学替换证明，不作为核心前置",
      "pages": [
        11,
        11
      ],
      "prerequisites": [
        "mth028-dimension"
      ],
      "sample": false
    },
    {
      "id": "mth028-optional-rank-properties",
      "title": "Additional Rank Theorems",
      "zh": "秩的补充定理",
      "kind": "concept",
      "parent": "mth028-section-2-9",
      "chapter": "mth028-chapter-3",
      "essence": "秩的补充定理",
      "description": "讲义明确 Optional Reading",
      "pages": [
        25,
        25
      ],
      "prerequisites": [
        "mth028-rank",
        "mth028-transpose"
      ],
      "sample": false
    },
    {
      "id": "mth028-chapter-4",
      "title": "Determinants",
      "zh": "行列式",
      "kind": "chapter",
      "parent": "mth028",
      "chapter": "mth028-chapter-4",
      "essence": "行列式",
      "description": "从本章知识组依次探索。",
      "pages": [
        4,
        4
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth028-section-3-1",
      "title": "Determinant Definitions",
      "zh": "行列式定义",
      "kind": "group",
      "parent": "mth028-chapter-4",
      "chapter": "mth028-chapter-4",
      "essence": "行列式定义",
      "description": "§3.1 · 行列式与余子式、代数余子式展开、排列形式行列式",
      "pages": [
        4,
        4
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth028-determinant",
      "title": "Determinant and Cofactors",
      "zh": "行列式与余子式",
      "kind": "concept",
      "parent": "mth028-section-3-1",
      "chapter": "mth028-chapter-4",
      "essence": "行列式与余子式",
      "description": "递归定义、记号、余子式与代数余子式、二三阶计算",
      "pages": [
        2,
        12
      ],
      "prerequisites": [
        "mth028-inverse-two-by-two"
      ],
      "sample": false
    },
    {
      "id": "mth028-cofactor-expansion",
      "title": "Cofactor Expansion",
      "zh": "代数余子式展开",
      "kind": "concept",
      "parent": "mth028-section-3-1",
      "chapter": "mth028-chapter-4",
      "essence": "代数余子式展开",
      "description": "任意行列展开、选择稀疏行列、三角矩阵与练习",
      "pages": [
        13,
        19
      ],
      "prerequisites": [
        "mth028-determinant"
      ],
      "sample": false
    },
    {
      "id": "mth028-permutation-determinant",
      "title": "Permutation Formula for Determinants",
      "zh": "排列形式行列式",
      "kind": "concept",
      "parent": "mth028-section-3-1",
      "chapter": "mth028-chapter-4",
      "essence": "排列形式行列式",
      "description": "逆序数与排列公式，讲义明确非必需",
      "pages": [
        4,
        5
      ],
      "prerequisites": [
        "mth028-determinant"
      ],
      "sample": false
    },
    {
      "id": "mth028-section-3-2",
      "title": "Determinant Properties",
      "zh": "行列式性质",
      "kind": "group",
      "parent": "mth028-chapter-4",
      "chapter": "mth028-chapter-4",
      "essence": "行列式性质",
      "description": "§3.2 · 行列式与行变换、行列式与可逆性、行列式运算性质、行列式的单行单列线性",
      "pages": [
        4,
        4
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth028-det-row-operations",
      "title": "Determinants and Row Operations",
      "zh": "行列式与行变换",
      "kind": "concept",
      "parent": "mth028-section-3-2",
      "chapter": "mth028-chapter-4",
      "essence": "行列式与行变换",
      "description": "三种行变换影响、证明思路与消元计算",
      "pages": [
        20,
        28
      ],
      "prerequisites": [
        "mth028-cofactor-expansion",
        "mth028-row-operations"
      ],
      "sample": false
    },
    {
      "id": "mth028-det-invertibility",
      "title": "Determinants and Invertibility",
      "zh": "行列式与可逆性",
      "kind": "concept",
      "parent": "mth028-section-3-2",
      "chapter": "mth028-chapter-4",
      "essence": "行列式与可逆性",
      "description": "非零行列式等价可逆及证明",
      "pages": [
        29,
        30
      ],
      "prerequisites": [
        "mth028-det-row-operations",
        "mth028-invertible-matrix-theorem"
      ],
      "sample": false
    },
    {
      "id": "mth028-det-product-transpose",
      "title": "Determinant Properties",
      "zh": "行列式运算性质",
      "kind": "concept",
      "parent": "mth028-section-3-2",
      "chapter": "mth028-chapter-4",
      "essence": "行列式运算性质",
      "description": "转置、列操作、乘积、逆与幂、相似形式练习",
      "pages": [
        31,
        41
      ],
      "prerequisites": [
        "mth028-det-invertibility",
        "mth028-transpose",
        "mth028-matrix-powers"
      ],
      "sample": false
    },
    {
      "id": "mth028-det-linearity",
      "title": "Linearity in One Row or Column",
      "zh": "行列式的单行单列线性",
      "kind": "concept",
      "parent": "mth028-section-3-2",
      "chapter": "mth028-chapter-4",
      "essence": "行列式的单行单列线性",
      "description": "固定其他行列的线性与整体加法不成立",
      "pages": [
        36,
        39
      ],
      "prerequisites": [
        "mth028-det-product-transpose"
      ],
      "sample": false
    },
    {
      "id": "mth028-chapter-5",
      "title": "Eigenvalues and Diagonalization",
      "zh": "特征结构与对角化",
      "kind": "chapter",
      "parent": "mth028",
      "chapter": "mth028-chapter-5",
      "essence": "特征结构与对角化",
      "description": "从本章知识组依次探索。",
      "pages": [
        5,
        5
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth028-section-5-1",
      "title": "Eigenvectors and Eigenspaces",
      "zh": "特征方向",
      "kind": "group",
      "parent": "mth028-chapter-5",
      "chapter": "mth028-chapter-5",
      "essence": "特征方向",
      "description": "§5.1 · 特征向量与特征值、特征空间、不同特征值的特征向量线性无关",
      "pages": [
        5,
        5
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth028-eigenvalues-eigenvectors",
      "title": "Eigenvectors and Eigenvalues",
      "zh": "特征向量与特征值",
      "kind": "concept",
      "parent": "mth028-section-5-1",
      "chapter": "mth028-chapter-5",
      "essence": "特征向量与特征值",
      "description": "定义、几何伸缩、非零向量、零特征值与可逆性、验证",
      "pages": [
        2,
        5
      ],
      "prerequisites": [
        "mth028-linear-transformations",
        "mth028-invertible-matrix-theorem"
      ],
      "sample": false
    },
    {
      "id": "mth028-eigenspaces",
      "title": "Eigenspaces",
      "zh": "特征空间",
      "kind": "concept",
      "parent": "mth028-section-5-1",
      "chapter": "mth028-chapter-5",
      "essence": "特征空间",
      "description": "转成齐次方程、零空间、基与几何意义",
      "pages": [
        6,
        9
      ],
      "prerequisites": [
        "mth028-eigenvalues-eigenvectors",
        "mth028-null-space-basis"
      ],
      "sample": false
    },
    {
      "id": "mth028-distinct-eigenvalues",
      "title": "Linear Independence of Eigenvectors",
      "zh": "不同特征值的特征向量线性无关",
      "kind": "concept",
      "parent": "mth028-section-5-1",
      "chapter": "mth028-chapter-5",
      "essence": "不同特征值的特征向量线性无关",
      "description": "定理与反证法",
      "pages": [
        10,
        11
      ],
      "prerequisites": [
        "mth028-eigenvalues-eigenvectors",
        "mth028-dependence-criteria"
      ],
      "sample": false
    },
    {
      "id": "mth028-section-5-2",
      "title": "Characteristic Equation and Similarity",
      "zh": "特征方程与相似",
      "kind": "group",
      "parent": "mth028-chapter-5",
      "chapter": "mth028-chapter-5",
      "essence": "特征方程与相似",
      "description": "§5.2 · 特征方程、代数重数、矩阵相似",
      "pages": [
        5,
        5
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth028-characteristic-equation",
      "title": "The Characteristic Equation",
      "zh": "特征方程",
      "kind": "concept",
      "parent": "mth028-section-5-2",
      "chapter": "mth028-chapter-5",
      "essence": "特征方程",
      "description": "行列式判据、特征多项式、三角矩阵特征值",
      "pages": [
        12,
        15
      ],
      "prerequisites": [
        "mth028-eigenspaces",
        "mth028-det-invertibility",
        "mth028-cofactor-expansion"
      ],
      "sample": false
    },
    {
      "id": "mth028-algebraic-multiplicity",
      "title": "Algebraic Multiplicity",
      "zh": "代数重数",
      "kind": "concept",
      "parent": "mth028-section-5-2",
      "chapter": "mth028-chapter-5",
      "essence": "代数重数",
      "description": "根的重数、实根范围、求特征值及对应特征空间",
      "pages": [
        16,
        18
      ],
      "prerequisites": [
        "mth028-characteristic-equation"
      ],
      "sample": false
    },
    {
      "id": "mth028-similarity",
      "title": "Similarity of Matrices",
      "zh": "矩阵相似",
      "kind": "concept",
      "parent": "mth028-section-5-2",
      "chapter": "mth028-chapter-5",
      "essence": "矩阵相似",
      "description": "定义、特征多项式不变性及反例",
      "pages": [
        19,
        22
      ],
      "prerequisites": [
        "mth028-characteristic-equation",
        "mth028-det-product-transpose",
        "mth028-inverse-matrix"
      ],
      "sample": false
    },
    {
      "id": "mth028-section-5-3",
      "title": "Diagonalization",
      "zh": "对角化",
      "kind": "group",
      "parent": "mth028-chapter-5",
      "chapter": "mth028-chapter-5",
      "essence": "对角化",
      "description": "§5.3 · 对角化定理、对角化计算、可对角化判据、利用对角化计算矩阵幂",
      "pages": [
        5,
        5
      ],
      "prerequisites": [],
      "sample": false
    },
    {
      "id": "mth028-diagonalization",
      "title": "The Diagonalization Theorem",
      "zh": "对角化定理",
      "kind": "theorem",
      "parent": "mth028-section-5-3",
      "chapter": "mth028-chapter-5",
      "essence": "对角化定理",
      "description": "定义、特征向量基、AP=PD 证明；先评估《知径_十篇优秀样稿合集.md》中 Diagonalization 是否可复用；对照 W13 p.2–6、前置边界、实数域条件与证明，记录复用/修订/重写决定，尚未评估，不视为验收通过。",
      "pages": [
        2,
        6
      ],
      "prerequisites": [
        "mth028-similarity",
        "mth028-basis",
        "mth028-eigenspaces"
      ],
      "sample": false
    },
    {
      "id": "mth028-diagonalization-algorithm",
      "title": "Diagonalization Algorithm",
      "zh": "对角化计算",
      "kind": "method",
      "parent": "mth028-section-5-3",
      "chapter": "mth028-chapter-5",
      "essence": "对角化计算",
      "description": "求特征值与特征空间、构造 P、D、验证及非唯一性",
      "pages": [
        7,
        19
      ],
      "prerequisites": [
        "mth028-diagonalization",
        "mth028-algebraic-multiplicity"
      ],
      "sample": false
    },
    {
      "id": "mth028-diagonalizability",
      "title": "Criteria for Diagonalizability",
      "zh": "可对角化判据",
      "kind": "theorem",
      "parent": "mth028-section-5-3",
      "chapter": "mth028-chapter-5",
      "essence": "可对角化判据",
      "description": "不同特征值充分条件、几何重数与代数重数、实数域反例",
      "pages": [
        12,
        21
      ],
      "prerequisites": [
        "mth028-diagonalization",
        "mth028-distinct-eigenvalues",
        "mth028-algebraic-multiplicity",
        "mth028-dimension"
      ],
      "sample": false
    },
    {
      "id": "mth028-diagonalization-powers",
      "title": "Matrix Powers via Diagonalization",
      "zh": "利用对角化计算矩阵幂",
      "kind": "concept",
      "parent": "mth028-section-5-3",
      "chapter": "mth028-chapter-5",
      "essence": "利用对角化计算矩阵幂",
      "description": "整数幂化简、完整例题",
      "pages": [
        2,
        20
      ],
      "prerequisites": [
        "mth028-diagonalization-algorithm",
        "mth028-matrix-powers"
      ],
      "sample": false
    }
  ],
  "articles": [
    {
      "id": "mth026-function-domain",
      "code": "MTH026",
      "section": "1.5",
      "source": "MTH026_Public_Slides_2026-1.pdf · PDF 2-4,30 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-function-properties",
      "code": "MTH026",
      "section": "1.5",
      "source": "MTH026_Public_Slides_2026-1.pdf · PDF 31-33 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-function-operations",
      "code": "MTH026",
      "section": "1.6",
      "source": "MTH026_Public_Slides_2026-1.pdf · PDF 5 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-composition",
      "code": "MTH026",
      "section": "1.6",
      "source": "MTH026_Public_Slides_2026-1.pdf · PDF 6-9 页",
      "available": false,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-inverse-functions",
      "code": "MTH026",
      "section": "1.6",
      "source": "MTH026_Public_Slides_2026-1.pdf · PDF 10-16,34-36 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-elementary-functions",
      "code": "MTH026",
      "section": "1.6",
      "source": "MTH026_Public_Slides_2026-1.pdf · PDF 37-38 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-exponential-log",
      "code": "MTH026",
      "section": "1.7",
      "source": "MTH026_Public_Slides_2026-1.pdf · PDF 39-41 页；MTH026_Public_Slides_2026-4.pdf · PDF 2 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-trigonometric-functions",
      "code": "MTH026",
      "section": "1.8",
      "source": "MTH026_Public_Slides_2026-1.pdf · PDF 17-19,42-44 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-inverse-trigonometric",
      "code": "MTH026",
      "section": "1.9",
      "source": "MTH026_Public_Slides_2026-1.pdf · PDF 20-28,45-46 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-limit-concept",
      "code": "MTH026",
      "section": "2.1",
      "source": "MTH026_Public_Slides_2026-2.pdf · PDF 2-17,37 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-one-sided-limits",
      "code": "MTH026",
      "section": "2.1",
      "source": "MTH026_Public_Slides_2026-2.pdf · PDF 18-19 页；MTH026_Public_Slides_2026-2.pdf · PDF 38 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-limit-laws",
      "code": "MTH026",
      "section": "2.3",
      "source": "MTH026_Public_Slides_2026-2.pdf · PDF 11,20-24 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-algebraic-limits",
      "code": "MTH026",
      "section": "2.3",
      "source": "MTH026_Public_Slides_2026-2.pdf · PDF 25-32,38-39 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-local-sign",
      "code": "MTH026",
      "section": "2.3",
      "source": "MTH026_Public_Slides_2026-2.pdf · PDF 33 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-squeeze-theorem",
      "code": "MTH026",
      "section": "2.3",
      "source": "MTH026_Public_Slides_2026-2.pdf · PDF 34-35 页；MTH026_Public_Slides_2026-3.pdf · PDF 34-36,41 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-limits-at-infinity",
      "code": "MTH026",
      "section": "2.4",
      "source": "MTH026_Public_Slides_2026-3.pdf · PDF 2-10,38-41 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-sequence-limits",
      "code": "MTH026",
      "section": "2.4",
      "source": "MTH026_Public_Slides_2026-3.pdf · PDF 11-13 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-infinite-limits",
      "code": "MTH026",
      "section": "2.4",
      "source": "MTH026_Public_Slides_2026-3.pdf · PDF 14-18 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-asymptotes",
      "code": "MTH026",
      "section": "2.4",
      "source": "MTH026_Public_Slides_2026-3.pdf · PDF 19-23 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-trig-limits",
      "code": "MTH026",
      "section": "2.5",
      "source": "MTH026_Public_Slides_2026-3.pdf · PDF 24-26,42-43 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-first-important-limit",
      "code": "MTH026",
      "section": "2.5",
      "source": "MTH026_Public_Slides_2026-3.pdf · PDF 27-36 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-exp-log-limits",
      "code": "MTH026",
      "section": "2.6",
      "source": "MTH026_Public_Slides_2026-4.pdf · PDF 2-6 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-e-limit",
      "code": "MTH026",
      "section": "2.6",
      "source": "MTH026_Public_Slides_2026-4.pdf · PDF 7-14,38-39 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-continuity-point",
      "code": "MTH026",
      "section": "2.7",
      "source": "MTH026_Public_Slides_2026-4.pdf · PDF 15-20 页",
      "available": false,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-continuity-rules",
      "code": "MTH026",
      "section": "2.7",
      "source": "MTH026_Public_Slides_2026-4.pdf · PDF 21-32 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-intermediate-value",
      "code": "MTH026",
      "section": "2.7",
      "source": "MTH026_Public_Slides_2026-4.pdf · PDF 33-36 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-tangent-velocity",
      "code": "MTH026",
      "section": "3.1",
      "source": "MTH026_Public_Slides_2026-5.pdf · PDF 2-5 页；MTH026_Public_Slides_2026-2.pdf · PDF 2-3 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-derivative-definition",
      "code": "MTH026",
      "section": "3.2",
      "source": "MTH026_Public_Slides_2026-5.pdf · PDF 6-12,40-41 页",
      "available": false,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-differentiability",
      "code": "MTH026",
      "section": "3.2",
      "source": "MTH026_Public_Slides_2026-5.pdf · PDF 37,42-49 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-basic-derivative-rules",
      "code": "MTH026",
      "section": "3.3",
      "source": "MTH026_Public_Slides_2026-5.pdf · PDF 13-17,50-52 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-product-quotient",
      "code": "MTH026",
      "section": "3.3",
      "source": "MTH026_Public_Slides_2026-5.pdf · PDF 18 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-real-power-rule",
      "code": "MTH026",
      "section": "3.3, 3.9",
      "source": "MTH026_Public_Slides_2026-5.pdf · PDF 14 页；MTH026_Public_Slides_2026-6.pdf · PDF 31 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-trig-derivatives",
      "code": "MTH026",
      "section": "3.4",
      "source": "MTH026_Public_Slides_2026-5.pdf · PDF 19-23 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-chain-rule",
      "code": "MTH026",
      "section": "3.5",
      "source": "MTH026_Public_Slides_2026-5.pdf · PDF 24-31,38 页",
      "available": false,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-higher-derivatives",
      "code": "MTH026",
      "section": "3.6",
      "source": "MTH026_Public_Slides_2026-5.pdf · PDF 32-36 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-inverse-derivative",
      "code": "MTH026",
      "section": "3.9",
      "source": "MTH026_Public_Slides_2026-6.pdf · PDF 2-6 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-exp-log-derivatives",
      "code": "MTH026",
      "section": "3.9",
      "source": "MTH026_Public_Slides_2026-6.pdf · PDF 7-9,33 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-inverse-trig-derivatives",
      "code": "MTH026",
      "section": "3.10",
      "source": "MTH026_Public_Slides_2026-6.pdf · PDF 10-11 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-implicit-differentiation",
      "code": "MTH026",
      "section": "3.7",
      "source": "MTH026_Public_Slides_2026-6.pdf · PDF 12-17 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-logarithmic-differentiation",
      "code": "MTH026",
      "section": "3.7, 3.9",
      "source": "MTH026_Public_Slides_2026-6.pdf · PDF 18-20,32 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-related-rates",
      "code": "MTH026",
      "section": "3.8",
      "source": "MTH026_Public_Slides_2026-6.pdf · PDF 23-29 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-extreme-values",
      "code": "MTH026",
      "section": "4.1",
      "source": "MTH026_Public_Slides_2026-7.pdf · PDF 2-5 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-critical-points",
      "code": "MTH026",
      "section": "4.1",
      "source": "MTH026_Public_Slides_2026-7.pdf · PDF 6-11 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-closed-interval-extrema",
      "code": "MTH026",
      "section": "4.1",
      "source": "MTH026_Public_Slides_2026-7.pdf · PDF 12-16 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-derivative-monotonicity",
      "code": "MTH026",
      "section": "4.2",
      "source": "MTH026_Public_Slides_2026-7.pdf · PDF 17-26 页；MTH026_Public_Slides_2026-6.pdf · PDF 2 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-monotonicity-applications",
      "code": "MTH026",
      "section": "4.2",
      "source": "MTH026_Public_Slides_2026-7.pdf · PDF 27-30 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-concavity",
      "code": "MTH026",
      "section": "4.2",
      "source": "MTH026_Public_Slides_2026-7.pdf · PDF 31-35,40-41 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-inflection-points",
      "code": "MTH026",
      "section": "4.2",
      "source": "MTH026_Public_Slides_2026-7.pdf · PDF 36-38,40-41 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-local-extrema",
      "code": "MTH026",
      "section": "4.3",
      "source": "MTH026_Public_Slides_2026-8.pdf · PDF 2-5 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-first-derivative-test",
      "code": "MTH026",
      "section": "4.3",
      "source": "MTH026_Public_Slides_2026-8.pdf · PDF 6-10,31 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-second-derivative-test",
      "code": "MTH026",
      "section": "4.3",
      "source": "MTH026_Public_Slides_2026-8.pdf · PDF 11-14,31 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-open-interval-extrema",
      "code": "MTH026",
      "section": "4.3",
      "source": "MTH026_Public_Slides_2026-8.pdf · PDF 15-17 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-optimization",
      "code": "MTH026",
      "section": "4.4",
      "source": "MTH026_Public_Slides_2026-8.pdf · PDF 18-29,32-33 页",
      "available": false,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-curve-sketching",
      "code": "MTH026",
      "section": "4.5",
      "source": "MTH026_Public_Slides_2026-8.pdf · PDF 34-40 页",
      "available": false,
      "optional": true,
      "scope": "后续拓展"
    },
    {
      "id": "mth026-rolles-theorem",
      "code": "MTH026",
      "section": "4.6",
      "source": "MTH026_Public_Slides_2026-9.pdf · PDF 2-3,46-47 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-mean-value-theorem",
      "code": "MTH026",
      "section": "4.6",
      "source": "MTH026_Public_Slides_2026-9.pdf · PDF 4-9,46-47 页",
      "available": false,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-mvt-applications",
      "code": "MTH026",
      "section": "4.6",
      "source": "MTH026_Public_Slides_2026-9.pdf · PDF 10-11 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-lhopital-zero-zero",
      "code": "MTH026",
      "section": "4.7",
      "source": "MTH026_Public_Slides_2026-9.pdf · PDF 12-23 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-lhopital-infinity",
      "code": "MTH026",
      "section": "4.8",
      "source": "MTH026_Public_Slides_2026-9.pdf · PDF 24-33 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-other-indeterminate-forms",
      "code": "MTH026",
      "section": "4.8",
      "source": "MTH026_Public_Slides_2026-9.pdf · PDF 34-44 页；MTH026_Public_Slides_2026-4.pdf · PDF 39 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-antiderivative",
      "code": "MTH026",
      "section": "4.10",
      "source": "MTH026_Public_Slides_2026-10.pdf · PDF 2-4 页；MTH026_Public_Slides_2026-11.pdf · PDF 11 页",
      "available": false,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-basic-antiderivatives",
      "code": "MTH026",
      "section": "4.10, 7.1",
      "source": "MTH026_Public_Slides_2026-10.pdf · PDF 5-10,41,48-49 页；MTH026_Public_Slides_2026-12.pdf · PDF 19-20 页",
      "available": false,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-indefinite-substitution",
      "code": "MTH026",
      "section": "4.10, 5.4, 7.1",
      "source": "MTH026_Public_Slides_2026-10.pdf · PDF 11-17,42-47 页；MTH026_Public_Slides_2026-11.pdf · PDF 21-23 页；MTH026_Public_Slides_2026-12.pdf · PDF 21-22,49-51 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-integral-algebra",
      "code": "MTH026",
      "section": "4.10, 7.1",
      "source": "MTH026_Public_Slides_2026-10.pdf · PDF 18-19 页；MTH026_Public_Slides_2026-12.pdf · PDF 25-26 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-area-approximation",
      "code": "MTH026",
      "section": "5.1",
      "source": "MTH026_Public_Slides_2026-10.pdf · PDF 20-27,50-51 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-definite-integral",
      "code": "MTH026",
      "section": "5.2",
      "source": "MTH026_Public_Slides_2026-10.pdf · PDF 28-30 页；MTH026_Public_Slides_2026-10.pdf · PDF 23-27 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-signed-integral",
      "code": "MTH026",
      "section": "5.2",
      "source": "MTH026_Public_Slides_2026-10.pdf · PDF 31-35 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-integral-properties",
      "code": "MTH026",
      "section": "5.2",
      "source": "MTH026_Public_Slides_2026-10.pdf · PDF 36-39,55 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-integral-motion",
      "code": "MTH026",
      "section": "5.2",
      "source": "MTH026_Public_Slides_2026-10.pdf · PDF 52-54 页；MTH026_Public_Slides_2026-11.pdf · PDF 3 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-accumulation-function",
      "code": "MTH026",
      "section": "5.3",
      "source": "MTH026_Public_Slides_2026-11.pdf · PDF 2-5,11 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-first-ftc",
      "code": "MTH026",
      "section": "5.3",
      "source": "MTH026_Public_Slides_2026-11.pdf · PDF 6-10,12,30-36 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-variable-limit-derivatives",
      "code": "MTH026",
      "section": "5.3, 5.4",
      "source": "MTH026_Public_Slides_2026-11.pdf · PDF 17-20,32-36 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-second-ftc",
      "code": "MTH026",
      "section": "5.4",
      "source": "MTH026_Public_Slides_2026-11.pdf · PDF 13-16,37,40 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-definite-substitution",
      "code": "MTH026",
      "section": "5.4, 7.1",
      "source": "MTH026_Public_Slides_2026-11.pdf · PDF 24-28,38-39 页；MTH026_Public_Slides_2026-12.pdf · PDF 23-24 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-integral-average",
      "code": "MTH026",
      "section": "5.5",
      "source": "MTH026_Public_Slides_2026-12.pdf · PDF 2-4 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-integral-mvt",
      "code": "MTH026",
      "section": "5.5",
      "source": "MTH026_Public_Slides_2026-12.pdf · PDF 5-9 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-integral-symmetry",
      "code": "MTH026",
      "section": "5.5",
      "source": "MTH026_Public_Slides_2026-10.pdf · PDF 56-57 页；MTH026_Public_Slides_2026-12.pdf · PDF 10-14,45-48 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-integral-periodicity",
      "code": "MTH026",
      "section": "5.5",
      "source": "MTH026_Public_Slides_2026-12.pdf · PDF 15-18 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-integration-by-parts",
      "code": "MTH026",
      "section": "7.2",
      "source": "MTH026_Public_Slides_2026-12.pdf · PDF 27-37,53 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-repeated-parts",
      "code": "MTH026",
      "section": "7.2",
      "source": "MTH026_Public_Slides_2026-12.pdf · PDF 38-43 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-reduction-formulas",
      "code": "MTH026",
      "section": "7.2",
      "source": "MTH026_Public_Slides_2026-12.pdf · PDF 54-59 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth026-partial-fractions-intro",
      "code": "MTH026",
      "section": "7.1",
      "source": "MTH026_Public_Slides_2026-12.pdf · PDF 52 页",
      "available": false,
      "optional": true,
      "scope": "暂缓"
    },
    {
      "id": "mth028-linear-systems",
      "code": "MTH028",
      "section": "1.1",
      "source": "W1(Intro_Ch1.1).pdf · PDF 10-13 页",
      "available": false,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-solution-types",
      "code": "MTH028",
      "section": "1.1",
      "source": "W1(Intro_Ch1.1).pdf · PDF 14-15,28,31-33 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-matrix-notation",
      "code": "MTH028",
      "section": "1.1",
      "source": "W1(Intro_Ch1.1).pdf · PDF 16-17 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-row-operations",
      "code": "MTH028",
      "section": "1.1",
      "source": "W1(Intro_Ch1.1).pdf · PDF 18-27,29-31 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-echelon-forms",
      "code": "MTH028",
      "section": "1.2",
      "source": "W2(Ch1.2).pdf · PDF 3-6 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-pivots",
      "code": "MTH028",
      "section": "1.2",
      "source": "W2(Ch1.2).pdf · PDF 7-9 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-row-reduction",
      "code": "MTH028",
      "section": "1.2",
      "source": "W2(Ch1.2).pdf · PDF 8-11 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-free-variables",
      "code": "MTH028",
      "section": "1.2",
      "source": "W2(Ch1.2).pdf · PDF 12-14 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-existence-uniqueness",
      "code": "MTH028",
      "section": "1.2",
      "source": "W2(Ch1.2).pdf · PDF 15-22 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-vectors",
      "code": "MTH028",
      "section": "1.3",
      "source": "W3(Ch1.3-1.4).pdf · PDF 2-9 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-linear-combinations",
      "code": "MTH028",
      "section": "1.3",
      "source": "W3(Ch1.3-1.4).pdf · PDF 10-14 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-span",
      "code": "MTH028",
      "section": "1.3",
      "source": "W3(Ch1.3-1.4).pdf · PDF 15-20 页",
      "available": false,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-matrix-vector-product",
      "code": "MTH028",
      "section": "1.4",
      "source": "W3(Ch1.3-1.4).pdf · PDF 21-25 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-matrix-equation",
      "code": "MTH028",
      "section": "1.4",
      "source": "W3(Ch1.3-1.4).pdf · PDF 26-27 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-spanning-criterion",
      "code": "MTH028",
      "section": "1.4",
      "source": "W3(Ch1.3-1.4).pdf · PDF 28-30,33 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-matrix-vector-linearity",
      "code": "MTH028",
      "section": "1.4",
      "source": "W3(Ch1.3-1.4).pdf · PDF 31-33 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-homogeneous-systems",
      "code": "MTH028",
      "section": "1.5",
      "source": "W4(Ch1.5, 1.7).pdf · PDF 2-4,7 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-parametric-vector-form",
      "code": "MTH028",
      "section": "1.5",
      "source": "W4(Ch1.5, 1.7).pdf · PDF 4-7 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-nonhomogeneous-solutions",
      "code": "MTH028",
      "section": "1.5",
      "source": "W4(Ch1.5, 1.7).pdf · PDF 8-15,29 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-linear-independence",
      "code": "MTH028",
      "section": "1.7",
      "source": "W4(Ch1.5, 1.7).pdf · PDF 16-19 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-dependence-criteria",
      "code": "MTH028",
      "section": "1.7",
      "source": "W4(Ch1.5, 1.7).pdf · PDF 20-29 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-transformations",
      "code": "MTH028",
      "section": "1.8",
      "source": "W5(Ch1.8-1.9).pdf · PDF 3-7 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-linear-transformations",
      "code": "MTH028",
      "section": "1.8",
      "source": "W5(Ch1.8-1.9).pdf · PDF 8-10 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-projection-shear",
      "code": "MTH028",
      "section": "1.8",
      "source": "W5(Ch1.8-1.9).pdf · PDF 11-12 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-standard-matrix",
      "code": "MTH028",
      "section": "1.9",
      "source": "W5(Ch1.8-1.9).pdf · PDF 13-17 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-geometric-transformations",
      "code": "MTH028",
      "section": "1.9",
      "source": "W5(Ch1.8-1.9).pdf · PDF 18-23 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-onto",
      "code": "MTH028",
      "section": "1.9",
      "source": "W5(Ch1.8-1.9).pdf · PDF 24-25,27,30-33 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-one-to-one",
      "code": "MTH028",
      "section": "1.9",
      "source": "W5(Ch1.8-1.9).pdf · PDF 24,26-33 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-matrix-addition",
      "code": "MTH028",
      "section": "2.1",
      "source": "W6-W7(Ch2.1-2.3).pdf · PDF 2-6 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-matrix-multiplication",
      "code": "MTH028",
      "section": "2.1",
      "source": "W6-W7(Ch2.1-2.3).pdf · PDF 7-8,10-12 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-composition",
      "code": "MTH028",
      "section": "2.1",
      "source": "W6-W7(Ch2.1-2.3).pdf · PDF 9 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-matrix-product-laws",
      "code": "MTH028",
      "section": "2.1",
      "source": "W6-W7(Ch2.1-2.3).pdf · PDF 13-16 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-matrix-powers",
      "code": "MTH028",
      "section": "2.1",
      "source": "W6-W7(Ch2.1-2.3).pdf · PDF 17 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-transpose",
      "code": "MTH028",
      "section": "2.1",
      "source": "W6-W7(Ch2.1-2.3).pdf · PDF 18-22 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-inverse-matrix",
      "code": "MTH028",
      "section": "2.2",
      "source": "W6-W7(Ch2.1-2.3).pdf · PDF 23-26 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-inverse-two-by-two",
      "code": "MTH028",
      "section": "2.2",
      "source": "W6-W7(Ch2.1-2.3).pdf · PDF 27-29 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-inverse-linear-system",
      "code": "MTH028",
      "section": "2.2",
      "source": "W6-W7(Ch2.1-2.3).pdf · PDF 30-33 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-elementary-matrices",
      "code": "MTH028",
      "section": "2.2",
      "source": "W6-W7(Ch2.1-2.3).pdf · PDF 34-38 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-inverse-algorithm",
      "code": "MTH028",
      "section": "2.2",
      "source": "W6-W7(Ch2.1-2.3).pdf · PDF 39-45 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-invertible-matrix-theorem",
      "code": "MTH028",
      "section": "2.3",
      "source": "W6-W7(Ch2.1-2.3).pdf · PDF 46-53,56 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-invertible-transformations",
      "code": "MTH028",
      "section": "2.3",
      "source": "W6-W7(Ch2.1-2.3).pdf · PDF 54-55 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-subspaces",
      "code": "MTH028",
      "section": "2.8",
      "source": "W8(Ch2.8).pdf · PDF 2-10 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-null-space",
      "code": "MTH028",
      "section": "2.8",
      "source": "W8(Ch2.8).pdf · PDF 11,13 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-column-space",
      "code": "MTH028",
      "section": "2.8",
      "source": "W8(Ch2.8).pdf · PDF 12-13 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-kernel-range",
      "code": "MTH028",
      "section": "2.8",
      "source": "W8(Ch2.8).pdf · PDF 15 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-basis",
      "code": "MTH028",
      "section": "2.8",
      "source": "W8(Ch2.8).pdf · PDF 16-17 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-null-space-basis",
      "code": "MTH028",
      "section": "2.8",
      "source": "W8(Ch2.8).pdf · PDF 18-19 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-column-space-basis",
      "code": "MTH028",
      "section": "2.8",
      "source": "W8(Ch2.8).pdf · PDF 20-25 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-coordinates",
      "code": "MTH028",
      "section": "2.9",
      "source": "W9(Ch2.9).pdf · PDF 2-8 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-dimension",
      "code": "MTH028",
      "section": "2.9",
      "source": "W9(Ch2.9).pdf · PDF 9-10,12-14 页",
      "available": false,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-rank",
      "code": "MTH028",
      "section": "2.9",
      "source": "W9(Ch2.9).pdf · PDF 15-17 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-basis-theorem",
      "code": "MTH028",
      "section": "2.9",
      "source": "W9(Ch2.9).pdf · PDF 18-20 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-full-rank",
      "code": "MTH028",
      "section": "2.9",
      "source": "W9(Ch2.9).pdf · PDF 21-24 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-basis-exchange-proof",
      "code": "MTH028",
      "section": "2.9",
      "source": "W9(Ch2.9).pdf · PDF 11 页",
      "available": false,
      "optional": true,
      "scope": "后续拓展"
    },
    {
      "id": "mth028-optional-rank-properties",
      "code": "MTH028",
      "section": "2.9",
      "source": "W9(Ch2.9).pdf · PDF 25 页",
      "available": false,
      "optional": true,
      "scope": "暂缓"
    },
    {
      "id": "mth028-determinant",
      "code": "MTH028",
      "section": "3.1",
      "source": "W10-W11(Ch3.1-3.2).pdf · PDF 2-3,6-12 页",
      "available": false,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-cofactor-expansion",
      "code": "MTH028",
      "section": "3.1",
      "source": "W10-W11(Ch3.1-3.2).pdf · PDF 13-19 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-permutation-determinant",
      "code": "MTH028",
      "section": "3.1",
      "source": "W10-W11(Ch3.1-3.2).pdf · PDF 4-5 页",
      "available": false,
      "optional": true,
      "scope": "暂缓"
    },
    {
      "id": "mth028-det-row-operations",
      "code": "MTH028",
      "section": "3.2",
      "source": "W10-W11(Ch3.1-3.2).pdf · PDF 20-28 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-det-invertibility",
      "code": "MTH028",
      "section": "3.2",
      "source": "W10-W11(Ch3.1-3.2).pdf · PDF 29-30 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-det-product-transpose",
      "code": "MTH028",
      "section": "3.2",
      "source": "W10-W11(Ch3.1-3.2).pdf · PDF 31-35,38-41 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-det-linearity",
      "code": "MTH028",
      "section": "3.2",
      "source": "W10-W11(Ch3.1-3.2).pdf · PDF 36-39 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-eigenvalues-eigenvectors",
      "code": "MTH028",
      "section": "5.1",
      "source": "W12 (CH5.1-5.2).pdf · PDF 2-5 页",
      "available": false,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-eigenspaces",
      "code": "MTH028",
      "section": "5.1",
      "source": "W12 (CH5.1-5.2).pdf · PDF 6-9 页",
      "available": false,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-distinct-eigenvalues",
      "code": "MTH028",
      "section": "5.1",
      "source": "W12 (CH5.1-5.2).pdf · PDF 10-11 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-characteristic-equation",
      "code": "MTH028",
      "section": "5.2",
      "source": "W12 (CH5.1-5.2).pdf · PDF 12-15 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-algebraic-multiplicity",
      "code": "MTH028",
      "section": "5.2",
      "source": "W12 (CH5.1-5.2).pdf · PDF 16-18 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-similarity",
      "code": "MTH028",
      "section": "5.2",
      "source": "W12 (CH5.1-5.2).pdf · PDF 19-22 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-diagonalization",
      "code": "MTH028",
      "section": "5.3",
      "source": "W13(CH5.3).pdf · PDF 2-6 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-diagonalization-algorithm",
      "code": "MTH028",
      "section": "5.3",
      "source": "W13(CH5.3).pdf · PDF 7-11,18-19 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-diagonalizability",
      "code": "MTH028",
      "section": "5.3",
      "source": "W13(CH5.3).pdf · PDF 12-17,21 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    },
    {
      "id": "mth028-diagonalization-powers",
      "code": "MTH028",
      "section": "5.3",
      "source": "W13(CH5.3).pdf · PDF 2-4,20 页",
      "available": true,
      "optional": false,
      "scope": "核心"
    }
  ],
  "relations": [
    {
      "from": "mth026-mvt-applications",
      "to": "mth026-derivative-monotonicity",
      "type": "connects",
      "reason": "后续证明，不是首次学习前置"
    },
    {
      "from": "mth026-derivative-monotonicity",
      "to": "mth026-inverse-derivative",
      "type": "connects",
      "reason": "后续统一单调性定理，首次讲授引用 L6 p2"
    },
    {
      "from": "mth026-first-ftc",
      "to": "mth026-antiderivative",
      "type": "connects",
      "reason": "后续证明原函数存在性"
    },
    {
      "from": "mth028-invertible-matrix-theorem",
      "to": "mth028-full-rank",
      "type": "connects",
      "reason": "后续课程关联"
    },
    {
      "from": "mth028-invertible-matrix-theorem",
      "to": "mth028-det-invertibility",
      "type": "connects",
      "reason": "后续课程关联"
    },
    {
      "from": "mth028-invertible-matrix-theorem",
      "to": "mth028-eigenvalues-eigenvectors",
      "type": "connects",
      "reason": "后续课程关联"
    }
  ]
} as const;
