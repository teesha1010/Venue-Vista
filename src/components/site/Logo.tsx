import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("h-9 w-9", className)} aria-hidden="true">
      <circle cx="20" cy="20" r="19" fill="none" stroke="currentColor" strokeWidth="1" opacity=".5" />
      <path d="M8 31V18a12 12 0 0 1 24 0v13" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M14 31V19.5a6 6 0 0 1 12 0V31" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M20 6.5l1.2 2.4 2.6.4-1.9 1.8.5 2.6L20 12.5l-2.4 1.2.5-2.6-1.9-1.8 2.6-.4z" fill="currentColor" />
      <path d="M6 31h28" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="group flex items-center gap-2.5" aria-label="VenueVista home">
      <LogoMark className={cn("text-gold transition-transform duration-700 group-hover:rotate-[360deg]")} />
      <span className={cn("font-display text-2xl tracking-tight", light ? "text-primary-foreground" : "text-foreground")}>
        Venue<span className="italic text-gold">Vista</span>
      </span>
    </Link>
  );
}
