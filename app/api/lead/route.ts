import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/schemas";
import { site } from "@/content/site";

/**
 * Lead handler for every form on the site.
 * Validates with Zod, blocks honeypot spam, rate-limits per IP, then forwards to
 * Resend (RESEND_API_KEY + LEAD_TO_EMAIL) and/or a webhook (LEAD_WEBHOOK_URL).
 * With no env vars set, the lead is logged to the server console (dev mode).
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 8;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > MAX_PER_WINDOW;
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) return NextResponse.json({ ok: false, error: "Too many requests. Please try again in a few minutes." }, { status: 429 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: pretend success so bots learn nothing.
  if (body && typeof body === "object" && "website" in body && (body as { website?: string }).website) {
    return NextResponse.json({ ok: true });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Please check the form.", issues: parsed.error.flatten().fieldErrors }, { status: 422 });
  }
  const lead = { ...parsed.data, receivedAt: new Date().toISOString(), source: req.headers.get("referer") ?? null };
  delete (lead as { website?: string }).website;

  // Optional photo attachments (partner applications): [{ name, dataUrl }], downscaled in the browser.
  const rawPhotos = Array.isArray(lead.data?.photos) ? (lead.data!.photos as { name?: string; dataUrl?: string }[]) : [];
  const photos = rawPhotos
    .slice(0, 5)
    .filter((p) => typeof p?.dataUrl === "string" && /^data:image\/(jpeg|png|webp);base64,/.test(p.dataUrl) && p.dataUrl.length < 7_000_000)
    .map((p, i) => ({ filename: (p.name || `photo-${i + 1}`).replace(/[^\w.-]/g, "_").slice(0, 80), content: p.dataUrl!.split(",")[1] }));
  if (lead.data && "photos" in lead.data) lead.data = { ...lead.data, photos: photos.map((p) => p.filename) };

  const { RESEND_API_KEY, LEAD_TO_EMAIL, LEAD_FROM_EMAIL, LEAD_WEBHOOK_URL } = process.env;
  const tasks: Promise<unknown>[] = [];

  if (RESEND_API_KEY && LEAD_TO_EMAIL) {
    tasks.push(
      (async () => {
        const { Resend } = await import("resend");
        const resend = new Resend(RESEND_API_KEY);
        const rows = Object.entries({ name: lead.name, email: lead.email, phone: lead.phone, message: lead.message, ...(lead.data ?? {}) })
          .filter(([, v]) => v !== undefined && v !== "")
          .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#666">${escapeHtml(k)}</td><td>${escapeHtml(typeof v === "string" ? v : JSON.stringify(v))}</td></tr>`)
          .join("");
        await resend.emails.send({
          from: LEAD_FROM_EMAIL || `${site.name} <onboarding@resend.dev>`,
          to: LEAD_TO_EMAIL.split(",").map((s) => s.trim()),
          replyTo: lead.email || undefined,
          subject: `New ${lead.type} lead: ${lead.name}`,
          html: `<h2>New ${escapeHtml(lead.type)} lead</h2><table>${rows}</table>`,
          attachments: photos.length ? photos : undefined,
        });
      })(),
    );
  }
  if (LEAD_WEBHOOK_URL) {
    tasks.push(fetch(LEAD_WEBHOOK_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...lead, attachments: photos }) }));
  }

  if (!tasks.length) {
    console.log("[lead] (dev mode: no RESEND_API_KEY/LEAD_WEBHOOK_URL set)\n", JSON.stringify(lead, null, 2));
    return NextResponse.json({ ok: true, dev: true });
  }

  const results = await Promise.allSettled(tasks);
  const failed = results.filter((r) => r.status === "rejected");
  if (failed.length === results.length) {
    console.error("[lead] delivery failed", failed);
    return NextResponse.json({ ok: false, error: "We couldn't send your message. Please try WhatsApp or email instead." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
