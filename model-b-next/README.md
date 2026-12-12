# 知径 Model B Next

在独立 Node 服务研究一个学习方向，交付可审阅的正文、图谱和适合该知识点的实验。需要 Node 22.13 或更新版本。运行入口与正式站构建分离。

## 运行

用服务环境注入 `MODEL_B_NEXT_MODEL`、`MODEL_B_NEXT_API_KEY`、`MODEL_B_NEXT_BASE_URL`。模型接口默认使用 HTTPS Chat Completions。可分别用 `MODEL_B_NEXT_REVIEW_MODEL`、`MODEL_B_NEXT_READER_MODEL`、`MODEL_B_NEXT_EXPERIMENT_MODEL` 路由三个角色，未配置时使用同一模型。兼容接口若不接受 `response_format`，设置 `MODEL_B_NEXT_JSON_MODE=0`。

本机试跑使用 LM Studio 的 DeepSeek-R1-0528-Qwen3-8B Q4_K_M。将端点设为 `http://127.0.0.1:1234/v1`，模型名与加载标识一致，`MODEL_B_NEXT_PROTOCOL=local-deepseek-completion`。该模式在环回地址使用已有的 DeepSeek 格式与供应商 JSON Schema，并关闭本次调用的思考前缀。密钥通过进程环境传入。代码未从用户侧请求接收网关地址或凭据。

```sh
node model-b-next/server.mjs .model-b-next
node model-b-next/run.mjs input.json .model-b-next/trial
node model-b-next/export-preview.mjs preview.html .model-b-next/trial
node --test model-b-next/pipeline.test.mjs
node model-b-next/vendor/zslie/verify.mjs .model-b-next/zslie-verify
```

工作台默认在 `http://127.0.0.1:4177/`。学生可提交方向、已有基础和 UTF-8 TXT 或 Markdown 文件。可选装仓库已有依赖以用 KaTeX 输出 MathML，否则公式保留为 TeX。模型零信任输入在预览时按文本显示，实验只执行宿主受控的 ZSLIE 表达式求值器。

## 接口

`POST /api/runs` 接收 JSON，返回 `202 {id,status}`。轮询 `GET /api/runs/:id`，单篇预览在 `/runs/:id`。命令行读取相同的 JSON 契约，研究过程可重放。

| 字段 | 用途 |
| --- | --- |
| `topic` 或 `direction` | 学生的问题或方向。Model A 的 `materialPack.goal` 可提供目标。 |
| `foundation`, `scope`, `language` | 学习者已有基础、材料范围和输出语言。 |
| `uploads: [{name,text}]` | 上游已提取的文字。扫描件、Office、PDF 由上游转换。 |
| `records: [{id,title,locator,url?,excerpt}]` | 学习材料和先行核对的原文片段。 |
| `materialPack: {goal,courseId,targetNodeId,entryKnowledge?,evidence}` | Model A 入口。evidence 支持来源对象、摘要，或 `excerpts: [{id,locator,text}]`。显式未验证来源被筛除。 |
| `graph: {nodes,edges}` | 可传现有图谱的 ID、节点数据和边。边接受 source/target 或 from/to。未提供时产生一个目标节点。 |
| `baselineCapabilities: string[]` | 对成熟正文所锁定的必保能力，独立于历史学生正文。 |
| `courseCode`, `conceptId` | 无 Model A 材料包时指定与图谱一致的课程和节点标识。 |
| `sourcePages: [first,last]` | 可选讲义印刷页范围，供现有正文阅读器定位 PDF。 |

未给材料时尝试从 Crossref 的出版商摘要和 Wikipedia 固定修订检索。找不到可定位材料或核心证据不足时状态为 `waiting_for_material`。搜索不携带模型凭据。现有图谱可原样通过交付包。新增方向的图谱只有目标节点，课程级多节点发现仍待研制。

`delivery.json` 是机器消费的投影。它有 `contract`、`courseId`、`targetNodeId`、`graph`、`sourceRefs`、`status`、`version`。审查通过时 `lesson` 提供正式正文的 `p`、`math`、section、takeaways、connections 形状。无法确定讲义页时 `sourcePages` 为 null。正式站的阅读器目前要求数字页范围，宿主接入时需要提供经核对的页范围或适配可选页码。实验使用附加字段和精确锚点。当前宿主可独立读取正文和操控预览，正式站接入仍需要相应的接线。

## 工作流

```mermaid
flowchart LR
  A[学习方向与材料] --> B[证据与教学研究]
  B --> C[冻结迁移题与判据]
  B --> D[正文]
  C --> D
  D --> E[按正文判断实验收益]
  E --> F[ZSLIE 草拟、审查与修订]
  F --> G[回到正文锚点编排]
  G --> H[同版事实审校与隔离试读]
  H --> I[交付或一次返修]
  I --> D
```

正文作者可以自行选择展开方式。融入讲解的例子留在学生正文。题面、判据与作答保存在 `review.json`，正文作者不接收验收题，试读角色不接收判据。审校核对同版引文与证据。读者依据题面作答，评分角色另行检查推理、卡点与迁移。版本表示正文、融合提示和实验摘要的结合。模型裁决仍属于模拟教学审阅。

ZSLIE 使用真实 v0.1.2 的对象入口、模型回调、锚点、导师审查和受限返修。宿主可传 `checkReference` 与对应的 `referenceVersion`，把外部复算作为实验门禁。审校同时获得实验读数和独立参考结果，可以复核解释中的数值和方向。公式字符串解析成受限的 ZSLIE 表达式树。预览提供滑块、实时读数、按单位对齐的条形图和时间播放。留档的 `zslie-*.json` 保留生成器或审校器的原始结构化输出。输入缺少可用模型、锚点漂移、无读数变化或实验审查退回时，保留完整可读正文。复杂视觉、自由 HTML 和正式实验发布需要相应的执行与验收适配。

## 恢复与留痕

阶段检查点按输入摘要写入 run 目录，完整项可续跑。错误码与供应商信息、模型、用量、响应 ID、时延在 `events.ndjson`。失败只写脱敏状态。候选正文在审查开始前写入 `preview.json`，供核对与重启。变更材料或模型配置请用新目录。正常退出时释放锁。遇进程被终止遗留 .lock 时，先按 PID 核对进程已退出，再删除该运行的锁文件并重跑。运行目录可能含学生输入和私有试读记录，应放在访问受控的本机路径。
