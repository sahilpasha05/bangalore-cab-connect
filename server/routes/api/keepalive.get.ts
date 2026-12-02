import { defineHandler } from "nitro/h3";
import { json, listBookings } from "../../utils/store";

// Hit daily by a Vercel cron so the Supabase free project never counts as inactive and pauses.
// Runs a real (read-only) database query and reveals nothing.
export default defineHandler(async () => {
  try {
    await listBookings();
    return json({ ok: true });
  } catch {
    return json({ ok: false }, { status: 503 });
  }
});
