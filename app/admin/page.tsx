"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { PageShell } from "@/components/page-shell"
import { Upload, AlertCircle, CheckCircle2, Loader2, Download, Clock, RefreshCw } from "lucide-react"
import Link from "next/link"

interface ExtractedRate {
  coffeeType: string
  minPrice: number
  maxPrice: number
  unit: string
  date: string
  region: string
}

interface UploadResponse {
  success: boolean
  message: string
  rates?: ExtractedRate[]
  error?: string
}

export default function AdminPage() {
  const [isUploading, setIsUploading] = useState(false)
  const [uploadStatus, setUploadStatus] = useState<{
    type: "success" | "error" | null
    message: string
  }>({ type: null, message: "" })
  const [extractedRates, setExtractedRates] = useState<ExtractedRate[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [lastUpdateTime, setLastUpdateTime] = useState<string | null>(null)
  const [currentRates, setCurrentRates] = useState<ExtractedRate[]>([])

  // Load current rates and last update time on mount
  useEffect(() => {
    loadCurrentRates()
  }, [])

  const loadCurrentRates = () => {
    try {
      const ratesCookie = document.cookie
        .split("; ")
        .find((row) => row.startsWith("coffeeRates="))
        ?.split("=")[1]

      const timeCookie = document.cookie
        .split("; ")
        .find((row) => row.startsWith("coffeeRatesUpdated="))
        ?.split("=")[1]

      if (ratesCookie) {
        const rates = JSON.parse(decodeURIComponent(ratesCookie))
        setCurrentRates(rates)
      }

      if (timeCookie) {
        setLastUpdateTime(decodeURIComponent(timeCookie))
      }
    } catch (error) {
      console.error("Error loading current rates:", error)
    }
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file type
    if (!file.name.endsWith(".pdf")) {
      setUploadStatus({
        type: "error",
        message: "Please upload a PDF file",
      })
      return
    }

    setIsUploading(true)
    setUploadStatus({ type: null, message: "" })

    try {
      const formData = new FormData()
      formData.append("file", file)

      const response = await fetch("/api/admin/extract-rates", {
        method: "POST",
        body: formData,
      })

      const data: UploadResponse = await response.json()

      if (data.success) {
        setUploadStatus({
          type: "success",
          message: data.message,
        })
        if (data.rates) {
          setExtractedRates(data.rates)
        }
      } else {
        setUploadStatus({
          type: "error",
          message: data.error || "Failed to extract rates",
        })
      }
    } catch (error) {
      console.error("Upload error:", error)
      setUploadStatus({
        type: "error",
        message: "Error uploading file. Please try again.",
      })
    } finally {
      setIsUploading(false)
    }
  }

  const handleSaveRates = async () => {
    if (extractedRates.length === 0) {
      setUploadStatus({
        type: "error",
        message: "No rates to save",
      })
      return
    }

    setIsProcessing(true)

    try {
      const response = await fetch("/api/admin/save-rates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rates: extractedRates }),
      })

      const data = await response.json()

      if (data.success) {
        setUploadStatus({
          type: "success",
          message: "✅ Today's rates saved successfully! They will appear on the Daily Rates page.",
        })
        setExtractedRates([])
        // Reload current rates to show the update
        setTimeout(() => {
          loadCurrentRates()
        }, 500)
      } else {
        setUploadStatus({
          type: "error",
          message: data.error || "Failed to save rates",
        })
      }
    } catch (error) {
      console.error("Save error:", error)
      setUploadStatus({
        type: "error",
        message: "Error saving rates",
      })
    } finally {
      setIsProcessing(false)
    }
  }

  const formatUpdateTime = (isoString: string) => {
    const date = new Date(isoString)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
    const diffDays = Math.floor(diffHours / 24)

    if (diffDays > 0) {
      return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`
    } else if (diffHours > 0) {
      return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`
    } else {
      return 'Just now'
    }
  }

  return (
    <PageShell>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-neutral-900">Admin Dashboard</h1>
          <p className="text-neutral-600 mt-2">Upload daily coffee rate PDFs</p>
          
          {/* Last Update Info */}
          {lastUpdateTime && (
            <div className="mt-4 flex items-center gap-2 text-sm">
              <Clock className="h-4 w-4 text-[#2F6D3A]" />
              <span className="text-neutral-600">
                Last updated: <strong>{formatUpdateTime(lastUpdateTime)}</strong>
              </span>
              <span className="text-neutral-400">
                ({new Date(lastUpdateTime).toLocaleDateString()} at {new Date(lastUpdateTime).toLocaleTimeString()})
              </span>
            </div>
          )}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Upload Section */}
          <Card className="border-neutral-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="h-5 w-5" />
                Upload Today's Rate PDF
              </CardTitle>
              <CardDescription>Upload the latest PDF containing coffee rate information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="border-2 border-dashed border-neutral-300 rounded-lg p-8 text-center hover:border-[#2F6D3A] transition-colors">
                <input
                  type="file"
                  accept=".pdf"
                  onChange={handleFileUpload}
                  disabled={isUploading}
                  className="hidden"
                  id="pdf-upload"
                />
                <label htmlFor="pdf-upload" className="cursor-pointer block">
                  <div className="flex flex-col items-center gap-2">
                    {isUploading ? (
                      <Loader2 className="h-8 w-8 text-[#2F6D3A] animate-spin" />
                    ) : (
                      <Upload className="h-8 w-8 text-neutral-400" />
                    )}
                    <span className="text-sm font-medium text-neutral-600">
                      {isUploading ? "Processing PDF..." : "Click to upload or drag and drop"}
                    </span>
                    <span className="text-xs text-neutral-500">PDF files only (Max 10MB)</span>
                  </div>
                </label>
              </div>

              {/* Status Message */}
              {uploadStatus.type && (
                <div
                  className={`flex gap-2 p-3 rounded-lg ${
                    uploadStatus.type === "success"
                      ? "bg-green-50 border border-green-200"
                      : "bg-red-50 border border-red-200"
                  }`}
                >
                  {uploadStatus.type === "success" ? (
                    <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                  )}
                  <p className={uploadStatus.type === "success" ? "text-green-800" : "text-red-800"}>
                    {uploadStatus.message}
                  </p>
                </div>
              )}

              <div className="text-sm text-neutral-600 bg-neutral-50 p-3 rounded-lg">
                <p className="font-medium mb-1">📋 Daily workflow:</p>
                <ol className="list-decimal list-inside space-y-1 text-xs">
                  <li>Upload today's PDF</li>
                  <li>Review extracted rates</li>
                  <li>Click "Save All Rates"</li>
                  <li>Rates automatically appear on Daily Rates page</li>
                </ol>
              </div>
            </CardContent>
          </Card>

          {/* Current Rates & Quick Links */}
          <Card className="border-neutral-200">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Current Active Rates</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={loadCurrentRates}
                  className="h-8 w-8 p-0"
                >
                  <RefreshCw className="h-4 w-4" />
                </Button>
              </CardTitle>
              <CardDescription>
                {currentRates.length > 0 
                  ? `Showing ${currentRates.length} rate(s) currently displayed`
                  : "No rates uploaded yet"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {currentRates.length > 0 ? (
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {currentRates.map((rate, idx) => (
                    <div key={idx} className="text-xs bg-neutral-50 p-2 rounded border border-neutral-200">
                      <div className="font-medium text-neutral-900">{rate.coffeeType}</div>
                      <div className="text-neutral-600">
                        ₹{rate.minPrice.toLocaleString()} - ₹{rate.maxPrice.toLocaleString()} ({rate.unit})
                      </div>
                      <div className="text-neutral-500">Date: {rate.date}</div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-6 text-neutral-500 text-sm">
                  No active rates. Upload a PDF to get started.
                </div>
              )}

              <div className="border-t pt-3 mt-3 space-y-2">
                <Link href="/daily-rates">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Download className="h-4 w-4 mr-2" />
                    View Daily Rates Page
                  </Button>
                </Link>
                <Link href="/">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Download className="h-4 w-4 mr-2" />
                    Back to Home
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Extracted Rates Preview */}
        {extractedRates.length > 0 && (
          <Card className="mt-6 border-neutral-200">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>📊 Extracted Rates Preview</span>
                <span className="text-sm font-normal text-neutral-600">{extractedRates.length} rate(s) found</span>
              </CardTitle>
              <CardDescription>Review the extracted data before saving</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-neutral-200">
                      <th className="text-left py-2 px-2">Coffee Type</th>
                      <th className="text-left py-2 px-2">Min Price</th>
                      <th className="text-left py-2 px-2">Max Price</th>
                      <th className="text-left py-2 px-2">Unit</th>
                      <th className="text-left py-2 px-2">Region</th>
                      <th className="text-left py-2 px-2">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {extractedRates.map((rate, idx) => (
                      <tr key={idx} className="border-b border-neutral-100">
                        <td className="py-3 px-2 font-medium">{rate.coffeeType}</td>
                        <td className="py-3 px-2">₹{rate.minPrice.toLocaleString()}</td>
                        <td className="py-3 px-2">₹{rate.maxPrice.toLocaleString()}</td>
                        <td className="py-3 px-2 text-neutral-600">{rate.unit}</td>
                        <td className="py-3 px-2 text-neutral-600">{rate.region}</td>
                        <td className="py-3 px-2 text-neutral-600">{rate.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <Button
                onClick={handleSaveRates}
                disabled={isProcessing}
                className="w-full bg-[#2F6D3A] hover:bg-[#245030]"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Saving Today's Rates...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-4 w-4 mr-2" />
                    Save All Rates (This will update the Daily Rates page)
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </PageShell>
  )
}