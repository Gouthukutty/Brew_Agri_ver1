const mongoose = require("mongoose")

const currentWeatherSchema = new mongoose.Schema({
  location: {
    type: String,
    required: true,
    maxlength: 100,
  },
  temperature: {
    type: Number,
    required: true,
  },
  humidity: {
    type: Number,
    min: 0,
    max: 100,
  },
  rainfallChance: {
    type: Number,
    min: 0,
    max: 100,
  },
  lastUpdated: {
    type: Date,
    default: Date.now,
  },
})

const hourlyForecastSchema = new mongoose.Schema(
  {
    location: {
      type: String,
      required: true,
      maxlength: 100,
    },
    forecastTime: {
      type: String,
      required: true,
      maxlength: 10,
    },
    temperature: {
      type: Number,
      required: true,
    },
    rainfallChance: {
      type: Number,
      min: 0,
      max: 100,
    },
    date: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: true,
  },
)

const seasonalRainfallSchema = new mongoose.Schema(
  {
    location: {
      type: String,
      required: true,
      maxlength: 100,
    },
    month: {
      type: String,
      required: true,
      maxlength: 10,
    },
    averageRainfall: {
      type: Number,
      required: true,
    },
    year: {
      type: Number,
      required: true,
    },
    isPredicted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
)

// Create compound indexes
hourlyForecastSchema.index({ location: 1, date: 1, forecastTime: 1 }, { unique: true })
seasonalRainfallSchema.index({ location: 1, month: 1, year: 1 }, { unique: true })

const CurrentWeather = mongoose.model("CurrentWeather", currentWeatherSchema)
const HourlyForecast = mongoose.model("HourlyForecast", hourlyForecastSchema)
const SeasonalRainfall = mongoose.model("SeasonalRainfall", seasonalRainfallSchema)

module.exports = {
  CurrentWeather,
  HourlyForecast,
  SeasonalRainfall,
}
