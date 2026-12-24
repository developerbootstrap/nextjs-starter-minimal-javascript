# Deployment

## Any Node.js server

Requires Node.js 22 (22.22.1 or later) or 24.

```bash
npm ci
npm run build
npm start
```

The app listens on port 3000. Put it behind HTTPS.

## Vercel

Import the repository in Vercel. The default Next.js settings work.

## Before going live

- Set your environment variables (see `.env.example`).
- Change the site metadata in `app/layout.jsx`.
- Review the security headers in `next.config.js`.
