import { Check } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useLocalePath } from "@/hooks/useLocalePath";

/**
 * Lleva a /experiencias-manchegas y /que-ver-cerca, que son las páginas que
 * posicionan las búsquedas turísticas. Aquí no se repite su contenido.
 * No se nombran bodegas concretas ni precios de terceros.
 */
const LaManchaSection = () => {
  const { t } = useTranslation();
  const ruta = useLocalePath();
  const items = t("lamancha.items", { returnObjects: true }) as string[];
  return (
    <section className="bg-background py-14 sm:py-20" aria-labelledby="la-mancha-de-mi-mano">
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <p className="text-sm uppercase tracking-[0.2em] text-primary">{t("lamancha.eyebrow")}</p>
        <h2
          id="la-mancha-de-mi-mano"
          className="mt-3 font-display text-3xl font-light tracking-tight text-foreground sm:text-4xl lg:text-5xl"
        >
          {t("lamancha.title")}
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base font-light leading-relaxed text-muted-foreground sm:text-lg">
          {t("lamancha.lead")}
        </p>
        <ul className="mx-auto mt-8 grid max-w-3xl gap-3 text-left sm:grid-cols-2">
          {items.map((item) => (
            <li className="flex items-start gap-2.5 font-light text-foreground" key={item}>
              <Check aria-hidden="true" className="mt-1 shrink-0 text-primary" size={18} strokeWidth={2} />
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-6 font-medium text-primary">{t("lamancha.stay")}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            className="inline-flex items-center rounded-md bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            to={ruta("/experiencias-manchegas")}
          >
            {t("lamancha.ctaExperiences")}
          </Link>
          <Link
            className="inline-flex items-center rounded-md border border-primary px-7 py-3.5 text-sm font-medium text-primary transition-colors hover:bg-primary/10"
            to={ruta("/que-ver-cerca")}
          >
            {t("lamancha.ctaNearby")}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default LaManchaSection;
