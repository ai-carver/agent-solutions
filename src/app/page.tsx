import { IndustryCard } from '@/components/cases/industry-card';
import type { Metadata } from 'next';
import type { Industry } from '@/types/case';

export const metadata: Metadata = {
  title: 'AI案例展示门户 - 首页',
};

const industries: Industry[] = ['manufacturing', 'medical', 'ecommerce'];

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <h1 className="text-3xl font-bold text-center mb-8">
        AI赋能传统行业，降本增效看得见
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {industries.map((industry) => (
          <IndustryCard key={industry} industry={industry} />
        ))}
      </div>
    </div>
  );
}
