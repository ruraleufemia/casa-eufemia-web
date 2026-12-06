import { Check } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useLocalePath } from "@/hooks/useLocalePath";

const VENTAJAS = ["flexible", "pets", "experience"] as const;

/**
 * El motivo para reservar conmigo y no por un portal.
 *
 * Aquí está el precio "desde", que filtra curiosos y trae consultas más
 * serias, y las tres ventajas de la reserva directa. El botón lleva a las fechas libres: para
 * WhatsApp ya está el botón flotante.
 */
const DirectBooking = ({ showCta = true }: { showCta?: boolean }) => {
  const { t } = useTranslation();
  const ruta = useLocalePath();

  return (
    <section className="bg-primary text-primary-foreground border-t border-primary-foreground/15" aria-labelledby="reserva-directa">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14 lg:px-12">
        <div className={showCta ? "grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16" : "grid gap-8"}>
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
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-3 sm:gap-x-6">
              {VENTAJAS.map((ventaja) => (
                <li className="flex items-start gap-2.5 text-sm font-light text-primary-foreground" key={ventaja}>
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-secondary"
                    size={17}
                    strokeWidth={1.75}
                  />
                  {/* La experiencia lleva a su página: prometerla sin poder
                      comprobarla no convence a nadie, y de paso es el enlace
                      interno que más veces sale en la web. */}
                  {ventaja === "experience" ? (
                    <Link
                      className="text-secondary underline underline-offset-4"
                      to={ruta("/experiencias-manchegas")}
                    >
                      {t("direct.perks.experience")}
                    </Link>
                  ) : (
                    t(`direct.perks.${ventaja}`)
                  )}
                </li>
              ))}
            </ul>
            <p className="mt-5 max-w-[60ch] text-sm font-light leading-relaxed text-primary-foreground/80">
              {t("direct.note")}
            </p>
          </div>

          {showCta && (
          <Link
            className="inline-flex items-center justify-center rounded-md bg-secondary px-8 py-4 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/85"
            to={`${ruta("/pricing")}#disponibilidad`}
          >
            {t("direct.cta")}
          </Link>
          )}
        </div>
      </div>
    </section>
  );
};

export default DirectBooking;
