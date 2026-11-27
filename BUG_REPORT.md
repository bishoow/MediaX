# MediaX Staging Bug Report

## BUG-001: Homepage package selection unavailable

- **Severity:** High
- **Module:** Pricing / Homepage
- **Page:** `/`
- **Status:** Observed

### Actual Result

The homepage shows:

> Pricing is temporarily unavailable. Please contact us for a quote.

No package cards or direct package-selection links are rendered on the staging homepage.

### Expected Result

The homepage should expose available package selections consistently with the production and staging pricing routes.

### Impact

Users cannot directly select a package from the homepage.

## BUG-002: Press-release checkout unavailable

- **Severity:** Critical
- **Module:** Press release submission / Checkout
- **Page:** `/submit-press-release`
- **Status:** Observed

### Actual Result

The page shows "Checkout is temporarily unavailable" and no press-release form or payment controls are rendered.

### Expected Result

The user should be able to submit press-release details and proceed to the staging sandbox checkout.

### Impact

The primary release-submission and payment workflow is blocked.
