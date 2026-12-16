// Public price display — single switch.
//
// SHOW_PRICES === false  → no amount is shown anywhere on the public site.
//                          Cards, packages, the catalogue, the basket and the
//                          structured data for Google all fall back to
//                          "price on request" instead of a number.
// SHOW_PRICES === true   → every amount comes back exactly as before.
//
// The amounts themselves stay in client/src/data/*ServicesData.js, so turning
// this back on is a one-line change. Do not hide prices by deleting the data.
//
// The admin area (orders, revenue, analytics) is deliberately NOT affected:
// those screens are for the owner, not for visitors.
export const SHOW_PRICES = false;

// Amount formatting, kept here so every surface formats the same way.
export function formatAmount(amount) {
  return new Intl.NumberFormat("fr-FR").format(Math.round(Number(amount) || 0));
}

// What to print where an amount used to be. Falls back to French if the
// translation key is missing for a language.
export function priceOnRequest(t) {
  const label = t ? t("price_on_request") : null;
  return !label || label === "price_on_request" ? "Sur devis" : label;
}
