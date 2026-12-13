# BeyondCare deployment path

## Current state

The app runs on local mock data so the prototype can be reviewed without a live database, payment provider, or child data. Do not enter real homes, children, bank details, or receipts into the prototype.

## Vercel + Supabase

1. Create a private Supabase project and run `supabase/schema.sql` in the SQL editor.
2. Add the variables from `.env.example` to the Vercel project settings. `SUPABASE_SERVICE_ROLE_KEY` is server-only; never expose it in the browser or commit it.
3. Import the `beyondcare` folder into Vercel. Its existing `build` script is the required build command.
4. Replace the mock repository only after the row-level-security policies have been tested with separate visitor, patron, manager, and admin accounts.
5. Keep payments off until the legal review and payment-provider confirmation are complete.

## Protected child support

Child-specific support is allowed in this MVP only as a private, verified-user workflow. The public site exposes no child records. Deeper-engagement supporters see opaque support references, not identities, ages, photos, contact information, case notes, or a way to communicate with a child.
