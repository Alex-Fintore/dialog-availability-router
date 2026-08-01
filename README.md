# Dialog Availability Router

Interactive CRM prototype for routing new conversations by channel, online state, and manager availability.

**Live demo:** https://alex-fintore.github.io/dialog-availability-router/

The demo shows a practical routing rule: each channel has its own eligible managers, and a new conversation goes to the least-recently assigned manager who is currently available. If nobody is eligible, the conversation stays queued.

All people, conversations, dates, and operational values are synthetic.

## Run locally

```bash
npm ci
npm run dev
```

## Verify

```bash
npm test
npm run test:pages
npm run lint
```

Built with React, TypeScript, and Vite. GitHub Actions publishes the static demo to GitHub Pages.
