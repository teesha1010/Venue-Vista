import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { useState } from 'react';
import { ArrowRight, MapPin, Star, Users, Check, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { getVenue, venues, formatINR } from '@/data/venues';
import { Reveal } from '@/components/site/Reveal';
import { VenueCard } from '@/components/site/VenueCard';
import { Button } from '@/components/ui/button';
import { pageMeta } from '@/lib/metadata';
export const Route = createFileRoute('/venues/$id')({
  loader: ({ params }) => { const v = getVenue(params.id); if (!v) throw notFound(); return v; },
  head: ({ loaderData }) => pageMeta(loaderData?.name ?? 'Venue not found', loaderData?.description ?? 'Find your next celebration venue.'),
  notFoundComponent: () => <div className="px-5 py-44 text-center"><h1 className="text-4xl">Venue not found</h1><Link to="/venues" className="mt-8 block text-primary">Explore other venues</Link></div>,
  errorComponent: () => <div className="py-44 text-center">This venue could not be loaded. <Link to="/venues">Explore venues</Link></div>,
  component: VenueDetails,
});
function VenueDetails() {
  const venue = Route.useLoaderData();
  const [gallery, setGallery] = useState<number | null>(null);
  const image = gallery === null ? undefined : venue.gallery[gallery];
  return <>
    <section className="relative flex min-h-[640px] items-end overflow-hidden px-5 pb-16 pt-40 lg:px-8">
      <img src={venue.image} alt={venue.name} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover animate-kenburns" />
      <div className="absolute inset-0 bg-linear-to-t from-overlay/90 via-overlay/25 to-overlay/50" />
      <div className="relative mx-auto w-full max-w-7xl animate-fade-up"><span className="text-xs uppercase tracking-[0.2em] text-gold">{venue.category}</span><h1 className="mt-5 text-4xl md:text-6xl text-primary-foreground">{venue.name}</h1><p className="mt-5 flex items-center gap-2 text-primary-foreground/80"><MapPin size={18} />{venue.area}, {venue.location}</p><p className="mt-4 flex items-center gap-2 text-primary-foreground"><Star className="fill-gold text-gold" size={18} /> {venue.rating} · {venue.reviews} sample reviews</p></div>
    </section>
    <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">{venue.gallery.map((src, i) => <Button variant="unstyled" key={i} onClick={() => setGallery(i)} aria-label={`View gallery image ${i + 1}`} className="group aspect-[4/3] overflow-hidden rounded-xl"><img src={src} alt={`${venue.name} gallery ${i + 1}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" /></Button>)}</div>
      <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_340px]">
        <div className="space-y-12"><Reveal><h2 className="text-3xl">A setting with a story</h2><p className="mt-5 text-muted-foreground leading-relaxed">{venue.description}</p></Reveal><Reveal><h2 className="text-3xl">Amenities</h2><ul className="mt-6 grid gap-4 sm:grid-cols-2">{venue.amenities.map(a => <li key={a} className="flex gap-3 text-muted-foreground"><Check className="text-gold shrink-0" size={18} />{a}</li>)}</ul></Reveal><Reveal><h2 className="text-3xl">Made for your occasion</h2><div className="mt-5 flex flex-wrap gap-3">{venue.eventTypes.map(t => <Link to="/venues" search={{type:t}} key={t} className="border-b border-gold pb-2 text-primary">{t}</Link>)}</div></Reveal><Reveal><h2 className="text-3xl">Venue highlights</h2><ul className="mt-5 space-y-3">{venue.highlights.map(h => <li key={h} className="flex gap-3"><span className="text-gold">✦</span>{h}</li>)}</ul></Reveal><Reveal><h2 className="text-3xl">Location</h2><p className="mt-5 flex gap-3 text-muted-foreground"><MapPin className="shrink-0 text-gold" />{venue.address}</p><p className="mt-3 text-sm text-muted-foreground">Sample venue listing. Confirm location, availability and final quotation before making arrangements.</p></Reveal></div>
        <aside className="h-fit rounded-2xl border border-border bg-card p-8 shadow-soft lg:sticky lg:top-24"><p className="text-xs uppercase tracking-widest text-muted-foreground">Starting from</p><p className="mt-2 font-display text-4xl text-primary">{formatINR(venue.price)}</p><p className="mt-5 flex gap-2 text-muted-foreground"><Users size={18} /> {venue.minGuests}–{venue.capacity} guests</p><Button variant="premium" size="lg" asChild className="mt-8 w-full"><Link to="/enquire/$id" params={{id:venue.id}}>Send Enquiry <ArrowRight /></Link></Button><p className="mt-4 text-xs leading-relaxed text-muted-foreground">Your enquiry does not confirm a booking. Final pricing and availability must be agreed with the venue.</p></aside>
      </div>
      <div className="mt-24"><h2 className="text-4xl">More spaces to fall in love with</h2><div className="mt-10 grid gap-8 md:grid-cols-3">{venues.filter(v => v.id !== venue.id).slice(0,3).map(v => <Reveal key={v.id}><VenueCard venue={v} /></Reveal>)}</div></div>
    </section>
    {image && <div role="dialog" aria-modal="true" aria-label="Venue gallery" className="fixed inset-0 z-[80] flex items-center justify-center bg-overlay/95 p-5" onClick={() => setGallery(null)}><Button variant="unstyled" aria-label="Close gallery" onClick={() => setGallery(null)} className="absolute right-6 top-6 text-primary-foreground p-3"><X /></Button><Button variant="unstyled" aria-label="Previous image" onClick={e => {e.stopPropagation();setGallery(((gallery ?? 0)-1+venue.gallery.length)%venue.gallery.length)}} className="absolute left-4 text-primary-foreground p-3"><ChevronLeft /></Button><img src={image} alt={venue.name} className="max-h-[85vh] max-w-[85vw] object-contain rounded-xl" onClick={e => e.stopPropagation()} /><Button variant="unstyled" aria-label="Next image" onClick={e => {e.stopPropagation();setGallery(((gallery ?? 0)+1)%venue.gallery.length)}} className="absolute right-4 text-primary-foreground p-3"><ChevronRight /></Button></div>}
  </>;
}
