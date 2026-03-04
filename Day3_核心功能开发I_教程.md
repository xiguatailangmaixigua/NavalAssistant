# Day 3：核心功能开发 I - 详细教程

## 📋 今日目标概览

今天你将扮演**全栈工程师**的角色，完成以下核心任务：
1. 搭建前后端项目框架
2. 开发 SEO Agent 的三个核心模块（关键词研究、竞品分析、排名追踪）
3. 开发 API 接口并测试

**预计用时**：7 小时
**产出文件**：完整的代码仓库（前端 + 后端）
**OpenClaw Agent 使用**：2 个

---

## 🎯 为什么这一天很重要？

今天是从"纸上谈兵"到"真刀真枪"的转折点：
- **项目框架**：好的开始是成功的一半，框架搭好了后面开发会很顺
- **核心功能**：SEO Agent 是产品的灵魂，必须能跑起来
- **API 接口**：前后端分离的桥梁，接口设计好了前端开发会很快

---

## 📦 准备工作

### 1. 检查开发环境

```bash
# 检查 Node.js 版本（前端需要）
node --version  # 应该 >= 18.0.0

# 检查 Python 版本（后端需要）
python --version  # 应该 >= 3.10

# 检查 Git
git --version

# 检查 OpenClaw
python -c "from openclaw import Agent; print('OpenClaw ready!')"
```

如果 Node.js 版本太低：
```bash
# 用 nvm 安装最新 LTS 版本
nvm install 20
nvm use 20
```

如果 Python 版本太低：
```bash
# macOS 用 Homebrew
brew install python@3.11
```

### 2. 准备 API Keys

确保你有以下 API Keys（Day 2 应该已经准备好了）：
- **OpenAI API Key**：用于 Agent 的 LLM 能力
- **SerpAPI Key**：用于 Google 搜索结果抓取（注册地址：https://serpapi.com）
- **Supabase 信息**：数据库连接

```bash
# 检查 .env 文件是否存在
cat .env
```

如果没有，创建一个：
```bash
cat > .env << 'EOF'
# OpenAI
OPENAI_API_KEY=sk-xxx

# SerpAPI
SERPAPI_KEY=xxx

# Supabase
SUPABASE_URL=https://xxx.supabase.co
SUPABASE_ANON_KEY=eyJxxx
DATABASE_URL=postgresql://postgres:密码@db.xxx.supabase.co:5432/postgres

# Redis
REDIS_URL=redis://localhost:6379

# 应用配置
APP_ENV=development
APP_SECRET_KEY=your-random-secret-key-change-this
EOF
```

### 3. 创建工作目录

```bash
cd /Users/zhouqingyi/repos/Intel_Briefing/clawhub_project
mkdir -p day3_development
cd day3_development
```

---

## 🏗 任务 1：搭建项目框架（1.5小时）

### 目标
初始化前后端项目，配置开发环境，确保能运行。

### 步骤 1.1：初始化后端项目（30分钟）

**创建后端目录结构**：

```bash
# 创建后端项目
mkdir clawhub-backend
cd clawhub-backend

# 创建虚拟环境
python -m venv venv
source venv/bin/activate  # macOS/Linux
# venv\Scripts\activate   # Windows

# 创建项目结构
mkdir -p app/{api,core,models,services,agents}
touch app/__init__.py
touch app/api/__init__.py
touch app/core/__init__.py
touch app/models/__init__.py
touch app/services/__init__.py
touch app/agents/__init__.py
```

**目录结构解释**：
```
clawhub-backend/
├── app/
│   ├── __init__.py          # Python 包标识
│   ├── main.py              # FastAPI 应用入口
│   ├── api/                 # API 路由
│   │   ├── __init__.py
│   │   ├── auth.py          # 认证接口
│   │   ├── agents.py        # Agent 接口
│   │   └── seo.py           # SEO 数据接口
│   ├── core/                # 核心配置
│   │   ├── __init__.py
│   │   ├── config.py        # 环境变量和配置
│   │   ├── database.py      # 数据库连接
│   │   └── security.py      # 安全相关（JWT等）
│   ├── models/              # 数据模型
│   │   ├── __init__.py
│   │   ├── user.py          # 用户模型
│   │   ├── agent.py         # Agent 模型
│   │   └── seo_data.py      # SEO 数据模型
│   ├── services/            # 业务逻辑
│   │   ├── __init__.py
│   │   ├── auth_service.py  # 认证逻辑
│   │   └── agent_service.py # Agent 管理逻辑
│   └── agents/              # OpenClaw Agent 定义
│       ├── __init__.py
│       ├── keyword_agent.py     # 关键词研究 Agent
│       ├── competitor_agent.py  # 竞品分析 Agent
│       └── ranking_agent.py     # 排名追踪 Agent
├── requirements.txt         # Python 依赖
├── .env                     # 环境变量
└── Dockerfile               # Docker 部署文件
```

**安装依赖**：

```bash
# 创建 requirements.txt
cat > requirements.txt << 'EOF'
# Web 框架
fastapi==0.109.0
uvicorn[standard]==0.27.0

# 数据库
sqlalchemy==2.0.25
alembic==1.13.1
asyncpg==0.29.0
supabase==2.3.4

# 认证
python-jose[cryptography]==3.3.0
passlib[bcrypt]==1.7.4

# Agent 框架
openclaw==0.2.0

# HTTP 请求
httpx==0.27.0
beautifulsoup4==4.12.3

# 工具
python-dotenv==1.0.1
pydantic==2.5.3
pydantic-settings==2.1.0

# 任务队列（后期使用）
celery==5.3.6
redis==5.0.1
EOF

# 安装依赖
pip install -r requirements.txt
```

**小白提示**：如果安装失败，常见原因：
1. 网络问题 → 换一个 pip 源：`pip install -r requirements.txt -i https://pypi.tuna.tsinghua.edu.cn/simple`
2. 版本冲突 → 去掉版本号限制，让 pip 自动选择
3. 编译失败 → 可能缺少系统依赖，看报错信息安装

**创建核心配置文件**：

```python
# app/core/config.py

from pydantic_settings import BaseSettings
from typing import Optional

class Settings(BaseSettings):
    """应用配置，从 .env 文件读取"""

    # 应用配置
    APP_ENV: str = "development"
    APP_SECRET_KEY: str = "change-this-in-production"
    APP_NAME: str = "ClawHub"
    API_VERSION: str = "v1"

    # 数据库
    DATABASE_URL: str = "postgresql://localhost:5432/clawhub"
    SUPABASE_URL: Optional[str] = None
    SUPABASE_ANON_KEY: Optional[str] = None

    # OpenAI
    OPENAI_API_KEY: Optional[str] = None

    # SerpAPI
    SERPAPI_KEY: Optional[str] = None

    # Redis
    REDIS_URL: str = "redis://localhost:6379"

    # JWT 配置
    JWT_SECRET_KEY: str = "jwt-secret-change-this"
    JWT_ALGORITHM: str = "HS256"
    JWT_EXPIRATION_HOURS: int = 24

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"

# 创建全局配置实例
settings = Settings()
```

**解释**：
- `BaseSettings` 是 Pydantic 提供的类，会自动从 `.env` 文件读取环境变量
- `Optional[str]` 表示这个变量可以为空
- `Config.env_file` 指定从哪个文件读取配置

**创建 FastAPI 应用入口**：

```python
# app/main.py

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings

# 创建 FastAPI 应用
app = FastAPI(
    title="ClawHub API",
    description="SEO Agent 平台 API",
    version="0.1.0",
    docs_url="/docs",        # Swagger UI 文档地址
    redoc_url="/redoc"       # ReDoc 文档地址
)

# 配置 CORS（跨域请求）
# 这样前端才能调用后端 API
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",       # Next.js 开发服务器
        "https://clawhub.vercel.app",  # 生产环境
    ],
    allow_credentials=True,
    allow_methods=["*"],  # 允许所有 HTTP 方法
    allow_headers=["*"],  # 允许所有请求头
)

# 健康检查接口
@app.get("/")
async def root():
    return {
        "message": "ClawHub API is running!",
        "version": "0.1.0",
        "docs": "/docs"
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

# 导入并注册路由
# 这些文件我们后面会创建
# from app.api import auth, agents, seo
# app.include_router(auth.router, prefix="/api/v1/auth", tags=["认证"])
# app.include_router(agents.router, prefix="/api/v1/agents", tags=["Agent"])
# app.include_router(seo.router, prefix="/api/v1/seo", tags=["SEO"])
```

**测试后端是否能运行**：

```bash
# 启动后端服务
uvicorn app.main:app --reload --port 8000

# 在另一个终端测试
curl http://localhost:8000/
# 应该返回：{"message":"ClawHub API is running!","version":"0.1.0","docs":"/docs"}

# 打开浏览器访问 http://localhost:8000/docs
# 你会看到自动生成的 API 文档
```

**小白提示**：`--reload` 参数表示代码修改后自动重启，开发时很方便。

### 步骤 1.2：初始化前端项目（30分钟）

```bash
# 回到 day3_development 目录
cd ..

# 创建 Next.js 项目
# 交互式问题选择：
#   TypeScript: Yes
#   ESLint: Yes
#   Tailwind CSS: Yes
#   src/ directory: Yes
#   App Router: Yes
#   import alias: 保持默认 @/*
npx create-next-app@latest clawhub-frontend --typescript --tailwind --eslint --app --src-dir

cd clawhub-frontend
```

**安装前端依赖**：

```bash
# UI 组件库
npx shadcn-ui@latest init
# 选择：
#   Style: Default
#   Base color: Slate
#   CSS variables: Yes

# 安装常用 shadcn 组件
npx shadcn-ui@latest add button card input label tabs dialog toast

# 安装其他依赖
npm install @tanstack/react-query    # 数据请求
npm install axios                     # HTTP 客户端
npm install recharts                  # 图表库
npm install lucide-react             # 图标库
npm install next-auth                # 认证
npm install zustand                  # 状态管理
```

**每个库的作用**：
- **shadcn/ui**：高质量的 UI 组件，开箱即用
- **react-query**：数据请求和缓存，比 useEffect+fetch 好用 10 倍
- **axios**：HTTP 客户端，比 fetch API 方便
- **recharts**：React 图表库，做数据可视化
- **lucide-react**：漂亮的图标库
- **next-auth**：Next.js 官方认证方案
- **zustand**：超轻量级状态管理，比 Redux 简单很多

**前端项目结构**：

```
clawhub-frontend/
├── src/
│   ├── app/                     # 页面路由（App Router）
│   │   ├── layout.tsx           # 全局布局
│   │   ├── page.tsx             # 首页（落地页）
│   │   ├── dashboard/           # 仪表盘
│   │   │   ├── page.tsx
│   │   │   └── layout.tsx
│   │   ├── marketplace/         # Agent 市场
│   │   │   └── page.tsx
│   │   ├── agent/               # Agent 详情
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   └── auth/                # 登录注册
│   │       ├── login/
│   │       │   └── page.tsx
│   │       └── register/
│   │           └── page.tsx
│   ├── components/              # 可复用组件
│   │   ├── ui/                  # shadcn 组件
│   │   ├── layout/              # 布局组件
│   │   │   ├── Header.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── Footer.tsx
│   │   ├── dashboard/           # 仪表盘组件
│   │   │   ├── StatsCard.tsx
│   │   │   └── Chart.tsx
│   │   └── agent/               # Agent 相关组件
│   │       ├── AgentCard.tsx
│   │       └── AgentRunner.tsx
│   ├── lib/                     # 工具函数
│   │   ├── api.ts               # API 调用封装
│   │   ├── utils.ts             # 通用工具
│   │   └── store.ts             # 状态管理
│   └── types/                   # TypeScript 类型定义
│       └── index.ts
├── public/                      # 静态资源
├── tailwind.config.ts
├── next.config.js
└── package.json
```

**创建 API 调用封装**：

```typescript
// src/lib/api.ts

import axios from 'axios';

// 创建 axios 实例
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1',
  timeout: 30000, // 30 秒超时（Agent 运行可能需要时间）
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器：自动添加 Token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// 响应拦截器：统一处理错误
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      // Token 过期，跳转登录页
      localStorage.removeItem('token');
      window.location.href = '/auth/login';
    }
    return Promise.reject(error);
  }
);

// ============ API 方法 ============

// 认证
export const authAPI = {
  register: (data: { email: string; password: string; name: string }) =>
    api.post('/auth/register', data),
  login: (data: { email: string; password: string }) =>
    api.post('/auth/login', data),
  me: () => api.get('/users/me'),
};

// Agent
export const agentAPI = {
  list: (params?: { category?: string; page?: number }) =>
    api.get('/agents', { params }),
  get: (id: string) => api.get(`/agents/${id}`),
  run: (id: string, input: Record<string, any>) =>
    api.post(`/agents/${id}/run`, { input }),
  getRunResult: (runId: string) => api.get(`/agents/runs/${runId}`),
};

// SEO 数据
export const seoAPI = {
  getKeywords: (params?: { page?: number }) =>
    api.get('/seo/keywords', { params }),
  getRankings: () => api.get('/seo/rankings'),
  getCompetitors: () => api.get('/seo/competitors'),
};

export default api;
```

**测试前端是否能运行**：

```bash
# 启动前端开发服务器
npm run dev

# 打开浏览器访问 http://localhost:3000
# 你应该看到 Next.js 的默认页面
```

### 步骤 1.3：初始化 Git 仓库（10分钟）

```bash
# 回到 day3_development 目录
cd ..

# 初始化 Git 仓库
git init clawhub
cd clawhub

# 把前后端代码复制进来（或者直接在这里创建）
# 创建 .gitignore
cat > .gitignore << 'EOF'
# Python
__pycache__/
*.py[cod]
venv/
.env

# Node.js
node_modules/
.next/
.env.local

# IDE
.vscode/
.idea/

# OS
.DS_Store
Thumbs.db
EOF

# 第一次提交
git add .
git commit -m "初始化 ClawHub 项目框架"
```

### 步骤 1.4：集成 OpenClaw SDK（20分钟）

```python
# app/agents/base.py
# 这是所有 Agent 的基类

from openclaw import Agent, Task, Crew
from app.core.config import settings
import os

# 设置 OpenAI API Key
os.environ["OPENAI_API_KEY"] = settings.OPENAI_API_KEY or ""

class BaseAgent:
    """所有 Agent 的基类"""

    def __init__(self, name: str, role: str, goal: str, tools: list = None):
        self.agent = Agent(
            name=name,
            role=role,
            goal=goal,
            backstory=f"你是 ClawHub 平台的 {role}，专注于 {goal}",
            tools=tools or [],
            verbose=True
        )

    def run(self, task_description: str, expected_output: str = "分析报告") -> str:
        """运行 Agent 并返回结果"""
        task = Task(
            description=task_description,
            agent=self.agent,
            expected_output=expected_output
        )

        crew = Crew(
            agents=[self.agent],
            tasks=[task],
            verbose=True
        )

        result = crew.kickoff()
        return str(result)
```

**解释**：
- `BaseAgent` 是一个基类，所有具体的 Agent（关键词研究、竞品分析等）都继承它
- `run()` 方法封装了 OpenClaw 的 Agent → Task → Crew 流程
- 这样写的好处：后续创建新 Agent 时代码更简洁

### ✅ 任务 1 检查清单

- [ ] 后端项目已创建，`uvicorn` 能启动
- [ ] 前端项目已创建，`npm run dev` 能运行
- [ ] Git 仓库已初始化
- [ ] OpenClaw SDK 已集成
- [ ] `.env` 文件已配置
- [ ] 浏览器能访问 `http://localhost:8000/docs`（后端）
- [ ] 浏览器能访问 `http://localhost:3000`（前端）

---

## 🤖 任务 2：开发 SEO Agent 核心模块（4小时）

### 目标
开发三个核心 SEO Agent 模块：关键词研究、竞品 SEO 分析、排名追踪。

### 步骤 2.1：关键词研究 Agent（1.5小时）

这是 ClawHub 最核心的功能。用户输入一个关键词，Agent 返回：
- 搜索量
- 竞争难度
- 相关长尾词
- 优化建议

**创建关键词研究 Agent**：

```python
# app/agents/keyword_agent.py

from openclaw import Agent, Task, Crew
from app.core.config import settings
import httpx
import json

class KeywordResearchAgent:
    """关键词研究 Agent

    功能：
    1. 搜索关键词的 Google 搜索结果
    2. 分析搜索量和竞争难度
    3. 找出相关长尾关键词
    4. 给出 SEO 优化建议
    """

    def __init__(self):
        self.serpapi_key = settings.SERPAPI_KEY
        self.agent = Agent(
            name="SEO Keyword Researcher",
            role="SEO 关键词分析专家",
            goal="深入分析关键词，找出最佳 SEO 机会",
            backstory="""
            你是一位有 10 年经验的 SEO 专家。
            你擅长分析关键词数据，找出低竞争、高搜索量的关键词。
            你总是给出可执行的优化建议，而不是笼统的建议。
            """,
            tools=["serper_search", "web_scraper"],
            verbose=True
        )

    async def search_keyword(self, keyword: str, country: str = "us") -> dict:
        """
        使用 SerpAPI 搜索关键词

        参数：
            keyword: 要搜索的关键词
            country: 国家代码，默认美国

        返回：
            Google 搜索结果数据
        """
        async with httpx.AsyncClient() as client:
            response = await client.get(
                "https://serpapi.com/search.json",
                params={
                    "q": keyword,
                    "gl": country,
                    "hl": "en",
                    "api_key": self.serpapi_key
                }
            )
            return response.json()

    async def analyze(self, keyword: str, language: str = "en", country: str = "us") -> dict:
        """
        完整的关键词分析流程

        参数：
            keyword: 目标关键词
            language: 语言
            country: 国家

        返回：
            分析结果字典
        """
        # 第一步：搜索 Google
        search_results = await self.search_keyword(keyword, country)

        # 第二步：提取有用信息
        organic_results = search_results.get("organic_results", [])
        related_searches = search_results.get("related_searches", [])

        # 第三步：使用 OpenClaw Agent 分析
        task_description = f"""
        分析关键词 "{keyword}" 的 SEO 数据：

        Google 搜索结果（前10名）：
        {json.dumps(organic_results[:10], indent=2, ensure_ascii=False)}

        相关搜索：
        {json.dumps(related_searches, indent=2, ensure_ascii=False)}

        请分析并返回 JSON 格式的结果：
        {{
            "keyword": "{keyword}",
            "search_volume_estimate": "估算的月搜索量",
            "difficulty": "1-100 的难度评分",
            "cpc_estimate": "每次点击成本估算",
            "intent": "搜索意图（信息型/交易型/导航型）",
            "top_results_analysis": "前3名结果的简要分析",
            "related_keywords": ["相关长尾关键词1", "相关长尾关键词2", ...],
            "suggestions": ["优化建议1", "优化建议2", ...]
        }}
        """

        task = Task(
            description=task_description,
            agent=self.agent,
            expected_output="JSON 格式的关键词分析报告"
        )

        crew = Crew(agents=[self.agent], tasks=[task])
        result = crew.kickoff()

        # 第四步：解析结果
        try:
            analysis = json.loads(str(result))
        except json.JSONDecodeError:
            # 如果 Agent 返回的不是标准 JSON，做一个基础结构
            analysis = {
                "keyword": keyword,
                "raw_analysis": str(result),
                "organic_results_count": len(organic_results),
                "related_keywords": [s.get("query", "") for s in related_searches[:10]],
                "suggestions": ["请查看 raw_analysis 获取详细分析"]
            }

        return analysis

    async def batch_analyze(self, keywords: list[str]) -> list[dict]:
        """
        批量分析多个关键词

        参数：
            keywords: 关键词列表

        返回：
            分析结果列表
        """
        results = []
        for keyword in keywords:
            result = await self.analyze(keyword)
            results.append(result)
        return results
```

**解释**：
1. `search_keyword()`：调用 SerpAPI 获取 Google 搜索结果
2. `analyze()`：组合搜索数据和 AI 分析，生成完整报告
3. `batch_analyze()`：支持批量分析，一次分析多个关键词

**测试关键词研究 Agent**：

```python
# test_keyword_agent.py

import asyncio
from app.agents.keyword_agent import KeywordResearchAgent

async def test():
    agent = KeywordResearchAgent()

    # 测试单个关键词
    result = await agent.analyze("indie hacker tools")
    print("=== 关键词分析结果 ===")
    print(json.dumps(result, indent=2, ensure_ascii=False))

    # 测试相关关键词
    print("\n=== 相关关键词 ===")
    for kw in result.get("related_keywords", []):
        print(f"  - {kw}")

    # 测试优化建议
    print("\n=== 优化建议 ===")
    for tip in result.get("suggestions", []):
        print(f"  - {tip}")

# 运行测试
asyncio.run(test())
```

```bash
python test_keyword_agent.py
```

### 步骤 2.2：竞品 SEO 分析 Agent（1.5小时）

用户输入竞品的 URL，Agent 分析他们的 SEO 策略。

```python
# app/agents/competitor_agent.py

from openclaw import Agent, Task, Crew
from app.core.config import settings
import httpx
from bs4 import BeautifulSoup
import json

class CompetitorSEOAgent:
    """竞品 SEO 分析 Agent

    功能：
    1. 抓取竞品网页
    2. 分析页面 SEO 元素（标题、描述、H 标签等）
    3. 分析关键词策略
    4. 给出差异化建议
    """

    def __init__(self):
        self.agent = Agent(
            name="Competitor SEO Analyzer",
            role="竞品 SEO 分析专家",
            goal="深入分析竞品的 SEO 策略，找出可借鉴和超越的机会",
            backstory="""
            你是一位竞品分析专家，擅长从网页结构、内容、
            关键词等维度全面分析竞品的 SEO 策略。
            你总是能找出竞品的弱点和我们的机会。
            """,
            tools=["web_scraper", "serper_search"],
            verbose=True
        )

    async def scrape_page(self, url: str) -> dict:
        """
        抓取网页的 SEO 关键信息

        参数：
            url: 网页 URL

        返回：
            页面 SEO 信息
        """
        async with httpx.AsyncClient(
            follow_redirects=True,
            timeout=30.0,
            headers={
                "User-Agent": "Mozilla/5.0 (compatible; ClawHub/1.0)"
            }
        ) as client:
            response = await client.get(url)
            soup = BeautifulSoup(response.text, "html.parser")

            # 提取 SEO 元素
            seo_data = {
                "url": url,
                "status_code": response.status_code,
                "title": soup.title.string if soup.title else "",
                "meta_description": "",
                "meta_keywords": "",
                "h1_tags": [],
                "h2_tags": [],
                "h3_tags": [],
                "internal_links": 0,
                "external_links": 0,
                "images_without_alt": 0,
                "word_count": 0,
                "has_canonical": False,
                "has_og_tags": False,
                "has_schema": False,
            }

            # Meta 描述
            meta_desc = soup.find("meta", attrs={"name": "description"})
            if meta_desc:
                seo_data["meta_description"] = meta_desc.get("content", "")

            # Meta 关键词
            meta_keywords = soup.find("meta", attrs={"name": "keywords"})
            if meta_keywords:
                seo_data["meta_keywords"] = meta_keywords.get("content", "")

            # H 标签
            for tag in soup.find_all("h1"):
                seo_data["h1_tags"].append(tag.get_text().strip())
            for tag in soup.find_all("h2"):
                seo_data["h2_tags"].append(tag.get_text().strip())
            for tag in soup.find_all("h3"):
                seo_data["h3_tags"].append(tag.get_text().strip())

            # 链接统计
            for link in soup.find_all("a", href=True):
                href = link["href"]
                if href.startswith("http") and url not in href:
                    seo_data["external_links"] += 1
                else:
                    seo_data["internal_links"] += 1

            # 图片 Alt 检查
            for img in soup.find_all("img"):
                if not img.get("alt"):
                    seo_data["images_without_alt"] += 1

            # 字数统计
            text = soup.get_text()
            seo_data["word_count"] = len(text.split())

            # Canonical 标签
            canonical = soup.find("link", attrs={"rel": "canonical"})
            seo_data["has_canonical"] = canonical is not None

            # Open Graph 标签
            og = soup.find("meta", attrs={"property": "og:title"})
            seo_data["has_og_tags"] = og is not None

            # Schema 标记
            schema = soup.find("script", attrs={"type": "application/ld+json"})
            seo_data["has_schema"] = schema is not None

            return seo_data

    async def analyze(self, competitor_url: str, my_url: str = None) -> dict:
        """
        分析竞品 SEO 策略

        参数：
            competitor_url: 竞品网站 URL
            my_url: 自己的网站 URL（可选，用于对比）

        返回：
            竞品 SEO 分析报告
        """
        # 抓取竞品页面
        competitor_data = await self.scrape_page(competitor_url)

        # 如果有自己的网站，也抓取用于对比
        my_data = None
        if my_url:
            my_data = await self.scrape_page(my_url)

        # 使用 Agent 分析
        comparison = ""
        if my_data:
            comparison = f"""

            你的网站数据：
            {json.dumps(my_data, indent=2, ensure_ascii=False)}
            """

        task_description = f"""
        分析以下竞品的 SEO 策略：

        竞品网站数据：
        {json.dumps(competitor_data, indent=2, ensure_ascii=False)}
        {comparison}

        请生成 JSON 格式的分析报告：
        {{
            "competitor_url": "{competitor_url}",
            "seo_score": "1-100 评分",
            "strengths": ["优势1", "优势2"],
            "weaknesses": ["劣势1", "劣势2"],
            "keyword_strategy": "关键词策略分析",
            "content_strategy": "内容策略分析",
            "technical_seo": {{
                "score": "1-100",
                "issues": ["技术问题1", "技术问题2"],
                "good_practices": ["好的做法1"]
            }},
            "actionable_insights": [
                "可执行建议1",
                "可执行建议2"
            ]
        }}
        """

        task = Task(
            description=task_description,
            agent=self.agent,
            expected_output="JSON 格式的竞品 SEO 分析报告"
        )

        crew = Crew(agents=[self.agent], tasks=[task])
        result = crew.kickoff()

        try:
            analysis = json.loads(str(result))
        except json.JSONDecodeError:
            analysis = {
                "competitor_url": competitor_url,
                "raw_analysis": str(result),
                "page_data": competitor_data
            }

        return analysis
```

**测试竞品分析 Agent**：

```python
# test_competitor_agent.py

import asyncio
import json
from app.agents.competitor_agent import CompetitorSEOAgent

async def test():
    agent = CompetitorSEOAgent()

    # 分析一个竞品
    result = await agent.analyze("https://ahrefs.com")

    print("=== 竞品 SEO 分析 ===")
    print(json.dumps(result, indent=2, ensure_ascii=False))

asyncio.run(test())
```

### 步骤 2.3：排名追踪 Agent（1小时）

```python
# app/agents/ranking_agent.py

from openclaw import Agent, Task, Crew
from app.core.config import settings
import httpx
import json
from datetime import datetime

class RankingTrackingAgent:
    """排名追踪 Agent

    功能：
    1. 查询关键词在 Google 的排名
    2. 记录排名变化
    3. 发现排名异常
    4. 给出排名优化建议
    """

    def __init__(self):
        self.serpapi_key = settings.SERPAPI_KEY
        self.agent = Agent(
            name="Ranking Tracker",
            role="SEO 排名追踪专家",
            goal="追踪关键词排名变化，及时发现问题并给出优化建议",
            backstory="""
            你擅长分析搜索引擎排名数据。
            你能从排名变化中发现趋势，预测未来走势，
            并给出切实可行的排名优化建议。
            """,
            tools=["serper_search"],
            verbose=True
        )

    async def check_ranking(self, keyword: str, target_url: str, country: str = "us") -> dict:
        """
        检查某个关键词下目标网站的排名

        参数：
            keyword: 搜索关键词
            target_url: 要追踪的网站 URL
            country: 国家代码

        返回：
            排名信息
        """
        async with httpx.AsyncClient() as client:
            response = await client.get(
                "https://serpapi.com/search.json",
                params={
                    "q": keyword,
                    "gl": country,
                    "num": 100,  # 获取前 100 个结果
                    "api_key": self.serpapi_key
                }
            )
            data = response.json()

        # 在搜索结果中找到目标网站
        organic_results = data.get("organic_results", [])
        position = None
        snippet = ""

        for i, result in enumerate(organic_results, 1):
            link = result.get("link", "")
            if target_url in link:
                position = i
                snippet = result.get("snippet", "")
                break

        return {
            "keyword": keyword,
            "target_url": target_url,
            "position": position,  # None 表示不在前 100 名
            "snippet": snippet,
            "checked_at": datetime.now().isoformat(),
            "total_results": data.get("search_information", {}).get("total_results", 0)
        }

    async def track_keywords(self, keywords: list[str], target_url: str) -> dict:
        """
        批量追踪多个关键词的排名

        参数：
            keywords: 关键词列表
            target_url: 目标网站 URL

        返回：
            所有关键词的排名汇总
        """
        rankings = []
        for keyword in keywords:
            ranking = await self.check_ranking(keyword, target_url)
            rankings.append(ranking)

        # 使用 Agent 分析排名数据
        task_description = f"""
        分析以下排名追踪数据：

        目标网站：{target_url}
        追踪关键词数量：{len(keywords)}

        排名数据：
        {json.dumps(rankings, indent=2, ensure_ascii=False)}

        请生成 JSON 格式的分析报告：
        {{
            "summary": {{
                "total_keywords": {len(keywords)},
                "ranked_keywords": "有排名的关键词数量",
                "avg_position": "平均排名",
                "top_10_count": "前10名的关键词数量",
                "top_30_count": "前30名的关键词数量"
            }},
            "best_rankings": ["排名最好的3个关键词"],
            "worst_rankings": ["排名最差的3个关键词"],
            "opportunities": ["排名提升机会"],
            "recommendations": ["优化建议"]
        }}
        """

        task = Task(
            description=task_description,
            agent=self.agent,
            expected_output="JSON 格式的排名分析报告"
        )

        crew = Crew(agents=[self.agent], tasks=[task])
        result = crew.kickoff()

        try:
            analysis = json.loads(str(result))
        except json.JSONDecodeError:
            analysis = {"raw_analysis": str(result)}

        return {
            "rankings": rankings,
            "analysis": analysis
        }
```

**测试排名追踪 Agent**：

```python
# test_ranking_agent.py

import asyncio
import json
from app.agents.ranking_agent import RankingTrackingAgent

async def test():
    agent = RankingTrackingAgent()

    # 追踪几个关键词
    result = await agent.track_keywords(
        keywords=["indie hacker tools", "seo automation", "ai agent platform"],
        target_url="clawhub.com"
    )

    print("=== 排名追踪结果 ===")
    for r in result["rankings"]:
        pos = r["position"] or "未上榜"
        print(f"  [{pos}] {r['keyword']}")

    print("\n=== 分析报告 ===")
    print(json.dumps(result["analysis"], indent=2, ensure_ascii=False))

asyncio.run(test())
```

### 步骤 2.4：使用 OpenClaw Agent 辅助开发（贯穿全天）

**创建代码生成助手 Agent**：

```python
# code_generator_agent.py
# 用这个 Agent 帮你生成代码片段

from openclaw import Agent, Task, Crew

code_agent = Agent(
    name="Code Generator",
    role="Senior Full-Stack Developer",
    goal="根据需求快速生成高质量的代码",
    backstory="""
    你是一位经验丰富的全栈开发者，精通 Python/FastAPI 和 TypeScript/Next.js。
    你写的代码简洁、可读、有注释。
    你会考虑错误处理、类型安全、性能优化。
    """,
    tools=["file_reader", "markdown_writer"],
    verbose=True
)

# 示例：让 Agent 生成数据库模型
task = Task(
    description="""
    使用 SQLAlchemy 为 ClawHub 生成以下数据库模型代码：

    1. User 模型（用户表）
       - id (UUID, 主键)
       - email (字符串, 唯一)
       - name (字符串)
       - plan (字符串: free/pro/box)
       - created_at (时间戳)

    2. AgentTemplate 模型（Agent 模板表）
       - id (UUID, 主键)
       - name (字符串)
       - slug (字符串, 唯一)
       - description (文本)
       - category (字符串)
       - config (JSON)
       - usage_count (整数)

    3. AgentRun 模型（运行记录表）
       - id (UUID, 主键)
       - user_id (外键 -> User)
       - agent_id (外键 -> AgentTemplate)
       - status (字符串: pending/running/completed/failed)
       - input (JSON)
       - output (JSON)
       - duration_ms (整数)

    要求：
    - 使用 SQLAlchemy 2.0 语法（Mapped 类型注解）
    - 包含关系定义（relationship）
    - 包含索引
    - 添加详细注释
    """,
    agent=code_agent,
    expected_output="SQLAlchemy 模型代码"
)

crew = Crew(agents=[code_agent], tasks=[task])
result = crew.kickoff()
print(result)
```

**创建代码审查 Agent**：

```python
# code_reviewer_agent.py
# 让 Agent 帮你审查代码

from openclaw import Agent, Task, Crew

reviewer_agent = Agent(
    name="Code Reviewer",
    role="Senior Code Reviewer",
    goal="发现代码中的问题，给出改进建议",
    backstory="""
    你是一位严格但友好的代码审查专家。
    你关注：安全性、性能、可读性、错误处理。
    你会指出问题，但也会给出具体的修改建议。
    """,
    tools=["file_reader"],
    verbose=True
)

# 示例用法：
# task = Task(
#     description="审查以下代码：\n" + code_content,
#     agent=reviewer_agent,
#     expected_output="代码审查报告"
# )
```

### ✅ 任务 2 检查清单

- [ ] 关键词研究 Agent 已开发，能返回分析结果
- [ ] 竞品 SEO 分析 Agent 已开发，能抓取和分析网页
- [ ] 排名追踪 Agent 已开发，能查询排名
- [ ] 三个 Agent 都通过了基本测试
- [ ] 代码生成 Agent 已配置，可以辅助开发
- [ ] 代码审查 Agent 已配置，可以检查代码质量

---

## 🔌 任务 3：API 接口开发（1.5小时）

### 目标
开发后端 API 接口，让前端能调用 Agent 的能力。

### 步骤 3.1：认证接口（20分钟）

```python
# app/api/auth.py

from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel, EmailStr
from app.core.security import create_token, verify_password, hash_password
from datetime import datetime
import uuid

router = APIRouter()

# ============ 请求/响应模型 ============

class RegisterRequest(BaseModel):
    """注册请求"""
    email: str
    password: str
    name: str

class LoginRequest(BaseModel):
    """登录请求"""
    email: str
    password: str

class AuthResponse(BaseModel):
    """认证响应"""
    user_id: str
    email: str
    name: str
    token: str

# ============ 临时数据存储（正式版用数据库）============

# 开发阶段先用内存存储，Day 4 会换成 Supabase
fake_users_db = {}

# ============ 接口 ============

@router.post("/register", response_model=AuthResponse)
async def register(request: RegisterRequest):
    """
    用户注册

    - 检查邮箱是否已存在
    - 创建用户
    - 返回 JWT Token
    """
    # 检查邮箱是否已注册
    if request.email in fake_users_db:
        raise HTTPException(status_code=400, detail="该邮箱已注册")

    # 创建用户
    user_id = str(uuid.uuid4())
    fake_users_db[request.email] = {
        "id": user_id,
        "email": request.email,
        "name": request.name,
        "password_hash": hash_password(request.password),
        "plan": "free",
        "created_at": datetime.now().isoformat()
    }

    # 生成 Token
    token = create_token({"user_id": user_id, "email": request.email})

    return AuthResponse(
        user_id=user_id,
        email=request.email,
        name=request.name,
        token=token
    )

@router.post("/login", response_model=AuthResponse)
async def login(request: LoginRequest):
    """
    用户登录

    - 验证邮箱和密码
    - 返回 JWT Token
    """
    user = fake_users_db.get(request.email)
    if not user:
        raise HTTPException(status_code=401, detail="邮箱或密码错误")

    if not verify_password(request.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="邮箱或密码错误")

    token = create_token({"user_id": user["id"], "email": user["email"]})

    return AuthResponse(
        user_id=user["id"],
        email=user["email"],
        name=user["name"],
        token=token
    )
```

**创建安全工具**：

```python
# app/core/security.py

from datetime import datetime, timedelta
from jose import jwt, JWTError
from passlib.context import CryptContext
from app.core.config import settings

# 密码加密
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def hash_password(password: str) -> str:
    """加密密码"""
    return pwd_context.hash(password)

def verify_password(plain_password: str, hashed_password: str) -> bool:
    """验证密码"""
    return pwd_context.verify(plain_password, hashed_password)

def create_token(data: dict) -> str:
    """创建 JWT Token"""
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(hours=settings.JWT_EXPIRATION_HOURS)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, settings.JWT_SECRET_KEY, algorithm=settings.JWT_ALGORITHM)
    return encoded_jwt

def verify_token(token: str) -> dict:
    """验证 JWT Token"""
    try:
        payload = jwt.decode(token, settings.JWT_SECRET_KEY, algorithms=[settings.JWT_ALGORITHM])
        return payload
    except JWTError:
        return None
```

### 步骤 3.2：Agent 接口（30分钟）

```python
# app/api/agents.py

from fastapi import APIRouter, HTTPException, BackgroundTasks
from pydantic import BaseModel
from typing import Optional
from app.agents.keyword_agent import KeywordResearchAgent
from app.agents.competitor_agent import CompetitorSEOAgent
from app.agents.ranking_agent import RankingTrackingAgent
import uuid
from datetime import datetime

router = APIRouter()

# ============ 请求/响应模型 ============

class AgentRunRequest(BaseModel):
    """运行 Agent 的请求"""
    input: dict

class AgentRunResponse(BaseModel):
    """运行 Agent 的响应"""
    run_id: str
    status: str
    message: str

# ============ 临时存储 ============

# Agent 模板列表
AGENT_TEMPLATES = [
    {
        "id": "seo-keyword-research",
        "name": "SEO 关键词研究",
        "slug": "seo-keyword-research",
        "description": "输入关键词，获取搜索量、竞争难度、相关词和优化建议",
        "category": "seo",
        "icon": "search",
        "usage_count": 0
    },
    {
        "id": "seo-competitor-analysis",
        "name": "竞品 SEO 分析",
        "slug": "seo-competitor-analysis",
        "description": "输入竞品 URL，自动分析他们的 SEO 策略和弱点",
        "category": "seo",
        "icon": "users",
        "usage_count": 0
    },
    {
        "id": "seo-ranking-tracker",
        "name": "排名追踪",
        "slug": "seo-ranking-tracker",
        "description": "追踪你的关键词在 Google 的排名变化",
        "category": "seo",
        "icon": "trending-up",
        "usage_count": 0
    }
]

# 运行结果存储
runs_db = {}

# ============ 接口 ============

@router.get("")
async def list_agents(category: Optional[str] = None, page: int = 1, limit: int = 20):
    """
    获取 Agent 模板列表

    查询参数：
    - category: 按分类筛选（seo, content, monitoring）
    - page: 页码
    - limit: 每页数量
    """
    agents = AGENT_TEMPLATES
    if category:
        agents = [a for a in agents if a["category"] == category]

    return {
        "status": "success",
        "data": {
            "agents": agents,
            "total": len(agents),
            "page": page
        }
    }

@router.get("/{agent_id}")
async def get_agent(agent_id: str):
    """获取单个 Agent 详情"""
    agent = next((a for a in AGENT_TEMPLATES if a["id"] == agent_id), None)
    if not agent:
        raise HTTPException(status_code=404, detail="Agent 不存在")
    return {"status": "success", "data": agent}

@router.post("/{agent_id}/run")
async def run_agent(agent_id: str, request: AgentRunRequest, background_tasks: BackgroundTasks):
    """
    运行一个 Agent

    Agent 运行是异步的：
    1. 收到请求后立即返回 run_id
    2. Agent 在后台运行
    3. 前端通过 GET /agents/runs/{run_id} 查询结果
    """
    # 验证 Agent 存在
    agent_template = next((a for a in AGENT_TEMPLATES if a["id"] == agent_id), None)
    if not agent_template:
        raise HTTPException(status_code=404, detail="Agent 不存在")

    # 创建运行记录
    run_id = str(uuid.uuid4())
    runs_db[run_id] = {
        "run_id": run_id,
        "agent_id": agent_id,
        "status": "running",
        "input": request.input,
        "output": None,
        "error": None,
        "created_at": datetime.now().isoformat(),
        "completed_at": None
    }

    # 在后台执行 Agent
    background_tasks.add_task(execute_agent, run_id, agent_id, request.input)

    return {
        "status": "success",
        "data": {
            "run_id": run_id,
            "status": "running",
            "message": "Agent 已开始运行，请稍候查询结果"
        }
    }

@router.get("/runs/{run_id}")
async def get_run_result(run_id: str):
    """查询 Agent 运行结果"""
    run = runs_db.get(run_id)
    if not run:
        raise HTTPException(status_code=404, detail="运行记录不存在")
    return {"status": "success", "data": run}

# ============ 后台任务 ============

async def execute_agent(run_id: str, agent_id: str, input_data: dict):
    """在后台执行 Agent"""
    try:
        result = None

        if agent_id == "seo-keyword-research":
            agent = KeywordResearchAgent()
            keyword = input_data.get("keyword", "")
            result = await agent.analyze(keyword)

        elif agent_id == "seo-competitor-analysis":
            agent = CompetitorSEOAgent()
            url = input_data.get("url", "")
            result = await agent.analyze(url)

        elif agent_id == "seo-ranking-tracker":
            agent = RankingTrackingAgent()
            keywords = input_data.get("keywords", [])
            target_url = input_data.get("target_url", "")
            result = await agent.track_keywords(keywords, target_url)

        # 更新运行记录
        runs_db[run_id]["status"] = "completed"
        runs_db[run_id]["output"] = result
        runs_db[run_id]["completed_at"] = datetime.now().isoformat()

    except Exception as e:
        runs_db[run_id]["status"] = "failed"
        runs_db[run_id]["error"] = str(e)
        runs_db[run_id]["completed_at"] = datetime.now().isoformat()
```

### 步骤 3.3：更新主应用，注册路由（10分钟）

```python
# app/main.py（更新版）

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import auth, agents

app = FastAPI(
    title="ClawHub API",
    description="SEO Agent 平台 API",
    version="0.1.0"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "https://clawhub.vercel.app"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 注册路由
app.include_router(auth.router, prefix="/api/v1/auth", tags=["认证"])
app.include_router(agents.router, prefix="/api/v1/agents", tags=["Agent"])

# 健康检查
@app.get("/")
async def root():
    return {"message": "ClawHub API is running!", "version": "0.1.0"}

@app.get("/health")
async def health():
    return {"status": "healthy"}
```

### 步骤 3.4：测试 API 接口（30分钟）

```bash
# 启动后端
uvicorn app.main:app --reload --port 8000

# --- 在另一个终端测试 ---

# 1. 测试注册
curl -X POST http://localhost:8000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "name": "测试用户"
  }'

# 应该返回类似：
# {
#   "user_id": "xxx",
#   "email": "test@example.com",
#   "name": "测试用户",
#   "token": "eyJhbG..."
# }

# 2. 测试登录
curl -X POST http://localhost:8000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'

# 3. 测试获取 Agent 列表
curl http://localhost:8000/api/v1/agents

# 4. 测试运行关键词研究 Agent
curl -X POST http://localhost:8000/api/v1/agents/seo-keyword-research/run \
  -H "Content-Type: application/json" \
  -d '{
    "input": {
      "keyword": "indie hacker tools"
    }
  }'

# 5. 查询运行结果（用上面返回的 run_id）
curl http://localhost:8000/api/v1/agents/runs/你的run_id

# 6. 访问自动生成的 API 文档
# 浏览器打开 http://localhost:8000/docs
```

**小白提示**：
- 如果 `curl` 命令不方便，可以用 Postman 或 Insomnia 等 GUI 工具
- 也可以直接在 http://localhost:8000/docs 的 Swagger UI 中测试

### ✅ 任务 3 检查清单

- [ ] 注册接口能正常工作
- [ ] 登录接口能正常工作
- [ ] Agent 列表接口返回正确数据
- [ ] Agent 运行接口能启动任务
- [ ] 运行结果查询接口能返回结果
- [ ] Swagger UI 文档能正常访问
- [ ] 至少跑通一次完整流程：注册 → 运行 Agent → 查询结果

---

## 📊 今日产出总结

完成今天的任务后，你应该有以下文件：

```
clawhub_project/day3_development/
├── clawhub-backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py                     # FastAPI 入口
│   │   ├── api/
│   │   │   ├── auth.py                 # 认证接口（注册/登录）
│   │   │   └── agents.py               # Agent 接口（列表/运行/查询）
│   │   ├── core/
│   │   │   ├── config.py               # 配置管理
│   │   │   └── security.py             # JWT + 密码加密
│   │   ├── agents/
│   │   │   ├── base.py                 # Agent 基类
│   │   │   ├── keyword_agent.py        # 关键词研究 Agent
│   │   │   ├── competitor_agent.py     # 竞品分析 Agent
│   │   │   └── ranking_agent.py        # 排名追踪 Agent
│   │   └── services/
│   ├── requirements.txt
│   ├── .env
│   └── test_*.py                       # 测试脚本
├── clawhub-frontend/
│   ├── src/
│   │   ├── app/                        # Next.js 页面
│   │   ├── components/                 # 组件
│   │   ├── lib/
│   │   │   └── api.ts                  # API 调用封装
│   │   └── types/
│   ├── package.json
│   └── tailwind.config.ts
└── .gitignore
```

### 关键数据

- ✅ 后端 FastAPI 项目搭建完成
- ✅ 前端 Next.js 项目搭建完成
- ✅ 3 个 SEO Agent 核心模块开发完成
- ✅ 5 个 API 接口已开发并测试
- ✅ OpenClaw SDK 已集成
- ✅ 认证系统（注册/登录/JWT）已实现

---

## ❓ 常见问题

### Q1: SerpAPI 免费额度够用吗？

**SerpAPI 免费版**：100 次搜索/月。开发测试够用，上线后需要付费。

**替代方案**：
- 开发阶段用假数据测试，减少 API 调用
- 使用免费的搜索 API（如 Google Custom Search，每天 100 次）
- 缓存搜索结果，相同关键词不重复请求

### Q2: Agent 运行太慢怎么办？

**常见原因和解决方案**：
1. **网络慢** → 加代理或换网络
2. **OpenAI API 慢** → 换 gpt-3.5-turbo（更快但质量略低）
3. **抓取网页慢** → 加超时设置，使用异步请求
4. **处理数据多** → 限制返回结果数量

```python
# 优化示例：限制搜索结果数量
response = await client.get(
    "https://serpapi.com/search.json",
    params={
        "q": keyword,
        "num": 10,  # 只获取前 10 个（而不是 100）
        "api_key": self.serpapi_key
    }
)
```

### Q3: 前后端怎么联调？

**步骤**：
1. 启动后端：`uvicorn app.main:app --reload --port 8000`
2. 启动前端：`npm run dev`（端口 3000）
3. 前端通过 `http://localhost:8000/api/v1` 调用后端
4. 确保 CORS 配置允许 `http://localhost:3000`

**常见问题**：CORS 报错
```
Access to XMLHttpRequest at 'http://localhost:8000' from origin 'http://localhost:3000'
has been blocked by CORS policy
```

**解决**：检查 `app/main.py` 中的 `allow_origins` 是否包含 `http://localhost:3000`

### Q4: 代码报错看不懂怎么办？

**方法**：
1. 复制报错信息到 Google 搜索
2. 让代码审查 Agent 帮你分析
3. 在 Stack Overflow 上搜索
4. 在 FastAPI/Next.js 的 Discord 社区提问

### Q5: 数据库还没接上，数据会丢吗？

**是的**，目前用内存存储（`fake_users_db`），服务重启数据就丢了。这没关系，Day 4 会接上 Supabase 数据库。

目前阶段的重点是**验证功能逻辑是否正确**，而不是数据持久化。

---

## 🎯 明日预告：Day 4 - 核心功能开发 II + 落地页

明天你将：
1. 完善 SEO Agent（添加内容优化和数据可视化模块）
2. 接入 Supabase 数据库，数据不再丢失
3. 开发落地页（Hero Section、功能介绍、定价页面）
4. 撰写产品文档和使用教程

**准备工作**：
- 确保今天的代码都能正常运行
- Git commit 今天的所有代码
- 确认 Supabase 项目已创建
- 准备一些产品截图素材（可以等明天有了界面再截）

**提交今天的代码**：
```bash
cd clawhub
git add .
git commit -m "Day 3: 完成核心功能开发 - 3个 SEO Agent + API 接口"
```

---

## ✅ 今日完成检查清单

在结束今天的工作前，确认：

- [ ] 后端 FastAPI 项目能正常启动
- [ ] 前端 Next.js 项目能正常启动
- [ ] 关键词研究 Agent 能返回分析结果
- [ ] 竞品 SEO 分析 Agent 能抓取和分析网页
- [ ] 排名追踪 Agent 能查询排名
- [ ] 注册/登录 API 正常工作
- [ ] Agent 运行 API 正常工作
- [ ] Swagger UI 文档可以访问
- [ ] 代码已提交到 Git
- [ ] 至少跑通一次完整流程

**如果全部完成，恭喜你！Day 3 圆满结束。🎉**

今天写了大量代码，辛苦了！明天继续加油！
