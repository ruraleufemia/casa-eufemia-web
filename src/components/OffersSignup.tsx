import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Mail } from "lucide-react";

const COPY = {
  es: {
    title: "¿Te aviso de ofertas y fechas libres?",
    text: "Déjame tu email y te escribo cuando haya ofertas o fechas libres de invierno. Pocas veces al año, y te puedes borrar cuando quieras.",
    placeholder: "Tu email",
    consentA: "Acepto recibir ofertas de Casa Rural Eufemia y la ",
    consentLink: "política de privacidad",
    button: "Avisadme",
    sending: "Enviando…",
    ok: "¡Hecho! Ya estás apuntado. Gracias.",
    errEmail: "Revisa el email, parece que falta algo.",
    errConsent: "Para apuntarte tienes que aceptar la casilla.",
    errOther: "No ha salido bien. Prueba más tarde o escríbeme por WhatsApp.",
    legal: "/aviso-legal",
  },
  en: {
    title: "Shall I let you know about offers and free dates?",
    text: "Leave your email and I will write when there are offers or free winter dates. Only a few times a year, and you can unsubscribe whenever you like.",
    placeholder: "Your email",
    consentA: "I agree to receive offers from Casa Rural Eufemia and accept the ",
    consentLink: "privacy policy",
    button: "Keep me posted",
    sending: "Sending…",
    ok: "Done! You are on the list. Thank you.",
    errEmail: "Please check the email address.",
    errConsent: "Please tick the box to sign up.",
    errOther: "Something went wrong. Please try later or message me on WhatsApp.",
    legal: "/en/legal-notice",
  },
};

/** Lista de ofertas: solo email, sin cuenta ni contraseña. Los emails van a Brevo. */
const OffersSignup = () => {
  const { i18n } = useTranslation();
  const lang = i18n.language?.startsWith("en") ? "en" : "es";
  const c = COPY[lang];
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [message, setMessage] = useState("");

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setState("error");
      setMessage(c.errEmail);
      return;
    }
    if (!consent) {
      setState("error");
      setMessage(c.errConsent);
      return;
    }
    setState("sending");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: email.trim(), consent, lang, website }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState("ok");
      setMessage(c.ok);
    } catch {
      setState("error");
      setMessage(c.errOther);
    }
  };

  return (
    <section className="border-t border-border bg-accent/40 py-14 sm:py-16" aria-labelledby="ofertas-email">
      <div className="mx-auto max-w-2xl px-5 text-center sm:px-6">
        <Mail className="mx-auto h-7 w-7 text-primary" aria-hidden="true" />
        <h2 id="ofertas-email" className="mt-3 font-display text-2xl font-light text-foreground sm:text-3xl">
          {c.title}
        </h2>
        <p className="mt-3 font-light text-muted-foreground">{c.text}</p>

        {state === "ok" ? (
          <p className="mt-6 font-medium text-primary" role="status">{message}</p>
        ) : (
          <form onSubmit={onSubmit} className="mt-6 text-left" noValidate>
            <div className="flex flex-col gap-3 sm:flex-row">
              <label className="sr-only" htmlFor="ofertas-email-input">{c.placeholder}</label>
              <input
                id="ofertas-email-input"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={c.placeholder}
                className="h-12 w-full rounded-md sm:flex-1 border border-input bg-background px-4 text-base"
              />
              <button
                type="submit"
                disabled={state === "sending"}
                className="h-12 rounded-md bg-secondary px-6 font-medium text-secondary-foreground transition-colors hover:bg-secondary/90 disabled:opacity-60"
              >
                {state === "sending" ? c.sending : c.button}
              </button>
            </div>
            {/* Campo trampa para robots: oculto a las personas. */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              className="hidden"
              aria-hidden="true"
            />
            <label className="mt-3 flex items-start gap-2 text-sm font-light text-muted-foreground">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-1 h-4 w-4 shrink-0"
              />
              <span>
                {c.consentA}
                <Link to={c.legal} className="underline underline-offset-4">{c.consentLink}</Link>.
              </span>
            </label>
            {state === "error" && (
              <p className="mt-3 text-sm text-destructive" role="alert">{message}</p>
            )}
          </form>
        )}
      </div>
    </section>
  );
};

export default OffersSignup;
