import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { MapPin, Users } from 'lucide-react';
import { getVenue, formatINR } from '@/data/venues';
import { PageHeader } from '@/components/site/PageHeader';
import { EnquiryForm } from '@/components/site/EnquiryForm';
import { pageMeta } from '@/lib/metadata';
export const Route = createFileRoute('/enquire/$id')({
 loader: ({params}) => {const venue=getVenue(params.id); if(!venue) throw notFound(); return venue;},
 head: ({loaderData}) => pageMeta(`Enquire about ${loaderData?.name ?? 'a venue'}`, 'Share your occasion, event date and guest count with VenueVista.'),
 notFoundComponent: () => <div className="py-44 text-center">Venue not found. <Link to="/venues">Explore venues</Link></div>,
 errorComponent: () => <div className="py-44 text-center">This enquiry page could not be loaded.</div>,
 component: EnquirePage,
});
function EnquirePage(){const venue=Route.useLoaderData();return <><PageHeader eyebrow="Begin your celebration" title="Let's Make It Unforgettable." intro="A few details are all we need to start your venue enquiry."/><section className="mx-auto max-w-7xl grid gap-12 px-5 py-16 lg:grid-cols-[1fr_350px] lg:px-8"><EnquiryForm venue={venue}/><aside className="h-fit overflow-hidden rounded-2xl bg-card shadow-soft"><img src={venue.image} alt={venue.name} className="w-full aspect-[4/3] object-cover"/><div className="p-7"><h2 className="text-2xl">{venue.name}</h2><p className="mt-4 flex gap-2 text-muted-foreground"><MapPin size={18}/>{venue.location}</p><p className="mt-3 flex gap-2 text-muted-foreground"><Users size={18}/>Up to {venue.capacity} guests</p><p className="mt-6 text-xs uppercase tracking-widest text-muted-foreground">Starting from</p><p className="mt-2 font-display text-3xl text-primary">{formatINR(venue.price)}</p><p className="mt-4 text-xs text-muted-foreground">Sample price, subject to a final venue quotation.</p></div></aside></section></>}
