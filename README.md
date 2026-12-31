# Suvy – Student Finance & Productivity Toolkit

Suvy is a lightweight, browser-based toolkit for planning student finances and focused study. It uses plain HTML, CSS and JavaScript, with no build step or external dependencies.

[Open Suvy](https://sunnyvexrma.github.io/suvy/) · [Repository](https://github.com/sunnyvexrma/suvy)

## Features

The dashboard summarises your monthly budget, current-month expenses, remaining balance and open study tasks. Set income and fixed costs, record dated expenses by category, and track progress toward a savings goal. Explore fixed-rate loan EMI and SIP projections. Plan study tasks and run a focus timer. Switch between light and dark themes on desktop or mobile.

## Getting started

Open index.html in a modern browser, or serve the repository root with any static web server. There is no installation or account required. GitHub Pages publishes the root of the main branch.

## Data and privacy

Budget, expenses, savings, tasks and theme are stored in localStorage for the current browser and origin. They are not synced or backed up. Clearing site data, using a private window, or changing browsers or devices can remove or isolate entries. The timer and calculator inputs are not persisted. Avoid entering sensitive information on a shared device.

## Calculation assumptions

Amounts are in INR. The budget is income minus fixed costs; the dashboard subtracts expenses dated in the current local calendar month. EMI assumes a fixed annual rate divided by 12 and equal monthly payments; a zero rate divides principal by the number of months. SIP assumes a constant annual rate divided by 12, compounding monthly, with contributions at month-end. A zero rate returns the sum of contributions. Fees, tax, inflation and changing rates are excluded. Results are estimates, not financial advice.

## Development and checks

All application code is in index.html. After a change, open it in a browser and check the forms, zero-rate calculations, adding and deleting entries, task completion, timer controls, theme toggle, reload persistence and a narrow viewport. No automated test suite is included.

## Contributing and security

See [CONTRIBUTING.md](CONTRIBUTING.md) for contribution guidance and [SECURITY.md](SECURITY.md) for reporting security concerns. The project is available under the [MIT License](LICENSE). See [CHANGELOG.md](CHANGELOG.md) for release notes.
