import { defineHandler } from "nitro/h3";
import { json, logTap } from "../../utils/store";

const clip = (v: unknown, n: number) => String(v ?? "").trim().slice(0, n);
const KINDS = ["call", "whatsapp"];

// Records that a visitor tapped a Call or WhatsApp button. Never fails the page.
export default defineHandler(async (event) => {
  try {
    const body = (await event.req.json()) as Record<string, unknown>;
    const kind = clip(body.kind, 20);
    if (!KINDS.includes(kind)) return json({ ok: false }, { status: 400 });
    await logTap({ kind, page: clip(body.page, 200), label: clip(body.label, 80) });
  } catch {
    // ignore
  }
  return json({ ok: true });
});
