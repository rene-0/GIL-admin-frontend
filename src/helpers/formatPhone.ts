export function formatPhone(phone: string) {
  // Basic formatting for BR numbers, but keeps it simple
  // "+55 11 99999-9999" stays as is; "5511999999999" gets spaced a bit.
  if (phone.startsWith("+")) return phone
  if (phone.length >= 12 && phone.startsWith("55")) {
    const ddd = phone.slice(2, 4)
    const a = phone.slice(4, 9)
    const b = phone.slice(9, 13)
    return `+55 ${ddd} ${a}-${b}`
  }
  return phone
}
