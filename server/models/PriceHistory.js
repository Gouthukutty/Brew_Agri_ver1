const mongoose = require("mongoose")

const priceHistorySchema = new mongoose.Schema(
  {
    commodityId: {
      type: String,
      required: true,
      ref: "Commodity",
    },
    price: {
      type: Number,
      required: true,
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

// Create compound index for unique commodity-date combination
priceHistorySchema.index({ commodityId: 1, date: 1 }, { unique: true })
priceHistorySchema.index({ commodityId: 1, date: -1 })

module.exports = mongoose.model("PriceHistory", priceHistorySchema)
