import { z } from "zod"

import { fulfillments, models } from "@/lib/products"
import { timeWindows } from "@/lib/schedule"

const modelIds = models.map((m) => m.id) as [string, ...string[]]
const fulfillmentIds = fulfillments.map((f) => f.id) as [string, ...string[]]

const dateKey = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Pick a date")

export const installSlotSchema = z.object({
  date: dateKey,
  window: z.enum(timeWindows),
})

export const cartItemSchema = z.object({
  modelId: z.enum(modelIds),
  quantity: z.number().int().min(1).max(10),
})

export const checkoutSchema = z
  .object({
    items: z.array(cartItemSchema).min(1, "Your cart is empty"),
    fulfillment: z.enum(fulfillmentIds),
    install: installSlotSchema.optional(),
  })
  .refine((v) => v.fulfillment !== "install" || v.install, {
    message: "Pick an install date and time",
    path: ["install"],
  })

export type CheckoutRequest = z.infer<typeof checkoutSchema>

export const reserveSchema = z
  .object({
    items: z.array(cartItemSchema).min(1, "Your cart is empty"),
    fulfillment: z.enum(["pickup", "install"]),
    install: installSlotSchema.optional(),
    name: z.string().trim().min(2, "Enter your name").max(100),
    phone: z.string().trim().min(7, "Enter a phone number").max(30),
    address: z.string().trim().max(200).optional(),
  })
  .refine((v) => v.fulfillment !== "install" || (v.install && v.address), {
    message: "Install orders need a date, time and address",
    path: ["address"],
  })

export const bookingSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(100),
  phone: z.string().trim().min(7, "Enter a phone number").max(30),
  address: z.string().trim().min(5, "Enter the install address").max(200),
  model: z.enum([...modelIds, "own"]),
  date: dateKey,
  window: z.enum(timeWindows),
  notes: z.string().trim().max(1000).optional(),
})

export type BookingRequest = z.infer<typeof bookingSchema>

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(100),
  contact: z.string().trim().min(5, "Enter an email or phone number").max(120),
  message: z.string().trim().min(5, "Write a short message").max(2000),
})
