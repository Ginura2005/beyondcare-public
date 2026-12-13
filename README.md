# BeyondCare

A prototype giving platform that connects supporters with verified children's homes in Sri Lanka.

## Why it's built this way

The starting point was safeguarding, not fundraising. Most of the design follows from that.

**No child profiles.** The public site shows homes, not children. There are no names, ages, photos or contact routes for any child. If a supporter wants to back a specific child, they see an opaque support reference like "BC-001" and nothing else. In the database that lives in its own table, `child_support_references`, which holds a home id, the reference and a status. Nothing more.

**Two levels of supporter.** New accounts start at `browsing`. Only a `deeper_engagement` supporter can read the protected references, and that is enforced by a row-level security policy, not by hiding things in the UI.

**Row-level security everywhere.** Every table in `supabase/schema.sql` has RLS turned on. Visitors can only see verified homes. Supporters only see their own giving, and only see a home's updates once they actually support that home and the update has been approved. Sensitive home details (registration certificate, safeguarding contact, payment setup) sit in a separate `home_private` table with no public policy at all.

**Writes are deliberately missing.** The schema has no admin or manager write policies. The idea is to add them only alongside server-side role checks.

**Family strengthening over institutions.** Homes report aggregate numbers, like how many children they care for and how many were reunified with family this year, and whether they are working on deinstitutionalisation. The data model never needs a per-child record to show impact.

**No real money yet.** A gift is saved as a record in the database and no money moves. The bank transfer and receipt steps are clearly marked as demo, and nothing is uploaded.

## What works

- Landing page, home directory with district and need filters, and home detail pages, all reading from Supabase.
- Email and password sign-up and login, plus Google sign-in, through Supabase Auth.
- A patron dashboard, giving history and profile.
- A step-by-step giving flow: choose home-level or protected-reference support, pick an amount and frequency, see demo transfer details, attach a demo receipt.
- An admin area for approving or rejecting homes and changing user roles. Moderation and receipts are "coming soon" placeholders.
- A home manager screen and a "register your home" form. Both are front-end only for now.
- Security headers in `next.config.ts`, and middleware that sends signed-out users away from `/dashboard` and non-admins away from `/admin`.

Some screens still read from `src/lib/data.ts`, which is all made-up mock data.

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Framer Motion, Supabase (Postgres, Auth, RLS).

## Running it locally

1. Create a Supabase project. Run `supabase/schema.sql`, then `supabase/add_missing_columns.sql`, in the SQL editor.
2. Copy `.env.example` to `.env.local` and set:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (or `NEXT_PUBLIC_SUPABASE_ANON_KEY` on older projects)
   - `SUPABASE_SERVICE_ROLE_KEY`, which is server only
3. `npm install`, then `npm run dev`, and open http://localhost:3000.
4. Optional: with `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` set in your shell, `npx tsx scripts/seed-supabase.ts` adds three sample homes.

`DEPLOYMENT.md` has notes on putting it on Vercel.

## Structure

```
src/app/            routes: public pages, /dashboard, /admin, /manager, auth
src/components/     layout, shared cards, forms, illustrations
src/lib/data.ts     mock data used by some screens
src/utils/supabase/ browser, server and middleware clients
src/middleware.ts   route protection
supabase/           schema and RLS policies
scripts/            seed script
legacy-reference/   older screens, kept for reference, not built
```

## Status

This is an MVP prototype. It has not been through the legal, safeguarding, payment or security review it would need before going live. Don't put real children, homes, bank details or receipts into it.

Two known gaps before anything real goes in:

- The admin server actions (`approveHome`, `rejectHome`, `updateUserRole`) use the service role key and don't re-check the caller's role on the server.
- The `profiles` update policy lets a user update their own row, which includes `role` and `verification_tier`. That needs a column-level restriction or a server-only path.

This is a cleaned public snapshot of a private repo. Credentials and personal data have been removed, and every home, update and supporter in the sample data is made up.
