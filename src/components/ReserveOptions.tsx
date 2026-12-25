import { useTranslation } from "react-i18next";
import { HOLIDU_URL, PHONE, WhatsAppIcon, whatsappLink } from "@/components/WhatsAppButton";

/**
 * Las dos formas de reservar, siempre iguales en toda la web:
 * online (motor de Holidu) o con Silvia (WhatsApp, pago por Bizum o transferencia).
 * El ancla #reservar es a la que llevan los botones «Reservar» de la portada.
 * Las condiciones de pago no se publican hasta que Silvia las apruebe.
 */
const ReserveOptions = () => {
  const { t } = useTranslation();
  const boton = "mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium transition-colors";

  return (
    <section id="reservar" className="scroll-mt-24 px-4 py-14" aria-labelledby="reservar-opciones">
      <div className="mx-auto max-w-4xl text-center">
        <h2 id="reservar-opciones" className="font-display text-3xl font-light text-foreground">
          {t("book.title")}
        </h2>
        <p className="mt-3 font-light text-muted-foreground">{t("book.subtitle")}</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm">
            <h3 className="font-display text-xl text-foreground">{t("book.onlineTitle")}</h3>
            <p className="mt-2 flex-1 text-sm font-light leading-relaxed text-muted-foreground">{t("book.onlineText")}</p>
            <a className={`${boton} bg-secondary text-secondary-foreground hover:bg-secondary/90`} href={HOLIDU_URL} target="_blank" rel="noopener noreferrer">
              {t("book.onlineCta")}
            </a>
          </div>
          <div className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm">
            <h3 className="font-display text-xl text-foreground">{t("book.directTitle")}</h3>
            <p className="mt-2 flex-1 text-sm font-light leading-relaxed text-muted-foreground">{t("book.directText")}</p>
            <a className={`${boton} bg-[#25D366] text-white hover:bg-[#20BA5A]`} href={whatsappLink(t("pricing.exactMessage"))} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="h-5 w-5" />
              {t("book.directCta")}
            </a>
          </div>
        </div>
        <a className="mt-5 inline-block text-sm text-primary underline underline-offset-4" href={`tel:${PHONE}`}>
          {t("pricing.exactCall")}
        </a>
      </div>
    </section>
  );
};

export default ReserveOptions;
