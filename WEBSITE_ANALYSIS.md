# MediaX Staging Website Analysis

- **Staging URL:** https://staging.mediax.agency/
- **Environment status:** HTTP 200 and application loaded
- **Technology:** Next.js, nginx
- **Browser coverage:** Chromium desktop and mobile viewports

## Verified Routes

| Route | Purpose | Current State |
|---|---|---|
| `/` | Homepage | Accessible |
| `/pricing` | Package pricing | Accessible |
| `/submit-press-release` | Press release submission and checkout | Checkout temporarily unavailable |
| `/contact` | Contact details and project brief form | Accessible |
| `/orders/track-status` | Order lookup | Accessible |

## Staging Differences

- Homepage package cards are replaced by: "Pricing is temporarily unavailable."
- The pricing route still exposes five packages and package-selection links.
- Package links lead to `/submit-press-release?package=...`.
- The submit-release route displays "Checkout is temporarily unavailable" and no form fields.
- Contact and order-tracking pages remain available.

## Interactive Elements

### Homepage

- Menu button
- Submit PR link
- How it works link
- Contact link
- Service accordion buttons
- FAQ accordion buttons
- Media outlet link
- Footer links

### Pricing

- Five package links
- Package cards
- Outlet expansion buttons
- Package comparison table
- FAQ accordions
- Submit and custom quote links

### Submit release

- Temporary unavailable status
- Contact-us link
- No submit form fields are currently available

### Contact

- Copy email button
- Telegram link
- Calendly link
- Full name
- Email address
- Telegram ID
- Project
- How can we help
- Send message

### Order tracking

- Order ID
- Email address
- Track order

## Validation Observed

- Contact empty submission focuses Full name.
- Order tracking empty submission focuses Order ID.
- Submit-release route does not expose a form or payment fields because checkout is unavailable.

## Automation Blockers

- Real payment and order submission should not be attempted.
- Contact submission is a real communication workflow; this suite validates structure and native required-field behavior only.
- Checkout behavior cannot be tested until staging restores it.
