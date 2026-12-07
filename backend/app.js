import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";
import userRouter from "./route/userRouter.js";
import complaintRouter from "./route/complaintRouter.js";
import aiRouter from "./route/aiRouter.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

const app = express();

// Security HTTP headers
app.use(helmet());

// Allow only the frontend origin with credentials for HttpOnly cookies
app.use(
  cors({
    origin: ["http://127.0.0.1:5173", "http://localhost:5173"],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);

// Parse JSON request bodies and cookies
app.use(express.json());
app.use(cookieParser());

// API routes
app.use("/api/users", userRouter);
app.use("/api/complaints", complaintRouter);
app.use("/api/ai", aiRouter);

// 404 and global error handlers
app.use(notFound);
app.use(errorHandler);

export default app;
