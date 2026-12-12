import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import { MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { EXPERIENCES_SLUG } from "@/lib/slugs";
import esLocale from "@/i18n/locales/es.json";
import enLocale from "@/i18n/locales/en.json";
import { localizedPath } from "@/lib/locales";

const SITE_URL = "https://www.casaeufemia.com";
const WHATSAPP = "34638014458";

const FOTO = "/fotos/cueva-tomelloso-tinajas-barricas.webp";
const FOTO_800 = "/fotos/cueva-tomelloso-tinajas-barricas-800.webp";

interface ExperiencesCopy {
  breadcrumb: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  h1: string;
  lead: string;
  options: { name: string; text: string }[];
  cta: string;
  whatsappMessage: string;
}

/* Página corta a propósito: Silvia quiere que se lea de un vistazo. */
const Experiences = () => {
  const { t, i18n } = useTranslation();
  const isEnglish = i18n.language?.startsWith("en");
  const copy = ((isEnglish ? enLocale : esLocale) as unknown as { experiences: ExperiencesCopy })
    .experiences;
  const url = `/${EXPERIENCES_SLUG}`;
  const whatsappUrl = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(copy.whatsappMessage)}`;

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
        noindex
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <div className="min-h-screen">
        <Navbar />

        <main>
          <img
            src={FOTO}
            srcSet={`${FOTO_800} 800w, ${FOTO} 1200w`}
            sizes="100vw"
            alt={
              isEnglish
                ? "Clay jars and oak barrels in a wine cave in Tomelloso, near Casa Rural Eufemia"
                : "Tinajas de barro y barricas en una cueva de Tomelloso, cerca de Casa Rural Eufemia"
            }
            width={1200}
            height={1600}
            fetchpriority="high"
            className="h-[34vh] max-h-[480px] w-full object-cover object-center"
          />

          <div className="mx-auto max-w-xl px-5 py-8 sm:py-12">
            <h1 className="font-display text-3xl font-light text-primary sm:text-4xl">{copy.h1}</h1>
            <p className="mt-3 text-lg text-foreground">{copy.lead}</p>

            <ul className="mt-6 space-y-2">
              {copy.options.map((option) => (
                <li
                  className="rounded-lg border-l-4 border-primary bg-card px-4 py-3"
                  key={option.name}
                >
                  <h2 className="font-display text-lg text-primary">{option.name}</h2>
                  <p className="mt-0.5 text-sm font-light text-muted-foreground">{option.text}</p>
                </li>
              ))}
            </ul>

            <a
              className="mt-5 flex items-center justify-center gap-2 rounded-md bg-secondary px-7 py-3.5 font-medium text-secondary-foreground transition-colors hover:bg-secondary/85"
              href={whatsappUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {copy.cta}
            </a>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Experiences;
