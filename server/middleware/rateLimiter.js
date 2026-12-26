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
// Which address identifies the caller.
//
// x-forwarded-for cannot be trusted from the front: a caller sends their own
// X-Forwarded-For and Vercel appends the real address after it, so reading
// the first entry lets anyone pick their own bucket and walk around the
// limit with a new value each request. Vercel sets x-real-ip itself and a
// client cannot overwrite it, so that comes first; the last entry of
// x-forwarded-for is the next best, being the one the closest proxy added.
function callerIp(req) {
  const realIp = req.headers["x-real-ip"];
  if (typeof realIp === "string" && realIp.trim()) return realIp.trim();

  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.trim()) {
    const parts = forwarded.split(",").map((p) => p.trim()).filter(Boolean);
    if (parts.length) return parts[parts.length - 1];
  }

  return req.ip || req.socket?.remoteAddress || "unknown";
}

const rateLimiter = ({ windowMs = 60000, max = 10, message = "Too many requests" } = {}) => {
  return async (req, res, next) => {
    const ip = callerIp(req);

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

      // Standard headers, and the only way to see from outside that the
      // counter is actually shared between invocations: if Remaining falls
      // across requests, the window is being counted in one place.
      res.set("X-RateLimit-Limit", String(max));
      res.set("X-RateLimit-Remaining", String(Math.max(0, max - doc.count)));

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
