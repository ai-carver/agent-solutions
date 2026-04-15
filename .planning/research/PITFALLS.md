# Pitfalls Research: AI案例展示门户

**Researched:** 2025-04-15
**Domain:** Web应用开发 + AI集成 + 获客网站
**Confidence:** HIGH

## Summary

构建AI案例展示门户时，需要避免的常见坑主要分为四类：**技术实现**、**AI集成**、**用户体验**、**商业目标**。

最致命的坑：
1. **过度设计** - 功能太多，上线太慢
2. **AI成本失控** - 没有控制机制，账单爆炸
3. **移动端忽视** - 老板用手机看，体验很差
4. **获客路径断裂** - 看了案例但不知道怎么联系

**Primary recommendation:** MVP优先，每个功能问"这对获客有帮助吗？"，不做无意义的完美。

## Technical Pitfalls

### Pitfall 1: Server Components滥用
**What goes wrong:** 把所有组件都写成Server Component，交互功能无法实现
**Why it happens:** Next.js 13+默认RSC，容易过度使用
**How to avoid:**
- 有状态/交互的组件标记 `'use client'`
- 聊天、搜索、筛选等必须是Client Component
- 静态内容用Server Component

**Warning signs:** `useState`报错、事件处理器无法使用

### Pitfall 2: 环境变量未设置
**What goes wrong:** API调用失败，因为密钥没配置
**Why it happens:** .env.local没提交到Git，部署时忘记配置
**How to avoid:**
- 使用`.env.example`模板
- 部署前检查环境变量清单
- 启动时验证必需的环境变量

**Warning signs:** API返回401/500错误

### Pitfall 3: 图片未优化
**What goes wrong:** 页面加载慢，Lighthouse分数低
**Why it happens:** 直接用`<img>`标签，没用Next.js Image
**How to avoid:**
- 使用`next/image`组件
- 配置图片域名（external images）
- 压缩和转换格式

**Warning signs:** Lighthouse性能分数 < 70

### Pitfall 4: 缓存策略错误
**What goes wrong:** 案例更新后，用户看到旧内容
**Why it happens:** Next.js默认强缓存
**How to avoid:**
- 案例数据设置`revalidate: 3600`
- 使用`on-demand revalidation`更新特定页面
- 静态生成后手动触发重新构建

**Warning signs:** 更新案例后看不到变化

## AI Integration Pitfalls

### Pitfall 5: AI成本失控
**What goes wrong:** 智能客服被频繁调用，成本激增
**Why it happens:** 没有请求限制，每次都调用AI
**How to avoid:**
- 实现FAQ优先匹配
- 简单问题用预设答案
- 设置用户请求频率限制
- 使用更便宜的模型处理简单问题

**Warning signs:** API账单增长超过预期

### Pitfall 6: 流式响应超时
**What goes wrong:** AI回复长文本时中断
**Why it happens:** Next.js API默认超时时间短
**How to avoid:**
- 在API Route设置`export const maxDuration = 30;`
- 前端处理超时和错误
- 提供重试机制

**Warning signs:** 聊天中途断开

### Pitfall 7: 上下文丢失
**What goes wrong:** AI回复不连贯，记不住之前的话
**Why it happens:** 没有维护对话历史
**How to avoid:**
- 前端维护messages数组
- 每次请求发送完整历史
- 考虑上下文窗口限制

**Warning signs:** AI反复问同样的问题

### Pitfall 8: 模型选择不当
**What goes wrong:** 简单问题用了昂贵模型
**Why it happens:** 没有根据问题复杂度选择模型
**How to avoid:**
- FAQ用预设答案（不调用AI）
- 简单咨询用GPT-4o-mini
- 复杂分析用Claude 3.5 Sonnet
- 实现模型路由逻辑

**Warning signs:** 成本高但体验没提升

## UX Pitfalls

### Pitfall 9: 移动端体验差
**What goes wrong:** 老板用手机访问，图表看不清，按钮点不到
**Why it happens:** 只在桌面端测试
**How to avoid:**
- 所有图表用ResponsiveContainer
- 按钮至少44x44px
- 使用Tailwind响应式类
- 真机测试

**Warning signs:** 移动端需要横向滚动

### Pitfall 10: 信息过载
**What goes wrong:** 案例详情文字太多，老板没耐心看
**Why it happens:** 想展示所有细节
**How to avoid:**
- 数据可视化优先
- 关键信息突出显示
- 折叠次要内容
- 用视频/图片替代长文

**Warning signs:** 页面 bounce率 > 70%

### Pitfall 11: 获客路径不清晰
**What goes wrong:** 用户看了案例，但不知道下一步怎么办
**Why it happens:** 没有设计转化路径
**How to avoid:**
- 每个案例详情有"咨询"按钮
- 智能客服主动引导留资
- 白皮书钩子显眼
- 联系方式随处可见

**Warning signs:** 访客多但留资少

### Pitfall 12: 加载速度慢
**What goes wrong:** 首屏加载超过3秒
**Why it happens:** 没做性能优化
**How to avoid:**
- 使用Server Components
- 图片懒加载
- 代码分割
- CDN加速

**Warning signs:** Lighthouse加载分数 < 60

## Business Pitfalls

### Pitfall 13: 案例数据不准确
**What goes wrong:** 展示的数据有问题，失去信任
**Why it happens:** 没有验证数据来源
**How to avoid:**
- 所有案例标注来源
- 效果数据要有依据
- 避免夸大其词
- 定期更新核实

**Warning signs:** 用户质疑数据真实性

### Pitfall 14: 目标用户错位
**What goes wrong:** 内容太技术，老板看不懂
**Why it happens:** 写内容时面向技术人员
**How to avoid:**
- 用ROI说话，不谈技术细节
- 强调商业价值
- 语言简洁直白
- 减少专业术语

**Warning signs:** 用户反馈"看不懂"

### Pitfall 15: 过早优化
**What goes wrong:** 花时间做不重要的功能
**Why it happens:** 想做得"完美"
**How to avoid:**
- 问自己"这对获客有帮助吗？"
- MVP优先上线
- 根据数据决定优化方向
- 2/8原则

**Warning signs:** 开发很久还没上线

### Pitfall 16: 忽视SEO
**What goes wrong:** 搜索引擎找不到网站
**Why it happens:** 全用Client Components
**How to avoid:**
- 用Server Components渲染内容
- 设置metadata
- 生成sitemap
- 优化图片alt

**Warning signs:** 搜索不到网站

## Phase-Specific Pitfalls

### Phase 1: 基础框架
- **坑:** 配置复杂化
- **解:** 用create-next-app默认配置，后续再调整

### Phase 2: 案例展示
- **坑:** 数据结构频繁改动
- **解:** 初始设计留有余量，字段可扩展

### Phase 3: 数据可视化
- **坑:** 图表种类太多
- **解:** 专注2-3种核心图表

### Phase 4: 智能客服
- **坑:** AI回复质量不稳定
- **解:** 充分的prompt工程 + FAQ兜底

### Phase 5: 获客转化
- **坑:** 表单字段太多
- **解:** 只问必需信息，企业名+联系方式

## Prevention Checklist

### 开发阶段
- [ ] 所有交互组件标记'use client'
- [ ] 环境变量有.example模板
- [ ] 图片使用next/image
- [ ] 设置合理的revalidate时间

### AI集成
- [ ] 实现FAQ优先机制
- [ ] 设置API Route maxDuration
- [ ] 实现请求频率限制
- [ ] 前端维护对话历史

### 用户体验
- [ ] 移动端真机测试
- [ ] 数据可视化优先
- [ ] 清晰的获客路径
- [ ] Lighthouse分数 > 80

### 商业验证
- [ ] 案例数据有来源
- [ ] 语言面向决策者
- [ ] MVP快速上线
- [ ] 基础SEO配置

## Sources

- Next.js官方最佳实践
- Vercel AI SDK文档
- Web Performance优化指南

## Metadata

**Research scope:**
- Technical pitfalls: Next.js, Server Components, performance
- AI pitfalls: 成本控制、流式响应、上下文管理
- UX pitfalls: 移动端、信息架构、转化路径
- Business pitfalls: 数据准确性、用户定位、SEO

**Confidence breakdown:**
- Technical pitfalls: HIGH - 基于Next.js开发经验
- AI pitfalls: HIGH - 基于AI SDK文档和常见问题
- UX pitfalls: MEDIUM - 基于B2B网站最佳实践
- Business pitfalls: MEDIUM - 基于获客网站经验

**Research date:** 2025-04-15
