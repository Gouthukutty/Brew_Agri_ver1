"use client"

export type ListingType = "agri-products" | "machinery" | "labour"

export type Listing = {
  id: string
  type: ListingType
  title: string
  priceDisplay: string
  priceValue?: number
  location: string
  image: string // data URL or app image path
  contactPref: "Phone" | "WhatsApp" | "Email"
  contactValue: string
  createdAt: number
  // Optional metadata per category
  meta?: Record<string, string | number | boolean | null>
}

const STORAGE_KEY = "brew-agri-listings"

function safeWindow() {
  return typeof window !== "undefined" ? window : null
}

export function getListings(): Listing[] {
  const w = safeWindow()
  if (!w) return []
  try {
    const raw = w.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const data = JSON.parse(raw) as Listing[]
    if (!Array.isArray(data)) return []
    // Basic validation
    return data
      .filter((l) => l && l.id && l.type && l.title && l.location && l.contactPref && l.contactValue)
      .sort((a, b) => b.createdAt - a.createdAt)
  } catch {
    return []
  }
}

export function addListing(input: Omit<Listing, "id" | "createdAt">): Listing {
  const w = safeWindow()
  if (!w) return { ...input, id: "pending", createdAt: Date.now() }
  const newListing: Listing = {
    ...input,
    id: (w.crypto?.randomUUID && w.crypto.randomUUID()) || `l_${Date.now()}_${Math.random().toString(36).slice(2)}`,
    createdAt: Date.now(),
  }
  const all = getListings()
  all.unshift(newListing)
  try {
    w.localStorage.setItem(STORAGE_KEY, JSON.stringify(all))
  } catch {
    // ignore quota errors
  }
  return newListing
}

export function deleteListing(id: string): void {
  const w = safeWindow()
  if (!w) return
  const all = getListings().filter((l) => l.id !== id)
  w.localStorage.setItem(STORAGE_KEY, JSON.stringify(all))
}

export function clearListings(): void {
  const w = safeWindow()
  if (!w) return
  w.localStorage.removeItem(STORAGE_KEY)
}
