# AI案例展示门户

## What This Is

一个面向传统行业企业老板和决策者的AI应用案例展示门户。通过真实案例、数据可视化和智能咨询，帮助决策者理解AI如何降本增效，并引导留下联系方式获取定制方案。

目标行业：制造、医疗、电商。每个案例展示企业背景、痛点问题、AI解决方案、效果数据（可视化）和实施周期。

## Core Value

企业老板能在5分钟内找到自己行业的AI落地案例，看到具体的ROI数据，并通过智能客服获得个性化建议。

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] 行业入口首页（制造、医疗、电商三大行业选择）
- [ ] 案例列表页（按行业分类展示）
- [ ] 案例详情页（企业背景、痛点、方案、效果数据可视化、实施周期）
- [ ] 智能客服（多模型AI + 预设FAQ，回答行业AI问题并推荐相关案例）
- [ ] 留资表单（企业名称 + 联系方式，领取《2025 AI+行业落地白皮书》）
- [ ] 数据可视化组件（效果数据用图表呈现）
- [ ] 移动端适配（老板在手机上也能浏览）
- [ ] 数据库直接管理案例内容（无后台）
- [ ] 初期20个种子案例内容（制造/医疗/电商约各6-7个）

### Out of Scope

- 后台管理系统 — 初期数据库直接管理，后续可加
- 用户登录/注册 — 不需要C端用户体系
- 用户提交案例 — 初期只展示官方整理的案例
- 复杂的3D效果 — 数据可视化 + 简洁UI为主，不过度设计
- SaaS订阅模式 — 先聚焦获客线索收集

## Context

**目标用户画像**：传统行业（制造/医疗/电商）的企业老板、决策者。非技术背景，关注ROI和商业价值，时间宝贵，需要快速获取有价值的信息。

**获客路径设计**：浏览案例 → 智能咨询互动 → 感兴趣 → 领取白皮书（钩子） → 留下联系方式 → 后续人工跟进

**案例来源**：初期手动整理20个种子案例，从公开渠道（AI厂商案例页、行业报告、新闻）爬取整理。

**智能客服定位**：不仅回答问题，更要主动推荐相关案例，引导用户深入浏览并最终留资。

## Constraints

- **时间**: 需要快速上线验证获客效果
- **内容**: 案例内容需要持续更新，保持新鲜度
- **技术**: 智能客服需要支持多模型切换（成本/质量平衡）
- **合规**: 案例数据需要真实可验证，避免过度承诺

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| 目标用户定位于老板而非IT人员 | 老板是决策者，关注ROI而非技术细节 | — Pending |
| 无后台，数据库直接管理 | 快速启动，避免过度工程化 | — Pending |
| 留资钩子使用白皮书 | 老板对行业报告敏感，降低留资门槛 | — Pending |
| 聚焦三大行业（制造/医疗/电商） | 避免面面俱到，先做深做透 | — Pending |
| 智能客服支持多模型 | 灵活切换，平衡成本与质量 | — Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2025-04-15 after initialization*
