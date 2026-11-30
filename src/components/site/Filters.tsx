import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { Search, X } from "lucide-react";
import { LOCATIONS, EVENT_TYPES, type VenueFilters } from "@/data/venues";

interface Props { value: VenueFilters; onChange: (patch: Partial<VenueFilters>) => void; onClear: () => void }

const box = "w-full rounded-xl border border-input bg-card px-4 py-3 text-sm outline-hidden transition-all duration-300 focus:border-gold focus:ring-3 focus:ring-gold/20";
const lab = "mb-2 block text-[11px] font-semibold tracking-[0.2em] text-muted-foreground uppercase";

export function Filters({ value, onChange, onClear }: Props) {
  const [q, setQ] = useState(value.q ?? "");
  useEffect(() => setQ(value.q ?? ""), [value.q]);
  useEffect(() => {
    const t = setTimeout(() => { if ((value.q ?? "") !== q) onChange({ q: q || undefined }); }, 250);
    return () => clearTimeout(t);
  }, [q]); // eslint-disable-line react-hooks/exhaustive-deps

  const num = (v: string) => { const n = Number(v); return v && n > 0 ? n : undefined; };

  return (
    <div className="space-y-5 rounded-2xl border border-border bg-background p-6 shadow-soft">
      <div>
        <label htmlFor="f-q" className={lab}>Search</label>
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input id="f-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Venue, area or style" className={`${box} pl-11`} />
        </div>
      </div>
      <div>
        <label htmlFor="f-loc" className={lab}>Location</label>
        <select id="f-loc" value={value.location ?? ""} onChange={(e) => onChange({ location: e.target.value || undefined })} className={box}>
          <option value="">All locations</option>
          {LOCATIONS.map((l) => <option key={l}>{l}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="f-type" className={lab}>Event type</label>
        <select id="f-type" value={value.type ?? ""} onChange={(e) => onChange({ type: e.target.value || undefined })} className={box}>
          <option value="">All occasions</option>
          {EVENT_TYPES.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="f-guests" className={lab}>Guests (minimum capacity)</label>
        <input id="f-guests" type="number" min={1} inputMode="numeric" placeholder="e.g. 200" value={value.guests ?? ""} onChange={(e) => onChange({ guests: num(e.target.value) })} className={box} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="f-min" className={lab}>Min budget ₹</label>
          <input id="f-min" type="number" min={0} step={5000} inputMode="numeric" placeholder="0" value={value.min ?? ""} onChange={(e) => onChange({ min: num(e.target.value) })} className={box} />
        </div>
        <div>
          <label htmlFor="f-max" className={lab}>Max budget ₹</label>
          <input id="f-max" type="number" min={0} step={5000} inputMode="numeric" placeholder="Any" value={value.max ?? ""} onChange={(e) => onChange({ max: num(e.target.value) })} className={box} />
        </div>
      </div>
      <Button variant="unstyled" type="button" onClick={onClear} className="flex w-full items-center justify-center gap-2 rounded-full border border-foreground/15 py-3 text-sm font-medium transition-colors hover:border-primary hover:text-primary">
        <X className="h-4 w-4" /> Clear all filters
      </Button>
    </div>
  );
}
