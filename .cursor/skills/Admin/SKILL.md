---
name: admin-dashboard-lms
description: >-
  Builds and updates the AI Skills 4 You LMS Admin dashboard in React.
  Covers protected admin route, dynamic course enrollment bar chart with
  Refresh button, user/course CRUD (add and edit), users.json and
  courses.json persistence, registration user sync, Red Noir UI,
  chart auto-refresh, and PRD §5.3. Use when creating or reviewing
  AdminDashboard.jsx, CourseEnrollmentChart, CourseCrudPanel,
  UserManagementPanel, users.json, courses.json, or admin analytics.
---

# LMS Admin Dashboard Skill

## Scope

Apply when working on the **Admin dashboard** (`/dashboard/admin`) and admin-only UI.

Cross-reference **Login skill** for auth, registration user sync, RBAC, and `ProtectedRoute`.

## Mandatory Rules (from `.cursor/rules/Admin.mdc`)

- A user with Admin login should have a dashboard to make a compare chart.
- Compare the Course Enrolment status with Bar Chart. Bar chart should compare the courses with the total number of users enrolled
- Use colors and design pattern to compliment existing application
- Admin should be able to add course from the "Course CRUD" section under available under admin dashboard "/dashboard/admin"
- Always display the newly created users from Registration module under admin dashboard "/dashboard/admin" in "User Management" section
- Admin should be allowed to edit the users and courses from the admin dashboard
- The bar chart should be dynamic and should be able to refresh when new data is added either from admin dashboard (like creating or updating existing users and /or courses)
- The bar chart should also be able to refresh when new user registers
- Create a new Refresh button on the top right to refresh the Bar chart
- Store all the CRUD operations on users and courses in a local `users.json` and `courses.json` file respectively

## Business Interpretation

| Rule | Business outcome |
|------|------------------|
| Enrollment bar chart | Admin compares **each course** vs **total enrolled users** at a glance |
| Design consistency | Admin UI matches Red Noir SPA — see UIDesign skill |
| Add course | Admin can grow catalog without developer intervention |
| Registration sync | Self-registered users appear in User Management immediately |
| Edit users & courses | Admin maintains roster and catalog from one console |
| Dynamic chart | Chart reflects live backend data — not stale mock values |
| Registration refresh | New public registration updates admin analytics without reload |
| Refresh button | Admin manually re-fetches chart data (top-right of chart card) |
| `users.json` CRUD | All user add/edit from User Management **persists** to `src/data/users.json` |
| `courses.json` CRUD | All course add/edit from Course CRUD **persists** to `src/data/courses.json` |

## PRD Alignment

| Requirement | Source | Implementation |
|-------------|--------|----------------|
| Admin dashboard | PRD §5.3 | `AdminDashboard.jsx` |
| Full CRUD suite | PRD §5.3 | `CourseCrudPanel` — add **and edit** courses |
| User management | PRD §5.3, Login.mdc | `UserManagementPanel` — add/edit Faculty & Student |
| Registration visibility | Login.mdc | Shared `users.json` store |
| User persistence | Admin.mdc, Login.mdc | `userApi` → `saveUsers()` |
| Course persistence | Admin.mdc, Login.mdc | `courseApi` → `saveCourses()` |
| Role-based access | PRD §6 | `ProtectedRoute allowedRoles={['admin']}` |
| Responsive SPA | PRD §1, §6 | React Router; Bootstrap/Tailwind grid |

## File Map

```
src/App.jsx
src/pages/dashboards/AdminDashboard.jsx
src/components/admin/CourseEnrollmentChart.jsx   # Bar chart + Refresh button
src/components/admin/CourseCrudPanel.jsx         # Add/edit courses
src/components/users/UserManagementPanel.jsx     # Add/edit users (Login skill)
src/context/AuthContext.jsx
src/services/api.js                              # courseApi, userApi, registrationApi
src/services/dataStore.js                        # load/save users.json & courses.json
src/data/users.json                              # user CRUD persistence (Login skill)
src/data/courses.json                            # course CRUD persistence
src/utils/passwordPolicy.js
src/utils/authCrypto.js
src/utils/lmsEvents.js                           # chart refresh events
```

## Local JSON persistence (Admin.mdc + Login.mdc)

| File | Scope | Write triggers |
|------|-------|----------------|
| `src/data/users.json` | All user records (seed + registration + admin/faculty CRUD) | `registrationApi.register`, `userApi.create`, `userApi.update` |
| `src/data/courses.json` | All course records (catalog + enrollments + status) | `courseApi.create`, `courseApi.update`, enrollment sync on user register |

### `courses.json` schema

```json
[
  {
    "code": "C1",
    "title": "MERN Full Stack Development",
    "category": "MERN",
    "price": 299,
    "status": "Published",
    "enrollments": 342
  }
]
```

### Persistence rules

- **Load on startup:** `loadUsers()` / `loadCourses()` hydrate in-memory state from JSON seed (+ `localStorage` overlay in SPA mock).
- **Save on every mutation:** Admin Course CRUD and User Management must call `saveCourses()` / `saveUsers()` after successful create/update.
- **Chart reads live data:** `courseApi.getEnrollmentStats()` reads from persisted course store — not hardcoded JSX values.
- **Never** maintain a separate admin-only course array that skips `courses.json`.

See Login skill for `users.json` schema and SPA persistence note.

## Admin Dashboard Section Order

1. **PageHeader** — Admin Console welcome
2. **Summary KPIs** — users, courses (optional revenue/API cards)
3. **Course Enrollment Bar Chart** — required; Refresh button top-right
4. **User Management** — registered + admin-created users
5. **Course CRUD** — add and edit courses

## Course Enrollment Bar Chart

### Purpose

Compare **courses** (category axis) with **total users enrolled** per course (value axis). This is the primary Admin analytics view per Admin.mdc.

### Data contract

```javascript
// courseApi.getEnrollmentStats()
[
  { code: 'C1', title: 'MERN Full Stack', enrollments: 342, status: 'Published' },
  { code: 'C2', title: 'MEAN Enterprise', enrollments: 218, status: 'Published' },
]
```

- `enrollments` = total users enrolled in that course
- Derive from **`courses.json`** via `courseApi` — **never hardcode in JSX**
- When users register with a `track`, increment matching course enrollment in `courses.json` and call `saveCourses()`

### Chart requirements

| Aspect | Standard |
|--------|----------|
| Type | **Bar chart** (Recharts recommended) |
| X-axis | Course code or title |
| Y-axis | Total enrolled users |
| Colors | Published `#ef233c`, Draft `#71717a`, Archived `#52525b` by status |
| Refresh button | Top-right of chart card; label **Refresh**; re-calls `getEnrollmentStats()` |
| Auto-refresh | Increment `refreshKey` when users/courses added or edited |
| Registration | Registration success triggers chart refresh (via shared key or event) |
| Loading / empty | Show loading label; handle empty dataset gracefully |
| Responsive | `ResponsiveContainer`; readable at 375px+ |

### Refresh architecture (best practice)

```javascript
// AdminDashboard.jsx — single source of refresh
const [chartRefreshKey, setChartRefreshKey] = useState(0)
const bumpChart = () => setChartRefreshKey((k) => k + 1)

<CourseEnrollmentChart refreshKey={chartRefreshKey} onManualRefresh={bumpChart} />
<UserManagementPanel onDataChange={bumpChart} />
<CourseCrudPanel onDataChange={bumpChart} />
```

Manual Refresh button inside chart header calls the same fetch logic.

## User Management (Login skill integration)

- **Always show** users from `users.json` (registration + admin/faculty CRUD)
- Admin can **add** and **edit** Faculty & Student
- Table columns: User ID, Name, Role, Email, Status, Actions (Track optional for admin)
- Edit form pre-fills existing record; User ID locked on edit
- After add/edit → `saveUsers()` then call `onDataChange()` to refresh chart if enrollments tied to users

## Course CRUD

Admin must **add** and **edit** courses at `/dashboard/admin`.

| Field | Required | Notes |
|-------|----------|-------|
| code | yes | Unique; uppercase normalized |
| title | yes | |
| category | yes | MEAN / MERN / DevOps |
| price | yes | Numeric |
| status | yes | Published / Draft |
| enrollments | edit | Admin may adjust enrolled count on edit |

### API

```javascript
courseApi.create(payload)        // push to courses[], saveCourses()
courseApi.update(code, payload)  // edit course including enrollments, saveCourses()
courseApi.getEnrollmentStats()   // read from courses.json-backed store
courseApi.getAll()               // list from courses.json-backed store

userApi.create / userApi.update  // saveUsers() — see Login skill
```

After create/update → persist JSON → refresh course table **and** bar chart.

## Design Standards (Red Noir — UIDesign skill)

- Page: black / `bg-zinc-950`; cards: `card-noir` / `!bg-zinc-900/40`
- Typography: `.font-display` (Manrope), `.label-upper`, `.font-body` (Inter)
- Forms: `.input-forest`, `.btn-forest-primary`, `.btn-forest-secondary`
- Containers: `card-noir`, `Reveal` scroll animation
- Refresh button: `.btn-forest-secondary`, top-right in chart card
- Chart on dark card; red accent bars

## Security & Non-Functional

| Area | Guideline |
|------|-----------|
| Access | Admin route only; enforce in UI **and** API |
| Data | Chart and CRUD read from `courses.json` / `users.json`; no client-only totals |
| Performance | Debounce rapid refresh clicks; show loading during fetch |
| Accessibility | Refresh button has clear label; chart has text alternative in tooltip |
| Extensibility | Chart data service swappable for real `/api/admin/enrollments` |

## Workflow

1. Read `Admin.mdc`, Login skill, PRD §5.3, affected admin components.
2. Implement bar chart with enrollment comparison + top-right Refresh.
3. Wire auto-refresh on user/course CRUD and registration.
4. Confirm all CRUD writes persist to `users.json` and `courses.json`.
5. Confirm registered users appear in User Management.
6. Run `npm run build` and `npm run dev`.
7. Manual test checklist:
   - [ ] Admin login → `/dashboard/admin`
   - [ ] Bar chart shows courses vs enrolled users
   - [ ] Refresh button re-fetches chart data
   - [ ] Add/edit course → saved in `courses.json` (or localStorage mirror)
   - [ ] Add/edit user → saved in `users.json` (or localStorage mirror)
   - [ ] Register new user → visible in User Management
   - [ ] Register new user → chart refreshes
   - [ ] Red Noir styling consistent (UIDesign skill)
   - [ ] Mobile + desktop layout OK

## Do Not

- Remove enrollment bar chart or Refresh button without approval.
- Use pie/line chart as primary comparison (Admin.mdc requires bar chart).
- Hardcode chart data or course arrays in JSX (must use `courses.json`).
- Maintain separate user/course lists excluding JSON persistence.
- Skip `saveUsers()` / `saveCourses()` after admin CRUD.
- Ship non-functional Add/Edit buttons.
- Expose admin dashboard publicly.
- Break SPA routing.

## Examples

See [examples.md](examples.md) for chart Refresh button, CRUD edit flows, and refresh wiring.
