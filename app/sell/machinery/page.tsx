"use client"

import type React from "react"
import type { ReactNode } from "react"
import { useState, useMemo, useRef, useCallback, useEffect } from "react"
import { PageShell } from "@/components/page-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import {
  Upload,
  X,
  CheckCircle,
  MapPin,
  Phone,
  Mail,
  IndianRupee,
  AlertTriangle,
  Save,
  ArrowRight,
  Camera,
  ArrowLeft,
  Wrench,
  Calendar,
} from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { addListing } from "@/lib/listings"
import { fileToDataURL, getDefaultImageForType } from "@/lib/image"
import { useRouter } from "next/navigation"

type Photo = { id: string; url: string; file: File; compressed?: boolean }

type FormData = {
  machinery: string
  brand: string
  model: string
  year: number | ""
  condition: string
  price: number | ""
  location: string
  contactPref: string
  contactValue: string
  notes: string
  photos: Photo[]
}

const STORAGE_KEY = "brew-agri-sell-machinery-draft"

// Custom hook for form management
function useSellForm() {
  const { toast } = useToast()
  const [formData, setFormData] = useState<FormData>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        try {
          const parsed = JSON.parse(saved)
          return { ...getInitialFormData(), ...parsed, photos: [] }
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
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...formData, photos: [] }))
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

    if (!formData.machinery) errors.machinery = "Please select machinery type"
    if (!formData.condition) errors.condition = "Please select condition"
    if (!formData.price || formData.price <= 0) errors.price = "Price must be greater than 0"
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

        let image = getDefaultImageForType("machinery")
        if (formData.photos.length > 0) {
          try {
            image = await fileToDataURL(formData.photos[0].file)
          } catch {}
        }
        const title = `${formData.machinery}${formData.brand ? ` • ${formData.brand}` : ""}${formData.model ? ` • ${formData.model}` : ""}`
        const priceDisplay = `${formData.price}`

        addListing({
          type: "machinery",
          title,
          priceDisplay,
          priceValue: typeof formData.price === "number" ? formData.price : undefined,
          location: formData.location,
          image,
          contactPref: (formData.contactPref as "Phone" | "WhatsApp" | "Email") || "Phone",
          contactValue: formData.contactValue,
          meta: {
            year: typeof formData.year === "number" ? formData.year : "",
            condition: formData.condition || "",
            notes: formData.notes || "",
          },
        })

        toast({
          title: "✅ Listing Published",
          description: "Your machinery listing is now visible in the Buy section.",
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
    machinery: "",
    brand: "",
    model: "",
    year: "",
    condition: "",
    price: "",
    location: "",
    contactPref: "Phone",
    contactValue: "",
    notes: "",
    photos: [],
  }
}

function hasContent(data: FormData): boolean {
  return !!(
    data.machinery ||
    data.brand ||
    data.model ||
    data.year ||
    data.condition ||
    data.price ||
    data.location ||
    data.contactValue ||
    data.notes
  )
}

async function compressImage(file: File, maxWidth = 1200, quality = 0.85): Promise<File> {
  return new Promise((resolve) => {
    const canvas = document.createElement("canvas")
    const ctx = canvas.getContext("2d")!
    const img = new Image()

    img.onload = () => {
      const ratio = Math.min(maxWidth / img.width, maxWidth / img.height)
      canvas.width = img.width * ratio
      canvas.height = img.height * ratio

      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)

      canvas.toBlob(
        (blob) => {
          if (blob) {
            const compressedFile = new File([blob], file.name, {
              type: "image/jpeg",
              lastModified: Date.now(),
            })
            resolve(compressedFile)
          } else {
            resolve(file)
          }
        },
        "image/jpeg",
        quality,
      )
    }

    img.src = URL.createObjectURL(file)
  })
}

export default function MachineryPage() {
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
          <span className="text-[#2F6D3A] font-medium">Farm Machinery & Equipment</span>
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
  const fileRef = useRef<HTMLInputElement | null>(null)
  const [uploadingPhotos, setUploadingPhotos] = useState(false)

  const onFiles = useCallback(
    async (files: FileList | null) => {
      if (!files) return

      setUploadingPhotos(true)
      const newPhotos: Photo[] = []

      for (let i = 0; i < Math.min(files.length, 8 - formData.photos.length); i++) {
        const file = files[i]
        if (!file.type.startsWith("image/")) continue

        try {
          const compressedFile = await compressImage(file)
          newPhotos.push({
            id: `${file.name}-${i}-${Date.now()}`,
            url: URL.createObjectURL(compressedFile),
            file: compressedFile,
            compressed: true,
          })
        } catch {
          newPhotos.push({
            id: `${file.name}-${i}-${Date.now()}`,
            url: URL.createObjectURL(file),
            file,
            compressed: false,
          })
        }
      }

      updateField("photos", [...formData.photos, ...newPhotos])
      setUploadingPhotos(false)
    },
    [formData.photos, updateField],
  )

  const removePhoto = useCallback(
    (id: string) => {
      updateField(
        "photos",
        formData.photos.filter((p) => p.id !== id),
      )
    },
    [formData.photos, updateField],
  )

  return (
    <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
      <CardHeader className="border-b bg-gradient-to-r from-blue-50 to-cyan-50">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-2xl font-bold text-gray-900 flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-blue-600 flex items-center justify-center">
                <Wrench className="h-5 w-5 text-white" />
              </div>
              List Your Farm Machinery
            </CardTitle>
            <CardDescription className="text-gray-600 mt-2">
              Fill in the details below to connect with potential buyers for your agricultural equipment
            </CardDescription>
          </div>

          <div className="flex items-center gap-3">
            {autoSaving && (
              <div className="flex items-center gap-2 text-sm text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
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
          {/* Machinery Information */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-8 w-8 rounded-lg bg-blue-600/10 flex items-center justify-center">
                <span className="text-blue-600 font-bold text-sm">1</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Machinery Information</h3>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <FormField label="Machinery Type" error={validation.errors.machinery} required>
                <Select value={formData.machinery} onValueChange={(value) => updateField("machinery", value)}>
                  <SelectTrigger className={cn("h-12", validation.errors.machinery && "border-red-500")}>
                    <SelectValue placeholder="Select machinery type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Tractor">🚜 Tractor</SelectItem>
                    <SelectItem value="Harvester">🌾 Harvester</SelectItem>
                    <SelectItem value="Tiller">🔧 Power Tiller</SelectItem>
                    <SelectItem value="Sprayer">💧 Sprayer</SelectItem>
                    <SelectItem value="Plough">⚒️ Plough</SelectItem>
                    <SelectItem value="Seeder">🌱 Seeder</SelectItem>
                    <SelectItem value="Thresher">🌾 Thresher</SelectItem>
                    <SelectItem value="Cultivator">🔧 Cultivator</SelectItem>
                    <SelectItem value="Pump">💧 Water Pump</SelectItem>
                    <SelectItem value="Generator">⚡ Generator</SelectItem>
                    <SelectItem value="Other">📦 Other Equipment</SelectItem>
                  </SelectContent>
                </Select>
              </FormField>

              <FormField label="Brand" optional>
                <Input
                  className="h-12"
                  placeholder="e.g., Mahindra, John Deere, Swaraj"
                  value={formData.brand}
                  onChange={(e) => updateField("brand", e.target.value)}
                />
              </FormField>

              <FormField label="Model" optional>
                <Input
                  className="h-12"
                  placeholder="e.g., 575 DI, 5050E"
                  value={formData.model}
                  onChange={(e) => updateField("model", e.target.value)}
                />
              </FormField>

              <FormField label="Year of Purchase" optional>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
                  <Input
                    className="h-12 pl-12"
                    inputMode="numeric"
                    type="number"
                    min={1990}
                    max={new Date().getFullYear()}
                    placeholder="e.g., 2020"
                    value={formData.year}
                    onChange={(e) => updateField("year", e.target.value === "" ? "" : Number(e.target.value))}
                  />
                </div>
              </FormField>

              <FormField label="Condition" error={validation.errors.condition} required>
                <Select value={formData.condition} onValueChange={(value) => updateField("condition", value)}>
                  <SelectTrigger className={cn("h-12", validation.errors.condition && "border-red-500")}>
                    <SelectValue placeholder="Select condition" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Excellent">✨ Excellent - Like New</SelectItem>
                    <SelectItem value="Good">👍 Good - Well Maintained</SelectItem>
                    <SelectItem value="Fair">⚠️ Fair - Some Wear</SelectItem>
                    <SelectItem value="Poor">🔧 Poor - Needs Repair</SelectItem>
                  </SelectContent>
                </Select>
              </FormField>

              <FormField label="Asking Price" error={validation.errors.price} required>
                <div className="relative">
                  <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
                  <Input
                    className={cn("h-12 pl-12", validation.errors.price && "border-red-500")}
                    inputMode="numeric"
                    type="number"
                    min={0}
                    placeholder="Enter price"
                    value={formData.price}
                    onChange={(e) => updateField("price", e.target.value === "" ? "" : Number(e.target.value))}
                  />
                </div>
              </FormField>
            </div>
          </div>

          {/* Location & Contact */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-8 w-8 rounded-lg bg-blue-600/10 flex items-center justify-center">
                <span className="text-blue-600 font-bold text-sm">2</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Location & Contact</h3>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <FormField label="Location" error={validation.errors.location} required>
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

              <FormField label="Preferred Contact Method" required>
                <Select value={formData.contactPref} onValueChange={(value) => updateField("contactPref", value)}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="How should buyers contact you?" />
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
              <div className="h-8 w-8 rounded-lg bg-blue-600/10 flex items-center justify-center">
                <span className="text-blue-600 font-bold text-sm">3</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Additional Details</h3>
            </div>

            <FormField label="Equipment Description" optional>
              <Textarea
                className="min-h-[120px] resize-none"
                placeholder="Describe the machinery condition, usage hours, maintenance history, included accessories, reason for selling, or any special features..."
                value={formData.notes}
                onChange={(e) => updateField("notes", e.target.value)}
              />
            </FormField>

            <FormField label={`Equipment Photos (${formData.photos.length}/8)`} optional>
              <div className="space-y-4">
                <div
                  className="relative border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-600 hover:bg-gray-50/50 transition-all cursor-pointer group"
                  onClick={() => fileRef.current?.click()}
                >
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={(e) => onFiles(e.target.files)}
                    disabled={uploadingPhotos || formData.photos.length >= 8}
                  />

                  <div className="flex flex-col items-center gap-4">
                    <div className="h-16 w-16 rounded-full bg-blue-600/10 flex items-center justify-center group-hover:bg-blue-600/20 transition-colors">
                      {uploadingPhotos ? (
                        <div className="animate-spin h-8 w-8 border-2 border-blue-600 border-t-transparent rounded-full" />
                      ) : (
                        <Camera className="h-8 w-8 text-blue-600" />
                      )}
                    </div>

                    <div>
                      <p className="text-lg font-medium text-gray-900">
                        {uploadingPhotos
                          ? "Processing images..."
                          : formData.photos.length >= 8
                            ? "Maximum 8 photos reached"
                            : "Upload Equipment Photos"}
                      </p>
                      <p className="text-sm text-gray-500 mt-1">
                        {!uploadingPhotos &&
                          formData.photos.length < 8 &&
                          "Show all angles and condition • JPG, PNG up to 10MB each"}
                      </p>
                    </div>
                  </div>
                </div>

                {formData.photos.length > 0 && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {formData.photos.map((photo, index) => (
                      <div key={photo.id} className="relative group aspect-square">
                        <img
                          alt={`Equipment photo ${index + 1}`}
                          src={photo.url || "/placeholder.svg"}
                          className="w-full h-full object-cover rounded-lg border-2 border-gray-200"
                          loading="lazy"
                        />

                        {photo.compressed && (
                          <div className="absolute bottom-2 left-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                            <CheckCircle className="h-3 w-3" />
                            Optimized
                          </div>
                        )}

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            removePhoto(photo.id)
                          }}
                          className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
                          aria-label="Remove photo"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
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
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="font-medium">Zero Commission</span>
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all min-w-[200px]"
                disabled={!validation.isValid || submitting}
              >
                {submitting ? (
                  <div className="flex items-center gap-2">
                    <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                    Publishing...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Upload className="h-5 w-5" />
                    Publish Listing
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
