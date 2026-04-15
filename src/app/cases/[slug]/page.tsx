import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getCaseBySlug, getAllCaseSlugs } from '@/data/cases';
import { CaseDetail } from '@/components/cases/case-detail';
import { BreadcrumbNav } from '@/components/layout/breadcrumb-nav';

export const revalidate = 3600;

export async function generateStaticParams() {
  const slugs = getAllCaseSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const caseData = getCaseBySlug(slug);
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
  const { slug } = await params;
  const caseData = getCaseBySlug(slug);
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
