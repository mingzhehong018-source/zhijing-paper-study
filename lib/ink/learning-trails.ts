type TrailStep = {
  id: string;
  label: string;
  idea: string;
  nextReason?: string;
};

type LearningTrail = {
  title: string;
  introduction: string;
  steps: readonly TrailStep[];
};

const math = String.raw;

const trails: Record<string, LearningTrail> = {
  MTH113: {
    title: "100 单里有 20 单超时，能看出什么？",
    introduction: "顺着同一批订单，看清一次结果怎样变成计数、比例，再用区间给未知的总体超时率留出误差空间。",
    steps: [
      {
        id: "stats-bernoulli",
        label: "伯努利分布",
        idea: math`把每单记成 $I$：超时为 1，准时为 0。若总体超时率是 $p$，那么 $\mathbb E[I]=p$。`,
        nextReason: "把一单的 0 或 1 加起来，就得到整批的超时次数。",
      },
      {
        id: "stats-binomial",
        label: "二项分布",
        idea: math`如果 100 单相互独立且各有相同的超时概率 $p$，合计 $X=I_1+\cdots+I_{100}$ 服从 $\operatorname{Bin}(100,p)$。`,
        nextReason: "要用实际样本估计超时率，可以把次数除以抽查总数。",
      },
      {
        id: "stats-sample-proportion",
        label: "样本比例",
        idea: math`观察到 $X=20$，所以 $\hat p=20/100=.20$。重抽一批，比例会变，波动大小由 $\sqrt{p(1-p)/100}$ 描述。`,
        nextReason: "比例会随抽样变化。由它估计出标准误，就可以构造一个反映抽样不确定性的区间。",
      },
      {
        id: "stats-ci-proportion",
        label: "比例的置信区间",
        idea: math`若抽样设计支持近独立性，且观测到 20 次超时和 80 次未超时，可用讲义里的正态近似。估计标准误是 $.04$，95% 区间为 $.20\pm1.96(.04)$，约 12.2% 到 27.8%。这个 95% 说的是同一程序反复使用时的覆盖率。`,
      },
    ],
  },
  MTH107: {
    title: "同一段声音，为什么有两种坐标？",
    introduction: math`固定一对双声道采样 $v=(3,2)$，再用同一个声音处理规则看清基、坐标与矩阵各自记录了什么。`,
    steps: [
      {
        id: "la-basis",
        label: "基",
        idea: math`左右声道可用 $(1,0),(0,1)$ 分别记录。也可以拆成同向的 $(1,1)$ 与反向的 $(1,-1)$。两组方向都能拼出任意一对采样，并且每组的拼法各自唯一。`,
        nextReason: "选定一组基以后，拼出声音所用的两个系数就是这组基下的坐标。",
      },
      {
        id: "la-coordinates",
        label: "坐标",
        idea: math`左右声道下的坐标是 $(3,2)$。同向与反向的用量则分别是 $5/2$、$1/2$，因为 $(5/2)(1,1)+(1/2)(1,-1)=(3,2)$。两份数字还原的是同一对采样。`,
        nextReason: "坐标能记录一对声音，接下来也可以用坐标记录声音处理规则对每个基方向的作用。",
      },
      {
        id: "la-matrix-representation",
        label: "矩阵表示",
        idea: math`设规则是 $T(L,R)=(3L+R,L+3R)$。在左右声道的基下，矩阵两列分别是 $(3,1)$、$(1,3)$，记录两个基方向的输出。把原采样的用量 $3,2$ 代入，得到处理后的声音 $T(3,2)=(11,9)$。`,
        nextReason: "矩阵的列依赖所选的基。换一套坐标语言，同一条处理规则就会写成另一张矩阵。",
      },
      {
        id: "la-change-basis",
        label: "换基",
        idea: math`同向部分被放大 $4$ 倍，反向部分被放大 $2$ 倍。所以同一规则在新基下只需分别缩放：$(5/2,1/2)$ 变成 $(10,1)$。按新基还原仍是 $10(1,1)+(1,-1)=(11,9)$。`,
      },
    ],
  },
  MTH117: {
    title: "不知道总和，怎么知道它会收敛？",
    introduction: math`一直加 $1,1/4,1/9,\ldots$。用这个例子区分“总量有个上限”“存在精确边界”和“部分和确实走向边界”。`,
    steps: [
      {
        id: "supremum",
        label: "上确界",
        idea: math`令 $s_n$ 为前 $n$ 项的和，$S=\{s_n:n\ge1\}$。只要某个数压得住所有 $s_n$，它就是上界。上确界是这些上界里最小的一个，代表部分和真正的上边界。`,
        nextReason: "上确界的定义告诉我们怎样辨认这个边界。接下来要问，满足什么条件才能保证它存在？",
      },
      {
        id: "completeness",
        label: "完备性",
        idea: math`$S$ 至少包含 $s_1=1$，而 $2$ 是它的一个上界，末步会验证这个估计。实数完备性因此保证 $L=\sup S$ 存在。到这里还无需知道 $L$ 的精确值。`,
        nextReason: "完备性找到了最小上界。要证明整个数列靠近它，还需要看部分和能否在靠近之后又掉下去。",
      },
      {
        id: "monotone-convergence",
        label: "单调收敛",
        idea: math`对任意 $\varepsilon>0$，必有某个 $s_N>L-\varepsilon$，否则 $L-\varepsilon$ 也是上界。每次加数都非负，往后的部分和不会变小，于是 $n\ge N$ 时一直有 $L-\varepsilon<s_n\le L$。`,
        nextReason: "非负项让部分和单调，所以上界一经证实，就能用单调收敛定理证明级数收敛。",
      },
      {
        id: "positive-bounded",
        label: "正项级数",
        idea: math`从第 $2$ 项起，$1/k^2\le 1/[k(k-1)]=1/(k-1)-1/k$。右边相加时中间项抵消，再加上首项 $1$，就有 $s_n\le 2-1/n<2$。因此部分和有界，级数收敛。$2$ 在这里负责提供上界，精确总和是 $\sup S$。`,
      },
    ],
  },
};

export function learningTrailFor(courseCode: string): LearningTrail | undefined {
  return trails[courseCode];
}

export function trailMapHref(conceptId: string) {
  return `/?concept=${encodeURIComponent(conceptId)}&route=1`;
}

export function trailStudyHref(conceptId: string) {
  return `/study?concept=${encodeURIComponent(conceptId)}&route=1`;
}
