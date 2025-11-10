"use client"

import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { ContactSellerDialog } from "@/components/contact-seller-dialog"
import type { Listing } from "@/lib/listings"

export function ListingCard({ listing }: { listing: Listing }) {
  const [open, setOpen] = useState(false)
  const category = listing.type === "machinery" ? "Machinery" : listing.type === "labour" ? "Labour" : "Agricultural"

  return (
    <>
      <Card className="overflow-hidden rounded-2xl bg-white border border-[#2F6D3A]/20 hover:shadow-lg transition-shadow">
        <div className="relative aspect-[16/12]">
          <Image alt={listing.title} src={listing.image || "/placeholder.svg"} fill className="object-cover" />
          <div className="absolute top-2 right-2">
            <Badge className="bg-[#FFD54F] text-gray-900 text-xs">{category}</Badge>
          </div>
        </div>
        <CardContent className="p-4">
          <div className="font-semibold text-sm">{listing.title}</div>
          <div className="text-xs text-gray-600 mt-1">{listing.location}</div>
          <div className="mt-2 flex items-center justify-between">
            <div className="text-[#2F6D3A] font-bold text-lg">₹ {listing.priceDisplay}</div>
            <Button
              size="sm"
              className="bg-[#2F6D3A] hover:bg-[#25582f] text-xs px-3 py-1"
              onClick={() => setOpen(true)}
            >
              Contact Seller
            </Button>
          </div>
        </CardContent>
      </Card>
      <ContactSellerDialog
        open={open}
        onOpenChange={setOpen}
        title={listing.title}
        contactPref={listing.contactPref}
        contactValue={listing.contactValue}
        location={listing.location}
      />
    </>
  )
}
