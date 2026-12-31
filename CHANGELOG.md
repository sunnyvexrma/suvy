# Changelog

## Unreleased

Added a web manifest, icons and a service worker for installable and offline use after an initial online visit. Extracted application logic from the HTML and added service-worker tests to CI. Added metadata, focus styles, semantic empty lists, responsive navigation and a mobile screenshot.

Existing local storage remains under the suvy.v1 key. Cache updates may require a reload; backups remain manual.

## 0.2.0 — 2026-12-31

Added validated, numerically stable EMI and SIP helpers with automated tests and a GitHub Actions workflow. Added JSON backup/restore, CSV expense export and a monthly category chart.

Added input bounds, live result announcements, a skip link and reduced-motion support. Added a privacy policy, user guide, disclaimer, issue and pull request templates and roadmap.

Existing browser-local storage remains under the suvy.v1 key. Backups are manual; offline installation is not included.

## 0.1.0 — 2026-12-31

Initial toolkit release: responsive dashboard, budget calculator, expense tracker, EMI and SIP calculators, savings tracker, study planner and Pomodoro timer.

Added light/dark mode and browser-local persistence, documentation, contribution and security guidance, and the MIT License.
