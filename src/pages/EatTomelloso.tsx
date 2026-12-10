import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { EAT_SLUG, PLANS_SLUG } from "@/lib/slugs";
import esLocale from "@/i18n/locales/es.json";
import enLocale from "@/i18n/locales/en.json";
import { useLocalePath } from "@/hooks/useLocalePath";

const SITE_URL = "https://www.casaeufemia.com";

interface EatCopy {
  breadcrumb: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  h1: string;
  lead: string;
  places: { name: string; text: string }[];
  note: string;
  morePlans: string;
  ctaTitle: string;
  ctaText: string;
}

/** Sitios de Tomelloso que recomienda Silvia. Sin horarios ni precios de terceros, y sin enlaces externos. */
const EatTomelloso = () => {
  const { t, i18n } = useTranslation();
  const ruta = useLocalePath();
  const isEnglish = i18n.language?.startsWith("en");
  const copy = ((isEnglish ? enLocale : esLocale) as unknown as { comer: EatCopy }).comer;
  const url = `/${EAT_SLUG}`;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: t("nav.home"), item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: copy.breadcrumb, item: `${SITE_URL}${ruta(url)}` },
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
        <main className="mx-auto max-w-3xl px-4 pb-14 pt-28 sm:px-6 lg:px-8">
          <nav aria-label="breadcrumb" className="mb-3 text-sm text-muted-foreground">
            <Link to={ruta("/")} className="underline-offset-4 hover:underline">{t("nav.home")}</Link>
            <span className="mx-2">›</span>
            <span>{copy.breadcrumb}</span>
          </nav>
          <h1 className="font-display text-3xl font-light tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {copy.h1}
          </h1>
          <p className="mt-4 text-base font-light leading-relaxed text-muted-foreground sm:text-lg">{copy.lead}</p>

          <ul className="mt-10 space-y-4">
            {copy.places.map((place) => (
              <li className="rounded-lg border border-border bg-card p-5" key={place.name}>
                <h2 className="font-display text-xl font-medium text-foreground">{place.name}</h2>
                <p className="mt-1 font-light leading-relaxed text-muted-foreground">{place.text}</p>
              </li>
            ))}
          </ul>

          <p className="mt-8 font-light leading-relaxed text-foreground">{copy.note}</p>
          <p className="mt-3">
            <Link to={ruta(`/${PLANS_SLUG}`)} className="text-primary underline underline-offset-4">{copy.morePlans}</Link>
          </p>

          <h2 className="mb-3 mt-12 font-display text-2xl font-light text-foreground sm:text-3xl">{copy.ctaTitle}</h2>
          <p className="mb-6 font-light text-muted-foreground">{copy.ctaText}</p>
          <Link
            to={`${ruta("/pricing")}#disponibilidad`}
            className="inline-flex items-center justify-center rounded-md bg-secondary px-7 py-3.5 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/90"
          >
            {t("hero.ctaAvailability")}
          </Link>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default EatTomelloso;
