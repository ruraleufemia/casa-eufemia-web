import { Link, useLocation } from "react-router-dom";
import { Flame, Waves } from "lucide-react";
import { langOf, localizedPath } from "@/lib/locales";
import { POOL_BBQ_SLUG } from "@/lib/slugs";

/**
 * Franja que sale en todas las páginas, justo encima del pie: las fotos
 * reales del horno de leña y los dos datos que Silvia quiere que se vean
 * siempre (piscina de agua salina y horno bajo petición).
 * En la página de piscina y barbacoa no sale, porque ya tiene esas fotos.
 */
const FOTOS = [
  {
    src: "/fotos/horno-lena-encendido",
    alt: "Horno de leña tradicional encendido bajo el porche de Casa Rural Eufemia",
    altEn: "Traditional wood-fired oven lit under the porch at Casa Rural Eufemia",
  },
  {
    src: "/fotos/cazuelas-barro-cordero-horno",
    alt: "Cazuelas de barro con cordero, patatas y romero listas para el horno de leña",
    altEn: "Clay pots with lamb, potatoes and rosemary ready for the wood oven",
  },
];

const HornoYPiscinaBanda = () => {
  const { pathname } = useLocation();
  const lang = langOf(pathname);
  const en = lang === "en";
  const enlace = localizedPath(`/${POOL_BBQ_SLUG}`, lang);
  if (pathname.replace(/\/$/, "") === enlace.replace(/\/$/, "")) return null;

  const copy = en
    ? {
        eyebrow: "In the courtyard",
        title: "A saltwater pool and a wood-fired oven",
        pool: "Private saltwater pool, which does not sting the eyes or dry the skin (1 May to 15 October).",
        oven: "Traditional wood-fired oven, always on request and with an extra charge: ask for it when you book. The charge includes the firewood and the clay pots.",
        link: "See the pool, the barbecue and the oven",
      }
    : {
        eyebrow: "En el patio",
        title: "Piscina de agua salina y horno de leña",
        pool: "Piscina privada de agua salina, que no pica en los ojos ni reseca la piel (del 1 de mayo al 15 de octubre).",
        oven: "Horno de leña tradicional, siempre bajo petición y con suplemento: pídelo al reservar. El suplemento incluye la leña y las cazuelas de barro.",
        link: "Ver la piscina, la barbacoa y el horno",
      };

  return (
    <section aria-label={copy.title} className="border-t border-border bg-muted/40">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 md:grid-cols-2 lg:px-8 lg:py-14">
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {FOTOS.map((foto) => (
            <img
              key={foto.src}
              src={`${foto.src}-800.webp`}
              srcSet={`${foto.src}-800.webp 800w, ${foto.src}.webp 1200w`}
              sizes="(min-width: 768px) 300px, 50vw"
              alt={en ? foto.altEn : foto.alt}
              width={800}
              height={1067}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full rounded-xl object-cover"
            />
          ))}
        </div>
        <div>
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">{copy.eyebrow}</p>
          <h2 className="mb-6 font-display text-3xl font-light text-foreground sm:text-4xl">{copy.title}</h2>
          <ul className="space-y-4 text-base font-light leading-relaxed text-muted-foreground">
            <li className="flex gap-3">
              <Waves className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <span>{copy.pool}</span>
            </li>
            <li className="flex gap-3">
              <Flame className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <span>{copy.oven}</span>
            </li>
          </ul>
          <Link
            to={enlace}
            className="mt-7 inline-flex items-center rounded-full border border-primary px-5 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            {copy.link}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HornoYPiscinaBanda;
