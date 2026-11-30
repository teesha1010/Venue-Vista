import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, Quote, Star } from "lucide-react";
import { cn } from "@/lib/utils";

const reviews = [
  { name: "Ananya & Rohan Mehta", event: "Wedding · Jaipur", rating: 5, text: "VenueVista helped us find a lakeside palace that felt like it was waiting for us. The enquiry was effortless and the venue team called back the same evening." },
  { name: "Kabir Malhotra", event: "Corporate Gala · Mumbai", rating: 5, text: "We compared five ballrooms in an afternoon. Transparent starting prices meant no surprises — our annual awards night was the best one yet." },
  { name: "Priya Deshpande", event: "Engagement · Goa", rating: 5, text: "A sunset ceremony on the beach with our closest forty people. Every detail on the listing matched reality, down to the floral arch." },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setI((n) => (n + 1) % reviews.length), 6500);
    return () => clearInterval(t);
  }, [playing, i]);

  const go = (d: number) => setI((n) => (n + d + reviews.length) % reviews.length);

  return (
    <div className="relative mx-auto max-w-4xl text-center" aria-roledescription="carousel" aria-label="Customer reviews">
      <Quote className="mx-auto h-12 w-12 animate-float text-gold/70" />
      <div className="relative mt-8 grid">
        {reviews.map((r, idx) => (
          <figure
            key={r.name}
            aria-hidden={idx !== i}
            className={cn("col-start-1 row-start-1 transition-all duration-700", idx === i ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0")}
          >
            <div className="mb-6 flex justify-center gap-1" aria-label={`${r.rating} out of 5 stars`}>
              {Array.from({ length: r.rating }).map((_, s) => <Star key={s} className="h-5 w-5 fill-gold text-gold" />)}
            </div>
            <blockquote className="font-display text-2xl leading-snug text-primary-foreground italic md:text-3xl">“{r.text}”</blockquote>
            <figcaption className="mt-8">
              <p className="font-medium text-primary-foreground">{r.name}</p>
              <p className="mt-1 text-sm tracking-wide text-gold">{r.event}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-10 flex items-center justify-center gap-4">
        <Button variant="unstyled" type="button" onClick={() => go(-1)} aria-label="Previous review" className="rounded-full border border-primary-foreground/25 p-3 text-primary-foreground transition-all hover:border-gold hover:text-gold"><ChevronLeft className="h-5 w-5" /></Button>
        <div className="flex gap-2">
          {reviews.map((r, idx) => (
            <Button variant="unstyled" key={r.name} type="button" onClick={() => setI(idx)} aria-label={`Show review ${idx + 1}`} className={cn("h-1.5 rounded-full transition-all duration-500", idx === i ? "w-10 bg-gold" : "w-4 bg-primary-foreground/30")} />
          ))}
        </div>
        <Button variant="unstyled" type="button" onClick={() => go(1)} aria-label="Next review" className="rounded-full border border-primary-foreground/25 p-3 text-primary-foreground transition-all hover:border-gold hover:text-gold"><ChevronRight className="h-5 w-5" /></Button>
        <Button variant="unstyled" type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause reviews" : "Play reviews"} className="rounded-full p-3 text-primary-foreground/70 hover:text-gold">
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </Button>
      </div>
      <p className="mt-6 text-xs text-primary-foreground/50">Sample reviews shown for demonstration purposes.</p>
    </div>
  );
}
