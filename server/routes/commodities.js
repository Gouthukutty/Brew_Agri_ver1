const express = require("express")
const router = express.Router()
const Commodity = require("../models/Commodity")
const PriceHistory = require("../models/PriceHistory")
const AiPrediction = require("../models/AiPrediction")

// Get all current commodity rates
router.get("/", async (req, res) => {
  try {
    const commodities = await Commodity.find({}).sort({ name: 1 })

    res.json({
      success: true,
      data: commodities,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Error fetching commodities:", error)
    res.status(500).json({
      success: false,
      error: "Failed to fetch commodity rates",
    })
  }
})

// Get AI prediction for specific commodity
router.get("/:id/prediction", async (req, res) => {
  try {
    const { id } = req.params

    const commodity = await Commodity.findById(id)

    if (!commodity) {
      return res.status(404).json({
        success: false,
        error: "Commodity not found",
      })
    }

    const prediction = await AiPrediction.findOne({ commodityId: id }).sort({ createdAt: -1 })

    const history = await PriceHistory.find({ commodityId: id }).sort({ date: -1 }).limit(7)

    res.json({
      success: true,
      data: {
        commodity,
        prediction,
        history: history.reverse(), // Show chronological order
      },
    })
  } catch (error) {
    console.error("Error fetching prediction:", error)
    res.status(500).json({
      success: false,
      error: "Failed to fetch prediction",
    })
  }
})

// Get price history for specific commodity
router.get("/:id/history", async (req, res) => {
  try {
    const { id } = req.params
    const { days = 30 } = req.query

    const cutoffDate = new Date()
    cutoffDate.setDate(cutoffDate.getDate() - Number.parseInt(days))

    const history = await PriceHistory.find({
      commodityId: id,
      date: { $gte: cutoffDate },
    }).sort({ date: 1 })

    res.json({
      success: true,
      data: history,
    })
  } catch (error) {
    console.error("Error fetching history:", error)
    res.status(500).json({
      success: false,
      error: "Failed to fetch price history",
    })
  }
})

module.exports = router
