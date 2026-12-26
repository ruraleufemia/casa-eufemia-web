import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useLocalePath } from "@/hooks/useLocalePath";

const PLANES = [
  { foto: "/fotos/piscina-privada-casa-rural-eufemia-800.webp", ruta: "/escapada-rural-desde-madrid" },
  { foto: "/cena-noche-piscina-casa-rural-eufemia-800.webp", ruta: "/casa-rural-centro-de-espana" },
  { foto: "/maya-cesped-casa-rural-perros.webp", ruta: "/casa-rural-que-admite-perros" },
];

/** «¿Qué plan tienes?»: cada visitante entra por lo suyo. */
const PlansCards = () => {
  const { t } = useTranslation();
  const ruta = useLocalePath();
  const planes = t("plans3.items", { returnObjects: true }) as { title: string; text: string }[];

  return (
    <section className="px-4 py-16" aria-labelledby="que-plan">
      <div className="mx-auto max-w-5xl text-center">
        <h2 id="que-plan" className="font-display text-3xl font-light text-foreground">{t("plans3.title")}</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {planes.map((plan, i) => (
            <Link key={plan.title} to={ruta(PLANES[i].ruta)} className="group overflow-hidden rounded-2xl border border-border bg-card text-left shadow-sm">
              <img src={PLANES[i].foto} alt={plan.title} loading="lazy" width={800} height={450} className="aspect-[16/9] w-full object-cover" />
              <div className="p-5">
                <h3 className="font-display text-xl text-foreground group-hover:text-primary">{plan.title}</h3>
                <p className="mt-1 text-sm font-light leading-relaxed text-muted-foreground">{plan.text}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlansCards;
