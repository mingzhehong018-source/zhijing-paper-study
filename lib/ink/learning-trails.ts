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
