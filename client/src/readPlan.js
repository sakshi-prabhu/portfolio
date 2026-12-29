const DAYS = 'monday|tuesday|wednesday|thursday|friday|saturday|sunday'
const capital = (word) => word[0].toUpperCase() + word.slice(1)

// A small imitation of Orbit's assistant: finds a day and a time in a sentence.
export function readPlan(sentence) {
  let title = ` ${sentence.trim().slice(0, 80)} `
  let day = ''
  let time = ''

  title = title.replace(new RegExp(`\\s(?:on |this |next )?(today|tonight|tomorrow|${DAYS})(?=\\s)`, 'i'), (_, word) => {
    day = capital(word.toLowerCase())
    return ''
  })
  title = title.replace(/\s(?:at\s+(\d{1,2})(?::([0-5]\d))?\s*(am|pm)?|(\d{1,2})(?::([0-5]\d))?\s*(am|pm))(?=\s)/i, (all, h1, m1, p1, h2, m2, p2) => {
    let hour = Number(h1 ?? h2)
    const minutes = m1 ?? m2 ?? '00'
    let half = (p1 ?? p2)?.toLowerCase()
    if (hour > 23 || (half && (hour < 1 || hour > 12))) return all
    if (!half) {
      const evening = /dinner|party|movie|night/i.test(sentence)
      half = hour >= 12 || (hour > 0 && hour < 8) || (evening && hour < 12) ? 'pm' : 'am'
    }
    hour = hour % 12 || 12
    time = `${hour}:${minutes} ${half}`
    return ''
  })

  title = title.trim().replace(/^(add|remind me to|i have to|i have|schedule)\s+/i, '').replace(/\s+/g, ' ')
  if (!title) return null
  const kind = /remind/i.test(sentence) ? 'Reminder' : day || time ? 'Event' : 'Task'
  return { kind, title: capital(title), when: [day || (time && 'Today'), time].filter(Boolean).join(', ') || 'Any time' }
}
