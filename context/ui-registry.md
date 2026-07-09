# UI Registry

Living document. Updated after every component is built. Read this before building any new component — match existing patterns exactly before inventing new ones.

---

## How to Use

Before building any component:

1. Check if a similar component already exists here
2. If yes — match its exact classes
3. If no — build it following ui-rules.md and ui-tokens.md, then add it here

After building any component — update this file with the component name, file path, and exact classes used.

---

## Components

### Navbar

- **File:** `components/layout/Navbar.tsx`
- **Type:** async Server Component
- **Container:** `bg-surface border-b border-border`, height `h-16`, max-width `max-w-[1440px]`, padding `px-6`
- **Nav links:** `text-sm font-medium text-text-dark hover:text-accent transition-colors`
- **CTA button:** `bg-overlay text-white rounded-md px-4 py-2 text-sm font-medium hover:bg-overlay-dark transition-colors` (conditionally rendered as an anchor link or form submit button depending on session)
- **Logo:** Next/Image, `/mainIcon.jpg`, 120×32

---

### Hero

- **File:** `components/homepage/Hero.tsx`
- **Type:** Server Component
- **Container:** `bg-overlay`, padding `py-20`, text centered
- **Heading:** `text-[40px] md:text-[52px] font-bold text-white leading-[1.2] tracking-tight`
- **Subtitle:** `text-base text-text-muted leading-relaxed`, max-width `max-w-[520px]`
- **Primary CTA:** `bg-accent text-accent-foreground rounded-md px-5 py-2.5 text-sm font-medium` with ArrowRight icon
- **Secondary CTA:** `bg-surface border border-border-muted text-text-primary rounded-md px-5 py-2.5 text-sm font-medium`

---

### DashboardPreview

- **File:** `components/homepage/DashboardPreview.tsx`
- **Type:** Server Component
- **Frame:** `bg-surface rounded-2xl border border-border shadow-lg`, max-width `max-w-[960px]`
- **Browser bar:** `bg-surface-secondary border-b border-border px-4 py-3` with traffic light dots and URL bar
- **Traffic dots:** 3× `h-3 w-3 rounded-full` with `bg-error`, `bg-warning`, `bg-success`
- **URL bar:** `bg-surface border border-border rounded-md px-4 py-1 text-xs text-text-muted`
- **Image:** `/images/dashboard_demo.png`, 960×540

---

### Features

- **File:** `components/homepage/Features.tsx`
- **Type:** Server Component
- **Layout:** `grid grid-cols-1 lg:grid-cols-2 gap-16`, padding `py-24`
- **Section heading:** `text-[32px] md:text-[40px] font-bold text-text-primary leading-[1.2] tracking-tight`
- **Feature title:** `text-base font-semibold text-text-primary`
- **Feature description:** `text-sm text-text-secondary leading-relaxed`
- **Image card:** `bg-surface rounded-2xl border border-border shadow-sm`
- **Image:** `/images/jobs-lists.png`, 600×500

---

### AgentShowcase

- **File:** `components/homepage/AgentShowcase.tsx`
- **Type:** Server Component
- **Layout:** Same grid as Features — `grid grid-cols-1 lg:grid-cols-2 gap-16`, padding `py-24`
- **Section heading:** Same as Features heading tokens
- **Feature items:** Same as Features feature items tokens
- **Image card:** `bg-surface rounded-2xl border border-border shadow-sm`
- **Image:** `/images/agent_log.png`, 600×500

---

### Testimonial

- **File:** `components/homepage/Testimonial.tsx`
- **Type:** Server Component
- **Container:** Centered flex column, padding `py-24`
- **Label:** `text-xs font-semibold uppercase tracking-widest text-accent`
- **Quote:** `text-xl md:text-2xl font-medium text-text-primary leading-relaxed`, max-width `max-w-[640px]`
- **Author name:** `text-sm font-semibold text-text-primary`
- **Author role:** `text-xs text-text-muted`
- **Avatar:** `/images/user-icon.png`, 40×40, `rounded-lg`

---

### BottomCTA

- **File:** `components/homepage/BottomCTA.tsx`
- **Type:** Server Component
- **Container:** `bg-overlay`, padding `py-20`, text centered
- **Heading:** `text-[32px] md:text-[40px] font-bold text-white leading-[1.2] tracking-tight`
- **Subtitle:** `text-sm text-text-muted leading-relaxed`, max-width `max-w-[480px]`
- **CTA buttons:** Same tokens as Hero CTAs

---

### Footer

- **File:** `components/layout/Footer.tsx`
- **Type:** Server Component
- **Container:** `bg-surface border-t border-border`, padding `py-6 px-6`
- **Logo:** Next/Image, `/mainIcon.jpg`, 110×28
- **Links:** `text-sm text-text-secondary hover:text-text-primary`

---

### LoginPage

File: `app/login/page.tsx`
Last updated: 2026-07-06

| Property         | Class                                                                            |
| ---------------- | -------------------------------------------------------------------------------- |
| Background       | `bg-background` (Page), `bg-surface` (Card)                                      |
| Border           | `border border-border`                                                           |
| Border radius    | `rounded-2xl` (Card), `rounded-md` (Button), `rounded-lg` (Logo)                 |
| Text — primary   | `text-text-primary` (Headings, Buttons)                                          |
| Text — secondary | `text-text-secondary` (Subtitles)                                                |
| Text — muted     | `text-text-muted` (Legal text)                                                   |
| Spacing          | `p-6 md:p-8` (Card padding), `px-4 py-3` (Button padding), `gap-4` (Buttons gap) |
| Hover state      | `hover:bg-surface-secondary`                                                     |
| Shadow           | `shadow-sm`                                                                      |
| Accent usage     | `.bg-logo-gradient` (Logo placeholder)                                           |

**Pattern notes:**
The login page card is centered vertically and horizontally on a `min-h-screen bg-background`.
Buttons use a slightly taller padding (`py-3`) for better touch targets and prominence.
The OAuth buttons are `.bg-surface` by default, transitioning to `.bg-surface-secondary` on hover, fitting the minimalist theme without overpowering accents.

---

### CompletionIndicator

File: `components/profile/CompletionIndicator.tsx`
Last updated: 2026-07-06

| Property         | Class                                                                                 |
| ---------------- | ------------------------------------------------------------------------------------- |
| Background       | `bg-surface` (outer container), `bg-error/10` (icon circle)                           |
| Border           | `border border-border` (outer container)                                              |
| Border radius    | `rounded-2xl` (outer container), `rounded-full` (icon circle)                         |
| Text — primary   | `text-base font-semibold text-text-primary`                                           |
| Text — secondary | `text-sm text-text-secondary`                                                         |
| Spacing          | `p-6` (outer padding), `gap-3` (between icon and text), `gap-3 mt-3` (badges wrapper) |
| Hover state      | none                                                                                  |
| Shadow           | `shadow-sm`                                                                           |
| Accent usage     | `text-accent` (missing fields)                                                        |

**Pattern notes:**
A card banner at the top of the profile page that shows a summary of completion and lists missing fields. Uses SVG to render a 90x90 progress circle in red (`stroke-error`) to grab attention.

---

### ResumeUpload

File: `components/profile/ResumeUpload.tsx`
Last updated: 2026-07-06

| Property         | Class                                                                                                                                                                            |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Background       | `bg-surface` (outer), `bg-surface-secondary` (idle zone background), `bg-accent-muted` (active drag zone background)                                                             |
| Border           | `border border-border` (outer), `border-2 border-dashed border-border` (idle drag zone), `border-accent` (active drag zone)                                                      |
| Border radius    | `rounded-2xl` (outer), `rounded-lg` (drag zone), `rounded-md` (buttons)                                                                                                          |
| Text — primary   | `text-lg font-semibold text-text-primary` (heading), `text-sm font-medium text-text-primary` (upload title), `text-sm font-medium text-accent-foreground` (generate button text) |
| Text — secondary | `text-sm text-text-secondary` (subheading), `text-xs text-text-muted` (upload guidelines)                                                                                        |
| Spacing          | `p-6` (outer padding), `mt-4` (spacing between elements), `p-10` (drop zone padding)                                                                                             |
| Hover state      | `hover:bg-surface-secondary` (select resume button), `hover:bg-accent-dark` (generate button)                                                                                    |
| Shadow           | `shadow-sm`                                                                                                                                                                      |
| Accent usage     | `bg-accent` (generate button), `border-accent bg-accent-muted` (drag active state)                                                                                               |

**Pattern notes:**
Allows drag-and-drop state transitions with client-side `useState` managing styling. Employs a cloud upload icon and structured instructions inside the dashed container.

---

### ProfileForm

File: `components/profile/ProfileForm.tsx`
Last updated: 2026-07-06

| Property         | Class                                                                                                                                                                                                                                   |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Background       | `bg-surface` (outer), `bg-surface-secondary` (disabled inputs, checked work experience endDate, current role indicator)                                                                                                                 |
| Border           | `border border-border` (outer, inputs, selects, add button, work experience cards), `border-border-muted` (checkbox border)                                                                                                             |
| Border radius    | `rounded-2xl` (outer), `rounded-md` (inputs, selects, add button, save button), `rounded-full` (tags)                                                                                                                                   |
| Text — primary   | `text-lg font-semibold text-text-primary` (title), `text-base font-semibold text-text-primary` (sections), `text-sm text-text-primary` (inputs, tags, add button text), `text-sm font-medium text-accent-foreground` (save button text) |
| Text — secondary | `text-sm text-text-secondary` (subtitle), `text-xs font-medium uppercase tracking-wider text-text-secondary` (field labels), `text-text-muted` (disabled inputs, placeholder text, chevron icons)                                       |
| Spacing          | `p-6` (outer padding), `mt-8`, `mt-10` (section margins), `grid grid-cols-2 gap-4` (paired fields layout), `px-3 py-2` (input/select padding), `p-4` (work experience entry padding)                                                    |
| Hover state      | `hover:bg-surface-secondary` (add/remove buttons), `hover:bg-accent-dark` (save button), `hover:text-text-primary` (tag remove hover), `hover:text-accent-dark` (+ Add role link hover)                                                 |
| Shadow           | `shadow-sm` (outer)                                                                                                                                                                                                                     |
| Accent usage     | `text-accent` (+ Add role link), `accent-accent` (checkbox), `bg-accent` (save button), `focus:ring-accent focus:border-accent` (focus outline)                                                                                         |

**Pattern notes:**
A massive structured form split into 6 core personal/professional sections. Handles custom tag lists for skills and industries, and dynamically adds/updates up to 3 work experience cards and up to 3 project cards. Always use the specified tailwind focus variables.
`mt-10` between sections

---

### SearchControls

File: `components/find-jobs/SearchControls.tsx`
Last updated: 2026-07-08

| Property         | Class                                                                                         |
| ---------------- | --------------------------------------------------------------------------------------------- |
| Background       | `bg-surface` (outer), `bg-success-lightest` (success banner)                                  |
| Border           | `border border-border` (outer, inputs), `border-success-light` (success banner)               |
| Border radius    | `rounded-2xl` (outer), `rounded-md` (inputs, button, banner)                                  |
| Text — primary   | `text-sm text-text-primary` (inputs)                                                          |
| Text — secondary | `text-xs font-semibold uppercase tracking-wider text-text-secondary` (labels)                 |
| Spacing          | `p-6` (outer), `gap-4` (grid), `p-4` (banner), `px-4 py-2` (button), `px-3 py-2` (inputs)     |
| Hover state      | `hover:bg-accent-dark` (button)                                                               |
| Shadow           | `shadow-sm`                                                                                   |
| Accent usage     | `bg-accent text-accent-foreground` (button), `focus:ring-accent focus:border-accent` (inputs) |

**Pattern notes:**
A search bar layout at the top of the Find Jobs page with inputs and a find button, plus a conditionally rendered green success banner under it.

---

### JobList

File: `components/find-jobs/JobList.tsx`
Last updated: 2026-07-08

| Property         | Class                                                                                                                          |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Background       | `bg-surface` (outer), `bg-border-light` (progress bar track), `bg-success`/`bg-info-medium`/`bg-warning` (progress bar fill)   |
| Border           | `border border-border` (outer, inputs, buttons, table dividers)                                                                |
| Border radius    | `rounded-2xl` (outer), `rounded-md` (inputs, buttons, icon containers), `rounded-full` (progress bars)                         |
| Text — primary   | `text-sm text-text-primary` (table cells, inputs, buttons), `font-semibold text-text-primary` (company name, match percentage) |
| Text — secondary | `text-xs font-semibold uppercase tracking-wider text-text-secondary` (table headers)                                           |
| Spacing          | `p-4` (filter bar, pagination), `px-6 py-4` (table cells), `gap-4` (flex containers)                                           |
| Hover state      | `hover:bg-surface-secondary/50` (table rows), `hover:bg-surface-secondary` (buttons)                                           |
| Shadow           | `shadow-sm`                                                                                                                    |
| Accent usage     | `bg-accent-light text-accent` (active pagination button)                                                                       |

**Pattern notes:**
A list view matching the design of the Find Jobs page. Uses a table layout for the job listings, with dynamic progress bars matching the ui-tokens guidelines. Includes a filter bar on top and a pagination footer.

---

### JobHeader

File: `components/job-details/JobHeader.tsx`
Last updated: 2026-07-09

| Property         | Class                                                             |
| ---------------- | ----------------------------------------------------------------- |
| Background       | `bg-surface` (card), `bg-surface-secondary` (logo bg)             |
| Border           | `border border-border`                                            |
| Border radius    | `rounded-2xl` (card), `rounded-xl` (logo), `rounded-full` (badge) |
| Text — primary   | `text-xl font-bold text-text-primary`                             |
| Text — secondary | `text-sm font-medium text-text-secondary`                         |
| Spacing          | `p-6` (padding), `gap-6`, `gap-4`                                 |
| Hover state      | `hover:bg-surface-secondary` (button)                             |
| Shadow           | `shadow-sm`                                                       |
| Accent usage     | `bg-success-lightest text-success-foreground` (high match badge)  |

**Pattern notes:**
A card containing a logo placeholder, job title, company, match score badge, and an external link button to view the original post.

---

### JobInfoCards

File: `components/job-details/JobInfoCards.tsx`
Last updated: 2026-07-09

| Property         | Class                                                                |
| ---------------- | -------------------------------------------------------------------- |
| Background       | `bg-surface` (card), dynamic token bgs for icons                     |
| Border           | `border border-border`                                               |
| Border radius    | `rounded-2xl` (card), `rounded-lg` (icon bg)                         |
| Text — primary   | `text-sm font-semibold text-text-primary`                            |
| Text — secondary | `text-xs font-semibold uppercase tracking-wider text-text-secondary` |
| Spacing          | `p-4` (padding), `gap-4`                                             |
| Hover state      | none                                                                 |
| Shadow           | `shadow-sm`                                                          |
| Accent usage     | Icon colors match ui-tokens (success, info, accent)                  |

**Pattern notes:**
A responsive grid (1 to 4 columns) of cards displaying key job metrics (Salary, Location, Job Type, Date Found) with a colored icon.

---

### MatchReasoning

File: `components/job-details/MatchReasoning.tsx`
Last updated: 2026-07-09

| Property         | Class                                                                |
| ---------------- | -------------------------------------------------------------------- |
| Background       | `bg-surface` (card), `bg-success-lightest` (icon bg)                 |
| Border           | `border border-border`                                               |
| Border radius    | `rounded-2xl` (card), `rounded-full` (icon bg)                       |
| Text — primary   | `text-sm font-medium text-text-primary leading-relaxed`              |
| Text — secondary | `text-xs font-semibold uppercase tracking-wider text-text-secondary` |
| Spacing          | `p-6` (padding), `gap-4`                                             |
| Hover state      | none                                                                 |
| Shadow           | `shadow-sm`                                                          |
| Accent usage     | `text-success-foreground` (icon)                                     |

**Pattern notes:**
A card highlighting the AI Match Reasoning. Uses a green sparkles icon to denote AI generation.

---

### SkillsMatch

File: `components/job-details/SkillsMatch.tsx`
Last updated: 2026-07-09

| Property         | Class                                                                                   |
| ---------------- | --------------------------------------------------------------------------------------- |
| Background       | `bg-surface` (card), `bg-success-lightest` (match badge), `bg-accent-muted` (gap badge) |
| Border           | `border border-border`                                                                  |
| Border radius    | `rounded-2xl` (card), `rounded-full` (badges)                                           |
| Text — primary   | `text-xs font-medium` (badges)                                                          |
| Text — secondary | `text-xs font-semibold uppercase tracking-wider text-text-secondary` (heading)          |
| Spacing          | `p-6` (padding), `gap-6` (sections), `px-3 py-1.5` (badges)                             |
| Hover state      | none                                                                                    |
| Shadow           | `shadow-sm`                                                                             |
| Accent usage     | `text-success-foreground` (matched), `text-accent` (gap)                                |

**Pattern notes:**
A card displaying required skills vs the user's profile. Matched skills use green success tokens, missing skills use purple accent tokens.

---

### JobDescription

File: `components/job-details/JobDescription.tsx`
Last updated: 2026-07-09

| Property         | Class                                                                                                 |
| ---------------- | ----------------------------------------------------------------------------------------------------- |
| Background       | `bg-surface` (card)                                                                                   |
| Border           | `border border-border`                                                                                |
| Border radius    | `rounded-2xl` (card)                                                                                  |
| Text — primary   | `text-base font-semibold text-text-primary` (heading), `text-sm font-medium text-text-primary` (body) |
| Text — secondary | `text-text-muted` (empty state)                                                                       |
| Spacing          | `p-6` (padding), `gap-4`                                                                              |
| Hover state      | none                                                                                                  |
| Shadow           | `shadow-sm`                                                                                           |
| Accent usage     | none                                                                                                  |

**Pattern notes:**
A card rendering a long text area for job description. Shows truncated text if AI extraction is not used, with a button linking to the full external description.

---

### CompanyResearch

File: `components/job-details/CompanyResearch.tsx`
Last updated: 2026-07-09

| Property         | Class                                                                                 |
| ---------------- | ------------------------------------------------------------------------------------- |
| Background       | `bg-surface` (card), `bg-accent` (button), `bg-surface-secondary/50` (empty state bg) |
| Border           | `border border-border`, `border-dashed border-border` (empty state)                   |
| Border radius    | `rounded-2xl` (card), `rounded-md` (button), `rounded-xl` (empty state icon bg)       |
| Text — primary   | `text-base font-semibold text-text-primary`                                           |
| Text — secondary | `text-sm text-text-secondary`                                                         |
| Spacing          | `p-6` (padding), `py-12` (empty state padding)                                        |
| Hover state      | `hover:bg-accent-dark` (button)                                                       |
| Shadow           | `shadow-sm`                                                                           |
| Accent usage     | `bg-accent text-accent-foreground` (button), `text-accent` (icon)                     |

**Pattern notes:**
A card for company research with three states:

1. **Empty**: Shows an empty state container initially with a primary call-to-action button to trigger the research agent.
2. **Loading**: Shows a spinner and disabled button state while research is in progress.
3. **Populated**: Renders 9 sections of dossier data. Uses `bg-info-lightest text-info-foreground` tags for Tech Stack, `bg-accent` dots for Culture, `bg-success` dots for Your Edge, `bg-warning` dots for Gaps, and `bg-info` dots for Interview Prep. Uses a `list-decimal` for Smart Questions and `text-xs text-text-muted hover:text-accent` for the sources list at the bottom. Re-visits to the page pass `initialResearch` to immediately render the populated state.

---

### JobActions

File: `components/job-details/JobActions.tsx`
Last updated: 2026-07-09

| Property         | Class                                        |
| ---------------- | -------------------------------------------- |
| Background       | `bg-accent`                                  |
| Border           | none                                         |
| Border radius    | `rounded-md`                                 |
| Text — primary   | `text-sm font-medium text-accent-foreground` |
| Text — secondary | none                                         |
| Spacing          | `px-4 py-4` (padding)                        |
| Hover state      | `hover:bg-accent-dark`                       |
| Shadow           | `shadow-sm`                                  |
| Accent usage     | Full width accent button                     |

**Pattern notes:**
Full-width primary button at the bottom of the details page to apply for the job.

---

### StatCards

File: `components/dashboard/StatCards.tsx`
Last updated: 2026-07-09

| Property         | Class                                                    |
| ---------------- | -------------------------------------------------------- |
| Background       | `bg-surface` (card), `bg-success-lightest` (trend badge) |
| Border           | `border border-border`                                   |
| Border radius    | `rounded-2xl` (card), `rounded-sm` (trend badge)         |
| Text — primary   | `text-[30px] font-semibold text-text-primary` (value)    |
| Text — secondary | `text-sm font-medium text-text-secondary` (label)        |
| Text — muted     | `text-xs text-text-muted` (trend label)                  |
| Spacing          | `p-6` (padding)                                          |
| Shadow           | `shadow-sm`                                              |
| Accent usage     | `text-success-darker` (trend text)                       |

**Pattern notes:**
Four metric cards displayed at the top of the dashboard. Follows specific typographic sizing for large numbers (`30px`, `leading-[36px]`).

---

### RecentActivity

File: `components/dashboard/RecentActivity.tsx`
Last updated: 2026-07-09

| Property       | Class                                                                                                                  |
| -------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Background     | `bg-surface` (card), `bg-border-light` (line), `bg-accent-light` / `bg-info-light` / `bg-success-light` (dot outlines) |
| Border         | `border border-border` (card, header separator)                                                                        |
| Border radius  | `rounded-2xl` (card), `rounded-full` (dots)                                                                            |
| Text — primary | `text-sm font-medium text-text-primary` (activity title)                                                               |
| Text — muted   | `text-xs text-text-muted mt-1` (timestamp)                                                                             |
| Spacing        | `p-6` (padding), `space-y-8` (list items)                                                                              |
| Shadow         | `shadow-sm`                                                                                                            |
| Accent usage   | Specific solid dot colors for different activity types.                                                                |

**Pattern notes:**
A timeline list component showing recent activity. Uses absolute positioning for a thin connecting line behind the dots.

---

### DashboardCharts

File: `components/dashboard/CompanyResearchChart.tsx`, `JobsFoundChart.tsx`, `MatchScoreChart.tsx`
Last updated: 2026-07-09

**Pattern notes:**
Wrappers for Recharts components. They use `var(--color-accent)`, `var(--color-info)`, and `var(--color-success)` directly for chart fills/strokes to align with the design system.
