/** Páginas de cercanía: una por pueblo, pensadas para las búsquedas locales. */
export interface NearbyTown {
  /** Dirección de la página en español, sin barra final. */
  slug: string;
  /** Dirección en inglés, sin el prefijo /en ni barra final. */
  slugEn: string;
  /** Prefijo de las claves de traducción en los archivos de idioma. */
  key: string;
  image: string;
  imageAlt: string;
  /** Guía del blog relacionada, para enlazar entre ellas. */
  guideSlug: string;
  minutes: string;
}

export const nearbyTowns: NearbyTown[] = [
  {
    slug: "casa-rural-cerca-de-campo-de-criptana",
    slugEn: "rural-house-near-campo-de-criptana",
    key: "campoDeCriptana",
    image: "/fotos/molinos-campo-de-criptana.webp",
    imageAlt: "Molinos de viento de Campo de Criptana al atardecer",
    guideSlug: "campo-de-criptana-molinos-de-viento",
    minutes: "10",
  },
  {
    slug: "casa-rural-cerca-de-tomelloso",
    slugEn: "rural-house-near-tomelloso",
    key: "tomelloso",
    image: "/fotos/cueva-tinajas-tomelloso.webp",
    imageAlt: "Bodega Virgen de las Viñas en Tomelloso",
    guideSlug: "cooperativa-virgen-de-las-vinas",
    minutes: "15-20",
  },
  {
    slug: "casa-rural-cerca-de-socuellamos",
    slugEn: "rural-house-near-socuellamos",
    key: "socuellamos",
    image: "/fotos/piscina-privada-casa-rural-eufemia.webp",
    imageAlt: "Piscina privada de agua salina de Casa Rural Eufemia, a 25 km de Socuéllamos",
    guideSlug: "cooperativa-virgen-de-las-vinas",
    minutes: "25 km",
  },
];

export const findNearbyTown = (slug: string) =>
  nearbyTowns.find((town) => town.slug === slug);
