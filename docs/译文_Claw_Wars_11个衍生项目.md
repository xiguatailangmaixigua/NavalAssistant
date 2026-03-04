# Claw Wars：11 个 OpenClaw 衍生项目

> 原文：[The Claw Wars: 11 OpenClaw Spin-Offs](https://www.blocmates.com/articles/the-claw-wars) | 作者：Emiri | 发布时间：2026-02-19

---

OpenClaw 迅速席卷全球，围绕它正在形成一个有趣的开发者亚文化。以 430,000 行代码为战场，让我们来看看"Claw Wars"。

## 什么是 OpenClaw

对于那些一直与世隔绝的人来说，[OpenClaw](https://www.blocmates.com/articles/how-not-to-go-broke-using-openclaw) 是一个 Agent，它连接所有主流 AI 模型（如 Claude、GPT、DeepSeek 等）到你的本地文件，并将它们接入邮件、Slack、Discord、Telegram、WhatsApp 等应用，让任何人都能创建 Agent 来自动化日常任务。

你最近看到的"Agent 现在是我的员工"这类讨论，就源自 OpenClaw。

它本质上是一个服务器软件，通过称为"Skills"的外部代码，在外部软件和 AI 模型之间传递信息。

最近，OpenClaw 创始人 Peter Steinberger 加入了 OpenAI，专注于个人 Agent 的发展。尽管如此，Sam Altman 表示 OpenClaw 将继续作为 OpenAI 支持的开源协议运行。

> Peter Steinberger 加入 OpenAI，推动下一代个人 Agent。他是一个天才，对未来超级智能 Agent 之间的交互有很多惊人的想法……
> — Sam Altman (@sama) 2026 年 2 月 15 日

---

## Claw Wars 的根源

尽管 OpenClaw 是病毒式传播的热门项目，但它充满了问题——用户、开发者和安全研究人员都指出了这一点。

那么，是什么问题催生了这个亚文化？

### 安全隐患

OpenClaw 是一个极其庞大的系统。

50+ 个模块、400K+ 行代码、8 个配置管理文件、45+ 个依赖项。

用通俗的话说，这意味着巨大的攻击面。审计如此庞大的系统非常困难，也意味着存在大量潜在攻击向量。

作为无法审计代码的用户，你没有办法安心地在自己的电脑上运行它。攻击可能随时从任何节点发生，而你对此无能为力。

此外，OpenClaw 在宿主机上拥有近乎无限的权限。这意味着它可以访问一切，并可以执行任何操作。

Agent 在设备上失控或被黑客操纵的可能性，对任何人来说都是巨大的风险。

**除非你技术非常过硬，否则在你的设备上运行 OpenClaw 是一个重大风险。**

### 硬件成本

硬件成本也构成了显著的进入门槛。

OpenClaw 需要 Mac Mini 或同等服务器才能流畅运行，这对大多数人来说并不现实。

考虑到安全隐患，很多人不得不购买一台单独的设备来运行它，这使得门槛更高。

还有在 VPS 上运行的替代方案，但设置非常困难。

要实现真正的规模化，硬件要求可能需要降低。

### 生产就绪度

尽管病毒式传播，OpenClaw 在技术上仍有很多潜在用例无法支持。

由于它是单机助手，不适合企业级解决方案或多租户使用。

这实际上将大量潜在用户排除在平台之外。

以此为背景，让我们深入了解围绕 OpenClaw 形成的亚文化。

---

## Claw Wars 中的项目

### 1. NanoClaw

由 [Gavriel Cohen](https://x.com/Gavriel_Cohen) 创建，NanoClaw 是 OpenClaw 的安全优先重写版本。

将 430K 行代码压缩到仅 **500 行**，NanoClaw 的主要目标是制作一个不给 AI Agent 无限制访问权限的版本，从而避免大量潜在漏洞/攻击。

> OpenClaw 的安全问题是真实且严重的。
>
> 一个 8 周内构建的 350K+ 行代码项目，根本无法保证安全。攻击面太大，架构太复杂。
>
> 我构建了 NanoClaw，让它足够简单，你可以审查所有代码……
> — Gavriel Cohen (@Gavriel_Cohen) 2026 年 2 月 3 日

NanoClaw 在隔离的 Linux 容器中运行每个 Agent，因此它只能访问你（Agent 创建者）明确允许的文件夹。

它以 WhatsApp 为主，但可以轻松添加其他渠道。

该产品已在创建者的公司 Qwibit 中用于销售管道。Agent 名叫"Andy"。

### 2. PicoClaw

[PicoClaw](https://github.com/sipeed/picoclaw) 以速度和成本效率为理念构建。

由硬件公司 [Sipeed](https://x.com/SipeedIO) 创建，使用 Go 语言编写。它允许用户在 **$10 的 RISC-V 设备上运行 Agent，内存不到 10MB**。

启动时间不到一秒，支持 Discord 和 Telegram 等所有主要渠道，**95% 的代码实际上由 AI 编写**。

已被证明非常成功，几天内就获得了 **5K+ GitHub Stars**。

### 3. MimiClaw

[MimiClaw](https://x.com/mimiclaw) 可以理解为在 $5 微控制器上运行的 OpenClaw。

它设计用于 ESP32-S3 开发板，仅需 10MB 空闲 RAM。这是一个用 C 语言编写的轻量级助手，代码量比 OpenClaw **小 99%**。

它充当 Telegram 和 Claude LLM 之间的网关。

### 4. MiniClaw

[MiniClaw](https://github.com/8421bit/MiniClaw) 是为小型模型设计的轻量级 AI Agent 基础设施，同时提供企业级功能。

它是 OpenClaw 的生产导向版本，具有 Web 仪表板、插件系统、沙箱和监控等功能。

### 5. Mini-Claw

没错，你没看错，有两个"mini"——用连字符区分。

[Mini-Claw](https://github.com/htlin222/mini-claw) 是一个 Telegram Bot，连接你现有的 Claude Pro/Max 或 ChatGPT Plus 订阅来驱动 Agent。

核心理念是消除 API 成本和技术麻烦，因为不需要单独的 API Key。

### 6. ZeroClaw

由 ZeroClaw Labs 创建，使用 Rust 构建，[ZeroClaw](https://github.com/zeroclaw-labs/zeroclaw) 采用安全优先的方法。

它几乎瞬间启动，仅需不到 **5MB RAM**。可以在 RISC-V、ARM 和 ESP32 等硬件上运行。

支持超过 **22 个 AI 模型**，并具有一系列安全优先的特性：

- 仅绑定 localhost
- 一次性配对码
- 文件系统沙箱
- 一条命令导入现有 OpenClaw 记忆

### 7. ZeptoClaw

[ZeptoClaw](https://github.com/qhkm/zeptoclaw) 是用 5MB Rust 编写的超轻量 AI Agent 框架。

速度极快，仅需 **6MB RAM**。ZeptoClaw 的主要关注点是**生产环境的多租户部署**。

### 8. TinyClaw

由 Jian Liao 创建，已积累超过 **1.3K GitHub Stars**，TinyClaw 本质上是用 **400 行 Shell 脚本**实现的 OpenClaw。

> 介绍 TinyClaw 🦞 400 行代码的 OpenClaw
>
> OpenClaw 很棒，但它总是崩溃。
>
> 所以我用 Claude Code 和 tmux，仅用约 400 行 Shell 脚本重新创建了 OpenClaw。
>
> 一切正常！WhatsApp 渠道、心跳系统、定时任务，而且它使用你的……
> — jian (@jianxliao) 2026 年 2 月 9 日

它支持多个 Agent，可以通过名称在各种渠道和模型中寻址。两行命令安装，即可上线。

TinyClaw 最酷的功能之一是**自我修复**。出现问题时，它会自行修复并重启。有一个 Agent 连续运行了 3 天，无需任何人工维护干预。

### 9. Kimi Claw

这是一个将在浏览器中运行的 Agent，基于 [Kimi](https://x.com/Kimi_Moonshot)，24/7 可用。

它具有：

- 接入 ClawHub
- 40GB 云存储
- 专业级搜索，可直接从 Yahoo Finance 获取数据
- 可连接到 [Kimi.com](http://kimi.com/) 或桥接到 Telegram 等其他应用

### 10. Supermemory

[Supermemory](https://x.com/supermemory) 是 LLM 的上下文引擎。核心理念是添加一个记忆层，让 LLM 或 Agent 保留用户上下文，并基于此迭代以提供更好的体验。

OpenClaw 本身存在严重的记忆问题。这最终阻碍了它在用户使用 Agent 处理所有任务时提供最佳体验。

Supermemory 提供 OpenClaw 插件，让你用 OpenClaw 构建的 Agent 也拥有上下文和记忆，能够持续适应、进化，并更贴合你的偏好。

### 11. Larry Skill

Larry Skill 是使用 OpenClaw 构建的**专门用于营销**的 Agent。

> https://t.co/8FoiiD4X67
> — Oliver Henry (@oliverhenry) 2026 年 2 月 17 日

它可以：编写病毒式文案、创建 TikTok 幻灯片、以草稿形式发布到 TikTok、撰写 X 文章、从表现数据中学习、给你商业反馈。它基本上是一个一人（或者说一 Agent）营销团队。

Larry Skill 对所有人开放使用和迭代，所以如果你喜欢的项目很快被"Larry 化"了，不要惊讶。

---

## Claw Wars 总结

请注意，这仅仅是开始。

OpenClaw 成为热门话题还不到一个月，你已经看到它成为一整套 Agent 应用的基础平台。

这会是下个月就消亡的风潮吗？有可能。但当你看到如此强劲的开发者活动围绕某个东西有机地形成时，你必须转过头来关注。

我们肯定会持续跟踪，而且我们可能也遗漏了一些项目。

所以请告诉我们我们遗漏了哪些，然后回答那个始终萦绕的问题：**谁将在 Claw Wars 中胜出？**

---

**注意**：*这项技术仍然非常新生，完全未经实战检验。使用 OpenClaw 或其任何衍生品或相关工具都存在重大风险。如果你不知道自己在做什么，请小心。始终确保在单独的设备上操作，而不是你的个人电脑。注意安全。*

---

*来源：[blocmates](https://www.blocmates.com/articles/the-claw-wars)*
