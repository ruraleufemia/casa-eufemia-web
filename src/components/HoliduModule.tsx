import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { HOLIDU_URL } from "@/components/WhatsAppButton";

/** El mismo módulo del botón «Ver fechas y precio», sin `standalone`, para verlo dentro de la web. */
const EMBED_URL = HOLIDU_URL.split("?")[0];
const EMBED_ORIGIN = new URL(EMBED_URL).origin;

/** Motor de reservas de Holidu incrustado (código de «Insertar el módulo completo»). */
const HoliduModule = () => {
  const { t } = useTranslation();
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(600);

  useEffect(() => {
    // El módulo avisa de su altura para que no salga una barra de desplazamiento dentro.
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== EMBED_ORIGIN || event.source !== frame.current?.contentWindow) return;
      if (event.data?.type === "resize" && Number(event.data.height) > 0) {
        setHeight(Number(event.data.height));
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <section className="px-4 pb-14" aria-label={t("book.onlineTitle")}>
      <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-border bg-white">
        <iframe
          ref={frame}
          src={EMBED_URL}
          title={t("book.onlineTitle")}
          className="block w-full border-0"
          style={{ height }}
        />
      </div>
    </section>
  );
};

export default HoliduModule;
