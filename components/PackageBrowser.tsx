"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import PackageCard, { type CardPkg } from "./PackageCard";

/* ------------------------------------------------------------------ */
/* Filter definitions                                                  */
/* ------------------------------------------------------------------ */
type Opt = { id: string; label: string; test: (p: CardPkg) => boolean };

const TYPES: Opt[] = [
  { id: "snow", label: "Snow", test: (p) => p.tags.includes("snow") },
  { id: "couple", label: "Honeymoon", test: (p) => p.tags.includes("couple") },
  { id: "family", label: "Family", test: (p) => p.tags.includes("family") },
  { id: "short", label: "Short breaks", test: (p) => p.tags.includes("short") },
  { id: "offbeat", label: "Offbeat", test: (p) => p.tags.includes("offbeat") },
];
const DURATION: Opt[] = [
  { id: "d1", label: "1 – 3 days", test: (p) => p.nights + 1 <= 3 },
  { id: "d2", label: "4 – 5 days", test: (p) => p.nights + 1 >= 4 && p.nights + 1 <= 5 },
  { id: "d3", label: "6 – 7 days", test: (p) => p.nights + 1 >= 6 && p.nights + 1 <= 7 },
  { id: "d4", label: "8+ days", test: (p) => p.nights + 1 >= 8 },
];
const BUDGET: Opt[] = [
  { id: "b1", label: "Under ₹15,000", test: (p) => p.price < 15000 },
  { id: "b2", label: "₹15,000 – ₹25,000", test: (p) => p.price >= 15000 && p.price < 25000 },
  { id: "b3", label: "₹25,000 – ₹35,000", test: (p) => p.price >= 25000 && p.price < 35000 },
  { id: "b4", label: "₹35,000 & above", test: (p) => p.price >= 35000 },
];
const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);
const monthName = (m: number) => new Date(2000, m - 1, 1).toLocaleString("en-IN", { month: "short" });

const SORTS = [
  { id: "popular", label: "Most popular" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "days-asc", label: "Duration: short to long" },
  { id: "days-desc", label: "Duration: long to short" },
];
const PER_PAGE = 6;

type State = { type: string[]; dur: string[]; budget: string[]; dest: string[]; month: string[]; sort: string; page: number };
const EMPTY: State = { type: [], dur: [], budget: [], dest: [], month: [], sort: "popular", page: 1 };
const LIST_KEYS = ["type", "dur", "budget", "dest", "month"] as const;
type ListKey = (typeof LIST_KEYS)[number];

function fromUrl(): State {
  const q = new URLSearchParams(window.location.search);
  const s: State = { ...EMPTY };
  for (const k of LIST_KEYS) s[k] = q.get(k)?.split(",").filter(Boolean) || [];
  s.sort = q.get("sort") || "popular";
  s.page = Math.max(1, Number(q.get("page")) || 1);
  return s;
}
function toUrl(s: State) {
  const q = new URLSearchParams();
  for (const k of LIST_KEYS) if (s[k].length) q.set(k, s[k].join(","));
  if (s.sort !== "popular") q.set("sort", s.sort);
  if (s.page > 1) q.set("page", String(s.page));
  const qs = q.toString();
  window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
}

/* ------------------------------------------------------------------ */

export default function PackageBrowser({ packages, destinations }: { packages: CardPkg[]; destinations: { slug: string; name: string }[] }) {
  const [s, setS] = useState<State>(EMPTY);
  const [drawer, setDrawer] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const loaded = useRef(false);

  useEffect(() => { setS(fromUrl()); loaded.current = true; }, []);
  useEffect(() => { if (loaded.current) toUrl(s); }, [s]);
  useEffect(() => { document.body.style.overflow = drawer ? "hidden" : ""; }, [drawer]);

  const DEST: Opt[] = useMemo(() => destinations
    .filter((d) => packages.some((p) => p.stops.some((st) => st.destination === d.slug)))
    .map((d) => ({ id: d.slug, label: d.name, test: (p: CardPkg) => p.stops.some((st) => st.destination === d.slug) })), [destinations, packages]);
  const MONTH: Opt[] = MONTHS.map((m) => ({ id: String(m), label: monthName(m), test: (p) => !p.months?.length || p.months.includes(m) }));
  const GROUPS: Record<ListKey, Opt[]> = { type: TYPES, dur: DURATION, budget: BUDGET, dest: DEST, month: MONTH };

  // a package passes a group if no option is ticked, or it matches ANY ticked option (OR within a group, AND across groups)
  const passes = (p: CardPkg, st: State, skip?: ListKey) =>
    LIST_KEYS.every((k) => k === skip || !st[k].length || GROUPS[k].some((o) => st[k].includes(o.id) && o.test(p)));

  const filtered = useMemo(() => {
    const list = packages.filter((p) => passes(p, s));
    const by: Record<string, (a: CardPkg, b: CardPkg) => number> = {
      popular: (a, b) => (a.order ?? 99) - (b.order ?? 99),
      "price-asc": (a, b) => a.price - b.price, "price-desc": (a, b) => b.price - a.price,
      "days-asc": (a, b) => a.nights - b.nights, "days-desc": (a, b) => b.nights - a.nights,
    };
    return [...list].sort(by[s.sort] || by.popular);
  }, [packages, s]); // eslint-disable-line react-hooks/exhaustive-deps

  // live counts: how many results each option would give with the other filters applied
  const count = (k: ListKey, o: Opt) => packages.filter((p) => passes(p, s, k) && o.test(p)).length;

  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const page = Math.min(s.page, pages);
  const shown = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const active = LIST_KEYS.reduce((n, k) => n + s[k].length, 0);

  const toggle = (k: ListKey, id: string) => setS((st) => ({ ...st, page: 1, [k]: st[k].includes(id) ? st[k].filter((x) => x !== id) : [...st[k], id] }));
  const goPage = (n: number) => { setS((st) => ({ ...st, page: n })); top.current?.scrollIntoView({ behavior: "smooth", block: "start" }); };
  const clear = () => setS((st) => ({ ...EMPTY, sort: st.sort }));

  const Group = ({ k, title }: { k: ListKey; title: string }) => (
    <fieldset className="fgroup">
      <legend>{title}</legend>
      <div className={k === "month" ? "months" : ""}>
        {GROUPS[k].map((o) => {
          const n = count(k, o);
          return (
            <label key={o.id} className={`${s[k].includes(o.id) ? "on" : ""}${n === 0 && !s[k].includes(o.id) ? " none" : ""}`}>
              <input type="checkbox" checked={s[k].includes(o.id)} onChange={() => toggle(k, o.id)} />
              <span>{o.label}</span>{k !== "month" && <em>{n}</em>}
            </label>
          );
        })}
      </div>
    </fieldset>
  );

  const chips = LIST_KEYS.flatMap((k) => s[k].map((id) => ({ k, id, label: GROUPS[k].find((o) => o.id === id)?.label || id })));

  return (
    <div className="browser" ref={top}>
      <div className="type-tabs" role="tablist" aria-label="Trip type">
        <button role="tab" aria-selected={!s.type.length} className={!s.type.length ? "on" : ""} onClick={() => setS((st) => ({ ...st, type: [], page: 1 }))}>All journeys <em>{packages.filter((p) => passes(p, s, "type")).length}</em></button>
        {TYPES.map((o) => {
          const n = count("type", o);
          if (!n && !s.type.includes(o.id)) return null;
          return <button key={o.id} role="tab" aria-selected={s.type.includes(o.id)} className={s.type.includes(o.id) ? "on" : ""} onClick={() => toggle("type", o.id)}>{o.label} <em>{n}</em></button>;
        })}
      </div>

      <div className="browser-in">
        <aside className={`filters-panel${drawer ? " open" : ""}`} aria-label="Filters">
          <div className="fp-head">
            <b>Filter journeys</b>
            {active > 0 && <button className="linkbtn" onClick={clear}>Clear all</button>}
            <button className="fp-close" onClick={() => setDrawer(false)} aria-label="Close filters">✕</button>
          </div>
          <Group k="dur" title="Trip length" />
          <Group k="budget" title="Budget per person" />
          <Group k="dest" title="Destinations" />
          <Group k="month" title="Travel month" />
          <div className="fp-foot"><button className="pill pill-teal pill-block" onClick={() => setDrawer(false)}>Show {filtered.length} journey{filtered.length === 1 ? "" : "s"}</button></div>
        </aside>
        {drawer && <div className="fp-dim" onClick={() => setDrawer(false)} />}

        <div className="results">
          <div className="rbar">
            <button className="pill pill-line fp-open" onClick={() => setDrawer(true)}>Filters{active ? ` (${active})` : ""}</button>
            <p className="rcount" aria-live="polite">
              {filtered.length ? <>Showing <b>{(page - 1) * PER_PAGE + 1}–{(page - 1) * PER_PAGE + shown.length}</b> of <b>{filtered.length}</b> journeys</> : "No journeys match"}
              <small>Prices per person, two sharing a room</small>
            </p>
            <label className="sort">
              <span>Sort</span>
              <select value={s.sort} onChange={(e) => setS((st) => ({ ...st, sort: e.target.value, page: 1 }))}>
                {SORTS.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
              </select>
            </label>
          </div>

          {chips.length > 0 && (
            <div className="chips">
              {chips.map((c) => <button key={c.k + c.id} onClick={() => toggle(c.k, c.id)} aria-label={`Remove filter ${c.label}`}>{c.label} <span aria-hidden="true">✕</span></button>)}
              <button className="linkbtn" onClick={clear}>Clear all</button>
            </div>
          )}

          {shown.length ? (
            <div className="jgrid two">{shown.map((p, i) => <PackageCard key={p.slug} p={p} delay={i % 2} />)}</div>
          ) : (
            <div className="empty">
              <div className="script">Nothing quite fits</div>
              <p>Try removing a filter — or tell us what you have in mind and we&apos;ll design a trip around it.</p>
              <button className="pill pill-line" onClick={clear}>Clear filters</button>
            </div>
          )}

          {pages > 1 && (
            <nav className="pager" aria-label="Pages">
              <button disabled={page === 1} onClick={() => goPage(page - 1)}>← Prev</button>
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                <button key={n} className={n === page ? "on" : ""} aria-current={n === page ? "page" : undefined} onClick={() => goPage(n)}>{n}</button>
              ))}
              <button disabled={page === pages} onClick={() => goPage(page + 1)}>Next →</button>
            </nav>
          )}
        </div>
      </div>
    </div>
  );
}
