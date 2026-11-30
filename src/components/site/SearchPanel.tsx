import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { MapPin, Sparkles, Users, Wallet, Search } from "lucide-react";
import { LOCATIONS, EVENT_TYPES, BUDGET_RANGES } from "@/data/venues";

export function SearchPanel() {
  const navigate = useNavigate();
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const [guests, setGuests] = useState("");
  const [budget, setBudget] = useState("0");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const b = BUDGET_RANGES[Number(budget)] ?? BUDGET_RANGES[0];
    const g = Number(guests);
    navigate({
      to: "/venues",
      search: {
        ...(location && { location }),
        ...(type && { type }),
        ...(g > 0 && { guests: g }),
        ...(b.min > 0 && { min: b.min }),
        ...(b.max > 0 && { max: b.max }),
      },
    });
  };

  const field = "w-full bg-transparent text-sm font-medium text-primary-foreground outline-hidden [&>option]:text-foreground";
  const cell = "group flex flex-col gap-1.5 px-5 py-4 transition-colors duration-300 hover:bg-primary-foreground/5 lg:px-6";
  const label = "flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-gold uppercase";

  return (
    <form onSubmit={submit} className="overflow-hidden rounded-3xl border border-primary-foreground/20 bg-overlay/45 shadow-lift backdrop-blur-xl" aria-label="Search venues">
      <div className="grid divide-y divide-primary-foreground/15 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-[1fr_1fr_1fr_1fr_auto] lg:divide-x">
        <label className={cell}>
          <span className={label}><MapPin className="h-3.5 w-3.5" /> Location</span>
          <select value={location} onChange={(e) => setLocation(e.target.value)} className={field}>
            <option value="">Anywhere in India</option>
            {LOCATIONS.map((l) => <option key={l}>{l}</option>)}
          </select>
        </label>
        <label className={cell}>
          <span className={label}><Sparkles className="h-3.5 w-3.5" /> Event type</span>
          <select value={type} onChange={(e) => setType(e.target.value)} className={field}>
            <option value="">All occasions</option>
            {EVENT_TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
        <label className={cell}>
          <span className={label}><Users className="h-3.5 w-3.5" /> Guests</span>
          <input type="number" min={1} inputMode="numeric" placeholder="e.g. 250" value={guests} onChange={(e) => setGuests(e.target.value)} className={`${field} placeholder:text-primary-foreground/50`} />
        </label>
        <label className={cell}>
          <span className={label}><Wallet className="h-3.5 w-3.5" /> Budget</span>
          <select value={budget} onChange={(e) => setBudget(e.target.value)} className={field}>
            {BUDGET_RANGES.map((b, i) => <option key={b.label} value={i}>{b.label}</option>)}
          </select>
        </label>
        <div className="p-3 sm:col-span-2 lg:col-span-1">
          <Button variant="unstyled" type="submit" className="flex h-full min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-primary px-8 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:bg-gold hover:text-charcoal">
            <Search className="h-4 w-4" /> Explore Venues
          </Button>
        </div>
      </div>
    </form>
  );
}
