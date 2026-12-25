import { Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { useTranslation } from "react-i18next";
import { usePageSeo } from "@/hooks/usePageSeo";
import { HOLIDU_URL, PHONE, WhatsAppIcon, whatsappLink } from "@/components/WhatsAppButton";
import RatesSection from "@/components/RatesSection";
import DirectBooking from "@/components/DirectBooking";

const Pricing = () => {
  const { t } = useTranslation();
  const seo = usePageSeo("pricing");

  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        url="/pricing"
        keywords={seo.keywords}
      />
      <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
        <Navbar />

        {/* Hero + CTA Section */}
        <section className="pt-32 pb-14 px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-light mb-6 text-foreground">
              {t('pricing.title')}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground font-light max-w-2xl mx-auto mb-8">
              {t('pricing.subtitle')}
            </p>
            <ul className="mx-auto mb-8 max-w-2xl space-y-3 text-left">
              {(t('pricing.perks', { returnObjects: true }) as string[]).map((perk) => (
                <li key={perk} className="flex font-light leading-relaxed text-foreground">
                  <Check className="mr-3 mt-1 h-4 w-4 shrink-0 text-primary" strokeWidth={2} aria-hidden="true" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>

            <a
              href="#disponibilidad"
              className="inline-flex items-center justify-center rounded-md bg-secondary px-8 py-4 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/90"
            >
              {t('pricing.ctaDates')}
            </a>
          </div>
        </section>

        {/* Dos caminos para reservar: WhatsApp o el motor de Holidu. El ancla
            #disponibilidad se mantiene porque muchos botones de la web llevan aquí. */}
        <section id="disponibilidad" className="scroll-mt-24 px-4 pb-14" aria-labelledby="reservar-title">
          <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-card p-8 text-center shadow-sm md:p-10">
            <h2 id="reservar-title" className="font-display text-2xl font-light text-foreground sm:text-3xl">
              {t('pricing.exactTitle')}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl font-light leading-relaxed text-muted-foreground">
              {t('pricing.exactText')}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#20BA5A]"
                href={whatsappLink(t('pricing.exactMessage'))}
                rel="noopener noreferrer"
                target="_blank"
              >
                <WhatsAppIcon className="h-5 w-5" />
                {t('pricing.exactCta')}
              </a>
              <a
                className="inline-flex items-center justify-center rounded-full bg-secondary px-6 py-3.5 text-sm font-medium text-secondary-foreground shadow-sm transition-colors hover:bg-secondary/90"
                href={HOLIDU_URL}
                rel="noopener noreferrer"
                target="_blank"
              >
                {t('pricing.onlineCta')}
              </a>
              <a
                className="inline-flex items-center justify-center rounded-full border border-border px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                href={`tel:${PHONE}`}
              >
                {t('pricing.exactCall')}
              </a>
            </div>
            <p className="mx-auto mt-5 max-w-2xl text-sm font-light leading-relaxed text-muted-foreground">
              {t('pricing.exactDirect')}
            </p>
          </div>
        </section>
        <section className="px-4 pb-14">
          <div className="mx-auto max-w-3xl rounded-2xl border border-primary/25 bg-card p-6 shadow-sm sm:p-8">
            <h2 className="mb-4 font-display text-2xl font-light text-foreground sm:text-3xl">{t('pricing.included.title')}</h2>
            <ul className="space-y-2">
              {(t('pricing.included.items', { returnObjects: true }) as string[]).map((item) => (
                <li key={item} className="flex font-light leading-relaxed text-foreground">
                  <Check className="mr-3 mt-1 h-4 w-4 shrink-0 text-primary" strokeWidth={2} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm font-light leading-relaxed text-muted-foreground">
              <strong className="font-medium text-foreground">{t('pricing.included.extraTitle')}:</strong> {t('pricing.included.extra')}
            </p>
          </div>
        </section>
        <DirectBooking showCta={false} />
        <RatesSection />
        {/* Location Section */}
        <section className="pb-20 px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-display font-light mb-4 text-foreground">
                {t('pricing.locationTitle')}
              </h2>
              <p className="text-muted-foreground font-light">
                {t('pricing.address')}
              </p>
            </div>
            
            <div className="rounded-lg overflow-hidden shadow-lg">
              <iframe
                src="https://maps.google.com/maps?q=Calle+Juan+José+Jiménez+4,+13619+Arenales+de+San+Gregorio,+Ciudad+Real,+España&output=embed"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={t('pricing.locationTitle')}
              />
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default Pricing;
