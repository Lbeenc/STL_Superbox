import { notifyOwner } from "@/lib/notify"
import { contactSchema } from "@/lib/schemas"

export async function POST(request: Request) {
  const parsed = contactSchema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) {
    return Response.json({ error: parsed.error.issues[0]?.message ?? "Invalid message" }, { status: 400 })
  }
  const c = parsed.data
  try {
    await notifyOwner(`Website message from ${c.name}`, {
      Name: c.name,
      "Email or phone": c.contact,
      Message: c.message,
    })
  } catch {
    return Response.json({ error: "Could not send your message. Please call or text us." }, { status: 502 })
  }
  return Response.json({ ok: true })
}
