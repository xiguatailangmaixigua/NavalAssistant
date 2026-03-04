# 🧠 Intel Briefing 核心能力梳理 (Core Capabilities)

本项目是一个 **AI 驱动的情报聚合与分析系统**，旨在帮助用户高效追踪技术热点、挖掘商业机会并生成深度简报。项目采用“三司架构”来分层处理不同类型的情报需求。

## 1. 🏗️ 三司架构 (Tri-Department Architecture)

项目逻辑上划分为三个核心部门，分别负责不同维度的情报工作：

| 部门 | 职责 (Mission) | 核心工具 (Tool) | 产出物 (Output) |
| :--- | :--- | :--- | :--- |
| **战略部**<br>(Strategic Dept) | **全局视野**：每日追踪全球技术、产品和学术界的宏观动态。 | `run_mission.py`<br>`fetch_unified_intel.py` | **每日情报简报**<br>(`reports/daily_briefings/`) |
| **战术部**<br>(Tactical Dept) | **现金流挖掘**：寻找具体的赚钱机会、外包需求和低效资产重构机会。 | `run_bounty_hunter.py` | **每日狩猎清单**<br>(`Daily_Hit_List.md`) |
| **Web3部**<br>(Web3 Dept) | **Alpha 挖掘**：聚焦 Web3/Solana 生态的开源工具与套利机会。 | `run_alpha_radar.py` | **Alpha Leak 报告**<br>(`reports/web3/`) |

---

## 2. 📡 多维情报采集网络 (Intelligence Network)

系统集成了多种传感器 (Sensors) 和外部数据源，全方位覆盖信息渠道：

### 2.1 技术与商业媒体 (Tech & Biz Media)
- **Hacker News**: 全球顶级技术讨论热点。
- **GitHub Trending**: 热门开源项目趋势。
- **Product Hunt**: 每日新产品发布追踪。
- **36Kr / WallStreetCN**: 国内商业与金融资讯。
- **V2EX**: 中文开发者社区动态。

### 2.2 学术与前沿 (Academic)
- **arXiv Sensor**: 自动抓取最新的 AI/ML 论文 (e.g., LLM, Agents)。

### 2.3 社交舆情与趋势 (Social & Trends)
- **X (Twitter) via Grok**: 利用 **xAI Grok** 模型进行实时舆情分析，支持自定义 Prompt 进行特定话题 (如 AI Agents, Solana) 的深度挖掘。
- **小红书 (Xiaohongshu)**: 捕捉国内 C 端用户趋势和自动化脚本需求。

### 2.4 特种雷达 (Specialized Radars)
- **Chrome Landlord**: 扫描 Chrome 扩展商店，寻找 **"Ugly Cash Cows"** —— 即用户量大 (>5000) 但评分低 (<3.8) 的插件，识别潜在的重构/竞品机会。
- **V2EX Radar**: 扫描“酷工作/外包”板块，通过关键词评分 (Desperation Score) 识别急需解决的付费需求。

---

## 3. 🧠 智能分析与生成 (Analysis & Generation)

### 3.1 Curator (首席分析师)
- **位置**: `src/generators/curator.py`
- **功能**: 针对特定的 GitHub 仓库生成**深度商业分析报告**。
- **分析维度**:
  - **核心价值**: 解决什么痛点？
  - **技术亮点**: 护城河是什么？
  - **商业潜力**: 谁会买单？SaaS 还是工具？
  - **风险提示**: 维护、法律、依赖风险。
  - **社交验证**: 作者背景与社区热度。
- **输出**: 全中文专业简报。

### 3.2 Unified V2 Engine
- **位置**: `fetch_unified_intel.py`
- **功能**: 统一调度所有传感器，支持生成 **日报 (Daily)** 或 **周报 (Weekly)**，自动去重并格式化输出。

---

## 4. 🛡️ 质量控制与反幻觉 (QA & Anti-Hallucination)

- **链接验证器 (Link Verifier)**: `src/utils/verifier.py`
- **机制**: 在生成报告前，自动检测 AI 输出内容中的所有 URL。
- **作用**: 剔除死链 (404/Connection Error)，防止 AI 编造不存在的资源链接，确保情报的真实可用性。

---

## 5. 🤖 Agent 集成 (Agent Integration)

- **Agent Native**: 项目包含 `.agent/` 目录，预置了 **Revenue Architect** 技能和工作流。
- **自动化**: 支持通过 Agent 自动调度任务，实现从“数据采集”到“报告生成”的全流程自动化。
