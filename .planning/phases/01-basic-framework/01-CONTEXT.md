# Phase 1: 基础框架与案例展示 - Context

**Gathered:** 2025-04-15
**Status:** Ready for planning

<domain>
## Phase Boundary

建立网站基础架构，实现AI案例的展示和浏览功能。包括首页行业选择、案例列表（搜索/筛选）、案例详情页、20个种子案例，以及全站移动端适配。
</domain>

<decisions>
## Implementation Decisions

### 首页设计 (HOME-01, HOME-02)
- **D-01:** 首页采用**三栏大卡片**布局，每个行业（制造/医疗/电商）一张卡片，占满屏幕
- **D-02:** 行业卡片使用**行业图标**作为视觉区分元素（工厂、医院、购物车等抽象图标）
- **D-03:** 每张行业卡片显示**行业名称 + 效果亮点**（如"制造业 - 降本30%"）

### 案例卡片设计 (CASE-01, CASE-02)
- **D-04:** 案例列表采用**瀑布流**布局，桌面端3-4栏，移动端1-2栏
- **D-05:** 每张案例卡片显示**核心信息**：标题 + 企业名 + 行业标签 + ROI数据
- **D-06:** 行业筛选器位于**顶部Tab**，横向排列，可点击切换

### 案例详情结构 (CASE-04, CASE-05)
- **D-07:** 详情页采用**纵向单栏**布局，内容依次排列：标题 → 企业 → 痛点 → 方案 → 效果 → 周期
- **D-08:** Phase 1 阶段效果数据使用**数字卡片**展示（如"↓30%"），Phase 2 升级为图表
- **D-09:** 使用**面包屑导航**：首页 > 制造 > 案例详情

### 导航模式 (HOME-02, TECH-01)
- **D-10:** 全局采用**固定顶部导航**，所有页面显示 Logo + 行业菜单 + 搜索入口
- **D-11:** 移动端(<768px)使用**底部Tab栏**导航，类似APP体验
- **D-12:** 搜索功能位于**列表页顶部**，不在首页和详情页

### Claude's Discretion
- **CD-01:** 具体的配色方案和间距标准
- **CD-02:** 响应式断点的具体数值（768px可作为基准）
- **CD-03:** 首页和列表页的加载骨架屏设计
- **CD-04:** 搜索框的具体交互样式（实时搜索 vs 点击搜索）
- **CD-05:** 案例"核心信息"的具体数据字段定义

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Requirements & Scope
- `.planning/REQUIREMENTS.md` — 完整的 v1 需求规范（28个需求项）
- `.planning/PROJECT.md` — 项目愿景、目标用户画像、核心价值主张

### Technology Stack
- `.planning/research/STACK.md` — 技术栈选型（Next.js 16, shadcn/ui, Tailwind CSS, Recharts）
- `.planning/research/ARCHITECTURE.md` — 推荐的项目结构和架构模式

### Feature Specifications
- `.planning/research/FEATURES.md` — 功能详细说明
- `.planning/research/PITFALLS.md` — 需要避免的常见问题

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- *None — greenfield project*

### Established Patterns
- *None — new project, patterns to be established*

### Integration Points
- *None — starting from scratch*

</code_context>

<specifics>
## Specific Ideas

- 首页三栏大卡片需要视觉冲击力，让用户在5秒内理解这是关于"AI+传统行业"的网站
- 行业图标应简洁抽象，不要太复杂
- 案例卡片的效果数据要醒目（如"降本30%"、"效率提升50%"），这是老板最关心的
- 瀑布流布局时，卡片高度可以不同，让页面更有节奏感
- 面包屑导航可以帮助用户理解当前位置，也方便返回
- 底部Tab栏在移动端要固定，始终可见

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope.

</deferred>

---
*Phase: 01-basic-framework*
*Context gathered: 2025-04-15*
