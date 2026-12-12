export interface BlogPost {
  id: number;
  slug: string;
  titleKey: string;
  excerptKey: string;
  contentKey: string;
  image?: string;
  images?: string[];
  /** Fechas en formato AAAA-MM-DD, para Google y para el pie de la entrada. */
  published: string;
  updated: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: 4,
    slug: "cooperativa-virgen-de-las-vinas",
    published: "2026-11-28",
    updated: "2026-12-11",
    titleKey: "posts.cooperativaVinas.title",
    excerptKey: "posts.cooperativaVinas.excerpt",
    contentKey: "posts.cooperativaVinas.content",
    image: "/fotos/cueva-tinajas-tomelloso.webp",
    images: ["/fotos/tinajas-pintadas-tomelloso.webp", "/fotos/bombo-tomelloso.webp"]
  },
  {
    id: 1,
    slug: "campo-de-criptana-molinos-de-viento",
    published: "2026-11-28",
    updated: "2026-12-11",
    titleKey: "posts.campoCriptana.title",
    excerptKey: "posts.campoCriptana.excerpt",
    contentKey: "posts.campoCriptana.content",
    image: "/fotos/molinos-campo-de-criptana.webp",
    images: ["/fotos/molino-atardecer-campo-de-criptana.webp", "/fotos/mural-quijote-campo-de-criptana.webp"]
  },
  {
    id: 2,
    slug: "casa-de-medrano-argamasilla-de-alba",
    published: "2026-11-28",
    updated: "2026-12-11",
    titleKey: "posts.casaMedrano.title",
    excerptKey: "posts.casaMedrano.excerpt",
    contentKey: "posts.casaMedrano.content",
    image: "/fotos/cueva-de-medrano.webp"
  },
  {
    id: 3,
    slug: "lagunas-de-ruidera",
    published: "2026-11-28",
    updated: "2026-12-11",
    titleKey: "posts.lagunasRuidera.title",
    excerptKey: "posts.lagunasRuidera.excerpt",
    contentKey: "posts.lagunasRuidera.content",
    image: "/fotos/lagunas-de-ruidera.webp",
    images: ["/fotos/lagunas-de-ruidera-entre-ramas.webp", "/fotos/castillo-de-penarroya.webp"]
  }
];
