import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight, Check, Mail, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import ContactForm from "@/components/ContactForm";
import { Button } from "@/components/ui/button";
import { nearbyTowns, type NearbyTown as Town } from "@/data/nearbyTowns";
import { eatTowns } from "@/data/eatTowns";
import { blogPosts } from "@/data/blogPosts";
import esLocale from "@/i18n/locales/es.json";
import enLocale from "@/i18n/locales/en.json";
import { localizedPath } from "@/lib/locales";
import { useLocalePath } from "@/hooks/useLocalePath";

interface NearbyCopy {
  breadcrumb: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  h1: string;
  lead: string;
  intro: string;
  whyTitle: string;
  /** Párrafos en lugar de (o además de) la lista de ventajas. */
  whyParagraphs?: string[];
  bullets: string[];
  whatToSeeTitle: string;
  whatToSee: string;
  activities?: string[];
  activitiesNote?: string;
  extraSections?: { title: string; text: string; linkText?: string; linkHref?: string; subLinkText?: string; subLinkHref?: string }[];
  tipsTitle?: string;
  tips?: string[];
  tip?: string;
  faqs: { question: string; answer: string }[];
  bookTitle?: string;
  book?: string;
}

const SITE_URL = "https://www.casaeufemia.com";

const NearbyTown = ({ town }: { town: Town }) => {
  const { t, i18n } = useTranslation();
  const ruta = useLocalePath();
  const url = `/${town.slug}`;
  const isEnglish = i18n.language?.startsWith("en");
  const otherTowns = nearbyTowns.filter((other) => other.slug !== town.slug);

  const allCopy = (isEnglish ? enLocale : esLocale).nearby as unknown as Record<string, NearbyCopy>;
  const copy = allCopy[town.key];
  const bullets = copy?.bullets ?? [];
  const faqs = copy?.faqs ?? [];
  const guide = blogPosts.find((post) => post.slug === town.guideSlug);
  const guideTitle = guide ? t(guide.titleKey) : "";
  const imageAlt = isEnglish && town.imageAltEn ? town.imageAltEn : town.imageAlt;

  // Restaurantes que recomienda Silvia en este pueblo, sacados de su página
  // «Dónde comer en…»: así cada página de pueblo tiene contenido propio.
  const eatTown = eatTowns.find((eat) => eat.nearbySlug === town.slug);
  const eatCopy = eatTown
    ? ((isEnglish ? enLocale : esLocale) as unknown as Record<string, { breadcrumb: string; places: { name: string; text: string }[] }>)[eatTown.key]
    : undefined;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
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
        image={town.image}
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <div className="min-h-screen">
        <Navbar />

        <header className="relative">
          <img
            src={town.image}
            srcSet={town.imageSmall ? `${town.imageSmall} 800w, ${town.image} 1600w` : undefined}
            sizes={town.imageSmall ? "100vw" : undefined}
            alt={imageAlt}
            width={1600}
            height={900}
            className="h-[52vh] max-h-[560px] w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/10" />
          <div className="absolute inset-x-0 bottom-0">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 sm:pb-14">
              <nav aria-label="breadcrumb" className="mb-3 text-sm text-white/80">
                <Link to={ruta("/")} className="hover:underline underline-offset-4">
                  {t("nav.home")}
                </Link>
                <span className="mx-2">›</span>
                <span>{copy.breadcrumb}</span>
              </nav>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-white">
                {copy.h1}
              </h1>
              <p className="mt-4 max-w-2xl text-base sm:text-lg font-light leading-relaxed text-white/90">
                {copy.lead}
              </p>
            </div>
          </div>
        </header>

        <main>
          <section className="py-14 sm:py-20">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
              <p className="text-base sm:text-lg font-light leading-relaxed text-muted-foreground">
                {copy.intro}
              </p>

              <h2 className="mt-12 mb-6 font-display text-2xl sm:text-3xl font-light text-foreground">
                {copy.whyTitle}
              </h2>
              {copy.whyParagraphs?.map((paragraph) => (
                <p key={paragraph} className="mb-4 text-base font-light leading-relaxed text-muted-foreground">
                  {paragraph}
                </p>
              ))}
              <ul className="space-y-3">
                {bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3 text-muted-foreground font-light leading-relaxed">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-primary" strokeWidth={2} />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <h2 className="mt-12 mb-4 font-display text-2xl sm:text-3xl font-light text-foreground">
                {copy.whatToSeeTitle}
              </h2>
              <p className="text-base font-light leading-relaxed text-muted-foreground">
                {copy.whatToSee}
              </p>
              {copy.activities?.length ? (
                <ul className="mt-5 space-y-3">
                  {copy.activities.map((activity) => (
                    <li key={activity} className="flex gap-3 text-muted-foreground font-light leading-relaxed">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-primary" strokeWidth={2} />
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
              {copy.activitiesNote && (
                <p className="mt-5 text-base font-light leading-relaxed text-muted-foreground">
                  {copy.activitiesNote}
                </p>
              )}
              <Link
                to={ruta(`/blog/${town.guideSlug}`)}
                className="mt-4 inline-flex items-center gap-2 text-sm text-primary hover:underline underline-offset-4"
              >
                {t("nearby.readGuide", { title: guideTitle })}
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>

              {eatTown && eatCopy?.places?.length ? (
                <>
                  <h2 className="mt-12 mb-4 font-display text-2xl sm:text-3xl font-light text-foreground">
                    {eatCopy.breadcrumb}
                  </h2>
                  <ul className="space-y-3">
                    {eatCopy.places.slice(0, 4).map((place) => (
                      <li key={place.name} className="font-light leading-relaxed text-muted-foreground">
                        <strong className="font-medium text-foreground">{place.name}.</strong> {place.text}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={ruta(`/${eatTown.slug}`)}
                    className="mt-4 inline-flex items-center gap-2 text-sm text-primary hover:underline underline-offset-4"
                  >
                    {t("nearby.eatMore")}
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  </Link>
                </>
              ) : null}

              {copy.extraSections?.map((section) => (
                <div key={section.title}>
                  <h2 className="mt-12 mb-4 font-display text-2xl sm:text-3xl font-light text-foreground">
                    {section.title}
                  </h2>
                  <p className="text-base font-light leading-relaxed text-muted-foreground">
                    {section.text}
                  </p>
                  {section.linkHref && (
                    <a
                      href={section.linkHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 text-sm text-primary hover:underline underline-offset-4"
                    >
                      {section.linkText}
                      <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                    </a>
                  )}
                  {section.subLinkHref && (
                    <a
                      href={section.subLinkHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 block w-fit text-sm text-muted-foreground hover:underline underline-offset-4"
                    >
                      {section.subLinkText}
                    </a>
                  )}
                </div>
              ))}

              {copy.tips?.length ? (
                <aside className="mt-12 rounded-xl border border-border bg-muted/40 p-6 sm:p-7">
                  <h2 className="mb-4 font-display text-2xl font-light text-foreground">
                    {copy.tipsTitle}
                  </h2>
                  <ul className="space-y-3">
                    {copy.tips.map((tip) => (
                      <li key={tip} className="flex gap-3 font-light leading-relaxed text-muted-foreground">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-primary" strokeWidth={2} />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </aside>
              ) : null}

              {copy.tip && (
                <aside className="mt-10 rounded-xl border border-border bg-muted/40 p-6 sm:p-7">
                  <p className="mb-2 text-sm uppercase tracking-[0.2em] text-primary">
                    {t("nearby.tipTitle")}
                  </p>
                  <p className="font-light leading-relaxed text-muted-foreground">
                    {copy.tip}
                  </p>
                </aside>
              )}

              <div className="mt-10 flex flex-wrap gap-3">
                <Link to={`${ruta("/pricing")}#reservar`}>
                  <Button className="font-light">{t("nearby.checkAvailability")}</Button>
                </Link>
                <Link to={ruta("/gallery")}>
                  <Button variant="outline" className="font-light">
                    {t("nearby.seeHouse")}
                  </Button>
                </Link>
              </div>

              <h2 className="mt-14 mb-6 font-display text-2xl sm:text-3xl font-light text-foreground">
                {t("nearby.faqTitle")}
              </h2>
              {/* Respuestas siempre a la vista, no en un desplegable: así las lee
                  la gente sin hacer clic y Google las ve en el HTML. */}
              <div className="space-y-4">
                {faqs.map((faq) => (
                  <div key={faq.question} className="rounded-lg border border-border bg-card p-5">
                    <h3 className="font-normal text-foreground">{faq.question}</h3>
                    <p className="mt-3 text-sm font-light leading-relaxed text-muted-foreground">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>

              {copy.bookTitle && (
                <section className="mt-14 rounded-xl bg-primary p-7 text-primary-foreground sm:p-9">
                  <h2 className="font-display text-2xl font-light sm:text-3xl">{copy.bookTitle}</h2>
                  <p className="mt-4 font-light leading-relaxed text-primary-foreground/90">{copy.book}</p>
                  <div className="mt-6 flex flex-col gap-3 text-sm sm:flex-row sm:flex-wrap sm:gap-6">
                    <a href="tel:+34638014458" className="inline-flex items-center gap-2 hover:underline underline-offset-4">
                      <Phone className="h-4 w-4 text-secondary" />
                      {t("nearby.bookPhone")}: 638 014 458
                    </a>
                    <a href="mailto:ruraleufemia@gmail.com" className="inline-flex items-center gap-2 hover:underline underline-offset-4">
                      <Mail className="h-4 w-4 text-secondary" />
                      ruraleufemia@gmail.com
                    </a>
                  </div>
                  <Link to={`${ruta("/pricing")}#reservar`} className="mt-6 inline-block">
                    <Button variant="secondary" className="font-light">{t("nearby.checkAvailability")}</Button>
                  </Link>
                </section>
              )}

              <p className="mt-12 text-sm text-muted-foreground font-light">
                {t("nearby.alsoNearby")}:{" "}
                {otherTowns.map((other, index) => (
                  <span key={other.slug}>
                    {index > 0 && " · "}
                    <Link to={ruta(`/${other.slug}`)} className="text-primary hover:underline underline-offset-4">
                      {allCopy[other.key]?.breadcrumb}
                    </Link>
                  </span>
                ))}
              </p>
            </div>
          </section>

          <ContactForm />
        </main>

        <Footer />
      </div>
    </>
  );
};

export default NearbyTown;
