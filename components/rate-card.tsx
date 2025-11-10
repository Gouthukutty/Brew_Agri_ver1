"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowDownRight, ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"

type Props = {
  name?: string
  rate?: number
  changePct?: number
  onClick?: () => void
}

export function RateCard({ name = "Coffee", rate = 215.5, changePct = 1.2, onClick }: Props) {
  const up = changePct >= 0
  return (
    <Card
      role="button"
      onClick={onClick}
      className={cn(
        "rounded-2xl hover:shadow-md transition-shadow cursor-pointer",
        "bg-white border border-[#A67B5B]/30",
      )}
    >
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>{name}</span>
          <span
            className={cn(
              "inline-flex items-center gap-1 text-sm px-2 py-1 rounded-full",
              up ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700",
            )}
          >
            {up ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
            {up ? "+" : ""}
            {changePct.toFixed(2)}%
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex items-end justify-between">
        <div>
          <div className="text-xs uppercase tracking-wide text-[#A67B5B]">Today&apos;s Rate</div>
          <div className="text-2xl font-semibold text-[#2F6D3A]">₹ {rate.toFixed(2)}/kg</div>
        </div>
        <img alt={`${name} icon`} className="h-12 w-12" src="/commodity-icon-leaf.png" />
      </CardContent>
    </Card>
  )
}
