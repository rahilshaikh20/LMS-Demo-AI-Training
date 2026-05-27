---
name: activity-module-lms
description: >-
  Builds and updates the AI Skills 4 You LMS Activity page in React. Covers
  Header nav link, Find activity search by ID, Fake REST API integration,
  Swagger API endpoint, responsive result table, and Red Noir UI. Use when
  creating or reviewing Activity.jsx, ActivitySearch, ActivityResultTable,
  or activityApi.
---

# LMS Activity Module Skill

## Scope

Apply when working on the **Activity** route (`/activity`) — search Fake REST API activities by ID and display JSON results in a table.

Cross-reference **UIDesign skill** for Red Noir styling.

## Mandatory Rules (from `.cursor/rules/Activity.mdc`)

## Activity module logic

- Create a new 'Activity' module in Header along with Home, Courses, Login etc
- On clicking on 'Activity' it should navigate to a new Activity page.
- Page should have a Search option 'Find activity' where you can search for activity by ID
- On cliking on submit, application to be directed to SWagger: "https://fakerestapi.azurewebsites.net/index.html". From swagger URL it should hit the endpoint "/api/v1/Activities/{id}" and serch by {id} from user input on activity screen.
- The JSON ouput from the above endpoint should be displayed on the Activity page in tabular format
- Always make the webtable responsive

## Business Interpretation

| Rule | Business outcome |
|------|------------------|
| Header **Activity** link | `Header.jsx` → `/activity` (desktop nav + mobile Offcanvas) |
| Activity page | Public SPA route; search form + results table |
| Find activity | Label on search control; user enters numeric **activity ID** |
| Swagger / Fake REST API | Docs: `https://fakerestapi.azurewebsites.net/index.html` |
| API call | `GET /api/v1/Activities/{id}` on submit (not full-page redirect) |
| Tabular JSON | Render activity object as responsive Bootstrap table |
| Responsive | `Table responsive` + `table-dark-noir` |

## API Contract

**Base:** `https://fakerestapi.azurewebsites.net`

**Endpoint:** `GET /api/v1/Activities/{id}`

**Example response:**

```json
{
  "id": 1,
  "title": "Activity 1",
  "dueDate": "2021-08-04T08:27:56.807",
  "completed": true
}
```

**Dev proxy:** `/api/fakerest` → `fakerestapi.azurewebsites.net` (Vite `server.proxy`)

```javascript
export const activityApi = {
  async getById(id) {
    // GET .../api/v1/Activities/{id}
    return { data: activityObject, source: 'live' }
  },
}
```

Display as **Field | Value** table (one row per JSON property) or single-row multi-column table — prefer Field | Value for clarity.

## File Map

```
src/App.jsx                              # <Route path="activity" element={<Activity />} />
src/pages/Activity.jsx
src/components/activity/ActivitySearch.jsx
src/components/activity/ActivityResultTable.jsx
src/services/api.js                      # activityApi.getById()
vite.config.js                           # /api/fakerest proxy
src/components/layout/Header.jsx         # Activity nav link
```

## Page Layout

1. **PageHeader** — Integration label, Activity title, description with Swagger link.
2. **ActivitySearch** — ID input, label **Find activity**, Submit button.
3. **ActivityResultTable** — shown after successful fetch; loading/error states above.
4. `pt-28` for fixed header clearance.

## Design Standards (Red Noir — UIDesign skill)

- Page over `NoirBackground`; cards `card-noir` / `!bg-zinc-900/40`
- Search: `.input-forest`; submit: `.btn-forest-primary`
- Table: `Table responsive table-dark-noir`
- Swagger reference link: `text-accent`, opens in new tab
- Errors: `role="alert"`, zinc/red text

## Workflow

1. Read `Activity.mdc`, this skill, `Activity.jsx`, `activityApi`.
2. Add Header link and route.
3. Wire search submit → `activityApi.getById(id)`.
4. Render JSON in responsive table.
5. Run `npm run build` && `npm run dev`.
6. Manual tests:
   - [ ] Header **Activity** → `/activity`
   - [ ] Submit ID `1` → table shows activity fields
   - [ ] Invalid ID shows error
   - [ ] Swagger doc link opens Fake REST API docs
   - [ ] Table responsive on mobile

## Do Not

- Navigate away from SPA on submit (fetch API in place).
- Use a different API base URL without rule update.
- Display raw JSON blob only — must use table format.
- Omit Header nav link.
- Skip responsive table wrapper.

## Examples

See [examples.md](examples.md) for API, search form, and table snippets.
