import "server-only"

/**
 * Sends a notification to the business when someone books, reserves or
 * writes in. Uses Resend (https://resend.com) when RESEND_API_KEY and
 * NOTIFY_EMAIL are set; otherwise logs to the server console so nothing is
 * lost during development.
 */
export async function notifyOwner(subject: string, fields: Record<string, string | undefined>) {
  const lines = Object.entries(fields)
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
  const text = lines.join("\n")

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.NOTIFY_EMAIL
  if (!apiKey || !to) {
    console.info(`[notify] ${subject}\n${text}`)
    return { delivered: false as const }
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.NOTIFY_FROM ?? "STL SuperBox <onboarding@resend.dev>",
      to: to.split(",").map((s) => s.trim()),
      subject,
      text,
    }),
  })
  if (!res.ok) {
    console.error(`[notify] Resend failed: ${res.status} ${await res.text()}`)
    throw new Error("Could not send notification")
  }
  return { delivered: true as const }
}
