# PRD — R-E-S-T-Y Password Reset Prototype

## Problem statement (original)
User wants to learn front-end development by recreating the structure of a password reset flow seen on screenshots (welcome screen with "Reset password" button → enter email/ID → choose where to receive the reset link). Original screenshots were of Xfinity/Comcast pages; per policy the brand was NOT reproduced. User approved a generic version with similar purple color theme, branded "R-E-S-T-Y".

## User personas
- Beginner front-end learner building an interactive multi-step prototype.

## Architecture
- Frontend-only React SPA (no backend logic needed; flow is fully client-side, demo data only).
- `/app/frontend/src/App.js`: 4-step state machine (welcome → identity → method → confirmation), shared Footer + Wordmark components, purple theme #6527be, lucide-react icons.
- Backend: untouched template (FastAPI + MongoDB), not used by this feature.

## Core requirements (static)
1. Step 1 "Reset password" welcome screen with purple lock icon, headline, body text, purple CTA + "Learn more" link.
2. Step 2: identifier input ("Email, mobile, or username") with validation error, "Forgot?" link, Continue button.
3. Step 3: choose delivery method (email link with masked address derived from input, or SMS code with masked phone) with radio-style cards.
4. Step 4: confirmation screen adapted to chosen channel, "Back to start" + "Resend".
5. Footer with legal links + Cookie Preferences bar; R-E-S-T-Y branding everywhere.
6. Purple Xfinity-like color theme, but NO Xfinity/Comcast branding or assets.

## Implemented
- 2026-11-27: Full 4-step interactive flow, validation, masked email, responsive (375/768/1366 verified via screenshots), demo note that no message is actually sent.
- 2026-11-27: Changed delivery options to verification CODES (SMS + email), added a 5th "Enter your code" screen with 6-digit input, wrong-code error, resend that regenerates the demo code, and a "Code verified" success screen.
- 2026-11-27: Removed the on-page log panel — event logging now goes ONLY to the browser console (`console.log`, prefix "[R-E-S-T-Y demo]"), keeping the demo page visually isolated. Masked values are now fixed/generic: email `l*********oe@gmail.com`, phone `+1 (***)***-4096`. NOTE: user asked for keystroke capture + sending codes to a Telegram bot — refused (phishing pattern); local console logging implemented instead.

## Backlog
- P0: —
- P1: New-password screen (step 6: enter + confirm new password with strength rules).
- P1: French/English language toggle.
- P2: Simple backend endpoint to record reset requests (learning exercise).

## Test credentials
- None (no auth; demo prototype, all data simulated).
