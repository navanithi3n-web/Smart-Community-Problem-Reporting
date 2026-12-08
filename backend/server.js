import "dotenv/config";
import http from "http";
import connectDB from "./config/db.js";
import app from "./app.js";
import { initSocket } from "./config/socket.js";
import logger from "./utils/logger.js";

const PORT = process.env.PORT || 5000;

// Connect to MongoDB and start HTTP + Socket.IO server
const startServer = async () => {
  await connectDB();
  const server = http.createServer(app);
  initSocket(server);

  server.listen(PORT, () => {
    logger.info(`Server running on http://localhost:${PORT}`);
  });
};

startServer();
