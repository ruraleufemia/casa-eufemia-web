import { BedDouble, Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { useTranslation } from "react-i18next";
import { usePageSeo } from "@/hooks/usePageSeo";
import ReserveOptions from "@/components/ReserveOptions";
import HoliduModule from "@/components/HoliduModule";
import RatesSection from "@/components/RatesSection";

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
        <section className="pt-32 pb-0 px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-light mb-6 text-foreground">
              {t('pricing.title')}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground font-light max-w-2xl mx-auto mb-8">
              {t('summary.price')}. {t('summary.priceNote')}
            </p>
          </div>
        </section>

        <div id="disponibilidad" className="scroll-mt-24"><ReserveOptions /></div>
        <HoliduModule />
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
        <section className="px-4 pb-14" aria-labelledby="camas-title">
          <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
            <h2 id="camas-title" className="mb-4 font-display text-2xl font-light text-foreground sm:text-3xl">{t('pricing.beds.title')}</h2>
            <ul className="space-y-2">
              {(t('pricing.beds.items', { returnObjects: true }) as string[]).map((item) => (
                <li key={item} className="flex font-light leading-relaxed text-foreground">
                  <BedDouble className="mr-3 mt-1 h-4 w-4 shrink-0 text-primary" strokeWidth={2} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm font-light leading-relaxed text-muted-foreground">{t('pricing.beds.note')}</p>
          </div>
        </section>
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
