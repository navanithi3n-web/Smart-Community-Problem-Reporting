import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";
import userRouter from "./route/userRouter.js";
import complaintRouter from "./route/complaintRouter.js";
import aiRouter from "./route/aiRouter.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";
import logger from "./utils/logger.js";

const app = express();

// Security HTTP headers
app.use(helmet());

const allowedOrigins = [
  process.env.CLIENT_URL,
  "http://localhost:5173",
  "http://127.0.0.1:5173",
].filter(Boolean);

// Allow only the frontend origin with credentials for HttpOnly cookies
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);
app.get("/health",(req,res)=>{
    res.status(200).json(
        {
            success:true,
            message:"Backend is running"
        }
    )
})

// Parse JSON request bodies and cookies
app.use(express.json());
app.use(cookieParser());

// Log incoming HTTP requests with Winston
app.use((req, res, next) => {
  logger.info(`${req.method} ${req.originalUrl}`);
  next();
});

// API routes
app.use("/api/users", userRouter);
app.use("/api/complaints", complaintRouter);
app.use("/api/ai", aiRouter);

// 404 and global error handlers
app.use(notFound);
app.use(errorHandler);

export default app;
