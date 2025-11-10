"use client"

import type React from "react"
import { addListing } from "@/lib/listings"
import { fileToDataURL, getDefaultImageForType } from "@/lib/image"
import { useRouter } from "next/navigation"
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
  Clock,
  ArrowRight,
  Camera,
  ArrowLeft,
  Wheat,
} from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"

type Photo = { id: string; url: string; file: File; compressed?: boolean }

type FormData = {
  commodity: string
  variety: string
  quantity: number | ""
  price: number | ""
  location: string
  availableDate: string
  contactPref: string
  contactValue: string
  notes: string
  photos: Photo[]
}

// Custom hook for form management
function useSellForm() {
  const { toast } = useToast()
  const [formData, setFormData] = useState<FormData>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("brew-agri-sell-agri-draft")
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

  useEffect(() => {
    const interval = setInterval(() => {
      if (typeof window !== "undefined" && hasContent(formData)) {
        setAutoSaving(true)
        localStorage.setItem("brew-agri-sell-agri-draft", JSON.stringify({ ...formData, photos: [] }))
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

    if (!formData.commodity) errors.commodity = "Please select a commodity"
    if (!formData.quantity || formData.quantity <= 0) errors.quantity = "Quantity must be greater than 0"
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
    async (e: React.FormEvent, router: any) => {
      e.preventDefault()
      if (!validation.isValid) return

      setSubmitting(true)
      try {
        await new Promise((r) => setTimeout(r, 600))

        // Build listing
        let image = getDefaultImageForType("agri-products")
        if (formData.photos.length > 0) {
          try {
            image = await fileToDataURL(formData.photos[0].file)
          } catch {}
        }
        const title = `${formData.commodity}${formData.variety ? ` • ${formData.variety}` : ""}`
        const priceDisplay = `${formData.price}/kg`

        addListing({
          type: "agri-products",
          title,
          priceDisplay,
          priceValue: typeof formData.price === "number" ? formData.price : undefined,
          location: formData.location,
          image,
          contactPref: (formData.contactPref as "Phone" | "WhatsApp" | "Email") || "Phone",
          contactValue: formData.contactValue,
          meta: {
            availableDate: formData.availableDate || "",
            quantityKg: typeof formData.quantity === "number" ? formData.quantity : "",
            notes: formData.notes || "",
          },
        })

        toast({
          title: "✅ Listing Published",
          description: "Your agricultural product is now visible in the Buy section.",
        })

        setFormData(getInitialFormData())
        localStorage.removeItem("brew-agri-sell-agri-draft")

        // Redirect to Buy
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
    [formData, validation.isValid, toast],
  )

  const clearDraft = useCallback(() => {
    setFormData(getInitialFormData())
    localStorage.removeItem("brew-agri-sell-agri-draft")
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
    commodity: "",
    variety: "",
    quantity: "",
    price: "",
    location: "",
    availableDate: "",
    contactPref: "Phone",
    contactValue: "",
    notes: "",
    photos: [],
  }
}

function hasContent(data: FormData): boolean {
  return !!(
    data.commodity ||
    data.variety ||
    data.quantity ||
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

export default function AgriProductsPage() {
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
          <span className="text-[#2F6D3A] font-medium">Agricultural Products</span>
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
  const router = useRouter()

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

  const onSubmitForm = (e: React.FormEvent) => submit(e, router)

  return (
    <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
      <CardHeader className="border-b bg-gradient-to-r from-green-50 to-emerald-50">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-2xl font-bold text-gray-900 flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-[#2F6D3A] flex items-center justify-center">
                <Wheat className="h-5 w-5 text-white" />
              </div>
              List Your Agricultural Products
            </CardTitle>
            <CardDescription className="text-gray-600 mt-2">
              Fill in the details below to connect with potential buyers for your farm produce
            </CardDescription>
          </div>

          <div className="flex items-center gap-3">
            {autoSaving && (
              <div className="flex items-center gap-2 text-sm text-[#2F6D3A] bg-green-50 px-3 py-1 rounded-full">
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
        <form className="space-y-8" onSubmit={onSubmitForm}>
          {/* Product Information */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-8 w-8 rounded-lg bg-[#2F6D3A]/10 flex items-center justify-center">
                <span className="text-[#2F6D3A] font-bold text-sm">1</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Product Information</h3>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <FormField label="Agricultural Product" error={validation.errors.commodity} required>
                <Select value={formData.commodity} onValueChange={(value) => updateField("commodity", value)}>
                  <SelectTrigger className={cn("h-12", validation.errors.commodity && "border-red-500")}>
                    <SelectValue placeholder="Select your product" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Coffee">☕ Coffee</SelectItem>
                    <SelectItem value="Arecanut">🥥 Arecanut</SelectItem>
                    <SelectItem value="Pepper">🌶️ Black Pepper</SelectItem>
                    <SelectItem value="Cardamom">🫚 Cardamom</SelectItem>
                    <SelectItem value="Rice">🌾 Rice</SelectItem>
                    <SelectItem value="Wheat">🌾 Wheat</SelectItem>
                    <SelectItem value="Coconut">🥥 Coconut</SelectItem>
                    <SelectItem value="Turmeric">🟡 Turmeric</SelectItem>
                    <SelectItem value="Ginger">🫚 Ginger</SelectItem>
                    <SelectItem value="Onion">🧅 Onion</SelectItem>
                    <SelectItem value="Potato">🥔 Potato</SelectItem>
                    <SelectItem value="Tomato">🍅 Tomato</SelectItem>
                    <SelectItem value="Other">📦 Other</SelectItem>
                  </SelectContent>
                </Select>
              </FormField>

              <FormField label="Grade / Variety" optional>
                <Input
                  className="h-12"
                  placeholder="e.g., Arabica AA, Basmati, Organic"
                  value={formData.variety}
                  onChange={(e) => updateField("variety", e.target.value)}
                />
              </FormField>

              <FormField label="Available Quantity" error={validation.errors.quantity} required>
                <div className="relative">
                  <Input
                    className={cn("h-12 pr-12", validation.errors.quantity && "border-red-500")}
                    inputMode="numeric"
                    type="number"
                    min={0}
                    placeholder="Enter quantity"
                    value={formData.quantity}
                    onChange={(e) => updateField("quantity", e.target.value === "" ? "" : Number(e.target.value))}
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">kg</span>
                </div>
              </FormField>

              <FormField label="Asking Price" error={validation.errors.price} required>
                <div className="relative">
                  <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
                  <Input
                    className={cn("h-12 pl-12 pr-16", validation.errors.price && "border-red-500")}
                    inputMode="decimal"
                    type="number"
                    min={0}
                    step="0.01"
                    placeholder="Enter price"
                    value={formData.price}
                    onChange={(e) => updateField("price", e.target.value === "" ? "" : Number(e.target.value))}
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">per kg</span>
                </div>
              </FormField>
            </div>
          </div>

          {/* Location & Availability */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-8 w-8 rounded-lg bg-[#2F6D3A]/10 flex items-center justify-center">
                <span className="text-[#2F6D3A] font-bold text-sm">2</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Location & Availability</h3>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <FormField label="Farm Location" error={validation.errors.location} required>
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

              <FormField label="Available From" optional>
                <div className="relative">
                  <Clock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
                  <Input
                    className="h-12 pl-12"
                    type="date"
                    value={formData.availableDate}
                    onChange={(e) => updateField("availableDate", e.target.value)}
                  />
                </div>
              </FormField>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-8 w-8 rounded-lg bg-[#2F6D3A]/10 flex items-center justify-center">
                <span className="text-[#2F6D3A] font-bold text-sm">3</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Contact Information</h3>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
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
              <div className="h-8 w-8 rounded-lg bg-[#2F6D3A]/10 flex items-center justify-center">
                <span className="text-[#2F6D3A] font-bold text-sm">4</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Additional Details</h3>
            </div>

            <FormField label="Product Description" optional>
              <Textarea
                className="min-h-[120px] resize-none"
                placeholder="Describe your product quality, harvest details, moisture content, organic certification, packaging, pickup arrangements, or any special notes for buyers..."
                value={formData.notes}
                onChange={(e) => updateField("notes", e.target.value)}
              />
            </FormField>

            <FormField label={`Product Photos (${formData.photos.length}/8)`} optional>
              <div className="space-y-4">
                <div
                  className="relative border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-[#2F6D3A] hover:bg-gray-50/50 transition-all cursor-pointer group"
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
                    <div className="h-16 w-16 rounded-full bg-[#2F6D3A]/10 flex items-center justify-center group-hover:bg-[#2F6D3A]/20 transition-colors">
                      {uploadingPhotos ? (
                        <div className="animate-spin h-8 w-8 border-2 border-[#2F6D3A] border-t-transparent rounded-full" />
                      ) : (
                        <Camera className="h-8 w-8 text-[#2F6D3A]" />
                      )}
                    </div>

                    <div>
                      <p className="text-lg font-medium text-gray-900">
                        {uploadingPhotos
                          ? "Processing images..."
                          : formData.photos.length >= 8
                            ? "Maximum 8 photos reached"
                            : "Upload Product Photos"}
                      </p>
                      <p className="text-sm text-gray-500 mt-1">
                        {!uploadingPhotos &&
                          formData.photos.length < 8 &&
                          "Show your product quality • JPG, PNG up to 10MB each"}
                      </p>
                    </div>
                  </div>
                </div>

                {formData.photos.length > 0 && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {formData.photos.map((photo, index) => (
                      <div key={photo.id} className="relative group aspect-square">
                        <img
                          alt={`Product photo ${index + 1}`}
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
                className="bg-gradient-to-r from-[#2F6D3A] to-[#25582f] hover:from-[#25582f] hover:to-[#1e4a26] text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all min-w-[200px]"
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
