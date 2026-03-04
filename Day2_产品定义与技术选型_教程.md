# Day 2：产品定义与技术选型 - 详细教程

## 📋 今日目标概览

今天你将扮演**产品经理 + 工程师**的双重角色，完成以下核心任务：
1. 撰写 PRD（产品需求文档），定义 MVP 范围
2. 确定技术栈（前端、后端、数据库、部署）
3. 设计系统架构和数据库 Schema
4. 定义 API 接口文档

**预计用时**：6 小时
**产出文件**：4 个文档
**OpenClaw Agent 使用**：2 个

---

## 🎯 为什么这一天很重要？

在开始写代码之前，你必须搞清楚：
- **明确做什么**：PRD 是开发的指南针，避免走偏方向
- **选对技术栈**：技术选型决定开发效率和未来扩展性
- **设计好架构**：好的架构能让后面 Day 3-4 的开发事半功倍

---

## 📦 准备工作

### 1. 创建工作目录

```bash
cd /Users/zhouqingyi/repos/Intel_Briefing/clawhub_project
mkdir -p day2_product_design
cd day2_product_design
```

### 2. 准备昨天的产出

确保你有 Day 1 的三个文档：
- `day1_research/竞品分析报告.md`
- `day1_research/市场定位文档.md`
- `day1_research/定价策略文档.md`

```bash
# 检查文件是否存在
ls ../day1_research/
```

### 3. 安装绘图工具（可选，用于架构图）

```bash
# Mermaid CLI，用于生成架构图
npm install -g @mermaid-js/mermaid-cli

# 验证安装
mmdc --version
```

### 4. 检查 OpenClaw 是否可用

```bash
python -c "from openclaw import Agent; print('OpenClaw ready!')"
```

---

## 📝 任务 1：撰写 PRD（2.5小时）

### 目标
撰写一份 3000 字以上的 PRD，明确 ClawHub 的 MVP 功能范围和优先级。

### 步骤 1.1：使用 OpenClaw Agent 生成 PRD 初稿（30分钟）

**创建 PRD 生成 Agent**：

```python
# prd_generator_agent.py

from openclaw import Agent, Task, Crew

prd_agent = Agent(
    name="Product Manager AI",
    role="Senior Product Manager",
    goal="基于市场调研撰写清晰、可执行的 PRD",
    backstory="""
    你是一位经验丰富的产品经理，擅长将市场洞察转化为产品需求。
    你的 PRD 总是结构清晰、优先级明确、可执行性强。
    你会参考用户画像和竞品分析来定义功能。
    """,
    tools=[
        "file_reader",       # 读取昨天的调研文档
        "markdown_writer",   # 生成 Markdown 报告
        "template_filler"    # 填充 PRD 模板
    ],
    verbose=True
)

task = Task(
    description="""
    基于以下调研文档，为 ClawHub 撰写 PRD：

    输入文件：
    - ../day1_research/竞品分析报告.md
    - ../day1_research/市场定位文档.md
    - ../day1_research/定价策略文档.md

    PRD 必须包含：
    1. 产品概述（一句话描述、目标用户、核心价值）
    2. 功能列表（至少 15 个功能点）
    3. MVP 范围（5-8 个核心功能，标注优先级 P0/P1/P2）
    4. 用户故事（至少 10 个 User Story）
    5. 用户流程图（注册→创建 Agent→查看结果）
    6. 非功能需求（性能、安全、可扩展性）
    7. 成功指标（KPI）
    8. 里程碑规划（7天内的排期）

    格式要求：Markdown，中文，3000字以上
    """,
    agent=prd_agent,
    expected_output="一份完整的 PRD 文档"
)

crew = Crew(agents=[prd_agent], tasks=[task], verbose=True)
result = crew.kickoff()

with open("ClawHub_PRD.md", "w", encoding="utf-8") as f:
    f.write(result)

print("✅ PRD 已生成：ClawHub_PRD.md")
```

**运行 Agent**：

```bash
python prd_generator_agent.py
```

**预计运行时间**：10-15 分钟

### 步骤 1.2：人工审核和完善 PRD（1小时）

Agent 生成的 PRD 是初稿，你需要逐节审核。以下是 PRD 的标准模板，把 Agent 生成的内容填入，并补充遗漏的部分：

**创建文件 `ClawHub_PRD.md`**（如果 Agent 生成的格式不理想，用这个模板重写）：

```markdown
# ClawHub 产品需求文档（PRD）

## 1. 产品概述

### 1.1 一句话描述
ClawHub 是一个为独立开发者和小团队打造的 SEO 自动化 Agent 平台，
提供开箱即用的 Agent 模板和云端/本地灵活部署。

### 1.2 产品愿景
让每个人都能用 AI Agent 实现 SEO 自动化，
不需要技术背景，不需要高额预算。

### 1.3 目标用户
- **主要用户**：独立开发者、Indie Hacker（占比 60%）
- **次要用户**：小型内容团队（占比 30%）
- **长尾用户**：OpenClaw Box 硬件用户（占比 10%）

### 1.4 核心价值
1. 专注 SEO 场景，开箱即用
2. 云端 + 本地灵活部署
3. 价格友好（Free 版即可使用）

---

## 2. 功能列表

### 2.1 完整功能清单

| 编号 | 功能 | 描述 | 优先级 | MVP |
|------|------|------|--------|-----|
| F01 | 用户注册/登录 | 邮箱 + Google OAuth | P0 | ✅ |
| F02 | Agent 模板市场 | 浏览和使用预配置的 Agent | P0 | ✅ |
| F03 | SEO 关键词研究 | 输入关键词，返回搜索量、难度、建议 | P0 | ✅ |
| F04 | 竞品 SEO 分析 | 输入竞品 URL，分析其 SEO 策略 | P0 | ✅ |
| F05 | 排名追踪 | 监控关键词在 Google 的排名变化 | P0 | ✅ |
| F06 | 内容优化建议 | 基于 SEO 数据给出内容改进建议 | P1 | ✅ |
| F07 | 自动化报告 | 定期生成 SEO 报告（邮件/Slack） | P1 | ✅ |
| F08 | 数据可视化仪表盘 | 图表展示 SEO 数据趋势 | P1 | ✅ |
| F09 | 反向链接监控 | 监控网站的反向链接变化 | P1 | ❌ |
| F10 | 多项目管理 | 同时管理多个网站的 SEO | P1 | ❌ |
| F11 | 团队协作 | 邀请团队成员共同使用 | P2 | ❌ |
| F12 | API 开放接口 | 提供 REST API 供开发者集成 | P2 | ❌ |
| F13 | Webhook 通知 | 关键事件触发 Webhook | P2 | ❌ |
| F14 | 自定义 Agent | 用户创建自定义 Agent 逻辑 | P2 | ❌ |
| F15 | OpenClaw Box 部署 | 支持本地部署到 Box 硬件 | P2 | ❌ |

### 2.2 MVP 范围（Day 3-4 开发）

MVP 包含 8 个核心功能：F01-F08

**为什么选这 8 个**：
- F01-F02：用户必须能注册和找到 Agent
- F03-F05：SEO Agent 的三个核心能力
- F06-F07：让用户持续获得价值
- F08：让数据可视化，提升体验

---

## 3. 用户故事

### 3.1 注册和上手

**US-01**: 作为一个独立开发者，我希望能用 Google 账号快速注册，
这样不需要记住另一个密码。

**US-02**: 作为新用户，我希望看到一个 Agent 模板市场，
这样我能快速找到适合我的 Agent。

**US-03**: 作为新用户，我希望有一个"快速开始"引导，
这样我能在 5 分钟内跑起来第一个 Agent。

### 3.2 核心使用

**US-04**: 作为一个博客作者，我希望输入一个关键词就能获得完整的 SEO 分析，
包括搜索量、竞争难度、相关长尾词。

**US-05**: 作为一个 Indie Hacker，我希望输入竞品的 URL，
自动分析他们的 SEO 策略（关键词、排名、内容结构）。

**US-06**: 作为一个内容团队负责人，我希望每天自动检查我的关键词排名，
并在排名下降时收到通知。

**US-07**: 作为一个 SEO 新手，我希望系统能告诉我文章哪里需要优化，
而不是只给我原始数据。

### 3.3 进阶使用

**US-08**: 作为一个 Pro 用户，我希望每周收到一份 SEO 周报，
自动发送到我的邮箱和 Slack。

**US-09**: 作为一个管理多个网站的用户，我希望在一个仪表盘看到所有网站的 SEO 数据。

**US-10**: 作为一个开发者，我希望通过 API 调用 ClawHub 的能力，
集成到我自己的产品中。

---

## 4. 用户流程

### 4.1 主要流程：新用户首次使用

```
访问首页 → 点击"免费开始" → Google OAuth 登录
→ 进入 Agent 模板市场 → 选择"SEO 关键词研究"
→ 输入目标关键词 → Agent 开始运行（30秒）
→ 查看结果报告 → 保存到仪表盘
```

### 4.2 日常流程：老用户使用

```
登录 → 查看仪表盘（数据概览）
→ 查看排名变化通知 → 运行竞品分析
→ 查看优化建议 → 导出报告
```

---

## 5. 非功能需求

### 5.1 性能
- 页面加载时间 < 2 秒
- Agent 运行时间 < 60 秒
- API 响应时间 < 500ms

### 5.2 安全
- HTTPS 全站加密
- 用户密码 bcrypt 加密
- API Key 独立管理
- 数据传输加密

### 5.3 可扩展性
- 支持 1000+ 并发用户
- 数据库支持水平扩展
- Agent 任务队列异步处理

---

## 6. 成功指标（KPI）

| 指标 | Day 7 目标 | 30天目标 |
|------|-----------|---------|
| 注册用户 | 100 | 500 |
| 日活用户 | 20 | 100 |
| Agent 运行次数 | 500 | 5000 |
| Pro 付费用户 | 5 | 30 |
| MRR | $145 | $870 |
| NPS | > 30 | > 40 |

---

## 7. 里程碑规划

| 里程碑 | 日期 | 内容 |
|--------|------|------|
| PRD 完成 | Day 2 | 本文档 |
| 项目搭建 | Day 3 上午 | 前后端项目初始化 |
| 核心功能 v1 | Day 3 下午 | SEO Agent 3个核心模块 |
| 核心功能 v2 | Day 4 上午 | 完善 + 数据可视化 |
| 落地页上线 | Day 4 下午 | 产品官网 |
| 冷启动准备 | Day 5 | 内容素材 + 渠道准备 |
| 正式发布 | Day 6 | Product Hunt + 全渠道推广 |
| 数据复盘 | Day 7 | 分析数据 + 撰写报告 |
```

### 步骤 1.3：功能优先级排序（30分钟）

使用 **MoSCoW 方法**给每个功能打标签：

```markdown
## 功能优先级矩阵

### Must-have（必须有，没有就不能用）
- [ ] 用户注册/登录（F01）
- [ ] Agent 模板市场（F02）
- [ ] SEO 关键词研究（F03）
- [ ] 竞品 SEO 分析（F04）
- [ ] 排名追踪（F05）

### Should-have（应该有，提升用户体验）
- [ ] 内容优化建议（F06）
- [ ] 自动化报告（F07）
- [ ] 数据可视化仪表盘（F08）

### Could-have（可以有，时间够就做）
- [ ] 反向链接监控（F09）
- [ ] 多项目管理（F10）
- [ ] 团队协作（F11）

### Won't-have（本次不做，未来再说）
- [ ] API 开放接口（F12）
- [ ] Webhook 通知（F13）
- [ ] 自定义 Agent（F14）
- [ ] OpenClaw Box 部署（F15）
```

**决策逻辑**：

```
每个功能问自己三个问题：
1. 没有它，用户能用吗？ → 不能 = Must-have
2. 有了它，用户会更爽吗？ → 会 = Should-have
3. 7天内能做完吗？ → 能 = MVP 范围内
```

### 步骤 1.4：绘制用户流程图（30分钟）

用 Mermaid 语法绘制用户流程图，保存为 `用户流程图.mmd`：

```mermaid
graph TD
    A[用户访问首页] --> B{已注册?}
    B -->|否| C[点击"免费开始"]
    C --> D[Google OAuth 登录]
    D --> E[创建账号]
    B -->|是| F[登录]
    E --> G[进入 Agent 模板市场]
    F --> G
    G --> H[选择 SEO Agent 模板]
    H --> I[输入目标关键词/URL]
    I --> J[Agent 开始运行]
    J --> K{运行成功?}
    K -->|是| L[查看分析结果]
    K -->|否| M[显示错误信息]
    M --> I
    L --> N[保存到仪表盘]
    N --> O[查看历史数据]
    O --> P{需要更多功能?}
    P -->|是| Q[升级 Pro 版]
    P -->|否| R[继续使用 Free 版]
```

**生成图片**（如果安装了 mermaid-cli）：

```bash
mmdc -i 用户流程图.mmd -o 用户流程图.png
```

### ✅ 任务 1 检查清单

- [ ] PRD 包含产品概述
- [ ] 功能列表至少 15 项
- [ ] MVP 范围包含 5-8 个核心功能
- [ ] 至少 10 个用户故事
- [ ] 用户流程图已绘制
- [ ] 非功能需求已定义
- [ ] 成功指标已设定
- [ ] 保存了文件：`ClawHub_PRD.md`

---

## 🔧 任务 2：技术选型（1.5小时）

### 目标
确定前端、后端、数据库、部署的技术栈，给出选择理由。

### 步骤 2.1：使用 OpenClaw Agent 进行技术评估（30分钟）

**创建技术选型 Agent**：

```python
# tech_advisor_agent.py

from openclaw import Agent, Task, Crew

tech_agent = Agent(
    name="Tech Stack Advisor",
    role="Senior Software Architect",
    goal="评估技术栈方案，给出最适合 7 天 MVP 开发的选型建议",
    backstory="""
    你是一位全栈架构师，有 10 年经验。
    你擅长为早期创业项目选择技术栈，
    平衡开发速度、扩展性和团队熟悉度。
    你总是给出明确的选择和理由。
    """,
    tools=[
        "web_scraper",
        "serper_search",
        "markdown_writer"
    ],
    verbose=True
)

task = Task(
    description="""
    为 ClawHub（SEO Agent 平台）选择技术栈。

    约束条件：
    - 1 个开发者，7 天完成 MVP
    - 需要前端（落地页 + 仪表盘）
    - 需要后端（API + Agent 运行时）
    - 需要数据库（用户数据 + SEO 数据）
    - 需要部署方案（快速上线，低成本）

    对比以下技术方案：

    前端：
    A) Next.js + Tailwind CSS
    B) Vue.js + Vuetify
    C) SvelteKit + Skeleton UI

    后端：
    A) FastAPI (Python)
    B) Express.js (Node.js)
    C) Gin (Go)

    数据库：
    A) PostgreSQL
    B) MongoDB
    C) Supabase (PostgreSQL + Auth + Storage)

    部署：
    A) Vercel + Railway
    B) Netlify + Render
    C) AWS Amplify

    对每个选项评估：
    1. 开发速度（5分制）
    2. 学习成本（5分制）
    3. 扩展性（5分制）
    4. 社区支持（5分制）
    5. 成本（5分制）

    给出最终推荐方案和理由。
    """,
    agent=tech_agent,
    expected_output="技术选型对比报告，包含最终推荐"
)

crew = Crew(agents=[tech_agent], tasks=[task], verbose=True)
result = crew.kickoff()

with open("技术选型报告.md", "w", encoding="utf-8") as f:
    f.write(result)

print("✅ 技术选型报告已生成：技术选型报告.md")
```

**运行**：
```bash
python tech_advisor_agent.py
```

### 步骤 2.2：确定最终技术栈（30分钟）

基于 Agent 的分析和你自己的经验，确定最终技术栈。

**推荐方案（适合 7 天 MVP）**：

```markdown
## 技术选型文档

### 最终技术栈

| 层级 | 技术 | 理由 |
|------|------|------|
| **前端框架** | Next.js 14 (App Router) | SSR + SSG、React 生态丰富、Vercel 无缝部署 |
| **CSS 框架** | Tailwind CSS + shadcn/ui | 快速开发、组件库丰富、样式统一 |
| **后端框架** | FastAPI (Python) | 原生 async、自动 API 文档、Python 生态好 |
| **数据库** | Supabase (PostgreSQL) | 内置 Auth + Storage + Realtime、免费额度高 |
| **ORM** | SQLAlchemy + Alembic | Python 标准 ORM、迁移管理完善 |
| **任务队列** | Celery + Redis | Agent 异步运行、任务调度 |
| **Agent 框架** | OpenClaw SDK | 核心 Agent 能力、本地/云端统一 |
| **部署-前端** | Vercel | 免费、自动部署、CDN 全球加速 |
| **部署-后端** | Railway | 简单、支持 Docker、$5/月 |
| **监控** | PostHog | 事件追踪、用户分析、免费版够用 |
| **邮件** | Resend | 开发者友好、免费额度 3000 封/月 |
```

### 步骤 2.3：安装开发环境（30分钟）

**前端环境**：

```bash
# 1. 确保 Node.js >= 18
node --version  # 应该输出 v18.x 或 v20.x

# 如果版本太低，用 nvm 安装
nvm install 20
nvm use 20

# 2. 创建 Next.js 项目（在 Day 3 正式搭建，今天先测试）
npx create-next-app@latest clawhub-test --typescript --tailwind --app --src-dir
cd clawhub-test
npm run dev  # 确认能运行

# 测试完删除
cd ..
rm -rf clawhub-test
```

**后端环境**：

```bash
# 1. 确保 Python >= 3.10
python --version  # 应该输出 3.10+

# 2. 创建虚拟环境
python -m venv clawhub-venv
source clawhub-venv/bin/activate  # macOS/Linux
# clawhub-venv\Scripts\activate   # Windows

# 3. 安装核心依赖
pip install fastapi uvicorn sqlalchemy alembic
pip install celery redis
pip install openclaw
pip install httpx beautifulsoup4  # 网页抓取
pip install python-jose[cryptography]  # JWT 认证

# 4. 测试 FastAPI
python -c "
from fastapi import FastAPI
app = FastAPI()

@app.get('/')
def read_root():
    return {'message': 'ClawHub API ready!'}

print('FastAPI 安装成功！')
"
```

**数据库环境**：

```bash
# 1. 注册 Supabase（https://supabase.com）
# 2. 创建新项目，记录以下信息：
#    - Project URL: https://xxx.supabase.co
#    - API Key (anon): eyJxxx...
#    - Database Password: 你设置的密码
#    - Connection String: postgresql://postgres:密码@db.xxx.supabase.co:5432/postgres

# 3. 安装 Supabase Python SDK
pip install supabase

# 4. 测试连接
python -c "
from supabase import create_client
import os

# 替换为你的 Supabase 信息
url = 'https://xxx.supabase.co'
key = 'your-anon-key'

# supabase = create_client(url, key)
# print('Supabase 连接成功！')
print('请先在 Supabase 创建项目，然后替换 url 和 key')
"
```

**创建 `.env` 文件**（记录所有配置）：

```bash
# .env（不要提交到 Git！）

# Supabase
SUPABASE_URL=https://xxx.supabase.co
SUPABASE_ANON_KEY=eyJxxx
SUPABASE_SERVICE_KEY=eyJxxx
DATABASE_URL=postgresql://postgres:密码@db.xxx.supabase.co:5432/postgres

# OpenClaw
OPENCLAW_API_KEY=your-openclaw-api-key

# Redis（本地开发用）
REDIS_URL=redis://localhost:6379

# 应用配置
APP_ENV=development
APP_SECRET_KEY=your-random-secret-key
```

### ✅ 任务 2 检查清单

- [ ] 前端技术栈已确定
- [ ] 后端技术栈已确定
- [ ] 数据库方案已确定
- [ ] 部署方案已确定
- [ ] 开发环境已安装和测试
- [ ] `.env` 文件已创建
- [ ] 保存了文件：`技术选型报告.md`

---

## 🏗 任务 3：架构设计（1.5小时）

### 目标
设计系统架构图、数据库 Schema、API 接口文档。

### 步骤 3.1：系统架构设计（30分钟）

**创建文件 `系统架构设计.md`**：

```markdown
# ClawHub 系统架构设计

## 整体架构图

```mermaid
graph TB
    subgraph "前端 (Vercel)"
        A[Next.js 落地页] --> B[用户仪表盘]
        B --> C[Agent 模板市场]
        B --> D[数据可视化]
    end

    subgraph "后端 (Railway)"
        E[FastAPI 网关] --> F[认证服务]
        E --> G[Agent 管理服务]
        E --> H[SEO 数据服务]
        G --> I[Celery Worker]
        I --> J[OpenClaw SDK]
    end

    subgraph "数据层 (Supabase)"
        K[(PostgreSQL)]
        L[Auth 认证]
        M[Storage 存储]
    end

    subgraph "外部服务"
        N[Google Search API]
        O[SerpAPI]
        P[OpenAI API]
    end

    A --> E
    B --> E
    F --> L
    G --> K
    H --> K
    I --> N
    I --> O
    I --> P
    H --> M
```

## 模块说明

### 前端模块
| 模块 | 功能 | 路由 |
|------|------|------|
| 落地页 | 产品介绍、定价、注册 | `/`, `/pricing`, `/signup` |
| 仪表盘 | 数据概览、通知中心 | `/dashboard` |
| Agent 市场 | 浏览、搜索、使用 Agent | `/marketplace` |
| Agent 详情 | 运行 Agent、查看结果 | `/agent/[id]` |
| 设置 | 账户设置、API Key | `/settings` |

### 后端模块
| 模块 | 功能 | 端口 |
|------|------|------|
| FastAPI 网关 | 路由分发、请求验证 | 8000 |
| 认证服务 | 注册、登录、JWT | - |
| Agent 管理 | CRUD、启动、停止 | - |
| SEO 数据 | 数据存储、查询、分析 | - |
| Celery Worker | 异步 Agent 任务执行 | - |

### 数据流
```
用户操作 → Next.js 前端 → FastAPI 后端 → Celery 任务队列
→ OpenClaw Agent 运行 → 结果写入 PostgreSQL
→ 前端轮询/WebSocket 获取结果 → 展示给用户
```
```

### 步骤 3.2：数据库 Schema 设计（30分钟）

```markdown
## 数据库 Schema

### 表结构

#### 1. users（用户表）
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(100),
    avatar_url TEXT,
    plan VARCHAR(20) DEFAULT 'free',  -- free, pro, box
    google_id VARCHAR(255),
    api_key VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 索引
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_plan ON users(plan);
```

#### 2. agents（Agent 模板表）
```sql
CREATE TABLE agents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    category VARCHAR(50),       -- seo, content, monitoring
    config JSONB,               -- Agent 配置（tools, prompts 等）
    icon_url TEXT,
    is_public BOOLEAN DEFAULT true,
    creator_id UUID REFERENCES users(id),
    usage_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 索引
CREATE INDEX idx_agents_category ON agents(category);
CREATE INDEX idx_agents_slug ON agents(slug);
```

#### 3. agent_runs（Agent 运行记录表）
```sql
CREATE TABLE agent_runs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) NOT NULL,
    agent_id UUID REFERENCES agents(id) NOT NULL,
    status VARCHAR(20) DEFAULT 'pending',  -- pending, running, completed, failed
    input JSONB,                -- 用户输入（关键词、URL 等）
    output JSONB,               -- Agent 输出结果
    error_message TEXT,
    duration_ms INTEGER,        -- 运行耗时（毫秒）
    tokens_used INTEGER,        -- 消耗的 token 数
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    completed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 索引
CREATE INDEX idx_runs_user ON agent_runs(user_id);
CREATE INDEX idx_runs_status ON agent_runs(status);
CREATE INDEX idx_runs_created ON agent_runs(created_at);
```

#### 4. seo_data（SEO 数据表）
```sql
CREATE TABLE seo_data (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) NOT NULL,
    run_id UUID REFERENCES agent_runs(id),
    data_type VARCHAR(50),      -- keyword, ranking, competitor, backlink
    keyword VARCHAR(255),
    url TEXT,
    data JSONB,                 -- 具体 SEO 数据
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 索引
CREATE INDEX idx_seo_user ON seo_data(user_id);
CREATE INDEX idx_seo_type ON seo_data(data_type);
CREATE INDEX idx_seo_keyword ON seo_data(keyword);
```

#### 5. projects（项目表）
```sql
CREATE TABLE projects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) NOT NULL,
    name VARCHAR(100) NOT NULL,
    domain VARCHAR(255),
    description TEXT,
    settings JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 索引
CREATE INDEX idx_projects_user ON projects(user_id);
```
```

**生成迁移文件**（在 Day 3 正式执行）：

```bash
# 安装 Alembic
pip install alembic

# 初始化 Alembic
alembic init alembic

# 编辑 alembic.ini，设置数据库连接
# sqlalchemy.url = postgresql://postgres:密码@db.xxx.supabase.co:5432/postgres

# 创建初始迁移
alembic revision --autogenerate -m "initial schema"

# 执行迁移
alembic upgrade head
```

### 步骤 3.3：API 接口设计（30分钟）

```markdown
## API 接口文档

### Base URL
- 开发环境：`http://localhost:8000/api/v1`
- 生产环境：`https://api.clawhub.com/v1`

### 认证方式
- Bearer Token（JWT）
- 在 Header 中携带：`Authorization: Bearer <token>`

---

### 1. 认证接口

#### POST /auth/register
注册新用户

**请求体**：
```json
{
    "email": "user@example.com",
    "password": "securepassword123",
    "name": "张三"
}
```

**响应**：
```json
{
    "status": "success",
    "data": {
        "user_id": "uuid-xxx",
        "email": "user@example.com",
        "token": "eyJhbGciOiJIUzI1NiIs..."
    }
}
```

#### POST /auth/login
用户登录

#### POST /auth/google
Google OAuth 登录

---

### 2. Agent 接口

#### GET /agents
获取 Agent 模板列表

**查询参数**：
- `category`：分类筛选（seo, content, monitoring）
- `page`：页码（默认 1）
- `limit`：每页数量（默认 20）

**响应**：
```json
{
    "status": "success",
    "data": {
        "agents": [
            {
                "id": "uuid-xxx",
                "name": "SEO 关键词研究",
                "slug": "seo-keyword-research",
                "description": "输入关键词，获取搜索量、难度、相关词",
                "category": "seo",
                "usage_count": 1234
            }
        ],
        "total": 10,
        "page": 1
    }
}
```

#### GET /agents/:id
获取单个 Agent 详情

#### POST /agents/:id/run
运行一个 Agent

**请求体**：
```json
{
    "input": {
        "keyword": "indie hacker tools",
        "language": "en",
        "country": "US"
    }
}
```

**响应**：
```json
{
    "status": "success",
    "data": {
        "run_id": "uuid-xxx",
        "status": "pending",
        "message": "Agent 已加入队列，预计 30 秒内完成"
    }
}
```

#### GET /agents/runs/:run_id
查询 Agent 运行结果

**响应**：
```json
{
    "status": "success",
    "data": {
        "run_id": "uuid-xxx",
        "status": "completed",
        "duration_ms": 28500,
        "output": {
            "keyword": "indie hacker tools",
            "search_volume": 2400,
            "difficulty": 35,
            "cpc": 2.50,
            "related_keywords": [
                {"keyword": "best tools for indie hackers", "volume": 880},
                {"keyword": "indie hacker tech stack", "volume": 320}
            ],
            "suggestions": [
                "建议使用长尾关键词 'best tools for indie hackers'",
                "该关键词竞争难度适中，适合新站优化"
            ]
        }
    }
}
```

---

### 3. SEO 数据接口

#### GET /seo/keywords
获取用户的关键词数据

#### GET /seo/rankings
获取关键词排名数据

#### GET /seo/competitors
获取竞品分析数据

---

### 4. 用户接口

#### GET /users/me
获取当前用户信息

#### PATCH /users/me
更新用户信息

#### GET /users/me/usage
获取用户使用量统计

---

### 5. 项目接口

#### POST /projects
创建新项目

#### GET /projects
获取用户的项目列表

#### GET /projects/:id
获取项目详情

#### DELETE /projects/:id
删除项目
```

**用 FastAPI 快速验证 API 设计**（可选）：

```python
# test_api_design.py
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import Optional
import uvicorn

app = FastAPI(title="ClawHub API", version="0.1.0")

# 数据模型
class AgentRunRequest(BaseModel):
    input: dict

class AgentRunResponse(BaseModel):
    run_id: str
    status: str
    message: str

# 测试接口
@app.get("/api/v1/agents")
def list_agents(category: Optional[str] = None, page: int = 1, limit: int = 20):
    return {
        "status": "success",
        "data": {
            "agents": [
                {
                    "id": "test-001",
                    "name": "SEO 关键词研究",
                    "slug": "seo-keyword-research",
                    "category": "seo",
                    "usage_count": 0
                }
            ],
            "total": 1,
            "page": page
        }
    }

@app.post("/api/v1/agents/{agent_id}/run")
def run_agent(agent_id: str, request: AgentRunRequest):
    return {
        "status": "success",
        "data": {
            "run_id": "run-001",
            "status": "pending",
            "message": "Agent 已加入队列"
        }
    }

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
```

**运行测试**：

```bash
python test_api_design.py

# 在另一个终端测试
curl http://localhost:8000/api/v1/agents
curl -X POST http://localhost:8000/api/v1/agents/test-001/run \
  -H "Content-Type: application/json" \
  -d '{"input": {"keyword": "test"}}'

# 查看自动生成的 API 文档
# 浏览器打开 http://localhost:8000/docs
```

### ✅ 任务 3 检查清单

- [ ] 系统架构图已绘制
- [ ] 模块职责已明确
- [ ] 数据库 Schema 至少包含 5 个表
- [ ] 每个表都有索引设计
- [ ] API 接口至少定义 10 个
- [ ] API 请求/响应格式已定义
- [ ] 保存了文件：`系统架构设计.md`

---

## 📊 今日产出总结

完成今天的任务后，你应该有以下文件：

```
clawhub_project/day2_product_design/
├── ClawHub_PRD.md            # 产品需求文档（3000字+）
├── 技术选型报告.md            # 技术栈对比和最终选择
├── 系统架构设计.md            # 架构图 + 数据库 Schema + API 文档
├── 用户流程图.mmd             # Mermaid 用户流程图
├── test_api_design.py        # API 设计验证代码
└── .env                      # 环境变量配置
```

### 关键数据

- ✅ 定义了 15 个功能点
- ✅ 确定了 8 个 MVP 核心功能
- ✅ 撰写了 10 个用户故事
- ✅ 选定了完整技术栈
- ✅ 设计了 5 个数据库表
- ✅ 定义了 12+ 个 API 接口

---

## ❓ 常见问题

### Q1: Next.js 和 React 有什么区别？

**简单说**：Next.js 是 React 的"全家桶"。React 只负责 UI 渲染，Next.js 在此基础上增加了路由、SSR（服务端渲染）、API Routes、静态生成等功能。

**为什么选 Next.js**：
1. 不需要单独配置路由
2. SSR 对 SEO 更友好（我们做的就是 SEO 工具！）
3. Vercel 部署零配置

### Q2: 为什么用 FastAPI 而不是 Express.js？

**原因**：
1. Python 生态更适合 AI/Agent 开发（OpenClaw SDK 是 Python）
2. FastAPI 原生支持 async，性能好
3. 自动生成 API 文档（Swagger UI），不需要额外工作
4. 类型提示让代码更安全

### Q3: Supabase 免费版够用吗？

**免费版限制**：
- 500MB 数据库存储
- 1GB 文件存储
- 2GB 带宽/月
- 50,000 月活用户

**MVP 阶段完全够用**。如果用户超过 500，再考虑升级到 Pro（$25/月）。

### Q4: 数据库 Schema 后续能改吗？

**可以**。我们用 Alembic 管理数据库迁移，可以随时增加字段、新表。现在的设计是起点，不是终点。

### Q5: 需要 Redis 吗？

**需要，但不急**。Redis 用于 Celery 任务队列（Agent 异步运行）。开发阶段可以先用 Celery 的同步模式，Day 3 再配置 Redis。

```bash
# 本地安装 Redis（macOS）
brew install redis
brew services start redis

# 测试连接
redis-cli ping  # 应该输出 PONG
```

---

## 🎯 明日预告：Day 3 - 核心功能开发 I

明天你将正式开始写代码：
1. 初始化前后端项目
2. 开发 SEO Agent 三个核心模块（关键词研究、竞品分析、排名追踪）
3. 开发 API 接口
4. 运行第一个完整的 Agent 流程

**准备工作**：
- 确保所有开发环境已安装完成
- 注册好 Supabase 账号并创建项目
- 申请好需要的 API Key（SerpAPI、OpenAI 等）
- 确保 OpenClaw SDK 可以正常运行

---

## ✅ 今日完成检查清单

在结束今天的工作前，确认：

- [ ] PRD 文档已完成（3000字+）
- [ ] 技术栈已确定（前端 + 后端 + 数据库 + 部署）
- [ ] 系统架构图已绘制
- [ ] 数据库 Schema 已设计（5个表）
- [ ] API 接口已定义（12+个）
- [ ] 开发环境已安装和测试
- [ ] `.env` 配置文件已创建
- [ ] 所有文件已保存到 `clawhub_project/day2_product_design/`

**如果全部完成，恭喜你！Day 2 圆满结束。🎉**

明天开始写代码！
