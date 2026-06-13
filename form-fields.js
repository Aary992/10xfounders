/**
 * Canonical application form fields.
 * Supabase columns use `dbKey`.
 * The site form submits using `key`.
 *
 * If you add or change a form question, update this file first,
 * then update index.html, supabase/schema.sql, and FORM_FIELDS.md.
 */
window.TENX_FORM_FIELDS = [
    { key: 'submittedAt', dbKey: 'submitted_at', label: 'Submitted at', auto: true },
    { key: 'name', dbKey: 'name', label: 'Full name', type: 'text', required: true },
    { key: 'email', dbKey: 'email', label: 'Email', type: 'email', required: true },
    { key: 'phone', dbKey: 'phone', label: 'Phone / WhatsApp', type: 'tel', required: true },
    { key: 'startup', dbKey: 'startup', label: 'Startup / company', type: 'text', required: true },
    { key: 'industry', dbKey: 'industry', label: 'Industry', type: 'text', required: true },
    { key: 'social', dbKey: 'social', label: 'LinkedIn / Instagram', type: 'url', required: true },
    { key: 'stage', dbKey: 'stage', label: 'Current stage', type: 'text', required: false },
    { key: 'referral', dbKey: 'referral', label: 'Referral name or code', type: 'text', required: false },
    { key: 'why', dbKey: 'why', label: 'Why should you be in the room?', type: 'textarea', required: true }
];

window.TENX_FORM_FIELD_MAP = Object.fromEntries(
    window.TENX_FORM_FIELDS.map((field) => [field.key, field])
);

window.TENX_FORM_LABEL_TO_KEY = Object.fromEntries(
    window.TENX_FORM_FIELDS.flatMap((field) => [
        [field.label, field.key],
        [field.key, field.key]
    ])
);

window.buildSupabaseRecord = function buildSupabaseRecord(formPayload) {
    const record = {};

    for (const field of window.TENX_FORM_FIELDS) {
        const value = formPayload[field.key];

        if (field.auto) {
            record[field.dbKey] = value || new Date().toISOString();
            continue;
        }

        record[field.dbKey] = value && String(value).trim() ? value : null;
    }

    return record;
};
