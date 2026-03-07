# Product Marketing Context — AGCloud

*Last updated: 2026-03-04*

---

## Product Overview

**One-liner:**
一个 API 密钥，调用所有主流 AI 模型，价格比官方低 50%。

**What it does:**
AGCloud 是为 AI Agents 构建的下一代云平台。开发者通过一个统一的 API 接入 DeepSeek、GPT、Claude、Qwen 等所有主流模型，无需管理多个 API 密钥。同时提供大规模容器化技能库（PDF处理、数据分析、Web自动化等），让 AI Agent 具备真正的执行能力。支持云端和边缘（Moltybox硬件）两种部署模式。

**Product category:**
AI 模型聚合平台 / AI Agent 云平台

**Product type:**
B2B SaaS + 硬件（Moltybox）

**Business model:**
- **按量付费**：API 调用按 token 计费，比官方价格低 40-50%
- **硬件促销**：充值 $199 API 额度，免费送 Moltybox Mini Host
- **企业方案**：定制价格 + SLA

---

## Target Audience

**Target companies:**
- AI 初创公司（1-50人）
- 正在构建 AI 应用的独立开发者
- 需要 AI 自动化的 SMB 企业
- 有数据隐私顾虑的企业（Edge Mode 目标）

**Decision-makers:**
- **技术决策者**：CTO、技术负责人、AI 工程师
- **业务决策者**：产品经理、运营负责人（关注自动化场景）
- **财务决策者**：CEO、CFO（关注成本）

**Primary use case:**
快速集成多模型 AI 能力，降低开发和运营成本

**Jobs to be done:**
1. 调用多个 AI 模型对比效果，选择最适合的
2. 给 AI Agent 添加执行能力（处理 PDF、操作网页、调用 API）
3. 在本地/私有环境运行 AI Agent，保障数据隐私
4. 降低 AI API 成本，同时保持灵活性

**Use cases:**
1. **财务研究**：财报 PDF → 数据提取 → 生成对比图表
2. **企业自动化**：CRM 数据清理 → 补全 → 去重 → 同步
3. **竞品监控**：自动抓取竞品页面 → 价格对比 → Notion 更新
4. **人才招聘**：批量简历筛选 → 打分排序 → 自动安排面试
5. **会议管理**：录音转录 → 纪要生成 → Jira 任务创建
6. **合同审计**：条款扫描 → 风险标记 → 合规报告生成

---

## Personas

| Persona | Cares about | Challenge | Value we promise |
|---------|-------------|-----------|------------------|
| **AI Developer** | 模型质量、API稳定性、成本 | 管理多个 API 密钥太麻烦，成本高 | One API 调用所有模型，节省 50% 成本 |
| **Tech Lead/CTO** | 架构灵活性、数据安全、团队效率 | 需要快速验证不同模型，隐私顾虑 | 灵活切换模型 + Edge 模式保障隐私 |
| **Product Manager** | 快速上线、功能完整性 | AI 应用开发周期长，技能缺失 | 预置技能库，即插即用，加速上线 |
| **SMB Owner** | 成本、易用性、自动化效果 | 雇佣开发团队太贵，现有工具不够智能 | 低成本接入 AI 自动化，无需技术团队 |

---

## Problems & Pain Points

**Core problem:**
AI 应用开发者在集成 AI 能力时面临三大痛点：
1. **管理复杂** — 需要申请和维护多个模型提供商的 API 密钥
2. **成本高昂** — 直接使用官方 API 价格贵，用量大时成本失控
3. **能力不足** — 大模型只有"大脑"，缺乏"手"去执行实际任务（操作文件、网页、系统）

**Why alternatives fall short:**
- **直接使用 OpenAI/DeepSeek 官方 API**：只能访问单一模型，管理多个密钥复杂，价格无优势
- **OpenRouter**：国际服务，国内访问不稳定，中文支持一般
- **LangChain 等框架**：需要自建基础设施，技术门槛高
- **RPA 工具**：不够智能，无法处理非结构化数据

**What it costs them:**
- **时间成本**：管理多个 API 密钥、处理不同文档格式、编写集成代码
- **金钱成本**：AI API 费用（通常占 AI 应用成本的 30-50%）
- **机会成本**：因为技术门槛或成本过高，放弃有价值的 AI 应用场景

**Emotional tension:**
- "每次看 API 账单都心疼"
- "想试试新模型，但又要申请新密钥，太麻烦"
- "AI 能聊天但不能帮我干活，像个只会说不会做的助手"
- "担心数据发到国外，合规有问题"

---

## Competitive Landscape

**Direct:**
- **OpenRouter** — 同样做模型聚合，但国际服务国内不稳定，缺少技能库和边缘部署
- **AI 模型官方 API** — 只能访问单一模型，价格无优势，无技能生态

**Secondary:**
- **LangChain / LlamaIndex** — 开发框架而非服务平台，需自建基础设施
- **Dify / Coze** — 低代码 AI 应用平台，偏向应用层而非基础设施
- **Together AI / Fireworks** — 专注推理优化，缺少技能库和中文市场支持

**Indirect:**
- **RPA 工具（UiPath 等）** — 流程自动化但不够智能
- **传统外包开发** — 成本高、周期长
- "用实习生/初级员工手动处理" — 效率低、易出错

---

## Differentiation

**Key differentiators:**
1. **One API, Any Model** — 一个密钥调用所有主流模型，一键切换
2. **Wholesale Pricing** — 比官方价格低 40-50%
3. **Massive Skill Library** — 容器化技能库，即插即用（PDF、网页、办公自动化）
4. **Edge + Cloud** — 唯一同时支持云端和本地硬件（Moltybox）的方案
5. **Pre-built Agents** — 开箱即用的 OpenClaw 和 LobsterAI 智能体

**How we do it differently:**
我们不是简单的 API 转发，而是构建了完整的 **Agent Assembly Line**：
- 模型层：聚合所有主流模型，智能路由
- 技能层：容器化技能，标准化接口
- 执行层：云端或本地（Moltybox）灵活部署

**Why that's better:**
- 开发者专注业务逻辑，不用管基础设施
- 数据可以留在本地（Edge Mode）满足合规
- 成本比自建低，灵活性比 SaaS 高

**Why customers choose us:**
- "节省了一半的 API 成本"
- "一个 API 搞定所有模型，开发速度快了很多"
- "Moltybox 让数据不出公司，合规部门终于满意了"

---

## Objections

| Objection | Response |
|-----------|----------|
| "你们和 OpenRouter 有什么区别？" | OpenRouter 是国际服务，国内访问不稳定。我们同时提供中文支持、技能库、边缘硬件（Moltybox），更适合中国开发者。 |
| "数据安全性如何？" | Edge Mode 下数据默认本地存储，模型推理通过 API 调用，但支持最小外发和脱敏策略。敏感字段可配置为本地处理。 |
| "模型延迟会不会比官方慢？" | 我们使用智能路由和缓存优化，大多数情况下延迟与官方相当。边缘模式下延迟取决于你的网络环境。 |
| "Moltybox 硬件配置看起来一般？" | Moltybox 是边缘推理终端，主要负责运行 Agent 和技能容器，大模型推理仍在云端。配置足够运行本地任务流。 |

**Anti-persona:**
- 只需要单一模型（如只用 GPT-4）且用量很小的个人用户
- 对延迟要求极高（<100ms）的实时应用场景
- 完全无法接受任何数据外发的极端隐私要求（即使我们支持最小外发）
- 已经有完善 AI 基础设施的大型企业（如字节、阿里内部团队）

---

## Switching Dynamics

**Push:**
- API 账单越来越高，成本压力
- 管理多个 API 密钥太繁琐
- 现有方案无法处理复杂的自动化任务（需要人工介入）
- 数据合规要求，不能把数据发到国外

**Pull:**
- 统一 API 简化开发
- 显著的 cost savings（50%+）
- 丰富的预置技能，加速上线
- Edge Mode 解决隐私顾虑
- Moltybox 硬件促销活动（充值送设备）

**Habit:**
- 已经习惯了 OpenAI 的 API 格式
- 现有代码已经深度集成某一家
- 团队对切换成本有顾虑

**Anxiety:**
- 新平台稳定性如何？会不会跑路？
- 迁移成本有多高？
- 技能库的质量和覆盖度是否够用？
- Moltybox 硬件的售后和维护

---

## Customer Language

**How they describe the problem:**
- "API 密钥管理太麻烦了"
- "每个月 AI 账单看得我肉疼"
- "AI 能聊天但不能帮我干活"
- "数据不能出国，合规要求"

**How they describe us:**
- "AI 领域的 Cloudflare"
- "一个 API 搞定所有模型"
- "省钱省心"
- "数据留在本地，放心"

**Words to use:**
- One API, Any Model
- Wholesale Pricing / 批发价格
- Agent Assembly Line
- Skill Library / 技能库
- Edge + Cloud
- Data Privacy First

**Words to avoid:**
- "中间商"（听起来像加价）
- "代理"（有歧义）
- "最便宜"（我们强调性价比，不是最低价）
- "万能"（避免过度承诺）

**Glossary:**
| Term | Meaning |
|------|---------|
| Model Hub | 模型中心，聚合多个 LLM API |
| Skill | 容器化的功能模块（PDF处理、网页抓取等）|
| Moltybox | 边缘计算硬件终端 |
| Edge Mode | 本地运行 Agent，云端推理模型 |
| Cloud Mode | 完全云端运行 |
| OpenClaw | 系统级 AI Agent（技术用户）|
| LobsterAI | 图形界面 AI Agent（普通用户）|

---

## Brand Voice

**Tone:**
专业但不刻板，技术但易懂，自信但不傲慢

**Style:**
- **直接**：少说废话，直击要点
- **具体**：用数据和场景说话，不空谈概念
- **友好**：像技术社区里的资深玩家，愿意分享

**Personality:**
- 技术专家（Technical Expert）
- 成本优化师（Cost Optimizer）
- 效率推动者（Efficiency Enabler）
- 开源社区精神（Open Source Spirit）

---

## Proof Points

**Metrics:**
- 支持 15+ 主流模型
- 节省 50%+ API 成本
- 16+ 预置技能
- 2种部署模式（Cloud + Edge）

**Customers:**
（待补充：早期客户 logo 和案例）

**Testimonials:**
> "" — （待补充）

**Value themes:**
| Theme | Proof |
|-------|-------|
| 成本节省 | 比官方 API 低 40-50% |
| 开发效率 | One API 替代多个集成 |
| 数据隐私 | Edge Mode 本地运行 |
| 功能完整 | 16+ 技能即插即用 |

---

## Goals

**Business goal:**
成为 AI 开发者首选的模型聚合和 Agent 部署平台

**Conversion action:**
注册 → 获取 API 密钥 → 完成首次调用

**Current metrics:**
（待补充：注册数、活跃开发者数、API 调用量、收入等）

---

*此文档为其他营销 skills 的参考基础。更新时请同步修改。*
