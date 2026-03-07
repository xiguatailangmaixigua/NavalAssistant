# Moltybox 数据追踪方案

基于 Analytics Tracking Skill 创建

*创建时间: 2026-03-03*

---

## 业务背景

**关键决策**:
- 哪些渠道带来最多预订？
- 落地页哪个部分转化率最高？
- 用户从哪里流失？
- 哪些内容驱动最多流量？

**核心转化**:
- 主要：完成预订（¥699）
- 次要：邮件订阅、加入社区

**技术栈**:
- 官网：静态站点（www.moltybox.ai）
- 工具：GA4 + Google Tag Manager（GTM）

---

## 核心原则

1. **Track for Decisions, Not Data** - 每个事件都要能指导决策
2. **Start with the Questions** - 从问题出发，反推需要追踪什么
3. **Name Things Consistently** - 统一命名规范
4. **Maintain Data Quality** - 数据质量 > 数据数量

---

## 追踪计划（Tracking Plan）

### 命名规范

**格式**: `object_action`
- 小写 + 下划线
- 具体：`cta_hero_clicked` 而不是 `button_clicked`
- 上下文放在属性中，不在事件名中

---

### 1. 页面浏览事件

| Event | Properties | Trigger | 决策用途 |
|-------|------------|---------|----------|
| page_viewed | page_title, page_path, referrer, utm_source, utm_medium, utm_campaign | 页面加载 | 哪些页面最受欢迎 |

---

### 2. CTA 点击事件

| Event | Properties | Trigger | 决策用途 |
|-------|------------|---------|----------|
| cta_hero_clicked | button_text, page_path | 首屏「立即预订」按钮 | 首屏转化效果 |
| cta_pricing_clicked | button_text, page_path | 定价区「立即预订」按钮 | 定价信息是否有效 |
| cta_final_clicked | button_text, page_path | 页尾「立即预订」按钮 | 用户是否看完全页 |
| cta_learn_more_clicked | button_text, section | 各「了解更多」按钮 | 哪些功能最吸引人 |

---

### 3. 转化事件

| Event | Properties | Trigger | 决策用途 |
|-------|------------|---------|----------|
| preorder_started | source, utm_campaign | 进入预订流程 | 预订漏斗入口 |
| preorder_completed | order_value, payment_method, source, utm_campaign | 完成支付 | 实际转化 |
| preorder_abandoned | step, reason | 离开预订流程 | 哪一步流失 |
| email_subscribed | source, page_path | 提交邮件订阅 | 邮件获取效果 |
| community_joined | platform (discord/telegram) | 点击加入社区 | 社区获取效果 |

---

### 4. 内容互动事件

| Event | Properties | Trigger | 决策用途 |
|-------|------------|---------|----------|
| section_viewed | section_name, page_path | 滚动到各区域 | 哪些内容被看到 |
| feature_card_clicked | feature_name | 点击功能卡片 | 哪些功能最感兴趣 |
| usecase_card_clicked | usecase_name | 点击使用案例 | 哪类用户最多 |
| faq_expanded | question | 展开 FAQ | 用户最关心什么问题 |
| comparison_viewed | competitor | 查看对比表 | 竞品对比是否有效 |
| demo_video_played | video_name, duration | 播放演示视频 | 视频内容效果 |
| demo_video_completed | video_name | 视频播放完成 | 视频完播率 |

---

### 5. 外部链接事件

| Event | Properties | Trigger | 决策用途 |
|-------|------------|---------|----------|
| outbound_link_clicked | url, link_text | 点击外部链接 | 用户流向 |
| docs_link_clicked | page_path | 点击文档链接 | 技术文档需求 |
| github_link_clicked | repo_name | 点击 GitHub 链接 | 开发者兴趣 |

---

## UTM 参数规范

### UTM 命名规范

| 参数 | 用途 | 示例 |
|------|------|------|
| utm_source | 流量来源 | twitter, xiaohongshu, zhihu, email, producthunt |
| utm_medium | 流量媒介 | social, cpc, email, referral |
| utm_campaign | 活动名称 | preorder_launch, beta_invite, blogger_review |
| utm_content | 内容标识 | hero_cta, thread_1, email_3 |
| utm_term | 关键词 | ai_agent, self_hosted |

### UTM 链接模板

**Twitter 帖子**:
```
https://www.moltybox.ai?utm_source=twitter&utm_medium=social&utm_campaign=preorder_launch&utm_content=thread_week1
```

**小红书**:
```
https://www.moltybox.ai?utm_source=xiaohongshu&utm_medium=social&utm_campaign=preorder_launch&utm_content=unboxing_post
```

**邮件**:
```
https://www.moltybox.ai?utm_source=email&utm_medium=email&utm_campaign=welcome_sequence&utm_content=email_1
```

**博主评测**:
```
https://www.moltybox.ai?utm_source=blogger&utm_medium=referral&utm_campaign=blogger_review&utm_content=snazzy_labs
```

**Product Hunt**:
```
https://www.moltybox.ai?utm_source=producthunt&utm_medium=referral&utm_campaign=ph_launch
```

---

## GA4 配置

### 1. 基础设置

```html
<!-- Google Tag Manager -->
<script>
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;
j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-XXXXXXX');
</script>
```

### 2. 自定义事件推送（dataLayer）

```javascript
// CTA 点击
dataLayer.push({
  event: 'cta_clicked',
  button_text: '立即预订',
  location: 'hero',
  page_path: window.location.pathname
});

// 预订完成
dataLayer.push({
  event: 'preorder_completed',
  order_value: 699,
  payment_method: 'alipay',
  currency: 'CNY'
});

// 邮件订阅
dataLayer.push({
  event: 'email_subscribed',
  source: 'landing_page',
  page_path: window.location.pathname
});

// 区域浏览（滚动追踪）
dataLayer.push({
  event: 'section_viewed',
  section_name: 'pricing',
  page_path: window.location.pathname
});

// FAQ 展开
dataLayer.push({
  event: 'faq_expanded',
  question: '我需要懂编程吗？'
});

// 视频播放
dataLayer.push({
  event: 'demo_video_played',
  video_name: 'telegram_demo',
  duration: 30
});
```

### 3. GA4 自定义维度

在 GA4 管理后台配置以下自定义维度：

| 维度名称 | 范围 | 参数名 |
|----------|------|--------|
| Button Text | Event | button_text |
| Section Name | Event | section_name |
| Feature Name | Event | feature_name |
| Payment Method | Event | payment_method |
| Video Name | Event | video_name |

### 4. GA4 转化事件

将以下事件标记为转化：
- ✅ `preorder_completed`（预订完成）
- ✅ `preorder_started`（开始预订）
- ✅ `email_subscribed`（邮件订阅）
- ✅ `community_joined`（加入社区）

---

## 转化漏斗

### 预订漏斗

```
访问落地页（page_viewed）
    ↓
查看定价（section_viewed: pricing）
    ↓
点击预订（cta_pricing_clicked）
    ↓
进入预订流程（preorder_started）
    ↓
完成支付（preorder_completed）
```

**关键指标**:
- 页面 → 定价区查看率：50%+
- 定价区 → 点击预订：10%+
- 点击预订 → 开始预订：80%+
- 开始预订 → 完成支付：60%+
- 整体转化率（页面 → 预订）：2%+

### 邮件漏斗

```
访问落地页（page_viewed）
    ↓
查看订阅区域（section_viewed: subscribe）
    ↓
提交邮件（email_subscribed）
```

**关键指标**:
- 页面 → 邮件订阅：5%+

---

## Dashboard 报表设计

### 1. 概览 Dashboard

**核心指标卡片**:
- 今日访客数（UV）
- 今日预订数
- 今日邮件订阅数
- 今日转化率

**趋势图表**:
- 每日访客量趋势（7 天）
- 每日预订量趋势（7 天）
- 渠道来源分布（饼图）
- 转化漏斗（漏斗图）

### 2. 渠道 Dashboard

**按渠道细分**:
| 渠道 | 访客 | 预订 | 转化率 | CPA |
|------|------|------|--------|-----|
| Twitter | - | - | - | - |
| 小红书 | - | - | - | - |
| 知乎 | - | - | - | - |
| 邮件 | - | - | - | - |
| 博主 | - | - | - | - |
| 直接访问 | - | - | - | - |

### 3. 内容 Dashboard

**落地页分析**:
- 各区域查看率（热力图）
- CTA 点击率对比
- FAQ 展开率排名
- 视频播放率和完播率

### 4. 邮件 Dashboard

**邮件序列表现**:
| 邮件 | 打开率 | 点击率 | 退订率 |
|------|--------|--------|--------|
| 欢迎邮件 | - | - | - |
| 痛点邮件 | - | - | - |
| 解决方案邮件 | - | - | - |
| 案例邮件 | - | - | - |
| 限时优惠邮件 | - | - | - |

---

## 验证清单

### 上线前验证

- [ ] GA4 属性已创建
- [ ] GTM 容器已安装
- [ ] 页面浏览追踪正常
- [ ] 所有 CTA 事件触发正确
- [ ] 预订转化事件触发正确
- [ ] 邮件订阅事件触发正确
- [ ] UTM 参数正确传递
- [ ] 自定义维度已配置
- [ ] 转化事件已标记
- [ ] 实时报告验证通过

### 每周检查

- [ ] 事件数据正常（无异常波动）
- [ ] 转化漏斗数据完整
- [ ] UTM 参数无拼写错误
- [ ] 无重复事件触发
- [ ] 数据与支付系统一致

---

## 总结

这个数据追踪方案基于 Analytics Tracking Skill 的核心原则：

1. **Track for Decisions** - 每个事件都对应一个业务决策
2. **统一命名规范** - `object_action` 格式，小写下划线
3. **完整的 UTM 体系** - 每个渠道、每个活动可追溯
4. **转化漏斗** - 从页面访问到预订完成的完整路径
5. **可操作的 Dashboard** - 概览、渠道、内容、邮件四个维度

**关键追踪事件**: 25 个核心事件，覆盖页面浏览、CTA 点击、转化、内容互动、外部链接 5 大类

**核心转化目标**:
- 预订完成（preorder_completed）
- 邮件订阅（email_subscribed）
- 社区加入（community_joined）

