"use client";
import { toggleSaved, useStore } from "@/lib/store";

/** Heart button to save a package to "My trips". Safe to place inside a link. */
export default function SaveButton({ slug, title, variant = "card" }: { slug: string; title: string; variant?: "card" | "inline" }) {
  const [saved] = useStore<string[]>("saved", []);
  const on = saved.includes(slug);
  return (
    <button type="button" className={`save-btn ${variant}${on ? " on" : ""}`} aria-pressed={on}
      aria-label={on ? `Remove ${title} from My trips` : `Save ${title} to My trips`}
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleSaved(slug); }}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.4-9.3-9.1C1.5 8.2 3.6 4.5 7.2 4.5c2 0 3.5 1.1 4.8 2.8 1.3-1.7 2.8-2.8 4.8-2.8 3.6 0 5.7 3.7 4.5 6.9-1.8 4.7-9.3 9.1-9.3 9.1z" /></svg>
      {variant === "inline" && <span>{on ? "Saved to My trips" : "Save to My trips"}</span>}
    </button>
  );
}
