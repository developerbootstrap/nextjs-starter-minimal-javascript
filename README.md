# Next.js 16 Minimal Starter (JavaScript)

A small Next.js 16 starter with the App Router, React 19, Zustand and Jest, written in plain
JavaScript.

## Requirements

- Node.js 22 (22.22.1 or later) or 24
- npm 10 or later

## Quick start

```bash
git clone https://github.com/developerbootstrap/nextjs-starter-minimal-javascript.git my-app
cd my-app
npm install
npm run dev
```

Open http://localhost:3000. The build downloads the Inter font from Google Fonts, so it needs network
access.

## What is included

- App Router with a home page, an about page and a 404 page
- Example components, a Zustand counter store and utility functions
- Security response headers in `next.config.js`
- Jest and React Testing Library
- ESLint, Prettier, Husky and lint-staged
- A CI workflow for pull requests

```
app/          Pages, layout and global styles
components/   UI components and icons
stores/       Zustand store example
utils/        Utility functions
__tests__/    Tests
public/       Static files
```

## Props

Document component props with JSDoc. React 19 does not check prop types at runtime; use TypeScript if you
need type checking.

## Configuration

The starter needs no environment variables. Put your own in `.env.local`; see `.env.example`.

## Checks

| Command                  | What it does                        |
| ------------------------ | ----------------------------------- |
| `npm run lint:check`     | ESLint, warnings fail               |
| `npm run format:check`   | Prettier                            |
| `npm test`               | Jest                                |
| `npm run test:coverage`  | Jest with a 100% coverage threshold |
| `npm run security:audit` | Dependency audit                    |
| `npm run build`          | Production build                    |
| `npm run analyze`        | Bundle size report                  |

## Before you deploy

See [DEPLOYMENT.md](./DEPLOYMENT.md). Change the site name, description and URL in `app/layout.jsx`,
and tighten the Content Security Policy, which allows inline scripts.

## Licence

MIT. See [LICENSE](./LICENSE).

---

Made by [Developer Bootstrap](https://developerbootstrap.com).
