import { ArrowRight, MapPin, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useLocalePath } from "@/hooks/useLocalePath";

const LocalSeoSection = () => {
  const ruta = useLocalePath();
  const { t } = useTranslation();

  const guides: {
    title: string;
    description: string;
    image: string;
    imageAlt: string;
    href: string;
    guideLink: string;
    nearbyHref?: string;
    nearbyLink?: string;
  }[] = [
    {
      title: t("localSeo.tomelloso.title"),
      description: t("localSeo.tomelloso.description"),
      image: "/fotos/cueva-tinajas-tomelloso.webp",
      imageAlt: t("localSeo.tomelloso.imageAlt"),
      href: "/blog/cooperativa-virgen-de-las-vinas",
      guideLink: t("localSeo.tomelloso.guideLink"),
      nearbyHref: "/casa-rural-cerca-de-tomelloso",
      nearbyLink: t("localSeo.tomelloso.nearbyLink"),
    },
    {
      title: t("localSeo.quijote.title"),
      description: t("localSeo.quijote.description"),
      image: "/fotos/molinos-campo-de-criptana.webp",
      imageAlt: t("localSeo.quijote.imageAlt"),
      href: "/blog/campo-de-criptana-molinos-de-viento",
      guideLink: t("localSeo.quijote.guideLink"),
      nearbyHref: "/casa-rural-cerca-de-campo-de-criptana",
      nearbyLink: t("localSeo.quijote.nearbyLink"),
    },
    {
      title: t("localSeo.ruidera.title"),
      description: t("localSeo.ruidera.description"),
      image: "/fotos/lagunas-de-ruidera.webp",
      imageAlt: t("localSeo.ruidera.imageAlt"),
      href: "/blog/lagunas-de-ruidera",
      guideLink: t("localSeo.ruidera.guideLink"),
      nearbyHref: "/casa-rural-cerca-de-lagunas-de-ruidera",
      nearbyLink: t("localSeo.ruidera.nearbyLink"),
    },
  ];

  return (
    <section id="entorno" className="py-20 bg-muted/30" aria-labelledby="local-seo-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">
            {t("localSeo.eyebrow")}
          </p>
          <h2 id="local-seo-title" className="text-3xl sm:text-4xl lg:text-5xl font-display font-light tracking-tight text-foreground mb-6">
            {t("localSeo.title")}
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground font-light leading-relaxed">
            {t("localSeo.intro")}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3 mb-10">
          {guides.map((guide) => (
            <article
              key={guide.href}
              className="group overflow-hidden bg-card border border-border rounded-xl flex flex-col transition-shadow duration-300 hover:shadow-lg"
            >
              <Link to={ruta(guide.href)} className="relative block overflow-hidden" aria-label={guide.title}>
                <img
                  src={guide.image}
                  alt={guide.imageAlt}
                  width={1600}
                  height={1066}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-5 bottom-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-background/95 text-primary shadow-sm">
                  <MapPin className="h-5 w-5" strokeWidth={1.75} />
                </span>
              </Link>
              <div className="p-6 sm:p-7 flex flex-1 flex-col">
                <h3 className="text-xl font-display font-light text-foreground mb-3">{guide.title}</h3>
                <p className="text-sm text-muted-foreground font-light leading-relaxed mb-6 flex-1">
                  {guide.description}
                </p>
                <div className="flex flex-col gap-2">
                  <Link
                    to={ruta(guide.href)}
                    className="inline-flex items-center gap-2 text-sm text-primary hover:underline underline-offset-4"
                  >
                    {guide.guideLink}
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  </Link>
                  {guide.nearbyHref && (
                    <Link
                      to={ruta(guide.nearbyHref)}
                      className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary hover:underline underline-offset-4"
                    >
                      {guide.nearbyLink}
                      <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* El enlace a la página que las reúne todas. Va antes del bloque de
            grupos porque es la continuación natural de las tres guías. */}
        <div className="max-w-4xl mx-auto mb-8 text-center">
          <Link
            className="text-primary underline-offset-4 hover:underline"
            to={ruta("/que-ver-cerca")}
          >
            {t("localSeo.seeAll")}
          </Link>
        </div>

        <div className="max-w-4xl mx-auto bg-background border border-border rounded-xl p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center gap-6">
          <Users className="h-8 w-8 shrink-0 text-primary" strokeWidth={1.5} />
          <div className="flex-1">
            <h3 className="text-2xl font-display font-light text-foreground mb-2">
              {t("localSeo.groups.title")}
            </h3>
            <p className="text-muted-foreground font-light leading-relaxed">
              {t("localSeo.groups.description")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocalSeoSection;
