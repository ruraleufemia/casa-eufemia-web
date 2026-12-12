import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { SITE_URL } from "@/lib/locales";
import { WhatsAppIcon } from "@/components/WhatsAppButton";
import { cn } from "@/lib/utils";

/**
 * "Mándaselo a tu grupo": abre WhatsApp con un mensaje ya escrito y el enlace
 * de la página en la que se está, para que el visitante lo reenvíe a su
 * grupo de amigos o familia. No va al WhatsApp de Silvia (eso es el botón
 * flotante verde), por eso este va en contorno y no en verde lleno.
 */
const ShareWhatsApp = ({ className = "" }: { className?: string }) => {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const url = `${SITE_URL}${pathname}`;
  const text = `${t("share.message")} ${url}`;

  return (
    <a
      href={`https://wa.me/?text=${encodeURIComponent(text)}`}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("inline-flex items-center justify-center gap-2 rounded-md border border-primary-foreground/40 px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:border-primary-foreground/70 hover:bg-primary-foreground/10", className)}
    >
      <WhatsAppIcon className="h-[18px] w-[18px] shrink-0 text-secondary" />
      {t("share.label")}
    </a>
  );
};

export default ShareWhatsApp;
