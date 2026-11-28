import { Reveal } from "./Reveal";

export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <section className="relative overflow-hidden bg-secondary px-5 pt-36 pb-16 md:pt-44 md:pb-20 lg:px-8">
      <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 animate-float rounded-full bg-gold/15 blur-3xl" />
      <div className="relative mx-auto max-w-7xl">
        <p className="flex animate-fade-up items-center gap-3 text-xs font-semibold tracking-[0.3em] text-gold uppercase">
          <span className="h-px w-10 animate-line-grow bg-gold" /> {eyebrow}
        </p>
        <h1 className="mt-5 max-w-3xl animate-fade-up text-4xl leading-tight [animation-delay:.1s] md:text-6xl">{title}</h1>
        {intro && <Reveal delay={200}><p className="mt-5 max-w-2xl text-lg text-muted-foreground">{intro}</p></Reveal>}
      </div>
    </section>
  );
}
