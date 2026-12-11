import { cn } from '@/lib/utils';

interface Props {
  current: number;
  total: number;
}

export function StepIndicator({ current, total }: Props) {
  return (
    <div className="flex items-center gap-1.5">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className={cn(
            'h-2 rounded-full transition-all duration-300',
            i < current - 1 ? 'w-2 bg-sav-gold' : '',
            i === current - 1 ? 'w-6 bg-sav-gold' : '',
            i > current - 1 ? 'w-2 bg-sav-border' : ''
          )}
        />
      ))}
      <span className="ml-1.5 text-xs text-sav-text-muted">
        Étape {current}/{total}
      </span>
    </div>
  );
}
