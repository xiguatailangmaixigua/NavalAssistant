# X Prompt 筛选标准对比（x_prompt_v2 vs BestBlogs 初评）

参考文件：`/Users/zhouqingyi/repos/BestBlogs/flows/Dify/dsl/BestBlogs 文章初评流程.yml`

## 对比结论

1. `x_prompt_v2.md` 已补齐 BestBlogs 核心思路：
   - 增加 `ignore / reason / value(0-5)` 初评字段
   - 增加“语言门槛 + 主题门槛 + 内容类型门槛”
   - 增加可解释评分体系（相关性/信息密度/可操作性/可信度）

2. 针对“有效数量少”问题，新增三层检索策略：
   - 24h 严格层
   - 72h 扩量层（不足12条自动启用）
   - 7d 兜底层（仍不足12条再启用）

## 维度映射

- BestBlogs: 语言必须中英  
  -> 新 `x_prompt_v2`: 保留同样硬门槛（非中英直接 ignore）

- BestBlogs: 非实质性内容忽略（广告/公告/闲聊）  
  -> 新 `x_prompt_v2`: 排除广告、抽奖、纯新闻转发、融资播报、无细节喊单

- BestBlogs: value 0-5 价值评分  
  -> 新 `x_prompt_v2`: 直接采用 0-5 评分，并给出操作型定义

- BestBlogs: 给出 reason 与 summary  
  -> 新 `x_prompt_v2`: JSON 中保留 `reason/summary/selection_reason`

- BestBlogs: 为运营侧快速决策服务  
  -> 新 `x_prompt_v2`: 排序优先 value，再看互动数据，保障“可用内容优先”
