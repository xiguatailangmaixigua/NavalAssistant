# X 抓取流程梳理（当前实现）

本文说明仓库里“抓取 X(Twitter) 信息”的**当前实际流程**，以及相关分支与限制。

## 1. 主流程（日/周报）

入口：`run_mission.py`  
核心调用链：

1. `run_mission.py` 调用 `fetch_all_sources(limit_per_source=...)`
2. `fetch_unified_intel.py` 在 `GROK_AVAILABLE=True` 时执行：
   - `fetch_grok_intel("AI Agents, LLM, Tech Startups")`
3. `src/sensors/x_grok_sensor.py` 通过 HTTP 请求调用 Grok Chat Completions 接口
4. 返回内容经过 `validate_grok_report(...)` 做链接校验后写入 `intel["social"]`
5. `generate_report(...)` 渲染到日报 `## 🐦 社交热议 (Social)` 区块

简图：

```text
run_mission.py
  -> fetch_unified_intel.fetch_all_sources()
      -> fetch_grok_intel(query)
          -> POST XAI_BASE_URL (model/messages)
      -> validate_grok_report(markdown)
      -> intel["social"].append(...)
  -> generate_report(...)
  -> reports/daily_briefings/Morning_Report_*.md
```

## 2. Grok 调用细节

文件：`src/sensors/x_grok_sensor.py`

- 读取环境变量：
  - `XAI_API_KEY`
  - `XAI_BASE_URL`（默认 `https://api.x.ai/v1/chat/completions`）
  - `XAI_MODEL`（默认 `grok-beta`）
- 请求格式：`model + messages(system/user) + temperature=0.5 + stream=False`
- 两种 prompt 模式：
  - 默认模式：围绕 query 做“近24小时”趋势总结（中文输出）
  - `override_prompt` 模式：严格按外部传入提示词执行
- 失败处理：
  - 缺 key：返回 `"Error: No API Key."`
  - HTTP 异常：返回 `⚠️ API Error...`
  - 连接异常：返回 `⚠️ Connection Error...`

## 3. 反幻觉链接校验

文件：`fetch_unified_intel.py` + `src/utils/verifier.py`

- `validate_grok_report(...)` 会提取 markdown 链接并逐个校验
- 跳过域名：`twitter.com`、`x.com`、`weibo.com`、`xiaohongshu.com`
- 其他链接用 `verify_link(url)`：
  - 先 `HEAD`
  - 非 200/404 再尝试 `GET`
  - 失败则在原链接后追加 `**(⚠️ 链接验证失败/404)**`

## 4. 其他与 X 相关的分支

### 4.1 Product Hunt Top3 舆情核查（通过 Grok）

文件：`fetch_unified_intel.py`

- 在抓取 Product Hunt 后，对前 3 个产品分别调用一次：
  - `fetch_grok_intel(f"PH: {p.name}", override_prompt=grok_prompt)`
- 产出写入产品条目的 `grok_review` 字段，最终显示在 Product Gems 区块。

### 4.2 Web3 Alpha Radar（通过 Grok）

文件：`run_alpha_radar.py`

- 使用自定义 prompt（Solana/AI Agent/Trading Bot）调用：
  - `fetch_grok_intel("Solana AI Agent GitHub", override_prompt=prompt)`
- 对返回中的链接再做一次校验后，输出到 `reports/web3/Alpha_Leak_*.md`

### 4.3 旧的浏览器缓存式 X 传感器（当前主流程未使用）

文件：`src/sensors/x_twitter.py`

- 该模块设计为“Agent 浏览器抓取 + 本地缓存 `src/data/x_cache.json`”
- 提供 `get_scrape_instructions(...)` 给浏览器子代理执行
- **当前 `run_mission.py` / `fetch_unified_intel.py` 未接入该模块**

## 5. 当前状态结论

- 现在“X 抓取”的主实现是：**Grok API 间接获取 + 本地链接校验 + 报告渲染**。
- 并非直接调用 X 官方 API，也不是直接爬 X 页面（主流程）。
- 你当前维护的 `x_prompt.md` / `x_prompt_v2.md` 还未被代码引用；如需生效，需要把读取逻辑接到 `fetch_grok_intel(..., override_prompt=...)` 的调用路径中。
