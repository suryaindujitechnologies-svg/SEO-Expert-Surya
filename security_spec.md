# Security Specification & Payload-First Verification

## 1. Data Invariants
1. **Default-Deny Safety Net**: Every unspecified path in Firestore is denied for both reads and writes.
2. **Public vs. Private PII Separation**:
   - `projects`, `siteSettings/main`, and `services` contain non-PII public portfolio and service catalog content and are readable publicly (`get` and bounded `list`), but **never** writable by unauthenticated or non-admin users.
   - `contactSubmissions` contains client PII (`fullName`, `email`, `phone`, `projectDescription`). Unauthenticated visitors can **only** `create` a new submission with `status == 'new'`, `consentAccepted == true`, and server timestamp `createdAt == request.time`. They can **never** `get`, `list`, `update`, or `delete` any contact submission.
   - `admins` documents can only be read by the authenticated admin owner or another verified admin, and cannot be self-created by arbitrary users.
3. **Verified Admin Identity (`isAdmin()`)**:
   - Requires `request.auth != null`, `request.auth.token.email_verified == true`, and either the bootstrapped owner email (`suryadasgupta2@gmail.com`) or an existing `/admins/$(request.auth.uid)` record.
4. **Immutable Temporal & Structural Fields**:
   - `createdAt` must equal `request.time` on creation and must remain identical on update.
   - `updatedAt` must equal `request.time` on every creation and update.
   - Document path IDs must match `^[a-zA-Z0-9_-]+$` and `<= 128` characters.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Shadow Field Injection on Contact Submission**: Submitting `{ ..., isAdmin: true, role: 'superadmin' }` to `/contactSubmissions/{id}` -> **REJECTED** by `data.keys().hasOnly(...)`.
2. **Unverified Admin Email Spoof**: Signed-in user with `email: 'suryadasgupta2@gmail.com'` and `email_verified: false` attempting to read `/contactSubmissions` or write `/projects` -> **REJECTED** by `email_verified == true`.
3. **Public PII Scraping**: Anonymous or non-admin authenticated user executing `list` or `get` on `/contactSubmissions` -> **REJECTED** by `isAdmin()`.
4. **Self-Assigned Admin Escalation**: Non-admin authenticated user writing `/admins/{theirUid}` -> **REJECTED** by `isAdmin()`.
5. **Client-Forged Timestamp on Submission**: Submitting `createdAt` backdated by 1 year to `/contactSubmissions/{id}` -> **REJECTED** by `incoming().createdAt == request.time`.
6. **Consent Bypass on Contact Form**: Submitting `consentAccepted: false` -> **REJECTED** by `data.consentAccepted == true`.
7. **Status Pre-Escalation on Contact Form**: Submitting `status: 'replied'` during public creation -> **REJECTED** by `data.status == 'new'`.
8. **Path Poisoning (Oversized / Traversal ID)**: Creating `/projects/../../../etc/passwd` or 500-char ID -> **REJECTED** by `isValidId(projectId)`.
9. **Resource Exhaustion via Oversized Arrays/Strings**: Submitting `seoFocus` with 500 elements or `projectDescription` with 100KB string -> **REJECTED** by `.size()` bounds.
10. **URL Scheme XSS Injection in Project**: Admin or attacker payload setting `url: "javascript:alert(1)"` -> **REJECTED** by `data.url.matches('^https?://.+')`.
11. **Immutable `createdAt` Tampering on Update**: Updating a project with altered `createdAt` -> **REJECTED** by `incoming().createdAt == existing().createdAt`.
12. **Unauthenticated Portfolio Write**: Anonymous user attempting to `create`, `update`, or `delete` `/projects/{id}` -> **REJECTED** by `isAdmin()`.
