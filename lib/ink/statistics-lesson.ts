import { statisticsTopicFor } from "./mth113-curriculum";
import { p, section } from "./lesson-types";
import type { DeepLesson, LessonSection } from "./lesson-types";
import { statisticsWorkedExamples } from "./statistics-worked-examples";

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
  const example = statisticsWorkedExamples[key];
  const [firstStep, ...laterSteps] = example.steps;
  return {
    id: "stats-" + key,
    minutes: minutes + 2,
    lead,
    sections: [
      ...sections,
      section(
        "worked-example", "Worked Example · " + example.title, "例题与解法", example.prompt,
        p("**Solution.** " + firstStep),
        ...laterSteps.map(p),
      ),
    ],
    sourcePages: entry.pages,
    sourceRefs: [...(sourceNotes[key] ?? []), "Worked Example 为配合本页知识点编写。"],
    takeaways: [takeaway],
    connections: key === "regression"
      ? [{ id: "la-least-squares", reason: "从列空间的正交投影理解同一组最小二乘方程。" }]
      : [],
  };
}
