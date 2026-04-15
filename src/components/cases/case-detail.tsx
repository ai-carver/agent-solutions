import type { Case } from '@/types/case';
import { INDUSTRY_CONFIG } from '@/types/case';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { NumberCard } from './number-card';

interface CaseDetailProps {
  caseData: Case;
}

export function CaseDetail({ caseData }: CaseDetailProps) {
  const industryConfig = INDUSTRY_CONFIG[caseData.industry];

  return (
    <div>
      {/* Title Section */}
      <h1 className="text-3xl font-bold">{caseData.title}</h1>
      <div className="flex items-center gap-2 mt-2">
        <span className="text-base">{caseData.company}</span>
        <Badge className={industryConfig.color}>{caseData.industryName}</Badge>
      </div>

      <Separator className="my-6" />

      {/* Background Section */}
      <h2 className="text-xl font-bold mb-3">企业背景</h2>
      <p className="text-base leading-relaxed">{caseData.background}</p>

      <Separator className="my-6" />

      {/* Pain Points Section */}
      <h2 className="text-xl font-bold mb-3">痛点问题</h2>
      <ul className="list-disc list-inside space-y-2">
        {caseData.painPoints.map((point, index) => (
          <li key={index} className="text-base">{point}</li>
        ))}
      </ul>

      <Separator className="my-6" />

      {/* Solution Section */}
      <h2 className="text-xl font-bold mb-3">AI解决方案</h2>
      <p className="text-base leading-relaxed">{caseData.solution}</p>

      <Separator className="my-6" />

      {/* Effects Section */}
      <h2 className="text-xl font-bold mb-3">效果数据</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {caseData.effects.map((effect) => (
          <NumberCard key={effect.label} {...effect} />
        ))}
      </div>

      <Separator className="my-6" />

      {/* Timeline Section */}
      <h2 className="text-xl font-bold mb-3">实施周期</h2>
      <p className="text-base">{caseData.timeline}</p>
    </div>
  );
}
