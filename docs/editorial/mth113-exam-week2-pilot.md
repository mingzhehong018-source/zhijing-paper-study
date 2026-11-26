# MTH113 · Week 2 模板题编辑样板

编辑稿 v1。依据 Week2_Tutorial_AllInOne.pdf 第 6 页 Q7、第 6–7 页 Q8 及第 7 页 Q9。Q7 保留总体概率与描述树两问，Q8 合并三个来源的小问，重述前题数据使其可独立练习。Q9 用于编辑端迁移。当前站内题库已有 Q7、Q8 的改编版；原 Q7 的树图要求在本样板中恢复。

## 折叠状态下的学生题面

**1.** A factory receives 50% of its parts from supplier A, 30% from B and 20% from C. Within the three shipments, the defect rates are 1%, 3% and 4%, respectively. Describe a probability tree for a randomly selected part and find the probability that it is defective.

**2.** A part selected at random from the factory's incoming stock has been found defective. Suppliers A, B and C account for 50%, 30% and 20% of incoming parts, and their respective defect rates are 1%, 3% and 4%. Given the inspection result, how likely is each source? Which supplier accounts for the largest share of defects?

## 展开后 · Worked answers

**1. Answer.** The overall defect probability is **0.022 (2.2%)**.

1. Split the first level of the tree into A, B and C with probabilities 0.50, 0.30 and 0.20. From A, the defective and sound branches have probabilities 0.01 and 0.99. The corresponding pairs for B and C are (0.03, 0.97) and (0.04, 0.96). 第二层的分母只含该供应商的零件。
2. Multiply down each defective path. The three joint probabilities are 0.50 × 0.01 = 0.005, 0.30 × 0.03 = 0.009 and 0.20 × 0.04 = 0.008. 乘过供货比例，这三个数才各自表示从全厂随机抽一件时落在该路径上的概率。
3. Add the disjoint defective paths: 0.005 + 0.009 + 0.008 = 0.022. 每个次品只来自一家，三个来源恰好覆盖所有次品。

**2. Answer.** A: 5/22 ≈ 22.73%. B: 9/22 ≈ 40.91%. C: 8/22 ≈ 36.36%. **Supplier B** accounts for the largest share.

1. Use a common base of 1,000 parts to represent the proportions. Of 500 from A, 5 would be defective at the stated rate. B contributes 9 per 1,000 parts and C contributes 8. 用同一个基数比较来源，三个数表示模型比例换算的数量。
2. Restrict the denominator to the 5 + 9 + 8 = 22 defective parts per 1,000. The shares are 5/22, 9/22 and 8/22. 已知抽中次品，分母随之缩小。C 的厂内次品率最高，但每千件总进货中，B 贡献 9 件，超过 C 的 8 件。

## 做完后的 Question Types

| Method | Recognise it | Reusable steps |
| --- | --- | --- |
| Law of Total Probability | The draw is from the whole population. The outcome can arise through mutually exclusive groups that cover it. | Identify group shares and within-group outcome rates. Multiply along each group–outcome path. Add those joint probabilities. |
| Bayes’ Rule for a source | An outcome is already observed. The question asks which group a member of that observed set came from. | Compute the same joint probabilities. Add them to obtain the probability of the observed outcome. When that probability is positive, divide each requested joint probability by it. Check that an exhaustive set of posterior shares sums to one. |

同一组数据，第一题算到 0.022 即已回答。第二题里，0.022 是新的分母。认题时先确定“随机选自哪一群、最后问哪一群中的占比”。若题面直接给出了条件组人数，直接在该组内做除法也能作答。

## 五步执行记录

| 工序 | 结果 |
| --- | --- |
| 题源与选题 | 核对原题要求与答案页。树的描述覆盖合格和不合格两种末端，Q8 独立给全必要数据。两题均为课堂教程改编。 |
| 题型判断 | Q7 求所有来料里的缺陷比例。Q8 将观察范围限制到次品，求各来源份额。两题都出现供应商和次品率，题材相同，决定方法的是目标量。 |
| 题面与解析 | v1 的题干仅呈现已知与所求。Q7 本身要求描述概率树，因此保留该作答要求。解法逐问给出英文答案、推导及关键中文理由。 |
| 数学复核 | v1 以概率路径求出 0.022，再以千件频数独立核算，5、9、8 合计 22；三项后验比例之和为 1。各值与教师解答的舍入一致。 |
| 模拟作答与迁移 | v1 在仅看 Q8 题干时的误选是按 1%、3%、4% 直接排序。展开后的第一步显示分母各异，共同基数纠正这一错误。Q9 与 Q8 的表面情境不同，可以复用同一方法；Q7 则是最接近却应提前停下的题。详见下文。 |

**Q9 迁移核验。** 依第 7 页给定的教学模型，每 10,000 人按比例计，200 人属于目标组，其中 184 人呈阳性；余下 9,800 人里有 588 人呈阳性。求阳性概率时，用 772/10,000 = 0.0772。若已知阳性再问属于目标组的概率，分母改用 772，得 184/772 ≈ 0.2383。0.92 回答的是目标组中有多少人呈阳性。这个变式核对了换情境后怎样辨认目标与分母。本次编辑已读过教师解答，属于模拟迁移。真人做题与未见题实测尚待进行。

**交付位置。** 样稿保存在本页。结构检查可以覆盖全题库，本轮逐题复算与模板迁移仅覆盖上列题目。
