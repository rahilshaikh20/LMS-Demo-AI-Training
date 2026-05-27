const COMMON_PASSWORDS = ['password', '12345678', 'qwerty123', 'admin123']

export function validatePassword(password) {
  const errors = []
  if (!password || password.length < 8) errors.push('at least 8 characters')
  if (!/[A-Z]/.test(password)) errors.push('one uppercase letter')
  if (!/[a-z]/.test(password)) errors.push('one lowercase letter')
  if (!/[0-9]/.test(password)) errors.push('one number')
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) errors.push('one special character')
  if (COMMON_PASSWORDS.includes(password.toLowerCase())) errors.push('not a common password')
  return errors
}

export function formatPasswordErrors(errors) {
  return `Password requirements: ${errors.join(', ')}`
}
