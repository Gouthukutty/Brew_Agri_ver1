export default function Loading() {
  return (
    <div className="container mx-auto px-4 py-10">
      <div className="h-8 w-64 bg-neutral-200 rounded animate-pulse" />
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="h-80 bg-neutral-200 rounded-2xl animate-pulse" />
        <div className="h-80 bg-neutral-200 rounded-2xl animate-pulse" />
      </div>
    </div>
  )
}
