import { type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatCardProps {
  label: string;
  value: string | number;
  sub?: string;
  icon?: LucideIcon;
  iconColor?: string;
  trend?: { value: number; label: string };
  highlight?: boolean;
}

export function StatCard({ label, value, sub, icon: Icon, iconColor = 'text-sav-gold', trend, highlight }: StatCardProps) {
  return (
    <div className={cn('stat-card', highlight && 'border-sav-gold/30')}>
      <div className="flex items-start justify-between gap-2">
        <p className="text-sav-text-secondary text-xs font-medium">{label}</p>
        {Icon && (
          <div className={cn('p-1.5 rounded-md bg-sav-surface-2', iconColor.replace('text-', 'bg-').replace('/20', '') + '/10')}>
            <Icon size={15} className={iconColor} />
          </div>
        )}
      </div>
      <p className={cn('text-2xl font-bold mt-1', highlight ? 'text-sav-gold' : 'text-sav-text')}>
        {value}
      </p>
      {sub && <p className="text-sav-text-muted text-xs">{sub}</p>}
      {trend && (
        <p className={cn('text-xs mt-1', trend.value >= 0 ? 'text-green-400' : 'text-red-400')}>
          {trend.value >= 0 ? '+' : ''}{trend.value}% {trend.label}
        </p>
      )}
    </div>
  );
}
