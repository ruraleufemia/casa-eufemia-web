import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import ContactForm from "@/components/ContactForm";
import DirectBooking from "@/components/DirectBooking";
import { Button } from "@/components/ui/button";
import { CENTRO_SLUG } from "@/lib/slugs";
import esLocale from "@/i18n/locales/es.json";
import enLocale from "@/i18n/locales/en.json";
import { localizedPath } from "@/lib/locales";
import { useLocalePath } from "@/hooks/useLocalePath";
import { whatsappLink, WhatsAppIcon } from "@/components/WhatsAppButton";

const SITE_URL = "https://www.casaeufemia.com";
const FOTO = "/fotos/piscina-privada-casa-rural-eufemia.webp";
const FOTO_800 = "/fotos/piscina-privada-casa-rural-eufemia-800.webp";

type Punto = { title: string; text: string };
interface CentroCopy {
  breadcrumb: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  imageAlt: string;
  h1: string;
  lead: string;
  tableTitle: string;
  tableIntro: string;
  tableHeaders: string[];
  tableNote: string;
  rows: { id: string; city: string; km: string; time: string; route: string; short: string }[];
  block2Title: string;
  block2Intro: string;
  block2: Punto[];
  block3Title: string;
  block3Intro: string;
  block3: Punto[];
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
  ctaMessage: string;
  calmTitle: string;
  calm: string;
  faqs: { question: string; answer: string }[];
}

/**
 * Para quien busca un sitio donde quedar: gente de Madrid, Andalucía,
 * Valencia o Extremadura que se junta a medio camino. Textos, distancias y
 * tiempos de Silvia (11/12/2026).
 * No se vende como sitio de fiestas: la casa es para grupos tranquilos.
 */
/**
 * Mapa sencillo, sin servicios externos: la casa en el centro y una línea a
 * cada ciudad con su tiempo en coche. Las posiciones imitan la geografía de
 * forma aproximada (Madrid arriba, Levante a la derecha, Andalucía abajo).
 */
const POSICIONES: Record<string, { x: number; y: number; anchor: "start" | "middle" | "end" }> = {
  madrid: { x: 175, y: 38, anchor: "middle" },
  valencia: { x: 372, y: 112, anchor: "end" },
  alicante: { x: 362, y: 218, anchor: "end" },
  murcia: { x: 285, y: 268, anchor: "middle" },
  jaen: { x: 110, y: 262, anchor: "middle" },
  cordoba: { x: 30, y: 210, anchor: "start" },
  albacete: { x: 318, y: 160, anchor: "middle" },
  toledo: { x: 70, y: 70, anchor: "middle" },
};
const CASA = { x: 200, y: 145 };

const MapaEncuentro = ({ rows, casa }: { rows: CentroCopy["rows"]; casa: string }) => (
  <svg viewBox="0 0 400 300" role="img" aria-label={rows.map((r) => `${r.city}: ${r.time}`).join(". ")} className="h-auto w-full">
    <rect x="0" y="0" width="400" height="300" rx="16" fill="#f4efe3" />
    {rows.map((r) => {
      const p = POSICIONES[r.id];
      if (!p) return null;
      const mx = (p.x + CASA.x) / 2;
      const my = (p.y + CASA.y) / 2;
      return (
        <g key={r.id}>
          <line x1={CASA.x} y1={CASA.y} x2={p.x} y2={p.y} stroke="#2b4a8b" strokeWidth="2" strokeDasharray="5 5" />
          <circle cx={p.x} cy={p.y} r="5" fill="#2b4a8b" />
          <text x={p.x} y={p.y + (p.y < CASA.y ? -12 : 20)} textAnchor={p.anchor} fontSize="15" fontWeight="600" fill="#1f2a44">
            {r.city}
          </text>
          <rect x={mx - 24} y={my - 11} width="48" height="22" rx="11" fill="#ffffff" stroke="#e0b23a" />
          <text x={mx} y={my + 5} textAnchor="middle" fontSize="12" fontWeight="600" fill="#2b4a8b">
            {r.short}
          </text>
        </g>
      );
    })}
    <circle cx={CASA.x} cy={CASA.y} r="11" fill="#e0b23a" stroke="#ffffff" strokeWidth="3" />
    <circle cx="282" cy="22" r="7" fill="#e0b23a" stroke="#ffffff" strokeWidth="2" />
    <text x="294" y="27" fontSize="13" fontWeight="700" fill="#1f2a44">
      {casa}
    </text>
  </svg>
);

const CentroEspana = () => {
  const { t, i18n } = useTranslation();
  const ruta = useLocalePath();
  const isEnglish = i18n.language?.startsWith("en");
  const copy = ((isEnglish ? enLocale : esLocale) as unknown as { centro: CentroCopy }).centro;
  const url = `/${CENTRO_SLUG}`;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: copy.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: t("nav.home"), item: `${SITE_URL}${isEnglish ? "/en" : "/"}` },
      { "@type": "ListItem", position: 2, name: copy.breadcrumb, item: `${SITE_URL}${localizedPath(url, isEnglish ? "en" : "es")}` },
    ],
  };

  return (
    <>
      <SEO title={copy.seoTitle} description={copy.seoDescription} keywords={copy.seoKeywords} url={url} />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <div className="min-h-screen">
        <Navbar />

        <header className="relative">
          <img
            src={FOTO}
            srcSet={`${FOTO_800} 800w, ${FOTO} 1200w`}
            sizes="100vw"
            alt={copy.imageAlt}
            width={1200}
            height={800}
            fetchpriority="high"
            className="h-[52vh] max-h-[560px] w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/10" />
          <div className="absolute inset-x-0 bottom-0">
            <div className="mx-auto max-w-5xl px-4 pb-10 sm:px-6 sm:pb-14 lg:px-8">
              <nav aria-label="breadcrumb" className="mb-3 text-sm text-white/80">
                <Link to={ruta("/")} className="underline-offset-4 hover:underline">{t("nav.home")}</Link>
                <span className="mx-2">›</span>
                <span>{copy.breadcrumb}</span>
              </nav>
              <h1 className="max-w-3xl font-display text-3xl font-light tracking-tight text-white sm:text-4xl lg:text-5xl">
                {copy.h1}
              </h1>
              <p className="mt-4 max-w-2xl text-base font-light leading-relaxed text-white/90 sm:text-lg">{copy.lead}</p>
            </div>
          </div>
        </header>

        <main>
          <section className="py-14 sm:py-20">
            <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
              <h2 className="mb-4 font-display text-2xl font-light text-foreground sm:text-3xl">{copy.tableTitle}</h2>
              <p className="mb-6 font-light leading-relaxed text-muted-foreground">{copy.tableIntro}</p>
              <div className="mb-6 overflow-hidden rounded-2xl border border-border">
                <MapaEncuentro rows={copy.rows} casa="Casa Eufemia" />
              </div>
              <div className="overflow-x-auto rounded-lg border border-border">
                <table className="w-full text-left text-sm">
                  <thead className="bg-primary text-primary-foreground">
                    <tr>
                      {copy.tableHeaders.map((h) => (
                        <th key={h} scope="col" className="px-3 py-3 font-medium">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {copy.rows.map((row) => (
                      <tr key={row.id} className="border-t border-border">
                        <th scope="row" className="px-3 py-3 font-medium text-foreground">{row.city}</th>
                        <td className="whitespace-nowrap px-3 py-3 font-light text-muted-foreground">{row.km}</td>
                        <td className="whitespace-nowrap px-3 py-3 font-medium text-primary">{row.time}</td>
                        <td className="px-3 py-3 font-light text-muted-foreground">{row.route}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-sm font-light text-muted-foreground">{copy.tableNote}</p>

              {[
                { title: copy.block2Title, intro: copy.block2Intro, items: copy.block2 },
                { title: copy.block3Title, intro: copy.block3Intro, items: copy.block3 },
              ].map((bloque) => (
                <div key={bloque.title}>
                  <h2 className="mt-12 mb-4 font-display text-2xl font-light text-foreground sm:text-3xl">{bloque.title}</h2>
                  <p className="mb-5 font-light leading-relaxed text-muted-foreground">{bloque.intro}</p>
                  <ul className="space-y-4">
                    {bloque.items.map((item) => (
                      <li className="flex font-light leading-relaxed text-muted-foreground" key={item.title}>
                        <Check className="mr-3 mt-1 h-4 w-4 shrink-0 text-primary" strokeWidth={2} />
                        <span>
                          <strong className="font-medium text-foreground">{item.title}</strong> {item.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              <div className="mt-12 rounded-2xl border border-secondary/60 bg-secondary/10 p-6 sm:p-8">
                <h2 className="mb-3 font-display text-2xl font-light text-foreground sm:text-3xl">{copy.ctaTitle}</h2>
                <p className="font-light leading-relaxed text-foreground">{copy.ctaText}</p>
                <a
                  href={whatsappLink(copy.ctaMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center justify-center rounded-md bg-[#25D366] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#20BA5A]"
                >
                  <WhatsAppIcon className="mr-2.5 h-5 w-5 shrink-0" />
                  {copy.ctaButton}
                </a>
              </div>

              <h2 className="mt-12 mb-4 font-display text-2xl font-light text-foreground sm:text-3xl">{copy.calmTitle}</h2>
              <p className="font-light leading-relaxed text-muted-foreground">{copy.calm}</p>

              <div className="mt-8">
                <Link to={ruta("/gallery")}>
                  <Button variant="outline" className="font-light">{t("nearby.seeHouse")}</Button>
                </Link>
              </div>

              <h2 className="mt-14 mb-6 font-display text-2xl font-light text-foreground sm:text-3xl">{t("nearby.faqTitle")}</h2>
              <div className="space-y-4">
                {copy.faqs.map((faq) => (
                  <details key={faq.question} className="group rounded-lg border border-border bg-card p-5">
                    <summary className="cursor-pointer list-none font-light text-foreground marker:hidden">{faq.question}</summary>
                    <p className="mt-3 text-sm font-light leading-relaxed text-muted-foreground">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          <DirectBooking />
          <ContactForm />
        </main>

        <Footer />
      </div>
    </>
  );
};

export default CentroEspana;
