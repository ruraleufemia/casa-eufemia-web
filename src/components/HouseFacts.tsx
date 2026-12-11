import { useTranslation } from "react-i18next";

/**
 * Franja de datos justo debajo de la portada.
 *
 * Completa el titular sin repetirlo: capacidad, piscina y barbacoa ya están
 * en el H1, así que aquí van los datos prácticos.
 */
const DATOS = ["bedrooms", "bathrooms", "surface", "stepFree", "heating", "parking", "pets"] as const;

const HouseFacts = () => {
  const { t } = useTranslation();

  return (
    <section aria-label={t("facts.heading")} className="border-t border-primary-foreground/15 bg-primary">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-6 px-5 py-8 sm:grid-cols-4 sm:px-8 lg:grid-cols-7 lg:px-12">
        {DATOS.map((dato) => (
          <li key={dato} className="text-center sm:text-left">
            <p className="font-display text-xl font-light leading-tight text-secondary sm:text-2xl lg:text-xl 2xl:text-2xl">
              {t(`facts.${dato}.value`)}
            </p>
            <p className="mt-1 text-sm font-light leading-snug text-primary-foreground/85">
              {t(`facts.${dato}.label`)}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default HouseFacts;
