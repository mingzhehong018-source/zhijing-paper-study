import { statisticsTopicFor } from "./mth113-curriculum";
import type { DeepLesson, LessonSection } from "./lesson-types";

const sourceNotes: Record<string, string[]> = {
  covariance: ["讲义在这里讲独立变量的方差相加。本文补入联合分布与总体协方差，解释独立性在推导中起什么作用。"],
  "regression-model": ["平均响应与新观测的区间公式用于衔接后续回归推断。"],
};

export function statisticsLesson(
  key: string,
  minutes: number,
  lead: string,
  sections: LessonSection[],
  takeaway: string,
): DeepLesson {
  const { entry } = statisticsTopicFor(key);
  return {
    id: "stats-" + key,
    minutes,
    lead,
    sections,
    sourcePages: entry.pages,
    sourceRefs: sourceNotes[key] ?? [],
    takeaways: [takeaway],
    connections: key === "regression"
      ? [{ id: "la-least-squares", reason: "从列空间的正交投影理解同一组最小二乘方程。" }]
      : [],
  };
}
