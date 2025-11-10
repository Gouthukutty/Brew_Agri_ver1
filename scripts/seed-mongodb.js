const mongoose = require("mongoose")
const { Commodity, PriceHistory, AiPrediction } = require("../server/models/Commodity")
const { CurrentWeather, HourlyForecast, SeasonalRainfall } = require("../server/models/Weather")
const FarmingTip = require("../server/models/FarmingTip")

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI)
    console.log("Connected to MongoDB")

    // Clear existing data
    await Promise.all([
      Commodity.deleteMany({}),
      PriceHistory.deleteMany({}),
      AiPrediction.deleteMany({}),
      CurrentWeather.deleteMany({}),
      HourlyForecast.deleteMany({}),
      SeasonalRainfall.deleteMany({}),
      FarmingTip.deleteMany({}),
    ])
    console.log("Cleared existing data")

    // Seed Commodities
    const commodities = await Commodity.insertMany([
      {
        name: "Coffee",
        category: "plantation",
        unit: "quintal",
        description: "Premium Arabica coffee beans from Karnataka plantations",
      },
      {
        name: "Arecanut",
        category: "plantation",
        unit: "quintal",
        description: "High-quality arecanut from coastal Karnataka",
      },
      {
        name: "Pepper",
        category: "spice",
        unit: "quintal",
        description: "Black pepper from Western Ghats region",
      },
    ])
    console.log("Seeded commodities")

    // Seed Price History
    const today = new Date()
    const priceHistoryData = []

    commodities.forEach((commodity) => {
      for (let i = 0; i < 30; i++) {
        const date = new Date(today)
        date.setDate(date.getDate() - i)

        const basePrice = commodity.name === "Coffee" ? 8500 : commodity.name === "Arecanut" ? 25000 : 45000

        const variation = (Math.random() - 0.5) * 1000

        priceHistoryData.push({
          commodityId: commodity._id,
          date: date,
          price: Math.round(basePrice + variation),
          marketLocation: "Mangalore",
          volume: Math.floor(Math.random() * 100) + 50,
        })
      }
    })

    await PriceHistory.insertMany(priceHistoryData)
    console.log("Seeded price history")

    // Seed AI Predictions
    const predictions = []
    commodities.forEach((commodity) => {
      predictions.push({
        commodityId: commodity._id,
        predictedPrice: Math.round(priceHistoryData.find((p) => p.commodityId.equals(commodity._id)).price * 1.05),
        confidence: Math.random() * 0.3 + 0.7,
        timeframe: "7_days",
        factors: ["Weather conditions", "Market demand", "Seasonal trends"],
        createdAt: new Date(),
      })
    })

    await AiPrediction.insertMany(predictions)
    console.log("Seeded AI predictions")

    // Seed Weather Data
    await CurrentWeather.create({
      location: "default",
      temperature: 28,
      humidity: 75,
      windSpeed: 12,
      condition: "Partly Cloudy",
      lastUpdated: new Date(),
    })

    const hourlyData = [
      { forecastTime: "6a", temperature: 24, rainfallChance: 10 },
      { forecastTime: "9a", temperature: 27, rainfallChance: 15 },
      { forecastTime: "12p", temperature: 31, rainfallChance: 25 },
      { forecastTime: "3p", temperature: 33, rainfallChance: 40 },
      { forecastTime: "6p", temperature: 29, rainfallChance: 60 },
      { forecastTime: "9p", temperature: 26, rainfallChance: 30 },
    ]

    await HourlyForecast.insertMany(
      hourlyData.map((data) => ({
        ...data,
        location: "default",
        date: today.toISOString().split("T")[0],
      })),
    )

    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    const seasonalData = months.map((month, index) => ({
      location: "default",
      year: today.getFullYear(),
      month: month,
      averageRainfall: Math.floor(Math.random() * 200) + 50,
      isPredicted: index >= today.getMonth(),
    }))

    await SeasonalRainfall.insertMany(seasonalData)
    console.log("Seeded weather data")

    // Seed Farming Tips
    const tips = [
      {
        title: "Optimal Coffee Planting Season",
        summary: "Best practices for coffee plantation during monsoon season",
        details:
          "Plant coffee saplings during the onset of monsoon (June-July) when soil moisture is adequate. Ensure proper spacing of 6-8 feet between plants for optimal growth.",
        crop: "Coffee",
        season: "Monsoon",
        isAiGenerated: false,
      },
      {
        title: "Arecanut Pest Management",
        summary: "Effective strategies to control common arecanut pests",
        details:
          "Regular inspection for red palm weevil and rhinoceros beetle. Use pheromone traps and maintain proper sanitation around the plantation.",
        crop: "Arecanut",
        season: "All Season",
        isAiGenerated: true,
      },
      {
        title: "Pepper Harvesting Techniques",
        summary: "Maximize pepper yield with proper harvesting methods",
        details:
          "Harvest pepper when berries are half-ripe for better quality. Pick every 2-3 days during peak season to ensure uniform drying.",
        crop: "Pepper",
        season: "Winter",
        isAiGenerated: false,
      },
    ]

    await FarmingTip.insertMany(tips)
    console.log("Seeded farming tips")

    console.log("Database seeding completed successfully!")
  } catch (error) {
    console.error("Error seeding database:", error)
  } finally {
    await mongoose.connection.close()
  }
}

// Run if called directly
if (require.main === module) {
  seedDatabase()
}

module.exports = seedDatabase
