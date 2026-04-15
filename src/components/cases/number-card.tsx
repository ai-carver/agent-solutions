import { ArrowDown, ArrowUp } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NumberCardProps {
  label: string;
  value: string;
  direction: 'up' | 'down';
}

export function NumberCard({ label, value, direction }: NumberCardProps) {
  return (
    <div className="flex flex-col items-center p-6 rounded-lg bg-muted">
      {direction === 'down' ? (
        <ArrowDown className="h-8 w-8 mb-2 text-green-500" />
      ) : (
        <ArrowUp className="h-8 w-8 mb-2 text-blue-500" />
      )}
      <span className="text-3xl font-bold">{value}</span>
      <span className="text-sm text-muted-foreground mt-1">{label}</span>
    </div>
  );
}
