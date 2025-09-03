const express = require("express");
const cors = require("cors");
const connectDb = require("./config/db");
const dotenv = require("dotenv");
const authRoutes = require("./routes/auth");
const sheetRoutes = require("./routes/sheet");
const progressRoutes = require("./routes/progress");

const app = express();
// Load environment variables
dotenv.config();

// Middleware
app.use(cors());
app.use(express.json());

// Import routes

//DB connection
connectDb();

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/sheet", sheetRoutes);
app.use("/api/progress", progressRoutes);

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "Server is running!",
    timestamp: new Date().toISOString(),
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong!" });
});

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
