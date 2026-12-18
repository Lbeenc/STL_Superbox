"use client"

import * as React from "react"

import { useCart } from "@/components/cart/cart-provider"

/** Empties the cart once, after a successful Stripe payment. */
export function ClearCart() {
  const { clear } = useCart()
  React.useEffect(() => clear(), [clear])
  return null
}
