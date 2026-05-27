---
name: login-module-lms
description: >-
  Builds and updates the AI Skills 4 You LMS login, logout, registration,
  and role-based user management in React. Covers Sign In, Registration
  with User ID and password policy, users.json persistence, admin User
  Management sync, RBAC, AuthContext, ProtectedRoute, dashboards, and Red Noir UI. Use when creating or reviewing SignIn.jsx, Registration.jsx,
  auth flows, Header toggle, users.json, or dashboard user management.
---

# LMS Login Module Skill

## Scope

Apply when working on **Sign In**, **Logout**, **Registration**, session state, auth-gated routes, or **role-based user management**.

Cross-reference **Admin skill** for User Management display, course CRUD, and chart refresh after registration.

## Mandatory Rules (from `.cursor/rules/Login.mdc`)

### Login Module Creation

- On succesfull login, The login button should automatically switch to a logout button.
- On clicking the logout button user should be logged out. The button name should be switched to Sihn In again.

**Interpretation:**

| Auth state | Header button |
|------------|---------------|
| Logged out | **Sign In** → `/sign-in` |
| Logged in | **Logout** (Sign In hidden) |
| After logout | Restore **Sign In**; redirect to `/` |

Works on desktop nav and mobile Offcanvas.

### Registration

- ALways use the PRD document under rules for reference
- Registration module should take a input as a dropdown with value as "student" and "faculty"
- Add a user ID field
- Registration module should have full name, phone, email and Preferred Track
- Add a password field and apply business standards and best password policy practices
- Create a new user and save the user and password details in the backend.
- The newly created user should be able to login successfuly with the new credentials
- The newly created user should be available under admin dashboard "/dashboard/admin" in "User Management" section
- Store all the users creds in a local `users.json` file
- Store all the courses related information in a local `courses.json` file

**Interpretation:**

| Rule | Business outcome |
|------|------------------|
| `users.json` | Single local file for **all user records** — seed accounts, registration, and admin/faculty user CRUD |
| `courses.json` | Single local file for **all course records** — catalog data used by courses pages and admin CRUD |
| User creds | Store **hashed** passwords only in `users.json`; never plain-text |
| CRUD sync | Every user create/update (Registration, User Management) **writes back** to `users.json` |

### Login Module Functionality

- Make the Login Page Responsive
- Login component is the part of Single Page Application
- Maintain the dashboard for Student, Faculty & Admin

### Role-Based User Management Conditions

- Restrict the student to Add the Faculty & Admin. Student should not be able to Add the Faculty & Admin
- Admin Can add and edit the Faculty & student
- Faculty can add & edit the student

## PRD Alignment

| Requirement | Source | Implementation |
|-------------|--------|----------------|
| Sign-In | PRD §4.3 | User ID + Password |
| Token auth | PRD §4.3 | `authApi.login()` |
| Registration | PRD §4.4.B | `Registration.jsx` |
| Dashboards | PRD §5 | Student / Faculty / Admin routes |
| Registration CTA | PRD §4.3 | "Sign Here" → `/registration` |
| Global nav | PRD §4.1 | Sign In ↔ Logout in Header |
| Admin user mgmt | PRD §5.3, Login.mdc | Registered users in User Management |
| Local user store | Login.mdc | `src/data/users.json` |
| Local course store | Login.mdc | `src/data/courses.json` |
| Security | PRD §6 | ProtectedRoute + API RBAC |

## Architecture (best practice)

```
users.json (seed + persisted CRUD)
        │
        ▼
Registration ──► userApi / registrationApi ──► saveUsers() ──► users.json
        │                    ▲
        │                    │
        └──── authApi.login()┘
                        │
              Admin / Faculty User Management panel

courses.json ◄── courseApi (read + CRUD) ◄── Admin Course CRUD / catalog pages
```

**Single source of truth:** `users.json` for users; `courses.json` for courses. Never duplicate parallel in-memory lists that bypass JSON persistence.

### SPA persistence note

A browser SPA cannot write to the repo filesystem directly. Use one of:

1. **Recommended (mock):** Load seed from `src/data/users.json` and `src/data/courses.json`; persist mutations to `localStorage` (same schema); hydrate on app start.
2. **Production:** Replace JSON helpers with REST endpoints that read/write server-side JSON or a database.

The **data contract and file paths** remain `users.json` / `courses.json` regardless of transport.

## File Map

```
src/pages/SignIn.jsx
src/pages/Registration.jsx
src/components/layout/Header.jsx
src/components/ui/ProtectedRoute.jsx
src/context/AuthContext.jsx
src/components/users/UserManagementPanel.jsx
src/services/api.js                    # authApi, registrationApi, userApi, courseApi
src/services/dataStore.js              # load/save users.json & courses.json (or localStorage mirror)
src/utils/passwordPolicy.js
src/utils/authCrypto.js
src/data/users.json                    # all user creds + profile fields (hashed passwords)
src/data/courses.json                  # all course catalog + enrollment fields
src/data/tracks.json
src/pages/dashboards/StudentDashboard.jsx
src/pages/dashboards/FacultyDashboard.jsx
src/pages/dashboards/AdminDashboard.jsx
```

## Sign In Contract

| Field | Type | Required |
|-------|------|----------|
| userId | text | yes |
| password | password | yes |

```javascript
const [form, setForm] = useState({ userId: '', password: '' })
```

**Submit:** `authApi.login` → `AuthContext.login()` → navigate to `DASHBOARD_ROUTES[role]`.

**Responsive:** mobile-first, `pt-28`, full-width submit, Bootstrap grid.

## Registration Contract

| Field | Type | Required |
|-------|------|----------|
| role | select | yes — `student`, `faculty` only |
| userId | text | yes — unique login ID |
| name | text | yes |
| phone | tel | yes |
| email | email | yes |
| track | select | yes — MEAN / MERN / DevOps |
| password | password | yes |
| confirmPassword | password | yes |

### Password policy (business standard)

| Rule | Minimum |
|------|---------|
| Length | ≥ 8 chars |
| Uppercase | 1+ |
| Lowercase | 1+ |
| Number | 1+ |
| Special | 1+ (`!@#$%^&*…`) |
| Match | password === confirmPassword |
| Blocklist | Reject `password`, `12345678`, etc. |

Validate client-side; **mirror on server** in `registrationApi.register()`.

### Backend persistence (`users.json`)

- **File:** `src/data/users.json` — array of user objects
- Hash passwords (`bcrypt`/`argon2` prod; demo hash utility OK for mock)
- Store: `userId`, `role`, `name`, `phone`, `email`, `track`, `passwordHash`, `status`
- Reject duplicate `userId` / `email`
- Never return password or `passwordHash` in API responses
- **Every write path** (`registrationApi.register`, `userApi.create`, `userApi.update`) must call `saveUsers()` to persist

```json
[
  {
    "userId": "student",
    "role": "student",
    "name": "Alex Johnson",
    "phone": "555-0100",
    "email": "alex@example.com",
    "track": "MERN",
    "status": "Active",
    "passwordHash": "<hashed>"
  }
]
```

### Course data reference (`courses.json`)

Login module does not own course CRUD, but Login.mdc requires course info in `src/data/courses.json`. Admin skill owns course CRUD persistence; Login/auth flows must **read** courses from the same file (e.g. enrollment sync on registration by track).

### Post-registration requirements

1. User can **sign in immediately** with User ID + password
2. User appears in **Admin → User Management** (`/dashboard/admin`)
3. Optional: trigger admin chart refresh (Admin skill) via shared event or refresh key

## RBAC Matrix

| Actor | Add/edit Student | Add/edit Faculty | Add/edit Admin |
|-------|-----------------|------------------|----------------|
| Student | No | No | No |
| Faculty | Yes | No | No |
| Admin | Yes | Yes | No |

Enforce in **UI and API** (`userApi.canManage`).

## AuthContext (required)

Provides `user`, `isAuthenticated`, `login()`, `logout()` so Header toggles reactively without page reload.

## API Layer

```javascript
// dataStore.js
export async function loadUsers() { /* read users.json (+ localStorage overlay) */ }
export async function saveUsers(users) { /* write users.json schema to persistent store */ }
export async function loadCourses() { /* read courses.json (+ localStorage overlay) */ }
export async function saveCourses(courses) { /* write courses.json schema to persistent store */ }

export const registrationApi = {
  async register(payload) { /* validate, hash, push, saveUsers() */ },
}
export const authApi = {
  async login(userId, password) { /* loadUsers(), verify hash */ },
}
export const userApi = {
  getAllowedRoles(creatorRole),
  async list(creatorRole) { /* loadUsers() */ },
  async create(creatorRole, payload) { /* push, saveUsers() */ },
  async update(creatorRole, userId, payload) { /* mutate, saveUsers() */ },
}
```

Demo seed accounts (not via Registration): `student` / `faculty` / `admin` — password `password`.

## Design Standards (Red Noir — UIDesign skill)

- Login: black page, form `card-noir`
- Registration: same; `.input-forest` on all fields
- Reuse `Input`, `Button`, `Card`, `Reveal`, `PageHeader`
- Errors: `role="alert"`; link accents `text-accent`
- Header Logout: `.btn-forest-secondary`

## Security Checklist

- [ ] No plain-text passwords in `users.json`, logs, or API responses
- [ ] All user CRUD persists to `users.json` (or localStorage mirror with same schema)
- [ ] Course reads use `courses.json` — no hardcoded course arrays in components
- [ ] Protected dashboards use `ProtectedRoute`
- [ ] RBAC checked in API, not UI alone
- [ ] Generic login failure message (no user enumeration)
- [ ] Registration cannot create Admin role

## Workflow

1. Read `Login.mdc`, PRD §4.3–§5, Admin skill (user sync).
2. Verify Sign In ↔ Logout toggle.
3. Verify Registration fields + password policy.
4. Verify `users.json` is loaded on startup and updated on register/user CRUD.
5. Verify login reads from persisted users; admin User Management reflects same file.
6. Verify RBAC on dashboards.
7. Run `npm run build` && `npm run dev`.
8. Manual tests:
   - [ ] Register → user persisted in `users.json` (or localStorage mirror)
   - [ ] Register → login → correct dashboard
   - [ ] Registered user in Admin User Management
   - [ ] Weak/duplicate password rejected
   - [ ] Admin add/edit users; Faculty edit students only
   - [ ] Student has no user management UI
   - [ ] Responsive Sign In + Registration

## Do Not

- Show Sign In and Logout together when authenticated.
- Store plain passwords in `users.json`, localStorage, or DB.
- Use separate user lists for Registration vs User Management (bypassing `users.json`).
- Hardcode user arrays in `api.js` instead of loading from `users.json`.
- Allow public Admin self-registration.
- Skip post-registration login test.
- Hardcode `DASHBOARD_ROUTES` in multiple files.
- Break SPA routing.

## Examples

See [examples.md](examples.md) for SignIn, Registration, AuthContext, RBAC, and admin sync snippets.
