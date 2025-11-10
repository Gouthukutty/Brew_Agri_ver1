export default function Loading() {
  return (
    <div className="container mx-auto px-4 py-10">
      <div className="h-8 w-64 bg-neutral-200 rounded animate-pulse" />
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-44 bg-neutral-200 rounded-2xl animate-pulse" />
        ))}
      </div>
    </div>
  )
}
