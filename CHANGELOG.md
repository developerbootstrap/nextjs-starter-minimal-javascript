# Changelog

## [1.0.0] - 2026-12-24

### Changed

- Upgraded to Next.js 16, React 19.3, ESLint 10 and Jest 30.
- Tests run on happy-dom, with a 100% coverage threshold.
- Rewrote the documentation.
- Adopted the developerbootstrap.com brand blue, with dark-mode contrast fixes.
- Updated lint-staged and zustand, and raised the Node floor to 22.22.1.

### Fixed

- Coverage runs no longer crash.
- The bundle analyzer is configured correctly.
- The production Content Security Policy no longer allows `eval`.
- Primary button labels stay readable on hover, hero badges meet WCAG AA contrast, and the page text matches what the kit ships.
