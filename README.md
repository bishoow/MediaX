# MediaX Playwright Staging Tests

TypeScript Playwright tests for MediaX staging.

## Setup

```powershell
npm install
npx playwright install
```

## Run

```powershell
npm run test:staging
npx playwright test --workers=2
npm run report
```

Set an alternate staging URL if needed:

```powershell
$env:STAGING_BASE_URL = "https://staging.mediax.agency"
npm run test:staging
```

## Coverage

- Homepage load and navigation
- Pricing packages and route propagation
- Temporary submit/checkout unavailable state
- Contact form fields and required-field validation
- Order lookup fields and required-field validation

The suite does not create real contact requests, place orders, upload customer files, or initiate payments.
