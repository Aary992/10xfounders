# 10x founders backend setup

Applications are stored in **Supabase**.

```js
// config.js
window.TENX_SUPABASE_URL = 'https://YOUR_PROJECT.supabase.co';
window.TENX_SUPABASE_ANON_KEY = 'YOUR_ANON_KEY';
```

**Full step-by-step:** see `SUPABASE_SETUP.md`  
**SQL schema:** `supabase/schema.sql`  
**Field reference:** `FORM_FIELDS.md` and `form-fields.js`

Use the **anon public** key only. Never put the `service_role` key in the browser.

## Alternatives

- Google Sheets: `GOOGLE_SHEETS_SETUP.md`
- Excel Online + Power Automate: `EXCEL_SETUP.md`
