import { Check } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useLocalePath } from "@/hooks/useLocalePath";
import { WhatsAppIcon, whatsappLink } from "@/components/WhatsAppButton";

type CompareRow = { label: string; portals: string; direct: string };

/**
 * El motivo para reservar conmigo y no por un portal.
 *
 * Aquí está el precio "desde", que filtra curiosos y trae consultas más
 * serias, y las tres ventajas de la reserva directa. El botón lleva a las fechas libres: para
 * WhatsApp ya está el botón flotante.
 */
const DirectBooking = () => {
  const { t } = useTranslation();
  const ruta = useLocalePath();
  const rows = t("direct.compare.rows", { returnObjects: true }) as CompareRow[];

  return (
    <section className="bg-primary text-primary-foreground border-t border-primary-foreground/15" aria-labelledby="reserva-directa">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16">
          <div>
            <p
              className="text-sm uppercase tracking-[0.2em] text-secondary"
              id="reserva-directa"
            >
              {t("direct.eyebrow")}
            </p>
            <p className="mt-3 font-display text-2xl font-light text-primary-foreground sm:text-3xl">
              {t("direct.priceFrom")}{" "}
              <span className="text-base font-light text-primary-foreground/85 sm:text-lg">
                {t("direct.priceUnit")}
              </span>
            </p>
            <div className="mt-7 max-w-3xl overflow-hidden rounded-lg border border-primary-foreground/25">
              <div className="grid grid-cols-[1fr_1fr_1fr] bg-primary-foreground/10 text-xs uppercase tracking-wider sm:text-sm">
                <p className="px-3 py-2.5 font-medium text-primary-foreground sm:px-4">{t("direct.compare.title")}</p>
                <p className="px-3 py-2.5 text-primary-foreground/80 sm:px-4">{t("direct.compare.portals")}</p>
                <p className="px-3 py-2.5 font-medium text-secondary sm:px-4">{t("direct.compare.direct")}</p>
              </div>
              {rows.map((row) => (
                <div
                  className="grid grid-cols-[1fr_1fr_1fr] border-t border-primary-foreground/20 text-sm font-light"
                  key={row.label}
                >
                  <p className="px-3 py-3 font-medium text-primary-foreground sm:px-4">{row.label}</p>
                  <p className="px-3 py-3 text-primary-foreground/80 sm:px-4">{row.portals}</p>
                  <p className="flex items-start gap-2 px-3 py-3 text-primary-foreground sm:px-4">
                    <Check aria-hidden="true" className="mt-0.5 shrink-0 text-secondary" size={16} strokeWidth={2} />
                    {row.label === rows[2].label ? (
                      <Link className="text-secondary underline underline-offset-4" to={ruta("/experiencias-manchegas")}>
                        {row.direct}
                      </Link>
                    ) : (
                      row.direct
                    )}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-5 max-w-[60ch] text-sm font-light leading-relaxed text-primary-foreground/80">
              {t("direct.note")}
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:items-stretch">
            <Link
              className="inline-flex items-center justify-center rounded-md bg-secondary px-8 py-4 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/85"
              to={ruta("/pricing")}
            >
              {t("direct.cta")}
            </Link>
            <a
              className="inline-flex items-center justify-center gap-2 rounded-md border border-primary-foreground/40 px-6 py-3.5 text-center text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-foreground/10"
              href={whatsappLink(t("direct.whatsappMessage"))}
              rel="noopener noreferrer"
              target="_blank"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              {t("direct.ctaSilvia")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DirectBooking;
