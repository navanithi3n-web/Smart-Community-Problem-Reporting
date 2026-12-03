import express from "express";
import helmet from "helmet";
import cors from "cors";
import userRouter from "./route/userRouter.js";
import complaintRouter from "./route/complaintRouter.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

const app = express();

// Security HTTP headers
app.use(helmet());

// Allow only the frontend origin (supports both 127.0.0.1 and localhost)
app.use(
  cors({
    origin: ["http://127.0.0.1:5173", "http://localhost:5173"],
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);

// Parse JSON request bodies
app.use(express.json());

// API routes
app.use("/api/users", userRouter);
app.use("/api/complaints", complaintRouter);

// 404 and global error handlers
app.use(notFound);
app.use(errorHandler);

export default app;
