"use client"

import { PageShell } from "@/components/page-shell"
import SectionHeader from "@/components/section-header"
import { RateCard } from "@/components/rate-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useState, useEffect } from "react"
import { AIPredictionDialog } from "@/components/ai-prediction-dialog"
import { TrendingUp, MapPin, Calendar } from "lucide-react"

interface CoffeeVariety {
  name: string
  priceRange: {
    min: number
    max: number
  }
  mainPrice: number
}

interface SavedRate {
  coffeeType: string
  minPrice: number
  maxPrice: number
  unit: string
  date: string
  region: string
}

export default function DailyRatesPage() {
  const [open, setOpen] = useState(false)
  const [savedRates, setSavedRates] = useState<SavedRate[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Try to load rates from cookie or admin API
    const loadRates = async () => {
      try {
        const cookie = document.cookie
          .split("; ")
          .find((row) => row.startsWith("coffeeRates="))
          ?.split("=")[1]

        if (cookie) {
          const rates = JSON.parse(decodeURIComponent(cookie))
          if (Array.isArray(rates) && rates.length > 0 && rates[0].coffeeType) {
            setSavedRates(rates)
          } else {
            console.warn("Invalid rates format in cookie", rates)
          }
        }
      } catch (error) {
        console.error("Error loading rates:", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadRates()

    // Refresh rates every 5 minutes in case they're updated
    const interval = setInterval(loadRates, 5 * 60 * 1000)
    return () => clearInterval(interval)
  }, [])

  const commodities = [
    { name: "Coffee", rate: 223.0, changePct: 1.45 },
    { name: "Arecanut", rate: 354.25, changePct: -0.65 },
    { name: "Pepper", rate: 612.4, changePct: 0.22 },
  ]

  const coffeeVarieties: CoffeeVariety[] =
    savedRates.length > 0
      ? savedRates.map((rate) => ({
        name: rate.coffeeType,
        priceRange: { min: rate.minPrice, max: rate.maxPrice },
        mainPrice: Math.round((rate.minPrice + rate.maxPrice) / 2),
      }))
      : [
        { name: "Arabica", priceRange: { min: 7500, max: 7800 }, mainPrice: 7650 },
        { name: "Arabica Parchment", priceRange: { min: 8500, max: 8700 }, mainPrice: 8600 },
        { name: "Robusta Cherry", priceRange: { min: 6200, max: 6400 }, mainPrice: 6300 },
        { name: "Robusta Parchment", priceRange: { min: 7000, max: 7200 }, mainPrice: 7100 },
      ]

  const date = savedRates.length > 0 ? savedRates[0].date : "06.10.2025"
  const unit = savedRates.length > 0 ? savedRates[0].unit : "Rs/50 Kg"

  // Calculate average Karnataka price
  const avgPrice = Math.round(coffeeVarieties.reduce((sum, v) => sum + v.mainPrice, 0) / coffeeVarieties.length)

  return (
    <PageShell>
      <section className="container mx-auto px-4 py-10 md:py-14">
        <div className="flex items-center justify-between">
          <SectionHeader title="Today's Commodity Rates" subtitle="Updated throughout the day" />
          <Badge className="hidden md:inline-flex bg-[#FFD54F] text-neutral-900 hover:bg-[#f3c941]">Live</Badge>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {commodities.map((c) => (
            <RateCard
              key={c.name}
              name={c.name}
              rate={c.rate}
              changePct={c.changePct}
              onClick={() => {
                if (c.name === "Coffee") setOpen(true)
              }}
            />
          ))}
        </div>

        <section className="mt-16 pt-16 border-t">
          <div className="mb-12">
            <SectionHeader title="Karnataka Coffee Prices" subtitle="Raw Coffee Price Analysis" />

            {/* Date and Location Info */}
            <div className="mt-6 flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-[#2F6D3A]" />
                <span className="text-neutral-600">As of {date}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-[#2F6D3A]" />
                <span className="text-neutral-600">Karnataka Region</span>
              </div>
              <Badge className="bg-[#2F6D3A] hover:bg-[#1f4820]">{unit}</Badge>
            </div>
          </div>

          {/* Main Average Price Card */}
          <div className="mb-10 rounded-2xl border-2 border-[#2F6D3A] bg-gradient-to-br from-[#2F6D3A]/5 to-[#2F6D3A]/10 p-8">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium uppercase tracking-widest text-[#2F6D3A]">
                  Average Karnataka Coffee Price
                </p>
                <h2 className="mt-2 text-5xl font-bold text-[#2F6D3A]">₹{avgPrice.toLocaleString()}</h2>
                <p className="mt-1 text-sm text-neutral-600">{unit}</p>
              </div>
              <TrendingUp className="h-16 w-16 text-[#2F6D3A] opacity-20" />
            </div>
          </div>

          {/* Coffee Varieties Grid */}
          <div className="mb-8">
            <h3 className="mb-6 text-xl font-semibold text-neutral-900">Coffee Varieties</h3>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {coffeeVarieties.map((variety) => (
                <Card
                  key={variety.name}
                  className="border border-[#A67B5B]/20 bg-white transition-all hover:shadow-lg hover:border-[#2F6D3A]/40"
                >
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg text-neutral-900">{variety.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Main Price */}
                    <div className="rounded-lg bg-[#2F6D3A]/5 p-3">
                      <p className="text-xs uppercase tracking-wide text-neutral-600">Main Price</p>
                      <p className="mt-1 text-2xl font-bold text-[#2F6D3A]">₹{variety.mainPrice.toLocaleString()}</p>
                    </div>

                    {/* Price Range */}
                    <div className="space-y-2">
                      <p className="text-xs uppercase tracking-wide text-neutral-600">Price Range</p>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs text-neutral-500">Min</p>
                          <p className="text-sm font-semibold text-neutral-700">
                            ₹{variety.priceRange.min.toLocaleString()}
                          </p>
                        </div>
                        <div className="h-0.5 flex-1 bg-neutral-200 mx-2" />
                        <div className="text-right">
                          <p className="text-xs text-neutral-500">Max</p>
                          <p className="text-sm font-semibold text-neutral-700">
                            ₹{variety.priceRange.max.toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Spread Info */}
                    <div className="rounded-lg bg-neutral-50 p-2 text-center">
                      <p className="text-xs text-neutral-600">
                        Spread: ₹{(variety.priceRange.max - variety.priceRange.min).toLocaleString()}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Summary Table */}
          <div className="rounded-2xl border border-[#A67B5B]/20 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[#2F6D3A]/5">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-900">Coffee Type</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-neutral-900">Min Price (₹)</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-neutral-900">Max Price (₹)</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-neutral-900">Average (₹)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#A67B5B]/10">
                  {coffeeVarieties.map((variety, idx) => (
                    <tr key={variety.name} className={idx % 2 === 0 ? "bg-white" : "bg-neutral-50"}>
                      <td className="px-6 py-4 font-medium text-neutral-900">{variety.name}</td>
                      <td className="px-6 py-4 text-right text-neutral-600">
                        ₹{variety.priceRange.min.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-right text-neutral-600">
                        ₹{variety.priceRange.max.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-right font-semibold text-[#2F6D3A]">
                        ₹{variety.mainPrice.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </section>

      <AIPredictionDialog open={open} onOpenChange={setOpen} title="Coffee • AI Prediction" />
    </PageShell>
  )
}
