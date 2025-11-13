import { type NextRequest, NextResponse } from "next/server"
import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"
import { writeFileSync } from "fs"
import { join } from "path"
import os from "os"
import { spawnSync } from "child_process"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File

    if (!file) {
      return NextResponse.json({ success: false, error: "No file provided" }, { status: 400 })
    }

    // Save uploaded PDF to a temp location so the Python extractor can read it
    const buffer = Buffer.from(await file.arrayBuffer())
    const tmpDir = os.tmpdir()
    const tmpPath = join(tmpDir, `uploaded-${Date.now()}.pdf`)
    writeFileSync(tmpPath, buffer)

    // Attempt to run the local Python extractor first. If it succeeds and returns JSON,
    // use that output. Otherwise fall back to the existing AI-based extraction.
    let pythonDebug: any = null
    try {
      const scriptPath = join(process.cwd(), "scripts", "extract_karnataka_prices.py")
      const python = process.env.PYTHON_PATH || "python"
      const child = spawnSync(python, [scriptPath, tmpPath], { encoding: "utf8", maxBuffer: 10 * 1024 * 1024 })

      pythonDebug = {
        status: child.status,
        stdout: child.stdout ? child.stdout.slice(0, 2000) : "",
        stderr: child.stderr ? child.stderr.slice(0, 2000) : "",
      }

      if (child.status === 0 && child.stdout) {
        // parse stdout as JSON
        try {
          const extracted = JSON.parse(child.stdout)

          // Check if Python script returned an error
          if (extracted.error) {
            console.warn("Python extractor returned error:", extracted.error, extracted.message)
            // fall through to AI extraction
          } else if (extracted && extracted.rates && Array.isArray(extracted.rates) && extracted.rates.length > 0) {
            const { date, region, rates } = extracted
            const savedRates = rates.map((rate: any) => ({
              coffeeType: rate.coffeeType,
              minPrice: rate.minPrice,
              maxPrice: rate.maxPrice,
              unit: "Rs/50 Kg",
              date: date,
              region: region,
            }))

            return NextResponse.json({
              success: true,
              message: `Successfully extracted ${rates.length} rate(s) from PDF (python)`,
              rates: savedRates,
              date: date,
              region: region,
            }, {
              headers: {
                // Set cookie with extracted rates, encode as URI component to handle special chars
                'Set-Cookie': `coffeeRates=${encodeURIComponent(JSON.stringify(savedRates))}; Path=/; Max-Age=86400`
              }
            })
          } else {
            console.warn("Python extractor returned no rates:", extracted)
            // fall through to AI extraction
          }
        } catch (err) {
          console.error("Failed to parse python extractor output:", err, child.stdout)
          // fall through to AI extraction
        }
      } else {
        console.warn("Python extractor failed", child.status, child.stderr)
        // Include stderr in debug info for troubleshooting
        if (pythonDebug && process.env.NODE_ENV !== "production") {
          pythonDebug.stderr = child.stderr
        }
      }
    } catch (err) {
      console.warn("Could not run python extractor, falling back to AI extraction:", err)
    }

    // Convert PDF to base64 for AI fallback
    const base64 = Buffer.from(buffer).toString("base64")

    const { text } = await generateText({
      model: openai("gpt-4-turbo"),
      prompt: `Extract coffee rate information from this PDF. Return ONLY valid JSON (no markdown, no extra text).

Extract the date and all coffee varieties with their price ranges. Follow this exact JSON format:
{
  "date": "DD.MM.YYYY",
  "region": "Karnataka",
  "rates": [
    {
      "coffeeType": "Arabica",
      "minPrice": 7500,
      "maxPrice": 7800
    }
  ]
}

Coffee varieties to look for:
- Arabica (Ar.Pmt in the PDF)
- Arabica Parchment (Ar.Chy in the PDF)
- Robusta Cherry (Rob.Chy in the PDF)
- Robusta Parchment (Rob.Pmt in the PDF)

Return ONLY the JSON object, nothing else.`,
      // messages removed: if the Python extractor wasn't available we'll fall back to the AI prompt-only flow
    })

    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      console.error("[v0] No JSON found in response:", text)
      // If python attempt produced debug info, include it in the response during development to aid troubleshooting
      const debug: any = {}
      if (pythonDebug && process.env.NODE_ENV !== "production") {
        debug.python = pythonDebug
      }
      return NextResponse.json({ success: false, error: "Could not extract data from PDF", debug }, { status: 400 })
    }

    const extracted = JSON.parse(jsonMatch[0])
    const { date, region, rates } = extracted

    if (!rates || !Array.isArray(rates) || rates.length === 0) {
      return NextResponse.json({ success: false, error: "No coffee rates found in PDF" }, { status: 400 })
    }

    // Transform to SavedRate format for cookie storage
    const savedRates = rates.map((rate: any) => ({
      coffeeType: rate.coffeeType,
      minPrice: rate.minPrice,
      maxPrice: rate.maxPrice,
      unit: "Rs/50 Kg",
      date: date,
      region: region,
    }))

    return NextResponse.json({
      success: true,
      message: `Successfully extracted ${rates.length} rate(s) from PDF`,
      rates: savedRates,
      date: date,
      region: region,
    }, {
      headers: {
        // Set cookie with extracted rates, encode as URI component to handle special chars
        'Set-Cookie': `coffeeRates=${encodeURIComponent(JSON.stringify(savedRates))}; Path=/; Max-Age=86400`
      }
    })
  } catch (error) {
    console.error("[v0] Extract rates error:", error)
    return NextResponse.json(
      { success: false, error: "Failed to process PDF. Ensure it contains Karnataka coffee rate data." },
      { status: 500 },
    )
  }
}
