require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");

const app = express();

// JSON middleware
app.use(express.json());

// connect database
connectDB();

// health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "LifeBox ERP backend running"
  });
});

// port
const PORT = process.env.PORT || 5000;

const authRoutes = require("./routes/authRoutes");

app.use("/api/auth", authRoutes);
app.listen(PORT, () => {
  console.log("Server started on port", PORT);
});

