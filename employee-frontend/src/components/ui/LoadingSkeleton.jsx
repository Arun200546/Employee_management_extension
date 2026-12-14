export default function LoadingSkeleton({ cards = 4, rows = 4 }) {
  return (
    <div className="space-y-6">
      <div className="h-9 w-56 bg-white border border-[#E5EAF2] rounded-lg animate-pulse" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: cards }).map((_, i) => (
          <div key={i} className="h-28 bg-white border border-[#E5EAF2] rounded-xl animate-pulse" />
        ))}
      </div>
      <div className="rounded-xl border border-[#E5EAF2] bg-white p-6 space-y-3">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="h-10 bg-[#F5F7FC] rounded-lg animate-pulse" />
        ))}
      </div>
    </div>
  );
}

