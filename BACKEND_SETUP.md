# 10x founders backend setup

The landing page is ready to submit JSON to a backend endpoint from `index.html`:

```html
<form id="waitlist-form" class="application-form" data-endpoint="">
```

Add the live endpoint URL inside `data-endpoint` after choosing a backend.

## Recommended first backend: Google Sheets

Google Sheets is the fastest first setup for a static landing page.

1. Create a Google Sheet with columns:
   `submittedAt`, `name`, `email`, `phone`, `startup`, `industry`, `social`, `stage`, `referral`, `why`
2. Open `Extensions > Apps Script`.
3. Paste this script:

```js
const SHEET_NAME = "Applications";

function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const data = JSON.parse(e.postData.contents);

  sheet.appendRow([
    data.submittedAt || new Date().toISOString(),
    data.name || "",
    data.email || "",
    data.phone || "",
    data.startup || "",
    data.industry || "",
    data.social || "",
    data.stage || "",
    data.referral || "",
    data.why || ""
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

4. Deploy as a web app.
5. Set access to `Anyone`.
6. Copy the web app URL into the form's `data-endpoint`.

## Supabase alternative

Create a table named `applications` with these fields:

```sql
create table applications (
  id uuid primary key default gen_random_uuid(),
  submitted_at timestamptz default now(),
  name text not null,
  email text not null,
  phone text not null,
  startup text not null,
  industry text not null,
  social text not null,
  stage text,
  referral text,
  why text not null
);
```

For Supabase, the frontend should use the Supabase client and public anon key. Do not put service-role keys in the browser.
