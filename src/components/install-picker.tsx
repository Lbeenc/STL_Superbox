"use client"

import { Calendar } from "@/components/ui/calendar"
import { Label } from "@/components/ui/label"
import { useToday } from "@/lib/use-today"
import { cn } from "@/lib/utils"
import {
  firstBookableDay,
  fromDateKey,
  isBookableDay,
  lastBookableDay,
  timeWindows,
  toDateKey,
  type TimeWindow,
} from "@/lib/schedule"

type Props = {
  date?: string
  window?: TimeWindow
  onChange: (date: string | undefined, window: TimeWindow | undefined) => void
  compact?: boolean
}

export function InstallPicker({ date, window, onChange, compact }: Props) {
  const today = useToday()
  const selected = date ? fromDateKey(date) : undefined
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label>Preferred date</Label>
        <div className="rounded-lg border bg-white">
          {today ? (
          <Calendar
            mode="single"
            selected={selected}
            onSelect={(d) => onChange(d ? toDateKey(d) : undefined, window)}
            disabled={(d) => !isBookableDay(d, today)}
            startMonth={firstBookableDay(today)}
            endMonth={lastBookableDay(today)}
            defaultMonth={selected ?? firstBookableDay(today)}
            className={cn("mx-auto", compact ? "[--cell-size:--spacing(8)]" : "[--cell-size:--spacing(10)]")}
          />
          ) : (
            <div className={cn("animate-pulse", compact ? "h-[300px]" : "h-[360px]")} aria-hidden="true" />
          )}
        </div>
        <p className="text-muted-foreground text-xs">Sundays closed. Greyed-out days are unavailable.</p>
      </div>
      <div className="flex flex-col gap-2">
        <Label id="window-label">Time window</Label>
        <div role="radiogroup" aria-labelledby="window-label" className="flex flex-wrap gap-2">
          {timeWindows.map((w) => (
            <button
              key={w}
              type="button"
              role="radio"
              aria-checked={window === w}
              onClick={() => onChange(date, w)}
              className={cn(
                "min-h-11 rounded-lg border-[1.5px] px-4 text-sm font-semibold transition-colors",
                window === w
                  ? "border-brand bg-brand text-white"
                  : "border-input bg-white text-ink hover:border-brand"
              )}
            >
              {w}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
