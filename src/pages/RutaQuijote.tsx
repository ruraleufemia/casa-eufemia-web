import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { NEARBY_SIGHTS_SLUG, RUTA_QUIJOTE_SLUG } from "@/lib/slugs";
import { useLocalePath } from "@/hooks/useLocalePath";
import { absoluteUrl, localizedPath } from "@/lib/locales";

const WHATSAPP = "34638014458";

/**
 * La Ruta del Quijote en tres días, saliendo y volviendo a la casa.
 * Idea tomada de las rutas guiadas por días (itinerario + qué incluye),
 * con textos propios y solo sitios y datos que ya están en la web.
 */
const COPY = {
  es: {
    breadcrumb: "Ruta del Quijote en 3 días",
    seoTitle: "Ruta del Quijote en 3 días desde una casa rural",
    seoDescription:
      "La Ruta del Quijote en tres días, día a día: molinos de Campo de Criptana, El Toboso, cuevas de Tomelloso y la Cueva de Medrano. Durmiendo en una casa rural para 8 con piscina.",
    seoKeywords:
      "ruta del Quijote en 3 días, ruta del Quijote, ruta del Quijote en coche, qué ver en la Ruta del Quijote, casa rural Ruta del Quijote, escapada Ruta del Quijote",
    eyebrow: "Plan de 3 días · en coche · para familias y grupos",
    h1: "La Ruta del Quijote en 3 días, desde mi casa",
    lead:
      "Soy Silvia, de Casa Rural Eufemia. La casa está en el centro de La Mancha, así que se puede hacer la Ruta del Quijote sin cambiar de alojamiento: se sale por la mañana y se vuelve a comer, a la piscina o a la barbacoa. Este es el plan que propongo a mis huéspedes.",
    facts: [
      ["Duración", "3 días, 2 o 3 noches"],
      ["Para", "familias y grupos de hasta 8"],
      ["Cómo", "en coche, volviendo cada día a la casa"],
      ["Época", "todo el año; piscina del 1 de mayo al 15 de octubre"],
    ],
    daysTitle: "El plan, día a día",
    days: [
      {
        name: "Día 1 · Los molinos de Campo de Criptana",
        stops: ["Campo de Criptana: los molinos y el barrio del Albaicín", "Comida en el Restaurante Las Musas, junto a los molinos", "Atardecer entre los molinos"],
        text: "Es la salida más corta: 13 km, menos de diez minutos. Por la mañana, los molinos y las calles encaladas del Albaicín, con sus zócalos azul añil. Comida al lado de los molinos y, si es época, quedaos a ver cómo se pone el sol detrás de ellos.",
      },
      {
        name: "Día 2 · El Toboso y las cuevas de Tomelloso",
        stops: ["El Toboso, el pueblo de Dulcinea", "Comida en casa: barbacoa y piscina", "Tarde en Tomelloso: una cueva por dentro"],
        text: "Por la mañana, El Toboso, a 30 km. Volved a comer a casa y descansad en la piscina. Por la tarde, a un cuarto de hora, bajad a una de las cuevas excavadas bajo las casas de Tomelloso, donde se hacía el vino. De reservar la visita me encargo yo.",
      },
      {
        name: "Día 3 · Donde empezó el Quijote",
        stops: ["Argamasilla de Alba: la Cueva de Medrano", "Castillo de Peñarroya, sobre el embalse", "Si queda tiempo: las Lagunas de Ruidera"],
        text: "Argamasilla de Alba está a 35 km. Allí está la Cueva de Medrano, donde según la tradición estuvo preso Cervantes y empezó a escribir el Quijote. Muy cerca, el castillo de Peñarroya, y desde ahí ya estáis a las puertas de las Lagunas de Ruidera.",
      },
    ],
    includesTitle: "Qué incluye si reservas directamente conmigo",
    includes: [
      "La casa entera para tu grupo, hasta 8 personas: 3 dormitorios y 2 baños, todo en una planta",
      "Piscina privada en temporada, barbacoa y horno de leña bajo petición",
      "Te ayudo a reservar las visitas, como las cuevas de Tomelloso",
      "Mis recomendaciones de dónde comer en cada pueblo",
      "Tu mascota gratis, bajo petición",
      "Entrada antes o salida más tarde si hay disponibilidad",
      "Una experiencia manchega gratis desde 5 noches",
    ],
    priceTitle: "Precio",
    priceText: "Depende de las fechas y de las noches. Elige tus fechas en el calendario y lo ves al momento, sin comisiones de portales.",
    ctaDates: "Ver fechas libres y precio",
    ctaWhatsapp: "Preguntar por WhatsApp",
    whatsappMessage: "Hola Silvia, he visto la Ruta del Quijote en 3 días y me interesa la casa. ¿Tenéis libre?",
    more: "Más sitios cerca de la casa",
  },
  en: {
    breadcrumb: "Don Quixote Route in 3 days",
    seoTitle: "Don Quixote Route in 3 days from a country house",
    seoDescription:
      "The Don Quixote Route in three days, day by day: Campo de Criptana windmills, El Toboso, the Tomelloso wine caves and the Cave of Medrano. Staying in a house for 8 with a pool.",
    seoKeywords:
      "Don Quixote route 3 days, Don Quixote route, Route of Don Quixote by car, La Mancha itinerary, country house Don Quixote route",
    eyebrow: "3-day plan · by car · for families and groups",
    h1: "The Don Quixote Route in 3 days, from my house",
    lead:
      "I'm Silvia, from Casa Rural Eufemia. The house is in the middle of La Mancha, so you can do the Don Quixote Route without changing where you sleep: head out in the morning and come back for lunch, the pool or the barbecue. This is the plan I suggest to my guests.",
    facts: [
      ["Length", "3 days, 2 or 3 nights"],
      ["For", "families and groups of up to 8"],
      ["How", "by car, back at the house every day"],
      ["When", "all year; pool open 1 May to 15 October"],
    ],
    daysTitle: "The plan, day by day",
    days: [
      {
        name: "Day 1 · The Campo de Criptana windmills",
        stops: ["Campo de Criptana: the windmills and the Albaicín quarter", "Lunch at Restaurante Las Musas, by the windmills", "Sunset among the windmills"],
        text: "The shortest outing: 13 km, under ten minutes. In the morning, the windmills and the whitewashed streets of the Albaicín with their indigo-blue skirting. Lunch next to the windmills and, in season, stay to watch the sun go down behind them.",
      },
      {
        name: "Day 2 · El Toboso and the Tomelloso caves",
        stops: ["El Toboso, Dulcinea's village", "Lunch at the house: barbecue and pool", "Afternoon in Tomelloso: inside a wine cave"],
        text: "In the morning, El Toboso, 30 km away. Come back for lunch and a rest by the pool. In the afternoon, a quarter of an hour away, go down into one of the caves dug under the houses of Tomelloso, where the wine was made. I will book the visit for you.",
      },
      {
        name: "Day 3 · Where Don Quixote began",
        stops: ["Argamasilla de Alba: the Cave of Medrano", "Peñarroya Castle, above the reservoir", "If there is time: the Lagunas de Ruidera"],
        text: "Argamasilla de Alba is 35 km away. It has the Cave of Medrano, where tradition says Cervantes was held and began writing Don Quixote. Close by is Peñarroya Castle, right at the gates of the Lagunas de Ruidera.",
      },
    ],
    includesTitle: "What you get when you book direct with me",
    includes: [
      "The whole house for your group, up to 8 people: 3 bedrooms and 2 bathrooms, all on one floor",
      "Private pool in season, barbecue and a wood-fired oven on request",
      "Help booking visits, such as the Tomelloso caves",
      "My tips on where to eat in each town",
      "Your pet free of charge, on request",
      "Early check-in or late check-out when available",
      "A free La Mancha experience for stays of 5 nights or more",
    ],
    priceTitle: "Price",
    priceText: "It depends on the dates and number of nights. Pick your dates in the calendar and you will see it straight away, with no booking-site commission.",
    ctaDates: "See free dates and price",
    ctaWhatsapp: "Ask on WhatsApp",
    whatsappMessage: "Hi Silvia, I saw the 3-day Don Quixote Route and I'm interested in the house. Is it free?",
    more: "More places near the house",
  },
};

const RutaQuijote = () => {
  const { t, i18n } = useTranslation();
  const ruta = useLocalePath();
  const lang = i18n.language?.startsWith("en") ? "en" : "es";
  const c = COPY[lang];
  const url = `/${RUTA_QUIJOTE_SLUG}`;
  const pageUrl = absoluteUrl(localizedPath(url, lang));

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: t("nav.home"), item: absoluteUrl(lang === "en" ? "/en" : "/") },
        { "@type": "ListItem", position: 2, name: c.breadcrumb, item: pageUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "TouristTrip",
      name: c.h1,
      description: c.seoDescription,
      url: pageUrl,
      touristType: lang === "en" ? ["Families", "Groups of friends"] : ["Familias", "Grupos de amigos"],
      itinerary: {
        "@type": "ItemList",
        itemListElement: c.days.map((day, i) => ({ "@type": "ListItem", position: i + 1, name: day.name })),
      },
      provider: { "@type": "LodgingBusiness", name: "Casa Rural Eufemia", url: "https://www.casaeufemia.com/" },
    },
  ];

  return (
    <>
      <SEO title={c.seoTitle} description={c.seoDescription} keywords={c.seoKeywords} url={url} />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>
      <div className="min-h-screen">
        <Navbar />
        <main className="mx-auto max-w-3xl px-4 pb-14 pt-28 sm:px-6 lg:px-8">
          <nav aria-label="breadcrumb" className="mb-3 text-sm text-muted-foreground">
            <Link to={ruta("/")} className="underline-offset-4 hover:underline">{t("nav.home")}</Link>
            <span className="mx-2">›</span>
            <span>{c.breadcrumb}</span>
          </nav>
          <p className="text-sm uppercase tracking-[0.15em] text-secondary-foreground/80">{c.eyebrow}</p>
          <h1 className="mt-2 font-display text-3xl font-light tracking-tight text-foreground sm:text-4xl lg:text-5xl">{c.h1}</h1>
          <p className="mt-4 text-base font-light leading-relaxed text-muted-foreground sm:text-lg">{c.lead}</p>

          <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {c.facts.map(([k, v]) => (
              <div key={k} className="rounded-lg border border-border bg-card p-3">
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">{k}</dt>
                <dd className="mt-1 text-sm font-medium text-foreground">{v}</dd>
              </div>
            ))}
          </dl>

          <h2 className="mt-12 font-display text-2xl font-light text-foreground sm:text-3xl">{c.daysTitle}</h2>
          <ol className="mt-6 space-y-6 border-l-2 border-primary/30 pl-5">
            {c.days.map((day) => (
              <li key={day.name} className="relative">
                <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full bg-primary" aria-hidden="true" />
                <h3 className="font-display text-xl font-medium text-foreground">{day.name}</h3>
                <ul className="mt-2 space-y-1">
                  {day.stops.map((stop) => (
                    <li key={stop} className="text-sm font-medium text-primary">· {stop}</li>
                  ))}
                </ul>
                <p className="mt-2 font-light leading-relaxed text-muted-foreground">{day.text}</p>
              </li>
            ))}
          </ol>

          <section className="mt-12 rounded-lg bg-accent/50 p-6">
            <h2 className="font-display text-2xl font-light text-foreground">{c.includesTitle}</h2>
            <ul className="mt-4 space-y-2">
              {c.includes.map((item) => (
                <li key={item} className="flex gap-2 font-light text-foreground">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="font-display text-2xl font-light text-foreground">{c.priceTitle}</h2>
            <p className="mt-2 font-light text-muted-foreground">{c.priceText}</p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Link
                to={`${ruta("/pricing")}#disponibilidad`}
                className="inline-flex items-center justify-center rounded-md bg-secondary px-7 py-3.5 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/90"
              >
                {c.ctaDates}
              </Link>
              <a
                href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(c.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-md border border-primary px-7 py-3.5 text-sm font-medium text-primary transition-colors hover:bg-primary/5"
              >
                {c.ctaWhatsapp}
              </a>
            </div>
          </section>

          <p className="mt-10">
            <Link to={ruta(`/${NEARBY_SIGHTS_SLUG}`)} className="text-primary underline underline-offset-4">{c.more}</Link>
          </p>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default RutaQuijote;
