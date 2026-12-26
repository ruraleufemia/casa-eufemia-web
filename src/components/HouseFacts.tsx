import { Check } from "lucide-react";
import { useTranslation } from "react-i18next";

/** Resumen de un vistazo bajo la portada, con el precio de partida de un fin de semana. */
const HouseFacts = () => {
  const { t } = useTranslation();
  const lineas = t("summary.items", { returnObjects: true }) as string[];

  return (
    <section aria-label={t("summary.title")} className="border-t border-primary-foreground/15 bg-primary px-5 py-8 sm:px-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <ul className="space-y-2 text-primary-foreground">
          {lineas.map((linea) => (
            <li key={linea} className="flex items-start gap-2 font-light leading-snug">
              <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-secondary" strokeWidth={2} />
              <span>{linea}</span>
            </li>
          ))}
        </ul>
        <div className="rounded-2xl border border-secondary/50 px-6 py-5 text-center">
          <p className="font-display text-3xl font-light text-secondary">{t("summary.price")}</p>
          <p className="mt-1 text-sm font-light text-primary-foreground/85">{t("summary.priceNote")}</p>
        </div>
      </div>
    </section>
  );
};

export default HouseFacts;
