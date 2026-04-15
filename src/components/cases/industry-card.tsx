import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Factory, HeartPulse, ShoppingCart } from 'lucide-react';
import { INDUSTRY_CONFIG } from '@/types/case';
import type { Industry } from '@/types/case';
import { cn } from '@/lib/utils';

const iconMap: Record<Industry, React.ElementType> = {
  manufacturing: Factory,
  medical: HeartPulse,
  ecommerce: ShoppingCart,
};

interface IndustryCardProps {
  industry: Industry;
}

export function IndustryCard({ industry }: IndustryCardProps) {
  const config = INDUSTRY_CONFIG[industry];
  const Icon = iconMap[industry];

  return (
    <Link href={`/cases?industry=${config.key}`}>
      <Card
        className={cn(
          'h-full hover:shadow-lg transition-shadow duration-200 cursor-pointer'
        )}
        aria-label={`${config.name} - ${config.highlight}`}
      >
        <CardHeader className="text-center pb-0">
          <div
            className={cn(
              'mx-auto mb-4 w-16 h-16 rounded-full flex items-center justify-center',
              config.color
            )}
          >
            <Icon className="h-8 w-8 text-white" />
          </div>
          <CardTitle className="text-xl font-bold text-center">
            {config.name}
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <p className="text-3xl font-bold text-primary">
            {config.highlight}
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}
