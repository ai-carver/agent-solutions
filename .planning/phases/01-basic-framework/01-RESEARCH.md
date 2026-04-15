# Phase 1: Basic Framework & Case Display - Research

**Researched:** 2026-04-15
**Domain:** Next.js 16 App Router + shadcn/ui + Tailwind CSS v4 responsive web application
**Confidence:** HIGH

## Summary

Phase 1 establishes the foundational web application: a Next.js 16 App Router project with three core pages (homepage, case list, case detail), 20 seed cases stored in JSON, full mobile responsiveness including a bottom tab bar, and breadcrumb navigation. The stack is mature and well-documented: create-next-app@16.2.3 bundles Tailwind CSS v4 by default, shadcn/ui has full v4 + React 19 support, and all package versions are current and compatible.

The primary technical decisions that need resolution are: (1) Tailwind CSS v4 vs v3 -- create-next-app@16 now defaults to v4, and shadcn/ui supports v4 natively, so v4 is the recommended choice despite the original STACK.md specifying 3.4+; (2) CSS-based masonry layout vs a library -- CSS `column-count` is sufficient for 20 cards and avoids an extra dependency; (3) client-side search/filtering vs server-side -- with only 20 seed cases, client-side filtering is simpler and faster.

**Primary recommendation:** Use `create-next-app@latest` with defaults (which gives Tailwind v4 + App Router), then `npx shadcn@latest init` for component setup. Build all three pages as Server Components with thin Client Component wrappers only for search/filter interaction. Store seed cases as typed JSON files imported directly.

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- **D-01:** Homepage uses **three-column large card** layout, one card per industry (manufacturing/medical/e-commerce), full screen
- **D-02:** Industry cards use **industry icons** as visual differentiators (factory, hospital, shopping cart abstract icons)
- **D-03:** Each industry card shows **industry name + effect highlight** (e.g., "Manufacturing - 30% cost reduction")
- **D-04:** Case list uses **waterfall/masonry** layout, desktop 3-4 columns, mobile 1-2 columns
- **D-05:** Each case card shows **core info**: title + company name + industry tag + ROI data
- **D-06:** Industry filter located at **top tabs**, horizontal arrangement, clickable to switch
- **D-07:** Detail page uses **single-column vertical** layout: title -> company -> pain points -> solution -> results -> timeline
- **D-08:** Phase 1 effect data uses **number cards** (e.g., "down 30%"), Phase 2 upgrades to charts
- **D-09:** **Breadcrumb navigation**: Home > Manufacturing > Case Detail
- **D-10:** Global **fixed top navigation**, all pages show Logo + industry menu + search entry
- **D-11:** Mobile (<768px) uses **bottom tab bar** navigation, similar to APP experience
- **D-12:** Search function at **top of list page** only, not on homepage or detail pages

### Claude's Discretion
- **CD-01:** Specific color scheme and spacing standards
- **CD-02:** Specific responsive breakpoint values (768px can serve as baseline)
- **CD-03:** Skeleton screen design for homepage and list page loading
- **CD-04:** Search box interaction style (real-time search vs click search)
- **CD-05:** Case "core info" specific data field definitions

### Deferred Ideas (OUT OF SCOPE)
None -- discussion stayed within phase scope.
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| HOME-01 | Homepage shows three industry selection entries (manufacturing/medical/e-commerce) | D-01/D-02/D-03 + Next.js App Router page.tsx + shadcn Card + Lucide icons |
| HOME-02 | Navigation works on both mobile and desktop | D-10/D-11 + fixed top nav + bottom tab bar pattern |
| HOME-03 | Page load time < 3 seconds | Server Components + static generation + no heavy client JS |
| CASE-01 | Filter cases by industry (manufacturing/medical/e-commerce) | D-06 + client-side filtering with useState |
| CASE-02 | Case cards show title, company, industry, effect summary | D-05 + shadcn Card + Badge component |
| CASE-03 | Search cases by keyword | D-12 + client-side search with input debouncing |
| CASE-04 | Case detail page (company background, pain points, solution, results, timeline) | D-07/D-08 + single-column layout + number cards |
| CASE-08 | 20 seed cases (6-7 per industry) | JSON data file + TypeScript type definition |
| DATA-01 | Case content managed via database/direct management (no backend) | JSON files + TypeScript types for Phase 1 |
| DATA-02 | Data structure supports future extension | Extensible TypeScript interface design |
| TECH-01 | Website displays correctly on mobile (phone/tablet) | Tailwind responsive breakpoints + bottom tab bar |
</phase_requirements>

## Standard Stack

### Core
| Library | Verified Version | Purpose | Why Standard |
|---------|-----------------|---------|--------------|
| Next.js | 16.2.3 `[VERIFIED: npm registry]` | React full-stack framework | App Router, Server Components, ISR |
| React | 19.2.5 `[VERIFIED: npm registry]` | UI library | Latest, ships with Next.js 16 |
| TypeScript | 6.0.2 `[VERIFIED: npm registry]` | Type safety | Essential for data structure correctness |
| Tailwind CSS | 4.2.2 `[VERIFIED: npm registry]` | Styling framework | Default in create-next-app@16, utility-first |

### UI Components
| Library | Verified Version | Purpose | When to Use |
|---------|-----------------|---------|-------------|
| shadcn/ui | latest `[VERIFIED: npm registry]` | UI component library | Card, Badge, Breadcrumb, Button, Input, Tabs |
| Lucide React | 1.8.0 `[VERIFIED: npm registry]` | Icon library | Industry icons (Factory, Heart, ShoppingCart) |
| tw-animate-css | 1.4.0 `[VERIFIED: npm registry]` | Animation utilities | Replaces deprecated tailwindcss-animate for shadcn |

### Not Needed in Phase 1
| Library | Reason |
|---------|--------|
| Recharts | Phase 1 uses number cards (D-08); charts come in Phase 2 |
| Vercel AI SDK | Chatbot is Phase 3 |
| better-sqlite3 / Prisma | JSON files sufficient for 20 seed cases |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Tailwind CSS v4 | Tailwind CSS v3 | v3 has more tutorials but v4 is default in create-next-app@16 and shadcn fully supports it |
| CSS column-count masonry | masonic / react-masonry-css | Libraries add weight for only 20 cards; CSS is simpler |
| Client-side search | Server-side search API | 20 cases = tiny dataset, client-side is faster and simpler |
| JSON data file | SQLite database | Over-engineering for 20 static cases; JSON + TypeScript types are sufficient |

**Installation:**
```bash
# Create Next.js project (Tailwind v4 + App Router are defaults)
npx create-next-app@latest ai-cases --typescript --tailwind --app --import-alias "@/*"

cd ai-cases

# Initialize shadcn/ui (auto-detects Tailwind v4)
npx shadcn@latest init

# Add required shadcn components
npx shadcn@latest add card badge breadcrumb button input tabs skeleton separator
```

**Critical: Tailwind v4 Migration Note**

The original STACK.md specified Tailwind CSS 3.4+, but `create-next-app@16` now defaults to Tailwind v4. Key differences that affect Phase 1:

| Aspect | Tailwind v3 | Tailwind v4 |
|--------|------------|------------|
| Config | `tailwind.config.js` | `@theme` directive in CSS |
| Plugins | `tailwindcss-animate` | `tw-animate-css` import |
| Colors | HSL CSS variables | OKLCH CSS variables (shadcn handles this) |
| Content | `content: [...]` in config | Auto-detected from source |
| Setup | PostCSS plugin | PostCSS plugin (same) |

shadcn/ui handles this migration automatically during `npx shadcn@latest init` -- it detects Tailwind v4 and generates the correct `globals.css` with `@theme inline` blocks and OKLCH color variables. `[VERIFIED: shadcn/ui Tailwind v4 docs]`

## Architecture Patterns

### Recommended Project Structure

```
ai-cases/
├── src/
│   ├── app/
│   │   ├── layout.tsx            # Root layout: top nav, font, metadata
│   │   ├── page.tsx              # Homepage: 3 industry cards (Server Component)
│   │   ├── cases/
│   │   │   ├── page.tsx          # Case list: filter tabs + search + masonry grid
│   │   │   └── [slug]/
│   │   │       └── page.tsx      # Case detail: single-column + number cards
│   │   └── globals.css           # Tailwind v4 + shadcn CSS variables
│   │
│   ├── components/
│   │   ├── ui/                   # shadcn/ui components (auto-generated)
│   │   │   ├── card.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── breadcrumb.tsx
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── tabs.tsx
│   │   │   ├── skeleton.tsx
│   │   │   └── separator.tsx
│   │   ├── layout/
│   │   │   ├── top-nav.tsx       # Fixed top navigation (Server Component)
│   │   │   ├── mobile-nav.tsx    # Bottom tab bar (Client Component)
│   │   │   └── breadcrumb-nav.tsx # Breadcrumb component (Client Component)
│   │   └── cases/
│   │       ├── industry-card.tsx  # Homepage industry card
│   │       ├── case-card.tsx      # Case list card
│   │       ├── case-filter.tsx    # Industry filter tabs (Client Component)
│   │       ├── case-search.tsx    # Search input (Client Component)
│   │       ├── case-grid.tsx      # Masonry grid wrapper
│   │       ├── case-detail.tsx    # Detail page content sections
│   │       └── number-card.tsx    # Effect data display card
│   │
│   ├── data/
│   │   └── cases.ts              # 20 seed cases + type-safe data access functions
│   │
│   ├── lib/
│   │   └── utils.ts              # cn() utility (from shadcn init)
│   │
│   └── types/
│       └── case.ts               # Case interface definition
│
├── public/
│   └── (static assets if any)
│
├── tailwind.config.ts            # May be minimal or empty in v4
├── next.config.ts
├── tsconfig.json
├── package.json
└── .env.example                  # Template for environment variables
```

### Pattern 1: Root Layout with Fixed Top Navigation

**What:** Server Component root layout renders fixed top nav on all pages with `sticky top-0 z-50`.

**When to use:** Every page inherits this layout from App Router.

```tsx
// src/app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { TopNav } from '@/components/layout/top-nav';
import { MobileNav } from '@/components/layout/mobile-nav';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'AI案例展示门户',
  description: '制造、医疗、电商行业AI应用案例展示 - 降本增效真实案例',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className={inter.className}>
        <TopNav />
        <main className="min-h-screen pt-16 pb-20 md:pb-0">
          {/* pt-16: offset for fixed top nav
              pb-20: offset for mobile bottom nav (hidden on md+) */}
          {children}
        </main>
        <MobileNav />
      </body>
    </html>
  );
}
```

**Why Server Component:** TopNav has no interactivity -- it is pure navigation links. MobileNav needs `'use client'` because it may track active route.

### Pattern 2: Homepage Three-Column Industry Cards

**What:** Server Component rendering three full-width cards in a grid, linking to `/cases?industry=manufacturing|medical|ecommerce`.

```tsx
// src/app/page.tsx
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Factory, HeartPulse, ShoppingCart } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI案例展示门户 - 首页',
};

const industries = [
  {
    key: 'manufacturing',
    name: '制造业',
    icon: Factory,
    highlight: '降本30%',
    color: 'bg-blue-500',
  },
  {
    key: 'medical',
    name: '医疗行业',
    icon: HeartPulse,
    highlight: '效率提升50%',
    color: 'bg-green-500',
  },
  {
    key: 'ecommerce',
    name: '电商行业',
    icon: ShoppingCart,
    highlight: '转化率提升40%',
    color: 'bg-orange-500',
  },
];

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8">
        AI赋能传统行业，降本增效看得见
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {industries.map((industry) => {
          const Icon = industry.icon;
          return (
            <Link key={industry.key} href={`/cases?industry=${industry.key}`}>
              <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader className="text-center">
                  <div className={`mx-auto mb-4 w-16 h-16 rounded-full ${industry.color} flex items-center justify-center`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl">{industry.name}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-3xl font-bold text-primary">
                    {industry.highlight}
                  </p>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
```

### Pattern 3: Case List with Client-Side Filtering + Search

**What:** Server Component fetches all cases, passes to Client Component wrapper that handles filtering and search.

```tsx
// src/app/cases/page.tsx (Server Component)
import { CaseListClient } from '@/components/cases/case-list-client';
import { getAllCases } from '@/data/cases';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI案例 - 全部案例',
};

export const revalidate = 3600; // ISR: revalidate every hour

export default async function CasesPage() {
  const cases = await getAllCases();
  return <CaseListClient cases={cases} />;
}
```

```tsx
// src/components/cases/case-list-client.tsx (Client Component)
'use client';

import { useState, useMemo } from 'react';
import { CaseCard } from './case-card';
import { CaseFilter } from './case-filter';
import { CaseSearch } from './case-search';
import type { Case } from '@/types/case';

export function CaseListClient({ cases }: { cases: Case[] }) {
  const [industry, setIndustry] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCases = useMemo(() => {
    return cases.filter((c) => {
      const matchIndustry = industry === 'all' || c.industry === industry;
      const matchSearch = searchQuery === '' ||
        c.title.includes(searchQuery) ||
        c.company.includes(searchQuery) ||
        c.summary.includes(searchQuery);
      return matchIndustry && matchSearch;
    });
  }, [cases, industry, searchQuery]);

  return (
    <div className="container mx-auto px-4 py-8">
      <CaseFilter current={industry} onChange={setIndustry} />
      <CaseSearch value={searchQuery} onChange={setSearchQuery} />
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
        {filteredCases.map((c) => (
          <CaseCard key={c.slug} case={c} />
        ))}
      </div>
    </div>
  );
}
```

### Pattern 4: CSS Masonry Layout (No Library)

**What:** Use Tailwind CSS `columns-*` utility for waterfall layout. No JavaScript library needed for 20 cards.

```tsx
// The parent uses columns utilities:
<div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4">
  {cases.map((c) => (
    <div key={c.slug} className="break-inside-avoid mb-4">
      <CaseCard case={c} />
    </div>
  ))}
</div>
```

**Why CSS columns instead of a JS library:** With only 20 cards, CSS `column-count` provides a true masonry effect without the bundle size overhead of `react-masonry-css` or `masonic`. The `break-inside-avoid` prevents cards from splitting across columns. `[VERIFIED: Tailwind CSS v4 columns utility docs]`

### Pattern 5: Case Detail with Breadcrumb + Number Cards

**What:** Server Component with `generateStaticParams` for SEO, breadcrumb navigation, and number cards for effect data.

```tsx
// src/app/cases/[slug]/page.tsx
import { notFound } from 'next/navigation';
import { getCaseBySlug, getAllCaseSlugs } from '@/data/cases';
import { CaseDetail } from '@/components/cases/case-detail';
import { BreadcrumbNav } from '@/components/layout/breadcrumb-nav';
import type { Metadata } from 'next';

export const revalidate = 3600;

export async function generateStaticParams() {
  const slugs = await getAllCaseSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const caseData = await getCaseBySlug(slug);
  if (!caseData) return { title: '案例未找到' };
  return {
    title: `${caseData.title} - AI案例展示`,
    description: caseData.summary,
  };
}

export default async function CaseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params; // Next.js 15+: params is a Promise
  const caseData = await getCaseBySlug(slug);
  if (!caseData) notFound();

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <BreadcrumbNav
        items={[
          { label: '首页', href: '/' },
          { label: caseData.industryName, href: `/cases?industry=${caseData.industry}` },
          { label: caseData.title },
        ]}
      />
      <CaseDetail caseData={caseData} />
    </div>
  );
}
```

### Pattern 6: Bottom Tab Bar for Mobile

**What:** Fixed bottom navigation bar shown only on screens < 768px (Tailwind `md:hidden`).

```tsx
// src/components/layout/mobile-nav.tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Briefcase, MessageSquare } from 'lucide-react';
import { cn } from '@/lib/utils';

const tabs = [
  { href: '/', label: '首页', icon: Home },
  { href: '/cases', label: '案例', icon: Briefcase },
  // Phase 3 will add chat tab
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 inset-x-0 z-50 bg-white border-t shadow-lg md:hidden">
      <div className="flex justify-around items-center h-16">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = pathname === tab.href ||
            (tab.href !== '/' && pathname.startsWith(tab.href));
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                'flex flex-col items-center justify-center w-full h-full',
                isActive ? 'text-primary' : 'text-muted-foreground'
              )}
            >
              <Icon className="h-5 w-5" />
              <span className="text-xs mt-1">{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
```

**Why `usePathname` requires `'use client'`:** The `usePathname` hook reads client-side route state, so this component must be a Client Component.

### Anti-Patterns to Avoid

- **Making everything a Client Component:** Homepage and case detail pages should be Server Components. Only wrap interactive parts (search, filter, mobile nav active state) in Client Components.
- **Using `forwardRef` with shadcn/ui:** The latest shadcn/ui (Tailwind v4 compatible) removed `forwardRef` wrappers. Components use `data-slot` attributes instead. `[VERIFIED: shadcn/ui changelog]`
- **Using `tailwindcss-animate`:** Deprecated by shadcn/ui. Use `tw-animate-css` instead. `[VERIFIED: npm registry, tw-animate-css 1.4.0]`
- **Hardcoding `params` without `await`:** In Next.js 15+, `params` in page components is a Promise. Always `await params` before accessing properties.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Masonry layout JS | Custom resize observer | CSS `columns-*` utility | 20 cards need no JS; CSS handles it natively |
| UI components | Custom Button/Card/Badge | shadcn/ui | Accessibility, keyboard nav, and consistent styling built-in |
| Responsive breakpoints | Custom media queries | Tailwind `sm:`/`md:`/`lg:` | Standard breakpoints, mobile-first |
| Utility class merging | Manual string concatenation | `clsx` + `tailwind-merge` via `cn()` | Handles conflicting Tailwind classes |
| Breadcrumb navigation | Custom link chain | shadcn/ui Breadcrumb component | Accessible, semantic HTML, supports separators |
| Skeleton loading | Custom shimmer CSS | shadcn/ui Skeleton component | Consistent with design system |

## Common Pitfalls

### Pitfall 1: Server Component vs Client Component Confusion
**What goes wrong:** Adding `useState` or `useEffect` to a Server Component causes a build error.
**Why it happens:** Next.js App Router defaults to Server Components; React hooks are not available.
**How to avoid:** Rule of thumb: if it needs `useState`, `useEffect`, `usePathname`, `onClick`, or any event handler, add `'use client'` at the top. Keep data-fetching pages as Server Components and extract interactive pieces into Client Components.
**Warning signs:** "useState is not a function" or "hooks can only be called inside a client component" errors at build time.

### Pitfall 2: `params` is a Promise in Next.js 15+
**What goes wrong:** Accessing `params.slug` directly returns `[object Promise]` or causes a type error.
**Why it happens:** Next.js 15 changed `params` from a synchronous object to a Promise for streaming support.
**How to avoid:** Always `const { slug } = await params;` in page components and `generateMetadata`.
**Warning signs:** TypeScript error "Property 'slug' does not exist on type 'Promise<{ slug: string }>'".

### Pitfall 3: CSS Columns Order Inconsistency
**What goes wrong:** In masonry layout with `columns-*`, cards render top-to-bottom in the first column, then overflow to the second column. This means the visual reading order may not match DOM order.
**Why it happens:** CSS columns fill vertically before horizontally.
**How to avoid:** For 20 cases this is acceptable since users can also search/filter. If strict left-to-right ordering is required, use CSS Grid with `grid-auto-rows: masonry` (only in Firefox) or accept the vertical-first ordering.
**Warning signs:** Users confused about which cases are "newest" or "most relevant."

### Pitfall 4: Mobile Bottom Nav Overlapping Content
**What goes wrong:** Fixed bottom tab bar covers the last cards or content on mobile.
**Why it happens:** `fixed` positioning removes the element from document flow, so content scrolls behind it.
**How to avoid:** Add `pb-20 md:pb-0` to the `<main>` element in the root layout to reserve space for the bottom nav on mobile screens.

### Pitfall 5: Over-Configuring in create-next-app
**What goes wrong:** Spending time on ESLint, Prettier, and custom Tailwind config before writing any page code.
**Why it happens:** create-next-app prompts for many options.
**How to avoid:** Accept defaults, add customization later. The project's PITFALLS.md specifically warns against this: "use create-next-app defaults, adjust later."
**Warning signs:** More time on config than on features.

## Code Examples

### Case Data Type Definition

```typescript
// src/types/case.ts
export type Industry = 'manufacturing' | 'medical' | 'ecommerce';

export interface CaseEffect {
  label: string;       // e.g., "成本降低"
  value: string;       // e.g., "30%"
  direction: 'up' | 'down'; // up = good increase (efficiency), down = good decrease (cost)
}

export interface Case {
  slug: string;          // URL-friendly identifier, e.g., "foxconn-quality-inspection"
  title: string;         // e.g., "富士康AI质检系统"
  company: string;       // e.g., "富士康科技集团"
  industry: Industry;    // Industry enum
  industryName: string;  // e.g., "制造业" (for display)
  summary: string;       // Short description for card display
  logo?: string;         // Optional company logo URL

  // Detail page sections
  background: string;    // Company background
  painPoints: string[];  // List of pain points
  solution: string;      // AI solution description
  effects: CaseEffect[]; // Number cards for Phase 1 (upgraded to charts in Phase 2)
  timeline: string;      // Implementation timeline, e.g., "3个月"

  // Metadata
  tags: string[];        // Additional tags for search
  createdAt: string;     // ISO date string
}
```

### Number Card Component (Phase 1 Effect Display)

```tsx
// src/components/cases/number-card.tsx
import { ArrowDown, ArrowUp } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NumberCardProps {
  label: string;
  value: string;
  direction: 'up' | 'down';
}

export function NumberCard({ label, value, direction }: NumberCardProps) {
  const Icon = direction === 'down' ? ArrowDown : ArrowUp;
  return (
    <div className="flex flex-col items-center p-6 rounded-lg bg-muted">
      <Icon className={cn(
        'h-8 w-8 mb-2',
        direction === 'down' ? 'text-green-500' : 'text-blue-500'
      )} />
      <span className="text-3xl font-bold">{value}</span>
      <span className="text-sm text-muted-foreground mt-1">{label}</span>
    </div>
  );
}
```

### shadcn/ui Components Needed

```bash
# Required shadcn components for Phase 1
npx shadcn@latest add card badge breadcrumb button input tabs skeleton separator
```

| Component | Usage | Page |
|-----------|-------|------|
| `card` | Industry cards (homepage), case cards (list), detail sections | All |
| `badge` | Industry tags on case cards | List |
| `breadcrumb` | Navigation trail on detail page | Detail |
| `button` | CTA links, filter buttons | All |
| `input` | Search box | List |
| `tabs` | Industry filter tabs | List |
| `skeleton` | Loading placeholders (CD-03) | All |
| `separator` | Visual dividers between detail sections | Detail |

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | Vitest (unit) -- installed in Plan 01 Task 1 |
| Config file | `vitest.config.ts` -- installed in Plan 01 Task 1 |
| Quick run command | `npm run test:unit` |
| Full suite command | `npm run test` |

### Phase Requirements -> Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| HOME-01 | 3 industry cards render on homepage | smoke | `npm run build && test -f .next/server/app/index.html` | Plan 01 Task 2 |
| HOME-02 | Top nav + bottom tab bar visible | smoke | Manual: Chrome DevTools responsive toggle | N/A |
| HOME-03 | Page loads < 3s | performance | SSG confirmed by `.next/server/app/index.html` existing (Server Components = static HTML, sub-second on CDN) | Plan 01 Task 2 |
| CASE-01 | Industry filter shows correct subset | unit | `npm run test:unit -- filter.test.ts` | Plan 02 Task 1 |
| CASE-02 | Case cards display title/company/industry/ROI | smoke | `npm run build && curl -s localhost:3000/cases` | Plan 02 Task 1 |
| CASE-03 | Search filters cases by keyword | unit | `npm run test:unit -- search.test.ts` | Plan 02 Task 1 |
| CASE-04 | Detail page renders all sections | smoke | `curl -s localhost:3000/cases/[slug]` | Plan 03 Task 1 |
| CASE-08 | 20 seed cases loaded | unit | `npm run test:unit -- cases.test.ts` | Plan 01 Task 1 |
| DATA-01 | Cases accessible from JSON | unit | `npm run test:unit -- cases.test.ts` | Plan 01 Task 1 |
| DATA-02 | Case interface is extensible | type-check | `npx tsc --noEmit` | Plan 01 Task 1 |
| TECH-01 | Responsive layout on mobile | smoke | Manual: Chrome DevTools | N/A |

### Sampling Rate
- **Per task commit:** `npx tsc --noEmit` (type check) + `npm run build` (build verification)
- **Per wave merge:** Full build + manual smoke test on localhost
- **Phase gate:** Build succeeds, homepage/cases/detail pages render correctly, responsive verified

### Wave 0 Gaps
All test infrastructure created by Plan 01 Task 1 (vitest.config.ts, tests/data/cases.test.ts, tests/types/case.test.ts) and Plan 02 Task 1 (tests/cases/filter.test.ts, tests/cases/search.test.ts).

E2E tests (Playwright) deferred to post-phase -- not blocking for Phase 1 verification.

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | Next.js 16 | Yes | v25.9.0 | -- |
| npm | Package management | Yes | v11.12.1 | -- |
| npx | create-next-app | Yes | v11.12.1 | -- |
| Git | Version control | Yes | (present) | -- |

**Missing dependencies with no fallback:** None.

**Missing dependencies with fallback:** None -- all required tools are available.

**Note:** AI SDK packages and Recharts are NOT needed in Phase 1 (chat is Phase 3, charts are Phase 2). They should NOT be installed until their respective phases to keep the bundle small.

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | create-next-app@16.2.3 defaults to Tailwind CSS v4 | Standard Stack | LOW - if it defaults to v3, run `npx @tailwindcss/upgrade` to migrate |
| A2 | CSS `columns-*` produces acceptable masonry ordering for 20 cards | Architecture Patterns | LOW - worst case, switch to `react-masonry-css` (3KB) |
| A3 | Lucide React has appropriate icons: Factory, HeartPulse, ShoppingCart | Architecture Patterns | LOW - fallback to custom SVG icons |
| A4 | Client-side filtering is sufficient for 20 cases (no server-side search needed) | Architecture Patterns | LOW - if case count grows significantly, add API route |
| A5 | shadcn/ui `npx shadcn@latest init` auto-detects Tailwind v4 and configures correctly | Standard Stack | MEDIUM - may need manual CSS variable setup; docs confirm v4 support |

## Open Questions (RESOLVED)

1. **Color scheme (CD-01) -- RESOLVED**
   - Decision: Use per-industry accent colors (blue/green/orange) as defined in INDUSTRY_CONFIG within `src/types/case.ts`. Dark mode deferred to future phase. shadcn/ui default theme for base colors.

2. **Search interaction style (CD-04) -- RESOLVED**
   - Decision: Real-time filtering with no explicit debounce needed for 20 items (useMemo is instant). The `useMemo` in `case-list-client.tsx` handles this trivially. Clear button (X icon) provided in search input.

3. **Skeleton screen design (CD-03) -- RESOLVED**
   - Decision: Use shadcn/ui Skeleton component matching card layout dimensions. shadcn/ui is already installed as a dependency -- no extra work needed. Skeleton screens are a nice-to-have for loading states but not blocking since Server Components render complete HTML.

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Pages Router | App Router | Next.js 13+ | Server Components are default |
| Tailwind CSS v3 | Tailwind CSS v4 | Jan 2025 | `@theme` replaces `tailwind.config.js`, OKLCH colors |
| `tailwindcss-animate` | `tw-animate-css` | Mar 2025 | Required for shadcn/ui with Tailwind v4 |
| `params` as object | `params` as Promise | Next.js 15+ | Must `await params` in page components |
| `forwardRef` in shadcn | `data-slot` attributes | Feb 2025 | Components no longer use forwardRef wrappers |
| Chart.js / D3.js | Recharts | 2021+ | Standard React charting library (Phase 2) |

**Deprecated/outdated for this phase:**
- `tailwindcss-animate`: Replaced by `tw-animate-css` for shadcn/ui compatibility
- `params` synchronous access: Next.js 15+ requires `await params`
- Next.js Pages Router: All new projects should use App Router
- CSS-in-JS (styled-components): Tailwind CSS has zero runtime cost

## Sources

### Primary (HIGH confidence)
- `[VERIFIED: npm registry]` - Next.js 16.2.3, React 19.2.5, TypeScript 6.0.2, Tailwind CSS 4.2.2, Recharts 3.8.1, Lucide React 1.8.0, tw-animate-css 1.4.0
- `[VERIFIED: npm registry]` - create-next-app 16.2.3 bundles Tailwind CSS v4 as default
- `[CITED: nextjs.org/blog/next-16]` - Next.js 16 release notes confirm Tailwind CSS default + App Router
- `[CITED: tailwindcss.com/docs/guides/nextjs]` - Official Tailwind CSS + Next.js integration guide
- `[CITED: ui.shadcn.com/docs/installation/tailwind-v4]` - shadcn/ui Tailwind v4 setup instructions

### Secondary (MEDIUM confidence)
- `[CITED: medium.com]` - Building with Next.js 16 + Tailwind v4 confirmation
- `[CITED: designrevision.com]` - Tailwind v4 + shadcn/ui + App Router setup guide 2026

### Tertiary (LOW confidence)
- CSS masonry `columns-*` ordering behavior -- well-known CSS spec, not verified against specific browser versions in this session
- Lucide React icon names (Factory, HeartPulse, ShoppingCart) -- assumed from Lucide icon set, not individually verified

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - all versions verified via npm registry, create-next-app default behavior confirmed
- Architecture: HIGH - patterns from official Next.js 16 and shadcn/ui documentation
- Pitfalls: HIGH - well-documented Next.js App Router gotchas, verified against current versions
- Code examples: HIGH - based on verified package APIs and official documentation patterns

**Research date:** 2026-04-15
**Valid until:** 2026-05-15 (30 days - stable ecosystem, but Tailwind v4 ecosystem is still evolving)
