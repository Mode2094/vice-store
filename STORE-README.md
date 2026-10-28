# VICE STORE

Arabic RTL storefront inspired by the supplied Vice City reference. React/Vinext on Cloudflare Workers; D1 stores product overrides, store settings and reservation orders. `/admin` manages catalog, order states, customers and CSV export. Browser local storage holds only the cart.

## Current operating mode
This deployment is OWNER-PRIVATE. Platform authentication and owner-only access protect all administration endpoints. Do not make this Site public or add viewers before implementing an explicit administrator allowlist on every administration read/write route. The current owner can exercise both the customer and administrator experiences.

Reservations are unpaid. Checkout never accepts card data and does not create payment transactions, issue game keys, deduct physical stock or send emails. Product `stock` is an availability/quantity ceiling, not a transactional warehouse ledger. Prices, editions, platforms and included content are illustrative and require merchant approval before sale. Status changes do not change payment state.

## Before commercial launch
- Configure a server-side administrator allowlist and customer-only access before changing Site audience.
- Connect a merchant payment provider and verify signed payment webhooks. Never trust browser totals; current reservation totals are already calculated from server catalog.
- Confirm edition/platform availability, license supply, delivery process, support contact, refund/privacy terms and tax treatment.
- Add payment idempotency, webhook event deduplication, inventory/key fulfillment and transactional email when connecting live sales.

## Checks
Run `node node_modules/typescript/bin/tsc --noEmit` and the Sites build helper. Database schema changes are generated with `db:generate`; deployment applies tracked Drizzle migrations. Local database is separate from production.

## Content and assets
Editable content is in the admin settings and product editor. Seed defaults: `lib/catalog.ts`. Generated artwork: `public/vice-hero.png` and `public/vice-city.png`. Reference image retained in `public/reference.png`.
