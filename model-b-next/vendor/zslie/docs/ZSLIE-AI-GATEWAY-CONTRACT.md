# ZSLIE 统一 AI Gateway 接入契约

本契约面向知径团队的统一模型服务。ZSLIE 核心引擎不要求 Gateway 使用某家供应商协议，也不要求引擎持有供应商密钥。宿主通过 `completeModel` 注入已经完成鉴权、模型路由和策略检查的函数。

## 调用接口

```ts
type ZslieStage = 'create' | 'review' | 'repair';

type GatewayRequest = {
  stage: ZslieStage;
  instructions: string;
  input: string | Array<{
    role: 'user';
    content: Array<
      | {type: 'input_text'; text: string}
      | {type: 'input_image'; image_url: string}
    >;
  }>;
  signal?: AbortSignal;
};

type GatewayResponse = {
  text: string;
  provider?: string;
  model?: string;
  usage?: Record<string, unknown> | null;
  cost?: Record<string, unknown> | null;
  responseId?: string | null;
  elapsedMs?: number | null;
};

type CompleteModel = (request: GatewayRequest) => Promise<GatewayResponse>;
```

`input` 为字符串时，它是序列化后的课程上下文、候选内容或审查证据。需要图像审查时，它是消息数组，其中 `input_text` 承载相同上下文，`input_image` 承载运行器产生的 PNG/JPEG data URL。此形状由 `engine/index.mjs` 的 `invoke` 生成。Gateway 应保留顺序并将图像作为图像输入，不应把 data URL 当普通文本处理。

## 阶段与调用流程

| 阶段 | 输入 | 预期返回 |
| --- | --- | --- |
| `create` | 学习目标、学习材料、学习者背景、检索到的经验 | JSON 文本，描述锚点、认知障碍、教育证据、解释方式和可选完整 HTML 活动 |
| `review` | 原始上下文、候选产物、科学参考状态、浏览器日志/状态/截图标签 | JSON 文本，包含 `keep`/`revise`、发现、证据、是否确认及是否阻断 |
| `repair` | 原始上下文、当前产物、审查意见、运行证据 | JSON 文本，返回完整修订候选 |

阶段预算及最大修订次数由 ZSLIE 配置。`signal` 是本次生成操作的截止信号。Gateway 必须在请求取消时尽快取消下游供应商请求。

## 最小宿主接入示例

```js
import {createScienceCourseEndpoint} from './platform/science-generation.mjs';

async function completeModel({stage,instructions,input,signal}) {
  const result=await aiGateway.complete({
    product:'zhijing',
    subsystem:'zslie',
    task:stage,
    instructions,
    input,
    signal
  });
  return {
    text:result.text,
    provider:result.provider,
    model:result.model,
    usage:result.usage,
    cost:result.cost,
    responseId:result.responseId,
    elapsedMs:result.elapsedMs
  };
}

const endpoint=createScienceCourseEndpoint({
  engine:'zslie',
  completeModel,
  modelSource:'zhijing-ai-gateway',
  mode:'enhanced'
});

const input={
  goal:'解释压力差为何不随共同深度平移而变化',
  learnerBackground:'已理解液体压强与深度的关系',
  materials:[{title:'液体压强',text:'由团队获准提供的原始材料'}]
};

const response=await endpoint.generate(new Request('http://localhost/generate', {
  method:'POST',
  headers:{'Content-Type':'application/json'},
  body:JSON.stringify(input)
}));
if(!response.ok) throw new Error(`ZSLIE generation HTTP ${response.status}`);
const draft=await response.json();
```


**接口区别：** 上述平台适配器的 `generate` 是 HTTP handler，必须传入 `Request`，返回 `Response`；不能直接传普通对象。示例中的 localhost 仅用于构造 Request，并不会向该地址发送网络请求。示例从 Integration 包根目录执行；独立 Engine 包没有 `platform/` 目录。

如果直接使用独立引擎，则调用方式为：

```js
// 独立 Engine 包根目录；Integration 中改为 './engine/index.mjs'
import {createZslie} from './index.mjs';
const engine=createZslie({completeModel,modelSource:'zhijing-ai-gateway',mode:'enhanced'});
const draft=await engine.generate(input);
```

其中 `completeModel` 和 `input` 与上面的示例一致。两种方式返回的均为草稿数据，不代表正式发布验收通过。

以上 `aiGateway.complete` 是宿主服务示意，不属于本源码包。Gateway 应验证 `task`、租户和产品调用权限，选择获准模型，并从它自己的密钥管理读取凭据。

## 用量、成本和错误

Gateway 将可得的供应商用量原样放入 `usage`，例如输入/输出 token 或供应商提供的缓存 token。将可得成本放入小型 JSON 对象 `cost`，建议字段为 `{amount,currency,source}`。ZSLIE 不自行估算价格。每个调用阶段的 `provider`、`model`、`usage`、`cost`、`responseId`、`elapsedMs` 和截图输入数记录在草稿 `trace` 中。Gateway 不可提供的字段可省略或设为 `null`，不得伪造。

成功时 `text` 必须是完整 UTF-8 文本，创建、审查和修订阶段须符合引擎所要求的 JSON 结构。失败时应抛出错误或返回拒绝的 Promise。不得把密钥、Authorization header 或包含凭据的供应商错误消息放进错误文本。ZSLIE 会把错误截短并记录调用失败，超时由生成预算的 `AbortSignal` 控制。Gateway 应将供应商错误转换成不含秘密的安全错误码或简要信息。

## 能力和边界

- `completeModel` 可接入任意知径 Gateway 后端，只要它满足上述契约。
- 图像能力由 Gateway 实际服务实现决定。仅当审查请求收到图像输入并由支持视觉的模型实际处理时，才算图像审查。
- 该接口当前不要求工具调用。函数调用探测只属于可选独立供应商客户端，不是课程生成契约。
- 回调返回的来源会以 `modelSource` 记入 trace，默认标记为 `controlled_callback`。宿主应传入 Gateway 标识，测试回调不得记为真实 Gateway 服务。
- `createCompletion` 是独立研发用 Responses API 客户端。它要求 provider、model、protocol、URL 和 API key 显式绑定，并拒绝重定向。正式产品使用团队 Gateway 时不需要配置或调用它。
