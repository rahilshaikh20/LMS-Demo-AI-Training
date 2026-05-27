# LMS-Demo-with-AI

AI Skills 4 You LMS Portal — a React single-page application with admin, login, courses, contact (MySQL), external data, and activity modules.

## Project structure

- `lms-portal/` — React + Vite frontend and Express/MySQL contact API
- `.cursor/` — Cursor rules and agent skills for LMS development

## Quick start

```bash
cd lms-portal
npm install
npm run dev
```

Ensure MySQL is running. Import `lms-portal/server/sql/schema.sql` in phpMyAdmin if needed.

## Demo credentials

| Role    | User ID  | Password |
|---------|----------|----------|
| Student | student  | password |
| Faculty | faculty  | password |
| Admin   | admin    | password |

## Tech stack

- React 19, Vite, React Router, Bootstrap, Tailwind CSS v4
- Express, mysql2 (Contact form persistence)
- Recharts (Admin enrollment chart)
- JSONPlaceholder / Fake REST API integrations
