import { useEffect } from "react";

// Counts taps on Call and WhatsApp links so we can see which pages bring interest.
export function TapTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      const href = a?.getAttribute("href") || "";
      const kind = href.startsWith("tel:") ? "call" : /wa\.me|api\.whatsapp\.com/.test(href) ? "whatsapp" : "";
      if (!kind || !a) return;
      const body = JSON.stringify({ kind, page: location.pathname, label: (a.textContent || "").trim().slice(0, 60) });
      try {
        if (!navigator.sendBeacon?.("/api/tap", new Blob([body], { type: "application/json" }))) {
          fetch("/api/tap", { method: "POST", body, keepalive: true, headers: { "content-type": "application/json" } }).catch(() => {});
        }
      } catch {
        // tracking must never break the link
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
