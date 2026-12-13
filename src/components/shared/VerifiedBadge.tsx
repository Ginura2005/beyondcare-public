interface VerifiedBadgeProps {
  size?: 'sm' | 'md';
}

export default function VerifiedBadge({ size = 'sm' }: VerifiedBadgeProps) {
  return (
    <span
      className="inline-flex items-center gap-1 hand-drawn-border"
      style={{
        background: 'var(--color-tertiary-fixed)',
        color: 'var(--color-on-tertiary-container)',
        padding: size === 'sm' ? '3px 10px' : '5px 14px',
        fontSize: size === 'sm' ? '10px' : '12px',
        fontWeight: 700,
        letterSpacing: '0.02em',
      }}
      aria-label="Verified home"
    >
      <span
        className="material-symbols-outlined"
        style={{ fontSize: size === 'sm' ? '14px' : '16px', fontVariationSettings: "'FILL' 1" }}
      >
        verified
      </span>
      Verified Partner
    </span>
  );
}
