const express = require("express")
const router = express.Router()
const { CurrentWeather, HourlyForecast, SeasonalRainfall } = require("../models/Weather")

// Get current weather conditions
router.get("/current", async (req, res) => {
  try {
    const { location = "default" } = req.query

    const weatherData = await CurrentWeather.findOne({ location }).sort({ lastUpdated: -1 }).exec()

    if (!weatherData) {
      return res.status(404).json({
        success: false,
        error: "Weather data not found for location",
      })
    }

    res.json({
      success: true,
      data: weatherData,
    })
  } catch (error) {
    console.error("Error fetching current weather:", error)
    res.status(500).json({
      success: false,
      error: "Failed to fetch weather data",
    })
  }
})

// Get hourly forecasts
router.get("/hourly", async (req, res) => {
  try {
    const { location = "default", date } = req.query
    const targetDate = date || new Date().toISOString().split("T")[0]

    const forecasts = await HourlyForecast.find({
      location,
      date: targetDate,
    }).exec()

    // Sort forecasts by time order
    const timeOrder = { "6a": 1, "9a": 2, "12p": 3, "3p": 4, "6p": 5, "9p": 6 }
    const sortedForecasts = forecasts.sort(
      (a, b) => (timeOrder[a.forecastTime] || 7) - (timeOrder[b.forecastTime] || 7),
    )

    res.json({
      success: true,
      data: sortedForecasts.map((f) => ({
        forecast_time: f.forecastTime,
        temperature: f.temperature,
        rainfall_chance: f.rainfallChance,
      })),
    })
  } catch (error) {
    console.error("Error fetching hourly forecasts:", error)
    res.status(500).json({
      success: false,
      error: "Failed to fetch hourly forecasts",
    })
  }
})

// Get seasonal rainfall data
router.get("/seasonal", async (req, res) => {
  try {
    const { location = "default", year } = req.query
    const targetYear = year || new Date().getFullYear()

    const seasonalData = await SeasonalRainfall.find({
      location,
      year: Number.parseInt(targetYear),
    }).exec()

    // Sort by month order
    const monthOrder = {
      Jan: 1,
      Feb: 2,
      Mar: 3,
      Apr: 4,
      May: 5,
      Jun: 6,
      Jul: 7,
      Aug: 8,
      Sep: 9,
      Oct: 10,
      Nov: 11,
      Dec: 12,
    }
    const sortedData = seasonalData.sort((a, b) => monthOrder[a.month] - monthOrder[b.month])

    res.json({
      success: true,
      data: sortedData.map((d) => ({
        month: d.month,
        average_rainfall: d.averageRainfall,
        is_predicted: d.isPredicted,
      })),
    })
  } catch (error) {
    console.error("Error fetching seasonal data:", error)
    res.status(500).json({
      success: false,
      error: "Failed to fetch seasonal rainfall data",
    })
  }
})

module.exports = router
