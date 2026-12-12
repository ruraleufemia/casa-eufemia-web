import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { PLANS_SLUG } from "@/lib/slugs";
import { eatTowns } from "@/data/eatTowns";
import esLocale from "@/i18n/locales/es.json";
import enLocale from "@/i18n/locales/en.json";
import { localizedPath } from "@/lib/locales";
import { useLocalePath } from "@/hooks/useLocalePath";

const SITE_URL = "https://www.casaeufemia.com";
const FOTO = "/fotos/molino-iluminado-campo-de-criptana.webp";
const FOTO_800 = "/fotos/molino-iluminado-campo-de-criptana-800.webp";

interface Plan {
  name: string;
  text: string;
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
  eatNote: string;
  eatIntro?: string;
  ctaTitle: string;
  ctaText: string;
  see: Plan[];
  eat: Plan[];
}

/** Planes que recomienda Silvia. Sin horarios ni fechas de terceros, y sin enlaces externos para no sacar a nadie de la web. */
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
      { "@type": "ListItem", position: 1, name: t("nav.home"), item: `${SITE_URL}${isEnglish ? "/en" : "/"}` },
      { "@type": "ListItem", position: 2, name: copy.breadcrumb, item: `${SITE_URL}${localizedPath(url, isEnglish ? "en" : "es")}` },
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

        <header className="pt-20">
          <img
            src={FOTO}
            srcSet={`${FOTO_800} 800w, ${FOTO} 1200w`}
            sizes="100vw"
            alt={copy.imageAlt}
            width={1200}
            height={711}
            fetchpriority="high"
            className="aspect-[16/10] max-h-[620px] w-full object-cover sm:aspect-[16/9]"
          />
          <div>
            <div className="mx-auto max-w-5xl px-4 pt-8 sm:px-6 sm:pt-12 lg:px-8">
              <nav aria-label="breadcrumb" className="mb-3 text-sm text-muted-foreground">
                <Link to={ruta("/")} className="underline-offset-4 hover:underline">{t("nav.home")}</Link>
                <span className="mx-2">›</span>
                <span>{copy.breadcrumb}</span>
              </nav>
              <h1 className="max-w-3xl font-display text-3xl font-light tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                {copy.h1}
              </h1>
              <p className="mt-4 max-w-2xl text-base font-light leading-relaxed text-muted-foreground sm:text-lg">{copy.lead}</p>
            </div>
          </div>
        </header>

        <main>
          <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
            {[
              { id: "que-hacer", title: copy.seeTitle, items: copy.see },
              { id: "donde-comer", title: copy.eatTitle, items: copy.eat },
            ].map((block) => (
              <section id={block.id} className="mb-12 scroll-mt-28" key={block.id}>
                <h2 className="mb-6 font-display text-2xl font-light text-foreground sm:text-3xl">{block.title}</h2>
                {block.id === "donde-comer" && copy.eatIntro && (
                  <p className="-mt-2 mb-6 font-light leading-relaxed text-muted-foreground">{copy.eatIntro}</p>
                )}
                {block.items.length > 0 && (
                  <ul className="space-y-4">
                    {block.items.map((plan) => (
                      <li className="rounded-lg border border-border bg-card p-5" key={plan.name}>
                        <h3 className="font-medium text-foreground">{plan.name}</h3>
                        <p className="mt-1 font-light leading-relaxed text-muted-foreground">{plan.text}</p>
                      </li>
                    ))}
                  </ul>
                )}
                {block.id === "que-hacer" && (
                  <ul className="mt-6 space-y-3">
                    {[
                      { to: "/ruta-del-quijote-en-3-dias", label: isEnglish ? "Don Quixote Route in 3 days" : "Ruta del Quijote en 3 días" },
                      { to: "/que-ver-cerca", label: t("nearbySights.breadcrumb") },
                      { to: "/eventos-2027-la-mancha", label: t("eventos.breadcrumb") },
                    ].map((link) => (
                      <li key={link.to}>
                        <Link
                          to={ruta(link.to)}
                          className="flex h-full items-center justify-between rounded-lg border border-border bg-card p-5 font-medium text-primary transition-colors hover:border-primary"
                        >
                          <span>{link.label}</span>
                          <span aria-hidden="true" className="ml-3">→</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
                {block.id === "donde-comer" && (
                  <ul className="space-y-3">
                    {eatTowns.map((town) => (
                      <li key={town.key}>
                        <Link
                          to={ruta(`/${town.slug}`)}
                          className="flex h-full items-center justify-between rounded-lg border border-border bg-card p-5 font-medium text-primary transition-colors hover:border-primary"
                        >
                          <span>{t(`${town.key}.breadcrumb`)}</span>
                          <span aria-hidden="true" className="ml-3">→</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <p className="mb-12 font-light leading-relaxed text-foreground">{copy.eatNote}</p>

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
