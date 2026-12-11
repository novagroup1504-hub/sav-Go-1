'use client';

export function SkeletonBox({ className = '' }: { className?: string }) {
  return <div className={`bg-sav-surface-2 rounded-xl animate-pulse ${className}`} />;
}

export function SkeletonText({ lines = 3, className = '' }: { lines?: number; className?: string }) {
  const widths = ['w-full', 'w-[85%]', 'w-[60%]', 'w-[75%]', 'w-[90%]'];
  return (
    <div className={`space-y-2.5 ${className}`}>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className={`h-3 bg-sav-surface-2 rounded animate-pulse ${widths[i % widths.length]}`}
        />
      ))}
    </div>
  );
}

export function SkeletonCircle({ size = 48, className = '' }: { size?: number; className?: string }) {
  return (
    <div
      className={`rounded-full bg-sav-surface-2 animate-pulse ${className}`}
      style={{ width: size, height: size }}
    />
  );
}

export function SkeletonCard({ className = '' }: { className?: string }) {
  return (
    <div className={`bg-sav-surface border border-sav-border rounded-2xl p-4 ${className}`}>
      <div className="flex items-center gap-3">
        <SkeletonCircle size={40} />
        <div className="flex-1">
          <SkeletonBox className="h-3.5 w-[70%] mb-2" />
          <SkeletonBox className="h-2.5 w-[50%]" />
        </div>
        <SkeletonBox className="h-5 w-12 rounded-lg" />
      </div>
    </div>
  );
}

export function ClientHomeSkeleton() {
  return (
    <main className="flex-1 flex flex-col bg-sav-bg min-h-dvh">
      {/* Header */}
      <div className="px-5 pt-12 pb-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <SkeletonCircle size={48} className="rounded-xl" />
            <div>
              <SkeletonBox className="h-6 w-24 mb-1.5" />
              <SkeletonBox className="h-2 w-20" />
            </div>
          </div>
          <SkeletonCircle size={40} />
        </div>
        <SkeletonBox className="h-6 w-48 mb-2" />
        <SkeletonBox className="h-3.5 w-64" />
      </div>

      {/* CTA */}
      <div className="px-5 mb-6">
        <SkeletonBox className="h-20 w-full rounded-2xl" />
      </div>

      {/* Shortcuts */}
      <div className="px-5 mb-6">
        <div className="grid grid-cols-3 gap-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-sav-surface border border-sav-border rounded-2xl p-4 flex flex-col items-center gap-2">
              <SkeletonCircle size={40} className="rounded-xl" />
              <SkeletonBox className="h-2.5 w-14" />
            </div>
          ))}
        </div>
      </div>

      {/* Tarif */}
      <div className="px-5 mb-6">
        <SkeletonBox className="h-16 w-full rounded-2xl" />
      </div>

      {/* Orders */}
      <div className="px-5 flex-1">
        <div className="flex items-center justify-between mb-3">
          <SkeletonBox className="h-4 w-36" />
          <SkeletonBox className="h-3 w-16" />
        </div>
        <div className="space-y-2.5">
          {[1, 2, 3].map((i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </div>

      <div className="h-24" />
    </main>
  );
}
