import { Server } from "socket.io";
import socketAuth from "../middleware/socketAuth.js";
import logger from "../utils/logger.js";

let io = null;

export const initSocket = (httpServer) => {
  io = new Server(httpServer, {
    cors: {
      origin: ["http://127.0.0.1:5173", "http://localhost:5173"],
      credentials: true,
    },
  });

  // Authenticate every socket connection via HttpOnly JWT cookie
  io.use(socketAuth);

  io.on("connection", (socket) => {
    const userLabel = `${socket.user?.name || "User"} (${socket.user?.role || "User"})`;
    logger.info(`Socket connected: ${userLabel} [${socket.id}]`);

    if (socket.user?.role) {
      socket.join(socket.user.role);
    }

    socket.on("disconnect", (reason) => {
      logger.info(`Socket disconnected: ${userLabel} (${reason})`);
    });
  });

  return io;
};

export const getIO = () => io;
