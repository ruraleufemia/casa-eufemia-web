import {
  ArrowUpRight,
  CalendarCheck2,
  Facebook,
  ImageIcon,
  Instagram,
  Mail,
  MapPin,
  
  Phone,
  Star,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { alternatePath, langOf, localizedPath } from "@/lib/locales";
import { eatTowns } from "@/data/eatTowns";
import { nearbyTowns } from "@/data/nearbyTowns";
import ShareWhatsApp from "@/components/ShareWhatsApp";
import HornoYPiscinaBanda from "@/components/HornoYPiscinaBanda";

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Casa+Rural+Eufemia,+Calle+Juan+Jos%C3%A9+Jim%C3%A9nez+4,+13619+Arenales+de+San+Gregorio,+Ciudad+Real,+Espa%C3%B1a";
const Footer = () => {
  const { t, i18n } = useTranslation();
  const copy = i18n.language?.startsWith("en")
    ? {
        eyebrow: "Arenales de San Gregorio · Ciudad Real",
        description: "A whole house for 8 guests in Ciudad Real, with a private saltwater pool, barbecue and a wood-fired oven on request. Your pet is welcome too.",
        locationText: "A peaceful getaway near Tomelloso, Campo de Criptana and the Lagunas de Ruidera.",
        explore: "Explore the house",
        availability: "Check rates and availability",
      }
    : {
        eyebrow: "Arenales de San Gregorio · Ciudad Real",
        description: "Alojamiento completo para 8 huéspedes en Ciudad Real, con piscina exclusiva de agua salina, barbacoa y horno de leña bajo petición. Tu mascota también es bienvenida.",
        locationText: "Una escapada tranquila cerca de Tomelloso, Campo de Criptana y las Lagunas de Ruidera.",
        explore: "Explora la casa",
        availability: "Consultar tarifas y disponibilidad",
      };

  // Todos los enlaces del pie en el idioma de la página en la que estamos.
  const { pathname } = useLocation();
  const lang = langOf(pathname);
  const ruta = (path: string) => localizedPath(path, lang);

  const quickLinks = [
    { to: ruta("/"), label: t("nav.home") },
    { to: ruta("/gallery"), label: t("nav.gallery"), icon: ImageIcon },
    { to: ruta("/blog"), label: t("nav.experiences") },
    { to: ruta("/pricing"), label: t("nav.pricing"), icon: CalendarCheck2 },
  ];

  // Enlaces a las páginas de búsqueda, en todas las páginas del sitio:
  // es lo que hace que Google las rastree y las indexe.
  const otroIdioma =
    lang === "es"
      ? { href: alternatePath(pathname) ?? "/en", lang: "en", etiqueta: "English version" }
      : { href: alternatePath(pathname) ?? "/", lang: "es", etiqueta: "Versión en español" };

  // El pie enlaza todas las páginas de búsqueda (así Google las rastrea),
  // pero agrupadas por tema para que en el móvil no sea una lista eterna.
  const linkGroups = [
    {
      title: t("footer.theHouse"),
      links: [
        { to: ruta("/casa-rural-con-piscina-y-barbacoa"), label: t("poolBbq.breadcrumb") },
        { to: ruta("/casa-rural-que-admite-perros"), label: t("dogs.breadcrumb") },
        { to: ruta("/experiencias-manchegas"), label: t("experiences.breadcrumb") },
        { to: ruta("/planes-a-medida"), label: t("planes.breadcrumb") },
        { to: ruta("/escapada-rural-desde-madrid"), label: t("madrid.breadcrumb") },
        { to: ruta("/casa-rural-centro-de-espana"), label: t("centro.breadcrumb") },
      ],
    },
    {
      title: t("nav.eat"),
      links: eatTowns.map((town) => ({ to: ruta(`/${town.slug}`), label: t(`${town.key}.breadcrumb`) })),
    },
    {
      title: t("nav.todo"),
      links: [
        { to: ruta("/que-ver-cerca"), label: t("nearbySights.breadcrumb") },
        { to: ruta("/ruta-del-quijote-en-3-dias"), label: lang === "en" ? "Don Quixote Route in 3 days" : "Ruta del Quijote en 3 días" },
        { to: ruta("/eventos-2027-la-mancha"), label: t("eventos.breadcrumb") },
        // Los pueblos salen de su propia lista: así, al añadir uno nuevo, el
        // pie lo enlaza solo y no hay que acordarse de tocar esto.
        ...nearbyTowns.map((town) => ({
          to: ruta(`/${town.slug}`),
          label: t(`nearby.${town.key}.breadcrumb`),
        })),
      ],
    },
  ];

  return (
    <>
    <HornoYPiscinaBanda />
    <footer className="overflow-hidden bg-primary text-background">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <img
              src="/logo-casa-eufemia.webp"
              alt="Sello de Casa Rural Eufemia, Arenales de San Gregorio"
              width={600}
              height={600}
              loading="lazy"
              decoding="async"
              className="mb-6 h-28 w-28 sm:h-32 sm:w-32"
            />
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.22em] text-primary-foreground/70">
              {copy.eyebrow}
            </p>
            <h2 className="mb-5 font-display text-4xl font-light tracking-tight text-background sm:text-5xl">
              Casa Rural Eufemia
            </h2>
            <p className="max-w-sm text-sm font-light leading-relaxed text-background/75">
              {copy.description}
            </p>
            <p className="mt-4 max-w-sm text-sm font-light leading-relaxed text-background/65">
              {copy.locationText}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to={ruta("/pricing")}
                className="inline-flex items-center gap-2 rounded-full border border-secondary px-5 py-3 text-sm font-medium text-background transition-colors hover:border-background/50 hover:bg-background/10"
              >
                <CalendarCheck2 className="h-4 w-4" />
                {copy.availability}
              </Link>
              <ShareWhatsApp className="rounded-full border-background/40 px-5 text-background" />
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="mb-5 text-sm font-medium uppercase tracking-[0.16em] text-background/70">
              {copy.explore}
            </h3>
            <nav aria-label={copy.explore}>
              <ul className="space-y-3">
                {quickLinks.map(({ to, label, icon: Icon }) => (
                  <li key={to}>
                    <Link
                      to={to}
                      className="group inline-flex items-center gap-2 text-sm text-background/75 transition-colors hover:text-background"
                    >
                      {Icon && <Icon className="h-4 w-4 text-secondary" />}
                      <span>{label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

          </div>

          <div className="lg:col-span-3">
            <h3 className="mb-5 text-sm font-medium uppercase tracking-[0.16em] text-background/70">
              {t("footer.contact")}
            </h3>
            <div className="space-y-4 text-sm">
              <a
                href="mailto:ruraleufemia@gmail.com"
                className="flex items-center gap-3 text-background/75 transition-colors hover:text-background"
              >
                <Mail className="h-[18px] w-[18px] shrink-0 text-secondary" />
                <span>ruraleufemia@gmail.com</span>
              </a>
              <a
                href="tel:+34638014458"
                className="flex items-center gap-3 text-background/75 transition-colors hover:text-background"
              >
                <Phone className="h-[18px] w-[18px] shrink-0 text-secondary" />
                <span>+34 638 014 458</span>
              </a>
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-background/75 transition-colors hover:text-background"
              >
                <MapPin className="mt-0.5 h-[18px] w-[18px] shrink-0 text-secondary" />
                <span>{t("pricing.address")}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="mb-5 text-sm font-medium uppercase tracking-[0.16em] text-background/70">
              {t("footer.followUs")}
            </h3>
            <div className="mb-7 flex">
              <a
                href="https://www.facebook.com/profile.php?id=61579453261697"
                target="_blank"
                rel="noopener noreferrer"
                className="mr-3 flex h-10 w-10 items-center justify-center rounded-full border border-background/20 text-background/80 transition-colors hover:border-background/60 hover:bg-background/10 hover:text-background"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://www.instagram.com/casa_eufemia"
                target="_blank"
                rel="noopener noreferrer"
                className="mr-3 flex h-10 w-10 items-center justify-center rounded-full border border-background/20 text-background/80 transition-colors hover:border-background/60 hover:bg-background/10 hover:text-background"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://www.tiktok.com/@casa_eufemia"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-background/20 text-background/80 transition-colors hover:border-background/60 hover:bg-background/10 hover:text-background"
                aria-label="TikTok"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </a>
            </div>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-background/75 transition-colors hover:text-background"
            >
              <Star className="h-[18px] w-[18px] fill-primary text-secondary" />
              <span>{t("footer.reviewUs")}</span>
            </a>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-background/15 pt-10 sm:grid-cols-3">
          {linkGroups.map((group, i) => (
            <nav key={group.title} aria-label={group.title} className={i === 0 ? "col-span-2 sm:col-span-1" : undefined}>
              <h3 className="mb-4 text-sm font-medium uppercase tracking-[0.16em] text-background/70">
                {group.title}
              </h3>
              <ul className="space-y-2.5">
                {group.links.map(({ to, label }) => (
                  <li key={to}>
                    <Link
                      to={to}
                      className="group inline-flex items-start gap-2 text-sm text-background/75 transition-colors hover:text-background"
                    >
                      <span>{label}</span>
                      <ArrowUpRight className="mt-1 h-3.5 w-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-background/15 pt-6 text-xs text-background/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Casa Rural Eufemia. {t("footer.rights")}
          </p>
          <p>
            {t("footer.registry")}: 13012120287
          </p>
          <Link to={ruta("/aviso-legal")} className="underline-offset-4 transition-colors hover:text-background/90 hover:underline">
            {lang === "en" ? "Legal notice and privacy" : "Aviso legal y privacidad"}
          </Link>
          <p>{t("footer.tagline")}</p>
          {/* El otro idioma, también aquí abajo: mucha gente baja al pie a
              buscar precisamente esto, y a Google le da un enlace más por
              el que llegar a la otra versión. */}
          <a
            className="underline-offset-4 transition-colors hover:text-background/90 hover:underline"
            href={otroIdioma.href}
            hrefLang={otroIdioma.lang}
            lang={otroIdioma.lang}
          >
            {otroIdioma.etiqueta}
          </a>
        </div>
      </div>
    </footer>
    </>
  );
};

export default Footer;
