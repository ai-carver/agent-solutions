# Architecture Research: AI案例展示门户

**Researched:** 2025-04-15
**Domain:** Next.js全栈应用架构
**Confidence:** HIGH

## Summary

AI案例展示门户采用**Next.js 16 App Router全栈架构**，前端React组件化，后端API Routes，数据层使用SQLite（初期）。

核心架构原则：
- **Server Components优先**：首屏渲染使用RSC，提升性能
- **流式交互**：AI回复使用流式传输，提升用户体验
- **渐进增强**：核心功能优先，交互功能逐步增强

**Primary recommendation:** 采用Next.js App Router + Server Components + API Routes的架构模式。

## System Architecture

### 整体架构图

```
┌─────────────────────────────────────────────────────────────┐
│                        用户界面层                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │ 首页     │  │ 案例列表 │  │ 案例详情 │  │ 聊天组件 │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                      Next.js App Router                      │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                   React Components                   │   │
│  │  Server Components (数据获取) + Client Components  │   │
│  └─────────────────────────────────────────────────────┘   │
│                              ↓                               │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                   API Routes                         │   │
│  │  /api/chat → AI对话  /api/cases → 案例数据         │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                        数据层                                 │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │ SQLite   │  │ AI APIs  │  │ 静态文件 │  │ 缓存层   │   │
│  │ (案例)   │  │ (聊天)   │  │ (白皮书) │  │ (Next.js) │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## Project Structure

```
ai-cases/
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── layout.tsx               # 根布局（导航、全局样式）
│   │   ├── page.tsx                 # 首页（行业选择）
│   │   ├── cases/                   # 案例页面组
│   │   │   ├── page.tsx            # 案例列表
│   │   │   └── [id]/
│   │   │       └── page.tsx        # 案例详情
│   │   ├── api/                     # API路由
│   │   │   ├── chat/
│   │   │   │   └── route.ts        # AI聊天端点
│   │   │   ├── cases/
│   │   │   │   └── route.ts        # 案例数据API
│   │   │   └── contact/
│   │   │       └── route.ts        # 留资表单提交
│   │   └── whitepaper/
│   │       └── route.ts            # 白皮书下载
│   │
│   ├── components/                  # React组件
│   │   ├── ui/                     # shadcn/ui基础组件
│   │   ├── chat/                   # 聊天相关组件
│   │   │   ├── ChatWidget.tsx     # 悬浮聊天窗口
│   │   │   ├── ChatMessage.tsx    # 消息气泡
│   │   │   └── ChatInput.tsx      # 输入框
│   │   ├── cases/                  # 案例相关组件
│   │   │   ├── CaseCard.tsx       # 案例卡片
│   │   │   ├── CaseDetail.tsx     # 详情组件
│   │   │   └── CaseFilter.tsx     # 行业筛选
│   │   └── charts/                 # 数据可视化
│   │       ├── EffectChart.tsx    # 效果图表
│   │       └── TimelineChart.tsx  # 周期图表
│   │
│   ├── lib/                        # 工具函数
│   │   ├── ai.ts                   # AI SDK配置
│   │   ├── db.ts                   # 数据库操作
│   │   └── utils.ts                # 通用工具
│   │
│   └── types/                      # TypeScript类型
│       ├── case.ts                 # 案例类型定义
│       ├── chat.ts                 # 聊天类型定义
│       └── api.ts                  # API类型定义
│
├── data/                           # 数据文件
│   ├── cases.json                  # 案例数据
│   └── faq.json                    # FAQ数据
│
├── public/                         # 静态资源
│   └── whitepapers/                # 白皮书PDF
│
├── prisma/                         # Prisma ORM（后期使用）
│   └── schema.prisca
│
└── .env.local                      # 环境变量
```

## Component Architecture

### Server Components vs Client Components

**Server Components (RSC):** 用于数据获取和静态内容
- 案例列表页
- 案例详情页主体
- 导航菜单

**Client Components:** 用于交互功能
- 聊天组件
- 搜索框
- 筛选器
- 数据图表（如有交互）

### Data Flow Patterns

#### 案例数据流程
```
1. 用户访问 /cases
2. Server Component 从 SQLite/JSON 读取案例数据
3. 渲染案例列表
4. 用户点击案例 → 导航到 /cases/[id]
5. 详情页 Server Component 读取单个案例数据
6. 渲染详情内容
```

#### AI聊天流程
```
1. 用户输入消息
2. Client Component POST 到 /api/chat
3. API Route 调用 AI SDK
4. AI SDK 流式返回响应
5. 前端实时渲染消息
6. 可选：AI推荐相关案例
```

#### 留资流程
```
1. 用户填写表单
2. Client Component POST 到 /api/contact
3. API Route 验证数据
4. 保存到数据库
5. 发送通知（邮件/内部系统）
6. 返回白皮书下载链接
```

## Key Technical Decisions

### 1. 使用 SQLite 作为初期数据库
**Why:**
- 零配置，无需单独数据库服务器
- 适合中小规模数据（20-1000个案例）
- 可以直接使用JSON文件过渡

**Migration path:** 后期可以无缝迁移到PostgreSQL + Prisma

### 2. Server Components优先策略
**Why:**
- 减少客户端JavaScript体积
- 更好的SEO（搜索引擎能看到内容）
- 更快的首屏渲染

**Trade-off:** 交互功能需要拆分到Client Components

### 3. 流式AI响应
**Why:**
- 用户体验更好（实时看到回复）
- 降低感知延迟

**Implementation:** Vercel AI SDK的streamText + toUIMessageStreamResponse

### 4. 静态案例数据管理
**Why:**
- 案例更新不频繁
- 内容可以版本控制
- 便于多人协作编辑

**Format:** JSON或Markdown文件，Git管理

## Build Order & Dependencies

### 阶段1：基础框架（Week 1）
1. 初始化Next.js项目
2. 配置Tailwind + shadcn/ui
3. 创建基础布局和导航
4. 设置数据结构（案例类型定义）

### 阶段2：案例展示（Week 2）
1. 准备案例数据（JSON/DB）
2. 实现案例列表页
3. 实现案例详情页
4. 添加筛选和搜索

### 阶段3：数据可视化（Week 3）
1. 集成Recharts
2. 实现效果数据图表
3. 实现周期可视化
4. 响应式适配

### 阶段4：智能客服（Week 4）
1. 集成Vercel AI SDK
2. 实现聊天UI组件
3. 配置多模型支持
4. 添加FAQ和案例推荐

### 阶段5：获客转化（Week 5）
1. 实现留资表单
2. 表单验证和提交
3. 白皮书下载功能
4. 提交通知集成

## Performance Considerations

### 图片优化
- 使用Next.js Image组件
- 自动响应式和懒加载
- WebP格式优先

### 数据获取
- Server Components直接获取，无需额外fetch
- 使用Next.js缓存策略（revalidate）
- 静态生成预渲染案例页

### 代码分割
- App Router自动按路由分割
- 动态导入大型组件（图表、编辑器）

### AI响应优化
- FAQ预设答案跳过AI调用
- 对话历史缓存
- 模型选择策略（简单问题用小模型）

## Security Considerations

### API密钥管理
- 所有AI API密钥存储在服务端环境变量
- 永不暴露给客户端

### 表单验证
- 前端shadcn/ui表单验证
- 后端Zod schema验证
- 防止SQL注入（使用参数化查询）

### Rate Limiting
- AI聊天端点限流
- 防止滥用和成本失控

### CORS配置
- 严格配置允许的来源
- API路由仅允许同源调用

## Sources

- Next.js App Router官方文档
- Vercel AI SDK文档
- React Server Components指南

## Metadata

**Research scope:**
- System architecture: Next.js全栈架构
- Component structure: RSC + Client Components分离
- Data flow: 案例、聊天、留资三大流程
- Build order: 5个开发阶段

**Confidence breakdown:**
- Architecture pattern: HIGH - Next.js 16标准实践
- Component structure: HIGH - RSC最佳实践
- Data flow: HIGH - 基于Next.js文档
- Build order: MEDIUM - 基于开发经验估算

**Research date:** 2025-04-15
