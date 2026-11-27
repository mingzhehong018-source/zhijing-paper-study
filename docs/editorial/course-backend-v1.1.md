# 知径课程知识点编审后端 v1.1

适用于 MTH113、MTH107、MTH117。先读[课程编审运行手册](course-production.md)和[五项职责](course-reference.md)。[v1.0](course-backend-v1.md)保存了最初定版的流程与校准样稿，审阅记录沿用 protocol 2。

## 从课程目标到交付

| 工序 | 本版怎样执行 | 怎样核对 |
| --- | --- | --- |
| 课程编辑 | 用课件原页和前后节点确定目标。检查关键前置页实际讲过什么，以及本页要在哪一步调用它。 | 构建检查阻止缺失节点和循环。阅读顺序由图谱检查列出待复核项，前置正文是否足够由编辑判断。 |
| 路径设计 | 写稿前记录目标、关键推理和变式。优化流程时，先选定两版共用的问题及判断依据。 | 问题应能暴露哪些回答只是记住了结论。不同知识点用各自的理由和变式。 |
| 讲解编辑 | 把每条理由写在读者需要它的地方，用例题重用主要推理。保留修订前和修订后版本供对照。 | 审阅时找到首次卡住的句子，再判定需要改目标、补前置、补推导，还是只需调整表达。 |
| 数学审校 | 对最终稿复算、重做推导并检验必要条件。看例子和图是否都支持同一结论。 | 用演算、反例或具体图文证据支持结论。 |
| 新手试读 | 凭正文回答写作前确定的问题，再做一个改变条件的变式，最后核对例题。 | 记录回答和正文依据，同时注明是编辑模拟、独立模拟或真实学生作答。 |

## 版本对照

1. 写稿前记录目标、两版共用的试读问题和判定依据。每题明确缺少哪条理由就应退回。把判断依据留在编辑端。
2. 改稿前后分别用 `node scripts/course-review.mjs snapshot <节点ID>` 保存快照。问题文件填写一个 JSON 字符串数组。运行下方命令，在新的目录里得到随机标为 A、B 的同题材料，以及单独的版本对照表。
3. 独立读者各拿一版和同样的前置材料。先作答，再看例题与解法。记录用到的原句、首次卡住处以及是否完成变式，收齐记录后再用 `editor-key.json` 对照版本。编辑本人做对照时记为编辑模拟。
4. 跨节点试跑时，先用已知案例检验漏检与错退，再用未参加规则打磨的知识点检验迁移。比较各题的通过依据及失败位置。真实学生读完能否独立完成变式，要用真实作答记录来判断。

```bash
node scripts/course-review.mjs graph
node scripts/course-review.mjs compare before.json after.json questions.json review-packets
```

日常单篇编审沿用[运行手册的同版本数学审校和试读](course-production.md#用同版稿件作答再判断能否交付)。版本对照用于检验会影响多篇内容的改动。

## 本版采用的参考

- **Math Academy** 的图谱维护经验用于前置校验和课程编辑。前置边需要同时满足结构有效和教学上有明确用途。[Knowledge Graph Engineering，07:26](https://www.youtube.com/watch?v=IFM3yHvNmu0&t=446s) · [访谈转录](https://www.justinmath.com/math-academy-podcast-4-part-2/)
- **PromptHive／OATutor** 的同材料比较用于版本验收。它们研究数学题的分步提示，知径将做法用在完整讲解的关键推理。[PromptHive，图 1 和第 3 节](https://arxiv.org/html/2410.16547v1#S3)
- **Hamel Husain 和 Shreya Shankar** 的错误分析用于校准试读标准。用可定位的失败证据判定每题，通过后回查原本够清楚的稿件是否被误退。[Getting Evals Right](https://www.youtube.com/watch?v=QDQT99csHJQ&t=208s)
- **OpenStax** 的制后审阅用于核对最终稿的正文、算式和图。**LearnLM** 的评估设计用于区分稿件质量判断与实际学习表现。[OpenStax 编审说明](https://openstax.org/books/precalculus/pages/preface) · [LearnLM 技术报告](https://storage.googleapis.com/deepmind-media/LearnLM/LearnLM_paper.pdf)

本版的实际验收见[首次校准记录](course-backend-v1.1-check.md)。
