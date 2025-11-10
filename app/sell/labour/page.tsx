"use client"

import type React from "react"
import type { ReactNode } from "react"
import { useState, useMemo, useCallback, useEffect } from "react"
import { PageShell } from "@/components/page-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { addListing } from "@/lib/listings"
import { getDefaultImageForType } from "@/lib/image"
import { useRouter } from "next/navigation"
import {
  CheckCircle,
  MapPin,
  Phone,
  Mail,
  IndianRupee,
  AlertTriangle,
  Save,
  ArrowRight,
  ArrowLeft,
  UserCheck,
  Users,
  Calendar,
} from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"

type FormData = {
  serviceType: string
  skillLevel: string
  experience: number | ""
  availability: string
  rate: number | ""
  rateType: string
  location: string
  contactPref: string
  contactValue: string
  notes: string
}

const STORAGE_KEY = "brew-agri-sell-labour-draft"

// Custom hook for form management
function useSellForm() {
  const { toast } = useToast()
  const [formData, setFormData] = useState<FormData>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        try {
          const parsed = JSON.parse(saved)
          return { ...getInitialFormData(), ...parsed }
        } catch {
          // Invalid saved data, use defaults
        }
      }
    }
    return getInitialFormData()
  })

  const [submitting, setSubmitting] = useState(false)
  const [autoSaving, setAutoSaving] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const interval = setInterval(() => {
      if (typeof window !== "undefined" && hasContent(formData)) {
        setAutoSaving(true)
        localStorage.setItem(STORAGE_KEY, JSON.stringify(formData))
        setTimeout(() => setAutoSaving(false), 500)
      }
    }, 30000)
    return () => clearInterval(interval)
  }, [formData])

  const updateField = useCallback(<K extends keyof FormData>(field: K, value: FormData[K]) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }, [])

  const validation = useMemo(() => {
    const errors: Partial<Record<keyof FormData, string>> = {}

    if (!formData.serviceType) errors.serviceType = "Please select service type"
    if (!formData.skillLevel) errors.skillLevel = "Please select skill level"
    if (!formData.availability) errors.availability = "Please select availability"
    if (!formData.rate || formData.rate <= 0) errors.rate = "Rate must be greater than 0"
    if (!formData.rateType) errors.rateType = "Please select rate type"
    if (!formData.location.trim()) errors.location = "Location is required"
    if (!formData.contactValue.trim()) errors.contactValue = "Contact information is required"

    if (formData.contactPref === "Email" && formData.contactValue) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(formData.contactValue)) {
        errors.contactValue = "Please enter a valid email address"
      }
    }

    if ((formData.contactPref === "Phone" || formData.contactPref === "WhatsApp") && formData.contactValue) {
      const phoneRegex = /^[6-9]\d{9}$/
      if (!phoneRegex.test(formData.contactValue.replace(/\D/g, ""))) {
        errors.contactValue = "Please enter a valid 10-digit phone number"
      }
    }

    return {
      errors,
      isValid: Object.keys(errors).length === 0,
      hasContent: hasContent(formData),
    }
  }, [formData])

  const submit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault()
      if (!validation.isValid) return

      setSubmitting(true)
      try {
        await new Promise((r) => setTimeout(r, 600))

        const image = getDefaultImageForType("labour")
        const title = `${formData.serviceType}${formData.skillLevel ? ` • ${formData.skillLevel}` : ""}`
        const priceDisplay = `${formData.rate} (${formData.rateType.replace("-", " ")})`

        addListing({
          type: "labour",
          title,
          priceDisplay,
          priceValue: typeof formData.rate === "number" ? formData.rate : undefined,
          location: formData.location,
          image,
          contactPref: (formData.contactPref as "Phone" | "WhatsApp" | "Email") || "Phone",
          contactValue: formData.contactValue,
          meta: {
            experienceYears: typeof formData.experience === "number" ? formData.experience : "",
            availability: formData.availability || "",
            notes: formData.notes || "",
          },
        })

        toast({
          title: "✅ Service Published",
          description: "Your labor service is now visible in the Buy section.",
        })

        setFormData(getInitialFormData())
        localStorage.removeItem(STORAGE_KEY)

        router.push("/shop")
      } catch (error) {
        toast({
          title: "❌ Publishing Failed",
          description: "Unable to publish your listing. Please check your connection and try again.",
          variant: "destructive",
        })
      } finally {
        setSubmitting(false)
      }
    },
    [formData, validation.isValid, toast, router],
  )

  const clearDraft = useCallback(() => {
    setFormData(getInitialFormData())
    localStorage.removeItem(STORAGE_KEY)
    toast({ title: "Draft cleared successfully" })
  }, [toast])

  return {
    formData,
    updateField,
    validation,
    submit,
    submitting,
    autoSaving,
    clearDraft,
  }
}

function getInitialFormData(): FormData {
  return {
    serviceType: "",
    skillLevel: "",
    experience: "",
    availability: "",
    rate: "",
    rateType: "per-day",
    location: "",
    contactPref: "Phone",
    contactValue: "",
    notes: "",
  }
}

function hasContent(data: FormData): boolean {
  return !!(
    data.serviceType ||
    data.skillLevel ||
    data.experience ||
    data.availability ||
    data.rate ||
    data.location ||
    data.contactValue ||
    data.notes
  )
}

export default function LabourPage() {
  return (
    <PageShell>
      <section className="container mx-auto px-4 py-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-8">
          <Link href="/sell" className="hover:text-[#2F6D3A] flex items-center gap-1">
            <ArrowLeft className="h-4 w-4" />
            Back to Categories
          </Link>
          <span>/</span>
          <span className="text-[#2F6D3A] font-medium">Agricultural Labor Services</span>
        </div>

        <div className="max-w-4xl mx-auto">
          <SellForm />
        </div>
      </section>
    </PageShell>
  )
}

function SellForm() {
  const { formData, updateField, validation, submit, submitting, autoSaving, clearDraft } = useSellForm()

  return (
    <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
      <CardHeader className="border-b bg-gradient-to-r from-purple-50 to-violet-50">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-2xl font-bold text-gray-900 flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-purple-600 flex items-center justify-center">
                <UserCheck className="h-5 w-5 text-white" />
              </div>
              Offer Your Agricultural Services
            </CardTitle>
            <CardDescription className="text-gray-600 mt-2">
              Fill in the details below to connect with farmers who need your expertise and services
            </CardDescription>
          </div>

          <div className="flex items-center gap-3">
            {autoSaving && (
              <div className="flex items-center gap-2 text-sm text-purple-600 bg-purple-50 px-3 py-1 rounded-full">
                <Save className="h-4 w-4 animate-pulse" />
                Auto-saving...
              </div>
            )}
            {validation.hasContent && (
              <Button variant="ghost" size="sm" onClick={clearDraft} className="text-gray-500 hover:text-red-600">
                Clear Draft
              </Button>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-8">
        <form className="space-y-8" onSubmit={submit}>
          {/* Service Information */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-8 w-8 rounded-lg bg-purple-600/10 flex items-center justify-center">
                <span className="text-purple-600 font-bold text-sm">1</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Service Information</h3>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <FormField label="Service Type" error={validation.errors.serviceType} required>
                <Select value={formData.serviceType} onValueChange={(value) => updateField("serviceType", value)}>
                  <SelectTrigger className={cn("h-12", validation.errors.serviceType && "border-red-500")}>
                    <SelectValue placeholder="Select your service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Harvesting">🌾 Harvesting</SelectItem>
                    <SelectItem value="Planting">🌱 Planting & Sowing</SelectItem>
                    <SelectItem value="Spraying">💧 Pesticide/Fertilizer Spraying</SelectItem>
                    <SelectItem value="Weeding">🌿 Weeding & Cleaning</SelectItem>
                    <SelectItem value="Pruning">✂️ Pruning & Trimming</SelectItem>
                    <SelectItem value="Land-Preparation">🚜 Land Preparation</SelectItem>
                    <SelectItem value="Irrigation">💧 Irrigation Management</SelectItem>
                    <SelectItem value="Post-Harvest">📦 Post-Harvest Processing</SelectItem>
                    <SelectItem value="General-Labor">👷 General Farm Labor</SelectItem>
                    <SelectItem value="Supervision">👨‍💼 Farm Supervision</SelectItem>
                    <SelectItem value="Other">📋 Other Services</SelectItem>
                  </SelectContent>
                </Select>
              </FormField>

              <FormField label="Skill Level" error={validation.errors.skillLevel} required>
                <Select value={formData.skillLevel} onValueChange={(value) => updateField("skillLevel", value)}>
                  <SelectTrigger className={cn("h-12", validation.errors.skillLevel && "border-red-500")}>
                    <SelectValue placeholder="Select skill level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Expert">⭐ Expert - Specialized Skills</SelectItem>
                    <SelectItem value="Experienced">👍 Experienced - 5+ Years</SelectItem>
                    <SelectItem value="Intermediate">📈 Intermediate - 2-5 Years</SelectItem>
                    <SelectItem value="Beginner">🌱 Beginner - Learning</SelectItem>
                  </SelectContent>
                </Select>
              </FormField>

              <FormField label="Years of Experience" optional>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
                  <Input
                    className="h-12 pl-12"
                    inputMode="numeric"
                    type="number"
                    min={0}
                    max={50}
                    placeholder="e.g., 5"
                    value={formData.experience}
                    onChange={(e) => updateField("experience", e.target.value === "" ? "" : Number(e.target.value))}
                  />
                </div>
              </FormField>

              <FormField label="Availability" error={validation.errors.availability} required>
                <Select value={formData.availability} onValueChange={(value) => updateField("availability", value)}>
                  <SelectTrigger className={cn("h-12", validation.errors.availability && "border-red-500")}>
                    <SelectValue placeholder="When are you available?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Immediate">🚀 Available Immediately</SelectItem>
                    <SelectItem value="This-Week">📅 Available This Week</SelectItem>
                    <SelectItem value="Next-Week">📅 Available Next Week</SelectItem>
                    <SelectItem value="Seasonal">🌾 Seasonal Availability</SelectItem>
                    <SelectItem value="Flexible">🔄 Flexible Schedule</SelectItem>
                  </SelectContent>
                </Select>
              </FormField>
            </div>
          </div>

          {/* Rate & Location */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-8 w-8 rounded-lg bg-purple-600/10 flex items-center justify-center">
                <span className="text-purple-600 font-bold text-sm">2</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Rate & Location</h3>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <FormField label="Your Rate" error={validation.errors.rate} required>
                <div className="relative">
                  <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
                  <Input
                    className={cn("h-12 pl-12", validation.errors.rate && "border-red-500")}
                    inputMode="numeric"
                    type="number"
                    min={0}
                    placeholder="Enter rate"
                    value={formData.rate}
                    onChange={(e) => updateField("rate", e.target.value === "" ? "" : Number(e.target.value))}
                  />
                </div>
              </FormField>

              <FormField label="Rate Type" error={validation.errors.rateType} required>
                <Select value={formData.rateType} onValueChange={(value) => updateField("rateType", value)}>
                  <SelectTrigger className={cn("h-12", validation.errors.rateType && "border-red-500")}>
                    <SelectValue placeholder="Select rate type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="per-day">📅 Per Day</SelectItem>
                    <SelectItem value="per-hour">⏰ Per Hour</SelectItem>
                    <SelectItem value="per-acre">🌾 Per Acre</SelectItem>
                    <SelectItem value="per-task">✅ Per Task</SelectItem>
                    <SelectItem value="monthly">📆 Monthly</SelectItem>
                  </SelectContent>
                </Select>
              </FormField>

              <FormField label="Service Location" error={validation.errors.location} required>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
                  <Input
                    className={cn("h-12 pl-12", validation.errors.location && "border-red-500")}
                    placeholder="City, District, State"
                    value={formData.location}
                    onChange={(e) => updateField("location", e.target.value)}
                  />
                </div>
              </FormField>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-8 w-8 rounded-lg bg-purple-600/10 flex items-center justify-center">
                <span className="text-purple-600 font-bold text-sm">3</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Contact Information</h3>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <FormField label="Preferred Contact Method" required>
                <Select value={formData.contactPref} onValueChange={(value) => updateField("contactPref", value)}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="How should employers contact you?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Phone">📞 Phone Call</SelectItem>
                    <SelectItem value="WhatsApp">💬 WhatsApp</SelectItem>
                    <SelectItem value="Email">📧 Email</SelectItem>
                  </SelectContent>
                </Select>
              </FormField>

              <FormField label="Contact Details" error={validation.errors.contactValue} required>
                <div className="relative">
                  {formData.contactPref === "Email" ? (
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
                  ) : (
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
                  )}
                  <Input
                    className={cn("h-12 pl-12", validation.errors.contactValue && "border-red-500")}
                    placeholder={formData.contactPref === "Email" ? "your.email@example.com" : "+91 XXXXX XXXXX"}
                    value={formData.contactValue}
                    onChange={(e) => updateField("contactValue", e.target.value)}
                  />
                </div>
              </FormField>
            </div>
          </div>

          {/* Additional Details */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-8 w-8 rounded-lg bg-purple-600/10 flex items-center justify-center">
                <span className="text-purple-600 font-bold text-sm">4</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Additional Details</h3>
            </div>

            <FormField label="Service Description" optional>
              <Textarea
                className="min-h-[120px] resize-none"
                placeholder="Describe your experience, specializations, tools you bring, team size, certifications, work quality, or any additional services you offer..."
                value={formData.notes}
                onChange={(e) => updateField("notes", e.target.value)}
              />
            </FormField>
          </div>

          {/* Submit Section */}
          <div className="border-t pt-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="font-medium">Direct Contact</span>
                </div>
                <div className="hidden sm:block w-px h-4 bg-gray-300" />
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-green-600" />
                  <span className="font-medium">Connect with Farmers</span>
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all min-w-[200px]"
                disabled={!validation.isValid || submitting}
              >
                {submitting ? (
                  <div className="flex items-center gap-2">
                    <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                    Publishing...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <UserCheck className="h-5 w-5" />
                    Publish Service
                    <ArrowRight className="h-4 w-4" />
                  </div>
                )}
              </Button>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

function FormField({
  label,
  error,
  required = false,
  optional = false,
  children,
}: {
  label: string
  error?: string
  required?: boolean
  optional?: boolean
  children: ReactNode
}) {
  return (
    <div className="space-y-2">
      <Label className="text-sm font-semibold text-gray-900 flex items-center gap-2">
        {label}
        {required && <span className="text-red-500 text-xs">*</span>}
        {optional && <span className="text-xs text-gray-500 font-normal">(optional)</span>}
      </Label>
      {children}
      {error && (
        <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">
          <AlertTriangle className="h-4 w-4" />
          {error}
        </div>
      )}
    </div>
  )
}
