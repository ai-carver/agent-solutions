# Stack Research: AI案例展示门户

**Researched:** 2025-04-15
**Domain:** Modern web application with data visualization and AI chatbot
**Confidence:** HIGH

## Summary

2025年构建AI案例展示门户的标准技术栈：**Next.js 16 + React 19 + shadcn/ui + Vercel AI SDK + Recharts**。

这套组合的优势：
- **Next.js 16 App Router**：最新的React Server Components、流式渲染、内置API路由
- **shadcn/ui**：基于Radix UI的可访问组件，直接复制到项目中，完整控制样式
- **Vercel AI SDK 6.0**：统一的多模型API，支持Claude、OpenAI、Gemini等，流式响应开箱即用
- **Recharts**：基于React + D3的声明式图表库，ResponsiveContainer自动响应式

**Primary recommendation:** 使用 Next.js 16 + shadcn/ui + Vercel AI SDK + Recharts + Tailwind CSS 构建全栈应用。

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Next.js | 16.1+ | React全栈框架 | App Router是最新标准，Server Components提升性能 |
| React | 19 | UI库 | 最新版本，配合Next.js 16使用 |
| TypeScript | 5.3+ | 类型安全 | 大型项目必备，IDE支持完善 |
| Tailwind CSS | 3.4+ | 样式框架 | utility-first，与shadcn/ui完美配合 |

### UI & Data Visualization
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| shadcn/ui | latest | UI组件库 | 所有界面组件（按钮、表单、对话框等） |
| Recharts | 2.12+ | 数据可视化 | 效果数据的图表展示（柱状图、折线图等） |
| Lucide React | latest | 图标库 | shadcn/ui默认图标库 |

### AI & Backend
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| Vercel AI SDK | 6.0+ | AI聊天机器人 | 多模型支持，流式响应 |
| @ai-sdk/openai | latest | OpenAI模型 | GPT-4o等 |
| @ai-sdk/anthropic | latest | Claude模型 | Claude系列 |
| @ai-sdk/google | latest | Gemini模型 | Google Gemini |

### Database
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| SQLite (better-sqlite3) | latest | 本地数据库 | 初期简单案例存储 |
| Prisma | latest | ORM | 后期迁移到PostgreSQL时 |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Recharts | ECharts | ECharts功能更强大但API更复杂，Recharts更React友好 |
| shadcn/ui | Chakra UI | shadcn更轻量无运行时，Chakra是完整组件库 |
| Vercel AI SDK | 直接调用OpenAI API | SDK提供统一接口和流式支持，自己实现更复杂 |

**Installation:**
```bash
npx create-next-app@latest ai-cases --typescript --tailwind --app --no-src-dir --import-alias "@/*"
cd ai-cases
npx shadcn-ui@latest init
npm install recharts lucide-react
npm install ai @ai-sdk/openai @ai-sdk/anthropic @ai-sdk/google
```

## Architecture Patterns

### Recommended Project Structure
```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API路由
│   │   ├── chat/         # AI聊天端点
│   │   └── cases/        # 案例数据API
│   ├── (marketing)/       # 营销页面组
│   │   ├── page.tsx      # 首页（行业选择）
│   │   ├── cases/        # 案例列表
│   │   └── case/[id]/    # 案例详情
│   └── layout.tsx        # 根布局
├── components/           # React组件
│   ├── ui/              # shadcn/ui组件
│   ├── chat/            # 聊天机器人组件
│   ├── cases/           # 案例相关组件
│   └── charts/          # 数据可视化组件
├── lib/                 # 工具函数
│   ├── ai.ts           # AI SDK配置
│   └── db.ts           # 数据库操作
└── types/              # TypeScript类型
```

### Pattern 1: AI Chatbot with Streaming
**What:** 使用Vercel AI SDK的streamText实现流式AI响应
**When to use:** 智能客服需要实时响应用户输入

**Example:**
```typescript
// src/app/api/chat/route.ts
import { streamText } from 'ai';
import { createOpenAI } from '@ai-sdk/openai';

const openai = createOpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  const { messages, model = 'openai/gpt-4o' } = await req.json();

  const result = streamText({
    model: model === 'claude' ? 'anthropic/claude-3-5-sonnet-20241022' : openai('gpt-4o'),
    messages,
    system: '你是AI案例展示门户的智能客服，专门回答制造、医疗、电商行业的AI应用问题...',
  });

  return result.toUIMessageStreamResponse();
}
```

### Pattern 2: Responsive Data Visualization
**What:** 使用Recharts的ResponsiveContainer实现响应式图表
**When to use:** 展示案例效果数据

**Example:**
```typescript
// src/components/charts/effect-chart.tsx
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface EffectChartProps {
  data: Array<{ name: string; value: number }>;
}

export function EffectChart({ data }: EffectChartProps) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="value" fill="#3b82f6" />
      </BarChart>
    </ResponsiveContainer>
  );
}
```

### Anti-Patterns to Avoid
- **不使用ResponsiveContainer**：硬编码宽高的图表无法响应式适配
- **每个页面重复获取数据**：使用Next.js的fetch缓存机制
- **聊天历史存在前端**：应该在服务端管理会话状态
- **直接暴露API密钥**：所有AI API调用通过服务端API路由

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| AI流式响应 | 自己处理SSE | Vercel AI SDK streamText | 边缘情况多，SDK已优化 |
| 图表响应式 | 手动resize监听 | Recharts ResponsiveContainer | 性能更好，自动处理 |
| UI组件 | 自己写按钮/表单 | shadcn/ui | 可访问性已经处理好 |
| 样式系统 | CSS-in-JS | Tailwind CSS | 零运行时，构建优化 |
| 表单验证 | 自己写校验逻辑 | react-hook-form + zod | 类型安全，减少样板代码 |

**Key insight:** 2025年的Web生态系统已经非常成熟。AI SDK处理了流式响应的复杂性，Recharts处理了数据可视化的响应式需求，shadcn/ui处理了可访问性。不要重复造轮子。

## Common Pitfalls

### Pitfall 1: 流式响应超时
**What goes wrong:** AI回复较长时，请求超时断开
**Why it happens:** Next.js默认API超时时间较短
**How to avoid:** 设置`export const maxDuration = 30;`延长超时时间
**Warning signs:** 聊天中途断开，不完整回复

### Pitfall 2: 图表数据更新不及时
**What goes wrong:** 案例数据更新后，页面显示旧数据
**Why it happens:** Next.js强缓存策略
**How to avoid:** 使用`revalidate`配置适当的缓存时间
**Warning signs:** 添加案例后看不到新内容

### Pitfall 3: 移动端体验差
**What goes wrong:** 老板在手机上看，图表过小或布局错乱
**Why it happens:** 没有做移动端适配测试
**How to avoid:** 使用ResponsiveContainer + Tailwind响应式类
**Warning signs:** 小屏幕上需要横向滚动

### Pitfall 4: AI成本失控
**What goes wrong:** 智能客服调用频率过高，成本激增
**Why it happens:** 没有做请求限制或缓存
**How to avoid:** 实现FAQ优先机制，常见问题直接返回预设答案
**Warning signs:** API账单增长过快

## Code Examples

### Next.js 16 App Router 基础设置
```typescript
// src/app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'AI案例展示门户',
  description: '制造、医疗、电商行业AI应用案例展示',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
```

### 多模型AI配置
```typescript
// src/lib/ai.ts
import { createOpenAI } from '@ai-sdk/openai';
import { createAnthropic } from '@ai-sdk/anthropic';
import { createGoogleGenerativeAI } from '@ai-sdk/google';

export const openai = createOpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
});

export const anthropic = createAnthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
});

export const google = createGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_API_KEY || '',
});

// 模型选择映射
export const models = {
  'openai/gpt-4o': openai('gpt-4o'),
  'openai/gpt-4o-mini': openai('gpt-4o-mini'),
  'anthropic/claude-3-5-sonnet-20241022': anthropic('claude-3-5-sonnet-20241022'),
  'google/gemini-2.0-flash-exp': google('gemini-2.0-flash-exp'),
};
```

### shadcn/ui Button组件使用
```typescript
// shadcn/ui直接复制到项目中
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export function CaseCard({ title, industry }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <Badge>{industry}</Badge>
      </CardHeader>
      <CardContent>
        <Button>查看详情</Button>
      </CardContent>
    </Card>
  );
}
```

## State of the Art (2024-2025)

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Pages Router | App Router | Next.js 13+ | Server Components成为默认 |
| class组件 | React Hooks + Server Components | React 18+ | 函数式组件成为标准 |
| 自己处理SSE | Vercel AI SDK流式支持 | 2024 | AI应用开发大幅简化 |
| CSS Modules | Tailwind CSS | 2022+ | utility-first成为主流 |
| Chart.js/D3.js | Recharts | 2021+ | React生态中的标准可视化库 |

**New tools/patterns to consider:**
- **React 19 Compiler:** 自动优化React组件，即将稳定
- **Server Actions:** Next.js 14+的表单处理新模式
- **Partial Prerendering:** Next.js 15的混合渲染策略

**Deprecated/outdated:**
- **Next.js Pages Router:** 新项目应使用App Router
- **class组件:** 除了维护旧代码，新代码都用函数式组件
- **CSS-in-JS (styled-components):** Tailwind CSS性能更好

## Sources

### Primary (HIGH confidence)
- /vercel/next.js - App Router, Route Handlers, Data Fetching
- /vercel/ai - AI SDK 6.0, streaming, multi-provider
- /recharts/recharts - Responsive charts, data visualization
- /shadcn-ui/ui - UI components, accessibility

### Secondary (MEDIUM confidence)
- Tailwind CSS官方文档 - utility classes, responsive design
- React.dev官方文档 - Server Components, Hooks

### Tertiary (LOW confidence - needs validation)
- 案例数据爬取策略 - 需要根据具体数据源定制

## Metadata

**Research scope:**
- Core technology: Next.js 16, React 19, TypeScript
- Ecosystem: Vercel AI SDK, Recharts, shadcn/ui, Tailwind CSS
- Patterns: Server Components, streaming responses, responsive visualization
- Pitfalls: Performance, mobile optimization, cost management

**Confidence breakdown:**
- Standard stack: HIGH - verified with Context7, widely adopted
- Architecture: HIGH - from official Next.js/AI SDK docs
- Pitfalls: MEDIUM - based on common patterns, needs real-world validation
- Code examples: HIGH - from Context7/official sources

**Research date:** 2025-04-15
**Valid until:** 2025-05-15 (30 days - stable ecosystem)
