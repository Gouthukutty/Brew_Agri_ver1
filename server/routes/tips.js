const express = require("express")
const router = express.Router()
const FarmingTip = require("../models/FarmingTip")

// Get all farming tips with optional filtering
router.get("/", async (req, res) => {
  try {
    const { crop, season, limit = 50 } = req.query

    const filter = {}
    if (crop) filter.crop = crop
    if (season) filter.season = season

    const tips = await FarmingTip.find(filter)
      .select("title summary details crop season isAiGenerated createdAt")
      .sort({ createdAt: -1 })
      .limit(Number.parseInt(limit))
      .exec()

    res.json({
      success: true,
      data: tips.map((tip) => ({
        id: tip._id,
        title: tip.title,
        summary: tip.summary,
        details: tip.details,
        crop: tip.crop,
        season: tip.season,
        is_ai_generated: tip.isAiGenerated,
        created_at: tip.createdAt,
      })),
      filters: { crop, season },
      count: tips.length,
    })
  } catch (error) {
    console.error("Error fetching tips:", error)
    res.status(500).json({
      success: false,
      error: "Failed to fetch farming tips",
    })
  }
})

// Get specific tip by ID
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params

    const tip = await FarmingTip.findById(id).exec()

    if (!tip) {
      return res.status(404).json({
        success: false,
        error: "Tip not found",
      })
    }

    res.json({
      success: true,
      data: {
        id: tip._id,
        title: tip.title,
        summary: tip.summary,
        details: tip.details,
        crop: tip.crop,
        season: tip.season,
        is_ai_generated: tip.isAiGenerated,
        created_at: tip.createdAt,
      },
    })
  } catch (error) {
    console.error("Error fetching tip:", error)
    res.status(500).json({
      success: false,
      error: "Failed to fetch tip details",
    })
  }
})

// Get available crops for filtering
router.get("/meta/crops", async (req, res) => {
  try {
    const crops = await FarmingTip.distinct("crop", { crop: { $ne: null } })

    res.json({
      success: true,
      data: crops.sort(),
    })
  } catch (error) {
    console.error("Error fetching crops:", error)
    res.status(500).json({
      success: false,
      error: "Failed to fetch available crops",
    })
  }
})

module.exports = router
