# Zhijing Scientific Learning Intelligence Engine v0.1.2 frozen core

需要 Node.js 22+。独立包可直接导入 index.mjs。平台包从 platform/science-generation.mjs 调用同一个引擎，设置 engine 为 zslie 即启用。现有调用默认走原路径。

```js
import {createZslie} from './index.mjs';
const engine = createZslie({budget:{calls:5,revisions:2,timeoutMs:120000}});
const draft = await engine.generate({goal,learnerBackground,materials:[{title,text}]});
const html = engine.preview(draft);
```

也可以提交 {course:{title,nodes,sources,edges}, currentNodeId, context, knowledgeGraph}。每次请求生成一个锚定断点的解释，原课程正文会随草稿保留。对整门课程的多个断点可由宿主分别调用。平台 HTTP 接口沿用 POST JSON 的请求适配器。配额、鉴权、租户隔离由宿主管理。

## 模型与复现

研发用独立客户端要求显式设置 `$env:ZSLIE_PROVIDER`、`$env:ZSLIE_MODEL`、`$env:ZSLIE_API_PROTOCOL='responses-v1'` 和 `$env:ZSLIE_API_BASE_URL`，并由宿主密钥管理将对应服务商凭据注入 `$env:ZSLIE_API_KEY`。客户端不读取通用或旧服务商命名的密钥变量，不使用旧模型 ID 环境变量回退，也不默认请求 OpenAI 地址。正式产品优先注入团队统一 AI Gateway 的 `completeModel`，避免引擎持有供应商密钥。

当前客户端只支持明确配置为 `responses-v1` 的 Responses API 服务。基础地址必须是 HTTPS 且以服务商 API 的 `/v1` 根路径结束，客户端只向该地址的 `/responses` 路径发送请求。非 Responses 协议需要对应协议适配器。模型 ID 和密钥有效性由所选服务商确认，不能只凭 API key 或模型名推断。

模型探测发送合成请求，并分别记录文本、图像输入和函数调用能力。只有探测实际成功的能力才可记为可用。函数调用探测只检查服务响应，不执行模型发出的工具调用。独立客户端拒绝重定向，避免把凭据转发到未配置的路径或端点。

配置样例见 `.env.example`。请将密钥放在部署密钥管理器或进程环境中，不要提交到文件或日志。

```text
node cli.mjs --probe
node cli.mjs input.json output-directory enhanced
node cli.mjs input.json baseline-directory baseline
node verify.mjs
```

工作区根目录使用 `node engine/verify.mjs .artifacts/new-output --platform` 和 `node scripts/verify-handoff.mjs`。CLI 的课程预览会显示正文。可执行活动以未验收源码的形式保存在结果记录中。使用带私有材料的模型调用时，宿主负责确认授权及数据处理范围。

## 宿主接口

- `completeModel({stage,instructions,input,signal})` 是统一 AI Gateway 接入点，详细契约见 `docs/ZSLIE-AI-GATEWAY-CONTRACT.md`。返回 `{text,model,provider?,usage?,cost?,responseId?,elapsedMs?}`。Stage 为 `create`、`review` 或 `repair`。输入可能是 UTF-8 JSON 字符串，也可能是带 `input_text` 和 `input_image` 内容块的消息数组。Gateway 结果元数据进入该次调用的 trace。模型、预算路由、密钥、成本单价和租户策略由 Gateway 及宿主管理。注入的受控响应以 `controlled_callback` 记录。
- `getReference({context,model,signal})` 返回独立参考 `{source,samples}`。样本包含 `controls` 和带 `value`、`unit`、可选 `tolerance` 的 `quantities`。覆盖范围是声明式标量样本。`checkReference({context,content,digest,signal})` 可接宿主管理的独立计算或审查系统，结果至少含 `status`，可带 `scope`、`source`。参考答案不进入模型请求。
- `executor.observe({content,digest,document,limits,signal})` 是宿主接入隔离浏览器 Worker 的契约，不是本引擎自带服务。返回同一 `digest`、`status`、`execution`、可选 `screenshots`、`states` 和 `logs`。截图使用 `{label,dataUrl}`，每次审查最多四张受大小限制的 PNG/JPEG 可发送给 Gateway。Worker 必须落实无网络、文件及凭据隔离、CPU/内存限制和限时回收。未配置时活动保持未运行草稿。通信桥与 CSP 仅是纵深防护，不构成主机级隔离。
- buildActivityPage 在 activity.mjs 中，构造含受限 CSP、科学桥和 opaque-origin 沙箱 iframe 的活动宿主页。声明式模型共享数值求值器。参数消息有单调序号，支持重置及状态快照。桥接页和 iframe sandbox 不是主机级资源隔离。复杂算法、数组或随机过程目前只可保留在原活动中，需可信隔离 executor 才能观察；独立复杂计算模块的执行与状态迁移仍待实现。
- 发布调用 publish({draftId,digest})。loadDraft 必须从可信仓库查询对应草稿。accept 返回与产物摘要绑定的独立结果。发布要求 science 和 education 为 approved、reference 为 independently_verified、blocking 为 false。交互另外要求 visual 为 approved、browser 为 passed、execution 为 isolated，并由宿主在预配置的专用 HTTPS activityOrigin 提供 activityUrl。该服务应落实隔离和响应头策略。学生课程使用发布返回的 iframe；不可将活动 HTML直接插入可信课程 DOM。
- 内部草稿预览须由宿主先授权研发人员，再调用 internalPreview.register。回执必须绑定草稿 digest，标记 private 与 isolated，使用专用 HTTPS activityOrigin 下的短时 `/draft/` URL。页面明确显示“内部草稿预览”。该方法不会自行提供认证、隔离服务或存储。
- createExperienceStore 可记录候选产物，并检索运营者审定后放进 curated 的经验。启用 recordExperience 前由宿主确认材料与学习反馈授权。候选、待验证或已否定经验保存在审计资料中，检索只使用有依据的 supported 记录。

回退时移除平台的 engine 选项。历史页面、实验包和旧生成能力仍可从原路径访问。

## 验收与限制

核心引擎为已冻结的 v0.1.2。四份内部材料覆盖高中物理、高中化学、大学计算机和大学统计。平台入口受控回放写出三组修订前后活动、一组正文草稿及各自审查轨迹，其中一组有独立静态数值检查。受控回放不是模型自主生成。模型配置、真实 Gateway 请求、隔离 Worker 浏览器运行和商业宿主部署均不属于本核心包的运行证据。商业平台认证、草稿持久化、隔离活动服务与独立验收存储由团队在产品集成阶段提供。

新引擎仅使用 Node.js 标准库。旧平台保留既有固定版本的渲染依赖、源码说明与许可证信息，见 generator/third_party/README_ZH.md。

