---
name: external-data-search-lms
description: >-
  Adds user search to the AI Skills 4 You LMS External Data module. Covers
  search textbox on /external-data, partial match by Name, Email, or Phone,
  Red Noir UI, and filtered table results. Use when creating or reviewing
  ExternalDataSearch, filterExternalUsers, or Search.mdc on the external data page.
---

# LMS External Data Search Skill

## Scope

Apply when working on **search** within the **External Data** module (`/external-data`).

Cross-reference **External Data skill** for JSONPlaceholder fetch, table layout, and `@axiomhq/react` instrumentation.

## Mandatory Rules (from `.cursor/rules/Search.mdc`)

## Search users

- Implement a Serch engine textbox on the 'External Data module'
- User should be able to search by Name, Email or Phonenumber. ADd placeholder for User should be able to search by Name, Email or Phonenumber.
- Display results even if the string matches partial string

## Business Interpretation

| Rule | Business outcome |
|------|------------------|
| Search textbox on External Data module | Search input appears on `/external-data` above the user table |
| Search by Name, Email, Phone | Filter checks only those three fields — not username, company, or city |
| Placeholder text | Exact copy: `User should be able to search by Name, Email or Phonenumber.` |
| Partial match | Case-insensitive substring match (`includes`); empty query shows all users |
| Live filter | Client-side filter on fetched users — no extra API call per keystroke |

## File Map

```
src/pages/ExternalData.jsx
src/components/external/ExternalDataSearch.jsx
src/components/external/ExternalDataTable.jsx
src/utils/filterExternalUsers.js
src/hooks/useExternalUsers.js              # unchanged — provides full user list
```

## Search Contract

| Input | Behavior |
|-------|----------|
| Placeholder | `User should be able to search by Name, Email or Phonenumber.` |
| Empty / whitespace | Show all users |
| Partial query | Match if query appears anywhere in `name`, `email`, or `phone` |
| No matches | Show empty table body + optional “No users match your search.” message |
| Case | Ignore case when comparing |

## Filter utility

```javascript
export function filterExternalUsers(users, query) {
  const term = query.trim().toLowerCase()
  if (!term) return users
  return users.filter((user) => {
    const name = user.name?.toLowerCase() ?? ''
    const email = user.email?.toLowerCase() ?? ''
    const phone = user.phone?.toLowerCase() ?? ''
    return name.includes(term) || email.includes(term) || phone.includes(term)
  })
}
```

## UI Standards (Red Noir — UIDesign skill)

- Search above table on `/external-data`
- Use `Input` with `.input-forest` and `text-zinc-*` labels

## Workflow

1. Read `Search.mdc` and External Data skill.
2. Add search textbox with required placeholder.
3. Wire partial-match filter on Name, Email, Phone.
4. Run `npm run build` && `npm run dev`.
5. Manual tests:
   - [ ] Search box visible on `/external-data`
   - [ ] Typing part of a name filters table
   - [ ] Typing part of email filters table
   - [ ] Typing part of phone number filters table
   - [ ] Partial match works (e.g. `jane` matches `Jane Cooper`)
   - [ ] Clearing search restores full list

## Do Not

- Require exact full-string match only.
- Search fields outside Name, Email, Phone unless user expands scope.
- Change placeholder text without updating Search.mdc.
- Move search off the External Data module page without approval.

## Examples

See [examples.md](examples.md) for search component and page wiring snippets.
