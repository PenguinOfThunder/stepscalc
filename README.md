[![Deploy to GitHub Pages](https://github.com/PenguinOfThunder/stepscalc/actions/workflows/static.yml/badge.svg)](https://github.com/PenguinOfThunder/stepscalc/actions/workflows/static.yml)

# Steps Calculator

Set a goal for the month and use this at any time to calculate how many steps you need to take each day to reach your goal by the end of the month.

There is no server-side component. It all runs in your browser.

**This means your data is not shared between computers, and it will be cleared if you clear local state**.

A version is hosted on [GitHub pages](https://penguinofthunder.github.io/stepscalc/).

## Localization

The calculator is localized with i18next.

The English and Norwegian translations were hand-translated by the author, however the German, French, and Spanish was translated by Copilot. Contributions from human translators are welcome.

## Development

This tool is client-side only. There is no server component.

For development, I use Visual Studio Code and [devcontainers](https://containers.dev/).

If you are a developer and want to contribute, see [CONTRIBUTING](./CONTRIBUTING.md) and [CODE OF CONDUCT](/CODE_OF_CONDUCT.md).

### End-to-end tests

Install the Playwright Chromium browser once with `npx playwright install chromium`, then run the browser tests with `npm run test:e2e`. On Linux, use `npx playwright install --with-deps chromium` to install its system dependencies as well. The tests start the Vite development server and run entirely in the browser.

## Security

See [SECURITY](./SECURITY.md).
