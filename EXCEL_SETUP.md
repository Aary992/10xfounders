# Excel setup (~10 minutes)

Use **Excel Online** (OneDrive) + **Power Automate** to receive applications from the static site.

> A local `.xlsx` file on your PC cannot receive web form posts. The workbook must live in OneDrive (or SharePoint).

**Source of truth for form questions:** `form-fields.js`  
If you change a question on the site, update that file first, then update your Excel headers and Power Automate mappings.

## What you need

- Microsoft account (personal OneDrive is fine)
- Free [Power Automate](https://make.powerautomate.com) access

## 1. Create the Excel workbook

1. Go to [onedrive.com](https://onedrive.com) → **New → Excel workbook**
2. Name it something like `10x Applications`
3. In **row 1**, use the same question text as the website form:

| Column | Excel header (copy exactly) | JSON field sent by site |
|--------|-----------------------------|-------------------------|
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

4. Select row 1 + at least one empty row below
5. **Insert → Table** → check **My table has headers**
6. Name the table **`Applications`** (Table Design → Table Name)

## 2. Create the Power Automate flow

1. Open [make.powerautomate.com](https://make.powerautomate.com)
2. **Create → Instant cloud flow**
3. Name: `10x founders applications`
4. Trigger: **When a HTTP request is received**
5. Paste the JSON schema from `power-automate/request-schema.json` (keys must match the site payload)
6. Click **+ New step**
7. Search **Excel Online (Business)** → **Add a row into a table**
   - Personal account: try **Excel Online (OneDrive)** instead
8. Configure the action:
   - **Location:** OneDrive
   - **File:** `10x Applications.xlsx`
   - **Table:** `Applications`
   - Map each **Excel column** to the matching **trigger JSON field**:

| Excel column | Power Automate dynamic content |
|--------------|--------------------------------|
| Submitted at | `submittedAt` |
| Full name | `name` |
| Email | `email` |
| Phone / WhatsApp | `phone` |
| Startup / company | `startup` |
| Industry | `industry` |
| LinkedIn / Instagram | `social` |
| Current stage | `stage` |
| Referral name or code | `referral` |
| Why should you be in the room? | `why` |

9. Click **+ New step** → **Response**
   - **Status Code:** `200`
   - **Headers:** `Content-Type` = `application/json`
   - **Body:** `{"ok": true}`
10. **Save** the flow

## 3. Copy the webhook URL

1. Open the flow → **When a HTTP request is received** trigger
2. Copy **HTTP POST URL**

## 4. Connect the site

```js
// config.js
window.TENX_FORM_ENDPOINT = 'https://prod-....logic.azure.com/workflows/.../invoke?...';
```

## 5. Verify

- Submit a test application on the site
- Confirm a new row appears with values under the correct question columns
- If it fails, check **Power Automate → Run history**

## Changing form questions later

1. Edit the form in `index.html`
2. Update `form-fields.js` (keys + labels)
3. Update `power-automate/request-schema.json`
4. Add/remove Excel columns to match
5. Update the Power Automate trigger schema and column mappings
6. Redeploy / re-save the flow

## Troubleshooting

| Problem | Fix |
|---|---|
| Wrong value in wrong column | Re-check the mapping table above — Excel headers and JSON fields are different |
| No row in Excel | Open flow run history — usually a column mapping or table name mismatch |
| Browser says submission failed | Confirm the **Response** step returns `{"ok":true}` |
