# ClawBox 成本与定价分析

> 调研时间：2026-02-25 | 聚焦：ClawBox 硬件盒子的 BOM 成本、售价、销量分析

---

## 一、ClawBox 产品定位

ClawBox 是基于 NVIDIA Jetson Orin Nano Super 的**即插即用 OpenClaw 硬件盒子**，由 Planet Embedded 销售，定位为"私有 AI 服务器"。

核心卖点：
- 开机即用，无需任何配置
- 24/7 常开，功耗仅 15-20W
- 自动连接 Telegram、WhatsApp、Discord 等消息渠道
- 本地运行，数据不上云

---

## 二、售价分析

### 2.1 Planet Embedded 官方定价

根据 [Planet Embedded 官网](https://planetembedded.com/en-au/products/clawbox-personal-ai-appliance)，ClawBox 有 4 个版本：

| 版本 | 售价（AUD） | 售价（USD 估算） | 状态 |
|------|-------------|------------------|------|
| **Starter Edition** | $1,166 AUD | ~$750 USD | 预购 |
| **Developer Edition** | 待确认 | 待确认 | 预购 |
| **Pro Edition** | 待确认 | 待确认 | 预购 |
| **Pro Storage Edition (10TB SSD)** | 待确认 | 待确认 | 预购 |

**关键信息**：
- 所有版本均为**预购状态**（pre-order），说明产品尚未大规模出货
- 仅公开了 Starter Edition 的价格：**$1,166 AUD ≈ $750 USD**
- 其他版本定价未公开，推测 Developer/Pro 版本会更贵

---

## 三、BOM 成本拆解

### 3.1 核心硬件成本

| 组件 | 型号/规格 | 成本（USD） | 来源 |
|------|-----------|-------------|------|
| **主控模块** | NVIDIA Jetson Orin Nano Super 8GB | **$249** | [NVIDIA 官方](https://www.nvidia.com/en-us/autonomous-machines/embedded-systems/jetson-orin/nano-super-developer-kit/) |
| **载板** | 第三方 Carrier Board（如 A603） | **$50-180** | [Seeed Studio](https://www.seeedstudio.com/NVIDIAr-Jetson-Orintm-Nano-Developer-Kit-p-5617.html) 显示 A603 载板 $179.99 |
| **机箱** | 定制金属/塑料外壳 + 散热 | **$30-80** | 估算（批量定制） |
| **电源** | 19V/65W 适配器 | **$10-20** | 标准件 |
| **存储** | 128GB NVMe SSD（Starter 版） | **$15-25** | 市场价 |
| **其他** | 风扇、连接线、包装 | **$10-20** | 估算 |

**Starter Edition BOM 总成本估算**：
- 最低配置：$249 + $50 + $30 + $10 + $15 + $10 = **$364**
- 中等配置：$249 + $100 + $50 + $15 + $20 + $15 = **$449**
- 高等配置：$249 + $180 + $80 + $20 + $25 + $20 = **$574**

**合理估算**：ClawBox Starter Edition 的 BOM 成本在 **$400-500** 之间。

---

### 3.2 成本结构分析

| 成本项 | 占比 | 说明 |
|--------|------|------|
| **硬件 BOM** | ~$450 | 核心成本 |
| **软件预装** | $0-50 | OpenClaw 开源免费，但需要配置调试工时 |
| **组装测试** | $20-50 | 人工成本 |
| **物流包装** | $20-30 | 国际运输 |
| **渠道成本** | $50-100 | Planet Embedded 分销商利润 |
| **总成本** | **~$540-680** | |

---

## 四、定价策略分析

### 4.1 毛利率计算

| 项目 | 金额（USD） |
|------|-------------|
| 售价（Starter Edition） | **$750** |
| 总成本（估算） | **$540-680** |
| 毛利润 | **$70-210** |
| **毛利率** | **9-28%** |

**结论**：
- 如果成本控制在 $540，毛利率约 28%，属于硬件行业正常水平
- 如果成本接近 $680，毛利率仅 9%，非常薄利
- 考虑到预购阶段的不确定性，定价可能偏保守

---

### 4.2 与竞品对比

| 方案 | 硬件成本 | 售价 | 易用性 | 性能 |
|------|----------|------|--------|------|
| **ClawBox** | $450 | **$750** | ⭐⭐⭐⭐⭐ 即插即用 | 67 TOPS |
| **Mac Mini M4** | $599 | **$599-999** | ⭐⭐⭐⭐ 需自行配置 | 更强（通用计算） |
| **树莓派 DIY** | $45 | **$100-150** | ⭐⭐ 需技术能力 | 弱 |
| **Jetson Dev Kit** | $249 | **$249** | ⭐⭐ 开发板，需自己装机箱 | 67 TOPS |
| **ClawJetty** | 未知 | **$449 设备费 + 订阅** | ⭐⭐⭐⭐⭐ 即插即用 + 托管 | 未知 |

**ClawBox 的定价逻辑**：
- 比 Mac Mini 贵 $150-250，但功耗更低（15W vs 50W+）
- 比 Jetson Dev Kit 贵 $500，溢价来自"即插即用"的便利性
- 比 ClawJetty 的硬件费用略贵，但无订阅绑定

---

## 五、市场需求与销量推测

### 5.1 OpenClaw 硬件市场规模

根据报道：
- OpenClaw 引发了 **Mac Mini 抢购潮**（[Tom's Hardware](https://www.tomshardware.com/tech-industry/artificial-intelligence/openclaw-fueled-ordering-frenzy-creates-apple-mac-shortage)）
- 高配 Mac Mini（24GB 内存）交付时间从 6 天延长到 **6 周**
- 18,000+ 个 OpenClaw 实例被扫描到在公网暴露

**推测**：
- 如果 18,000 个实例中有 50% 使用专用硬件（另 50% 用 VPS/云），则硬件市场约 **9,000 台**
- 如果 Mac Mini 占 70%，Jetson 类占 20%，其他占 10%，则 Jetson 类市场约 **1,800 台**

---

### 5.2 ClawBox 销量推测

**已知信息**：
- Planet Embedded 官网显示所有版本均为**预购状态**（pre-order）
- 无公开销量数据
- ClawJetty 首批限量 **200 台**

**推测**：
- ClawBox 可能采用类似的小批量策略（首批 100-500 台）
- 预购模式说明尚未大规模生产，可能在测试市场反应
- 如果首批 200 台，按 $750 计算，营收约 **$150,000**

---

### 5.3 市场挑战

| 挑战 | 说明 |
|------|------|
| **Mac Mini 竞争** | $599 的 Mac Mini 性能更强，品牌认知度高 |
| **价格敏感** | $750 对个人用户偏贵，企业用户可能直接买 Mac Mini |
| **OpenClaw 不稳定** | OpenClaw 本身还在快速迭代，硬件绑定风险高 |
| **DIY 文化** | OpenClaw 用户多为技术极客，更倾向 DIY |

---

## 六、ClawJetty 对比分析

ClawJetty 采用了不同的商业模式：

| 项目 | ClawJetty | ClawBox |
|------|-----------|---------|
| 硬件费用 | **$449**（12 个月承诺） | **$750**（一次性） |
| 订阅费用 | 包含 $60/月 AI 使用额度 | 无订阅，用户自付 API |
| 总成本（1 年） | $449 + $0（AI 已含） | $750 + $60-240（API） |
| 总成本（2 年） | $449 + $0 | $750 + $120-480 |
| 退出成本 | 提前取消需付 $449 设备费 | 无 |

**结论**：
- ClawJetty 的"硬件 + 订阅"模式更像 SaaS，降低了初始门槛
- ClawBox 的一次性付费更适合长期用户
- ClawJetty 的 $449 设备费可能接近成本价，通过 AI 使用额度赚钱

---

## 七、关键结论

1. **ClawBox BOM 成本约 $450**，售价 $750，毛利率 20-28%
2. **定价偏高**，比 Jetson Dev Kit 贵 $500，溢价来自"即插即用"
3. **市场规模有限**，推测首批 100-500 台，营收 $75K-375K
4. **面临 Mac Mini 强竞争**，$599 的 Mac Mini 性能更强
5. **ClawJetty 的订阅模式可能更有竞争力**，降低初始门槛

---

## 八、建议深挖方向

- [ ] Planet Embedded 的公司背景和融资情况
- [ ] ClawBox 实际销量和用户反馈
- [ ] Developer/Pro Edition 的具体配置和定价
- [ ] ClawJetty 的实际订阅用户数和留存率
- [ ] OpenClaw 硬件市场的增长趋势（Mac Mini 销量数据）

---

*Sources:*
- [Planet Embedded ClawBox 官网](https://planetembedded.com/en-au/products/clawbox-personal-ai-appliance)
- [NVIDIA Jetson Orin Nano Super 官方](https://www.nvidia.com/en-us/autonomous-machines/embedded-systems/jetson-orin/nano-super-developer-kit/)
- [Jetson Orin Nano Super $249 发布](https://jetsonhacks.com/2024/12/17/jetson-orin-nano-super-developer-kit/)
- [Seeed Studio A603 载板](https://www.seeedstudio.com/NVIDIAr-Jetson-Orintm-Nano-Developer-Kit-p-5617.html)
- [ClawJetty 官网](https://clawjetty.com/)
- [Tom's Hardware: OpenClaw 引发 Mac Mini 短缺](https://www.tomshardware.com/tech-industry/artificial-intelligence/openclaw-fueled-ordering-frenzy-creates-apple-mac-shortage)
- [AWS Builder: 开发者抢购 Mac Mini](https://builder.aws.com/content/399VbZq9tzAYguWfAHMtHBD6x8H/openclaw-the-ai-project-that-made-developers-rush-to-buy-mac-minis)
- [OpenClaw 硬件对比 GitHub Gist](https://gist.github.com/yalexx/4f594036b43120a5f3614b2cf83ccc05)
