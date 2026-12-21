# Lab Task 03 — AIUB Transport Pass

This project is based on the supplied Next Theme template. The transport-pass feature is available at `/transport`.

## Run locally

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000` and select the Transport Pass link, or visit `http://localhost:3000/transport` directly.

## Main implementation

- `src/app/transport/validate.ts` — browser-side validation rules.
- `src/app/transport/page.tsx` — client-side form, touched-field handling, error count, submission and reset.
- `src/app/transport/components/FormField.tsx` — reusable field wrapper.
- `src/app/transport/components/StrengthMeter.tsx` — password strength indicator.
- `src/app/transport/components/PassCard.tsx` — successful application confirmation.
- `src/screenshots/` — eight named visual reference captures for the requested test states.

The saved application feature stores only the pass details needed to restore the confirmation card. Passwords are not written to localStorage.

## Suggested test data

- Full name: Rahim Ahmed
- Student ID: 23-51234-1
- AIUB email: rahim@student.aiub.edu
- Mobile: 01712345678
- Route: Uttara
- Pickup slot: 7:00 AM
- Months: 3
- Password and confirmation: Abcdefgh1
- Accept the transport rules checkbox

The PNGs in `src/screenshots` are visual reference captures of the requested states. Re-capture them from the running local Next.js app in your own browser before using them as evidence of a live application test.
