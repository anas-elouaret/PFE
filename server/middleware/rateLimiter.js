const RateLimit = require("../models/RateLimit");

// Rate limiting that survives serverless.
//
// The previous version counted in a module-level Map. On Vercel every
// invocation can land in a fresh function instance with its own memory, so
// the count restarted constantly and the limit never actually bit — the five
// sign-in attempts a minute and the twenty chat messages a minute were both
// decoration. The count now lives in Mongo, which every one of these routes
// already talks to.
//
// One document per caller, route and window, keyed by the window's start, so
// a new window is a new document and nothing is ever reset in place. A TTL
// index deletes expired documents, which also replaces the setInterval the
// old version left running in every instance.
const rateLimiter = ({ windowMs = 60000, max = 10, message = "Too many requests" } = {}) => {
  return async (req, res, next) => {
    // Behind Vercel the socket address is the proxy's, so the real caller is
    // the first entry of x-forwarded-for. Express's req.ip gives the same
    // when trust proxy is set; this works either way.
    const forwarded = req.headers["x-forwarded-for"];
    const ip =
      (typeof forwarded === "string" && forwarded.split(",")[0].trim()) ||
      req.ip ||
      req.socket?.remoteAddress ||
      "unknown";

    const now = Date.now();
    const windowStart = Math.floor(now / windowMs) * windowMs;
    const key = `${ip}:${req.path}:${windowStart}`;

    try {
      const doc = await RateLimit.findOneAndUpdate(
        { key },
        {
          $inc: { count: 1 },
          $setOnInsert: { expiresAt: new Date(windowStart + windowMs) },
        },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      ).lean();

      if (doc.count > max) {
        const retryAfter = Math.ceil((windowStart + windowMs - now) / 1000);
        res.set("Retry-After", String(retryAfter));
        return res.status(429).json({ message });
      }
    } catch (error) {
      // A database problem must not lock every visitor out of the site. The
      // request goes through, and the failure is logged so it is visible in
      // the runtime logs rather than silently disabling the limit forever.
      console.warn("Rate limiter unavailable, allowing request:", error.message);
    }

    next();
  };
};

module.exports = rateLimiter;
