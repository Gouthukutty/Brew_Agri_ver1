const mongoose = require("mongoose")

const farmingTipSchema = new mongoose.Schema(
  {
    _id: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
      maxlength: 200,
    },
    summary: {
      type: String,
      required: true,
    },
    details: {
      type: String,
      required: true,
    },
    crop: {
      type: String,
      maxlength: 50,
    },
    season: {
      type: String,
      maxlength: 20,
    },
    isAiGenerated: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
)

// Create indexes for better query performance
farmingTipSchema.index({ crop: 1 })
farmingTipSchema.index({ season: 1 })

module.exports = mongoose.model("FarmingTip", farmingTipSchema)
