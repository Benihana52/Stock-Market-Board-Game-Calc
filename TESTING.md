# Testing

Install the locked dependencies with `npm ci`. Run the calculator regression tests once with:

```sh
npm test -- --watchAll=false --runInBand
```

The suite renders the same calculator component as the application entry point. It checks the player portfolio and separate buy calculator, the confirmed and canceled $100 fee, and restoration of the saved wallet after remounting. Jest stubs Bootstrap's collapse module, so verify the action bar in a browser.

## Production build check

Run `npm run build` and serve the resulting `build/` directory from a local HTTP server. Use a fresh browser profile or a separate local origin to keep test saves away from your family-server game.

Before publishing, check the following in the production build:

- Open the calculator and confirm that the portfolio, stock controls, and buy calculator load.
- Open the action bar, apply an action, and confirm that the bar closes.
- Confirm a $100 fee, reload the page, and verify that the wallet still shows the deduction.
- Test a buy, a sale, a dividend, and a brokerage fee against known values from the physical game.