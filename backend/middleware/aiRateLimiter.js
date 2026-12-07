// Simple in-memory rate limiter for AI requests (max 10 requests per minute)
const requestCounts = new Map();
const WINDOW_MS = 60 * 1000;
const MAX_REQUESTS = 10;

const aiRateLimiter = (req, res, next) => {
  const key = req.user?.id || req.ip;
  const now = Date.now();
  const entry = requestCounts.get(key);

  if (!entry || now > entry.resetAt) {
    requestCounts.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return next();
  }

  if (entry.count >= MAX_REQUESTS) {
    return res.status(429).json({
      success: false,
      message: "Too many AI requests. Please try again in a minute.",
    });
  }

  entry.count += 1;
  next();
};

export default aiRateLimiter;
