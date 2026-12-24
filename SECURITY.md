# Security Policy

## Reporting a vulnerability

Do not open a public issue. Email **security@developerbootstrap.com** with:

- a description of the problem and its impact
- steps to reproduce it
- a suggested fix, if you have one

## Supported versions

Fixes are made on the latest version of this starter. Projects you have already created from it are
yours to update.

## Keeping your project safe

- Run `npm audit` regularly and update dependencies.
- Never commit secrets; keep them in environment variables.
- Tighten the Content Security Policy in `next.config.js` before you deploy. It allows inline
  scripts.
- Validate all user input on the server.
