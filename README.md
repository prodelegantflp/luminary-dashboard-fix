# Luminary Labs Dashboard — Intern Onboarding (Chapter 1)

> Frontend Developer Internship · Environment & Tooling Setup

This repo documents my **Chapter 1** deliverable for the Luminary Labs frontend
internship: setting up the local dev environment, learning the team's Git
workflow, and shipping my first UI fix.

## What I did

1. **Cloned the dashboard repo** and read through the project structure
   (`src/components`, the shared component library, and the Tailwind config).
2. **Set up the local environment** — installed Node 20 and all npm dependencies,
   then ran the dev server with `npm run dev`.
3. **Picked up issue #142** from the tracker: the primary CTA button had incorrect
   padding on mobile (`px-2` instead of `px-4`), making the tap target too small.
4. **Created a feature branch** `fix/cta-padding`, applied the fix, tested across
   mobile/tablet/desktop breakpoints in Chrome DevTools, and opened a pull request
   following the team's branching and commit conventions.

## The fix

**File:** `src/components/CtaButton.jsx`

```diff
- <button className="px-2 py-2 rounded-lg bg-indigo-600 text-white font-semibold">
+ <button className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-semibold">
```

The button now meets the 44px minimum tap-target guideline on mobile and stays
consistent with the rest of the design system's spacing scale.

## Running locally

```bash
npm install      # install dependencies
npm run dev      # start the dev server at http://localhost:5173
```

## What I learned

- How the component library is structured and how shared primitives like
  `CtaButton` are reused across dashboard screens.
- The team's Git workflow: feature branches off `main`, conventional commit
  messages, and PRs reviewed before merge — which keeps the history clean.
- Using Chrome DevTools' device toolbar to verify responsive behaviour at every
  breakpoint before pushing.

## Pull Request

The fix was submitted as PR #142 → [`fix/cta-padding`](../../pull/142).
