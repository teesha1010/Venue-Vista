import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

export function SectionHeading({ eyebrow, title, intro, center = false, light = false }: { eyebrow: string; title: string; intro?: string; center?: boolean; light?: boolean }) {
  return (
    <Reveal className={cn("max-w-3xl", center && "mx-auto text-center")}>
      <p className={cn("mb-4 flex items-center gap-3 text-xs font-semibold tracking-[0.3em] uppercase text-gold", center && "justify-center")}>
        <span className="gold-rule h-px w-10 bg-gold" />
        {eyebrow}
        {center && <span className="gold-rule h-px w-10 bg-gold" />}
      </p>
      <h2 className={cn("text-4xl leading-[1.1] md:text-5xl", light ? "text-primary-foreground" : "text-foreground")}>{title}</h2>
      {intro && <p className={cn("mt-5 text-base leading-relaxed md:text-lg", light ? "text-primary-foreground/75" : "text-muted-foreground")}>{intro}</p>}
    </Reveal>
  );
}
