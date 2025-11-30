const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/tickers", async (req, res) => {
  try {
    const response = await axios.get("https://api.coinlore.net/api/tickers");
    res.json(response.data); // Balikin JSON ke frontend
  } catch (error) {
    console.error("Error:", error.message);
    res.status(500).json({ error: "Failed to fetch data" });
  }
});

app.listen(3000, () => {
  console.log("Backend running at http://localhost:3000");
});
