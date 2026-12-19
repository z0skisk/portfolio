# Portfolio

This is my source portfolio.
(Viet Khoa, also name as zoskisk).

## Key Features

- **SSR & API Routes**: Built with Astro + Vercel for fast server-side rendering.
- **Advanced Security**: 
  - **Cloudflare Turnstile**: Modern, non-intrusive CAPTCHA to prevent bot spam.
  - **Honeypot Protection**: Secondary bot trap to silently ignore automated submissions.
  - **CSRF Protection**: Domain-specific origin checking for API security.
- **Smart Contact System**: 
  - **Resend Integration**: High-deliverability email service for contact notifications.
  - **Auto-Reply**: Automated, time-aware confirmation emails to clients (Good morning/afternoon/evening).
  - **Thank-You Flow**: Dedicated success page with automated redirection.
- **Responsive UI**: 
  - **Dual-mode Navigation**: Custom bottom navigation bar optimized for mobile with a 2-row layout.
  - **Terminal Overlay**: Interactive mini terminal for a tech focused UX.
  - **Theme Toggle**: Dark/Light mode support.

## How to Run

### Development with hot reload vite.

```bash
npm install
npm run dev
```

Server will start at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

Output will be in `dist/` directory and test preview before I push on Github and deploy by Vercel.

### Preview Production Build

```bash
npm run preview
```

### Development hot reload with Docker

```bash
docker compose up
```

Server will start at `http://localhost:8000`

--- 
### **Live:** [zoskisk](https://zoskisk.vercel.app)
