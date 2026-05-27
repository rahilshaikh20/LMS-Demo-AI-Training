import seedUsers from '../data/users.json'
import seedCourses from '../data/courses.json'

const USERS_KEY = 'lms_users'
const COURSES_KEY = 'lms_courses'

export function loadUsers() {
  const stored = localStorage.getItem(USERS_KEY)
  return stored ? JSON.parse(stored) : [...seedUsers]
}

export function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function loadCourses() {
  const stored = localStorage.getItem(COURSES_KEY)
  return stored ? JSON.parse(stored) : [...seedCourses]
}

export function saveCourses(courses) {
  localStorage.setItem(COURSES_KEY, JSON.stringify(courses))
}

export function resetDataStore() {
  localStorage.removeItem(USERS_KEY)
  localStorage.removeItem(COURSES_KEY)
}
