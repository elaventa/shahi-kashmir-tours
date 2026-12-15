"use client";
import { useEffect, useState } from "react";

/**
 * Tiny browser-only store (localStorage) for saved trips, recently viewed packages and quote history.
 * Nothing leaves the visitor's device. Every access is wrapped in try/catch because storage can be
 * unavailable (private mode, blocked cookies).
 */
export type QuoteRecord = { id: string; at: string; title: string; details: string[] };
const KEYS = { saved: "sk_saved", recent: "sk_recent", quotes: "sk_quotes" } as const;
type Key = keyof typeof KEYS;

function read<T>(k: Key, fallback: T): T {
  try { const v = localStorage.getItem(KEYS[k]); return v ? (JSON.parse(v) as T) : fallback; } catch { return fallback; }
}
function write<T>(k: Key, v: T) {
  try { localStorage.setItem(KEYS[k], JSON.stringify(v)); window.dispatchEvent(new CustomEvent("sk-store", { detail: k })); } catch {}
}

export function useStore<T>(k: Key, fallback: T): [T, (v: T) => void] {
  const [val, setVal] = useState<T>(fallback);
  useEffect(() => {
    setVal(read(k, fallback));
    const on = (e: Event) => { if ((e as CustomEvent).detail === k) setVal(read(k, fallback)); };
    const onStorage = (e: StorageEvent) => { if (e.key === KEYS[k]) setVal(read(k, fallback)); };
    window.addEventListener("sk-store", on); window.addEventListener("storage", onStorage);
    return () => { window.removeEventListener("sk-store", on); window.removeEventListener("storage", onStorage); };
  }, [k]); // eslint-disable-line react-hooks/exhaustive-deps
  return [val, (v: T) => { setVal(v); write(k, v); }];
}

export function toggleSaved(slug: string) {
  const s = read<string[]>("saved", []);
  write("saved", s.includes(slug) ? s.filter((x) => x !== slug) : [slug, ...s]);
}
export function pushRecent(slug: string) {
  const r = read<string[]>("recent", []).filter((x) => x !== slug);
  write("recent", [slug, ...r].slice(0, 8));
}
export function addQuote(title: string, details: string[]) {
  const q = read<QuoteRecord[]>("quotes", []);
  write("quotes", [{ id: Math.random().toString(36).slice(2, 9), at: new Date().toISOString(), title, details }, ...q].slice(0, 30));
}
export function removeQuote(id: string) {
  write("quotes", read<QuoteRecord[]>("quotes", []).filter((q) => q.id !== id));
}
