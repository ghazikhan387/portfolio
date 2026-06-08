export function SkeletonCard() {
  return (
    <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/50 overflow-hidden animate-pulse">
      <div className="aspect-video bg-surface-container" />
      <div className="p-4 space-y-3">
        <div className="h-5 bg-surface-container rounded w-3/4" />
        <div className="h-4 bg-surface-container rounded w-full" />
        <div className="h-4 bg-surface-container rounded w-2/3" />
        <div className="flex gap-2 pt-1">
          <div className="h-5 w-14 bg-surface-container rounded-full" />
          <div className="h-5 w-16 bg-surface-container rounded-full" />
          <div className="h-5 w-12 bg-surface-container rounded-full" />
        </div>
      </div>
    </div>
  )
}
