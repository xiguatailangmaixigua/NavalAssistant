# OpenClaw 竞品调研 — 快速概览

> 调研时间：2026-02-25 | 目的：竞品分析 + 产品思路借鉴

---

## 一、产品形态拆解

### 1.1 一句话定位

OpenClaw 是一个开源、自托管的 AI 个人助手 Agent 平台，核心主张是 **"The AI that actually does things"** —— 不只是聊天，而是真正帮你执行任务。

### 1.2 核心功能模块

| 模块 | 说明 |
|------|------|
| **多渠道收件箱** | WhatsApp、Telegram、Slack、Discord、Google Chat、Signal、iMessage、Microsoft Teams、Matrix、WebChat 等 10+ 渠道统一接入 |
| **Skills 系统** | 类似插件/技能市场，社区已有 3000+ Skills，用户可自定义扩展 Agent 能力 |
| **多 Agent 路由** | 不同渠道/账号/联系人可路由到隔离的 Agent 实例，每个 Agent 有独立 workspace 和 session |
| **本地优先网关** | 单一控制面管理 sessions、channels、tools、events |
| **媒体支持** | 收发图片、音频、文档 |
| **Web 控制台** | 浏览器 Dashboard，管理聊天、配置、会话、节点 |
| **记忆系统** | 持久化记忆，跨会话保持上下文 |

### 1.3 部署方式

- **自托管为主**：Docker 部署，支持任意 OS/平台
- 无官方 Cloud 托管版本（截至目前）
- 第三方托管商已出现（xCloud 等列出了 7 家 OpenClaw 托管服务商）
- 用户实际 API 成本：约 $47/周 ~ $1000/月不等，取决于使用强度和模型选择

### 1.4 技术架构特点

- Agentic Loop 架构：循环执行 → 工具调用 → 上下文注入 → 持久记忆
- 支持多种 LLM 后端（OpenAI、Anthropic、本地模型等）
- Skills 本质是结构化的 prompt + 工具定义，社区可贡献
- 开源代码，用户可深度定制

### 1.5 与同类产品的关键差异

| 维度 | OpenClaw | n8n | Dify | AutoGPT |
|------|----------|-----|------|---------|
| 定位 | 个人 AI 助手 Agent | 工作流自动化 | LLM 应用开发平台 | 自主 AI Agent |
| 核心交互 | 多渠道消息对话 | 可视化工作流编排 | 可视化 Prompt 编排 | 命令行/Web UI |
| 部署 | 自托管 | 自托管/Cloud | 自托管/Cloud | 自托管 |
| 生态 | Skills 社区 3000+ | 集成节点 400+ | 工具/模板市场 | 插件生态 |
| 用户画像 | 个人用户/开发者 | 运营/开发者 | 企业/开发者 | 技术极客 |
| 独特点 | **消息渠道统一 + 个人助手** | 工作流编排成熟 | 企业级 RAG | 全自主执行 |

**核心差异**：OpenClaw 的独特之处在于它是"消息驱动"的 Agent —— 你在任何聊天工具里跟它对话，它就帮你干活。这跟 n8n/Dify 的"工作流编排"思路完全不同，更接近一个真正的"数字员工"。

---

## 二、商业模式分析

### 2.1 当前商业模式：纯开源，无直接变现

OpenClaw 本身**没有商业化收入**。关键事实：

- **无 Cloud 版本**：不提供官方托管服务
- **无付费订阅**：完全免费开源
- **无 Skills 市场抽成**：社区 Skills 免费共享
- **无企业版**：没有 Enterprise 付费层

### 2.2 创始人选择：拒绝数十亿美元，加入 OpenAI

这是理解 OpenClaw 商业路径的关键事件线：

1. **2025 年底**：OpenClaw（当时叫 Moltbot/Clawdbot）因开源 + Moltbook 项目病毒式传播而爆火
2. **60 天内达到 179K GitHub Stars**，成为增长最快的开源仓库之一（目前 100K+）
3. **Meta 出价收购**，被创始人 Peter Steinberger 拒绝
4. **多家机构提供数十亿美元级融资**，Steinberger 公开表示"对数十亿美元融资不感兴趣"
5. **2026-02-14**：Steinberger 宣布加入 OpenAI，负责"下一代个人 Agent"
6. **OpenClaw 转为独立基金会运营**，保持开源，OpenAI 提供支持

### 2.3 实际的"商业生态"

虽然 OpenClaw 本身不赚钱，但围绕它已形成生态：

| 生态角色 | 变现方式 |
|----------|----------|
| 第三方托管商 | 提供一键部署 OpenClaw 的付费托管服务 |
| Skills 开发者 | 通过 YouTube 教程、课程、咨询变现（非平台内变现） |
| 自动化服务商 | 用 OpenClaw 搭建自动化方案，向客户收费 |
| 内容创作者 | OpenClaw 教程/评测内容获取流量 |

### 2.4 商业模式评估

| 维度 | 判断 |
|------|------|
| 直接收入 | ❌ 无 |
| 用户规模 | ✅ 极大（179K+ stars，18000+ 暴露实例被扫描到） |
| 生态粘性 | ✅ Skills 生态 + 多渠道接入形成壁垒 |
| 变现潜力 | ⚠️ 已转基金会，短期无商业化计划 |
| 战略价值 | ✅ 被 OpenAI 收编，成为其 Agent 战略的一部分 |

---

## 三、产品概览

### 3.1 发展时间线

| 时间 | 事件 |
|------|------|
| 早期 | Peter Steinberger 以个人项目启动，最初叫 **Moltbot** |
| 中期 | 更名为 **Clawdbot** |
| 2025 年底 | 更名为 **OpenClaw**，因 Moltbook 项目病毒式传播而爆火 |
| 60 天内 | GitHub Stars 从 0 飙升至 179K+ |
| 2026-02-13 | Steinberger 公开拒绝数十亿美元融资 |
| 2026-02-14 | 宣布加入 OpenAI |
| 2026-02-15 | Sam Altman 官宣，OpenClaw 转为独立基金会 + OpenAI 支持 |

### 3.2 创始人

**Peter Steinberger** — 独立开发者，一人撑起整个项目。选择 OpenAI 而非 Meta 的原因是"能接触到最新的技术（latest toys）来实现他的愿景"。

### 3.3 社区规模

- GitHub Stars：179K+（60 天内达成，史上增长最快之一）
- 社区 Skills：3000+
- 暴露实例：18000+（安全研究者扫描发现）
- 已知安全问题：CVE-2026-25253、341 个恶意 Skills 被发现

---

## 四、对我们的借鉴点（待讨论）

1. **"消息驱动 Agent"是一个被验证的产品形态** — 用户不需要学新工具，在现有聊天工具里就能用
2. **Skills 生态是增长飞轮** — 3000+ 社区 Skills 是 OpenClaw 爆发的关键推手
3. **自托管 + 开源 = 信任** — 隐私敏感用户的刚需，但也带来安全风险
4. **一人项目也能做到 179K stars** — 产品力 > 团队规模
5. **开源项目的"退出路径"** — 不走融资/IPO，而是被大厂收编 + 基金会化，是一种值得关注的模式
6. **无直接商业化但有巨大战略价值** — OpenClaw 的价值不在收入，在于用户心智和生态位

---

*Sources:*
- [GitHub - openclaw/openclaw](https://github.com/openclaw/openclaw)
- [OpenClaw - Wikipedia](https://en.wikipedia.org/wiki/OpenClaw)
- [Forbes: OpenAI Hires OpenClaw Creator](https://www.forbes.com/sites/ronschmelzer/2026/02/16/openai-hires-openclaw-creator-peter-steinberger-and-sets-up-foundation/)
- [Fortune: Who is Peter Steinberger](https://fortune.com/2026/02/19/openclaw-who-is-peter-steinberger-openai-sam-altman-anthropic-moltbook/)
- [CNBC: Steinberger joining OpenAI](https://www.cnbc.com/2026/02/15/openclaw-creator-peter-steinberger-joining-openai-altman-says.html)
- [LinkedIn: OpenClaw 179K Stars](https://www.linkedin.com/posts/mintlify_openclaw-is-now-the-fastest-growing-repository-activity-7427454603664896000-kja8)
- [PANews: OpenClaw 深度调研](https://www.panewslab.com/zh/articles/019c8e8a-367c-7499-8944-903b475a5673)
- [Times of India: Why Steinberger chose OpenAI over Meta](https://timesofindia.indiatimes.com/technology/tech-news/openclaws-peter-steinberger-on-why-he-rejected-mark-zuckerbergs-job-offer-and-took-sam-altmans-with-relatively-less-money-says-/articleshow/128563703.cms)
- [Reddit: OpenClaw vs n8n](https://www.reddit.com/r/n8n/comments/1r5gsim/how_does_n8n_differ_from_openclaw_in_realworld_use/)
- [SourceForge: AutoGPT vs OpenClaw](https://sourceforge.net/software/compare/AutoGPT-vs-OpenClaw/)
