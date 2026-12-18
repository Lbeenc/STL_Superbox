import { site } from "@/lib/site"

/** True in the GitHub Pages build, which has no server for checkout or forms. */
export const isStaticSite = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true"

export async function postJson<T = { ok: true }>(url: string, body: unknown): Promise<T> {
  if (isStaticSite) {
    throw new Error(`Online ordering and forms are coming soon. Call or text ${site.phoneDisplay} for now.`)
  }
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error ?? "Something went wrong. Please try again.")
  return data as T
}
