import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import ContactForm from "@/components/ContactForm";
import DirectBooking from "@/components/DirectBooking";
import { Button } from "@/components/ui/button";
import { CENTRO_SLUG } from "@/lib/slugs";
import esLocale from "@/i18n/locales/es.json";
import enLocale from "@/i18n/locales/en.json";
import { useLocalePath } from "@/hooks/useLocalePath";

const SITE_URL = "https://www.casaeufemia.com";
const FOTO = "/fotos/piscina-privada-casa-rural-eufemia.webp";
const FOTO_800 = "/fotos/piscina-privada-casa-rural-eufemia-800.webp";

interface CentroCopy {
  breadcrumb: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  imageAlt: string;
  h1: string;
  lead: string;
  intro: string;
  tableTitle: string;
  tableNote: string;
  rows: { from: string; km: string; time: string }[];
  whyTitle: string;
  why: string[];
  calmTitle: string;
  calm: string;
  faqs: { question: string; answer: string }[];
}

/**
 * Para quien busca un sitio donde quedar: gente de Madrid, Andalucía,
 * Valencia o Extremadura que se junta a medio camino. Las distancias las
 * midió Silvia desde la casa; no se añaden ciudades sin medirlas.
 * No se vende como sitio de fiestas: la casa es para grupos tranquilos.
 */
const CentroEspana = () => {
  const { t, i18n } = useTranslation();
  const ruta = useLocalePath();
  const isEnglish = i18n.language?.startsWith("en");
  const copy = ((isEnglish ? enLocale : esLocale) as unknown as { centro: CentroCopy }).centro;
  const url = `/${CENTRO_SLUG}`;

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
            srcSet={`${FOTO_800} 800w, ${FOTO} 1200w`}
            sizes="100vw"
            alt={copy.imageAlt}
            width={1200}
            height={800}
            fetchpriority="high"
            className="h-[52vh] max-h-[560px] w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/10" />
          <div className="absolute inset-x-0 bottom-0">
            <div className="mx-auto max-w-5xl px-4 pb-10 sm:px-6 sm:pb-14 lg:px-8">
              <nav aria-label="breadcrumb" className="mb-3 text-sm text-white/80">
                <Link to={ruta("/")} className="underline-offset-4 hover:underline">{t("nav.home")}</Link>
                <span className="mx-2">›</span>
                <span>{copy.breadcrumb}</span>
              </nav>
              <h1 className="max-w-3xl font-display text-3xl font-light tracking-tight text-white sm:text-4xl lg:text-5xl">
                {copy.h1}
              </h1>
              <p className="mt-4 max-w-2xl text-base font-light leading-relaxed text-white/90 sm:text-lg">{copy.lead}</p>
            </div>
          </div>
        </header>

        <main>
          <section className="py-14 sm:py-20">
            <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
              <p className="text-base font-light leading-relaxed text-muted-foreground sm:text-lg">{copy.intro}</p>

              <h2 className="mt-12 mb-6 font-display text-2xl font-light text-foreground sm:text-3xl">{copy.tableTitle}</h2>
              <div className="overflow-hidden rounded-lg border border-border">
                {copy.rows.map((row) => (
                  <div className="grid grid-cols-[1fr_auto_auto] gap-4 border-t border-border px-4 py-3.5 first:border-t-0 sm:grid-cols-3" key={row.from}>
                    <p className="font-medium text-foreground">{row.from}</p>
                    <p className="font-light text-muted-foreground sm:text-center">{row.km}</p>
                    <p className="font-light text-primary sm:text-right">{row.time}</p>
                  </div>
                ))}
              </div>
              <p className="mt-2 text-sm font-light text-muted-foreground">{copy.tableNote}</p>

              <h2 className="mt-12 mb-6 font-display text-2xl font-light text-foreground sm:text-3xl">{copy.whyTitle}</h2>
              <ul className="space-y-3">
                {copy.why.map((item) => (
                  <li className="flex gap-3 font-light leading-relaxed text-muted-foreground" key={item}>
                    <Check className="mt-1 h-4 w-4 shrink-0 text-primary" strokeWidth={2} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <h2 className="mt-12 mb-4 font-display text-2xl font-light text-foreground sm:text-3xl">{copy.calmTitle}</h2>
              <p className="font-light leading-relaxed text-muted-foreground">{copy.calm}</p>

              <div className="mt-8">
                <Link to={ruta("/gallery")}>
                  <Button variant="outline" className="font-light">{t("nearby.seeHouse")}</Button>
                </Link>
              </div>

              <h2 className="mt-14 mb-6 font-display text-2xl font-light text-foreground sm:text-3xl">{t("nearby.faqTitle")}</h2>
              <div className="space-y-4">
                {copy.faqs.map((faq) => (
                  <details key={faq.question} className="group rounded-lg border border-border bg-card p-5">
                    <summary className="cursor-pointer list-none font-light text-foreground marker:hidden">{faq.question}</summary>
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

export default CentroEspana;
