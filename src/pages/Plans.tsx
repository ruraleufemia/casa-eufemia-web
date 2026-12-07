import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { PLANS_SLUG } from "@/lib/slugs";
import esLocale from "@/i18n/locales/es.json";
import enLocale from "@/i18n/locales/en.json";
import { useLocalePath } from "@/hooks/useLocalePath";

const SITE_URL = "https://www.casaeufemia.com";
const FOTO = "/fotos/molino-atardecer-campo-de-criptana.webp";
const FOTO_800 = "/fotos/molino-atardecer-campo-de-criptana-800.webp";

interface Plan {
  name: string;
  text: string;
  url?: string;
}

interface PlansCopy {
  breadcrumb: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  imageAlt: string;
  h1: string;
  lead: string;
  seeTitle: string;
  eatTitle: string;
  more: string;
  ctaTitle: string;
  ctaText: string;
  see: Plan[];
  eat: Plan[];
}

/** Planes que recomienda Silvia. Sin horarios ni fechas de terceros. */
const Plans = () => {
  const { t, i18n } = useTranslation();
  const ruta = useLocalePath();
  const isEnglish = i18n.language?.startsWith("en");
  const copy = ((isEnglish ? enLocale : esLocale) as unknown as { planes: PlansCopy }).planes;
  const url = `/${PLANS_SLUG}`;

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
          <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            {[
              { title: copy.seeTitle, items: copy.see },
              { title: copy.eatTitle, items: copy.eat },
            ].map((block) => (
              <section className="mb-12" key={block.title}>
                <h2 className="mb-6 font-display text-2xl font-light text-foreground sm:text-3xl">{block.title}</h2>
                <ul className="space-y-4">
                  {block.items.map((plan) => (
                    <li className="rounded-lg border border-border bg-card p-5" key={plan.name}>
                      <h3 className="font-medium text-foreground">{plan.name}</h3>
                      <p className="mt-1 font-light leading-relaxed text-muted-foreground">{plan.text}</p>
                      {plan.url && (
                        <a href={plan.url} target="_blank" rel="noopener noreferrer" aria-label={`${copy.more}: ${plan.name}`} className="mt-2 inline-block text-sm text-primary underline underline-offset-4">
                          {copy.more}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            ))}

            <h2 className="mb-3 font-display text-2xl font-light text-foreground sm:text-3xl">{copy.ctaTitle}</h2>
            <p className="mb-6 font-light text-muted-foreground">{copy.ctaText}</p>
            <Link
              to={`${ruta("/pricing")}#disponibilidad`}
              className="inline-flex items-center justify-center rounded-md bg-secondary px-7 py-3.5 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/90"
            >
              {t("hero.ctaAvailability")}
            </Link>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Plans;
