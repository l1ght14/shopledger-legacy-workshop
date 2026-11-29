# ShopLedger contributor guide

## Stack

- Node.js application using Express 4 and `body-parser`.
- Static browser UI written in plain HTML, CSS, and browser JavaScript.
- File-backed persistence: all application records are stored in `data/db.json`.
- No test framework is configured. The current `npm test` script exits with an error.

## Module map

- `server.js` configures Express, serves `public/`, mounts API routes, and renders invoices.
- `routes/` contains HTTP handlers for products, orders, customers, and reports.
- `lib/` contains inventory, order, pricing, tax, coupon, ledger, invoice, date, report, and JSON-store logic.
- `public/` contains the single-page POS/dashboard UI and its styling.
- `data/db.json` is the application's product, order, customer, settlement, and audit-log store.
- `config.js` contains shop settings, tax slabs, inventory settings, coupons, and the export key.

## Commands

- `npm start` starts the application with `node server.js`.
- `npm test` runs the currently configured placeholder test command, which exits with an error.

## Change rules

1. Write characterization tests before changing existing behaviour.
2. Change only the module the ticket is about.
3. Tests must never read, modify, replace, or delete `data/db.json`.
4. Do not add dependencies.
