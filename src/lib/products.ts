/**
 * Models and fulfillment options.
 *
 * Prices are in US cents. `null` means "not set yet": the site shows
 * "Call for price" and online checkout is turned off until every price
 * in the order is filled in.
 *
 * TODO(owner): set real prices.
 */

export type ModelId = "s8-ultra" | "s8-max" | "s8-plus" | "s8-pro"

export type Model = {
  id: ModelId
  name: string
  priceCents: number | null
  specs: string[]
  popular?: boolean
}

export const models: Model[] = [
  {
    id: "s8-ultra",
    name: "SuperBox S8 Ultra",
    priceCents: null,
    popular: true,
    specs: [
      "4GB RAM + 128GB storage",
      "6K at 60fps",
      "Full multi-view",
      "USB-C + USB 3.0, Type-C charger",
    ],
  },
  {
    id: "s8-max",
    name: "SuperBox S8 Max",
    priceCents: null,
    specs: [
      "4GB RAM + 64GB storage",
      "6K at 60fps",
      "Full multi-view",
      "USB-C + USB 3.0, Type-C charger",
    ],
  },
  {
    id: "s8-plus",
    name: "SuperBox S8 Plus",
    priceCents: null,
    specs: [
      "4GB RAM + 64GB storage",
      "6K at 60fps",
      "Full multi-view",
      "USB 3.0 + USB 2.0, round-plug charger",
    ],
  },
  {
    id: "s8-pro",
    name: "SuperBox S8 Pro",
    priceCents: null,
    specs: [
      "4GB RAM + 32GB storage",
      "Limited multi-view",
      "Voice remote",
      "Great starter box",
    ],
  },
]

export function getModel(id: string): Model | undefined {
  return models.find((m) => m.id === id)
}

export type FulfillmentId = "ship" | "pickup" | "install"

export type Fulfillment = {
  id: FulfillmentId
  title: string
  /** Fee in cents. 0 = free, null = not set yet. */
  feeCents: number | null
  feeLabel: string
  /** Whether "pay in person" is offered. */
  payInPerson: boolean
}

export const fulfillments: Fulfillment[] = [
  {
    id: "ship",
    title: "Ship to me",
    feeCents: null, // TODO(owner): flat shipping fee
    feeLabel: "Shipping",
    payInPerson: false,
  },
  {
    id: "pickup",
    title: "Local pickup",
    feeCents: 0,
    feeLabel: "Pickup",
    payInPerson: true,
  },
  {
    id: "install",
    title: "Delivery + installation",
    feeCents: null, // TODO(owner): install fee
    feeLabel: "Delivery + installation",
    payInPerson: true,
  },
]

export function getFulfillment(id: string): Fulfillment | undefined {
  return fulfillments.find((f) => f.id === id)
}

export function formatPrice(cents: number | null, opts?: { free?: string }) {
  if (cents === null) return null
  if (cents === 0 && opts?.free) return opts.free
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "usd",
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
  }).format(cents / 100)
}
