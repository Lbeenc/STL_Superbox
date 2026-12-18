import { notifyOwner } from "@/lib/notify"
import { getModel } from "@/lib/products"
import { formatDateKey, fromDateKey, isBookableDay } from "@/lib/schedule"
import { bookingSchema } from "@/lib/schemas"

export async function POST(request: Request) {
  const parsed = bookingSchema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) {
    return Response.json({ error: parsed.error.issues[0]?.message ?? "Invalid request" }, { status: 400 })
  }
  const b = parsed.data
  if (!isBookableDay(fromDateKey(b.date))) {
    return Response.json({ error: "That date is not available. Pick another day." }, { status: 400 })
  }

  try {
    await notifyOwner(`Install request: ${b.name}, ${formatDateKey(b.date)}`, {
      Name: b.name,
      Phone: b.phone,
      Address: b.address,
      Model: b.model === "own" ? "Already has a box" : getModel(b.model)?.name,
      Date: formatDateKey(b.date),
      "Time window": b.window,
      Notes: b.notes,
    })
  } catch {
    return Response.json({ error: "Could not send your request. Please call or text us." }, { status: 502 })
  }
  return Response.json({ ok: true })
}
