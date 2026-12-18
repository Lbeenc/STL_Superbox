"use client"

import * as React from "react"

import type { FulfillmentId, ModelId } from "@/lib/products"
import type { TimeWindow } from "@/lib/schedule"

export type CartItem = { modelId: ModelId; quantity: number }

type CartState = {
  items: CartItem[]
  fulfillment: FulfillmentId
  installDate?: string
  installWindow?: TimeWindow
}

type CartContextValue = CartState & {
  open: boolean
  setOpen: (open: boolean) => void
  count: number
  add: (modelId: ModelId) => void
  setQuantity: (modelId: ModelId, quantity: number) => void
  remove: (modelId: ModelId) => void
  clear: () => void
  setFulfillment: (f: FulfillmentId) => void
  setInstall: (date?: string, window?: TimeWindow) => void
}

const CartContext = React.createContext<CartContextValue | null>(null)

const STORAGE_KEY = "stl-superbox-cart"
const initialState: CartState = { items: [], fulfillment: "install" }

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = React.useState<CartState>(initialState)
  const [open, setOpen] = React.useState(false)
  const loaded = React.useRef(false)

  // Restore the cart after hydration so server and client render the same markup.
  React.useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time restore from storage
      if (raw) setState({ ...initialState, ...JSON.parse(raw) })
    } catch {
      // ignore broken storage
    }
    loaded.current = true
  }, [])

  React.useEffect(() => {
    if (loaded.current) localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const value = React.useMemo<CartContextValue>(
    () => ({
      ...state,
      open,
      setOpen,
      count: state.items.reduce((n, i) => n + i.quantity, 0),
      add: (modelId) =>
        setState((s) => {
          const existing = s.items.find((i) => i.modelId === modelId)
          const items = existing
            ? s.items.map((i) =>
                i.modelId === modelId ? { ...i, quantity: Math.min(i.quantity + 1, 10) } : i
              )
            : [...s.items, { modelId, quantity: 1 }]
          return { ...s, items }
        }),
      setQuantity: (modelId, quantity) =>
        setState((s) => ({
          ...s,
          items:
            quantity <= 0
              ? s.items.filter((i) => i.modelId !== modelId)
              : s.items.map((i) =>
                  i.modelId === modelId ? { ...i, quantity: Math.min(quantity, 10) } : i
                ),
        })),
      remove: (modelId) =>
        setState((s) => ({ ...s, items: s.items.filter((i) => i.modelId !== modelId) })),
      clear: () => setState((s) => ({ ...s, items: [] })),
      setFulfillment: (fulfillment) => setState((s) => ({ ...s, fulfillment })),
      setInstall: (installDate, installWindow) =>
        setState((s) => ({ ...s, installDate, installWindow })),
    }),
    [state, open]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = React.useContext(CartContext)
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>")
  return ctx
}
