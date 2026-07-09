# Progress Tracker

Update this file after every completed feature. Any AI agent reading this should immediately know what is done, what is in progress, and what is next.

---

## Current Status

**Phase:** Phase 5 — Dashboard
**Last completed:** 17 Analytics Charts — DB Migration
**Next:** Polish & Deploy

---

## Progress

### Phase 1 — Foundation

- [x] 01 Homepage
- [x] 02 Auth
- [ ] 03 PostHog Initialization
- [x] 04 Database Schema

### Phase 2 — Profile Page

- [x] 05 Profile Page — Full UI
- [x] 06 Profile Save Logic
- [x] 07 AI Profile Extraction from Resume
- [x] 08 Resume PDF Generation from Profile

### Phase 3 — Find Jobs Page

- [x] 09 Find Jobs Page — Full UI
- [x] 10 Adzuna Job Discovery
- [x] 11 Filter + Sort + Pagination

### Phase 4 — Job Details Page

- [x] 12 Job Details Page — Full UI
- [x] 13 Company Research Agent

### Phase 5 — Dashboard

- [x] 14 Dashboard Page — Full UI
- [x] 15 Stats Bar — Real Data
- [x] 16 Recent Activity — Real Data
- [x] 17 Analytics Charts — PostHog Data

---

## Decisions Made During Build

_Add decisions here as they are made during implementation._

- **Feature 10 (Adzuna Job Discovery):** To avoid Gemini 2.5 Flash free-tier rate limits, AI scoring logic was implemented as a single batched prompt instead of concurrent requests. Adzuna regional default was set to India (`"in"`) and legacy `$` values are sanitized UI-side to render as `₹L`.
- **Feature 11 (Filter + Sort + Pagination):** Implemented client-side filtering and sorting in `JobList.tsx` since `initialJobs` from DB is relatively bounded. Used styled native `<select>` tags for filter and sort controls to ensure accessible and clean UI.
- **Feature 12 (Job Details Page):** Job description is displayed using the raw truncated snippet from Adzuna (with `whitespace-pre-wrap` styling), along with a "View Full Job Description" external link button. Made table rows in `JobList.tsx` clickable for navigation.

---

## Notes

- **Feature 06:** Pre-fill the email field from `user.email` via the auth session instead of mock data. Keep it disabled/non-editable.
