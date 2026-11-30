import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Linkedin, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { Logo } from "./Logo";
import { EVENT_TYPES } from "@/data/venues";

export function Footer() {
  return (
    <footer className="bg-charcoal text-primary-foreground/80">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="space-y-5">
          <Logo light />
          <p className="max-w-xs text-sm leading-relaxed">Find the space. Create the moment. Curated venues for life's most beautiful celebrations across India.</p>
          <div className="flex gap-3">
            {[
              { I: Instagram, l: "Instagram", h: "https://instagram.com" },
              { I: Facebook, l: "Facebook", h: "https://facebook.com" },
              { I: Linkedin, l: "LinkedIn", h: "https://linkedin.com" },
              { I: Youtube, l: "YouTube", h: "https://youtube.com" },
            ].map(({ I, l, h }) => (
              <a key={l} href={h} target="_blank" rel="noreferrer" aria-label={l} className="rounded-full border border-primary-foreground/20 p-2.5 transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:text-gold">
                <I className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-5 text-lg text-primary-foreground">Explore</h3>
          <ul className="space-y-3 text-sm">
            <li><Link to="/" className="hover:text-gold">Home</Link></li>
            <li><Link to="/venues" className="hover:text-gold">Explore Venues</Link></li>
            <li><Link to="/about" className="hover:text-gold">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-gold">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-5 text-lg text-primary-foreground">Occasions</h3>
          <ul className="space-y-3 text-sm">
            {EVENT_TYPES.map((t) => (
              <li key={t}><Link to="/venues" search={{ type: t }} className="hover:text-gold">{t}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-5 text-lg text-primary-foreground">Get in touch</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3"><Mail className="h-4 w-4 shrink-0 text-gold" /> Email details coming soon</li>
            <li className="flex gap-3"><Phone className="h-4 w-4 shrink-0 text-gold" /> Phone details coming soon</li>
            <li className="flex gap-3"><MapPin className="h-4 w-4 shrink-0 text-gold" /> India · address to be confirmed</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <p className="mx-auto max-w-7xl px-5 py-6 text-xs lg:px-8">© {new Date().getFullYear()} VenueVista. All rights reserved. Venue details and reviews shown are sample content.</p>
      </div>
    </footer>
  );
}
