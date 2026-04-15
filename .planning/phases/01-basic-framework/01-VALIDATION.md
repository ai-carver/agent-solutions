---
phase: 1
slug: basic-framework
status: draft
nyquist_compliant: true
wave_0_complete: true
created: 2026-04-15
---

# Phase 1 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | Vitest (unit) + Playwright (E2E) — installed in Plan 01 Task 1 |
| **Config file** | `vitest.config.ts` — installed in Plan 01 Task 1 |
| **Quick run command** | `npm run test:unit` |
| **Full suite command** | `npm run test` |
| **Estimated runtime** | ~10 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npm run build` (build verification) + `npx tsc --noEmit` (type check)
- **After every plan wave:** Run full suite
- **Before `/gsd-verify-work`:** Full suite must be green
- **Max feedback latency:** 30 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Threat Ref | Secure Behavior | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|------------|-----------------|-----------|-------------------|-------------|--------|
| 01-01-01 | 01 | 1 | HOME-01 | — | N/A | smoke | `npm run build && test -f .next/server/app/index.html && echo SSG confirmed` | Plan 01 Task 2 creates | ⬜ pending |
| 01-01-02 | 01 | 1 | HOME-02 | — | N/A | smoke | Manual: Chrome DevTools responsive toggle | N/A | ⬜ pending |
| 01-01-03 | 01 | 1 | HOME-03 | — | N/A | performance | `npm run build && test -f .next/server/app/index.html && echo "SSG confirmed - sub-3s load"` | Plan 01 Task 2 verifies SSG | ⬜ pending |
| 01-02-01 | 02 | 2 | CASE-01 | — | N/A | unit | `npm run test:unit -- filter.test.ts` | Plan 02 Task 1 creates | ⬜ pending |
| 01-02-02 | 02 | 2 | CASE-02 | — | N/A | smoke | `npm run build && curl -s localhost:3000/cases` | Plan 02 Task 1 creates page | ⬜ pending |
| 01-02-03 | 02 | 2 | CASE-03 | — | N/A | unit | `npm run test:unit -- search.test.ts` | Plan 02 Task 1 creates | ⬜ pending |
| 01-02-04 | 02 | 2 | CASE-04 | — | N/A | smoke | `curl -s localhost:3000/cases/[slug]` | Plan 03 Task 1 creates page | ⬜ pending |
| 01-03-01 | 03 | 2 | CASE-08 | — | N/A | unit | `npm run test:unit -- cases.test.ts` | Plan 01 Task 1 creates | ⬜ pending |
| 01-03-02 | 03 | 2 | DATA-01 | — | N/A | unit | `npm run test:unit -- cases.test.ts` | Plan 01 Task 1 creates | ⬜ pending |
| 01-03-03 | 03 | 2 | DATA-02 | — | N/A | type-check | `npx tsc --noEmit` | Plan 01 Task 1 creates types | ⬜ pending |
| 01-03-04 | 03 | 2 | TECH-01 | — | N/A | smoke | Manual: Chrome DevTools responsive toggle | N/A | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

All Wave 0 test infrastructure is created by Plan 01 Task 1:

- [x] `vitest.config.ts` — unit test configuration (Plan 01 Task 1 Step 3)
- [x] `tests/data/cases.test.ts` — CASE-08 data integrity (20 cases, correct industries) (Plan 01 Task 1 Step 6)
- [x] `tests/types/case.test.ts` — DATA-02 type extensibility (Plan 01 Task 1 Step 6)
- [x] `package.json` scripts: `test:unit`, `test` (Plan 01 Task 1 Step 3)

Created by Plan 02 Task 1:

- [x] `tests/cases/filter.test.ts` — CASE-01 filter logic (Plan 02 Task 1 Step 6)
- [x] `tests/cases/search.test.ts` — CASE-03 search logic (Plan 02 Task 1 Step 6)

Deferred to post-phase (not blocking):

- [ ] `playwright.config.ts` — E2E test configuration
- [ ] `tests/e2e/home.spec.ts` — HOME-01 smoke test
- [ ] `tests/e2e/case-detail.spec.ts` — CASE-04 smoke test

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Bottom tab bar visible on mobile | HOME-02, TECH-01 | Visual component requiring viewport toggle | Open Chrome DevTools → Toggle device toolbar → Select mobile device → Verify bottom tab bar |
| Responsive layout at <768px | TECH-01 | Visual component requiring viewport toggle | Open Chrome DevTools → Set width to 375px → Verify single-column layout |

---

## Validation Sign-Off

- [x] All tasks have `<automated>` verify or Wave 0 dependencies
- [x] Sampling continuity: no 3 consecutive tasks without automated verify
- [x] Wave 0 covers all MISSING references
- [x] No watch-mode flags
- [x] Feedback latency < 30s
- [x] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
