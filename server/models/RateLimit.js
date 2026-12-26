const mongoose = require("mongoose");

// One document per caller per route per window.
//
// The counter has to live outside the function instance: on Vercel each
// serverless invocation can run in a fresh instance with its own memory, so
// a Map-based counter resets whenever a new instance picks up the request
// and the limit never bites. Mongo is already a dependency of every route
// that needs limiting, so it costs no new service.
const rateLimitSchema = new mongoose.Schema({
  // `${ip}:${path}:${windowStart}` — the window is part of the key, so a new
  // window is a new document and no document is ever reset in place.
  key: { type: String, required: true, unique: true },
  count: { type: Number, default: 0 },
  // Mongo deletes the document once this time passes, so nothing accumulates
  // and no cleanup timer is needed.
  expiresAt: { type: Date, required: true },
});

rateLimitSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

module.exports = mongoose.models.RateLimit || mongoose.model("RateLimit", rateLimitSchema);
