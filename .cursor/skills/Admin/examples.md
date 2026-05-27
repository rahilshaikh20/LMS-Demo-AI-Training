# Admin Dashboard Examples

## Chart header with Refresh button (top-right)

```jsx
<div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
  <div>
    <h3 className="font-display text-2xl uppercase text-forest">Course Enrollment Comparison</h3>
    <p className="label-upper mt-2 text-forest/50">Courses vs total users enrolled</p>
  </div>
  <Button variant="secondary" onClick={handleRefresh} disabled={loading}>
    {loading ? 'Refreshing...' : 'Refresh'}
  </Button>
</div>
```

## Dynamic chart fetch with refreshKey

```jsx
export default function CourseEnrollmentChart({ refreshKey = 0 }) {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)

  const loadChart = useCallback(() => {
    setLoading(true)
    courseApi.getEnrollmentStats().then(({ data: stats }) => {
      setData(stats.map((c) => ({
        name: c.code,
        title: c.title,
        enrollments: c.enrollments,
        status: c.status,
      })))
      setLoading(false)
    })
  }, [])

  useEffect(() => { loadChart() }, [refreshKey, loadChart])

  const handleRefresh = () => loadChart()
}
```

## AdminDashboard refresh orchestration

```jsx
const [chartRefreshKey, setChartRefreshKey] = useState(0)
const refreshChart = () => setChartRefreshKey((k) => k + 1)

<CourseEnrollmentChart refreshKey={chartRefreshKey} />
<UserManagementPanel refreshKey={chartRefreshKey} onDataChange={refreshChart} />
<CourseCrudPanel onDataChange={refreshChart} />
```

## courseApi — enrollment stats from `courses.json`

```javascript
// src/data/courses.json
[
  { "code": "C1", "title": "MERN Full Stack", "category": "MERN", "price": 299, "status": "Published", "enrollments": 342 }
]

// dataStore.js
import seedCourses from '../data/courses.json'

const COURSES_KEY = 'lms_courses'

export function loadCourses() {
  const stored = localStorage.getItem(COURSES_KEY)
  return stored ? JSON.parse(stored) : [...seedCourses]
}

export function saveCourses(courses) {
  localStorage.setItem(COURSES_KEY, JSON.stringify(courses))
}
```

```javascript
// courseApi — all CRUD persists to courses.json schema
async getEnrollmentStats() {
  const courses = loadCourses()
  return {
    data: courses.map((c) => ({
      code: c.code,
      title: c.title,
      enrollments: c.enrollments || 0,
      status: c.status || 'Draft',
    })),
  }
},

async create(payload) {
  const courses = loadCourses()
  courses.push(newCourse)
  saveCourses(courses)
  notifyDataChanged()
  return { data: newCourse }
},

async update(code, payload) {
  const courses = loadCourses()
  const course = courses.find((c) => c.code === code)
  if (!course) throw new Error('Course not found.')
  Object.assign(course, payload)
  saveCourses(courses)
  notifyDataChanged()
  return { data: course }
},
```

## CourseCrudPanel — edit course

```jsx
const handleEdit = (course) => {
  setForm({
    code: course.code,
    title: course.title,
    category: course.category,
    price: course.price,
    status: course.status,
    enrollments: course.enrollments ?? 0,
  })
  setEditingCode(course.code)
  setShowForm(true)
}

const handleSubmit = async (e) => {
  e.preventDefault()
  if (editingCode) {
    await courseApi.update(editingCode, form)
  } else {
    await courseApi.create(form)
  }
  onDataChange?.()
}
```

## Registration → chart refresh hook

```jsx
// Registration.jsx — registrationApi.register() calls saveUsers() + notifyDataChanged()
// AdminDashboard listens via subscribeDataChanged(refreshChart)

import { subscribeDataChanged } from '../../utils/lmsEvents'

useEffect(() => {
  return subscribeDataChanged(refreshChart)
}, [refreshChart])
```

## Manual verification

```
1. Sign in as admin → bar chart visible with Refresh top-right
2. Click Refresh → data re-fetched from courses.json-backed store
3. Add course C7 → saveCourses() → chart includes C7 with 0 enrollments
4. Edit course enrollments → saveCourses() → chart updates after refresh
5. Register new user → saveUsers() → appears in User Management
6. Register with MERN track → matching course enrollments updated in courses.json
7. Admin edit user → saveUsers() persists change
```
