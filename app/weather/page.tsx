"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { PageShell } from "@/components/page-shell"
import SectionHeader from "@/components/section-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Line, LineChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts"
import { ChartContainer, ChartTooltipContent, ChartLegend, ChartLegendContent } from "@/components/ui/chart"
import { Cloud, Sun, Wind, Droplets, Eye, Gauge, MapPin, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface WeatherData {
  location: string
  temperature: number
  humidity: number
  windSpeed: number
  visibility: number
  pressure: number
  feelsLike: number
  rainChance: number
  description: string
  sunrise: string
  sunset: string
}

interface HourlyData {
  time: string
  temp: number
  rain: number
}

interface DailyForecast {
  day: string
  high: number
  low: number
  rain: number
  description: string
}

export default function WeatherPage() {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [hourly, setHourly] = useState<HourlyData[]>([])
  const [daily, setDaily] = useState<DailyForecast[]>([])
  const [loading, setLoading] = useState(true)
  const [locationError, setLocationError] = useState<string | null>(null)
  const [searchInput, setSearchInput] = useState("")
  const [searching, setSearching] = useState(false)

  const geocodeLocation = async (locationName: string) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(locationName)}&format=json&limit=1`,
      )
      const data = await response.json()

      if (data.length === 0) {
        setLocationError("Location not found. Please try another search.")
        return null
      }

      return {
        latitude: Number.parseFloat(data[0].lat),
        longitude: Number.parseFloat(data[0].lon),
        name: data[0].display_name.split(",")[0],
      }
    } catch (error) {
      console.error("Geocoding error:", error)
      setLocationError("Could not find location. Please try again.")
      return null
    }
  }

  const handleSearchLocation = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!searchInput.trim()) return

    setSearching(true)
    setLocationError(null)

    const location = await geocodeLocation(searchInput)
    if (location) {
      await fetchWeatherWithCoordinates(location.latitude, location.longitude, location.name)
      setSearchInput("")
    }
    setSearching(false)
  }

  useEffect(() => {
    const fetchWeatherData = async () => {
      try {
        if (!navigator.geolocation) {
          throw new Error("Geolocation not supported")
        }

        navigator.geolocation.getCurrentPosition(
          async (position) => {
            const { latitude, longitude } = position.coords

            try {
              const response = await fetch(
                `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,visibility,pressure_msl,apparent_temperature&hourly=temperature_2m,precipitation_probability&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,weather_code,sunrise,sunset&temperature_unit=celsius&wind_speed_unit=kmh&timezone=auto`,
              )
              const data = await response.json()

              const locationResponse = await fetch(
                `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`,
              )
              const locationData = await locationResponse.json()
              const locationName =
                locationData.address?.city ||
                locationData.address?.town ||
                locationData.address?.county ||
                `${latitude.toFixed(2)}, ${longitude.toFixed(2)}`

              const current = data.current
              const hourlyData = data.hourly
              const dailyData = data.daily

              setWeather({
                location: locationName,
                temperature: Math.round(current.temperature_2m),
                humidity: current.relative_humidity_2m,
                windSpeed: Math.round(current.wind_speed_10m),
                visibility: Math.round(current.visibility / 1000),
                pressure: current.pressure_msl,
                feelsLike: Math.round(current.apparent_temperature),
                rainChance: hourlyData.precipitation_probability[0],
                description: getWeatherDescription(current.weather_code),
                sunrise: dailyData.sunrise[0].split("T")[1],
                sunset: dailyData.sunset[0].split("T")[1],
              })

              const hourlyFormatted = hourlyData.temperature_2m.slice(0, 12).map((temp: number, idx: number) => ({
                time: `${idx}:00`,
                temp: Math.round(temp),
                rain: hourlyData.precipitation_probability[idx],
              }))
              setHourly(hourlyFormatted)

              const dailyFormatted = dailyData.temperature_2m_max.slice(0, 7).map((high: number, idx: number) => ({
                day: getDayName(idx),
                high: Math.round(high),
                low: Math.round(dailyData.temperature_2m_min[idx]),
                rain: Math.round(dailyData.precipitation_sum[idx]),
                description: getWeatherDescription(dailyData.weather_code[idx]),
              }))
              setDaily(dailyFormatted)

              setLoading(false)
            } catch (error) {
              console.error("Error fetching weather data:", error)
              setLocationError("Could not fetch weather data")
              setLoading(false)
            }
          },
          (error) => {
            console.error("Geolocation error:", error)
            setLocationError("Location access denied. Showing default location.")
            fetchWeatherWithCoordinates(12.9716, 77.5946, "Bangalore (Default)")
          },
        )
      } catch (error) {
        console.error("Error:", error)
        setLocationError("Error initializing location")
        setLoading(false)
      }
    }

    fetchWeatherData()
  }, [])

  const fetchWeatherWithCoordinates = async (lat: number, lon: number, locationName: string) => {
    try {
      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,visibility,pressure_msl,apparent_temperature&hourly=temperature_2m,precipitation_probability&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,weather_code,sunrise,sunset&temperature_unit=celsius&wind_speed_unit=kmh&timezone=auto`,
      )
      const data = await response.json()

      const current = data.current
      const hourlyData = data.hourly
      const dailyData = data.daily

      setWeather({
        location: locationName,
        temperature: Math.round(current.temperature_2m),
        humidity: current.relative_humidity_2m,
        windSpeed: Math.round(current.wind_speed_10m),
        visibility: Math.round(current.visibility / 1000),
        pressure: current.pressure_msl,
        feelsLike: Math.round(current.apparent_temperature),
        rainChance: hourlyData.precipitation_probability[0],
        description: getWeatherDescription(current.weather_code),
        sunrise: dailyData.sunrise[0].split("T")[1],
        sunset: dailyData.sunset[0].split("T")[1],
      })

      const hourlyFormatted = hourlyData.temperature_2m.slice(0, 12).map((temp: number, idx: number) => ({
        time: `${idx}:00`,
        temp: Math.round(temp),
        rain: hourlyData.precipitation_probability[idx],
      }))
      setHourly(hourlyFormatted)

      const dailyFormatted = dailyData.temperature_2m_max.slice(0, 7).map((high: number, idx: number) => ({
        day: getDayName(idx),
        high: Math.round(high),
        low: Math.round(dailyData.temperature_2m_min[idx]),
        rain: Math.round(dailyData.precipitation_sum[idx]),
        description: getWeatherDescription(dailyData.weather_code[idx]),
      }))
      setDaily(dailyFormatted)

      setLoading(false)
    } catch (error) {
      console.error("Error fetching weather:", error)
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <PageShell>
        <div className="container mx-auto px-4 py-10 md:py-14 text-center">
          <div className="animate-pulse flex flex-col items-center gap-3">
            <MapPin className="h-6 w-6 animate-pulse" />
            <p>Getting your location and weather data...</p>
          </div>
        </div>
      </PageShell>
    )
  }

  if (!weather) {
    return (
      <PageShell>
        <div className="container mx-auto px-4 py-10 md:py-14 text-center">
          <p className="text-red-600">{locationError || "Failed to load weather data"}</p>
        </div>
      </PageShell>
    )
  }

  return (
    <PageShell>
      <section className="container mx-auto px-4 py-10 md:py-14">
        <SectionHeader
          title="AI Weather Intelligence"
          subtitle="Hyperlocal, real-time weather conditions and 7-day forecast for your plantation"
        />

        <div className="mt-8 mb-8">
          <form onSubmit={handleSearchLocation} className="flex gap-2">
            <Input
              type="text"
              placeholder="Search for a location..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="flex-1 rounded-lg border-[#A67B5B]/30"
            />
            <Button
              type="submit"
              disabled={searching}
              className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-6 flex items-center gap-2"
            >
              <Search className="h-4 w-4" />
              {searching ? "Searching..." : "Search"}
            </Button>
          </form>
          {locationError && <p className="mt-2 text-red-600 text-sm">{locationError}</p>}
        </div>

        <div className="mt-8 relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-400 to-blue-600 p-8 md:p-12 text-white">
          <svg className="absolute inset-0 opacity-10 w-full h-full" viewBox="0 0 400 300" preserveAspectRatio="none">
            <path
              d="M50,150 Q80,100 120,120 Q140,80 180,100 Q200,60 240,90 Q280,70 320,110 Q340,140 320,170 Q300,200 260,190 Q200,220 120,200 Q80,210 50,180 Z"
              fill="white"
            />
            <path
              d="M100,80 Q130,40 170,60 Q180,20 220,50 Q240,30 270,60 Q290,80 270,110 Q240,120 190,110 Q150,130 100,110 Z"
              fill="white"
            />
            <path d="M250,200 Q280,170 320,190 Q340,160 360,190 Q370,220 340,240 Q300,250 250,230 Z" fill="white" />
          </svg>

          <div className="relative z-10">
            <div className="flex items-start justify-between mb-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="h-5 w-5" />
                  <h2 className="text-2xl font-semibold">{weather.location}</h2>
                </div>
                <p className="text-blue-100">{weather.description}</p>
              </div>
              <div className="text-7xl font-bold">{weather.temperature}°</div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <p className="text-blue-100 text-sm">Feels Like</p>
                <p className="text-2xl font-semibold">{weather.feelsLike}°C</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <p className="text-blue-100 text-sm">Humidity</p>
                <p className="text-2xl font-semibold">{weather.humidity}%</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <p className="text-blue-100 text-sm">Wind Speed</p>
                <p className="text-2xl font-semibold">{weather.windSpeed} km/h</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <p className="text-blue-100 text-sm">Rain Chance</p>
                <p className="text-2xl font-semibold">{weather.rainChance}%</p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-4 text-sm">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
                <p className="text-blue-100">Sunrise</p>
                <p className="font-semibold">{weather.sunrise}</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
                <p className="text-blue-100">Visibility</p>
                <p className="font-semibold">{weather.visibility} km</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
                <p className="text-blue-100">Sunset</p>
                <p className="font-semibold">{weather.sunset}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          <StatCard
            icon={<Wind className="h-6 w-6 text-blue-600" />}
            label="Wind Speed"
            value={`${weather.windSpeed} km/h`}
          />
          <StatCard
            icon={<Droplets className="h-6 w-6 text-blue-600" />}
            label="Humidity"
            value={`${weather.humidity}%`}
          />
          <StatCard
            icon={<Eye className="h-6 w-6 text-blue-600" />}
            label="Visibility"
            value={`${weather.visibility} km`}
          />
          <StatCard
            icon={<Gauge className="h-6 w-6 text-blue-600" />}
            label="Pressure"
            value={`${Math.round(weather.pressure)} hPa`}
          />
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card className="rounded-2xl border-[#A67B5B]/30 shadow-lg">
            <CardHeader>
              <CardTitle>24-Hour Temperature & Rain Probability</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <ChartContainer
                config={{
                  temp: { label: "Temp °C", color: "hsl(20, 90%, 45%)" },
                  rain: { label: "Rain %", color: "hsl(210, 70%, 45%)" },
                }}
                className="h-64 w-full"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={hourly}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#EEE" />
                    <XAxis dataKey="time" stroke="#888" />
                    <YAxis yAxisId="left" stroke="#888" />
                    <YAxis yAxisId="right" orientation="right" stroke="#888" />
                    <Tooltip content={<ChartTooltipContent />} />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="temp"
                      stroke="hsl(20, 90%, 45%)"
                      strokeWidth={2}
                      dot={{ fill: "hsl(20, 90%, 45%)" }}
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="rain"
                      stroke="hsl(210, 70%, 45%)"
                      strokeDasharray="4 4"
                      strokeWidth={2}
                    />
                    <ChartLegend content={<ChartLegendContent />} />
                  </LineChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-[#A67B5B]/30 shadow-lg">
            <CardHeader>
              <CardTitle>7-Day Forecast</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="space-y-3">
                {daily.map((day, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-[#F9F5EC]">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-12 font-semibold text-sm text-neutral-600">{day.day}</div>
                      <div className="text-sm text-neutral-600">{day.description}</div>
                    </div>
                    <div className="flex items-center gap-4 text-right">
                      <div className="text-sm">
                        <span className="font-semibold">{day.high}°</span>
                        <span className="text-neutral-600 ml-1">{day.low}°</span>
                      </div>
                      <div className="w-12 text-right text-sm text-blue-600 font-semibold">{day.rain}mm</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-6 border border-green-200">
          <h3 className="text-xl font-semibold text-green-900 mb-4">Plantation Care Tips</h3>
          <div className="grid md:grid-cols-2 gap-4 text-sm text-neutral-700">
            <div className="flex gap-3">
              <Cloud className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-neutral-900">Current Conditions</p>
                <p>
                  {weather.rainChance > 60
                    ? "High chance of rainfall. Delay fertilizer application. Ensure proper drainage."
                    : "Low rainfall expected. Water plants if needed. Monitor soil moisture."}
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <Sun className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-neutral-900">Temperature Alert</p>
                <p>
                  {weather.temperature > 35
                    ? "High temperature. Increase irrigation frequency. Provide shade if necessary."
                    : "Optimal temperature for most crops. Maintain regular care routine."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  )
}

function StatCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: string
}) {
  return (
    <div className="rounded-2xl border border-[#A67B5B]/30 bg-[#F9F5EC] p-4 flex items-center gap-3 shadow-sm">
      <div className="h-12 w-12 rounded-full bg-blue-100 grid place-items-center">{icon}</div>
      <div>
        <div className="text-sm text-neutral-600">{label}</div>
        <div className="text-lg font-semibold">{value}</div>
      </div>
    </div>
  )
}

function getWeatherDescription(code: number): string {
  if (code === 0) return "Clear Sky"
  if (code === 1 || code === 2) return "Mostly Clear"
  if (code === 3) return "Overcast"
  if (code === 45 || code === 48) return "Foggy"
  if (code === 51 || code === 53 || code === 55) return "Light Drizzle"
  if (code === 61 || code === 63 || code === 65) return "Rainy"
  if (code === 71 || code === 73 || code === 75) return "Snowy"
  if (code === 80 || code === 81 || code === 82) return "Rain Showers"
  if (code === 85 || code === 86) return "Snow Showers"
  if (code === 95 || code === 96 || code === 99) return "Thunderstorm"
  return "Cloudy"
}

function getDayName(index: number): string {
  const today = new Date()
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

  if (index === 0) return "Today"
  if (index === 1) return "Tomorrow"

  const futureDate = new Date(today)
  futureDate.setDate(today.getDate() + index)
  return days[futureDate.getDay()]
}
