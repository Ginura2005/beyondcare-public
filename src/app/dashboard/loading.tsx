export default function DashboardLoading() {
  return (
    <div className="p-6 md:p-12 space-y-8 animate-pulse">
      {/* Header Skeleton */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
        <div className="space-y-4">
          <div className="h-4 w-32 bg-surface-container-high rounded skeleton" />
          <div className="h-10 w-64 bg-surface-container-high rounded skeleton" />
          <div className="h-6 w-96 bg-surface-container-high rounded skeleton" />
        </div>
        <div className="h-12 w-40 bg-surface-container-high rounded-full skeleton" />
      </div>

      {/* Stats Grid Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map(i => (
          <div key={i} className="bg-surface-container-low p-6 rounded-lg h-32 flex flex-col justify-center items-center gap-4">
            <div className="h-10 w-20 bg-surface-container-high rounded skeleton" />
            <div className="h-4 w-24 bg-surface-container-high rounded skeleton" />
          </div>
        ))}
      </div>

      {/* Content Area Skeleton */}
      <div className="mt-12 space-y-6">
        <div className="h-8 w-48 bg-surface-container-high rounded skeleton mb-6" />
        {[1, 2].map(i => (
          <div key={i} className="bg-surface-container-low p-6 rounded-lg space-y-4">
            <div className="h-6 w-1/3 bg-surface-container-high rounded skeleton" />
            <div className="h-4 w-full bg-surface-container-high rounded skeleton" />
            <div className="h-4 w-5/6 bg-surface-container-high rounded skeleton" />
          </div>
        ))}
      </div>
    </div>
  );
}
