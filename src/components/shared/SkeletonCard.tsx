export default function SkeletonCard() {
  return (
    <div className="bg-surface-container-low p-6 rounded-lg hand-drawn-border relative overflow-hidden">
      {/* Shimmer animation overlay */}
      <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-surface-container-high to-transparent animate-[shimmer_2s_infinite] opacity-50 z-10" />
      
      {/* Content */}
      <div className="space-y-4 relative z-0">
        <div className="w-12 h-12 rounded-full bg-surface-container-high skeleton" />
        <div className="w-3/4 h-6 rounded bg-surface-container-high skeleton" />
        <div className="w-full h-4 rounded bg-surface-container-high skeleton" />
        <div className="w-5/6 h-4 rounded bg-surface-container-high skeleton" />
      </div>
    </div>
  );
}
