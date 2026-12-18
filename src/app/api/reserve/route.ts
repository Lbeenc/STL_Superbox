import { notifyOwner } from "@/lib/notify"
import { priceOrder } from "@/lib/pricing"
import { formatDateKey, fromDateKey, isBookableDay } from "@/lib/schedule"
import { reserveSchema } from "@/lib/schemas"
import { formatPrice } from "@/lib/products"

/** "Reserve now, pay in person" orders for local pickup or installation. */
export async function POST(request: Request) {
  const parsed = reserveSchema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) {
    return Response.json({ error: parsed.error.issues[0]?.message ?? "Invalid order" }, { status: 400 })
  }
  const r = parsed.data
  if (r.fulfillment === "install" && r.install && !isBookableDay(fromDateKey(r.install.date))) {
    return Response.json({ error: "That install date is not available. Pick another day." }, { status: 400 })
  }
  const order = priceOrder(r.items, r.fulfillment)

  try {
    await notifyOwner(`New ${r.fulfillment === "install" ? "install" : "pickup"} order: ${r.name}`, {
      Name: r.name,
      Phone: r.phone,
      Items: order.lines.map((l) => `${l.quantity} × ${l.name}`).join(", "),
      "Get it by": order.fulfillment.title,
      "Install date": r.install ? `${formatDateKey(r.install.date)}, ${r.install.window}` : undefined,
      Address: r.address,
      Total: formatPrice(order.total) ?? "Price to confirm",
      Payment: "In person",
    })
  } catch {
    return Response.json({ error: "Could not send your order. Please call or text us." }, { status: 502 })
  }
  return Response.json({ ok: true })
}
