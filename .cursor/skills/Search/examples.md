# External Data Search Examples

## filterExternalUsers

```javascript
// src/utils/filterExternalUsers.js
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

## ExternalDataSearch

```jsx
import Input from '../ui/Input'

const SEARCH_PLACEHOLDER = 'User should be able to search by Name, Email or Phonenumber.'

export default function ExternalDataSearch({ value, onChange, resultCount, totalCount }) {
  return (
    <div className="mb-4">
      <Input
        label="Search"
        name="search"
        value={value}
        onChange={onChange}
        placeholder={SEARCH_PLACEHOLDER}
      />
      {value.trim() && (
        <p className="label-upper text-forest/50">
          Showing {resultCount} of {totalCount} users
        </p>
      )}
    </div>
  )
}
```

## ExternalData page with filter

```jsx
import { useMemo, useState } from 'react'
import { filterExternalUsers } from '../utils/filterExternalUsers'

export default function ExternalData() {
  const { users, loading, error, source } = useExternalUsers()
  const [search, setSearch] = useState('')

  const filteredUsers = useMemo(
    () => filterExternalUsers(users, search),
    [users, search]
  )

  const handleSearchChange = (e) => setSearch(e.target.value)

  return (
    <>
      <ExternalDataSearch
        value={search}
        onChange={handleSearchChange}
        resultCount={filteredUsers.length}
        totalCount={users.length}
      />
      <ExternalDataTable users={filteredUsers} source={source} searchQuery={search} />
    </>
  )
}
```

## Empty search results

```jsx
{users.length === 0 && searchQuery.trim() && (
  <p className="py-6 text-center font-body text-sm text-forest/70">
    No users match your search.
  </p>
)}
```

## Manual verification

```
1. /external-data → search box with required placeholder
2. Type "april" → filters by email substring
3. Type "770" → filters by phone substring
4. Type "cooper" → filters by name substring (case insensitive)
5. Clear input → all 10 users return
```
