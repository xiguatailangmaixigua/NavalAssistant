# Product Marketing Context

*Last updated: 2026-03-03*

## Product Overview

**One-liner:** 全球首款自托管 AI Agent 迷你电脑，通过手机即时通讯工具随时控制

**What it does:** Moltybox 是一台 7×24 小时运行在桌面的 AI Agent 设备，用户可以通过 Telegram/WhatsApp/Signal 等即时通讯工具远程控制，实现工作流自动化、办公助理、内容创作等功能。它预装了 OpenClaw（系统级控制）和 LobsterAI（办公自动化）两大智能体系统。

**Product category:** AI Agent 硬件设备 / 自托管 AI 助手 / 迷你电脑

**Product type:** 硬件产品（一次性购买）+ 软件服务（按使用付费的 AI 模型调用）

**Business model:**
- 硬件销售：¥699（预售价）/ ¥999（正式价）
- AI 模型调用：按实际使用付费（通过 AGCloud 或用户自己的 API 密钥）
- 免费软件更新和 2 年质保

## Target Audience

**Target companies:**
- 科技创业公司
- 数字营销机构
- 内容创作工作室
- 软件开发团队
- 个人开发者和技术爱好者

**Decision-makers:**
- 开发者（技术决策者）
- 效率提升者（个人用户）
- 商务人士（企业用户）
- 内容创作者（自由职业者）
- AI 爱好者（早期采用者）

**Primary use case:** 通过手机远程控制桌面 AI Agent，实现 7×24 小时自动化工作流

**Jobs to be done:**
- 远程执行桌面任务（不在电脑前也能控制）
- 自动化重复性工作（数据报告、邮件处理、内容发布）
- 连接多个 AI 模型（通义千问、智谱GLM、百川、DeepSeek）
- 扩展自定义技能（通过 ClawHub 社区）

**Use cases:**
- **开发者**: 代码审查自动化、CI/CD 流程管理、系统监控与告警
- **商务人士**: 文档处理、邮件管理、会议日程安排
- **内容创作者**: 社交媒体自动化、内容生成、多平台发布
- **技术爱好者**: 智能家居控制、个人数据分析、自定义 AI 工作流

## Personas

| Persona | Cares about | Challenge | Value we promise |
|---------|-------------|-----------|------------------|
| 开发者 | 自动化、可扩展性、开源生态 | 云端 AI 服务受限，无法深度定制 | 完全控制的本地 AI Agent，可扩展技能 |
| 商务人士 | 效率、易用性、稳定性 | 离开电脑就无法使用 AI 助手 | 通过手机随时随地控制桌面 AI |
| 内容创作者 | 自动化发布、多平台管理 | 手动操作耗时，无法批量处理 | 自动化内容工作流，7×24 小时运行 |
| 技术爱好者 | 可玩性、社区、创新 | 云端 AI 功能受限，无法扩展 | 开源生态，社区技能市场 |

## Problems & Pain Points

**Core problem:**
- 云端 AI 服务需要按月订阅，成本高且功能受限
- 离开电脑就无法使用 AI，无法实现真正的自动化
- 只能聊天，无法真正执行任务和控制系统
- 功能受限，无法扩展和定制

**Why alternatives fall short:**
- **云端 AI 服务（ChatGPT Plus, Claude Pro）**: 按月订阅贵，无法访问本地文件，无法执行系统命令
- **本地 AI 模型（Ollama）**: 需要高性能硬件，模型能力有限，无法远程控制
- **传统自动化工具（Zapier, n8n）**: 只能连接 API，无法控制桌面应用，学习曲线陡峭
- **智能音箱（小爱、天猫精灵）**: 只能语音控制，无法执行复杂任务，生态封闭

**What it costs them:**
- 时间：每天花费数小时处理重复性任务
- 金钱：多个 AI 订阅服务累计每月 $50-100+
- 机会：无法 7×24 小时运行，错过自动化机会

**Emotional tension:**
- 焦虑：担心错过重要任务或通知
- 挫败：AI 很强大但无法真正帮我自动化工作
- 束缚：必须坐在电脑前才能使用 AI

## Competitive Landscape

**Direct competitors:**
- **树莓派 + Home Assistant**: 需要技术能力配置，无 AI Agent 系统，学习曲线陡峭
- **Mac Mini + 自建 Agent**: 价格高（¥4000+），需要自己配置软件，维护成本高

**Secondary competitors:**
- **云端 AI 订阅服务（ChatGPT Plus, Claude Pro）**: 按月付费，无法本地部署，功能受限
- **自动化平台（Zapier, Make）**: 只能连接 API，无法控制桌面，按月订阅

**Indirect competitors:**
- **虚拟助理服务（人工）**: 成本高（每月 $500+），响应慢，隐私风险
- **不使用 AI，手动操作**: 耗时，效率低，无法扩展

**How each falls short:**
- 树莓派方案：技术门槛高，无现成 AI Agent 系统
- Mac Mini：价格是 Moltybox 的 4-5 倍
- 云端 AI：无法访问本地文件，无法执行系统命令
- Zapier：只能连接 API，无法控制桌面应用
- 人工助理：成本高，响应慢，隐私风险

## Differentiation

**Key differentiators:**
- **本地部署 + 远程控制**: Agent 运行在你的设备上，通过手机即时通讯工具控制
- **双智能体系统**: OpenClaw（系统级控制）+ LobsterAI（办公自动化）
- **开源生态**: 基于开源构建，社区技能市场（ClawHub）
- **即买即用**: 预装系统，5 分钟上手，无需技术背景
- **超值价格**: ¥699 预售价，一次性购买，无月费

**How we do it differently:**
- 硬件 + 软件一体化解决方案
- 通过 Telegram/WhatsApp 等主流通讯工具控制（无需专用 App）
- 支持多个 AI 模型（通义千问、智谱GLM、百川、DeepSeek）
- 社区驱动的技能市场

**Why that's better:**
- 降低技术门槛：普通用户也能拥有 AI Agent
- 降低成本：一次性购买，无月费订阅
- 提高灵活性：开源生态，可扩展技能
- 保护隐私：数据在本地处理

**Why customers choose us:**
- "终于有一个不需要订阅的 AI 助手了"
- "可以通过手机控制，不用一直坐在电脑前"
- "开源生态让我可以自定义任何功能"
- "价格只有 Mac Mini 的 1/5"

## Objections

| Objection | Response |
|-----------|----------|
| "我可以用树莓派自己搭建" | 是的，但需要花费数十小时配置和调试。Moltybox 开箱即用，5 分钟上手，预装了 OpenClaw 和 LobsterAI，还有社区技能市场。你的时间更值钱。 |
| "AI 模型调用还要额外付费？" | 硬件是一次性购买，AI 模型按实际使用付费（就像电费一样）。你可以使用 AGCloud 或自己的 API 密钥，完全透明。大多数用户每月花费不到 ¥50。 |
| "性能够用吗？" | Moltybox 不是用来运行本地大模型的，而是通过 API 调用云端模型（如通义千问、智谱GLM）。Intel Core i5 + 4GB 内存足够运行 Agent 系统和自动化任务。 |
| "只支持 Telegram 吗？" | 支持 Telegram、WhatsApp、Signal 等主流即时通讯工具，未来会支持更多平台。 |
| "如果设备坏了怎么办？" | 提供 2 年质保，软件是开源的，可以迁移到其他设备。 |

**Anti-persona:**
- 需要运行本地大模型的用户（需要高性能 GPU）
- 不愿意为 AI 模型调用付费的用户
- 完全不懂技术，连 Telegram 都不会用的用户
- 需要企业级 SLA 和技术支持的大型企业

## Switching Dynamics

**Push (推力 - 驱使他们离开现状):**
- 云端 AI 订阅费用累积太高（每月 $50-100+）
- 无法在离开电脑时使用 AI
- 云端 AI 无法访问本地文件和执行系统命令
- 自动化工具（Zapier）学习曲线陡峭且按月收费

**Pull (拉力 - 吸引他们选择我们):**
- 一次性购买，无月费订阅
- 通过手机随时随地控制
- 开源生态，可扩展技能
- 即买即用，5 分钟上手

**Habit (习惯 - 阻止他们切换):**
- 已经习惯了云端 AI 的使用方式
- 担心迁移数据和工作流的成本
- 对硬件设备的维护有顾虑

**Anxiety (焦虑 - 对切换的担忧):**
- "设备会不会很难配置？"
- "AI 模型调用会不会很贵？"
- "如果设备坏了怎么办？"
- "社区技能够不够用？"

## Customer Language

**How they describe the problem:**
- "我想要一个不用订阅的 AI 助手"
- "离开电脑就用不了 AI 了"
- "ChatGPT 不能帮我自动化工作"
- "Zapier 太复杂了，学不会"
- "每个月的 AI 订阅费太贵了"
- "我想要一个能 7×24 小时运行的 AI"

**How they describe us:**
- "终于有一个不需要订阅的 AI 了"
- "可以通过手机控制的桌面 AI"
- "开箱即用的 AI Agent 设备"
- "开源的 AI 助手硬件"
- "性价比超高的 AI 设备"

**Words to use:**
- 本地部署、远程控制、自动化、开源、社区
- 即买即用、一次性购买、无月费
- Telegram、WhatsApp、Signal
- OpenClaw、LobsterAI、ClawHub
- 7×24 小时、触手可及

**Words to avoid:**
- 订阅、月费、云端（强调本地）
- 复杂、技术门槛、配置
- 企业级、专业版（我们面向个人用户）

**Glossary:**
| Term | Meaning |
|------|---------|
| OpenClaw | 系统级 AI Agent 框架，支持远程控制和技能扩展 |
| LobsterAI | 办公自动化 AI 助手，专注于文档、邮件、数据处理 |
| ClawHub | 社区技能市场，用户可以一键安装社区开发的技能 |
| AI Agent | 能够自主执行任务的 AI 系统，不只是聊天 |
| 自托管 | Self-hosted，数据和 Agent 运行在用户自己的设备上 |

## Brand Voice

**Tone:** 友好、专业、技术感、亲切

**Style:** 直接、清晰、避免过度营销话术、强调实用价值

**Personality:**
- 技术友好（tech-friendly）
- 务实（pragmatic）
- 创新（innovative）
- 开放（open）
- 高性价比（value-driven）

## Proof Points

**Metrics:**
- ¥699 预售价（立省 ¥300）
- 5 分钟上手
- 支持 4+ 主流 AI 模型
- 2 年质保
- 7×24 小时运行

**Customers:**
- 目标：开发者、效率提升者、内容创作者、AI 爱好者
- （暂无真实客户案例，产品刚上市）

**Testimonials:**
- （待收集用户反馈）

**Value themes:**
| Theme | Proof |
|-------|-------|
| 性价比 | ¥699 预售价，一次性购买，无月费 |
| 易用性 | 5 分钟上手，预装系统，通过手机控制 |
| 灵活性 | 开源生态，社区技能市场，支持多个 AI 模型 |
| 隐私 | 本地部署，数据在自己设备上 |

## Goals

**Business goal:** 在预售期销售 1000 台 Moltybox，建立早期用户社区

**Conversion action:**
- 主要：访问官网 www.moltybox.ai 并完成预订
- 次要：加入社区、关注社交媒体、订阅邮件列表

**Current metrics:**
- 预售价：¥699（限时优惠）
- 正式价：¥999
- 目标：预售期销售 1000 台
- （其他指标待补充）

