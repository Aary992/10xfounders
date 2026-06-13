# Form fields reference

Source of truth: `form-fields.js`

| # | Form question | Form key | Supabase column | Required |
|---|---------------|----------|-----------------|----------|
| 1 | Submitted at | `submittedAt` | `submitted_at` | auto |
| 2 | Full name | `name` | `name` | yes |
| 3 | Email | `email` | `email` | yes |
| 4 | Phone / WhatsApp | `phone` | `phone` | yes |
| 5 | Startup / company | `startup` | `startup` | yes |
| 6 | Industry | `industry` | `industry` | yes |
| 7 | LinkedIn / Instagram | `social` | `social` | yes |
| 8 | Current stage | `stage` | `stage` | no |
| 9 | Referral name or code | `referral` | `referral` | no |
| 10 | Why should you be in the room? | `why` | `why` | yes |

## Changing the form

1. Edit `index.html`
2. Update `form-fields.js`
3. Update `supabase/schema.sql` (or run `ALTER TABLE`)
4. Update this file
