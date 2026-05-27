# Login Module Examples

## SignIn submit

```jsx
const handleSubmit = async (e) => {
  e.preventDefault()
  setError('')
  setLoading(true)
  try {
    const { data } = await authApi.login(form.userId, form.password)
    login(data)
    navigate(DASHBOARD_ROUTES[data.role])
  } catch (err) {
    setError(err.message || 'Sign in failed.')
  } finally {
    setLoading(false)
  }
}
```

## Registration form (all Login.mdc fields)

```jsx
const [form, setForm] = useState({
  role: 'student',
  userId: '',
  name: '',
  phone: '',
  email: '',
  track: 'MERN',
  password: '',
  confirmPassword: '',
})
```

## Password validation before submit

```jsx
if (form.password !== form.confirmPassword) {
  setError('Passwords do not match.')
  return
}
const errors = validatePassword(form.password)
if (errors.length) {
  setError(formatPasswordErrors(errors))
  return
}
await registrationApi.register(form)
```

## Unified user store (`users.json`)

```javascript
// src/data/users.json — seed file; all user CRUD persists here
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

```javascript
// dataStore.js — load/save helpers
import seedUsers from '../data/users.json'

const USERS_KEY = 'lms_users'

export function loadUsers() {
  const stored = localStorage.getItem(USERS_KEY)
  return stored ? JSON.parse(stored) : [...seedUsers]
}

export function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}
```

```javascript
// api.js — registration + user CRUD write back to users.json schema
export const registrationApi = {
  async register(payload) {
    const users = loadUsers()
    // validate role, userId, password policy, duplicates
    users.push({
      userId, role, name, phone, email, track,
      status: 'Active',
      passwordHash: hashPassword(payload.password),
    })
    saveUsers(users)
    notifyDataChanged()
    return { data: { userId, role, name, email, track } }
  },
}

export const userApi = {
  async list('admin') {
    const users = loadUsers()
    return {
      data: users
        .filter((u) => ['student', 'faculty'].includes(u.role))
        .map(toManagedUser),
    }
  },
  async create(creatorRole, payload) {
    const users = loadUsers()
    users.push(record)
    saveUsers(users)
    notifyDataChanged()
    return { data: toManagedUser(record) }
  },
  async update(creatorRole, userId, payload) {
    const users = loadUsers()
    // mutate existing, then:
    saveUsers(users)
    notifyDataChanged()
    return { data: toManagedUser(existing) }
  },
}
```

## Header Sign In ↔ Logout

```jsx
const visibleNavLinks = navLinks.filter(
  (link) => !(isAuthenticated && link.to === '/sign-in')
)
{isAuthenticated && (
  <button type="button" onClick={logout} className="btn-forest btn-forest-secondary">
    Logout
  </button>
)}
```

## AuthContext

```jsx
export function AuthProvider({ children }) {
  const [user, setUser] = useState(readSession)
  const login = useCallback((data) => { /* persist token, role, name */ }, [])
  const logout = useCallback(() => { /* clear session; navigate('/') */ }, [])
  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
```

## ProtectedRoute

```jsx
if (!isAuthenticated) return <Navigate to="/sign-in" replace />
if (allowedRoles && !allowedRoles.includes(user.role)) {
  return <Navigate to={DASHBOARD_ROUTES[user.role] || '/'} replace />
}
```

## RBAC UserManagementPanel guard

```jsx
const allowedRoles = userApi.getAllowedRoles(user?.role)
if (user?.role === 'student') return null
// Faculty: ['student'] — Admin: ['student', 'faculty']
```

## Admin edit user (Login.mdc + Admin skill)

```jsx
const handleEdit = (record) => {
  setForm({ userId: record.userId, name: record.name, email: record.email, role: record.role })
  setEditingId(record.userId)
  setShowForm(true)
}
await userApi.update(user.role, editingId, form)
onDataChange?.() // refresh admin chart per Admin skill
```

## End-to-end test

```
1. Register userId=jdoe, role=student, strong password
2. Confirm jdoe persisted in users.json (or localStorage mirror)
3. Sign in as jdoe → /dashboard/student
4. Sign in as admin → User Management lists jdoe from users.json
5. Admin edits jdoe email → saveUsers() called
6. Faculty cannot edit faculty accounts
7. Student dashboard has no user management
```
