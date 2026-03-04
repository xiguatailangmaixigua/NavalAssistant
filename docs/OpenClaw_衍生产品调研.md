# OpenClaw 生态衍生产品调研

> 调研时间：2026-02-25 | 目的：竞品分析 + 产品思路借鉴
> 聚焦：基于 OpenClaw 内嵌或二次开发的商业化/产品化项目

---

## 一、核心判断

"更小"不是商业优势，它是技术指标。用户掏钱是因为"帮我省事"或"帮我赚钱"。

看数据：SimpleClaw 周末搭的，$29K 收入，挂牌 $225 万；NanoClaw、TinyClaw、ZeroClaw 技术上更优雅，收入基本为零。"轻量"能转化为商业优势的唯一路径是绑硬件（PicoClaw + Sipeed $10 开发板），但那本质上是硬件生意。

因此本文按**商业模式**而非技术实现分类。原"轻量 Fork"不单独成类——它要么是硬件产品的软件基座，要么是开源社区的技术练习，没有独立商业价值。

据报道，已有 10+ 个 SaaS 产品在短期内达到 $20K+ MRR（[来源](https://www.thetoolnerd.com/p/the-openclaw-wrapper-bubble-how-10-penclaw-startupso)），被称为 "OpenClaw Wrapper Bubble"。

---

## 二、生态全景

OpenClaw 开源不到两个月（179K+ GitHub Stars），围绕它已形成一个完整的商业生态：

```
                        OpenClaw（430K 行代码，开源 Agent 框架）
                                      │
              ┌───────────────────────┼───────────────────────┐
              │                       │                       │
     ① Cloud 服务型              ② 硬件产品型            ③ 功能增强型
     "帮你部署和运维"            "帮你买对硬件"           "补上 OpenClaw 的短板"
              │                       │                       │
   ┌──────────┤              ┌────────┤              ┌────────┤
   │          │              │        │              │        │
 模型绑定   纯托管         高端     低端/IoT        记忆层   垂直Agent
 Kimi Claw  SimpleClaw    ClawBox   PicoClaw     Supermemory Larry Skill
 (渠道战略)  OaaS 等      ClawJetty +Sipeed硬件   (补架构缺陷) (营销场景)
            MoltyCloud    OpenClawTank MimiClaw   OpenClawd
            VPS借势等     Power Mining            (安全加固)
```

**规模速览**

| 维度 | 数据 |
|------|------|
| GitHub Stars | 179K+（OpenClaw 主仓库） |
| 已知衍生产品 | 20+ 个（含商业和开源） |
| 有收入的产品 | 10+ 个 SaaS 达到 $20K+ MRR |
| 硬件产品线 | 5+ 款，价格带 $10 ~ $600 |
| 轻量 Fork | 6+ 个，大多无收入（技术练习） |
| 最大单笔交易 | SimpleClaw 挂牌 $225 万 |
| 生态参与者类型 | 模型厂商（Moonshot）、硬件厂商（Sipeed/NVIDIA 生态）、云厂商（DigitalOcean 等）、独立开发者 |

**三类商业模式的核心区别**

| | Cloud 服务型 | 硬件产品型 | 功能增强型 |
|---|---|---|---|
| 用户付费理由 | "我不想自己搞部署" | "我不想自己选硬件" | "OpenClaw 本身做不到这个" |
| 护城河 | 低（同质化严重） | 中（供应链 + 渠道） | 高（解决架构级缺陷） |
| 被 OpenClaw 官方替代的风险 | 高（官方出云版就完了） | 低（官方不做硬件） | 中低（架构改造周期长） |
| 典型定价 | $17/月起 | $10 ~ $600 一次性 | 插件/API 订阅 |
| 当前竞争烈度 | 🔴 红海（10+ 玩家） | 🟡 蓝海偏黄（5+ 玩家） | 🟢 蓝海（< 5 玩家） |

---

## 三、按商业模式分类

### 2.1 Cloud 服务型 — 卖部署省心

> 核心逻辑：把自托管的 OpenClaw 包装成云服务/托管服务，用户付月费换省心。包含原来的"Cloud 封装"和"托管服务"两类，因为用户视角没有区别——都是"我不想自己搞"。

#### Kimi Claw（月之暗面 / Moonshot AI）⭐ 战略级

| 维度 | 详情 |
|------|------|
| 官网 | [kimi-claw.com](https://kimi-claw.com/) / [kimi.com](https://www.kimi.com/resources/kimi-claw-introduction) |
| 背后公司 | **Moonshot AI（月之暗面）**，Kimi 母公司，中国头部 AI 公司 |
| 产品形态 | 浏览器内一键部署 OpenClaw 的云服务 |
| 核心卖点 | 零门槛：无需终端、无需服务器、无需 Docker，浏览器标签页内直接运行 |
| 默认模型 | Kimi K2.5 Thinking（自家模型） |
| Skills 生态 | 接入 ClawHub，**5,000+ Skills** 可用 |
| 存储 | 40GB 云存储，支持持久化文件、上下文、长期记忆 |
| 特色功能 | 长期记忆、24/7 在线、实时信息检索（金融/Web）、多渠道操作 |
| 定价 | Beta 阶段（与 Kimi 平台绑定） |
| 产品策略 | **用 OpenClaw 生态做 Kimi 模型的分发渠道** — 用户用 Kimi Claw 就是在用 Kimi K2.5 |

**借鉴点**：不是 wrapper，是模型厂商的渠道战略。通过降低门槛获客，同时锁定用户在自家模型生态内。

---

#### SimpleClaw — $29K 收入，挂牌 $225 万

Cloud 封装的典型成功案例。周末搭建，证明"帮人省部署麻烦"本身就是生意。

---

#### OpenClaw as a Service — $17/月起

| 维度 | 详情 |
|------|------|
| 官网 | [openclaw-as-a-service.com](https://openclaw-as-a-service.com/) |
| 产品形态 | 硬件隔离的托管 OpenClaw 实例 |
| 核心卖点 | 无需安装，秒级部署，硬件隔离保证安全 |

---

#### 其他 Cloud 服务商

| 产品 | 卖点 | 定价 |
|------|------|------|
| **OpenClaw Cloud** ([setupopenclaw.com](https://setupopenclaw.com/)) | 60 秒部署，自动 SSL/维护/更新 | 订阅制 |
| **OpenClaw Cloud** ([openclawcloud.work](https://openclawcloud.work/)) | 无需 Docker/API Key，内含 token 额度 | 订阅制 |
| **MoltyCloud** ([moltycloud.host](https://moltycloud.host/)) | 15+ 渠道、DDoS 防护、自动备份 | 多档 |
| **GetOpenClaw** ([getopenclaw.ai](https://www.getopenclaw.ai/pricing)) | 部署方式选择引导 | - |

---

#### VPS 托管商（借 OpenClaw 热度获客）

| 企业/平台 | 模式 | 说明 |
|-----------|------|------|
| **xCloud** | OpenClaw 专用托管 | [7 家托管商评测](https://xcloud.host/best-openclaw-hosting-providers/) |
| **DigitalOcean** | VPS + 官方教程 | [部署教程](https://www.digitalocean.com/community/tutorials/how-to-run-openclaw) |
| **Hostinger** | VPS + 教程引流 | 传统主机商借 OpenClaw 热度获客 |
| **Contabo** | VPS + 教程引流 | [自托管指南](https://contabo.com/blog/what-is-openclaw-self-hosted-ai-agent-guide/) |
| **Zeabur** | 一键部署平台 | 支持 OpenClaw 模板部署 |

> 参考：[The Register - "Clouds rush to deliver OpenClaw-as-a-service"](https://www.theregister.com/2026/02/04/cloud_hosted_openclaw/)

---

### 2.2 硬件产品型 — 卖即插即用设备

> 核心逻辑：把开源软件的部署门槛彻底消除，变成消费电子产品。"买回来插上电就能用"。高端走 NVIDIA Jetson，低端走 RISC-V/ARM，中间走通用 Mini PC。

#### ClawBox — NVIDIA Jetson 路线（高端）

| 维度 | 详情 |
|------|------|
| 官网 | [openclawhardware.dev](https://openclawhardware.dev/) / [openclaw-hardware.com](https://openclaw-hardware.com/) |
| 产品形态 | **预装 OpenClaw 的 NVIDIA AI 硬件盒子** |
| 硬件方案 | **NVIDIA Jetson Orin Nano Super**，67 TOPS AI 算力 |
| 功耗 | 仅 15-20W，24/7 常开 |
| 核心卖点 | 开机即用，自动连接 Telegram 等消息渠道，无需任何配置 |
| 产品策略 | **"插电即 AI 助手"** — 硬件 + 软件一体化 |
| 销售渠道 | 也通过 [Planet Embedded](https://planetembedded.com/en-au/products/clawbox-personal-ai-appliance) 等嵌入式硬件渠道分销 |

---

#### ClawJetty — Mini PC 路线（中端）

| 维度 | 详情 |
|------|------|
| 官网 | [clawjetty.com](https://clawjetty.com/) |
| 产品形态 | **小型常开 Mini PC，预装 OpenClaw** |
| 核心卖点 | 托管更新、安全默认配置、Stripe 一键购买 |
| 销售模式 | **限量批次**：首批 200 台，预约制 |
| 产品策略 | 硬件 + 持续服务（managed updates）= 硬件订阅模式 |

**借鉴点**：限量 + 预约制造稀缺感，硬件一次性收入 + 后续管理服务持续收入。

---

#### PicoClaw + Sipeed — RISC-V 路线（低端/IoT）⭐ 中国市场重点关注

| 维度 | 详情 |
|------|------|
| GitHub | [sipeed/picoclaw](https://github.com/sipeed/picoclaw) |
| 背后公司 | **Sipeed（矽速科技）**，深圳硬件公司，专注 RISC-V + AIoT |
| 产品形态 | **仅 10MB 的超轻量 OpenClaw 替代品**，Go 语言编写 |
| 核心卖点 | 99% 更少内存占用，可运行在 **$10 硬件**上 |
| 标签 | 被称为 **"The Chinese OpenClaw"** / **"Chinese Killer of OpenClaw"** |
| 产品策略 | 轻量软件 + Sipeed 自家低成本硬件（RISC-V 开发板）= 软硬一体 |

**关键洞察**：PicoClaw 的"轻量"之所以有商业价值，不是因为代码少，而是因为它打开了一个原版 OpenClaw 根本跑不了的硬件市场（$10 设备）。"小"是手段，"便宜硬件能跑"才是卖点。

---

#### 其他硬件产品

| 产品 | 路线 | 说明 |
|------|------|------|
| **OpenClawTank** ([openclawtank.com](https://openclawtank.com/)) | 专用设备 | 128GB 存储，"The Natural Habitat for Your OpenClaw AI" |
| **Power Mining Mini PC** ([shop.powermining.io](https://shop.powermining.io/products/openclaw-mini-pc)) | 低成本 Mini PC | AMD Ryzen 3 4300U，入门级方案 |
| **MimiClaw** | ESP32-S3 微控制器 | $5 硬件，C 语言，10MB RAM，Telegram+Claude 网关 |

---

#### DIY 硬件方案（非商业产品，但验证了需求）

| 方案 | 说明 |
|------|------|
| **Mac Mini** | 社区最流行方案，$499-999，引发"开发者抢购 Mac Mini"现象（[AWS Builder](https://builder.aws.com/content/399VbZq9tzAYguWfAHMtHBD6x8H/openclaw-the-ai-project-that-made-developers-rush-to-buy-mac-minis)） |
| **树莓派** | $45 低成本方案，大量中文/英文教程（[Adafruit](https://learn.adafruit.com/openclaw-on-raspberry-pi/overview)） |
| **NAS** | 利用现有 NAS 部署，零额外硬件成本（[知乎教程](https://zhuanlan.zhihu.com/p/2003517295000065412)） |
| **$25 安卓手机** | 极限低成本方案（[36Kr 报道](https://eu.36kr.com/zh/p/3678722334679937)） |

---

### 2.3 功能增强型 — 卖 OpenClaw 做不到的能力

> 核心逻辑：不是重新包装 OpenClaw，而是在它之上/之旁提供原版缺失的能力。这类产品的护城河最深，因为它们解决的是 OpenClaw 本身的架构缺陷。

#### Supermemory — 记忆层

| 维度 | 详情 |
|------|------|
| 官网 | [supermemory](https://x.com/supermemory) |
| 产品形态 | LLM 上下文引擎，OpenClaw 插件 |
| 解决的问题 | OpenClaw 本身存在严重的记忆问题，Agent 无法保留用户上下文 |
| 核心能力 | 让 Agent 拥有持久记忆，持续适应用户偏好 |

**借鉴点**：找到平台级缺陷，做补丁型产品。OpenClaw 的记忆问题是架构级的，短期内官方难以解决，这给了第三方窗口期。

---

#### Larry Skill — 营销 Agent

| 维度 | 详情 |
|------|------|
| 创建者 | [Oliver Henry](https://x.com/oliverhenry) |
| 产品形态 | 基于 OpenClaw 构建的**专门营销 Agent** |
| 核心能力 | 编写病毒式文案、创建 TikTok 幻灯片、发布草稿、撰写 X 文章、从表现数据学习、商业反馈 |
| 开放性 | 对所有人开放使用和迭代 |

**借鉴点**：不做通用 Agent，做垂直场景。"一人营销团队"是清晰的价值主张。

---

#### OpenClawd — 安全加固

| 维度 | 详情 |
|------|------|
| 报道 | [Yahoo Finance](https://finance.yahoo.com/news/openclawd-ships-one-click-openclaw-101500333.html) |
| 产品形态 | 一键部署 + 内置安全加固 |
| 解决的问题 | OpenClaw 430K 行代码的巨大攻击面，暴露实例的安全风险 |
| 差异化 | 不只是部署省心，还解决安全配置复杂的痛点 |

**借鉴点**：安全是 OpenClaw 最大的已知缺陷之一。用安全做差异化，既是 Cloud 服务也是功能增强。

---

#### 开源社区项目（无独立商业价值，但验证了技术方向）

这些项目大多是技术练习，收入基本为零，但部分技术成果被硬件产品吸收：

| 产品 | 技术特点 | 状态 |
|------|----------|------|
| **NanoClaw** | 500 行代码，安全优先，Linux 容器隔离 | 创建者公司 Qwibit 内部使用 |
| **TinyClaw** | 400 行 Shell 脚本，自我修复，1.3K Stars | 开源，无商业化 |
| **ZeroClaw** | Rust，5MB RAM，22+ 模型，安全优先 | 开源，无商业化 |
| **ZeptoClaw** | Rust，6MB RAM，多租户部署 | 开源，无商业化 |
| **MiniClaw** | 生产导向，Web 仪表板、插件系统、沙箱 | 开源，无商业化 |
| **Mini-Claw** | Telegram Bot，复用 Claude Pro/ChatGPT Plus 订阅 | 开源，无商业化 |

---

## 四、商业模式总览

| 模式 | 代表产品 | 变现方式 | 定价参考 | 可持续性 |
|------|----------|----------|----------|----------|
| **模型绑定 Cloud** | Kimi Claw | 平台绑定 + 模型调用 | Beta 免费 | ⭐⭐⭐⭐ |
| **纯 Cloud 托管** | SimpleClaw, OaaS, MoltyCloud | 月费订阅 | $17/月起 | ⭐⭐⭐ |
| **安全增强 Cloud** | OpenClawd | 订阅 + 安全增值 | 待确认 | ⭐⭐⭐ |
| **硬件（高端）** | ClawBox (NVIDIA Jetson) | 硬件 + 管理服务 | $200-600 估 | ⭐⭐⭐ |
| **硬件（中端）** | ClawJetty, Power Mining | 硬件销售 | $100-300 估 | ⭐⭐ |
| **硬件（IoT）** | PicoClaw + Sipeed | 开源软件 + 自家硬件 | $10-50 | ⭐⭐⭐ |
| **功能增强（记忆）** | Supermemory | 插件/API 订阅 | 待确认 | ⭐⭐⭐⭐ |
| **功能增强（垂直）** | Larry Skill | 开源（潜在 SaaS） | 免费 | ⭐⭐ |
| **VPS 借势** | DigitalOcean, Hostinger | VPS 月费 | $4-99/月 | ⭐⭐ |

---

## 五、关键洞察

1. **"轻量"不是商业模式** — SimpleClaw（$29K 收入）vs NanoClaw/TinyClaw/ZeroClaw（收入≈0）。用户为"省事"付费，不为"代码少"付费
2. **Kimi Claw 是战略级产品** — 不是 wrapper，是 Moonshot AI 用 OpenClaw 做模型分发的渠道战略
3. **硬件是被验证的产品形态** — 三条路线（NVIDIA/Mini PC/RISC-V）都有人在做，价格带从 $10 到 $600
4. **功能增强型护城河最深** — Supermemory 解决架构级缺陷，Larry Skill 做垂直场景，这些不会被 OpenClaw 官方轻易替代
5. **PicoClaw 的真正价值是打开新市场** — "小"是手段，"$10 设备能跑"才是卖点
6. **安全是持续的差异化切入点** — 430K 行代码的攻击面问题短期无解

---

## 六、建议深挖方向

- [ ] Kimi Claw 的具体定价、用户数据、与 Kimi 主站的关系
- [ ] ClawBox 的具体售价、销量、硬件 BOM 成本分析
- [ ] PicoClaw + Sipeed 硬件的完整产品矩阵
- [ ] "OpenClaw Wrapper Bubble" 中 10 个 SaaS 的具体产品列表和 MRR 数据

---

*Sources:*
- [Kimi Claw 官网](https://kimi-claw.com/)
- [Kimi Claw 介绍 - Kimi](https://www.kimi.com/resources/kimi-claw-introduction)
- [Moonshot AI Brings OpenClaw to Browser](https://www.vp-land.com/p/moonshot-ai-brings-openclaw-to-the-browser-with-kimi-claw)
- [OpenClawd - Yahoo Finance](https://finance.yahoo.com/news/openclawd-ships-one-click-openclaw-101500333.html)
- [The Claw Wars: 11 Spin-Offs](https://www.blocmates.com/articles/the-claw-wars)
- [OpenClaw Wrapper Bubble: 10 SaaS $20K+ MRR](https://www.thetoolnerd.com/p/the-openclaw-wrapper-bubble-how-10-penclaw-startupso)
- [ClawBox - NVIDIA AI Box](https://openclawhardware.dev/)
- [ClawBox - Private AI Server](https://openclaw-hardware.com/)
- [ClawJetty](https://clawjetty.com/)
- [OpenClawTank](https://openclawtank.com/)
- [Power Mining OpenClaw Mini PC](https://shop.powermining.io/products/openclaw-mini-pc)
- [PicoClaw GitHub (Sipeed)](https://github.com/sipeed/picoclaw)
- [PicoClaw: Chinese Killer of OpenClaw](https://www.boxmining.com/picoclaw-review/)
- [OpenClaw as a Service ($17/月)](https://openclaw-as-a-service.com/)
- [MoltyCloud](https://moltycloud.host/)
- [SetupOpenClaw](https://setupopenclaw.com/)
- [OpenClawCloud](https://openclawcloud.work/)
- [DigitalOcean OpenClaw 教程](https://www.digitalocean.com/community/tutorials/how-to-run-openclaw)
- [Clouds rush to deliver OpenClaw-as-a-service](https://www.theregister.com/2026/02/04/cloud_hosted_openclaw/)
- [NVIDIA OpenClaw RTX/DGX 指南](https://www.nvidia.com/en-au/geforce/news/open-claw-rtx-gpu-dgx-spark-guide/)
- [开发者抢购 Mac Mini](https://builder.aws.com/content/399VbZq9tzAYguWfAHMtHBD6x8H/openclaw-the-ai-project-that-made-developers-rush-to-buy-mac-minis)
- [树莓派部署 OpenClaw - Adafruit](https://learn.adafruit.com/openclaw-on-raspberry-pi/overview)
- [PicoClaw vs OpenClaw](https://medium.com/@gemQueenx/picoclaw-and-nanobot-vs-openclaw-the-rise-of-ultra-lightweight-ai-assistants-5077a4c611e8)
- [6 Lightweight OpenClaw Alternatives](https://x.com/TheTuringPost/status/2025240811433328880)
