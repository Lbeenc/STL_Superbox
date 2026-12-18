import { getFulfillment, getModel, type FulfillmentId } from "@/lib/products"

export type PricedLine = { name: string; unitCents: number | null; quantity: number }

/** Totals for an order. Any unset price makes the whole total unknown. */
export function priceOrder(
  items: { modelId: string; quantity: number }[],
  fulfillmentId: FulfillmentId
) {
  const lines: PricedLine[] = items.map((i) => {
    const m = getModel(i.modelId)
    return { name: m?.name ?? i.modelId, unitCents: m?.priceCents ?? null, quantity: i.quantity }
  })
  const fulfillment = getFulfillment(fulfillmentId)!
  const subtotal = lines.every((l) => l.unitCents !== null)
    ? lines.reduce((n, l) => n + l.unitCents! * l.quantity, 0)
    : null
  const fee = fulfillment.feeCents
  const total = subtotal !== null && fee !== null ? subtotal + fee : null
  return { lines, fulfillment, subtotal, fee, total, complete: total !== null }
}
