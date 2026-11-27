# MediaX Staging Playwright Coverage

| Module | Coverage | State |
|---|---|---|
| Homepage | Load, heading, navigation, staging pricing notice | Automated |
| Pricing | Five packages, prices, route propagation | Automated |
| Submit release | Temporary unavailable state | Automated |
| Contact | Field visibility, empty required-field validation | Automated |
| Order tracking | Field visibility, empty required-field validation | Automated |
| Checkout | Not executed: staging checkout unavailable | Blocked |
| Real contact submissions | Not executed: would create external communication | Blocked |
| Real payments | Not executed: no live or sandbox credentials | Blocked |

## Latest Execution

- **Project:** Chromium
- **Workers:** 2
- **Passed:** 9
- **Failed:** 0

## Execution

```powershell
npm run test:staging
npm run report
```

Set `STAGING_BASE_URL` to override the staging URL.
