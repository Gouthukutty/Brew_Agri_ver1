const mongoose = require("mongoose")

const aiPredictionSchema = new mongoose.Schema(
  {
    commodityId: {
      type: String,
      required: true,
      ref: "Commodity",
    },
    forecastPrice: {
      type: Number,
      required: true,
    },
    forecastDate: {
      type: Date,
      required: true,
    },
    confidencePercentage: {
      type: Number,
      min: 0,
      max: 100,
    },
    trend: {
      type: String,
      enum: ["Upward", "Downward", "Stable"],
    },
  },
  {
    timestamps: true,
  },
)

aiPredictionSchema.index({ commodityId: 1, createdAt: -1 })

module.exports = mongoose.model("AiPrediction", aiPredictionSchema)
