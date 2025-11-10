export default function Loading() {
  return (
    <div className="container mx-auto px-4 py-10">
      <div className="h-8 w-48 bg-neutral-200 rounded animate-pulse" />
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 h-96 bg-neutral-200 rounded-2xl animate-pulse" />
        <div className="space-y-4">
          <div className="h-40 bg-neutral-200 rounded-2xl animate-pulse" />
          <div className="h-40 bg-neutral-200 rounded-2xl animate-pulse" />
        </div>
      </div>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-28 bg-neutral-200 rounded-2xl animate-pulse" />
        ))}
      </div>
    </div>
  )
}
