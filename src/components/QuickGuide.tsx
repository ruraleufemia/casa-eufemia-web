import { Link } from "react-router-dom";
import { BedDouble, Utensils, Compass, MapPin } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useLocalePath } from "@/hooks/useLocalePath";

/** Respuestas rápidas justo bajo la portada: la casa, hacer, comer y llegar. */
const QuickGuide = () => {
  const { t } = useTranslation();
  const ruta = useLocalePath();
  const items = [
    { key: "house", to: ruta("/gallery"), icon: BedDouble },
    { key: "todo", to: `${ruta("/planes-a-medida")}#que-hacer`, icon: Compass },
    { key: "eat", to: `${ruta("/planes-a-medida")}#donde-comer`, icon: Utensils },
    { key: "arrive", to: ruta("/casa-rural-centro-de-espana"), icon: MapPin },
  ];

  return (
    <section aria-labelledby="guia-rapida" className="bg-background px-5 py-10 sm:px-8">
      <h2 id="guia-rapida" className="mb-6 text-center font-display text-2xl font-light text-foreground sm:text-3xl">
        {t("quick.title")}
      </h2>
      <ul className="mx-auto grid max-w-5xl grid-cols-2 gap-3 lg:grid-cols-4">
        {items.map(({ key, to, icon: Icon }) => (
          <li key={key}>
            <Link to={to} className="flex h-full flex-col items-center gap-2 rounded-xl border border-border bg-card p-4 text-center transition-colors hover:border-primary">
              <Icon className="h-7 w-7 text-primary" strokeWidth={1.5} />
              <span className="font-medium text-foreground">{t(`quick.${key}.title`)}</span>
              <span className="text-sm font-light leading-snug text-muted-foreground">{t(`quick.${key}.text`)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default QuickGuide;
