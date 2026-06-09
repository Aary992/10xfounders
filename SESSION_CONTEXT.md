# Session context for 10x founders website

We are working on the private GitHub repo `op449/10xfounders`, cloned locally at:

`C:\Users\Aaru\Documents\Codex\2026-06-09\hi\repo`

The project is currently a simple static landing page, not a React/Tailwind app. It contains `index.html`, `styles.css`, brand docs, and image assets. A local static server has been running at:

`http://localhost:5173`

## Brand direction

10x founders should feel like a luxury/private founder club for Mumbai. It should be premium, restrained, cinematic, and explanatory enough to collect applications, but not loud or generic. No pricing. No invite code for now. No membership tiers until there are around 10-20 initial people.

Keep the core idea:

`Access is earned. Not bought.`

But present it in a more polished and less oversized way.

Avoid:
- Huge theatrical text
- Generic startup networking vibes
- "No spectators"
- Public pricing
- Public membership/tier commitments
- Overexplaining with too many sections

## Current user-requested changes already applied

- Removed the right-side `10x founders` logo/image block from the first hero screen.
- Removed the entire Thesis/Manifesto section.
- Removed the entire Format section.
- Removed the membership preview/member-card section from the page.
- Simplified nav so it only links to `Apply`.
- Reduced typography scale across the page.
- Reworked the page to be just hero + application form.
- Removed the large "Tell us what you are building" side intro. The lower section now centers on the form itself.
- Changed the background from fixed/parallax-like to stable absolute positioning to avoid uneven scroll movement.
- Adjusted the top-left logo rendering so visible image borders/artifacts are less obvious.

## Application form fields

The form should collect:
- Full name
- Email
- Phone / WhatsApp
- Startup / company
- Industry
- LinkedIn / Instagram
- Current stage
- Referral name
- Why should you be in the room?

Mumbai is assumed, so no city field. No invite code field.

## Backend state

There is no real backend connected yet. The form currently validates locally and has a blank endpoint:

`data-endpoint=""`

`BACKEND_SETUP.md` was added with setup notes for Google Sheets and Supabase. Google Sheets is likely the fastest first backend. Supabase is also acceptable later, but service-role keys must never be exposed in frontend code.

## Visual assets

Copied into `assets/`:
- `cinematic-hero.png`
- `logo-lockup.png`
- `horizontal-logo.png`
- `member-card.png`

The current simplified page mainly uses `cinematic-hero.png` for the background and `horizontal-logo.png` for the nav logo.

## Next likely tasks

1. Visually inspect the simplified page at `http://localhost:5173`.
2. Tune font family/weight if the current Playfair + Inter combination still feels wrong.
3. Connect Google Sheets or Supabase for live applications.
4. Test actual form submissions after backend credentials/endpoint are available.
5. Commit and push changes to GitHub if requested.
