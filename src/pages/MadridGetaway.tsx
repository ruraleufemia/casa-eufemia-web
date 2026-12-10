import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import ContactForm from "@/components/ContactForm";
import DirectBooking from "@/components/DirectBooking";
import { WhatsAppIcon, whatsappLink } from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { MADRID_SLUG } from "@/lib/slugs";
import esLocale from "@/i18n/locales/es.json";
import enLocale from "@/i18n/locales/en.json";
import { localizedPath } from "@/lib/locales";
import { useLocalePath } from "@/hooks/useLocalePath";

const SITE_URL = "https://www.casaeufemia.com";

const FOTO = "/fotos/piscina-mesa-de-piedra.webp";
const FOTO_800 = "/fotos/piscina-mesa-de-piedra-800.webp";

interface MadridCopy {
  breadcrumb: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  h1: string;
  lead: string;
  intro: string;
  tripTitle: string;
  bullets: string[];
  familiesTitle: string;
  families: string;
  tip: string;
  planTitle: string;
  planIntro: string;
  plan: { day: string; text: string }[];
  ctaTitle: string;
  faqs: { question: string; answer: string }[];
}

/**
 * Página para el público de Madrid, que es de donde viene la mayoría.
 *
 * No peleamos por "casa rural cerca de Madrid": ahí están las casas de la
 * sierra, a 50 km, y no hay nada que hacer. Peleamos por "escapada rural
 * desde Madrid" y "casa rural a dos horas de Madrid", que es lo que busca
 * quien ya ha aceptado coger la autovía y es verdad en nuestro caso.
 */
const MadridGetaway = () => {
  const { t, i18n } = useTranslation();
  const ruta = useLocalePath();
  const isEnglish = i18n.language?.startsWith("en");
  const copy = ((isEnglish ? enLocale : esLocale) as unknown as { madrid: MadridCopy }).madrid;
  const url = `/${MADRID_SLUG}`;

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
      { "@type": "ListItem", position: 1, name: t("nav.home"), item: `${SITE_URL}${isEnglish ? "/en" : "/"}` },
      { "@type": "ListItem", position: 2, name: copy.breadcrumb, item: `${SITE_URL}${localizedPath(url, isEnglish ? "en" : "es")}` },
    ],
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
      </Helmet>

      <div className="min-h-screen">
        <Navbar />

        <header className="relative">
          <img
            src={FOTO}
            srcSet={`${FOTO_800} 800w, ${FOTO} 1200w`}
            sizes="100vw"
            alt="Mesa de piedra junto a la piscina privada de Casa Rural Eufemia, a poco más de dos horas de Madrid"
            width={1200}
            height={800}
            fetchpriority="high"
            className="h-[52vh] max-h-[560px] w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/10" />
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

              <h2 className="mt-12 mb-6 font-display text-2xl font-light text-foreground sm:text-3xl">
                {copy.tripTitle}
              </h2>
              <ul className="space-y-3">
                {copy.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex gap-3 font-light leading-relaxed text-muted-foreground"
                  >
                    <Check className="mt-1 h-4 w-4 shrink-0 text-primary" strokeWidth={2} />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <h2 className="mt-12 mb-4 font-display text-2xl font-light text-foreground sm:text-3xl">
                {copy.familiesTitle}
              </h2>
              <p className="text-base font-light leading-relaxed text-muted-foreground">
                {copy.families}
              </p>

              <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4">
                <img
                  src="/fotos/parque-infantil-arenales.webp"
                  srcSet="/fotos/parque-infantil-arenales-800.webp 800w, /fotos/parque-infantil-arenales.webp 1600w"
                  sizes="(min-width: 640px) 45vw, 50vw"
                  alt="Parque infantil de Arenales de San Gregorio, a un paseo corto de la casa rural"
                  width={1600}
                  height={1200}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full rounded-xl object-cover"
                />
                <img
                  src="/fotos/molinos-campo-de-criptana.webp"
                  srcSet="/fotos/molinos-campo-de-criptana-800.webp 800w, /fotos/molinos-campo-de-criptana.webp 1600w"
                  sizes="(min-width: 640px) 45vw, 50vw"
                  alt="Molinos de viento de Campo de Criptana, a 13 kilómetros de la casa rural"
                  width={1600}
                  height={1066}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full rounded-xl object-cover"
                />
              </div>

              <h2 className="mt-14 mb-3 font-display text-2xl font-light text-foreground sm:text-3xl">
                {copy.planTitle}
              </h2>
              <p className="mb-6 font-light leading-relaxed text-muted-foreground">{copy.planIntro}</p>
              <ol className="space-y-4">
                {copy.plan.map((step) => (
                  <li className="rounded-lg border border-border bg-card p-5" key={step.day}>
                    <p className="font-display text-lg text-primary">{step.day}</p>
                    <p className="mt-1 font-light leading-relaxed text-muted-foreground">{step.text}</p>
                  </li>
                ))}
              </ol>

              <aside className="mt-10 rounded-xl border border-border bg-accent p-6 sm:p-7">
                <p className="mb-2 text-sm tracking-[0.2em] text-primary">{t("nearby.tipTitle")}</p>
                <p className="font-light leading-relaxed text-muted-foreground">{copy.tip}</p>
              </aside>

              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  className="inline-flex items-center gap-2 rounded-md bg-[#25D366] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#20BA5A]"
                  href={whatsappLink(t("whatsapp.messageMadrid"))}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  {t("whatsapp.long")}
                </a>
                <Link to={`${ruta("/pricing")}#disponibilidad`}>
                  <Button className="font-light">{t("nearby.checkAvailability")}</Button>
                </Link>
                <Link to={ruta("/gallery")}>
                  <Button variant="outline" className="font-light">
                    {t("nearby.seeHouse")}
                  </Button>
                </Link>
              </div>

              <h2 className="mt-14 mb-6 font-display text-2xl font-light text-foreground sm:text-3xl">
                {t("nearby.faqTitle")}
              </h2>
              <div className="space-y-4">
                {copy.faqs.map((faq) => (
                  <details
                    key={faq.question}
                    className="group rounded-lg border border-border bg-card p-5"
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

          <DirectBooking />
          <ContactForm />
        </main>

        <Footer />
      </div>
    </>
  );
};

export default MadridGetaway;
