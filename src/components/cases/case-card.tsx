import Link from 'next/link';
import { ArrowDown, ArrowUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { Case } from '@/types/case';

const INDUSTRY_BADGE_COLORS: Record<Case['industry'], string> = {
  manufacturing: 'border-blue-500 text-blue-500',
  medical: 'border-green-500 text-green-500',
  ecommerce: 'border-orange-500 text-orange-500',
};

interface CaseCardProps {
  caseItem: Case;
}

export function CaseCard({ caseItem }: CaseCardProps) {
  const primaryEffect = caseItem.effects[0];

  return (
    <Link href={`/cases/${caseItem.slug}`} aria-label={`${caseItem.title} - ${caseItem.company}`}>
      <Card className="h-full hover:shadow-md transition-shadow duration-150">
        <CardHeader>
          <CardTitle className="text-xl font-bold line-clamp-2">
            {caseItem.title}
          </CardTitle>
          <p className="text-sm text-muted-foreground mt-1">
            {caseItem.company}
          </p>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          <Badge variant="outline" className={cn('w-fit', INDUSTRY_BADGE_COLORS[caseItem.industry])}>
            {caseItem.industryName}
          </Badge>
          <p className="text-sm text-muted-foreground line-clamp-3">
            {caseItem.summary}
          </p>
          {primaryEffect && (
            <div className="flex items-center gap-1.5 mt-auto pt-2">
              {primaryEffect.direction === 'down' ? (
                <ArrowDown className="h-5 w-5 text-green-500 shrink-0" />
              ) : (
                <ArrowUp className="h-5 w-5 text-blue-500 shrink-0" />
              )}
              <span
                className={cn(
                  'text-2xl font-bold',
                  primaryEffect.direction === 'down' ? 'text-green-500' : 'text-blue-500'
                )}
              >
                {primaryEffect.value}
              </span>
              <span className="text-sm text-muted-foreground">{primaryEffect.label}</span>
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}
