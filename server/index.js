const express = require("express")
const cors = require("cors")
const connectDB = require("./config/database")
require("dotenv").config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())

connectDB()

// Routes
app.use("/api/commodities", require("./routes/commodities"))
app.use("/api/weather", require("./routes/weather"))
app.use("/api/tips", require("./routes/tips"))

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "OK", timestamp: new Date().toISOString() })
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

module.exports = { app }
