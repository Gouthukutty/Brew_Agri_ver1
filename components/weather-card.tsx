import { Cloud, CloudRain, Sun } from "lucide-react"

interface WeatherCardProps {
  day: string
  high: number
  low: number
  description: string
  rainChance: number
}

export function WeatherCard({ day, high, low, description, rainChance }: WeatherCardProps) {
  const getWeatherIcon = (desc: string) => {
    if (desc.includes("Rain")) return <CloudRain className="h-6 w-6 text-blue-500" />
    if (desc.includes("Cloud")) return <Cloud className="h-6 w-6 text-gray-500" />
    return <Sun className="h-6 w-6 text-yellow-500" />
  }

  return (
    <div className="rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 p-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        {getWeatherIcon(description)}
        <div>
          <p className="font-semibold">{day}</p>
          <p className="text-sm text-neutral-600">{description}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="font-semibold">
          {high}° / {low}°
        </p>
        <p className="text-sm text-blue-600">{rainChance}% rain</p>
      </div>
    </div>
  )
}
