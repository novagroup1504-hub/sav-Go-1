import { cn } from '@/lib/utils';
import { ORDER_STATUS_COLORS, ORDER_STATUS_LABELS, COURIER_STATUS_COLORS, COURIER_STATUS_LABELS } from '@/lib/constants';

interface OrderStatusBadgeProps {
  status: string;
  className?: string;
}

export function OrderStatusBadge({ status, className }: OrderStatusBadgeProps) {
  return (
    <span className={cn(
      'inline-flex items-center px-2 py-0.5 rounded text-xs font-medium',
      ORDER_STATUS_COLORS[status] ?? 'bg-gray-500/20 text-gray-400',
      className
    )}>
      {ORDER_STATUS_LABELS[status] ?? status}
    </span>
  );
}

export function CourierStatusBadge({ status, className }: OrderStatusBadgeProps) {
  return (
    <span className={cn(
      'inline-flex items-center px-2 py-0.5 rounded text-xs font-medium',
      COURIER_STATUS_COLORS[status] ?? 'bg-gray-500/20 text-gray-400',
      className
    )}>
      {COURIER_STATUS_LABELS[status] ?? status}
    </span>
  );
}
