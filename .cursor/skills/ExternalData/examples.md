# External Data Examples

## Axiom client setup

```javascript
// src/lib/axiom/client.js
import { Logger, ConsoleTransport } from '@axiomhq/logging'
import { createUseLogger } from '@axiomhq/react'

export const logger = new Logger({
  transports: [new ConsoleTransport()],
})

export const useLogger = createUseLogger(logger)
```

## externalApi.fetchUsers

```javascript
// api.js
const FALLBACK_USERS = [
  { id: 1, name: 'Jane Cooper', username: 'Bret', email: 'Sincere@april.biz', phone: '1-770-736-8031', company: { name: 'Romaguera-Crona' }, address: { city: 'Gwenborough' } },
]

export const externalApi = {
  async fetchUsers() {
    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/users')
      return { data: response.data, source: 'live' }
    } catch {
      await delay(300)
      return { data: FALLBACK_USERS, source: 'fallback' }
    }
  },
}
```

## useExternalUsers hook

```javascript
import { useEffect, useState } from 'react'
import { useLogger } from '../lib/axiom/client'
import { externalApi } from '../services/api'

export default function useExternalUsers() {
  const log = useLogger()
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [source, setSource] = useState('')

  useEffect(() => {
    log.info('external-data:fetch-start', { endpoint: '/users' })
    externalApi
      .fetchUsers()
      .then(({ data, source: src }) => {
        setUsers(data)
        setSource(src)
        log.info('external-data:fetch-success', { count: data.length, source: src })
      })
      .catch((err) => {
        setError(err.message || 'Unable to load external data.')
        log.error('external-data:fetch-error', { message: err.message })
      })
      .finally(() => setLoading(false))
  }, [log])

  return { users, loading, error, source }
}
```

## Responsive table

```jsx
import { Table } from 'react-bootstrap'
import Card from '../ui/Card'

export default function ExternalDataTable({ users, source }) {
  return (
    <Card className="!bg-cream">
      <p className="label-upper mb-4 text-forest/50">
        Data source: {source === 'live' ? 'JSONPlaceholder API (Live)' : 'Fallback Cache'}
      </p>
      <Table responsive className="font-body text-sm text-forest">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Username</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Company</th>
            <th>City</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.username}</td>
              <td>{user.email}</td>
              <td>{user.phone}</td>
              <td>{user.company?.name}</td>
              <td>{user.address?.city}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Card>
  )
}
```

## ExternalData page

```jsx
export default function ExternalData() {
  const { users, loading, error, source } = useExternalUsers()

  return (
    <section className="bg-sage px-4 pb-20 pt-28 sm:px-6">
      <Container className="max-w-[1400px]">
        <PageHeader
          label="Integration"
          title="External Data"
          description="Live REST API consumer — JSONPlaceholder users via @axiomhq/react instrumentation."
        />
        <Reveal>
          {loading && <p className="label-upper text-forest/50">Fetching external data...</p>}
          {error && <p className="font-body text-sm text-red-700" role="alert">{error}</p>}
          {!loading && !error && <ExternalDataTable users={users} source={source} />}
        </Reveal>
      </Container>
    </section>
  )
}
```

## Manual verification

```
1. Open /external-data → table shows 10 JSONPlaceholder users
2. Resize to mobile → table scrolls horizontally
3. DevTools console → Axiom logger events on fetch start/success
4. Block network → fallback users still render with Fallback label
5. Home Industry Data section → preview or link to full table
```
