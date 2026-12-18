import { Check } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useLocalePath } from "@/hooks/useLocalePath";
import ShareWhatsApp from "@/components/ShareWhatsApp";

type CompareRow = { label: string; portals: string; direct: string };

/**
 * El motivo para reservar conmigo y no por un portal.
 *
 * Aquí está el precio "desde", que filtra curiosos y trae consultas más
 * serias, y la comparativa con los portales. Un solo botón, a la parte de reservar de /pricing:
 * WhatsApp ya está en el botón flotante y no se repite. Debajo, en
 * contorno, "Mándaselo a tu grupo", para que lo reenvíen a sus amigos.
 */
const DirectBooking = ({ showCta = true }: { showCta?: boolean }) => {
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
              <div className="hidden grid-cols-3 bg-primary-foreground/10 text-sm uppercase tracking-wider sm:grid">
                <p className="px-4 py-2.5 font-medium text-primary-foreground">{t("direct.compare.title")}</p>
                <p className="px-4 py-2.5 text-primary-foreground/80">{t("direct.compare.portals")}</p>
                <p className="px-4 py-2.5 font-medium text-secondary">{t("direct.compare.direct")}</p>
              </div>
              {rows.map((row) => (
                <div
                  className="grid gap-1 border-t border-primary-foreground/20 px-4 py-3.5 text-sm font-light first:border-t-0 sm:grid-cols-3 sm:gap-0 sm:p-0 sm:first:border-t"
                  key={row.label}
                >
                  <p className="font-medium text-primary-foreground sm:px-4 sm:py-3">{row.label}</p>
                  <p className="text-primary-foreground/75 sm:px-4 sm:py-3">
                    <span className="mr-1 text-xs uppercase tracking-wider sm:hidden">{t("direct.compare.portals")}:</span>
                    {row.portals}
                  </p>
                  <p className="flex items-start gap-2 text-primary-foreground sm:px-4 sm:py-3">
                    <Check aria-hidden="true" className="mt-0.5 shrink-0 text-secondary" size={16} strokeWidth={2} />
                    <span>
                      <span className="mr-1 text-xs uppercase tracking-wider text-secondary sm:hidden">{t("direct.compare.direct")}:</span>
                      {row.label === rows[2].label ? (
                        <Link className="text-secondary underline underline-offset-4" to={ruta("/experiencias-manchegas")}>
                          {row.direct}
                        </Link>
                      ) : (
                        row.direct
                      )}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          {showCta && (
            <div className="flex flex-col gap-3 lg:items-stretch">
              <Link
                className="inline-flex items-center justify-center rounded-md bg-secondary px-8 py-4 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/85"
                to={`${ruta("/pricing")}#disponibilidad`}
              >
                {t("direct.cta")}
              </Link>
              <ShareWhatsApp />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default DirectBooking;
