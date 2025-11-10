"use client"

import { useEffect, useMemo, useState } from "react"
import { PageShell } from "@/components/page-shell"
import SectionHeader from "@/components/section-header"
import { type Listing, type ListingType, getListings } from "@/lib/listings"
import { ListingCard } from "@/components/listing-card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function AllListingsPage() {
  const [listings, setListings] = useState<Listing[]>([])
  const [type, setType] = useState<"All" | ListingType>("All")
  const [search, setSearch] = useState("")

  useEffect(() => {
    setListings(getListings())
    const onStorage = (e: StorageEvent) => {
      if (e.key === "brew-agri-listings") setListings(getListings())
    }
    window.addEventListener("storage", onStorage)
    return () => window.removeEventListener("storage", onStorage)
  }, [])

  const filtered = useMemo(() => {
    return listings.filter((l) => {
      const matchType = type === "All" || l.type === type
      const text = `${l.title} ${l.location}`.toLowerCase()
      const matchSearch = !search || text.includes(search.toLowerCase())
      return matchType && matchSearch
    })
  }, [listings, type, search])

  return (
    <PageShell>
      <section className="container mx-auto px-4 py-10 md:py-14">
        <SectionHeader title="Marketplace Listings" subtitle="Browse all listings posted by sellers" />
        {/* Filters */}
        <div className="mt-8 rounded-2xl border border-[#A67B5B]/30 bg-white p-4">
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <Label htmlFor="search">Search</Label>
              <Input
                id="search"
                placeholder="Search by title or location..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div>
              <Label>Type</Label>
              <Select value={type} onValueChange={(v) => setType(v as "All" | ListingType)}>
                <SelectTrigger>
                  <SelectValue placeholder="All types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All</SelectItem>
                  <SelectItem value="agri-products">Agricultural Products</SelectItem>
                  <SelectItem value="machinery">Machinery & Equipment</SelectItem>
                  <SelectItem value="labour">Labor Services</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((l) => (
            <ListingCard key={l.id} listing={l} />
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full text-center text-neutral-600">No listings found.</div>
          )}
        </div>
      </section>
    </PageShell>
  )
}
