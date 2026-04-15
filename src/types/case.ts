export type Industry = 'manufacturing' | 'medical' | 'ecommerce';

export interface CaseEffect {
  label: string;       // e.g., "成本降低"
  value: string;       // e.g., "30%"
  direction: 'up' | 'down'; // up = efficiency increase, down = cost decrease
}

export interface Case {
  slug: string;
  title: string;
  company: string;
  industry: Industry;
  industryName: string;
  summary: string;
  logo?: string;
  background: string;
  painPoints: string[];
  solution: string;
  effects: CaseEffect[];
  timeline: string;
  tags: string[];
  createdAt: string;
}

export const INDUSTRY_CONFIG: Record<Industry, { name: string; key: string; highlight: string; icon: string; color: string }> = {
  manufacturing: { name: '制造业', key: 'manufacturing', highlight: '降本30%', icon: 'Factory', color: 'bg-blue-500' },
  medical: { name: '医疗行业', key: 'medical', highlight: '效率提升50%', icon: 'HeartPulse', color: 'bg-green-500' },
  ecommerce: { name: '电商行业', key: 'ecommerce', highlight: '转化率提升40%', icon: 'ShoppingCart', color: 'bg-orange-500' },
};
