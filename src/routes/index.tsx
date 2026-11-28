import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Gem, ReceiptText, Send, Sparkles, MapPin, Users, Search, Scale, Check } from "lucide-react";
import { images, venues, EVENT_TYPES, formatINR, getVenue } from "@/data/venues";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { SearchPanel } from "@/components/site/SearchPanel";
import { CategoryCard } from "@/components/site/CategoryCard";
import { VenueCard } from "@/components/site/VenueCard";
import { Testimonials } from "@/components/site/Testimonials";
import { CountUp } from "@/components/site/CountUp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VenueVista — Find the perfect venue for unforgettable moments" },
      { name: "description", content: "Discover handpicked wedding, corporate and celebration venues in Mumbai, Pune, Jaipur, Goa and beyond." },
      { property: "og:title", content: "VenueVista — Find the space. Create the moment." },
      { property: "og:description", content: "Handpicked event venues across India with transparent pricing and effortless enquiries." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const categoryImages: Record<string, string> = {
  Weddings: images.mandap,
  "Corporate Events": images.corporate,
  "Private Parties": images.rooftop,
  "Engagements & Celebrations": images.beach,
};

function Index() {
  const featured = [...venues].sort((a, b) => a.recommended - b.recommended).slice(0, 6);
  const spotlight = getVenue("rajmahal-palace-jaipur")!;
  return (
    <>
      <Hero />
      <CityMarquee />

      {/* Occasions */}
      <section id="occasions" className="scroll-mt-20 px-5 py-24 md:py-32 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Explore by occasion" title="Every Occasion Deserves an Extraordinary Setting." />
            <Reveal delay={150}>
              <Link to="/venues" className="group inline-flex items-center gap-2 text-sm font-medium text-primary">
                View all venues <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
          <div className="mt-14 grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4 lg:grid-rows-2">
            {EVENT_TYPES.map((t, i) => (
              <Reveal key={t} delay={i * 120} variant="zoom" className={i === 0 ? "lg:col-span-2 lg:row-span-2" : i === 3 ? "lg:col-span-2" : ""}>
                <CategoryCard title={t} image={categoryImages[t] ?? images.heroPalace} count={venues.filter((v) => v.eventTypes.includes(t)).length} tall={i === 0} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="bg-secondary px-5 py-24 md:py-32 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading center eyebrow="Featured venues" title="Spaces That Make Every Moment Special." intro="A curated selection of our most-loved venues, chosen for their setting, service and sense of occasion." />
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((v, i) => (
              <Reveal key={v.id} delay={(i % 3) * 120}>
                <VenueCard venue={v} />
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-14 text-center">
            <Link to="/venues" className="inline-flex items-center gap-2 rounded-full border border-foreground/20 px-8 py-3.5 text-sm font-medium transition-all duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground">
              Browse all {venues.length} venues <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Why */}
      <section className="px-5 py-24 md:py-32 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <SectionHeading eyebrow="Why VenueVista" title="A Better Way to Find Your Perfect Venue." intro="We visit, vet and photograph every venue so you can plan with confidence — and spend your energy on the celebration itself." />
            <Reveal delay={200} className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-8">
              {[
                { n: 120, s: "+", l: "Curated venues" },
                { n: 5, s: "", l: "Cities" },
                { n: 4800, s: "+", l: "Enquiries sent" },
              ].map((x) => (
                <div key={x.l}>
                  <p className="font-display text-3xl text-primary md:text-4xl"><CountUp to={x.n} />{x.s}</p>
                  <p className="mt-1 text-xs tracking-wide text-muted-foreground uppercase">{x.l}</p>
                </div>
              ))}
            </Reveal>
            <p className="mt-3 text-xs text-muted-foreground">Illustrative figures.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {[
              { I: Gem, t: "Handpicked Venues", d: "Every space is personally reviewed for ambience, service and authenticity." },
              { I: ReceiptText, t: "Transparent Pricing", d: "Clear starting prices up front, so you can shortlist with confidence." },
              { I: Send, t: "Effortless Enquiries", d: "Share your date, guests and wishes once — we pass them straight to the venue." },
              { I: Sparkles, t: "Memorable Experiences", d: "Settings chosen to turn a gathering into a story told for years." },
            ].map(({ I, t, d }, i) => (
              <Reveal key={t} delay={i * 120} className={i % 2 === 1 ? "sm:translate-y-10" : ""}>
                <div className="group h-full rounded-2xl border border-border bg-card p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/60 hover:shadow-lift">
                  <span className="inline-flex rounded-full border border-gold/40 p-3.5 text-gold transition-all duration-500 group-hover:rotate-12 group-hover:bg-gold group-hover:text-charcoal">
                    <I className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <h3 className="mt-6 text-2xl text-foreground">{t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Spotlight */}
      <section className="px-5 pb-24 md:pb-32 lg:px-8">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-3xl bg-charcoal shadow-lift lg:grid-cols-2">
          <Reveal variant="left" className="relative min-h-[420px] overflow-hidden lg:min-h-[640px]">
            <img src={spotlight.image} alt={spotlight.name} loading="lazy" width={1200} height={1408} className="absolute inset-0 h-full w-full object-cover transition-transform duration-[2s] hover:scale-105" />
            <span className="absolute top-6 left-6 rounded-full bg-gold px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-charcoal uppercase">Signature venue</span>
          </Reveal>
          <Reveal variant="right" className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
            <p className="text-xs font-semibold tracking-[0.3em] text-gold uppercase">{spotlight.name}</p>
            <h2 className="mt-5 text-4xl leading-tight text-primary-foreground md:text-5xl">
              Beyond Ordinary. <span className="italic text-shimmer">Truly Unforgettable.</span>
            </h2>
            <span className="gold-rule mt-8 block h-px w-24 bg-gold" />
            <p className="mt-8 leading-relaxed text-primary-foreground/75">{spotlight.description}</p>
            <dl className="mt-10 grid grid-cols-3 gap-4 border-y border-primary-foreground/15 py-6">
              <div><dt className="text-xs tracking-wider text-primary-foreground/55 uppercase">Location</dt><dd className="mt-1.5 text-primary-foreground">{spotlight.location}</dd></div>
              <div><dt className="text-xs tracking-wider text-primary-foreground/55 uppercase">Capacity</dt><dd className="mt-1.5 text-primary-foreground">{spotlight.capacity} guests</dd></div>
              <div><dt className="text-xs tracking-wider text-primary-foreground/55 uppercase">From</dt><dd className="mt-1.5 text-gold">{formatINR(spotlight.price)}</dd></div>
            </dl>
            <Link to="/venues/$id" params={{ id: spotlight.id }} className="group mt-10 inline-flex w-fit items-center gap-3 rounded-full bg-gold px-8 py-4 text-sm font-semibold text-charcoal transition-all duration-300 hover:bg-primary-foreground">
              Explore This Venue <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-secondary px-5 py-24 md:py-32 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading center eyebrow="Pricing & planning" title="Something Beautiful for Every Budget." intro="Indicative starting points to help you plan. Final quotations depend on the venue, date, guest count and services." />
          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {[
              { t: "Intimate Celebrations", p: 25000, g: "Up to 80 guests", f: ["Private dining rooms & villas", "Roka, anniversaries, birthdays", "Curated set menus"], max: 75000 },
              { t: "Elegant Gatherings", p: 75000, g: "80 – 300 guests", f: ["Gardens, rooftops & banquets", "Sangeet, receptions, offsites", "Decor & catering partners"], max: 150000, feat: true },
              { t: "Grand Celebrations", p: 150000, g: "300+ guests", f: ["Palaces, ballrooms & estates", "Multi-day weddings & galas", "Stay-in heritage suites"], max: 0 },
            ].map((c, i) => (
              <Reveal key={c.t} delay={i * 140}>
                <div className={`relative flex h-full flex-col rounded-3xl p-10 transition-all duration-500 hover:-translate-y-2 ${c.feat ? "bg-primary text-primary-foreground shadow-lift" : "border border-border bg-card shadow-soft hover:shadow-lift"}`}>
                  {c.feat && <span className="absolute -top-3 left-10 rounded-full bg-gold px-4 py-1 text-xs font-semibold tracking-wider text-charcoal uppercase">Most popular</span>}
                  <h3 className="text-2xl">{c.t}</h3>
                  <p className={`mt-2 text-sm ${c.feat ? "text-primary-foreground/70" : "text-muted-foreground"}`}>{c.g}</p>
                  <p className={`mt-8 text-xs tracking-wider uppercase ${c.feat ? "text-primary-foreground/70" : "text-muted-foreground"}`}>Starting from</p>
                  <p className="font-display text-5xl">{formatINR(c.p)}</p>
                  <ul className="mt-8 flex-1 space-y-3 text-sm">
                    {c.f.map((f) => <li key={f} className="flex gap-3"><Check className="h-4 w-4 shrink-0 text-gold" /> {f}</li>)}
                  </ul>
                  <Link
                    to="/venues"
                    search={{ min: c.p, ...(c.max > 0 && { max: c.max }) }}
                    className={`mt-10 inline-flex items-center justify-center gap-2 rounded-full py-3.5 text-sm font-medium transition-all duration-300 ${c.feat ? "bg-gold text-charcoal hover:bg-primary-foreground" : "border border-foreground/20 hover:border-primary hover:bg-primary hover:text-primary-foreground"}`}
                  >
                    Explore venues <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-10 text-center text-sm text-muted-foreground">These are indicative sample budgets, not guaranteed venue quotations.</p>
        </div>
      </section>

      {/* How it works */}
      <section className="px-5 py-24 md:py-32 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading center eyebrow="How it works" title="Three Simple Steps to Your Venue." />
          <div className="relative mt-20 grid gap-14 md:grid-cols-3 md:gap-8">
            <Reveal className="absolute top-10 right-[16%] left-[16%] hidden md:block">
              <span className="gold-rule block h-px w-full bg-linear-to-r from-gold/30 via-gold to-gold/30" />
            </Reveal>
            {[
              { I: Search, t: "Discover", d: "Explore curated venues across India's most loved destinations." },
              { I: Scale, t: "Compare", d: "Find the venue that matches your guests, style and budget." },
              { I: Send, t: "Enquire", d: "Send your event requirements directly to the venue team." },
            ].map(({ I, t, d }, i) => (
              <Reveal key={t} delay={i * 200} className="relative text-center">
                <div className="group relative mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-gold bg-background">
                  <span className="absolute inset-[-8px] animate-spin-slow rounded-full border border-dashed border-gold/40" />
                  <I className="h-7 w-7 text-primary" strokeWidth={1.5} />
                  <span className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-primary font-display text-sm text-primary-foreground">0{i + 1}</span>
                </div>
                <h3 className="mt-8 text-3xl">{t}</h3>
                <p className="mx-auto mt-3 max-w-xs text-muted-foreground">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative overflow-hidden bg-charcoal px-5 py-24 md:py-32 lg:px-8">
        <div className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 animate-float rounded-full bg-primary/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-40 -bottom-40 h-96 w-96 animate-float rounded-full bg-gold/20 blur-3xl [animation-delay:-3s]" />
        <div className="relative">
          <SectionHeading center light eyebrow="Kind words" title="Moments Our Couples & Clients Remember." />
          <div className="mt-14"><Testimonials /></div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative flex min-h-[560px] items-center overflow-hidden px-5 py-24 lg:px-8">
        <img src={images.garden} alt="" loading="lazy" width={1200} height={912} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-overlay/65" />
        <Reveal className="relative mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-[0.3em] text-gold uppercase">Begin your story</p>
          <h2 className="mt-6 text-4xl leading-tight text-primary-foreground md:text-6xl">Your Perfect Celebration Starts Here.</h2>
          <p className="mt-6 text-lg text-primary-foreground/80">Discover the venue. Imagine the moment. Make it unforgettable.</p>
          <Link to="/venues" className="group mt-10 inline-flex items-center gap-3 rounded-full bg-primary px-10 py-4 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-1 hover:bg-gold hover:text-charcoal hover:shadow-lift">
            Explore All Venues <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </section>
    </>
  );
}

function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden pt-32 pb-12 md:items-center md:pb-16">
      <img src={images.heroPalace} alt="Candle-lit palace ballroom dressed for an Indian wedding" width={1920} height={1088} fetchPriority="high" className="absolute inset-0 h-full w-full animate-kenburns object-cover" />
      <div className="absolute inset-0 bg-linear-to-b from-overlay/70 via-overlay/40 to-overlay/80" />
      <div className="relative mx-auto w-full max-w-7xl px-5 lg:px-8">
        <div className="max-w-3xl">
          <p className="flex animate-fade-up items-center gap-3 text-xs font-semibold tracking-[0.35em] text-gold uppercase">
            <span className="h-px w-12 animate-line-grow bg-gold [animation-delay:.3s]" /> Find the space. Create the moment.
          </p>
          <h1 className="mt-6 animate-fade-up text-[2.6rem] leading-[1.05] text-primary-foreground [animation-delay:.15s] sm:text-6xl lg:text-7xl">
            Find the perfect place for your <span className="italic text-shimmer">unforgettable</span> moments.
          </h1>
          <p className="mt-6 max-w-xl animate-fade-up text-base leading-relaxed text-primary-foreground/80 [animation-delay:.35s] md:text-lg">
            From intimate celebrations to grand occasions, discover extraordinary spaces for life's most beautiful moments.
          </p>
        </div>
        <div className="mt-10 animate-fade-up [animation-delay:.55s] md:mt-14"><SearchPanel /></div>
        <div className="mt-8 flex animate-fade-up flex-wrap items-center gap-x-8 gap-y-3 text-sm text-primary-foreground/75 [animation-delay:.75s]">
          <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-gold" /> Mumbai · Pune · Jaipur · Goa · Udaipur</span>
          <span className="flex items-center gap-2"><Users className="h-4 w-4 text-gold" /> 10 to 800 guests</span>
        </div>
      </div>
      <a href="#occasions" aria-label="Scroll to occasions" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block">
        <span className="flex h-11 w-7 justify-center rounded-full border border-primary-foreground/40 pt-2">
          <span className="h-2 w-1 animate-scroll-dot rounded-full bg-gold" />
        </span>
      </a>
    </section>
  );
}

function CityMarquee() {
  const items = ["Weddings", "Jaipur", "Corporate Galas", "Goa", "Sangeet Nights", "Mumbai", "Engagements", "Udaipur", "Private Parties", "Pune"];
  return (
    <div className="overflow-hidden border-y border-border bg-background py-6" aria-hidden="true">
      <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-12 font-display text-2xl text-foreground/70 italic">
            {t} <span className="text-base text-gold not-italic">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
