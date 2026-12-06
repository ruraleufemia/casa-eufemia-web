import { useTranslation } from "react-i18next";

/**
 * La historia de la casa: se llama así por la abuela de Silvia.
 * Solo cuenta lo que Silvia ha contado; si hay una foto de Eufemia o una
 * anécdota, se añade aquí.
 */
const EufemiaStory = () => {
  const { t } = useTranslation();
  return (
    <section className="border-t border-border bg-accent/40" aria-labelledby="historia-eufemia">
      <div className="mx-auto max-w-3xl px-5 py-14 text-center sm:px-8 sm:py-20">
        <p className="text-sm uppercase tracking-[0.2em] text-primary">{t("story.eyebrow")}</p>
        <h2
          id="historia-eufemia"
          className="mt-3 font-display text-3xl font-light tracking-tight text-foreground sm:text-5xl"
        >
          {t("story.title")}
        </h2>
        <blockquote className="mx-auto mt-8 max-w-2xl font-display text-xl font-light italic leading-snug text-primary sm:text-2xl">
          «{t("story.quote")}»
        </blockquote>
        <div className="mt-8 space-y-5 text-base font-light leading-relaxed text-muted-foreground sm:text-lg">
          <p>{t("story.p1")}</p>
          <p>{t("story.p2")}</p>
        </div>
        <p className="mt-8 font-display text-xl text-foreground sm:text-2xl">{t("story.p3")}</p>
      </div>
    </section>
  );
};

export default EufemiaStory;
