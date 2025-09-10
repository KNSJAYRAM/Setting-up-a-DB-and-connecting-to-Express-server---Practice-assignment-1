const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ Connected to MongoDB");
  })
  .catch((error) => {
    console.error("❌ Error connecting to MongoDB:", error.message);
  });

app.get("/", (req, res) => {
  res.send("Inventory Tracker API is running 🚀");
});

app.listen(PORT, () => {
  console.log(✅ Server running on http://localhost:${PORT});
});
