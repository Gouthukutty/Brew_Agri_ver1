"use client"

import { PageShell } from "@/components/page-shell"
import SectionHeader from "@/components/section-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { useState } from "react"
import { Sprout } from "lucide-react"

type Tip = {
  id: string
  title: string
  summary: string
  details: string
  crop: string
}

const tips: Tip[] = [
  {
    id: "t1",
    title: "Mulching for Moisture Retention",
    crop: "Coffee",
    summary: "Apply organic mulch to conserve soil moisture and suppress weeds.",
    details:
      "Use dried leaves or compost around the root zone (avoid direct stem contact). Target 5–8 cm layer. Reapply post heavy rains. Benefits include reduced evapotranspiration, better soil structure, and increased microbial activity.",
  },
  {
    id: "t2",
    title: "Shade Management Before Monsoon",
    crop: "Arecanut",
    summary: "Prune excess shade to prevent fungal issues and improve airflow.",
    details:
      "Thin canopy to allow dappled light. Remove diseased fronds. Sanitize tools between cuts. Combine with preventative copper oxychloride spray if disease pressure is high.",
  },
  {
    id: "t3",
    title: "Pepper Vines Nutrient Boost",
    crop: "Pepper",
    summary: "Split nitrogen applications aligned with rainfall pattern.",
    details:
      "Apply balanced NPK in split doses—pre‑monsoon and mid‑monsoon. Incorporate into moist soil; add biofertilizers to enhance uptake. Monitor leaf color and internode length for deficiency signs.",
  },
]

export default function TipsPage() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<Tip | null>(null)
  const openTip = (tip: Tip) => {
    setActive(tip)
    setOpen(true)
  }
  return (
    <PageShell>
      <section className="container mx-auto px-4 py-10 md:py-14">
        <SectionHeader title="Seasonal Farming Tips" subtitle="Curated, AI‑generated guidance for your crops" />
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {tips.map((t) => (
            <Card key={t.id} className="rounded-2xl border-[#A67B5B]/30 bg-white">
              <CardHeader className="flex-row items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-[#2F6D3A]/10 grid place-items-center">
                  <Sprout className="h-5 w-5 text-[#2F6D3A]" />
                </div>
                <div>
                  <CardTitle className="text-base">{t.title}</CardTitle>
                  <div className="text-xs text-[#A67B5B]">{t.crop}</div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-neutral-700">{t.summary}</p>
                <Button className="bg-[#2F6D3A] hover:bg-[#25582f]" onClick={() => openTip(t)}>
                  View details
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-lg rounded-2xl">
          <DialogHeader>
            <DialogTitle>{active?.title ?? "Tip"}</DialogTitle>
            <DialogDescription className="text-[#A67B5B]">{active?.crop}</DialogDescription>
          </DialogHeader>
          <div className="text-sm leading-relaxed text-neutral-800">{active?.details}</div>
        </DialogContent>
      </Dialog>
    </PageShell>
  )
}
