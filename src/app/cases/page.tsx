import { Suspense } from 'react';
import type { Metadata } from 'next';
import { getAllCases } from '@/data/cases';
import { CaseListClient } from '@/components/cases/case-list-client';

export const metadata: Metadata = {
  title: 'AI案例 - 全部案例',
};

export const revalidate = 3600;

export default async function CasesPage() {
  const cases = getAllCases();
  return (
    <Suspense>
      <CaseListClient cases={cases} />
    </Suspense>
  );
}
