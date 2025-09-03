const mongoose = require("mongoose");

// Database connection
const connectDb = async () => {
  try {
    const res = await mongoose.connect(
      process.env.MONGODB_URI || "mongodb://localhost:27017/dsa-sheet"
    );
    console.log("✅ Connected to MongoDB");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
  }
};

module.exports = connectDb;
