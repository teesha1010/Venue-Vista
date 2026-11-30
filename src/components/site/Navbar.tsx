import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { cn } from "@/lib/utils";

const links = [
  { to: "/", label: "Home", hash: undefined },
  { to: "/venues", label: "Explore Venues", hash: undefined },
  { to: "/", label: "Categories", hash: "occasions" },
  { to: "/about", label: "About Us", hash: undefined },
  { to: "/contact", label: "Contact", hash: undefined },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const overHero = pathname === "/" || /^\/venues\/[^/]+$/.test(pathname);
  const solid = scrolled || !overHero || open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        solid ? "border-b border-border/70 bg-background/90 py-3 shadow-soft backdrop-blur-md" : "bg-transparent py-5",
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 lg:px-8">
        <Logo light={!solid} />
        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <li key={l.label}>
              <Link
                to={l.to}
                {...(l.hash ? { hash: l.hash } : {})}
                activeOptions={{ exact: true, includeHash: true }}
                className={cn(
                  "group relative text-sm font-medium tracking-wide transition-colors",
                  solid ? "text-foreground/80 hover:text-foreground" : "text-primary-foreground/85 hover:text-primary-foreground",
                )}
              >
                {l.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <Link
            to="/venues"
            className="hidden rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift sm:inline-flex"
          >
            Find Your Venue
          </Link>
          <Button variant="unstyled"
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className={cn("rounded-full p-2.5 lg:hidden", solid ? "text-foreground" : "text-primary-foreground")}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </nav>
      <div className={cn("grid overflow-hidden transition-all duration-500 lg:hidden", open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
        <ul className="min-h-0 space-y-1 px-5 pt-4 pb-6">
          {links.map((l, i) => (
            <li key={l.label} style={{ transitionDelay: `${i * 60}ms` }} className={cn("transition-all duration-500", open ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0")}>
              <Link to={l.to} {...(l.hash ? { hash: l.hash } : {})} onClick={() => setOpen(false)} className="block border-b border-border/60 py-3.5 font-display text-xl text-foreground">
                {l.label}
              </Link>
            </li>
          ))}
          <li className="pt-4">
            <Link to="/venues" className="block rounded-full bg-primary py-3.5 text-center font-medium text-primary-foreground">Find Your Venue</Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
