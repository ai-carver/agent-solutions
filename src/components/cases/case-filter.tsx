'use client';

import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface CaseFilterProps {
  current: string;
  onChange: (value: string) => void;
}

const FILTER_OPTIONS = [
  { label: '全部', value: 'all' },
  { label: '制造业', value: 'manufacturing' },
  { label: '医疗行业', value: 'medical' },
  { label: '电商行业', value: 'ecommerce' },
] as const;

export function CaseFilter({ current, onChange }: CaseFilterProps) {
  return (
    <div className="mb-4">
      <Tabs value={current} onValueChange={onChange}>
        <TabsList>
          {FILTER_OPTIONS.map((option) => (
            <TabsTrigger key={option.value} value={option.value}>
              {option.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
    </div>
  );
}
