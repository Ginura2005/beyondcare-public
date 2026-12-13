export type BadgeStatus = 'pending' | 'confirmed' | 'rejected' | 'active' | 'more_info';

interface StatusBadgeProps {
  status: BadgeStatus;
}

const STATUS_CONFIG: Record<
  BadgeStatus,
  { label: string; bg: string; border: string; text: string }
> = {
  pending: {
    label: 'Pending',
    bg: 'bg-orange-50',
    border: 'border-orange-200',
    text: 'text-orange-700',
  },
  confirmed: {
    label: 'Confirmed',
    bg: 'bg-green-50',
    border: 'border-green-200',
    text: 'text-green-700',
  },
  rejected: {
    label: 'Rejected',
    bg: 'bg-red-50',
    border: 'border-red-200',
    text: 'text-red-700',
  },
  active: {
    label: 'Active',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    text: 'text-blue-700',
  },
  more_info: {
    label: 'More Info Needed',
    bg: 'bg-purple-50',
    border: 'border-purple-200',
    text: 'text-purple-700',
  },
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];

  return (
    <span 
      className={`inline-flex items-center gap-1.5 ${config.bg} border ${config.border} rounded-sm px-2.5 py-1 w-fit hand-drawn-border-dashed`}
      role="status" 
      aria-label={`Status: ${config.label}`}
    >
      <span className={`font-label-sm uppercase tracking-wider text-[10px] font-bold ${config.text}`}>
        {config.label}
      </span>
    </span>
  );
}
