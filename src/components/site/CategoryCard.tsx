import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function CategoryCard({ title, image, count, tall = false }: { title: string; image: string; count: number; tall?: boolean }) {
  return (
    <Link
      to="/venues"
      search={{ type: title }}
      className={cn("group relative block h-full overflow-hidden rounded-2xl shadow-soft", tall ? "aspect-[3/4] lg:aspect-auto lg:min-h-[560px]" : "aspect-[3/4] lg:aspect-auto lg:min-h-[268px]")}
    >
      <img src={image} alt={title} loading="lazy" width={1200} height={912} className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110" />
      <div className="absolute inset-0 bg-linear-to-t from-overlay/85 via-overlay/25 to-transparent transition-opacity duration-500 group-hover:opacity-90" />
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
        <p className="mb-2 text-[10px] font-semibold tracking-[0.3em] text-gold uppercase sm:text-xs">{count} venues</p>
        <h3 className="text-xl leading-tight text-primary-foreground sm:text-3xl">{title}</h3>
        <span className="mt-3 flex items-center gap-2 text-sm text-primary-foreground/85">
          <span className="h-px w-6 bg-gold transition-all duration-500 group-hover:w-12" />
          <span className="hidden sm:inline">Discover</span>
          <ArrowRight className="h-4 w-4 -translate-x-2 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100" />
        </span>
      </div>
    </Link>
  );
}
