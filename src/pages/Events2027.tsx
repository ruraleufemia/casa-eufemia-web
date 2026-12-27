import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { CalendarDays, Check, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import ContactForm from "@/components/ContactForm";
import DirectBooking from "@/components/DirectBooking";
import { WhatsAppIcon, whatsappLink } from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { EVENTS_SLUG } from "@/lib/slugs";
import esLocale from "@/i18n/locales/es.json";
import enLocale from "@/i18n/locales/en.json";
import { localizedPath } from "@/lib/locales";
import { useLocalePath } from "@/hooks/useLocalePath";

const SITE_URL = "https://www.casaeufemia.com";

const FOTO = "/cena-noche-piscina-casa-rural-eufemia.webp";
const FOTO_800 = "/cena-noche-piscina-casa-rural-eufemia-800.webp";

interface EventItem {
  name: string;
  when: string;
  where: string;
  confirmed: boolean;
  text: string;
  sourceLabel?: string;
  sourceUrl?: string;
}

interface EventsCopy {
  breadcrumb: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  imageAlt: string;
  h1: string;
  lead: string;
  intro: string;
  listTitle: string;
  statusConfirmed: string;
  statusPending: string;
  source: string;
  events: EventItem[];
  yearTitle: string;
  year: { name: string; text: string }[];
  whyTitle: string;
  why: string[];
  note: string;
  ctaTitle: string;
  ctaText: string;
  faqs: { question: string; answer: string }[];
}

/**
 * Grandes eventos de 2027 cerca de la casa, para quien busca dónde dormir
 * cuando va a un festival, un concierto o una competición.
 *
 * Solo eventos con fuente publicada. Los que no tienen día exacto se marcan
 * como "por confirmar"; hay que revisar la página cuando salgan las fechas.
 */
const Events2027 = () => {
  const { t, i18n } = useTranslation();
  const ruta = useLocalePath();
  const isEnglish = i18n.language?.startsWith("en");
  const copy = ((isEnglish ? enLocale : esLocale) as unknown as { eventos: EventsCopy }).eventos;
  const url = `/${EVENTS_SLUG}`;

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
      <SEO title={copy.seoTitle} description={copy.seoDescription} keywords={copy.seoKeywords} url={url} />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <div className="min-h-screen">
        <Navbar />

        <header className="relative">
          <img
            src={FOTO}
            srcSet={`${FOTO_800} 800w, ${FOTO} 1400w`}
            sizes="100vw"
            alt={copy.imageAlt}
            width={1400}
            height={1501}
            fetchpriority="high"
            className="h-[60vh] max-h-[620px] w-full object-cover"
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
              <p className="text-base font-light leading-relaxed text-muted-foreground sm:text-lg">{copy.intro}</p>

              <h2 className="mt-12 mb-6 font-display text-2xl font-light text-foreground sm:text-3xl">
                {copy.listTitle}
              </h2>
              <ol className="space-y-4">
                {copy.events.map((event) => (
                  <li key={event.name} className="rounded-lg border border-border bg-card p-5 sm:p-6">
                    <p
                      className={`mb-2 inline-block rounded-full px-3 py-0.5 text-xs font-medium ${
                        event.confirmed ? "bg-primary text-primary-foreground" : "bg-accent text-foreground"
                      }`}
                    >
                      {event.confirmed ? copy.statusConfirmed : copy.statusPending}
                    </p>
                    <h3 className="font-display text-xl text-foreground">{event.name}</h3>
                    <p className="mt-2 flex items-start text-sm font-medium text-primary">
                      <CalendarDays className="mr-2 mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} />
                      <span>{event.when}</span>
                    </p>
                    <p className="mt-1 flex items-start text-sm text-muted-foreground">
                      <MapPin className="mr-2 mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} />
                      <span>{event.where}</span>
                    </p>
                    <p className="mt-3 font-light leading-relaxed text-muted-foreground">{event.text}</p>
                    {event.sourceUrl && (
                      <p className="mt-3 text-xs text-muted-foreground">
                        {copy.source}:{" "}
                        <a
                          href={event.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer nofollow"
                          className="underline underline-offset-2 hover:text-primary"
                        >
                          {event.sourceLabel}
                        </a>
                      </p>
                    )}
                  </li>
                ))}
              </ol>
              <p className="mt-4 text-sm font-light leading-relaxed text-muted-foreground">{copy.note}</p>

              <h2 className="mt-12 mb-6 font-display text-2xl font-light text-foreground sm:text-3xl">
                {copy.yearTitle}
              </h2>
              <ul className="space-y-4">
                {copy.year.map((item) => (
                  <li key={item.name} className="rounded-lg border border-border bg-card p-5">
                    <h3 className="font-medium text-foreground">{item.name}</h3>
                    <p className="mt-1 font-light leading-relaxed text-muted-foreground">{item.text}</p>
                  </li>
                ))}
              </ul>

              <h2 className="mt-12 mb-6 font-display text-2xl font-light text-foreground sm:text-3xl">
                {copy.whyTitle}
              </h2>
              <ul className="space-y-3">
                {copy.why.map((bullet) => (
                  <li key={bullet} className="flex font-light leading-relaxed text-muted-foreground">
                    <Check className="mr-3 mt-1 h-4 w-4 shrink-0 text-primary" strokeWidth={2} />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <h2 className="mt-12 mb-3 font-display text-2xl font-light text-foreground sm:text-3xl">
                {copy.ctaTitle}
              </h2>
              <p className="mb-6 font-light text-muted-foreground">{copy.ctaText}</p>
              <div className="flex flex-wrap">
                <a
                  className="mb-3 mr-3 inline-flex items-center rounded-md bg-[#25D366] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#20BA5A]"
                  href={whatsappLink(t("whatsapp.message"))}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <WhatsAppIcon className="mr-2 h-5 w-5" />
                  {t("whatsapp.long")}
                </a>
                <Link to={`${ruta("/pricing")}#reservar`} className="mb-3 mr-3">
                  <Button className="font-light">{t("nearby.checkAvailability")}</Button>
                </Link>
                <Link to={ruta("/gallery")} className="mb-3">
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
                  <details key={faq.question} className="group rounded-lg border border-border bg-card p-5">
                    <summary className="cursor-pointer list-none font-light text-foreground marker:hidden">
                      {faq.question}
                    </summary>
                    <p className="mt-3 text-sm font-light leading-relaxed text-muted-foreground">{faq.answer}</p>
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

export default Events2027;
