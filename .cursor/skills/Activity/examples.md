# Activity Module Examples

## activityApi.getById

```javascript
const FAKE_REST_PROXY = '/api/fakerest'
const FAKE_REST_DIRECT = 'https://fakerestapi.azurewebsites.net'
export const SWAGGER_DOCS_URL = 'https://fakerestapi.azurewebsites.net/index.html'

export const activityApi = {
  async getById(id) {
    const activityId = String(id).trim()
    if (!activityId || !/^\d+$/.test(activityId)) {
      throw new Error('Please enter a valid numeric activity ID.')
    }

    const base = import.meta.env.DEV ? FAKE_REST_PROXY : FAKE_REST_DIRECT
    const url = `${base}/api/v1/Activities/${activityId}`
    const response = await fetch(url, { headers: { Accept: 'application/json' } })

    if (response.status === 404) throw new Error(`Activity ${activityId} not found.`)
    if (!response.ok) throw new Error(`API returned ${response.status}.`)

    const data = await response.json()
    return { data, source: 'live' }
  },
}
```

## Vite proxy

```javascript
'/api/fakerest': {
  target: 'https://fakerestapi.azurewebsites.net',
  changeOrigin: true,
  secure: true,
  rewrite: (path) => path.replace(/^\/api\/fakerest/, ''),
},
```

## ActivitySearch form

```jsx
<form onSubmit={onSubmit} className="mb-6">
  <Input
    label="Find activity"
    name="activityId"
    type="number"
    min="1"
    value={activityId}
    onChange={(e) => setActivityId(e.target.value)}
    placeholder="Enter activity ID"
    required
  />
  <Button type="submit" disabled={loading}>
    {loading ? 'Searching...' : 'Submit'}
  </Button>
</form>
```

## ActivityResultTable (Field | Value)

```jsx
<Table responsive className="table-dark-noir mb-0 font-body text-sm text-white">
  <thead>
    <tr>
      <th>Field</th>
      <th>Value</th>
    </tr>
  </thead>
  <tbody>
    {Object.entries(activity).map(([key, value]) => (
      <tr key={key}>
        <td className="font-semibold capitalize text-zinc-400">{key}</td>
        <td>{typeof value === 'object' ? JSON.stringify(value) : String(value)}</td>
      </tr>
    ))}
  </tbody>
</Table>
```

## Activity page submit handler

```jsx
const handleSearch = async (e) => {
  e.preventDefault()
  setError('')
  setLoading(true)
  setActivity(null)
  try {
    const { data } = await activityApi.getById(activityId)
    setActivity(data)
  } catch (err) {
    setError(err.message || 'Unable to fetch activity.')
  } finally {
    setLoading(false)
  }
}
```

## Manual verification

```
1. Header → Activity → /activity
2. Enter ID 1 → Submit → table shows id, title, dueDate, completed
3. Enter ID 99999 → error message
4. Swagger link opens fakerestapi.azurewebsites.net/index.html
5. Mobile: table scrolls horizontally if needed
```
