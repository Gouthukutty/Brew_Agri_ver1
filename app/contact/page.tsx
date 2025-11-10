"use client"

import type React from "react"

import { PageShell } from "@/components/page-shell"
import SectionHeader from "@/components/section-header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useState } from "react"

export default function ContactPage() {
  const [loading, setLoading] = useState(false)
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    await new Promise((r) => setTimeout(r, 800))
    setLoading(false)
    alert("Thanks! We will get back to you shortly.")
  }

  return (
    <PageShell>
      <section className="container mx-auto px-4 py-10 md:py-14">
        <SectionHeader
          title="Contact Us"
          subtitle="Questions, feedback, or partnership ideas? We’d love to hear from you."
        />
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card className="rounded-2xl border-[#A67B5B]/30 bg-white">
            <CardContent className="p-6">
              <form onSubmit={onSubmit} className="grid gap-4">
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" placeholder="Your full name" required />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="you@example.com" required />
                </div>
                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" placeholder="How can we help?" rows={5} required />
                </div>
                <Button type="submit" className="bg-[#2F6D3A] hover:bg-[#25582f]" disabled={loading}>
                  {loading ? "Sending…" : "Send message"}
                </Button>
              </form>
            </CardContent>
          </Card>
          <Card className="overflow-hidden rounded-2xl border-[#A67B5B]/30 bg-white">
            <CardContent className="p-0">
              <iframe
                title="Brew Agri HQ Map"
                className="w-full h-[360px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.548713187398!2d77.5946!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU4JzE4LjAiTiA3N8KwMzUnNDAuNiJF!5e0!3m2!1sen!2sin!4v1700000000000"
              />
            </CardContent>
          </Card>
        </div>
      </section>
    </PageShell>
  )
}
