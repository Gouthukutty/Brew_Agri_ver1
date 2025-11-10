"use client"

import { PageShell } from "@/components/page-shell"
import SectionHeader from "@/components/section-header"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const posts = [
  {
    id: "b1",
    title: "Optimizing Irrigation in Coffee Plantations",
    excerpt: "Learn how soil moisture sensors and forecasting can reduce water usage while maintaining yield.",
    image: "/placeholder-7zzgl.png",
  },
  {
    id: "b2",
    title: "Arecanut Disease Watch: Early Signs and Actions",
    excerpt: "Spotting yellow leaf disease early can save your orchard. Here’s what to look for.",
    image: "/placeholder-sxp5z.png",
  },
  {
    id: "b3",
    title: "Black Pepper: Trellis and Training Techniques",
    excerpt: "Well-structured support systems improve airflow, sunlight, and harvest efficiency.",
    image: "/black-pepper-vines-trellis.png",
  },
  {
    id: "b4",
    title: "Composting on the Farm: A Practical Starter",
    excerpt: "Turn field residues into nutrition with simple composting methods and schedules.",
    image: "/farm-compost-heap-organic.png",
  },
]

export default function BlogsPage() {
  return (
    <PageShell>
      <section className="container mx-auto px-4 py-10 md:py-14">
        <SectionHeader
          title="Blogs & Insights"
          subtitle="Expert guidance and practical knowledge for your plantation"
        />
        {/* Featured */}
        <article className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
            <Image alt="Featured blog cover" src="/placeholder-lsa3t.png" fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </div>
          <div className="flex flex-col justify-center">
            <h3 className="text-2xl md:text-3xl font-semibold">Coffee Price Outlook: Reading the Next Harvest</h3>
            <p className="mt-3 text-neutral-700">
              Understand global factors, local seasonality, and how to time your sales decisions with data‑driven
              confidence.
            </p>
            <div className="mt-5">
              <Button className="bg-[#2F6D3A] hover:bg-[#25582f] rounded-full">Read more</Button>
            </div>
          </div>
        </article>

        {/* Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <Card key={p.id} className="overflow-hidden rounded-2xl bg-white border border-[#A67B5B]/30">
              <div className="relative aspect-[16/10]">
                <Image alt={p.title} src={p.image || "/placeholder.svg"} fill className="object-cover" />
              </div>
              <CardContent className="p-5">
                <h4 className="font-semibold">{p.title}</h4>
                <p className="mt-2 text-sm text-neutral-700">{p.excerpt}</p>
                <Link href="#" className="mt-3 inline-block text-[#2F6D3A] hover:underline">
                  Read article →
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </PageShell>
  )
}
