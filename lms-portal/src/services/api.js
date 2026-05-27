import { validatePassword, formatPasswordErrors } from '../utils/passwordPolicy'
import { hashPassword, verifyPassword } from '../utils/authCrypto'
import { notifyDataChanged } from '../utils/lmsEvents'
import { loadUsers, saveUsers, loadCourses, saveCourses } from './dataStore'

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

function syncEnrollmentForTrack(track) {
  if (!track) return
  const courses = loadCourses()
  let changed = false
  courses.forEach((course) => {
    if (course.category === track) {
      course.enrollments = (course.enrollments || 0) + 1
      changed = true
    }
  })
  if (changed) saveCourses(courses)
}

export const courseApi = {
  async getFeatured() {
    await delay(400)
    const courses = loadCourses()
    return { data: courses.filter((c) => c.featured) }
  },

  async getAll() {
    await delay(400)
    return { data: loadCourses() }
  },

  async getByCategory(category) {
    await delay(300)
    const courses = loadCourses()
    return {
      data: courses.filter((c) => c.category.toLowerCase() === category.toLowerCase()),
    }
  },

  async getOffers() {
    await delay(350)
    const courses = loadCourses()
    return { data: courses.filter((c) => c.offer) }
  },

  async getEnrollmentStats() {
    await delay(400)
    const courses = loadCourses()
    return {
      data: courses.map((course) => ({
        code: course.code,
        title: course.title,
        enrollments: course.enrollments || 0,
        status: course.status || 'Draft',
      })),
    }
  },

  async create(payload) {
    await delay(500)
    const courses = loadCourses()
    const code = payload.code?.trim().toUpperCase()
    if (!code || !payload.title?.trim() || !payload.category) {
      throw new Error('Course code, title, and category are required.')
    }
    if (courses.some((c) => c.code === code)) {
      throw new Error('Course code already exists.')
    }
    const course = {
      id: code,
      code,
      title: payload.title.trim(),
      category: payload.category,
      stack: payload.stack || [],
      price: Number(payload.price) || 0,
      enrollments: 0,
      status: payload.status || 'Draft',
      offer: null,
      description: payload.description?.trim() || '',
      featured: false,
    }
    courses.push(course)
    saveCourses(courses)
    notifyDataChanged()
    return { data: course }
  },

  async update(code, payload) {
    await delay(500)
    const courses = loadCourses()
    const course = courses.find((c) => c.code === code)
    if (!course) throw new Error('Course not found.')

    if (payload.title?.trim()) course.title = payload.title.trim()
    if (payload.category) course.category = payload.category
    if (payload.price !== undefined && payload.price !== '') course.price = Number(payload.price)
    if (payload.status) course.status = payload.status
    if (payload.enrollments !== undefined && payload.enrollments !== '') {
      course.enrollments = Number(payload.enrollments)
    }

    saveCourses(courses)
    notifyDataChanged()
    return { data: course }
  },
}

const FALLBACK_USERS = [
  {
    id: 1,
    name: 'Jane Cooper',
    username: 'Bret',
    email: 'Sincere@april.biz',
    phone: '1-770-736-8031 x56442',
    company: { name: 'Romaguera-Crona' },
    address: { city: 'Gwenborough' },
  },
  {
    id: 2,
    name: 'Leanne Graham',
    username: 'Antonette',
    email: 'Lucian@mallory.com',
    phone: '010-692-6593 x09125',
    company: { name: 'Deckow-Crist' },
    address: { city: 'Wisokyburgh' },
  },
  {
    id: 3,
    name: 'Clementina DuBuque',
    username: 'Moriah.Stanton',
    email: 'Rey.Padberg@karina.biz',
    phone: '024-648-3804',
    company: { name: 'Hoeger LLC' },
    address: { city: 'Lebsackbury' },
  },
]

const EXTERNAL_USERS_PROXY = '/api/jsonplaceholder/users'
const EXTERNAL_USERS_DIRECT = 'https://jsonplaceholder.typicode.com/users'
const EXTERNAL_FETCH_TIMEOUT_MS = 15000

async function fetchExternalUsersLive(signal) {
  const urls = import.meta.env.DEV
    ? [EXTERNAL_USERS_PROXY, EXTERNAL_USERS_DIRECT]
    : [EXTERNAL_USERS_DIRECT, EXTERNAL_USERS_PROXY]

  let lastError = new Error('Unable to reach JSONPlaceholder.')

  for (const url of urls) {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), EXTERNAL_FETCH_TIMEOUT_MS)

    const onAbort = () => controller.abort()
    signal?.addEventListener('abort', onAbort)

    try {
      const response = await fetch(url, {
        signal: controller.signal,
        headers: { Accept: 'application/json' },
      })

      if (!response.ok) {
        throw new Error(`External API returned ${response.status} for ${url}`)
      }

      const data = await response.json()
      if (!Array.isArray(data) || data.length === 0) {
        throw new Error('External API returned no users.')
      }

      return data
    } catch (err) {
      if (signal?.aborted) {
        throw new DOMException('Aborted', 'AbortError')
      }
      lastError = err instanceof Error ? err : new Error(String(err))
    } finally {
      clearTimeout(timeoutId)
      signal?.removeEventListener('abort', onAbort)
    }
  }

  throw lastError
}

export const externalApi = {
  async fetchUsers({ signal } = {}) {
    try {
      const data = await fetchExternalUsersLive(signal)
      return { data, source: 'live' }
    } catch (err) {
      if (err?.name === 'AbortError') {
        throw err
      }
      console.warn('External users API unavailable, using fallback:', err.message || err)
      await delay(300)
      return { data: FALLBACK_USERS, source: 'fallback' }
    }
  },
}

export const contactApi = {
  async submit(payload) {
    let response
    try {
      response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      })
    } catch {
      throw new Error(
        'Cannot reach the contact server. Restart the app with npm run dev and ensure MySQL is running.',
      )
    }

    let body = {}
    const text = await response.text()
    try {
      body = text ? JSON.parse(text) : {}
    } catch {
      throw new Error('Unexpected server response. Ensure MySQL and the contact API are running.')
    }

    if (!response.ok) {
      const fallback =
        response.status === 404
          ? 'Contact API not found. Stop all dev servers and run npm run dev from the lms-portal folder.'
          : response.status >= 500
            ? 'Contact server error. Ensure MySQL is running, then restart with npm run dev.'
            : 'Unable to send message. Please try again.'
      throw new Error(body.message || fallback)
    }

    if (!body.data) {
      throw new Error('Unexpected server response. Restart with npm run dev and try again.')
    }

    return { data: body.data }
  },
}

function findRegisteredUser(userId) {
  const users = loadUsers()
  return users.find((u) => u.userId === userId.trim().toLowerCase())
}

function toAuthResponse(user) {
  return {
    id: user.userId,
    role: user.role,
    name: user.name,
    token: `token-${user.userId}-${Date.now()}`,
  }
}

export const authApi = {
  async login(userId, password) {
    await delay(500)
    const user = findRegisteredUser(userId)
    if (!user || !verifyPassword(password, user.passwordHash)) {
      throw new Error('Invalid credentials. Check your User ID and password.')
    }
    return { data: toAuthResponse(user) }
  },
}

export const registrationApi = {
  async register(payload) {
    const allowedRoles = ['student', 'faculty']
    if (!allowedRoles.includes(payload.role)) {
      throw new Error('Invalid registration role. Only student and faculty are allowed.')
    }

    const userId = payload.userId?.trim().toLowerCase()
    if (!userId) {
      throw new Error('User ID is required.')
    }
    if (!/^[a-z0-9._-]{3,30}$/.test(userId)) {
      throw new Error('User ID must be 3–30 characters (letters, numbers, . _ -).')
    }
    if (!payload.name?.trim() || !payload.email?.includes('@') || !payload.phone?.trim()) {
      throw new Error('Please complete all required fields.')
    }
    if (!payload.track) {
      throw new Error('Please select a preferred track.')
    }
    if (payload.password !== payload.confirmPassword) {
      throw new Error('Passwords do not match.')
    }

    const passwordErrors = validatePassword(payload.password)
    if (passwordErrors.length) {
      throw new Error(formatPasswordErrors(passwordErrors))
    }

    const users = loadUsers()
    if (users.some((u) => u.userId === userId)) {
      throw new Error('User ID already exists. Choose a different User ID.')
    }
    const email = payload.email.trim().toLowerCase()
    if (users.some((u) => u.email.toLowerCase() === email)) {
      throw new Error('Email is already registered.')
    }

    await delay(700)

    const user = {
      userId,
      role: payload.role,
      name: payload.name.trim(),
      email: payload.email.trim(),
      phone: payload.phone.trim(),
      track: payload.track,
      status: 'Active',
      passwordHash: hashPassword(payload.password),
    }
    users.push(user)
    saveUsers(users)
    syncEnrollmentForTrack(user.track)
    notifyDataChanged()

    return {
      data: {
        userId: user.userId,
        role: user.role,
        name: user.name,
        email: user.email,
        phone: user.phone,
        track: user.track,
        message: 'Registration successful. Sign in with your User ID and password.',
      },
    }
  },
}

const RBAC_ALLOWED_ROLES = {
  faculty: ['student'],
  admin: ['student', 'faculty'],
}

function toManagedUser(record) {
  return {
    id: record.userId,
    userId: record.userId,
    name: record.name,
    role: record.role,
    email: record.email,
    phone: record.phone || '',
    track: record.track || '',
    status: record.status || 'Active',
  }
}

function findRegisteredByUserId(userId) {
  const users = loadUsers()
  return users.find((u) => u.userId === userId)
}

export const userApi = {
  getAllowedRoles(creatorRole) {
    return RBAC_ALLOWED_ROLES[creatorRole] || []
  },

  canManage(creatorRole, targetRole) {
    return this.getAllowedRoles(creatorRole).includes(targetRole)
  },

  async list(creatorRole) {
    await delay(300)
    const allowed = this.getAllowedRoles(creatorRole)
    if (!allowed.length) return { data: [] }
    const users = loadUsers()
    return {
      data: users
        .filter((u) => allowed.includes(u.role))
        .map(toManagedUser),
    }
  },

  async create(creatorRole, payload) {
    await delay(500)
    if (!this.canManage(creatorRole, payload.role)) {
      throw new Error('You do not have permission to add this user role.')
    }

    const userId = payload.userId?.trim().toLowerCase()
    if (!userId || !payload.name?.trim() || !payload.email?.includes('@')) {
      throw new Error('User ID, name, and email are required.')
    }
    if (findRegisteredByUserId(userId)) {
      throw new Error('User ID already exists.')
    }

    const password = payload.password || 'TempPass1!'
    const passwordErrors = validatePassword(password)
    if (passwordErrors.length) {
      throw new Error(formatPasswordErrors(passwordErrors))
    }

    const users = loadUsers()
    const record = {
      userId,
      role: payload.role,
      name: payload.name.trim(),
      email: payload.email.trim(),
      phone: payload.phone?.trim() || '',
      track: payload.track || 'MERN',
      status: 'Active',
      passwordHash: hashPassword(password),
    }
    users.push(record)
    saveUsers(users)
    syncEnrollmentForTrack(record.track)
    notifyDataChanged()
    return { data: toManagedUser(record) }
  },

  async update(creatorRole, userId, payload) {
    await delay(500)
    const users = loadUsers()
    const existing = users.find((u) => u.userId === userId)
    if (!existing) throw new Error('User not found.')
    if (!this.canManage(creatorRole, existing.role)) {
      throw new Error('You do not have permission to edit this user.')
    }
    if (payload.role && !this.canManage(creatorRole, payload.role)) {
      throw new Error('You do not have permission to assign this role.')
    }

    existing.name = payload.name?.trim() || existing.name
    existing.email = payload.email?.trim() || existing.email
    existing.phone = payload.phone?.trim() ?? existing.phone
    existing.track = payload.track || existing.track
    if (payload.role) existing.role = payload.role
    existing.status = payload.status || existing.status || 'Active'

    saveUsers(users)
    notifyDataChanged()
    return { data: toManagedUser(existing) }
  },
}

export const SWAGGER_FAKE_REST_URL = 'https://fakerestapi.azurewebsites.net/index.html'

const FAKE_REST_PROXY = '/api/fakerest'
const FAKE_REST_DIRECT = 'https://fakerestapi.azurewebsites.net'

export const activityApi = {
  async getById(id) {
    await delay(300)
    const activityId = String(id).trim()
    if (!activityId || !/^\d+$/.test(activityId)) {
      throw new Error('Please enter a valid numeric activity ID.')
    }

    const base = import.meta.env.DEV ? FAKE_REST_PROXY : FAKE_REST_DIRECT
    const url = `${base}/api/v1/Activities/${activityId}`

    const response = await fetch(url, {
      headers: { Accept: 'application/json' },
    })

    if (response.status === 404) {
      throw new Error(`Activity ${activityId} not found.`)
    }
    if (!response.ok) {
      throw new Error(`Activity API returned ${response.status}.`)
    }

    const data = await response.json()
    return { data, source: 'live' }
  },
}

export const subscriptionApi = {
  async processPayment(payload) {
    await delay(800)
    if (!payload.cardNumber || payload.cardNumber.length < 12) {
      throw new Error('Invalid card number')
    }
    return {
      data: {
        transactionId: `TXN-${Date.now()}`,
        status: 'approved',
        plan: payload.plan,
      },
    }
  },
}
