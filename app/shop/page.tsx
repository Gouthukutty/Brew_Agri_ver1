"use client"

import { PageShell } from "@/components/page-shell"
import SectionHeader from "@/components/section-header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { useCart } from "@/context/cart-context"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { type Listing, getListings } from "@/lib/listings"
import { ListingCard } from "@/components/listing-card"

type Product = {
  id: string
  name: string
  price: number
  image: string
  category: "Coffee" | "Arecanut" | "Pepper" | "Tools"
}

const products: Product[] = [
  { id: "p1", name: "Arabica Coffee Beans (1 kg)", price: 749, image: "/coffee-beans-sack.png", category: "Coffee" },
  { id: "p2", name: "Robusta Coffee Beans (1 kg)", price: 599, image: "/robusta-coffee-beans.png", category: "Coffee" },
  { id: "p3", name: "Premium Arecanut (1 kg)", price: 399, image: "/placeholder-lr69f.png", category: "Arecanut" },
  { id: "p4", name: "Black Pepper (500 g)", price: 349, image: "/placeholder-tgl6t.png", category: "Pepper" },
  { id: "p5", name: "Pruning Shears", price: 899, image: "/placeholder.svg?height=800&width=1200", category: "Tools" },
  {
    id: "p6",
    name: "Soil Moisture Sensor",
    price: 1999,
    image: "/placeholder.svg?height=800&width=1200",
    category: "Tools",
  },
]

export default function ShopPage() {
  return (
    <PageShell>
      <ShopView />
    </PageShell>
  )
}

function ShopView() {
  const { add } = useCart()
  const [category, setCategory] = useState<string>("All")
  const [query, setQuery] = useState("")
  const [listings, setListings] = useState<Listing[]>([])

  useEffect(() => {
    setListings(getListings())
    const onStorage = (e: StorageEvent) => {
      if (e.key === "brew-agri-listings") setListings(getListings())
    }
    window.addEventListener("storage", onStorage)
    return () => window.removeEventListener("storage", onStorage)
  }, [])

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchCategory = category === "All" || p.category === (category as Product["category"])
      const matchQuery = p.name.toLowerCase().includes(query.toLowerCase())
      return matchCategory && matchQuery
    })
  }, [category, query])

  return (
    <section className="container mx-auto px-4 py-10 md:py-14">
      <SectionHeader title="Buy" subtitle="Shop curated products and browse listings from farmers" />

      {/* Recent Listings from Sellers */}
      <div className="mt-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-gray-900">Recent Listings from Farmers</h3>
          <Button variant="outline" size="sm" asChild>
            <Link href="/listings">View All Listings</Link>
          </Button>
        </div>

        {listings.length === 0 ? (
          <div className="text-sm text-neutral-600">No listings yet. Publish a listing in Sell to see it here.</div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
            {listings.slice(0, 8).map((l) => (
              <ListingCard key={l.id} listing={l} />
            ))}
          </div>
        )}
      </div>

      {/* Divider */}
      <div className="border-t border-gray-200 my-8">
        <div className="text-center -mt-3">
          <span className="bg-[#F9F5EC] px-4 text-sm text-gray-500">Shop Products</span>
        </div>
      </div>

      {/* Filters */}
      <div className="mt-8 rounded-2xl border border-[#A67B5B]/30 bg-white p-4">
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <Label htmlFor="search">Search</Label>
            <Input
              id="search"
              placeholder="Search products..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div>
            <Label>Category</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All</SelectItem>
                <SelectItem value="Coffee">Coffee</SelectItem>
                <SelectItem value="Arecanut">Arecanut</SelectItem>
                <SelectItem value="Pepper">Pepper</SelectItem>
                <SelectItem value="Tools">Tools</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((p) => (
          <Card key={p.id} className="overflow-hidden rounded-2xl bg-white border border-[#A67B5B]/30">
            <div className="relative aspect-[16/12]">
              <Image alt={p.name} src={p.image || "/placeholder.svg"} fill className="object-cover" />
            </div>
            <CardContent className="p-5">
              <div className="font-semibold">{p.name}</div>
              <div className="mt-1 text-[#2F6D3A] font-medium">₹ {p.price.toFixed(2)}</div>
              <Button
                className="mt-3 bg-[#2F6D3A] hover:bg-[#25582f]"
                onClick={() => add({ id: p.id, name: p.name, price: p.price, image: p.image })}
              >
                Add to Cart
              </Button>
            </CardContent>
          </Card>
        ))}
        {filteredProducts.length === 0 && (
          <div className="col-span-full text-center text-neutral-600">No products found.</div>
        )}
      </div>
    </section>
  )
}
