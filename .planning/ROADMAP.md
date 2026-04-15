# Roadmap: AI案例展示门户

**Created:** 2025-04-15
**Phases:** 4
**Total Requirements:** 28

## Overview

本路线图将AI案例展示门户项目分解为4个阶段，每个阶段专注于特定的功能模块和业务价值。

| # | Phase | Goal | Requirements | Success Criteria |
|---|-------|------|--------------|------------------|
| 1 | 基础框架与案例展示 | 建立网站基础，展示案例内容 | HOME-01~03, CASE-01~04/08, DATA-01~02, TECH-01 | 用户能浏览案例，移动端可用 |
| 2 | 数据可视化 | 用图表展示案例效果数据 | CASE-05~07, TECH-02 | 用户能直观看到ROI数据 |
| 3 | 智能互动 | AI聊天机器人与案例推荐 | CHAT-01~07, TECH-03 | 用户能获得AI咨询和案例推荐 |
| 4 | 获客转化 | 完善留资流程 | CONV-01~04 | 用户能留下联系方式并下载白皮书 |

## Phase Details

### Phase 1: 基础框架与案例展示

**目标**: 建立网站基础架构，实现案例的展示和浏览功能

**需求覆盖**:
- HOME-01, HOME-02, HOME-03 (首页与导航)
- CASE-01, CASE-02, CASE-03, CASE-04, CASE-08 (案例展示)
- DATA-01, DATA-02 (数据管理)
- TECH-01 (技术质量-移动端)

**Plans:** 3 plans in 2 waves

Plans:
- [ ] 01-01-PLAN.md -- Project scaffold, types, seed data, homepage, and navigation
- [ ] 01-02-PLAN.md -- Case list page with industry filter, search, and masonry grid
- [ ] 01-03-PLAN.md -- Case detail page with breadcrumb, content sections, and number cards

**成功标准**:
1. 用户可以在首页选择三大行业之一
2. 用户可以浏览该行业的案例列表
3. 用户可以点击查看案例详情
4. 移动端访问正常显示
5. 页面加载时间 < 3秒
6. 系统包含20个种子案例

### Phase 2: 数据可视化

**目标**: 用图表直观展示案例效果数据，突出ROI价值

**需求覆盖**:
- CASE-05 (效果数据可视化)
- CASE-06 (实施周期可视化)
- CASE-07 (相关案例推荐)
- TECH-02 (图表响应式)

**成功标准**:
1. 案例详情页展示效果数据的图表（柱状图/折线图）
2. 案例详情页展示实施周期可视化
3. 图表在移动端正常显示
4. 用户可以看到相关案例推荐

**主要任务**:
- 集成Recharts库
- 实现效果数据图表组件
- 实现实施周期图表组件
- 使用ResponsiveContainer实现响应式
- 实现相关案例推荐逻辑
- 数据图表优化

### Phase 3: 智能互动

**目标**: 实现AI聊天机器人，提供智能咨询和案例推荐

**需求覆盖**:
- CHAT-01~07 (智能客服)
- TECH-03 (API密钥安全)

**成功标准**:
1. 用户可以在聊天界面输入问题
2. AI能够流式回复（实时显示）
3. AI能够回答行业AI应用问题
4. AI能够推荐相关案例
5. 系统支持多模型切换
6. 简单问题优先使用FAQ预设答案
7. 聊天界面移动端友好

**主要任务**:
- 集成Vercel AI SDK
- 创建聊天UI组件（输入框、消息列表）
- 实现流式响应处理
- 配置多模型支持（Claude/OpenAI/Gemini）
- 创建FAQ预设数据
- 实现FAQ优先匹配逻辑
- 实现案例推荐功能
- 配置环境变量和API密钥
- 移动端聊天界面优化

### Phase 4: 获客转化

**目标**: 完善留资流程，实现商业转化目标

**需求覆盖**:
- CONV-01~04 (获客转化)

**成功标准**:
1. 用户可以填写留资表单
2. 留资后可以下载白皮书
3. 表单提交后发送通知
4. 每个案例详情页有咨询入口

**主要任务**:
- 创建留资表单组件
- 实现表单验证
- 准备白皮书PDF文件
- 实现白皮书下载功能
- 实现表单提交通知（邮件/内部系统）
- 在案例详情页添加转化入口
- 完善获客路径

## Phase Dependencies

```
Phase 1: 基础框架 (必须先完成)
    ↓
Phase 2: 数据可视化 (依赖案例数据结构)
    ↓
Phase 3: 智能互动 (依赖案例数据)
    ↓
Phase 4: 获客转化 (依赖整体功能完整性)
```

**并行机会**:
- Phase 3和Phase 4可以部分并行开发
- 案例数据准备可以在Phase 1之前开始

## Risk Mitigation

| Risk | Phase | Mitigation |
|------|-------|------------|
| 案例数据准备不足 | Phase 1 | 提前准备数据模板，预留扩展空间 |
| AI成本失控 | Phase 3 | FAQ优先机制 + 请求频率限制 |
| 移动端体验差 | All | 每个阶段都需要真机测试 |
| 获客效果差 | Phase 4 | A/B测试转化路径，优化文案 |

## Milestone Definition

**Phase 1 完成**: 基础网站可用，用户能浏览案例
**Phase 2 完成**: 案例数据可视化，用户能看到ROI
**Phase 3 完成**: 智能客服上线，用户能获得AI咨询
**Phase 4 完成**: 留资流程完善，网站正式运营

## Estimated Timeline

| Phase | Duration | Deliverable |
|-------|----------|-------------|
| Phase 1 | 2 weeks | 基础网站上线 |
| Phase 2 | 1 week | 数据可视化完成 |
| Phase 3 | 1 week | 智能客服上线 |
| Phase 4 | 1 week | 获客转化完成 |
| **Total** | **5 weeks** | **MVP Launch** |

---
*Roadmap created: 2025-04-15*
