import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { Link } from '@tanstack/react-router';
import { CheckCircle2, LoaderCircle, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { submitEnquiry } from '@/lib/enquiries.functions';
import { enquirySchema, todayIST } from '@/lib/validation';
import { type Venue } from '@/data/venues';

export function EnquiryForm({ venue }: { venue: Venue }) {
  const save = useServerFn(submitEnquiry);
  const mutation = useMutation({ mutationFn: save });
  const [errors, setErrors] = useState<Record<string,string>>({});
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = enquirySchema.safeParse({...data,venue_id:venue.id});
    if (!parsed.success) { const next: Record<string,string> = {}; for(const issue of parsed.error.issues) { const key=String(issue.path[0]); if(!next[key]) next[key]=issue.message; } setErrors(next); return; }
    setErrors({}); mutation.mutate({data:parsed.data});
  }
  if (mutation.data) return <div className="animate-fade-up py-14 text-center"><CheckCircle2 className="mx-auto h-16 w-16 text-gold" /><h2 className="mt-6 text-4xl">Your moment is one step closer.</h2><p className="mt-5 text-muted-foreground">Your enquiry for {venue.name} has been received and securely saved.</p><p className="mt-6 text-xs uppercase tracking-widest text-muted-foreground">Enquiry reference</p><p className="mt-2 font-display text-2xl text-primary">{mutation.data.reference}</p><p className="mt-6 text-sm text-muted-foreground">This is an enquiry, not a confirmed reservation.</p><Button variant="premium" size="lg" asChild className="mt-8"><Link to="/venues">Explore more venues</Link></Button></div>;
  const field = 'w-full rounded-lg border border-input bg-card px-4 py-3 outline-hidden focus:border-gold focus:ring-3 focus:ring-gold/20 transition-all';
  const error = (key:string) => errors[key] ? <p role="alert" className="mt-2 text-sm text-destructive">{errors[key]}</p> : null;
  return <form noValidate onSubmit={submit} className="grid gap-6 sm:grid-cols-2">
    <div><label htmlFor="customer_name" className="mb-2 block text-sm">Full name *</label><input id="customer_name" name="customer_name" autoComplete="name" maxLength={100} className={field} required />{error('customer_name')}</div>
    <div><label htmlFor="email" className="mb-2 block text-sm">Email address *</label><input id="email" name="email" type="email" autoComplete="email" maxLength={255} className={field} required />{error('email')}</div>
    <div><label htmlFor="phone" className="mb-2 block text-sm">Phone number *</label><input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={20} placeholder="+91" className={field} required />{error('phone')}</div>
    <div><label htmlFor="selected_venue" className="mb-2 block text-sm">Selected venue</label><input id="selected_venue" value={venue.name} readOnly className={`${field} bg-secondary`} /></div>
    <div><label htmlFor="event_type" className="mb-2 block text-sm">Event type *</label><select id="event_type" name="event_type" className={field} required defaultValue=""><option value="">Choose an occasion</option>{venue.eventTypes.map(t=><option key={t}>{t}</option>)}</select>{error('event_type')}</div>
    <div><label htmlFor="event_date" className="mb-2 block text-sm">Event date *</label><input id="event_date" name="event_date" type="date" min={todayIST()} className={field} required />{error('event_date')}</div>
    <div><label htmlFor="guest_count" className="mb-2 block text-sm">Expected guest count *</label><input id="guest_count" name="guest_count" type="number" min={1} max={100000} inputMode="numeric" className={field} required />{error('guest_count')}</div>
    <div className="sm:col-span-2"><label htmlFor="additional_requirements" className="mb-2 block text-sm">Additional requirements</label><textarea id="additional_requirements" name="additional_requirements" rows={4} maxLength={2000} className={field} placeholder="Tell us what would make your event special…" />{error('additional_requirements')}</div>
    {mutation.isError && <p role="alert" className="text-destructive sm:col-span-2">We couldn't save your enquiry. Please try again.</p>}
    <div className="sm:col-span-2"><Button type="submit" variant="premium" size="lg" disabled={mutation.isPending}>{mutation.isPending ? <LoaderCircle className="animate-spin" /> : <Send />} {mutation.isPending ? 'Sending enquiry…' : 'Send Enquiry'}</Button><p className="mt-4 text-xs text-muted-foreground">By submitting, you agree to be contacted about this event. No payment is collected.</p></div>
  </form>;
}
