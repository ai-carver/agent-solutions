<!-- GSD:project-start source:PROJECT.md -->
## Project

**AI案例展示门户**

一个面向传统行业企业老板和决策者的AI应用案例展示门户。通过真实案例、数据可视化和智能咨询，帮助决策者理解AI如何降本增效，并引导留下联系方式获取定制方案。

目标行业：制造、医疗、电商。每个案例展示企业背景、痛点问题、AI解决方案、效果数据（可视化）和实施周期。

**Core Value:** 企业老板能在5分钟内找到自己行业的AI落地案例，看到具体的ROI数据，并通过智能客服获得个性化建议。

### Constraints

- **时间**: 需要快速上线验证获客效果
- **内容**: 案例内容需要持续更新，保持新鲜度
- **技术**: 智能客服需要支持多模型切换（成本/质量平衡）
- **合规**: 案例数据需要真实可验证，避免过度承诺
<!-- GSD:project-end -->

<!-- GSD:stack-start source:research/STACK.md -->
## Technology Stack

## Summary
- **Next.js 16 App Router**：最新的React Server Components、流式渲染、内置API路由
- **shadcn/ui**：基于Radix UI的可访问组件，直接复制到项目中，完整控制样式
- **Vercel AI SDK 6.0**：统一的多模型API，支持Claude、OpenAI、Gemini等，流式响应开箱即用
- **Recharts**：基于React + D3的声明式图表库，ResponsiveContainer自动响应式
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
## Architecture Patterns
### Recommended Project Structure
### Pattern 1: AI Chatbot with Streaming
### Pattern 2: Responsive Data Visualization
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
## Common Pitfalls
### Pitfall 1: 流式响应超时
### Pitfall 2: 图表数据更新不及时
### Pitfall 3: 移动端体验差
### Pitfall 4: AI成本失控
## Code Examples
### Next.js 16 App Router 基础设置
### 多模型AI配置
### shadcn/ui Button组件使用
## State of the Art (2024-2025)
| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Pages Router | App Router | Next.js 13+ | Server Components成为默认 |
| class组件 | React Hooks + Server Components | React 18+ | 函数式组件成为标准 |
| 自己处理SSE | Vercel AI SDK流式支持 | 2024 | AI应用开发大幅简化 |
| CSS Modules | Tailwind CSS | 2022+ | utility-first成为主流 |
| Chart.js/D3.js | Recharts | 2021+ | React生态中的标准可视化库 |
- **React 19 Compiler:** 自动优化React组件，即将稳定
- **Server Actions:** Next.js 14+的表单处理新模式
- **Partial Prerendering:** Next.js 15的混合渲染策略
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
- Core technology: Next.js 16, React 19, TypeScript
- Ecosystem: Vercel AI SDK, Recharts, shadcn/ui, Tailwind CSS
- Patterns: Server Components, streaming responses, responsive visualization
- Pitfalls: Performance, mobile optimization, cost management
- Standard stack: HIGH - verified with Context7, widely adopted
- Architecture: HIGH - from official Next.js/AI SDK docs
- Pitfalls: MEDIUM - based on common patterns, needs real-world validation
- Code examples: HIGH - from Context7/official sources
<!-- GSD:stack-end -->

<!-- GSD:conventions-start source:CONVENTIONS.md -->
## Conventions

Conventions not yet established. Will populate as patterns emerge during development.
<!-- GSD:conventions-end -->

<!-- GSD:architecture-start source:ARCHITECTURE.md -->
## Architecture

Architecture not yet mapped. Follow existing patterns found in the codebase.
<!-- GSD:architecture-end -->

<!-- GSD:skills-start source:skills/ -->
## Project Skills

No project skills found. Add skills to any of: `.claude/skills/`, `.agents/skills/`, `.cursor/skills/`, or `.github/skills/` with a `SKILL.md` index file.
<!-- GSD:skills-end -->

<!-- GSD:workflow-start source:GSD defaults -->
## GSD Workflow Enforcement

Before using Edit, Write, or other file-changing tools, start work through a GSD command so planning artifacts and execution context stay in sync.

Use these entry points:
- `/gsd-quick` for small fixes, doc updates, and ad-hoc tasks
- `/gsd-debug` for investigation and bug fixing
- `/gsd-execute-phase` for planned phase work

Do not make direct repo edits outside a GSD workflow unless the user explicitly asks to bypass it.
<!-- GSD:workflow-end -->



<!-- GSD:profile-start -->
## Developer Profile

> Profile not yet configured. Run `/gsd-profile-user` to generate your developer profile.
> This section is managed by `generate-claude-profile` -- do not edit manually.
<!-- GSD:profile-end -->
