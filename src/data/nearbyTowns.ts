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
  /** Texto alternativo en inglés, si la página lo tiene. */
  imageAltEn?: string;
  /** Versión pequeña de la foto (800 px), para móviles. */
  imageSmall?: string;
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
    minutes: "10-15",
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
  {
    slug: "casa-rural-cerca-de-lagunas-de-ruidera",
    slugEn: "rural-house-near-lagunas-de-ruidera",
    key: "ruidera",
    image: "/fotos/lagunas-de-ruidera-mirador-casa-rural-eufemia.webp",
    imageSmall: "/fotos/lagunas-de-ruidera-mirador-casa-rural-eufemia-800.webp",
    imageAlt: "Mirador sobre las Lagunas de Ruidera, a 50 minutos de Casa Rural Eufemia",
    imageAltEn: "Viewpoint over the Lagunas de Ruidera, 50 minutes from Casa Rural Eufemia",
    guideSlug: "lagunas-de-ruidera",
    minutes: "50",
  },
];

export const findNearbyTown = (slug: string) =>
  nearbyTowns.find((town) => town.slug === slug);
