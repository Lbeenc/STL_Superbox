/** Install appointment rules shared by the booking form, the cart and the API. */

export const timeWindows = [
  "Morning 9–12",
  "Afternoon 12–5",
  "Evening 5–8 pm",
] as const

export type TimeWindow = (typeof timeWindows)[number]

/** Days of the week with no installs (0 = Sunday). */
export const closedWeekdays = [0]

/** How many days ahead the earliest bookable day is (1 = tomorrow). */
export const minLeadDays = 1

/** How far ahead customers can book. */
export const maxDaysAhead = 60

function startOfDay(d: Date) {
  const c = new Date(d)
  c.setHours(0, 0, 0, 0)
  return c
}

export function firstBookableDay(now = new Date()) {
  const d = startOfDay(now)
  d.setDate(d.getDate() + minLeadDays)
  return d
}

export function lastBookableDay(now = new Date()) {
  const d = startOfDay(now)
  d.setDate(d.getDate() + maxDaysAhead)
  return d
}

export function isBookableDay(day: Date, now = new Date()) {
  const d = startOfDay(day)
  return (
    d >= firstBookableDay(now) &&
    d <= lastBookableDay(now) &&
    !closedWeekdays.includes(d.getDay())
  )
}

/** "YYYY-MM-DD" in local time, so a picked day never shifts across time zones. */
export function toDateKey(d: Date) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, "0")
  const day = String(d.getDate()).padStart(2, "0")
  return `${y}-${m}-${day}`
}

export function fromDateKey(key: string) {
  const [y, m, d] = key.split("-").map(Number)
  return new Date(y, m - 1, d)
}

export function formatDateKey(key: string) {
  return fromDateKey(key).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  })
}
