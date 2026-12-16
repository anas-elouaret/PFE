// Mirror of client/src/config/pricing.js for anything the server sends to a
// customer (order confirmation emails, for instance).
//
// false → customer-facing mail quotes no amount; the amount is agreed in the
//         quote that follows the request.
// true  → amounts come back exactly as before.
//
// Internal mail to growstackagency@gmail.com keeps its amounts either way:
// that is the owner's own copy, not something a customer sees.
module.exports = {
  SHOW_PRICES: false,
};
