"use client"

import Link from "next/link"
import { PageShell } from "@/components/page-shell"
import SectionHeader from "@/components/section-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CloudSun, LineChart, Sprout, Wand2, Leaf } from "lucide-react"
import Image from "next/image"

export default function HomePage() {
  const quickLinks = [
    {
      href: "/mediscan",
      title: "Mediscan",
      icon: <Leaf className="h-5 w-5 text-[#2F6D3A]" />,
      bg: "bg-[#2F6D3A]/10",
    },
    {
      href: "/daily-rates",
      title: "Daily Rates",
      icon: <LineChart className="h-5 w-5 text-[#2F6D3A]" />,
      bg: "bg-[#2F6D3A]/10",
    },
    {
      href: "/weather",
      title: "AI Weather",
      icon: <CloudSun className="h-5 w-5 text-[#A67B5B]" />,
      bg: "bg-[#A67B5B]/10",
    },
    {
      href: "/tips",
      title: "Seasonal Tips",
      icon: <Sprout className="h-5 w-5 text-[#FFD54F]" />,
      bg: "bg-[#FFD54F]/30",
    },
  ]
  const showcase = [
    {
      title: "AI Weather Forecasts",
      desc: "Hyperlocal rainfall and temperature trends for your plantation.",
      icon: <CloudSun className="h-5 w-5 text-[#2F6D3A]" />,
    },
    {
      title: "Rate Predictions",
      desc: "Short-term commodity price trajectories for smarter selling.",
      icon: <LineChart className="h-5 w-5 text-[#2F6D3A]" />,
    },
    {
      title: "Seasonal Tips",
      desc: "Contextual, crop‑aware actions to boost yield and reduce risk.",
      icon: <Sprout className="h-5 w-5 text-[#2F6D3A]" />,
    },
  ]

  return (
    <PageShell>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Image
            alt="Lush plantation background"
            src="/lush-green-plantation-aerial.jpg"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/35 to-black/60" />
        </div>
        <div className="container mx-auto px-4 py-24 md:py-32 text-white">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-semibold leading-tight">
              Smarter decisions for plantations with AI
            </h1>
            <p className="mt-4 text-lg text-neutral-100">
              Real‑time commodity rates, hyperlocal weather, seasonal tips, and a curated shop—built for growers.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild className="bg-[#FFD54F] text-neutral-900 hover:bg-[#f3c941] rounded-full">
                <Link href="/daily-rates">Today&apos;s Rate</Link>
              </Button>
              <Button asChild variant="secondary" className="bg-white/10 hover:bg-white/20 rounded-full">
                <Link href="/weather">Check AI Weather</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="container mx-auto px-4 py-10 md:py-14">
        <div className="grid gap-4 sm:grid-cols-3">
          {quickLinks.map((q) => (
            <Link key={q.href} href={q.href}>
              <Card className="rounded-2xl hover:shadow-md border-[#A67B5B]/30 transition-shadow bg-white">
                <CardContent className="p-5 flex items-center gap-3">
                  <div className={`h-10 w-10 rounded-full grid place-items-center ${q.bg}`}>{q.icon}</div>
                  <div className="font-medium">{q.title}</div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* AI Showcase */}
      <section className="container mx-auto px-4 py-10 md:py-16">
        <SectionHeader
          title="AI features that work for you"
          subtitle="Purpose‑built insights for coffee, arecanut, pepper, and more."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {showcase.map((s) => (
            <Card key={s.title} className="rounded-2xl hover:shadow-md transition-shadow border-[#A67B5B]/30 bg-white">
              <CardContent className="p-6">
                <div className="h-10 w-10 rounded-full bg-[#2F6D3A]/10 grid place-items-center mb-3">{s.icon}</div>
                <div className="font-semibold">{s.title}</div>
                <p className="mt-2 text-sm text-neutral-600">{s.desc}</p>
              </CardContent>
            </Card>
          ))}
          <Card className="rounded-2xl border-dashed border-[#A67B5B]/40 bg-[#A67B5B]/5">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="h-10 w-10 rounded-full bg-[#FFD54F] grid place-items-center">
                <Wand2 className="h-5 w-5 text-neutral-900" />
              </div>
              <div>
                <div className="font-semibold">More coming soon</div>
                <p className="text-sm text-neutral-600">Yield models, pest alerts, logistics &amp; more.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </PageShell>
  )
}
