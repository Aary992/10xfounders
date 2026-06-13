# Google Sheets setup (~5 minutes)

**Source of truth for form questions:** `form-fields.js`

## 1. Create the spreadsheet

1. Open [Google Sheets](https://sheets.google.com) → **Blank spreadsheet**
2. Rename the first tab to **`Applications`**
3. In **row 1**, use the same question text as the website form:

| Column | Sheet header (copy exactly) | JSON field sent by site |
|--------|----------------------------|-------------------------|
| A | Submitted at | `submittedAt` |
| B | Full name | `name` |
| C | Email | `email` |
| D | Phone / WhatsApp | `phone` |
| E | Startup / company | `startup` |
| F | Industry | `industry` |
| G | LinkedIn / Instagram | `social` |
| H | Current stage | `stage` |
| I | Referral name or code | `referral` |
| J | Why should you be in the room? | `why` |

The Apps Script maps either the question label **or** the JSON key to the correct value, so column order can change as long as headers stay accurate.

## 2. Add the script

1. **Extensions → Apps Script**
2. Paste everything from `google-apps-script/Code.gs`
3. (Optional) Set `NOTIFY_EMAIL` for alerts
4. **Save**

## 3. Deploy as web app

1. **Deploy → New deployment → Web app**
2. Execute as: **Me**
3. Who has access: **Anyone**
4. Copy the `/exec` URL

## 4. Connect the site

```js
// config.js
window.TENX_FORM_ENDPOINT = 'https://script.google.com/macros/s/YOUR_ID/exec';
```

## 5. Test

1. Open the `/exec` URL — expect `{"ok":true,"service":"10x-founders-applications"}`
2. Submit a test application
3. Confirm values land under the correct question columns

## Changing form questions later

1. Edit the form in `index.html`
2. Update `form-fields.js`
3. Add/remove sheet columns using the new question labels
4. Update `FIELD_ALIASES` in `google-apps-script/Code.gs` if you add new fields
5. Redeploy the web app
