// Demo-only stand-in for bcrypt/argon2. Replace with server-side hashing in production.
export function hashPassword(password) {
  return `mock:${btoa(password)}`
}

export function verifyPassword(password, passwordHash) {
  return hashPassword(password) === passwordHash
}
