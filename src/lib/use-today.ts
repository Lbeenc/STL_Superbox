"use client"

import { useSyncExternalStore } from "react"

import { fromDateKey, toDateKey } from "@/lib/schedule"

const subscribe = () => () => {}
// Read the clock only in the browser, so prerendered HTML never bakes in a stale "today".
const getSnapshot = () => toDateKey(new Date())
const getServerSnapshot = () => null

/** Today's date (local time) in the browser, or null during server render. */
export function useToday(): Date | null {
  const key = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  return key ? fromDateKey(key) : null
}
