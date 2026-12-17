import { useState } from "react";

export function ChristmasAnnouncement({ message }: { message: string }) {
  const [dismissed, setDismissed] = useState(() => {
    try { return window.sessionStorage.getItem("medlink-christmas-announcement-dismissed") === "1"; }
    catch { return false; }
  });
  if (dismissed) return null;
  return (
    <aside className="christmas-announcement" aria-label="Seasonal announcement">
      <span aria-hidden="true" className="christmas-announcement__ornaments"><i>✦</i><b /><b /><i>✧</i></span>
      <p>{message}</p>
      <button type="button" aria-label="Dismiss seasonal announcement" onClick={() => {
        try { window.sessionStorage.setItem("medlink-christmas-announcement-dismissed", "1"); } catch { /* session storage may be unavailable */ }
        setDismissed(true);
      }}>×</button>
    </aside>
  );
}
