import Stripe from "stripe"

import { formatDateKey, fromDateKey, isBookableDay } from "@/lib/schedule"
import { priceOrder } from "@/lib/pricing"
import { checkoutSchema } from "@/lib/schemas"
import { site } from "@/lib/site"
import type { FulfillmentId } from "@/lib/products"

export async function POST(request: Request) {
  const parsed = checkoutSchema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) {
    return Response.json({ error: parsed.error.issues[0]?.message ?? "Invalid order" }, { status: 400 })
  }
  const { items, install } = parsed.data
  const fulfillment = parsed.data.fulfillment as FulfillmentId

  if (fulfillment === "install" && install && !isBookableDay(fromDateKey(install.date))) {
    return Response.json({ error: "That install date is not available. Pick another day." }, { status: 400 })
  }

  // Prices always come from the server, never from the browser.
  const order = priceOrder(items, fulfillment)
  if (!order.complete) {
    return Response.json(
      { error: `Online checkout opens soon. Call or text ${site.phoneDisplay} to order today.` },
      { status: 409 }
    )
  }

  const secret = process.env.STRIPE_SECRET_KEY
  if (!secret) {
    return Response.json(
      { error: `Online payments are not set up yet. Call or text ${site.phoneDisplay} to order.` },
      { status: 503 }
    )
  }
  const stripe = new Stripe(secret)

  const origin = process.env.NEXT_PUBLIC_SITE_URL ?? new URL(request.url).origin

  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = order.lines.map((l) => ({
    quantity: l.quantity,
    price_data: {
      currency: "usd",
      unit_amount: l.unitCents!,
      product_data: { name: l.name },
    },
  }))
  if (fulfillment === "install" && order.fee) {
    lineItems.push({
      quantity: 1,
      price_data: {
        currency: "usd",
        unit_amount: order.fee,
        product_data: {
          name: "Delivery + in-home installation",
          description: install ? `${formatDateKey(install.date)}, ${install.window}` : undefined,
        },
      },
    })
  }

  const params: Stripe.Checkout.SessionCreateParams = {
    mode: "payment",
    line_items: lineItems,
    phone_number_collection: { enabled: true },
    success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/checkout/cancel`,
    metadata: {
      fulfillment,
      install_date: install?.date ?? "",
      install_window: install?.window ?? "",
    },
  }

  if (fulfillment === "ship") {
    params.shipping_address_collection = { allowed_countries: ["US"] }
    params.shipping_options = [
      {
        shipping_rate_data: {
          type: "fixed_amount",
          display_name: "Standard shipping",
          fixed_amount: { amount: order.fee ?? 0, currency: "usd" },
        },
      },
    ]
  } else if (fulfillment === "install") {
    // Stripe's shipping address doubles as the install address.
    params.shipping_address_collection = { allowed_countries: ["US"] }
    params.custom_text = {
      shipping_address: { message: "This is the address where we will install your SuperBox." },
    }
  } else {
    params.custom_text = {
      submit: { message: `Pick up at ${site.pickupLocation}, St. Louis. We text you when it is ready.` },
    }
  }

  try {
    const session = await stripe.checkout.sessions.create(params)
    return Response.json({ url: session.url })
  } catch (err) {
    console.error("[checkout]", err)
    return Response.json({ error: "Could not start checkout. Please try again." }, { status: 502 })
  }
}
