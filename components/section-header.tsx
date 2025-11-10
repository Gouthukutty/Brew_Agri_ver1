type Props = { title?: string; subtitle?: string }
export default function SectionHeader({ title = "Section", subtitle = "" }: Props) {
  return (
    <div className="text-center max-w-2xl mx-auto">
      <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">{title}</h2>
      {/* Simple colorful accent */}
      <div className="mx-auto mt-2 h-1.5 w-16 rounded-full bg-[#FFD54F]" aria-hidden="true" />
      {subtitle ? <p className="mt-3 text-neutral-600">{subtitle}</p> : null}
    </div>
  )
}
