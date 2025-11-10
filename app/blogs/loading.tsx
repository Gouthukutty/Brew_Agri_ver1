export default function Loading() {
  return (
    <div className="container mx-auto px-4 py-10">
      <div className="h-8 w-64 bg-neutral-200 rounded animate-pulse" />
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="h-64 bg-neutral-200 rounded-2xl animate-pulse" />
        <div className="space-y-3">
          <div className="h-8 bg-neutral-200 rounded animate-pulse" />
          <div className="h-4 bg-neutral-200 rounded animate-pulse" />
          <div className="h-10 w-40 bg-neutral-200 rounded animate-pulse" />
        </div>
      </div>
      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-72 bg-neutral-200 rounded-2xl animate-pulse" />
        ))}
      </div>
    </div>
  )
}
