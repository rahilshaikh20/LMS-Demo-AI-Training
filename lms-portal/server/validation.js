export function validateContactPayload(payload) {
  const errors = []

  if (!payload.name?.trim()) errors.push('Name is required.')
  if (!payload.designation?.trim()) errors.push('Designation is required.')
  if (!payload.location?.trim()) errors.push('Location is required.')
  if (!payload.subject?.trim()) errors.push('Subject is required.')
  if (!payload.message?.trim()) errors.push('Message is required.')

  const emailError = validateEmail(payload.email)
  if (emailError) errors.push(emailError)

  const phoneError = validatePhone(payload.phone)
  if (phoneError) errors.push(phoneError)

  return errors
}

export function validateEmail(email) {
  const trimmed = email?.trim()
  if (!trimmed) return 'Email is required.'
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
  if (!emailRegex.test(trimmed)) return 'Enter a valid email address.'
  return null
}

export function validatePhone(phone) {
  const trimmed = phone?.trim()
  if (!trimmed) return 'Phone number is required.'
  if (!/^\+?[\d\s\-().]+$/.test(trimmed)) {
    return 'Phone number contains invalid characters.'
  }
  const digits = trimmed.replace(/\D/g, '')
  if (digits.length < 10 || digits.length > 15) {
    return 'Enter a valid phone number (10–15 digits).'
  }
  return null
}
