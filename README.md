# Matchora

Matchora is an AI-powered job hunting assistant built with Next.js, InsForge, Adzuna, Browserbase, Stagehand, Gemini, and PostHog. It helps users store a profile and resume once, discover relevant jobs, score matches, and research companies before applying.

## Project Structure

- `app/` - App Router pages, layouts, route handlers, and server actions wiring.
- `components/` - Reusable UI components for the homepage, dashboard, jobs, profile, and job details.
- `actions/` - Server actions for profile and job mutations.
- `agent/` - Job discovery, matching, extraction, and company research logic.
- `lib/` - Shared client helpers for InsForge, PostHog, Adzuna, Gemini, and Stagehand.
- `context/` - Project rules, architecture notes, UI tokens, and build tracking.
- `insforge/` - Database schema and storage policy SQL.

## Quick Setup

1. Install dependencies:

```bash
npm install
```

2. Add your environment variables in `.env.local`.
   example:

```
NEXT_PUBLIC_INSFORGE_URL=
NEXT_PUBLIC_INSFORGE_ANON_KEY=

NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN=
NEXT_PUBLIC_POSTHOG_HOST=

GEMINI_API_KEY =

ADZUNA_APP_ID=
ADZUNA_APP_KEY=

BROWSERBASE_API_KEY=
BROWSERBASE_PROJECT_ID=
```

3. Start the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start the development server.
- `npm run build` - Build the app for production.
- `npm run start` - Start the production server.
- `npm run lint` - Run ESLint.

## Notes

- The app uses the Next.js App Router.
- Styling is driven by Tailwind CSS tokens defined in `app/globals.css`.
- Main user flows live in the homepage, login, dashboard, profile, and find-jobs routes.
