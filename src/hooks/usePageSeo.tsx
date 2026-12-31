import { useTranslation } from "react-i18next";

export type SeoPage = "home" | "gallery" | "blog" | "pricing";
export type SeoField = "title" | "description" | "keywords";

type SeoValues = Record<SeoField, string>;
type SeoDefaults = Record<SeoPage, SeoValues>;

const SEO_DEFAULTS: Record<"es" | "en", SeoDefaults> = {
  es: {
    home: {
      title: "Casa rural para 6 u 8 con piscina y horno de leña",
      description: "Escapada rural en Ciudad Real para 6 u 8: piscina privada de agua salina, barbacoa y horno tradicional bajo petición, a dos horas de Madrid. En Arenales de San Gregorio, cerca de Tomelloso y Campo de Criptana.",
      keywords: "casa rural eufemia, casa rural con horno de leña cerca de Madrid, casa rural cerca de Madrid con piscina, escapada rural desde Madrid, casa rural a dos horas de Madrid, casa rural cerca de Campo de Criptana, casa rural cerca de Tomelloso, casa rural en Ciudad Real, casa rural en Arenales de San Gregorio, casa rural para 6 personas, casa rural para 8 personas, casa rural con piscina privada en Ciudad Real, casa rural pet friendly, casa rural con dos baños, casa rural con baño exterior, alojamiento rural en La Mancha, casa rural en La Mancha, casa rural para familias, casa rural para grupos, casa rural con jardín y barbacoa",
    },
    gallery: {
      title: "Fotos de casa rural con piscina privada en Ciudad Real",
      description: "Fotos de Casa Rural Eufemia: piscina privada de agua salina, patio con barbacoa, jardín, salón y dormitorios para 6 u 8 personas. Mira la casa antes de reservar.",
      keywords: "galería casa rural eufemia, fotos casa rural Ciudad Real, piscina privada casa rural, jardín y barbacoa, casa rural con dos baños, casa rural pet friendly",
    },
    blog: {
      title: "Qué ver y hacer cerca de Arenales de San Gregorio",
      description: "Descubre experiencias gastronómicas y culturales cerca de Casa Rural Eufemia. Guía de turismo, rutas, restaurantes y actividades en Ciudad Real.",
      keywords: "turismo Ciudad Real, experiencias rurales, gastronomía La Mancha, que hacer en Ciudad Real, rutas turísticas, actividades rurales España",
    },
    pricing: {
      title: "Precio casa rural para 6 u 8 con piscina: fechas libres y reserva directa",
      description: "Casa entera para 6 u 8 con piscina privada de agua salina y barbacoa: elige fechas y mira el precio al momento. Reserva directa con Silvia, sin comisiones de portales.",
      keywords: "precios Casa Rural Eufemia, tarifas casa rural, alojamiento Ciudad Real, casa rural pet friendly, casa rural con dos baños, reservar casa rural",
    },
  },
  en: {
    home: {
      title: "Private pool holiday home in La Mancha",
      description: "Whole holiday home for 6 or 8 with a private saltwater pool, barbecue and wood-fired oven on request near Tomelloso and Campo de Criptana, just over two hours from Madrid.",
      keywords: "Casa Rural Eufemia, holiday home near Madrid with pool, country house two hours from Madrid, country house near Campo de Criptana, country house near Tomelloso, rural house Ciudad Real, rural house Arenales de San Gregorio, rural house for 6 people, rural house for 8 people, private pool rural house Ciudad Real, pet friendly rural house, rural house two bathrooms",
    },
    gallery: {
      title: "Photos of a rural house with private pool in Ciudad Real",
      description: "Photos of Casa Rural Eufemia: private saltwater pool, patio with barbecue, garden, living room and bedrooms for 6 or 8 guests. See the house before you book.",
      keywords: "Casa Rural Eufemia gallery, rural house photos Ciudad Real, private pool rural house, garden and barbecue, pet friendly rural house, rural house two bathrooms",
    },
    blog: {
      title: "What to see and do near Arenales de San Gregorio",
      description: "Discover the best gastronomic and cultural experiences near Casa Rural Eufemia. Local tourism guide, routes, restaurants and activities in Ciudad Real.",
      keywords: "tourism Ciudad Real, rural experiences, La Mancha gastronomy, what to do in Ciudad Real, tourist routes, rural activities Spain",
    },
    pricing: {
      title: "Price: whole house for 6 or 8 with pool, free dates and direct booking",
      description: "Whole house for 6 or 8 with a private saltwater pool and barbecue: pick your dates and see the price straight away. Book direct with Silvia, no portal commission.",
      keywords: "Casa Rural Eufemia rates, rural house prices, Ciudad Real accommodation, pet friendly rural house, rural house two bathrooms, book rural house",
    },
  },
};

const LEGACY_SEO_DEFAULTS: Record<"es" | "en", SeoDefaults> = {
  es: {
    home: {
      title: "Casa rural en Arenales de San Gregorio | Casa Eufemia",
      description: "Casa rural con piscina privada de agua salina en Ciudad Real para 6 u 8 personas, en Arenales de San Gregorio, cerca de Tomelloso, con jardín y barbacoa.",
      keywords: "casa rural en Ciudad Real, casa rural en Arenales de San Gregorio, casa rural cerca de Tomelloso, casa rural para 6 personas, casa rural para 8 personas, casa rural con piscina privada en Ciudad Real, alojamiento rural en La Mancha, casa rural en La Mancha, casa rural para familias, casa rural para grupos, casa rural con jardín y barbacoa",
    },
    gallery: {
      title: "Galería de Casa Eufemia | Casa rural en Arenales de San Gregorio",
      description: "Fotos de Casa Eufemia: casa rural en Arenales de San Gregorio con piscina privada de agua salina, jardín, barbacoa y dormitorios para 6 u 8 personas.",
      keywords: "galería casa rural Arenales de San Gregorio, fotos casa rural Ciudad Real, piscina privada casa rural, jardín y barbacoa, casa rural para 6 personas, casa rural para 8 personas",
    },
    blog: {
      title: "Experiencias Locales - Blog de Casa Eufemia",
      description: "Descubre las mejores experiencias gastronómicas y culturales cerca de Casa Eufemia. Guía de turismo local, rutas, restaurantes y actividades en Ciudad Real.",
      keywords: "turismo Ciudad Real, experiencias rurales, gastronomía La Mancha, que hacer en Ciudad Real, rutas turísticas, actividades rurales España",
    },
    pricing: {
      title: "Precios y Disponibilidad - Casa Eufemia",
      description: "Consulta precio y disponibilidad de Casa Eufemia por WhatsApp. Mejores condiciones en reservas directas.",
      keywords: "precios casa rural, tarifas alquiler, alojamiento Ciudad Real, casa rural económica, reservar casa rural",
    },
  },
  en: {
    home: {
      title: "Rural house in Arenales de San Gregorio | Casa Eufemia",
      description: "Rural house with a private saltwater pool in Ciudad Real for 6 or 8 people, in Arenales de San Gregorio, near Tomelloso, with a garden and barbecue.",
      keywords: "rural house Ciudad Real, rural house Arenales de San Gregorio, rural house near Tomelloso, rural house for 6 people, rural house for 8 people, private pool rural house Ciudad Real",
    },
    gallery: {
      title: "Casa Eufemia gallery | Rural house in Arenales de San Gregorio",
      description: "Photos of Casa Eufemia: a rural house in Arenales de San Gregorio with a private saltwater pool, garden, barbecue and bedrooms for 6 or 8 people.",
      keywords: "rural house gallery Arenales de San Gregorio, rural house photos Ciudad Real, private pool rural house, garden and barbecue",
    },
    blog: {
      title: "Local Experiences - Casa Eufemia Blog",
      description: "Discover the best gastronomic and cultural experiences near Casa Eufemia. Local tourism guide, routes, restaurants and activities in Ciudad Real.",
      keywords: "tourism Ciudad Real, rural experiences, La Mancha gastronomy, what to do in Ciudad Real, tourist routes, rural activities Spain",
    },
    pricing: {
      title: "Rates and Availability - Casa Eufemia",
      description: "Check price and availability of Casa Eufemia via WhatsApp. Better conditions for direct bookings.",
      keywords: "rural house rates, rental prices, Ciudad Real accommodation, book rural house",
    },
  },
};

const getLanguage = (language?: string) => (language?.startsWith("en") ? "en" : "es");

export const getSeoDefault = (language: string | undefined, page: SeoPage, field: SeoField) =>
  SEO_DEFAULTS[getLanguage(language)][page][field];

export const usePageSeo = (page: SeoPage) => {
  const { t, i18n } = useTranslation();
  const language = getLanguage(i18n.language);
  const getValue = (field: SeoField) => {
    const value = t(`seo.${page}.${field}`);
    return value === LEGACY_SEO_DEFAULTS[language][page][field]
      ? SEO_DEFAULTS[language][page][field]
      : value;
  };

  return {
    title: getValue("title"),
    description: getValue("description"),
    keywords: getValue("keywords"),
  };
};
