import dns from "node:dns";
import mongoose from "mongoose";

// Use public DNS servers to avoid querySrv ETIMEOUT on local Wi-Fi/ISP routers
dns.setServers(["8.8.8.8", "1.1.1.1"]);

// Connect to MongoDB using MONGO_URI from .env
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

export default connectDB;
