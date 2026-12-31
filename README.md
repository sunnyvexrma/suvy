# Suvy – Student Finance & Productivity Toolkit

Suvy is a lightweight, browser-based toolkit for planning student finances and focused study. It uses plain HTML, CSS and JavaScript, with no build step or external dependencies.

[Open Suvy](https://sunnyvexrma.github.io/suvy/) · [Repository](https://github.com/sunnyvexrma/suvy)

![Suvy dashboard in dark mode](suvy-dashboard.png)

![Suvy dashboard on a mobile viewport](suvy-mobile.png)

## Features

The dashboard summarises your monthly budget, current-month expenses, remaining balance and open study tasks. Set income and fixed costs, record dated expenses by category, and track progress toward a savings goal. Explore fixed-rate loan EMI and SIP projections. Plan study tasks and run a focus timer. Switch between light and dark themes on desktop or mobile.

## Getting started

Open index.html in a modern browser, or serve the repository root with any static web server. There is no installation or account required. GitHub Pages publishes the root of the main branch.

## Install and offline

On HTTPS or localhost, a supporting browser may offer Install in its menu or address bar. Visit once online so the app shell can be cached before going offline. Updates require a connection and may require a reload. Install prompts vary by browser. The cache is not a backup for local data and can be evicted. A file:// page cannot register the service worker.

## Data and privacy

Budget, expenses, savings, tasks and theme are stored in localStorage for this browser and origin, not automatically synced or backed up. Export a JSON backup and keep it private; restoring replaces current entries. CSV exports expenses only. Clearing site data or using another browser can remove or isolate entries. Timer and calculator inputs are not persisted. Avoid entering sensitive information on a shared device. See [Privacy](PRIVACY.md) and the [User guide](USER_GUIDE.md).

## Calculation assumptions

Amounts are in INR. The budget is income minus fixed costs; the dashboard subtracts expenses dated in the current local calendar month. EMI assumes a fixed annual rate divided by 12 and equal monthly payments; a zero rate divides principal by the number of months. SIP assumes a constant annual rate divided by 12, compounding monthly, with contributions at month-end. A zero rate returns the sum of contributions. Fees, tax, inflation and changing rates are excluded. Results are estimates, not financial advice.

## Development and checks

The markup and styles live in index.html; app.js handles the core UI and local state. finance.js contains calculator and backup helpers; enhancements.js adds validation and data tools. With Node.js installed, run node --test finance.test.js sw.test.js. GitHub Actions runs this suite on pushes and pull requests. Also manually check forms, persistence, timer controls, keyboard access and narrow viewports after changes.

## Contributing and security

See [CONTRIBUTING.md](CONTRIBUTING.md) for contribution guidance and [SECURITY.md](SECURITY.md) for reporting security concerns. The project is available under the [MIT License](LICENSE). See [CHANGELOG.md](CHANGELOG.md) for release notes.
See the [roadmap](ROADMAP.md) for possible future work.
