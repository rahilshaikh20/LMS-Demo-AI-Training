---
name: external-data-lms
description: >-
  Builds and updates the AI Skills 4 You LMS External Data page in React.
  Covers JSONPlaceholder users API, @axiomhq/react instrumentation, responsive
  data table, user search by name/email/phone, Red Noir UI, and PRD
  integration feed. Use when creating, editing, or reviewing ExternalData.jsx,
  ExternalDataTable, ExternalDataSearch, ExternalDataCard, or externalApi.fetchUsers.
---

# LMS External Data Skill

## Scope

Apply when working on the **External Data** route (`/external-data`) and the home-page **Industry Data** teaser (`ExternalDataCard.jsx`).

Cross-reference **HomePage skill** for home section placement; **Search skill** for External Data search textbox and partial-match filter.

## Mandatory Rules (from `.cursor/rules/ExternalData.mdc`)

## Get External data from JSON Placeholder

- For the External data module present in the application, connect to https://jsonplaceholder.typicode.com/users to get the users data
- Always use Axiom React library (@axiomhq/react) to connect to external API
- Display the data in the table format
- Follow the UI design used followed throughout.
- Always make the webtable responsive

## Business Interpretation

| Rule | Business outcome |
|------|------------------|
| JSONPlaceholder `/users` | Demo third-party REST integration with realistic user records |
| `@axiomhq/react` | Instrument fetch lifecycle via `createUseLogger` (start/success/error events) |
| Table format | Primary `/external-data` view is a responsive web table — not card grid |
| UI consistency | Red Noir palette — UIDesign skill; `PageHeader`, `Card`, `table-dark-noir` |
| Responsive table | Horizontal scroll on small screens; readable columns at 375px+ |

## PRD Alignment

| Requirement | Source | Implementation |
|-------------|--------|----------------|
| External Data nav link | PRD §4.1 | `Header.jsx` → `/external-data` |
| REST consumer demo | PRD §4.2 | JSONPlaceholder users feed |
| Public SPA page | PRD §1 | No auth gate on route |
| Home teaser | HomePage skill | `ExternalDataCard.jsx` — compact preview + link to full table |

## File Map

```
src/App.jsx                              # <Route path="external-data" element={<ExternalData />} />
src/pages/ExternalData.jsx               # Full-page module with table
src/components/external/ExternalDataTable.jsx
src/components/external/ExternalDataSearch.jsx   # Search skill
src/utils/filterExternalUsers.js               # Search skill
src/components/home/ExternalDataCard.jsx # Home preview (optional compact table)
src/hooks/useExternalUsers.js            # @axiomhq/react logger + fetch hook
src/lib/axiom/client.js                  # createUseLogger setup
src/services/api.js                      # externalApi.fetchUsers()
```

## API Contract

**Endpoint:** `GET https://jsonplaceholder.typicode.com/users`

**Displayed columns (recommended):**

| Column | JSON field |
|--------|------------|
| ID | `id` |
| Name | `name` |
| Username | `username` |
| Email | `email` |
| Phone | `phone` |
| Company | `company.name` |
| City | `address.city` |

Provide **fallback data** when the live API fails (same shape) and label source as `Live` vs `Fallback`.

## @axiomhq/react Integration

Per ExternalData.mdc, wire `@axiomhq/react` in the data-fetch hook:

```javascript
// src/lib/axiom/client.js
import { Logger, ConsoleTransport } from '@axiomhq/logging'
import { createUseLogger } from '@axiomhq/react'

export const logger = new Logger({ transports: [new ConsoleTransport()] })
export const useLogger = createUseLogger(logger)
```

```javascript
// useExternalUsers.js — log fetch start, success, error
const log = useLogger()
log.info('external-data:fetch-start', { endpoint: '/users' })
```

Production: add `AxiomJSTransport` with token + dataset when Axiom credentials are available.

HTTP transport for JSONPlaceholder remains in `externalApi.fetchUsers()` (Axios).

## Design Standards (Red Noir — UIDesign skill)

- Page: black, `pt-28`, `Container max-w-[1400px]`
- Table card: `Card` / `card-noir`
- Table: `Table responsive table-dark-noir`
- Loading/errors: zinc muted text; `text-accent` for actions

## Workflow

1. Read `ExternalData.mdc`, affected page/components, and `externalApi`.
2. Ensure `/users` endpoint and table columns match contract.
3. Confirm `@axiomhq/react` logger fires on fetch lifecycle.
4. Confirm responsive table on mobile and desktop.
5. Run `npm run build` && `npm run dev`.
6. Manual tests:
   - [ ] `/external-data` loads user table from JSONPlaceholder
   - [ ] Table scrolls horizontally on narrow viewports
   - [ ] Fallback data shown when API blocked
   - [ ] Red Noir styling matches rest of SPA
   - [ ] Home `ExternalDataCard` links or previews external data
   - [ ] Search filters by name, email, phone with partial match (Search skill)

## Do Not

- Fetch `/posts` on the External Data page (rule requires `/users`).
- Replace the table with card-only layout on `/external-data`.
- Skip `@axiomhq/react` instrumentation in the fetch hook.
- Use non-responsive tables without `Table responsive`.
- Break SPA routing or global nav link.

## Examples

See [examples.md](examples.md) for hook, table, and API snippets.
