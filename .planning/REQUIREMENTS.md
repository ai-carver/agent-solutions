# Requirements: AI案例展示门户

**Defined:** 2025-04-15
**Core Value:** 企业老板能在5分钟内找到自己行业的AI落地案例，看到具体的ROI数据，并通过智能客服获得个性化建议。

## v1 Requirements

### 首页与导航 (HOME)

- [ ] **HOME-01**: 用户可以在首页看到三大行业（制造/医疗/电商）的选择入口
- [ ] **HOME-02**: 导航栏在移动端和桌面端都能正常使用
- [ ] **HOME-03**: 页面加载时间 < 3秒

### 案例展示 (CASES)

- [ ] **CASE-01**: 用户可以按行业筛选案例（制造/医疗/电商）
- [ ] **CASE-02**: 案例卡片展示标题、企业、行业、效果摘要
- [ ] **CASE-03**: 用户可以搜索案例（关键词搜索）
- [ ] **CASE-04**: 用户可以查看案例详情页（企业背景、痛点、方案、效果、周期）
- [ ] **CASE-05**: 案例详情页展示效果数据的可视化图表
- [ ] **CASE-06**: 案例详情页展示实施周期可视化
- [ ] **CASE-07**: 用户可以查看相关案例推荐（同行业）
- [ ] **CASE-08**: 系统包含20个种子案例（制造/医疗/电商各6-7个）

### 智能客服 (CHAT)

- [ ] **CHAT-01**: 用户可以在聊天界面输入问题
- [ ] **CHAT-02**: AI能够流式回复（实时显示）
- [ ] **CHAT-03**: AI能够回答"XX行业怎么用AI"这类咨询问题
- [ ] **CHAT-04**: AI能够推荐用户所在行业的相关案例
- [ ] **CHAT-05**: 系统支持多模型切换（Claude/OpenAI/Gemini）
- [ ] **CHAT-06**: 系统能够优先匹配FAQ预设答案（简单问题）
- [ ] **CHAT-07**: 聊天界面在移动端友好显示

### 获客转化 (CONVERT)

- [ ] **CONV-01**: 用户可以填写留资表单（企业名称 + 联系方式）
- [ ] **CONV-02**: 留资后用户可以下载《2025 AI+行业落地白皮书》
- [ ] **CONV-03**: 表单提交后系统能够发送通知
- [ ] **CONV-04**: 每个案例详情页有"咨询"转化入口

### 数据管理 (DATA)

- [ ] **DATA-01**: 案例内容通过数据库直接管理（无需后台）
- [ ] **DATA-02**: 数据结构支持后续扩展

### 技术质量 (TECH)

- [ ] **TECH-01**: 网站在移动端（手机/平板）正常显示
- [ ] **TECH-02**: 图表支持响应式适配
- [ ] **TECH-03**: API密钥不暴露给客户端

## v2 Requirements

### 差异化功能（deferred to future release）

- **DIFF-01**: ROI计算器 - 用户输入企业规模，估算AI应用后的潜在收益
- **DIFF-02**: 行业报告生成 - 基于用户关注的案例生成个性化报告
- **DIFF-03**: 案例对比功能 - 支持选择多个案例进行横向对比
- **DIFF-04**: 智能推荐引擎 - 基于用户意图的更精准推荐

### 增强功能（deferred）

- **ENH-01**: 案例分享功能 - 分享到社交媒体
- **ENH-02**: 无限滚动加载 - 替代分页
- **ENH-03**: 后台管理系统 - 可视化案例内容管理

## Out of Scope

| Feature | Reason |
|---------|--------|
| 用户登录/注册 | B2B获客场景，降低门槛比用户体系更重要 |
| 用户评论/点赞 | 案例是官方精选的，UGC初期不重要 |
| 案例提交功能 | 初期案例都是官方整理的 |
| 后台管理界面 | 数据库直接管理，避免过度工程化 |
| 复杂的3D效果 | 数据可视化 + 简洁UI为主 |
| 多语言支持 | 初期只服务中文市场 |
| 移动原生App | 响应式网页足够 |
| SaaS订阅模式 | 先聚焦获客线索收集 |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| HOME-01 | Phase 1 | Pending |
| HOME-02 | Phase 1 | Pending |
| HOME-03 | Phase 1 | Pending |
| CASE-01 | Phase 1 | Pending |
| CASE-02 | Phase 1 | Pending |
| CASE-03 | Phase 1 | Pending |
| CASE-04 | Phase 1 | Pending |
| CASE-05 | Phase 2 | Pending |
| CASE-06 | Phase 2 | Pending |
| CASE-07 | Phase 2 | Pending |
| CASE-08 | Phase 1 | Pending |
| CHAT-01 | Phase 3 | Pending |
| CHAT-02 | Phase 3 | Pending |
| CHAT-03 | Phase 3 | Pending |
| CHAT-04 | Phase 3 | Pending |
| CHAT-05 | Phase 3 | Pending |
| CHAT-06 | Phase 3 | Pending |
| CHAT-07 | Phase 3 | Pending |
| CONV-01 | Phase 4 | Pending |
| CONV-02 | Phase 4 | Pending |
| CONV-03 | Phase 4 | Pending |
| CONV-04 | Phase 4 | Pending |
| DATA-01 | Phase 1 | Pending |
| DATA-02 | Phase 1 | Pending |
| TECH-01 | Phase 1 | Pending |
| TECH-02 | Phase 2 | Pending |
| TECH-03 | Phase 3 | Pending |

**Coverage:**
- v1 requirements: 28 total
- Mapped to phases: 28
- Unmapped: 0 ✓

---
*Requirements defined: 2025-04-15*
*Last updated: 2025-04-15 after initial definition*
