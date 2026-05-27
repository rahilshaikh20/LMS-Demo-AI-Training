---
name: contact-page-lms
description: >-
  Builds and updates the AI Skills 4 You LMS Contact page in React. Covers
  seven-field contact form, email/phone validation, MySQL Contact table persistence,
  Express API, phpMyAdmin setup, Google Maps, Red Noir UI, and contactApi.
  Use when creating or editing Contact.jsx, ContactMap, server contact routes,
  or support inquiry flows.
---

# LMS Contact Page Skill

## Scope

Apply when working on the **Contact** route (`/contact`), **Contact MySQL persistence**, and related support UI.

Cross-reference **UIDesign skill** for Red Noir styling.

## Mandatory Rules (from `.cursor/rules/ContactUs.mdc`)

## Contact Us

- Contact Us module should have form with Name, Designation, Location, Subject, Message, Email and Phone
- Validation should be added for Email and Phone number. Use standard business checks for both.
- Create a 'Contact' Table in MYSQL and update the user data from contact us form to the table. Create Id as Primary key
- For Database connection use: http://localhost/phpmyadmin/index.php
- Create the Contact table under 'mysql'-> Tables and connect with the application
- ContactUs module Should have a google map integrated location as well with the below adress
- Use contact us Address as "Address: AWFIS 1st floor, Bhairava Milestone, Road No. 16, Neheru Nagar, Wagle Industrial Estate, Thane West, Thane, Maharashtra 400604"

## Business Interpretation

| Rule | Business outcome |
|------|------------------|
| Seven form fields | Name, Designation, Location, Subject, Message, Email, Phone — all required |
| Email / Phone validation | Client + server business-standard checks before insert |
| MySQL `Contact` table | `Id` AUTO_INCREMENT PRIMARY KEY; form POST persists row |
| phpMyAdmin | Admin at `http://localhost/phpmyadmin/index.php`; run `server/sql/schema.sql` |
| Google Map | Embedded map with AWFIS Thane address (`contactInfo.js`) |
| Red Noir UI | Dark cards, accent labels (UIDesign skill) |

### Official office address

```
AWFIS 1st floor, Bhairava Milestone, Road No. 16, Neheru Nagar, Wagle Industrial Estate, Thane West, Thane, Maharashtra 400604
```

## MySQL Schema

Database: `lms_portal` (create via phpMyAdmin)

```sql
CREATE TABLE Contact (
  Id INT AUTO_INCREMENT PRIMARY KEY,
  Name VARCHAR(100) NOT NULL,
  Designation VARCHAR(100) NOT NULL,
  Location VARCHAR(150) NOT NULL,
  Subject VARCHAR(200) NOT NULL,
  Message TEXT NOT NULL,
  Email VARCHAR(150) NOT NULL,
  Phone VARCHAR(30) NOT NULL,
  CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

Full script: `server/sql/schema.sql`

## Architecture

```
Contact.jsx (form + validation)
       │
       ▼ POST /api/contact
server/index.js (Express + mysql2)
       │
       ▼ INSERT
MySQL lms_portal.Contact
```

### File Map

```
src/pages/Contact.jsx
src/components/contact/ContactMap.jsx
src/data/contactInfo.js
src/utils/contactValidation.js
src/services/api.js                    # contactApi.submit → POST /api/contact
server/index.js                        # Express API
server/db.js                           # mysql2 pool
server/validation.js                   # server-side validation
server/sql/schema.sql
.env.example                           # DB_HOST, DB_USER, DB_PASSWORD, DB_NAME
vite.config.js                         # proxy /api/contact → localhost:3001
```

### Form Contract

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| name | text | yes | non-empty |
| designation | text | yes | non-empty |
| location | text | yes | non-empty |
| subject | text | yes | non-empty |
| message | textarea | yes | non-empty |
| email | email | yes | `^[^\s@]+@[^\s@]+\.[^\s@]{2,}$` |
| phone | tel | yes | 10–15 digits; `+`, spaces, `-`, `()` allowed |

```javascript
await contactApi.submit(form)  // returns { data: { id, status, message } }
```

### Environment (`.env`)

```
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=lms_portal
PORT=3001
```

### Dev workflow

```bash
# 1. Import server/sql/schema.sql in phpMyAdmin
# 2. Copy .env.example → .env and set MySQL credentials
npm install
npm run dev:server    # terminal 1 — API on :3001
npm run dev           # terminal 2 — Vite SPA
```

## Page Layout

1. **PageHeader** — Contact Us title + MySQL note
2. **Row 1** — Form (lg: 7) + Email / Phone / Address cards (lg: 5)
3. **Row 2** — **ContactMap** (Google Maps embed)

## Design Checklist (Red Noir — UIDesign skill)

- [ ] Form + map in `card-noir` / `!bg-zinc-900/40`
- [ ] Accent labels; `role="alert"` on validation errors
- [ ] Success shows MySQL reference `Id`
- [ ] Responsive two-column form fields on `sm:` breakpoint

## Workflow

1. Read `ContactUs.mdc`, this skill, `Contact.jsx`, `server/`.
2. Ensure MySQL table exists via phpMyAdmin.
3. Start API server before testing form submit.
4. Run `npm run build` && manual test at `/contact`.
5. Manual tests:
   - [ ] All seven fields required
   - [ ] Invalid email/phone rejected client-side
   - [ ] Valid submit → row in `Contact` table (verify in phpMyAdmin)
   - [ ] Map shows Thane address
   - [ ] Mobile layout OK

## Do Not

- Remove MySQL persistence without approval.
- Skip email/phone validation on client or server.
- Omit Designation, Location, or Phone from form.
- Hardcode address outside `contactInfo.js`.
- Gate Contact behind authentication.

## Examples

See [examples.md](examples.md) for validation, API, schema, and form snippets.
