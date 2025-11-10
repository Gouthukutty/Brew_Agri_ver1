"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { PageShell } from "@/components/page-shell"
import { Upload, AlertCircle, CheckCircle2, Loader2, Download } from "lucide-react"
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
          message: "Rates saved successfully!",
        })
        setExtractedRates([])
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

  return (
    <PageShell>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-neutral-900">Admin Dashboard</h1>
          <p className="text-neutral-600 mt-2">Manage coffee rates and upload PDF data</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Upload Section */}
          <Card className="border-neutral-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="h-5 w-5" />
                Upload Rate PDF
              </CardTitle>
              <CardDescription>Upload a PDF file containing coffee rate information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="border-2 border-dashed border-neutral-300 rounded-lg p-8 text-center">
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
                    <Upload className="h-8 w-8 text-neutral-400" />
                    <span className="text-sm font-medium text-neutral-600">
                      {isUploading ? "Uploading..." : "Click to upload or drag and drop"}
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
                <p className="font-medium mb-1">Expected PDF format:</p>
                <ul className="list-disc list-inside space-y-1 text-xs">
                  <li>Coffee type (Arabica, Robusta, etc.)</li>
                  <li>Price range (Min - Max)</li>
                  <li>Date of extraction</li>
                  <li>Region (Karnataka, etc.)</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Quick Links */}
          <Card className="border-neutral-200">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Navigate to other sections</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link href="/daily-rates">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Download className="h-4 w-4 mr-2" />
                  View Daily Rates
                </Button>
              </Link>
              <Link href="/">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Download className="h-4 w-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
              <div className="border-t pt-3 mt-3">
                <p className="text-xs text-neutral-600 mb-2">Admin Info:</p>
                <p className="text-xs bg-neutral-50 p-2 rounded">
                  Upload PDFs with coffee rate information. The system will extract and parse the data automatically.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Extracted Rates Preview */}
        {extractedRates.length > 0 && (
          <Card className="mt-6 border-neutral-200">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Extracted Rates Preview</span>
                <span className="text-sm font-normal text-neutral-600">{extractedRates.length} rate(s) found</span>
              </CardTitle>
              <CardDescription>Review and save the extracted data</CardDescription>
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
                        <td className="py-3 px-2">₹{rate.minPrice}</td>
                        <td className="py-3 px-2">₹{rate.maxPrice}</td>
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
                    Saving...
                  </>
                ) : (
                  "Save All Rates"
                )}
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </PageShell>
  )
}
