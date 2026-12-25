import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useLocalePath } from "@/hooks/useLocalePath";

const FOTOS = ["horno-lena-encendido", "juegos-de-mesa-familia-casa-rural", "molino-atardecer-campo-de-criptana"];

/** Portada de invierno: qué se hace en la casa cuando no hay piscina. Sin prometer chimenea ni servicios. */
const WinterSection = () => {
  const { t } = useTranslation();
  const ruta = useLocalePath();
  const items = t("winter.items", { returnObjects: true }) as { title: string; text: string }[];

  return (
    <section className="px-4 py-16" aria-labelledby="invierno">
      <div className="mx-auto max-w-5xl text-center">
        <h2 id="invierno" className="font-display text-3xl font-light text-foreground">{t("winter.title")}</h2>
        <p className="mx-auto mt-3 max-w-2xl font-light leading-relaxed text-muted-foreground">{t("winter.lead")}</p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {items.map((item, i) => (
            <div key={item.title} className="overflow-hidden rounded-2xl border border-border bg-card text-left shadow-sm">
              <img src={`/fotos/${FOTOS[i]}-800.webp`} alt={item.title} loading="lazy" width={800} height={533} className="aspect-[3/2] w-full object-cover" />
              <div className="p-5">
                <h3 className="font-display text-lg text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm font-light leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
        <Link to={`${ruta("/pricing")}#reservar`} className="mt-8 inline-flex rounded-md bg-secondary px-8 py-4 text-sm font-medium text-secondary-foreground hover:bg-secondary/90">
          {t("hero.ctaAvailability")}
        </Link>
      </div>
    </section>
  );
};

export default WinterSection;
