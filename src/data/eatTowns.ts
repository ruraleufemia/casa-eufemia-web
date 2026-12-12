import esLocale from "@/i18n/locales/es.json";

/**
 * Páginas «Dónde comer en…», una por pueblo cercano.
 * `key` es la sección de textos en es.json / en.json. Una página solo existe
 * si su sección está en es.json, así que se puede preparar un pueblo sin
 * publicarlo hasta tener las recomendaciones de Silvia.
 */
export interface EatTown {
  key: string;
  slug: string;
  slugEn: string;
  /** Página «Casa rural cerca de…» del mismo pueblo, si la hay. */
  nearbySlug?: string;
}

const allEatTowns: EatTown[] = [
  { key: "comerArenales", slug: "donde-comer-en-arenales-de-san-gregorio", slugEn: "where-to-eat-in-arenales-de-san-gregorio" },
  { key: "comer", slug: "donde-comer-en-tomelloso", slugEn: "where-to-eat-in-tomelloso", nearbySlug: "casa-rural-cerca-de-tomelloso" },
  { key: "comerSocuellamos", slug: "donde-comer-en-socuellamos", slugEn: "where-to-eat-in-socuellamos", nearbySlug: "casa-rural-cerca-de-socuellamos" },
  { key: "comerCriptana", slug: "donde-comer-en-campo-de-criptana", slugEn: "where-to-eat-in-campo-de-criptana", nearbySlug: "casa-rural-cerca-de-campo-de-criptana" },
];

export const eatTowns: EatTown[] = allEatTowns.filter(
  (town) => town.key in (esLocale as Record<string, unknown>),
);

export const findEatTownBySlug = (slug: string) => eatTowns.find((town) => town.slug === slug);
