# FootballFree TV

## Current State
A football streaming site with match cards, live scores, highlights, and a video modal that plays streams via iframe. Backend has full match CRUD including `updateMatch`. No authentication, no admin panel, no ads.

## Requested Changes (Diff)

### Add
- Admin panel (login-protected) where the owner can update the `streamUrl` for each match
- Ad banner placeholder slots: top of page (leaderboard), between match grid and sidebar (rectangle), and in the sidebar (skyscraper) — each renders a clearly-labeled placeholder box with a comment showing where to paste real AdSense code

### Modify
- App.tsx: add an "Admin" link in the Navbar that navigates to the admin panel
- Admin panel uses the authorization component for Internet Identity login, restricts access to the owner principal

### Remove
- Nothing

## Implementation Plan
1. Wire `authorization` component for Internet Identity login
2. Build AdminPanel page: lists all matches, each row has an editable streamUrl input and a Save button that calls `updateMatch`
3. Add "Admin" button/link in Navbar that toggles/shows the admin view
4. Add ad banner placeholder components (AdBanner) with configurable slot size labels
5. Place AdBanner slots in: hero area bottom, between MatchGrid and sidebar, and in the ScheduleSidebar
