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
