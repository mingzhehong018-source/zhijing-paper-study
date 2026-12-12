# ZSLIE v0.1.2 核心引擎工程交接

## 架构与运行入口

ZSLIE v0.1.2 是冻结的独立 Node.js 核心引擎。核心入口为 `engine/index.mjs` 的 `createZslie()`。平台适配入口为 `platform/science-generation.mjs` 的 `createScienceCourseEndpoint({engine:'zslie', ...})`。不传 `engine:'zslie'` 时仍走旧生成路径。

生成调用包含创建、审查以及按预算进行的修订。生成器基于正文锚点保存认知断点、教育证据、正文解释、开放式 HTML 活动及可选声明式科学模型。审查可接收独立科学参考和隔离浏览器证据。修订会生成新的摘要版本。发布需从宿主可信草稿库重新取数，并取得绑定摘要的独立验收结果。

## 已实现能力

- 材料/课程输入规范化、原文锚点校验和草稿预览。
- `completeModel` 依赖注入、创建/审查/修订阶段 trace、用量与成本元数据记录。
- 声明式科学状态初始化、控件范围检查、计算结果和独立标量参考样本核验。
- 科学通信桥、重置及状态同步页面构建。
- 审查、预算内修订、版本摘要、发布门槛。
- 只检索 `supported` 策展经验的轻量经验接口。
- 独立研发用 Responses 客户端，要求服务商、模型、协议、HTTPS API 地址和专用密钥显式绑定；不使用旧模型变量回退或默认服务地址，并拒绝重定向。

这些能力是本地代码和 adapter 契约，不代表模型 Gateway、浏览器 Worker、存储、验收服务或商业宿主已经部署。

## 统一 AI Gateway

产品应通过 `completeModel({stage,instructions,input,signal})` 注入统一 Gateway。阶段是 `create`、`review`、`repair`。`input` 是序列化上下文字符串，或含文本与图像 data URL 的消息数组。返回 `{text,provider,model,usage,cost,responseId,elapsedMs}`，其中除 `text` 外的元数据可空缺。详细 TypeScript 契约、完整调用示例、图像处理、成本和错误约定见 `ZSLIE-AI-GATEWAY-CONTRACT.md`。

Gateway 应负责认证、租户授权、模型选择、供应商密钥、成本单价、调用限额、内容策略及供应商错误脱敏。引擎不保存供应商密钥。独立客户端仅用于开发探测，不是产品统一服务。

## 宿主服务契约与责任

| 接口 | 引擎内已有 | 产品团队需提供 |
| --- | --- | --- |
| AI 完成调用 | `completeModel` 依赖注入及独立研发客户端 | 统一 AI Gateway、认证、模型路由、图像能力、配额和费用策略 |
| 科学参考 | `getReference`/`checkReference` 调用点及声明式样本核验 | 独立参考来源、领域计算器、单位及适用范围审查。没有参考时保持 `cannot_verify` |
| 科学状态 | `science-state.mjs` 声明式标量模型、计算和范围检查；`activity.mjs` 通信桥 | 复杂计算模块的安全执行和独立验证。通信桥不执行主机级隔离 |
| 隔离浏览器 | `executor.observe` 请求/回执契约、宿主页构造 | Worker 服务、浏览器自动化、离网容器、CPU/内存/时限、文件与凭据隔离、截图及日志采集 |
| 草稿与版本 | `draftId`、摘要和 versions 数据结构 | 权限控制、不可变版本库、租户隔离、审计和保留策略 |
| 内部预览 | `internalPreview.register` 回执校验及草稿横幅 | 员工认证、私有短时 URL、专用隔离活动域 |
| 独立发布验收 | `accept` 结果契约和发布门槛 | 独立科学/视觉/教育验收存储及基于摘要的可信回执 |
| 正式课程嵌入 | 发布返回 HTML 的 iframe 构造 | 课程服务集成、专用活动源、浏览器响应头和内容安全策略 |
| 教育经验 | `createExperienceStore` 文件存储适配器、supported 记录检索 | 持久化、策展审批、授权与隐私、记录撤回和数据治理 |

具体对象字段和调用点见 `engine/index.mjs`、`engine/activity.mjs`、`engine/experience.mjs` 以及英文宿主接入参考 `ZSLIE-HOST-INTEGRATION.md`。这里的接口不能单独作为运行中的服务。

## 启动与验证

要求 Node.js 22 或更高版本。独立核心无 npm runtime 依赖。

```powershell
node engine/cli.mjs --probe
node engine/cli.mjs INPUT.json OUTPUT_DIR enhanced
node engine/verify.mjs .artifacts/zslie-controlled --platform
node scripts/verify-handoff.mjs
```

`--probe` 真实请求前要求研发环境显式提供 `ZSLIE_PROVIDER`、`ZSLIE_MODEL`、`ZSLIE_API_PROTOCOL=responses-v1`、`ZSLIE_API_BASE_URL` 和 `ZSLIE_API_KEY`。团队产品环境通常应注入 Gateway callback，而不是设置供应商变量。受控验证使用本地 callback，不代表模型 API 验证。CLI 生成活动只保存为草稿代码，没有安全运行保证。

## 研发资产管理

`engine/experience-assets/curated/` 是唯一用于生产检索的策展目录，只放经证据支持且适用范围明确的经验。候选、失败修订和评价材料保存在独立研发资产包的对应目录，不得复制到 `curated`。隐藏评测材料不纳入本交接包和检索库。

## 已知限制

- 当前工作区是本地引擎及旧平台原型，不包含商业产品源码和部署环境。
- 未部署真实 AI Gateway、隔离 Worker、宿主草稿存储、独立验收库或专用活动域。
- 声明式科学状态限制于现有标量表达式。完整样本通过不代表整个模型、视觉语义或教育价值通过。
- 通信桥与 iframe sandbox/CSP 不等同主机级隔离。
- 历史实验含 Codex 受控回调、静态检查、无效修订及未运行页面，不应解释为真实模型或学生学习效果。
- 成本仅由 Gateway 提供元数据；引擎不推算价格。

## 正式上线前验收清单

1. Gateway 对三个阶段完成真实文本调用，对带截图的 review 完成真实图像输入，并保存模型、token、成本、时延和响应 ID。
2. 错误凭据、未知模型、超时、取消、限额及供应商不可用均返回脱敏错误；取消请求能传播到上游。
3. 隔离 Worker 证明生成代码无法联网、读取宿主文件/凭据或耗尽资源，并提供真实操作、科学状态、截图和日志。
4. 科学参考独立于生成和审查结果，错误参考协议与科学错误分别记录。
5. 每个初稿/修订稿均按摘要绑定科学、视觉、教育和运行验收；未验收活动无法发布。
6. 内部预览经员工授权且短时私有；正式课程只嵌入专用活动源的已验收版本。
7. 草稿、版本、经验库具备鉴权、租户隔离、审计、备份和隐私/授权规则。
8. 用至少一份新学习材料完成从产品入口到实际课程页面的完整链路，再进行移动端及真实学习者评估。

## 交付包边界

- `01_知径_核心引擎源码_v0.1.2.zip` 包含核心引擎及 AI Gateway 契约。
- `02_知径_平台集成与测试_v0.1.2.zip` 包含平台适配、旧生成器源码、官方集成说明和离线回归入口，不含浏览器个人 Profile。
- `03_知径_科学教育研发资产.zip` 分开保存 supported 经验、待验证教育案例、已否定失败修订、公开实验记录和评价量表。隐藏测试输入/答案不在包内。

每个 ZIP 带有包内 `MANIFEST.sha256.json`。压缩包自身 SHA-256 在交付摘要中单独提供。
