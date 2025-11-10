const mongoose = require("mongoose")

const commoditySchema = new mongoose.Schema(
  {
    _id: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
      maxlength: 100,
    },
    currentRate: {
      type: Number,
      required: true,
    },
    changePercentage: {
      type: Number,
      default: 0,
    },
    lastUpdated: {
      type: Date,
      default: Date.now,
    },
    unit: {
      type: String,
      default: "kg",
      maxlength: 10,
    },
    currency: {
      type: String,
      default: "INR",
      maxlength: 10,
    },
  },
  {
    timestamps: true,
  },
)

module.exports = mongoose.model("Commodity", commoditySchema)
