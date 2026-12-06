import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Check, MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import WhatsAppButton from "@/components/WhatsAppButton";
import ContactForm from "@/components/ContactForm";
import { Button } from "@/components/ui/button";
import { EXPERIENCES_SLUG } from "@/lib/slugs";
import { useLocalePath } from "@/hooks/useLocalePath";
import esLocale from "@/i18n/locales/es.json";
import enLocale from "@/i18n/locales/en.json";

const SITE_URL = "https://www.casaeufemia.com";
const WHATSAPP = "34638014458";

const FOTO = "/fotos/cueva-tomelloso-tinajas-barricas.webp";
const FOTO_800 = "/fotos/cueva-tomelloso-tinajas-barricas-800.webp";
const FOTO_ANCHO = 1200;
const FOTO_ALTO = 1600;

// Fotos de una cueva de Tomelloso, cedidas por sus dueños.
// Sin precios ni horarios suyos: eso cambia y no es nuestro.
interface FotoCueva {
  slug: string;
  alt: string;
  altEn: string;
}

const FOTOS_CUEVA: FotoCueva[] = [
  {
    slug: "cueva-tomelloso-conos-de-madera",
    alt: "Galería de conos de madera en una cueva de Tomelloso",
    altEn: "Gallery of wooden vats inside a wine cave in Tomelloso",
  },
  {
    slug: "cueva-tomelloso-galeria-barricas",
    alt: "Pasillo de barricas excavado a doce metros bajo Tomelloso",
    altEn: "Corridor of oak barrels dug twelve metres below Tomelloso",
  },
  {
    slug: "cueva-tomelloso-barricas-firmadas",
    alt: "Barricas firmadas a mano en una cueva de Tomelloso",
    altEn: "Hand-signed barrels in a wine cave in Tomelloso",
  },
  {
    slug: "cueva-tomelloso-sala-de-catas",
    alt: "Sala de catas tras la reja de una cueva de Tomelloso",
    altEn: "Tasting room behind the iron gate of a Tomelloso wine cave",
  },
  {
    slug: "cueva-tomelloso-piramide-barricas",
    alt: "Pirámide de barricas en una bodega subterránea de Tomelloso",
    altEn: "Pyramid of barrels in an underground cellar in Tomelloso",
  },
  {
    slug: "cueva-tomelloso-visita-guiada",
    alt: "Visita a una cueva de Tomelloso entre dos conos de madera",
    altEn: "Visiting a Tomelloso wine cave between two wooden vats",
  },
];

interface Categoria {
  name: string;
  tagline: string;
  body: string;
  when: string;
}

interface Cueva {
  name: string;
  year: string;
  capacity: string;
}

interface CavesCopy {
  title: string;
  intro: string;
  freeNote: string;
  listTitle: string;
  caves: Cueva[];
  routeNote: string;
  sourceNote: string;
  sourceLink: string;
  sourceLabel: string;
  sourceLink2: string;
  sourceLabel2: string;
}

interface ExperiencesCopy {
  breadcrumb: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  h1: string;
  lead: string;
  intro: string;
  caves: CavesCopy;
  chooseTitle: string;
  categories: Categoria[];
  howTitle: string;
  howBullets: string[];
  variedadTitle: string;
  variedadBody: string;
  photosTitle: string;
  photosCaption: string;
  ctaTitle: string;
  ctaBody: string;
  cta: string;
  whatsappMessage: string;
  faqs: { question: string; answer: string }[];
}

/**
 * Las experiencias manchegas, contadas de una vez.
 *
 * La web prometía "experiencia manchega gratis desde 5 noches" y en ningún
 * sitio decía cuáles eran: una promesa que no se puede comprobar no vende.
 * Esta página la concreta, y de paso entra por palabras que la gente sí
 * busca (qué hacer en La Mancha, enoturismo en Tomelloso, la vendimia),
 * que son distintas de las que ya trabajan las otras páginas.
 */
const Experiences = () => {
  const { t, i18n } = useTranslation();
  const ruta = useLocalePath();
  const isEnglish = i18n.language?.startsWith("en");
  const copy = ((isEnglish ? enLocale : esLocale) as unknown as { experiences: ExperiencesCopy })
    .experiences;
  const url = `/${EXPERIENCES_SLUG}`;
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
      { "@type": "ListItem", position: 1, name: t("nav.home"), item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: copy.breadcrumb, item: `${SITE_URL}${url}` },
    ],
  };

  /* Las cuatro familias, declaradas como lista para que Google entienda que
     esto es un conjunto de opciones y no un texto corrido cualquiera. */
  const listSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: copy.chooseTitle,
    itemListElement: copy.categories.map((categoria, indice) => ({
      "@type": "ListItem",
      position: indice + 1,
      name: `${categoria.name}: ${categoria.tagline}`,
      description: categoria.body,
    })),
  };

  return (
    <>
      <SEO
        title={copy.seoTitle}
        description={copy.seoDescription}
        keywords={copy.seoKeywords}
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
            src={FOTO}
            srcSet={`${FOTO_800} 800w, ${FOTO} ${FOTO_ANCHO}w`}
            sizes="100vw"
            alt={
              isEnglish
                ? "Clay jars and oak barrels in a wine cave in Tomelloso, near Casa Rural Eufemia"
                : "Tinajas de barro y barricas en una cueva de Tomelloso, cerca de Casa Rural Eufemia"
            }
            width={FOTO_ANCHO}
            height={FOTO_ALTO}
            fetchpriority="high"
            className="h-[52vh] max-h-[560px] w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
          <div className="absolute inset-x-0 bottom-0">
            <div className="mx-auto max-w-5xl px-4 pb-10 sm:px-6 sm:pb-14 lg:px-8">
              <nav aria-label="breadcrumb" className="mb-3 text-sm text-white/80">
                <Link to={ruta("/")} className="underline-offset-4 hover:underline">
                  {t("nav.home")}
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

              {/* Las cuevas van las primeras y con su propia sección: es lo que
                  más se busca de Tomelloso, lo que menos cuenta la competencia
                  (que solo vende la entrada) y lo único que podemos ofrecer
                  nosotros, que es dormir al lado y gestionarlo. */}
              <section className="mt-14 rounded-2xl border border-border bg-accent/40 p-7 sm:p-9">
                <h2 className="font-display text-2xl font-light text-foreground sm:text-3xl">
                  {copy.caves.title}
                </h2>
                <p className="mt-4 font-light leading-relaxed text-muted-foreground">
                  {copy.caves.intro}
                </p>
                <p className="mt-4 font-light leading-relaxed text-foreground">
                  {copy.caves.freeNote}
                </p>

                <h3 className="mt-7 mb-3 text-sm uppercase tracking-[0.18em] text-primary">
                  {copy.caves.listTitle}
                </h3>
                <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
                  {copy.caves.caves.map((cueva) => (
                    <li
                      className="flex items-baseline justify-between gap-3 border-b border-border/60 py-1.5 text-sm"
                      key={cueva.name}
                    >
                      <span className="font-light text-foreground">{cueva.name}</span>
                      <span className="shrink-0 text-muted-foreground">
                        {cueva.year} · {cueva.capacity}
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 text-sm font-light text-muted-foreground">
                  {copy.caves.routeNote}
                </p>

                {/* Dos fuentes porque no dicen lo mismo: la asociación lista
                    las cuevas y sus aforos, el Ayuntamiento lleva las reservas
                    y es quien dice que las municipales no cobran entrada. */}
                <p className="mt-5 text-sm text-muted-foreground">
                  {copy.caves.sourceNote}{" "}
                  <a
                    className="text-primary underline-offset-4 hover:underline"
                    href={copy.caves.sourceLink}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {copy.caves.sourceLabel}
                  </a>
                  {" · "}
                  <a
                    className="text-primary underline-offset-4 hover:underline"
                    href={copy.caves.sourceLink2}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {copy.caves.sourceLabel2}
                  </a>
                </p>
              </section>

              <h2 className="mt-14 mb-6 font-display text-2xl font-light text-foreground sm:text-3xl">
                {copy.chooseTitle}
              </h2>
              <div className="grid gap-5 sm:grid-cols-2">
                {copy.categories.map((categoria) => (
                  <article
                    className="flex flex-col rounded-xl border border-border bg-card p-6"
                    key={categoria.name}
                  >
                    <h3 className="font-display text-xl font-light text-primary">{categoria.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{categoria.tagline}</p>
                    <p className="mt-4 flex-1 font-light leading-relaxed text-foreground">
                      {categoria.body}
                    </p>
                    <p className="mt-5 border-t border-border pt-4 text-sm text-muted-foreground">
                      {categoria.when}
                    </p>
                  </article>
                ))}
              </div>

              <h2 className="mt-14 mb-6 font-display text-2xl font-light text-foreground sm:text-3xl">
                {copy.howTitle}
              </h2>
              <ul className="space-y-3">
                {copy.howBullets.map((bullet) => (
                  <li
                    className="flex gap-3 font-light leading-relaxed text-muted-foreground"
                    key={bullet}
                  >
                    <Check className="mt-1 h-4 w-4 shrink-0 text-primary" strokeWidth={2} />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <h2 className="mt-14 mb-4 font-display text-2xl font-light text-foreground sm:text-3xl">
                {copy.variedadTitle}
              </h2>
              <p className="font-light leading-relaxed text-muted-foreground">{copy.variedadBody}</p>

              {/* Las fotos van aquí y no antes: primero se cuenta que cada
                  cueva es distinta y después se ve. Sin lightbox, que esta
                  página ya carga bastante. */}
              <h3 className="mt-10 mb-4 text-sm uppercase tracking-[0.18em] text-primary">
                {copy.photosTitle}
              </h3>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
                {FOTOS_CUEVA.map((foto) => (
                  <img
                    alt={isEnglish ? foto.altEn : foto.alt}
                    className="aspect-[3/4] w-full rounded-lg border border-border/60 object-cover"
                    decoding="async"
                    height={1600}
                    key={foto.slug}
                    loading="lazy"
                    sizes="(min-width: 640px) 30vw, 45vw"
                    src={`/fotos/${foto.slug}-800.webp`}
                    srcSet={`/fotos/${foto.slug}-800.webp 600w, /fotos/${foto.slug}.webp 1200w`}
                    width={1200}
                  />
                ))}
              </div>
              <p className="mt-4 text-sm font-light leading-relaxed text-muted-foreground">
                {copy.photosCaption}
              </p>

              <p className="mt-4 text-sm text-muted-foreground">
                <Link
                  className="text-primary underline-offset-4 hover:underline"
                  to={ruta("/casa-rural-cerca-de-tomelloso")}
                >
                  {t("nearby.tomelloso.breadcrumb")}
                </Link>
              </p>

              <div className="mt-12 rounded-2xl border border-border bg-secondary/25 p-7 sm:p-9">
                <h2 className="font-display text-2xl font-light text-foreground">{copy.ctaTitle}</h2>
                <p className="mt-3 font-light leading-relaxed text-muted-foreground">{copy.ctaBody}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-secondary px-7 py-3.5 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/85"
                    href={whatsappUrl}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    {copy.cta}
                  </a>
                  <Link to={`${ruta("/pricing")}#disponibilidad`}>
                    <Button variant="outline" className="font-light">
                      {t("nearby.checkAvailability")}
                    </Button>
                  </Link>
                </div>
              </div>

              <h2 className="mt-14 mb-6 font-display text-2xl font-light text-foreground sm:text-3xl">
                {t("nearby.faqTitle")}
              </h2>
              <div className="space-y-4">
                {copy.faqs.map((faq) => (
                  <details
                    className="group rounded-lg border border-border bg-card p-5"
                    key={faq.question}
                  >
                    <summary className="cursor-pointer list-none font-light text-foreground marker:hidden">
                      {faq.question}
                    </summary>
                    <p className="mt-3 text-sm font-light leading-relaxed text-muted-foreground">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          <ContactForm />
        </main>

        <Footer />
        <WhatsAppButton />
      </div>
    </>
  );
};

export default Experiences;
