import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import ContactForm from "@/components/ContactForm";
import { Button } from "@/components/ui/button";
import { NEARBY_SIGHTS_SLUG } from "@/lib/slugs";
import { useLocalePath } from "@/hooks/useLocalePath";
import esLocale from "@/i18n/locales/es.json";
import enLocale from "@/i18n/locales/en.json";
import { localizedPath } from "@/lib/locales";

const SITE_URL = "https://www.casaeufemia.com";
const WHATSAPP = "34638014458";

const FOTO = "/fotos/molinos-y-pueblo-campo-de-criptana.webp";
const FOTO_800 = "/fotos/molinos-y-pueblo-campo-de-criptana-800.webp";
const FOTO_ANCHO = 1600;
const FOTO_ALTO = 1157;

/**
 * Lo que no es texto: la foto de cada sitio y la página propia a la que
 * lleva. Va aquí y no en los idiomas porque es igual en los dos, y así no
 * hay forma de que se desparejen.
 *
 * El Toboso no tiene foto todavía y el diseño lo soporta: antes que poner
 * un molino de otro pueblo, mejor nada.
 */
interface Ficha {
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  alt?: string;
  altEn?: string;
  to?: string;
}

const FICHAS: Record<string, Ficha> = {
  criptana: {
    image: "/fotos/molinos-campo-de-criptana",
    imageWidth: 1600,
    imageHeight: 1066,
    alt: "Molinos de viento de Campo de Criptana sobre el cerro",
    altEn: "The windmills of Campo de Criptana along the ridge",
    to: "/casa-rural-cerca-de-campo-de-criptana",
  },
  tomelloso: {
    image: "/fotos/cueva-tomelloso-galeria-tinajas",
    imageWidth: 1600,
    imageHeight: 1200,
    alt: "Tinajas de barro y barricas en una cueva de Tomelloso",
    altEn: "Clay jars and oak barrels in a wine cave in Tomelloso",
    to: "/experiencias-manchegas",
  },
  toboso: {},
  argamasilla: {
    image: "/fotos/cueva-de-medrano",
    imageWidth: 1200,
    imageHeight: 800,
    alt: "Cueva de Medrano en Argamasilla de Alba, donde la tradición sitúa la prisión de Cervantes",
    altEn: "The Cueva de Medrano in Argamasilla de Alba, where tradition places Cervantes's prison",
    to: "/blog/casa-de-medrano-argamasilla-de-alba",
  },
  ruidera: {
    image: "/fotos/lagunas-de-ruidera",
    imageWidth: 1600,
    imageHeight: 1066,
    alt: "Lagunas de Ruidera, quince lagunas escalonadas en el Campo de Montiel",
    altEn: "The Lagunas de Ruidera, fifteen stepped lakes in the Campo de Montiel",
    to: "/blog/lagunas-de-ruidera",
  },
};

interface Sitio {
  id: string;
  name: string;
  distance: string;
  body: string[];
}

interface NearbyCopy {
  breadcrumb: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  h1: string;
  lead: string;
  intro: string;
  placesTitle: string;
  places: Sitio[];
  weekendTitle: string;
  weekendIntro: string;
  weekendDays: { name: string; body: string }[];
  ctaTitle: string;
  ctaBody: string;
  cta: string;
  whatsappMessage: string;
  faqsTitle: string;
  faqs: { question: string; answer: string }[];
  sourceNote: string;
  moreLabel: string;
}

/**
 * Qué ver cerca.
 *
 * La página existe por una razón concreta: nadie va a buscar "Lagunas de
 * Ruidera" y encontrar esta casa, porque esa palabra la tienen la Junta y
 * los portales. Lo que sí se puede ganar es "dónde dormir cerca de las
 * Lagunas de Ruidera" y "qué ver cerca de", que es lo que escribe quien ya
 * está decidiendo el viaje. De ahí que todo gire en torno a las distancias
 * y a que la casa está en el centro.
 */
const NearbySights = () => {
  const { i18n } = useTranslation();
  const ruta = useLocalePath();
  const isEnglish = i18n.language?.startsWith("en");
  const copy = ((isEnglish ? enLocale : esLocale) as unknown as { nearbySights: NearbyCopy })
    .nearbySights;
  const url = `/${NEARBY_SIGHTS_SLUG}`;
  const whatsappUrl = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(copy.whatsappMessage)}`;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: copy.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Casa Rural Eufemia", item: isEnglish ? `${SITE_URL}/en` : SITE_URL },
      { "@type": "ListItem", position: 2, name: copy.breadcrumb, item: `${SITE_URL}${localizedPath(url, isEnglish ? "en" : "es")}` },
    ],
  };

  const listSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: copy.h1,
    itemListElement: copy.places.map((sitio, indice) => ({
      "@type": "ListItem",
      position: indice + 1,
      item: {
        "@type": "TouristAttraction",
        name: sitio.name,
        description: sitio.body[0],
      },
    })),
  };

  return (
    <>
      <SEO
        description={copy.seoDescription}
        keywords={copy.seoKeywords}
        title={copy.seoTitle}
        url={url}
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(listSchema)}</script>
      </Helmet>

      <div className="min-h-screen">
        <Navbar />

        <header className="relative">
          <img
            alt={
              isEnglish
                ? "The windmills of Campo de Criptana above the village, thirteen kilometres from the house"
                : "Los molinos de Campo de Criptana sobre el pueblo, a trece kilómetros de la casa"
            }
            className="h-[52vh] max-h-[560px] w-full object-cover object-center"
            fetchpriority="high"
            height={FOTO_ALTO}
            sizes="100vw"
            src={FOTO}
            srcSet={`${FOTO_800} 800w, ${FOTO} ${FOTO_ANCHO}w`}
            width={FOTO_ANCHO}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
          <div className="absolute inset-x-0 bottom-0">
            <div className="mx-auto max-w-5xl px-4 pb-10 sm:px-6 sm:pb-14 lg:px-8">
              <nav aria-label="breadcrumb" className="mb-3 text-sm text-white/80">
                <Link className="underline-offset-4 hover:underline" to={ruta("/")}>
                  {isEnglish ? "Home" : "Inicio"}
                </Link>
                <span className="mx-2">›</span>
                <span>{copy.breadcrumb}</span>
              </nav>
              <h1 className="max-w-3xl font-display text-3xl font-light tracking-tight text-white sm:text-4xl lg:text-5xl">
                {copy.h1}
              </h1>
              <p className="mt-4 max-w-2xl text-base font-light leading-relaxed text-white/90 sm:text-lg">
                {copy.lead}
              </p>
            </div>
          </div>
        </header>

        <main>
          <section className="py-14 sm:py-20">
            <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
              <p className="text-base font-light leading-relaxed text-muted-foreground sm:text-lg">
                {copy.intro}
              </p>

              {/* Los sitios van de más cerca a más lejos, y la distancia manda
                  sobre el nombre: lo primero que se pregunta quien está
                  mirando el mapa es cuánto se tarda. */}
              <h2 className="mt-14 mb-2 font-display text-2xl font-light text-foreground sm:text-3xl">
                {copy.placesTitle}
              </h2>

              <div className="mt-8 space-y-12">
                {copy.places.map((sitio) => {
                  const ficha = FICHAS[sitio.id] ?? {};
                  return (
                    <article className="border-t border-border pt-8" key={sitio.id}>
                      <p className="text-sm uppercase tracking-[0.18em] text-primary">
                        {sitio.distance}
                      </p>
                      <h3 className="mt-2 font-display text-2xl font-light text-foreground">
                        {sitio.name}
                      </h3>

                      {ficha.image && (
                        <img
                          alt={(isEnglish ? ficha.altEn : ficha.alt) ?? sitio.name}
                          className="mt-5 aspect-[4/3] w-full rounded-xl border border-border/60 object-cover sm:aspect-[16/9]"
                          decoding="async"
                          height={ficha.imageHeight}
                          loading="lazy"
                          sizes="(min-width: 768px) 720px, 100vw"
                          src={`${ficha.image}.webp`}
                          srcSet={`${ficha.image}-800.webp 800w, ${ficha.image}.webp ${ficha.imageWidth}w`}
                          width={ficha.imageWidth}
                        />
                      )}

                      <div className="mt-5 space-y-4">
                        {sitio.body.map((parrafo) => (
                          <p
                            className="font-light leading-relaxed text-muted-foreground"
                            key={parrafo.slice(0, 40)}
                          >
                            {parrafo}
                          </p>
                        ))}
                      </div>

                      {ficha.to && (
                        <p className="mt-4 text-sm">
                          <Link
                            className="text-primary underline-offset-4 hover:underline"
                            to={ruta(ficha.to)}
                          >
                            {copy.moreLabel} {sitio.name}
                          </Link>
                        </p>
                      )}
                    </article>
                  );
                })}
              </div>

              <section className="mt-14 rounded-2xl border border-border bg-accent/40 p-7 sm:p-9">
                <h2 className="font-display text-2xl font-light text-foreground sm:text-3xl">
                  {copy.weekendTitle}
                </h2>
                <p className="mt-3 font-light leading-relaxed text-muted-foreground">
                  {copy.weekendIntro}
                </p>
                <dl className="mt-6 space-y-5">
                  {copy.weekendDays.map((dia) => (
                    <div key={dia.name}>
                      <dt className="font-display text-lg font-light text-primary">{dia.name}</dt>
                      <dd className="mt-1 font-light leading-relaxed text-muted-foreground">
                        {dia.body}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-6">
                  <Link to={ruta("/ruta-del-quijote-en-3-dias")} className="text-primary underline underline-offset-4">
                    {isEnglish ? "Got three days? The Don Quixote Route, day by day" : "¿Tenéis tres días? La Ruta del Quijote, día a día"}
                  </Link>
                </p>
              </section>

              <div className="mt-12 rounded-2xl border border-border bg-secondary/25 p-7 sm:p-9">
                <h2 className="font-display text-2xl font-light text-foreground">{copy.ctaTitle}</h2>
                <p className="mt-3 font-light leading-relaxed text-muted-foreground">
                  {copy.ctaBody}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-secondary px-7 py-3.5 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/85"
                    href={whatsappUrl}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <MessageCircle aria-hidden="true" className="h-4 w-4" />
                    {copy.cta}
                  </a>
                  <Link to={ruta("/pricing")}>
                    <Button size="lg" variant="outline">
                      {isEnglish ? "Prices and availability" : "Precios y disponibilidad"}
                    </Button>
                  </Link>
                </div>
              </div>

              <h2 className="mt-14 mb-6 font-display text-2xl font-light text-foreground sm:text-3xl">
                {copy.faqsTitle}
              </h2>
              <div className="space-y-6">
                {copy.faqs.map((faq) => (
                  <div key={faq.question}>
                    <h3 className="font-display text-lg font-light text-foreground">
                      {faq.question}
                    </h3>
                    <p className="mt-2 font-light leading-relaxed text-muted-foreground">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-10 text-sm text-muted-foreground">{copy.sourceNote}</p>
            </div>
          </section>

          <ContactForm />
        </main>

        <Footer />
      </div>
    </>
  );
};

export default NearbySights;
