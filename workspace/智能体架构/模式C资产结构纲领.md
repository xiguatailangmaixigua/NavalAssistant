# AGCloud 24小时创业公司 - 模式C资产结构纲领

**创建时间**: 2026-03-04
**协作模式**: 模式C（混合推荐）
**设计理念**: "产品即公司" + "技术与业务融合"

---

## 🏗️ 完整资产结构

```
~/.openclaw/                           ← OpenClaw 根目录
│
├── 📋 openclaw.json                   ← ⭐ 核心配置文件（模式C）
│
├── 🧠 workspace-ceo/                  ← CEO 独立工作空间
│   ├── SOUL.md                        ← CEO 人格定义
│   ├── MEMORY.md                      ← CEO 独立记忆
│   └── 战略决策/                      ← CEO 专属文件
│       ├── 季度规划.md
│       ├── 重大决策记录.md
│       └── 团队评估.md
│
├── 👥 workspace-team/                 ← 专才共享工作空间
│   ├── SOUL.md                        ← 专才共享人格定义
│   ├── MEMORY.md                      ← 团队共享记忆
│   ├── 协作日志/                      ← 跨Agent协作记录
│   │   ├── 2026-03-04-产品发布.md
│   │   └── 2026-03-05-竞品应对.md
│   └── 共享资源/                      ← 团队共享文件
│       ├── 竞品对比矩阵.md
│       ├── 客户画像.md
│       └── 营销素材库/
│
├── 🤖 agents/                         ← Agent 独立配置目录
│   ├── ceo/
│   │   ├── agent/                     ← CEO agentDir
│   │   │   ├── auth.json             ← 认证信息
│   │   │   ├── config.json           ← 个性化配置
│   │   │   └── SOUL.md               ← （可选）独立人格
│   │   └── sessions/                  ← 会话记录
│   │
│   ├── sales-sdr/
│   │   ├── agent/
│   │   │   ├── auth.json
│   │   │   ├── config.json
│   │   │   └── skills/               ← 专属 Skills
│   │   │       ├── cold-email/
│   │   │       ├── email-sequence/
│   │   │       └── lead-scoring/
│   │   └── sessions/
│   │
│   ├── content-marketing/
│   │   ├── agent/
│   │   │   ├── auth.json
│   │   │   ├── config.json
│   │   │   └── skills/
│   │   │       ├── content-creator/
│   │   │       ├── seo-optimizer/
│   │   │       └── social-content/
│   │   └── sessions/
│   │
│   ├── growth-strategy/
│   │   ├── agent/
│   │   │   ├── auth.json
│   │   │   ├── config.json
│   │   │   └── skills/
│   │   │       ├── referral-program/
│   │   │       ├── launch-strategy/
│   │   │       └── viral-loop-design/
│   │   └── sessions/
│   │
│   ├── cro-specialist/
│   │   ├── agent/
│   │   │   ├── auth.json
│   │   │   ├── config.json
│   │   │   └── skills/
│   │   │       ├── page-cro/
│   │   │       ├── pricing-strategy/
│   │   │       └── ab-test-setup/
│   │   └── sessions/
│   │
│   └── competitor-analyst/
│       ├── agent/
│       │   ├── auth.json
│       │   ├── config.json
│       │   └── skills/
│       │       ├── competitor-alternatives/
│       │       ├── jina-reader/
│       │       └── pricing-intelligence/
│       └── sessions/
│
└── 🏢 agcloud产品/                    ← ⭐ 业务资产中心
    │
    ├── 📖 产品说明书.md                ← 核心产品文档
    │
    ├── 📝 工作记录/                    ← 日常产出
    │   ├── product-marketing-context.md  ← 产品营销上下文 ✅
    │   ├── 2026-03-04-内容营销-3篇博客.md
    │   ├── 2026-03-05-销售-50个线索.md
    │   └── 2026-03-06-增长-推荐计划.md
    │
    └── 🏛️ 公司资产/                   ← 公司级资产
        │
        ├── 👥 团队配置/                ← Agent 团队配置 ✅
        │   ├── README.md              ← 团队总览
        │   ├── openclaw-config.json   ← 配置备份
        │   ├── 销售-SDR/
        │   │   ├── README.md          ← 角色定义
        │   │   ├── SOUL.md            ← 人格定义
        │   │   └── 工作记录.md        ← 工作日志
        │   ├── 内容-营销/
        │   │   ├── README.md
        │   │   ├── SOUL.md
        │   │   └── 工作记录.md
        │   ├── 增长-策略/
        │   │   ├── README.md
        │   │   ├── SOUL.md
        │   │   └── 工作记录.md
        │   ├── 转化-CRO/
        │   │   ├── README.md
        │   │   ├── SOUL.md
        │   │   └── 工作记录.md
        │   └── 竞品-分析/
        │       ├── README.md
        │       ├── SOUL.md
        │       └── 工作记录.md
        │
        ├── 🎨 品牌资产/                ← 品牌相关
        │   ├── Logo/
        │   │   ├── agcloud-logo.svg
        │   │   ├── agcloud-logo.png
        │   │   └── agcloud-icon.svg
        │   ├── 配色方案.md
        │   ├── 字体规范.md
        │   └── 品牌指南.md
        │
        ├── ⚖️ 法务合规/                ← 法律文档
        │   ├── 隐私政策.md
        │   ├── 服务条款.md
        │   ├── API使用协议.md
        │   └── GDPR合规清单.md
        │
        └── 💰 财务记录/                ← 财务数据
            ├── 定价策略.md
            ├── 成本核算.xlsx
            ├── 收入预测.xlsx
            └── 月度财报/
                ├── 2026-03.md
                └── 2026-04.md
```

---

## 🎯 设计理念

### 1. "产品即公司"
既然 AGCloud 是单一产品公司，所有资产围绕产品组织：
- 产品核心文档在根目录
- 所有工作产出在 `工作记录/`
- 公司级资产在 `公司资产/`

### 2. "技术与业务融合"
OpenClaw 技术配置与业务资产无缝集成：
- OpenClaw 配置在 `~/.openclaw/`
- 业务资产在 `~/.openclaw/agcloud产品/`
- 两者通过符号链接或路径引用关联

### 3. "模式C核心原则"
- ✅ CEO 独立 workspace（`workspace-ceo/`）
- ✅ 专才共享 workspace（`workspace-team/`）
- ✅ 每个 Agent 独立 agentDir（`agents/*/agent/`）
- ✅ 开启 agentToAgent 通信
- ✅ 用户可直接联系专才

---

## 📊 资产类型映射表

| 资产类型 | 位置 | 用途 | 访问权限 |
|---------|------|------|---------|
| **核心配置** | `openclaw.json` | 模式C配置 | CEO + 管理员 |
| **CEO工作空间** | `workspace-ceo/` | 战略决策、独立记忆 | 仅CEO |
| **团队工作空间** | `workspace-team/` | 协作记忆、共享资源 | 所有专才 |
| **Agent配置** | `agents/*/agent/` | 独立身份、认证、Skills | 各Agent独立 |
| **产品核心** | `agcloud产品/产品说明书.md` | 对外展示、团队同步 | 所有人 |
| **营销上下文** | `工作记录/product-marketing-context.md` | 所有Agent的参考基础 | 所有人 |
| **Agent团队** | `公司资产/团队配置/` | 角色定义、工作记录 | 所有人 |
| **工作产出** | `工作记录/` | 博客、邮件、报告等 | 所有人 |
| **品牌资产** | `公司资产/品牌资产/` | Logo、配色、字体 | 营销团队 |
| **法务合规** | `公司资产/法务合规/` | 隐私政策、服务条款 | CEO + 法务 |
| **财务记录** | `公司资产/财务记录/` | 定价、成本、收入 | CEO + 财务 |

---

## 🔄 模式C工作流程

### 场景1：CEO派发任务

```
用户 → CEO Bot (workspace-ceo/)
  ↓
CEO 分析任务 → 记录到 workspace-ceo/MEMORY.md
  ↓
CEO 通过 sessions_send 派发任务
  ↓
专才 (workspace-team/) 接收任务
  ↓
专才执行 → 记录到 workspace-team/MEMORY.md
  ↓
专才返回结果 → CEO
  ↓
CEO 整合 → 回复用户
```

### 场景2：用户直接联系专才

```
用户 → 专才 Bot (workspace-team/)
  ↓
专才读取 workspace-team/MEMORY.md（了解上下文）
  ↓
专才执行任务
  ↓
专才记录到 workspace-team/MEMORY.md
  ↓
专才直接回复用户
```

### 场景3：专才协作

```
专才A (workspace-team/) 需要专才B的帮助
  ↓
专才A 通过 sessions_send 联系专才B
  ↓
专才B 读取 workspace-team/MEMORY.md
  ↓
专才B 执行任务 → 记录到 workspace-team/MEMORY.md
  ↓
专才B 返回结果 → 专才A
  ↓
专才A 整合结果 → 完成任务
```

---

## 📁 关键目录说明

### workspace-ceo/ - CEO独立工作空间

**用途**: CEO的私密决策空间，不与专才共享

**内容**:
- `SOUL.md`: CEO的人格定义和决策原则
- `MEMORY.md`: CEO的独立记忆（战略思考、敏感决策）
- `战略决策/`: 季度规划、重大决策、团队评估

**访问**: 仅CEO

### workspace-team/ - 专才共享工作空间

**用途**: 专才协作的共享空间

**内容**:
- `SOUL.md`: 专才共享的人格定义和协作规范
- `MEMORY.md`: 团队共享记忆（工作进展、协作记录）
- `协作日志/`: 跨Agent协作的详细记录
- `共享资源/`: 竞品对比、客户画像、营销素材

**访问**: 所有专才

**记忆规范**:
```markdown
[Sales] 2026-03-04: 联系了50个AI开发者，10个回复
[Content] 2026-03-04: 发布了3篇博客，总阅读量1200
[Growth] 2026-03-05: 设计了推荐计划，预计转化率15%
```

### agents/*/agent/ - Agent独立配置

**用途**: 每个Agent的独立身份和配置

**内容**:
- `auth.json`: Telegram Bot Token等认证信息
- `config.json`: 个性化配置（模型、温度、工具权限）
- `SOUL.md`: （可选）独立人格定义
- `skills/`: 专属Skills配置

**访问**: 各Agent独立

### agcloud产品/ - 业务资产中心

**用途**: 所有业务相关的资产和产出

**内容**:
- `产品说明书.md`: 核心产品文档
- `工作记录/`: 日常工作产出（博客、邮件、报告）
- `公司资产/`: 团队配置、品牌、法务、财务

**访问**: 所有人

---

## 🚀 快速启动指南

### 步骤1：创建目录结构

```bash
# 创建 OpenClaw 根目录
mkdir -p ~/.openclaw

# 创建工作空间
mkdir -p ~/.openclaw/workspace-ceo/{战略决策}
mkdir -p ~/.openclaw/workspace-team/{协作日志,共享资源}

# 创建 Agent 配置目录
mkdir -p ~/.openclaw/agents/{ceo,sales-sdr,content-marketing,growth-strategy,cro-specialist,competitor-analyst}/{agent/skills,sessions}

# 创建业务资产目录
mkdir -p ~/.openclaw/agcloud产品/{工作记录,公司资产/{团队配置,品牌资产,法务合规,财务记录}}

# 创建各Agent的团队配置目录
mkdir -p ~/.openclaw/agcloud产品/公司资产/团队配置/{销售-SDR,内容-营销,增长-策略,转化-CRO,竞品-分析}
```

### 步骤2：配置 openclaw.json

将配置文件放在 `~/.openclaw/openclaw.json`（参考《协作模式调整评估报告》）

### 步骤3：编写 SOUL.md

- CEO: `~/.openclaw/workspace-ceo/SOUL.md`
- 专才: `~/.openclaw/workspace-team/SOUL.md`

### 步骤4：初始化 MEMORY.md

```bash
# CEO 独立记忆
echo "# CEO 战略记忆" > ~/.openclaw/workspace-ceo/MEMORY.md

# 团队共享记忆
echo "# AGCloud 团队共享记忆" > ~/.openclaw/workspace-team/MEMORY.md
```

### 步骤5：启动验证

```bash
# 重启 gateway
openclaw gateway restart

# 验证配置
openclaw agents list --bindings
openclaw channels status --probe

# 查看日志
openclaw logs --follow
```

---

## 📝 工作记录规范

### CEO 记忆格式

**位置**: `workspace-ceo/MEMORY.md`

```markdown
## 2026-03-04
[CEO] 决策：采用模式C架构，预计效率提升6x
[CEO] 战略：Q1重点是内容营销和销售线索开发
[CEO] 评估：内容-营销表现优秀，已完成3篇博客
```

### 专才共享记忆格式

**位置**: `workspace-team/MEMORY.md`

```markdown
## 2026-03-04
[Sales] 联系了50个AI开发者，10个回复，转化率20%
[Content] 发布了3篇博客：《AI API成本降低47%》等，总阅读1200
[Growth] 设计了推荐计划框架，预计转化率15%
[CRO] 优化了着陆页headline，A/B测试中
[Analyst] 监控到OpenRouter降价10%，建议跟进

## 协作记录
[Content] → [Sales]: 提供了3篇博客作为销售素材
[Analyst] → [Growth]: 提供了竞品定价情报
```

### 工作产出文件命名

**位置**: `agcloud产品/工作记录/`

**格式**: `YYYY-MM-DD-Agent角色-任务描述.md`

**示例**:
- `2026-03-04-内容营销-3篇博客.md`
- `2026-03-05-销售-50个线索.md`
- `2026-03-06-增长-推荐计划.md`
- `2026-03-07-转化-着陆页优化.md`
- `2026-03-08-竞品-周报.md`

---

## 🔐 权限与安全

### dmPolicy 配置

| Agent | dmPolicy | allowFrom | 说明 |
|-------|----------|-----------|------|
| CEO | `pairing` | - | 对外开放，任何人可联系 |
| 专才 | `allowlist` | `tg:YOUR_ID` | 仅允许你访问 |

### tools 权限

| Agent | allow | deny | 说明 |
|-------|-------|------|------|
| CEO | 全部 | - | 完全权限 |
| sales-sdr | browser, write, jina-reader | exec, nodes | 可写文件，不可执行代码 |
| content-marketing | browser, write, edit | exec, nodes | 可编辑文件 |
| growth-strategy | browser, write | exec, nodes | 可写文件 |
| cro-specialist | browser, write | exec, nodes | 可写文件 |
| competitor-analyst | browser, jina-reader | exec, write, edit, nodes | 只读分析 |

---

## 📊 效能指标

### 目录大小预估

| 目录 | 预估大小 | 增长速度 |
|------|---------|---------|
| workspace-ceo/ | 10-50MB | 慢（战略决策） |
| workspace-team/ | 50-200MB | 中（日常协作） |
| agents/ | 100-500MB | 中（Skills + 会话） |
| agcloud产品/ | 100-1GB | 快（工作产出） |

### 备份策略

**每日备份**:
- `openclaw.json`
- `workspace-ceo/MEMORY.md`
- `workspace-team/MEMORY.md`

**每周备份**:
- 整个 `agcloud产品/` 目录

**每月备份**:
- 整个 `~/.openclaw/` 目录

---

## 🎯 下一步行动

### 立即执行（今天）
- [ ] 创建完整目录结构
- [ ] 配置 openclaw.json
- [ ] 编写 CEO 和专才的 SOUL.md
- [ ] 初始化 MEMORY.md

### 本周完成
- [ ] 启动 gateway 并验证
- [ ] 完成 3 个功能测试
- [ ] 完成第一个真实任务
- [ ] 建立工作记录规范

### 持续优化
- [ ] 优化 SOUL.md
- [ ] 完善共享记忆规范
- [ ] 建立备份机制
- [ ] 记录最佳实践

---

## 📚 相关文档

- [24小时创业公司架构](./24小时创业公司架构.md) - 完整架构设计
- [AGCloud团队总览](./AGCloud团队总览.md) - 团队配置和Skills
- [协作模式调整评估报告](./协作模式调整评估报告.md) - 从单Agent到模式C
- [OpenClaw 多组织架构](../Agent进化知识库/多组织架构.md) - 理论基础

---

**🎉 模式C资产结构已就绪！**

要开始工作，直接对 CEO Bot 说：
- "帮我写10封冷邮件"
- "制定Product Hunt发布策略"
- "分析OpenRouter的竞品动态"

或直接联系专才 Bot：
- 对 sales-sdr Bot 说："写10封冷邮件"
- 对 content-marketing Bot 说："写一篇博客"
- 对 growth-strategy Bot 说："设计推荐计划"

所有产出会自动保存到 `agcloud产品/工作记录/` 目录。

---

*创建日期: 2026-03-04*
*最后更新: 2026-03-04*
*版本: v1.0*
