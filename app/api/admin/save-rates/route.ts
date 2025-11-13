import { type NextRequest, NextResponse } from "next/server"

interface Rate {
  coffeeType: string
  minPrice: number
  maxPrice: number
  unit: string
  date: string
  region: string
}

let storedRates: Rate[] = []

export async function POST(request: NextRequest) {
  try {
    const { rates } = await request.json()

    if (!rates || !Array.isArray(rates)) {
      return NextResponse.json({ success: false, error: "Invalid rates format" }, { status: 400 })
    }

    storedRates = rates

    const response = NextResponse.json({
      success: true,
      message: `Saved ${rates.length} rates successfully`,
      savedRates: rates,
    })

    // Set cookie with rates data for the daily rates page to read
    response.cookies.set("coffeeRates", JSON.stringify(rates), {
      httpOnly: false,
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    })

    // Set update time cookie for admin page
    const updateTime = new Date().toISOString()
    response.cookies.set("coffeeRatesUpdated", updateTime, {
      httpOnly: false,
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    })

    return response
  } catch (error) {
    console.error("[v0] Save rates error:", error)
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 })
  }
}

export async function GET() {
  return NextResponse.json({ rates: storedRates })
}
