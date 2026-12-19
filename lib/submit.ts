import { site } from "@/content/site";

export type SubmitResult = { ok: boolean; error?: string };

const isStatic = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";

/** Static hosting (GitHub Pages) has no API: hand the lead to the visitor's email app instead. */
function emailFallback(payload: Record<string, unknown>): SubmitResult {
  const { website: _honeypot, data, ...rest } = payload;
  void _honeypot;
  const fields = { ...rest, ...(data && typeof data === "object" ? (data as Record<string, unknown>) : {}) };
  const lines = Object.entries(fields)
    .filter(([k, v]) => v !== undefined && v !== null && v !== "" && k !== "photos")
    .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(", ") : typeof v === "object" ? JSON.stringify(v) : String(v)}`);
  const subject = `Foundora X enquiry (${String(payload.type ?? "contact")})`;
  window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n").slice(0, 1800))}`;
  return { ok: true };
}

export async function submitLead(payload: Record<string, unknown>): Promise<SubmitResult> {
  if (isStatic) return emailFallback(payload);
  try {
    const res = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    const json = (await res.json().catch(() => ({}))) as SubmitResult;
    if (!res.ok) return { ok: false, error: json.error ?? "Something went wrong. Please try again." };
    return { ok: true };
  } catch {
    return { ok: false, error: "Network error. Please check your connection and try again." };
  }
}
