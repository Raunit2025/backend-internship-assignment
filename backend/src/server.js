require("dotenv").config();
const app = require("./app");
const pool = require("./config/db");

const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
  try {
    await pool.query("SELECT 1");
    console.log("Server running on port " + PORT);
  } catch (err) {
    console.error("DB connection failed", err);
  }
});