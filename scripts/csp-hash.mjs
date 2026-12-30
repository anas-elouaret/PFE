/**
 * Keeps the CSP hash in `client/vercel.json` in step with the inline JSON-LD
 * in `client/index.html`.
 *
 * The site's Content-Security-Policy is enforced with `script-src 'self'`,
 * which covers no inline script. The structured-data block in index.html is
 * inline by necessity (Google reads it there), so the policy carries a
 * sha256 hash of that exact block instead of opening the policy with
 * 'unsafe-inline'. Edit the JSON-LD and the hash no longer matches, so the
 * browser drops the block and the rich results go quiet without anything
 * looking broken.
 *
 *   node scripts/csp-hash.mjs          prints the hash for each inline block
 *   node scripts/csp-hash.mjs --check  exits 1 if vercel.json is out of date
 *
 * Run the check after any edit to the JSON-LD; paste the printed value into
 * the `script-src` directive in client/vercel.json.
 */
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";

const html = readFileSync(new URL("../client/index.html", import.meta.url), "utf8");
const config = readFileSync(new URL("../client/vercel.json", import.meta.url), "utf8");

const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(
  (m) => m[1],
);

if (blocks.length === 0) {
  console.error("No inline JSON-LD found in client/index.html.");
  process.exit(1);
}

const hashes = blocks.map((body) => `sha256-${createHash("sha256").update(body).digest("base64")}`);

const check = process.argv.includes("--check");
let missing = 0;

for (const hash of hashes) {
  const present = config.includes(hash);
  if (!present) missing += 1;
  console.log(`${present ? "ok     " : "MISSING"}  '${hash}'`);
}

if (check && missing > 0) {
  console.error(
    `\n${missing} hash(es) missing from client/vercel.json. Add them to the script-src directive.`,
  );
  process.exit(1);
}

if (!check) {
  console.log("\nPaste any MISSING value into the script-src directive in client/vercel.json.");
}
