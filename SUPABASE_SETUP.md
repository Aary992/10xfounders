# Supabase setup (~15 minutes)

Supabase stores each application in a database table. The site uses your **public anon key** — safe in the browser because Row Level Security only allows inserts.

## 1. Create a Supabase project

1. Go to [supabase.com](https://supabase.com) → **Start your project**
2. Create a new project (pick a region close to India, e.g. Mumbai/Singapore if available)
3. Wait for the database to finish provisioning

## 2. Create the table

1. In your project: **SQL Editor → New query**
2. Paste everything from `supabase/schema.sql`
3. Click **Run**
4. Confirm in **Table Editor** that `applications` exists with these columns:

| Column | Form question |
|--------|---------------|
| `submitted_at` | Submitted at |
| `name` | Full name |
| `email` | Email |
| `phone` | Phone / WhatsApp |
| `startup` | Startup / company |
| `industry` | Industry |
| `social` | LinkedIn / Instagram |
| `stage` | Current stage |
| `referral` | Referral name or code |
| `why` | Why should you be in the room? |

## 3. Get your API credentials

1. **Project Settings → API**
2. Copy:
   - **Project URL** (e.g. `https://abcdefgh.supabase.co`)
   - **anon public** key (under Project API keys)

Never use the `service_role` key in the website.

## 4. Connect the site

Open `config.js` and fill in:

```js
window.TENX_SUPABASE_URL = 'https://YOUR_PROJECT.supabase.co';
window.TENX_SUPABASE_ANON_KEY = 'YOUR_ANON_KEY';
```

Save and refresh the local site.

## 5. Test

1. Submit a test application on the site
2. Open **Table Editor → applications** in Supabase
3. Confirm the new row appears with all fields

## Viewing applications

- **Supabase Table Editor** — browse, sort, filter
- **Export CSV** — Table Editor → export
- Optional later: Supabase dashboard email alerts, or a simple admin page

## Changing form questions later

1. Edit the form in `index.html`
2. Update `form-fields.js` (`key`, `dbKey`, `label`)
3. Run an `ALTER TABLE` migration in Supabase for new columns
4. Update `FORM_FIELDS.md`

## Troubleshooting

| Problem | Fix |
|---------|-----|
| `Backend not connected` | Fill in both values in `config.js` |
| `Submission could not be completed` | Check browser DevTools → Network tab for the failed request |
| `401 Unauthorized` | Wrong anon key, or key copied with extra spaces |
| `403 / RLS` | Re-run `supabase/schema.sql` to recreate the insert policy |
| `400 Bad Request` | Column mismatch — compare `form-fields.js` dbKey values with the table |

## Security notes

- Anon key in `config.js` is expected — RLS blocks reads/updates from the public
- Do not add a SELECT policy for `anon` unless you want applications publicly readable
- Do not put `service_role` in frontend code or commit it to GitHub
