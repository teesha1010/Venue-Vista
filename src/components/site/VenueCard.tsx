import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Heart, MapPin, Star, Users, ArrowUpRight } from "lucide-react";
import { formatINR, type Venue } from "@/data/venues";
import { cn } from "@/lib/utils";

const KEY = "vv-favourites";
function useFavourite(id: string) {
  const [fav, setFav] = useState(false);
  useEffect(() => {
    try { setFav((JSON.parse(localStorage.getItem(KEY) ?? "[]") as string[]).includes(id)); } catch { /* ignore */ }
  }, [id]);
  const toggle = () => {
    setFav((f) => {
      try {
        const list = new Set(JSON.parse(localStorage.getItem(KEY) ?? "[]") as string[]);
        if (f) list.delete(id); else list.add(id);
        localStorage.setItem(KEY, JSON.stringify([...list]));
      } catch { /* ignore */ }
      return !f;
    });
  };
  return [fav, toggle] as const;
}

export function VenueCard({ venue, layout = "grid", eager = false }: { venue: Venue; layout?: "grid" | "list"; eager?: boolean }) {
  const [fav, toggle] = useFavourite(venue.id);
  const list = layout === "list";
  return (
    <article className={cn("group relative flex h-full overflow-hidden rounded-2xl bg-card shadow-soft transition-all duration-500 hover:-translate-y-2 hover:shadow-lift", list ? "flex-col sm:flex-row" : "flex-col")}>
      <div className={cn("relative overflow-hidden", list ? "aspect-[4/3] sm:aspect-auto sm:w-2/5" : "aspect-[4/3]")}>
        <img src={venue.image} alt={venue.name} width={1200} height={912} loading={eager ? "eager" : "lazy"} className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110" />
        <div className="absolute inset-0 bg-linear-to-t from-overlay/60 via-transparent to-transparent" />
        <span className="absolute top-4 left-4 rounded-full bg-background/90 px-3 py-1 text-xs font-medium tracking-wide text-foreground backdrop-blur">{venue.category}</span>
        <Button variant="unstyled"
          type="button"
          onClick={toggle}
          aria-label={fav ? `Remove ${venue.name} from favourites` : `Save ${venue.name} to favourites`}
          aria-pressed={fav}
          className="absolute top-3 right-3 rounded-full bg-background/90 p-2.5 backdrop-blur transition-transform duration-300 hover:scale-110 active:scale-90"
        >
          <Heart className={cn("h-4 w-4 transition-all duration-300", fav ? "scale-110 fill-primary text-primary" : "text-foreground")} />
        </Button>
        <span className="absolute bottom-4 left-4 flex items-center gap-1 text-sm font-medium text-primary-foreground">
          <Star className="h-4 w-4 fill-gold text-gold" /> {venue.rating.toFixed(1)}
          <span className="text-primary-foreground/70">({venue.reviews})</span>
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-2xl leading-tight text-foreground">{venue.name}</h3>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground"><MapPin className="h-4 w-4 text-gold" /> {venue.area}, {venue.location}</p>
        {list && <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">{venue.description}</p>}
        <div className="mt-5 flex items-end justify-between gap-3 border-t border-border pt-5">
          <div>
            <p className="text-xs tracking-wider text-muted-foreground uppercase">Starting from</p>
            <p className="font-display text-xl text-primary">{formatINR(venue.price)}</p>
          </div>
          <p className="flex items-center gap-1.5 text-sm text-muted-foreground"><Users className="h-4 w-4 text-gold" /> Up to {venue.capacity}</p>
        </div>
        <Link
          to="/venues/$id"
          params={{ id: venue.id }}
          className="mt-5 inline-flex items-center justify-center gap-2 rounded-full border border-foreground/15 py-3 text-sm font-medium transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"
        >
          View Details <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </article>
  );
}
