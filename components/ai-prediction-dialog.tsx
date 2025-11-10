"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart"

type Props = {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  title?: string
}

const sample = [
  { day: "Mon", price: 208 },
  { day: "Tue", price: 211 },
  { day: "Wed", price: 215 },
  { day: "Thu", price: 214 },
  { day: "Fri", price: 218 },
  { day: "Sat", price: 221 },
  { day: "Sun", price: 223 },
]

export function AIPredictionDialog({ open = false, onOpenChange = () => {}, title = "Coffee • AI Prediction" }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="sm:max-w-xl rounded-2xl p-0 overflow-hidden data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0 data-[state=open]:zoom-in-95 data-[state=closed]:zoom-out-95"
        aria-describedby="ai-prediction-desc"
      >
        <div className="bg-[#2F6D3A] text-white px-6 py-5">
          <DialogHeader>
            <DialogTitle className="text-white">{title}</DialogTitle>
            <DialogDescription id="ai-prediction-desc" className="text-white/80">
              Forecast based on seasonal trends and recent movements.
            </DialogDescription>
          </DialogHeader>
        </div>
        <div className="p-6 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <Stat label="Current Rate" value="₹ 223.00/kg" />
            <Stat label="7‑day Forecast" value="₹ 227.50/kg" accent />
            <Stat label="Trend" value="Upward" />
            <Stat label="Confidence" value="82%" />
          </div>
          <div className="rounded-xl border bg-white p-4">
            <ChartContainer
              config={{
                price: {
                  label: "Price",
                  color: "hsl(142, 55%, 40%)", // green tone
                },
              }}
              className="h-56 w-full"
            >
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={sample}>
                  <defs>
                    <linearGradient id="fillPrice" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(142, 55%, 40%)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(142, 55%, 40%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#EEE" />
                  <XAxis dataKey="day" stroke="#888" />
                  <YAxis stroke="#888" />
                  <Tooltip content={<ChartTooltipContent />} />
                  <Area
                    type="monotone"
                    dataKey="price"
                    stroke="hsl(142, 55%, 40%)"
                    fill="url(#fillPrice)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </ChartContainer>
          </div>
          <div className="flex justify-end">
            <Button onClick={() => onOpenChange(false)} className="bg-[#2F6D3A] hover:bg-[#25582f]">
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function Stat({ label, value, accent = false }: { label: string; value: string; accent?: boolean }) {
  return (
    <div
      className={
        accent ? "rounded-xl border bg-[#FFD54F]/20 border-[#FFD54F]/50 p-3" : "rounded-xl border bg-neutral-50 p-3"
      }
    >
      <div className="text-xs text-neutral-600">{label}</div>
      <div className="text-lg font-semibold">{value}</div>
    </div>
  )
}
