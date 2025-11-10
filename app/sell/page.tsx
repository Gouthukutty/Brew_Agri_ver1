"use client"

import React from "react"

import { useState, useCallback } from "react"
import { PageShell } from "@/components/page-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import {
  TrendingUp,
  Users,
  Shield,
  Zap,
  ArrowRight,
  FileText,
  CheckCircle,
  Phone,
  Wrench,
  UserCheck,
  Wheat,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useRouter } from "next/navigation"

type CommodityType = "agri-products" | "machinery" | "labour"

export default function SellPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [selectedCommodity, setSelectedCommodity] = useState<CommodityType | "">("")
  const [isLoading, setIsLoading] = useState(false)

  const handleNext = useCallback(async () => {
    if (!selectedCommodity) {
      toast({
        title: "Selection Required",
        description: "Please select what you want to sell before proceeding.",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)

    // Simulate loading
    await new Promise((resolve) => setTimeout(resolve, 800))

    // Navigate to the specific form page based on selection
    router.push(`/sell/${selectedCommodity}`)
  }, [selectedCommodity, router, toast])

  const commodityOptions = [
    {
      value: "agri-products" as const,
      label: "Agricultural Products",
      icon: <Wheat className="h-6 w-6" />,
      description: "Crops, fruits, vegetables, spices, and other farm produce",
      examples: "Coffee, Pepper, Arecanut, Rice, Wheat, etc.",
      color: "from-green-500 to-emerald-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
    },
    {
      value: "machinery" as const,
      label: "Farm Machinery & Equipment",
      icon: <Wrench className="h-6 w-6" />,
      description: "Tractors, harvesters, tools, and agricultural equipment",
      examples: "Tractors, Tillers, Harvesters, Sprayers, etc.",
      color: "from-blue-500 to-cyan-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
    },
    {
      value: "labour" as const,
      label: "Agricultural Labor Services",
      icon: <UserCheck className="h-6 w-6" />,
      description: "Skilled and unskilled farm workers and services",
      examples: "Harvesting, Planting, Spraying, Land Preparation, etc.",
      color: "from-purple-500 to-violet-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200",
    },
  ]

  return (
    <PageShell>
      {/* Modern Hero Section */}
      <section className="relative bg-gradient-to-br from-[#2F6D3A] via-[#2F6D3A] to-[#1e4a26] text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('/lush-green-plantation-aerial.png')] bg-cover bg-center opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent" />

        <div className="relative container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <TrendingUp className="h-4 w-4" />
              <span className="text-sm font-medium">Connect with verified buyers</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Sell Your Assets
              <span className="block text-[#FFD54F]">Directly to Buyers</span>
            </h1>

            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
              List your agricultural products, machinery, or services on India's most trusted agricultural marketplace.
              Zero commission, direct contact, instant visibility.
            </p>

            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-[#FFD54F]" />
                <span>Verified Buyers Only</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-[#FFD54F]" />
                <span>10,000+ Active Buyers</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-[#FFD54F]" />
                <span>Instant Listing</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Selection Form */}
          <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
            <CardHeader className="border-b bg-gradient-to-r from-gray-50 to-white">
              <div className="text-center">
                <CardTitle className="text-3xl font-bold text-gray-900 flex items-center justify-center gap-3">
                  <div className="h-12 w-12 rounded-xl bg-[#2F6D3A] flex items-center justify-center">
                    <FileText className="h-6 w-6 text-white" />
                  </div>
                  What do you want to sell?
                </CardTitle>
                <CardDescription className="text-gray-600 mt-3 text-lg">
                  Choose the category that best describes what you're offering
                </CardDescription>
              </div>
            </CardHeader>

            <CardContent className="p-8">
              <div className="space-y-6">
                {/* Commodity Selection */}
                <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
                  {commodityOptions.map((option) => (
                    <div
                      key={option.value}
                      className={cn(
                        "relative p-6 rounded-2xl border-2 cursor-pointer transition-all duration-200 hover:shadow-lg",
                        selectedCommodity === option.value
                          ? `${option.borderColor} ${option.bgColor} shadow-lg scale-105`
                          : "border-gray-200 bg-white hover:border-gray-300",
                      )}
                      onClick={() => setSelectedCommodity(option.value)}
                    >
                      {/* Selection indicator */}
                      {selectedCommodity === option.value && (
                        <div className="absolute -top-2 -right-2 h-6 w-6 bg-[#2F6D3A] rounded-full flex items-center justify-center">
                          <CheckCircle className="h-4 w-4 text-white" />
                        </div>
                      )}

                      <div className="text-center space-y-4">
                        {/* Icon */}
                        <div
                          className={cn(
                            "h-16 w-16 rounded-2xl mx-auto flex items-center justify-center",
                            selectedCommodity === option.value ? "bg-white shadow-md" : option.bgColor,
                          )}
                        >
                          <div className={cn(selectedCommodity === option.value ? "text-[#2F6D3A]" : "text-gray-600")}>
                            {option.icon}
                          </div>
                        </div>

                        {/* Title */}
                        <h3
                          className={cn(
                            "text-xl font-bold",
                            selectedCommodity === option.value ? "text-[#2F6D3A]" : "text-gray-900",
                          )}
                        >
                          {option.label}
                        </h3>

                        {/* Description */}
                        <p className="text-sm text-gray-600 leading-relaxed">{option.description}</p>

                        {/* Examples */}
                        <div className="pt-2 border-t border-gray-200">
                          <p className="text-xs text-gray-500 font-medium">Examples:</p>
                          <p className="text-xs text-gray-600 mt-1">{option.examples}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Alternative Select Dropdown for Mobile */}
                <div className="lg:hidden">
                  <Select
                    value={selectedCommodity}
                    onValueChange={(value: CommodityType) => setSelectedCommodity(value)}
                  >
                    <SelectTrigger className="h-14 text-lg">
                      <SelectValue placeholder="Select what you want to sell" />
                    </SelectTrigger>
                    <SelectContent>
                      {commodityOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value} className="py-4">
                          <div className="flex items-center gap-3">
                            {option.icon}
                            <div>
                              <div className="font-medium">{option.label}</div>
                              <div className="text-xs text-gray-500">{option.description}</div>
                            </div>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Next Button */}
                <div className="flex justify-center pt-8">
                  <Button
                    onClick={handleNext}
                    size="lg"
                    className="bg-gradient-to-r from-[#2F6D3A] to-[#25582f] hover:from-[#25582f] hover:to-[#1e4a26] text-white px-12 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all min-w-[200px] text-lg"
                    disabled={!selectedCommodity || isLoading}
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-2">
                        <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" />
                        Loading...
                      </div>
                    ) : (
                      <div className="flex items-center gap-3">
                        Next Step
                        <ArrowRight className="h-5 w-5" />
                      </div>
                    )}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Info Cards */}
          <div className="grid gap-6 md:grid-cols-3 mt-12">
            <ProcessSteps />
            <MarketInsights />
            <SupportCard />
          </div>
        </div>
      </section>
    </PageShell>
  )
}

const ProcessSteps = React.memo(function ProcessSteps() {
  const steps = [
    {
      icon: <FileText className="h-5 w-5" />,
      title: "Choose Category",
      desc: "Select what you want to sell",
    },
    {
      icon: <Users className="h-5 w-5" />,
      title: "Create Listing",
      desc: "Fill in details and photos",
    },
    {
      icon: <CheckCircle className="h-5 w-5" />,
      title: "Get Buyers",
      desc: "Connect directly with interested buyers",
    },
  ]

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader className="bg-gradient-to-r from-[#2F6D3A] to-[#25582f] text-white rounded-t-lg">
        <CardTitle className="flex items-center gap-2">
          <Zap className="h-5 w-5" />
          How It Works
        </CardTitle>
        <CardDescription className="text-white/80">Simple 3-step process</CardDescription>
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-6">
          {steps.map((step, index) => (
            <div key={index} className="flex gap-4">
              <div className="flex-shrink-0 h-10 w-10 rounded-full bg-[#2F6D3A]/10 flex items-center justify-center">
                <div className="text-[#2F6D3A]">{step.icon}</div>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">{step.title}</h4>
                <p className="text-sm text-gray-600 mt-1">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
})

const MarketInsights = React.memo(function MarketInsights() {
  return (
    <Card className="border-0 shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-[#2F6D3A]" />
          Market Activity
        </CardTitle>
        <CardDescription>Current marketplace stats</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="p-4 bg-green-50 rounded-lg border border-green-200">
          <div className="flex items-center gap-2 text-green-800 font-medium">
            <TrendingUp className="h-4 w-4" />
            High demand this month
          </div>
          <p className="text-sm text-green-700 mt-1">+25% increase in buyer activity</p>
        </div>

        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Active Listings</span>
            <span className="font-semibold">12,847</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Verified Buyers</span>
            <span className="font-semibold">8,234</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Avg. Response Time</span>
            <span className="font-semibold text-[#2F6D3A]">2.3 hours</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
})

const SupportCard = React.memo(function SupportCard() {
  return (
    <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-indigo-50">
      <CardContent className="p-6 text-center">
        <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
          <Phone className="h-6 w-6 text-blue-600" />
        </div>
        <h3 className="font-semibold text-gray-900 mb-2">Need Help?</h3>
        <p className="text-sm text-gray-600 mb-4">Our support team is here to guide you through the selling process</p>
        <Button variant="outline" size="sm" className="w-full bg-transparent">
          Contact Support
        </Button>
      </CardContent>
    </Card>
  )
})
