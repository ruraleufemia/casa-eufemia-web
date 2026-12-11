import { useTranslation } from "react-i18next";

/**
 * Quién soy y por qué se llama Eufemia, en un solo bloque con la foto de
 * Silvia y Maya. Sustituye a las dos secciones que contaban lo mismo
 * (historia y bienvenida). Solo cuenta lo que Silvia ha contado.
 */
const EufemiaStory = () => {
  const { t } = useTranslation();
  return (
    <section className="border-t border-border bg-accent/40" aria-labelledby="historia-eufemia">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[5fr_6fr] lg:gap-16">
        <figure className="overflow-hidden rounded-xl border border-border bg-muted shadow-sm">
          <img
            src={t("story.image")}
            alt={t("story.imageAlt")}
            width={1016}
            height={1548}
            loading="lazy"
            decoding="async"
            className="h-[380px] w-full object-cover object-[50%_45%] sm:h-[480px] lg:h-[560px]"
          />
          <figcaption className="px-5 py-3 text-sm text-muted-foreground">{t("story.imageCaption")}</figcaption>
        </figure>
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-primary">{t("story.eyebrow")}</p>
          <h2
            id="historia-eufemia"
            className="mt-3 font-display text-3xl font-light tracking-tight text-foreground sm:text-5xl"
          >
            {t("story.title")}
          </h2>
          <blockquote className="mt-6 font-display text-xl font-light italic leading-snug text-primary sm:text-2xl">
            «{t("story.quote")}»
          </blockquote>
          <div className="mt-6 space-y-5 text-base font-light leading-relaxed text-muted-foreground sm:text-lg">
            <p>{t("story.p1")}</p>
            <p>{t("story.p2")}</p>
            <p>{t("story.help")}</p>
          </div>
          <p className="mt-7 font-display text-xl text-foreground sm:text-2xl">{t("story.p3")}</p>
        </div>
      </div>
    </section>
  );
};

export default EufemiaStory;
