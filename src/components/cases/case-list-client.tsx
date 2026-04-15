'use client';

import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { CaseCard } from './case-card';
import { CaseFilter } from './case-filter';
import { CaseSearch } from './case-search';
import type { Case } from '@/types/case';

function CaseListContent({ cases }: { cases: Case[] }) {
  const searchParams = useSearchParams();
  const [industry, setIndustry] = useState(searchParams.get('industry') || 'all');
  const [searchQuery, setSearchQuery] = useState('');

  // Sync with URL param changes (e.g., navigating from homepage industry card)
  useEffect(() => {
    const param = searchParams.get('industry');
    if (param) {
      setIndustry(param);
    }
  }, [searchParams]);

  const filteredCases = useMemo(() => {
    return cases.filter((c) => {
      const matchIndustry = industry === 'all' || c.industry === industry;
      const query = searchQuery.toLowerCase();
      const matchSearch =
        query === '' ||
        c.title.toLowerCase().includes(query) ||
        c.company.toLowerCase().includes(query) ||
        c.summary.toLowerCase().includes(query) ||
        c.tags.some((t) => t.toLowerCase().includes(query));
      return matchIndustry && matchSearch;
    });
  }, [cases, industry, searchQuery]);

  return (
    <div className="container mx-auto px-4 py-8">
      <CaseFilter current={industry} onChange={setIndustry} />
      <CaseSearch value={searchQuery} onChange={setSearchQuery} />
      {filteredCases.length === 0 ? (
        <div className="py-12">
          <h2 className="text-3xl font-bold text-center">未找到相关案例</h2>
          <p className="text-muted-foreground text-center mt-2">
            试试调整筛选条件或搜索其他关键词
          </p>
        </div>
      ) : (
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4">
          {filteredCases.map((c) => (
            <div key={c.slug} className="break-inside-avoid mb-4">
              <CaseCard caseItem={c} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function CaseListClient({ cases }: { cases: Case[] }) {
  return <CaseListContent cases={cases} />;
}
