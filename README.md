# BrightCart Refund Desk

Demo app for BrightCart, a fictional online store. The support team uses it to see refund requests and the decision for each one. All data is made up.

Refund policy, checked in this order:

1. Final sale items are rejected.
2. Requests more than 30 days after delivery are rejected.
3. Amounts over $500 need a manager.
4. All other requests are approved.

## Run

```bash
npm start   # http://localhost:8085
npm test
```

No dependencies to install. Refund decisions are made in `policy.js`.
