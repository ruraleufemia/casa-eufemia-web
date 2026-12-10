/**
 * Apuntarse a ofertas por email. Guarda el contacto en Brevo (lista gratuita),
 * donde Silvia ve los emails y puede mandar las ofertas.
 * Configurar en Vercel: BREVO_API_KEY y BREVO_LIST_ID.
 * La clave nunca llega al navegador.
 */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default async function handler(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ error: "Method not allowed" });
  }

  const body = typeof request.body === "string" ? JSON.parse(request.body || "{}") : request.body || {};
  const email = String(body.email || "").trim().toLowerCase();
  const lang = body.lang === "en" ? "en" : "es";

  // Campo trampa: las personas no lo ven; los robots lo rellenan.
  if (body.website) return response.status(200).json({ ok: true });
  if (!EMAIL.test(email) || email.length > 200) return response.status(400).json({ error: "email" });
  if (body.consent !== true) return response.status(400).json({ error: "consent" });

  const apiKey = process.env.BREVO_API_KEY;
  const listId = Number(process.env.BREVO_LIST_ID);
  if (!apiKey || !listId) return response.status(503).json({ error: "not_configured" });

  try {
    const brevo = await fetch("https://api.brevo.com/v3/contacts", {
      method: "POST",
      headers: { "api-key": apiKey, "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({
        email,
        listIds: [listId],
        updateEnabled: true,
        attributes: {
          IDIOMA: lang,
          ORIGEN: "web casaeufemia.com",
          CONSENTIMIENTO: new Date().toISOString(),
        },
      }),
    });
    if (!brevo.ok && brevo.status !== 204) {
      throw new Error(`Brevo ${brevo.status}`);
    }
    return response.status(200).json({ ok: true });
  } catch (error) {
    console.error(error);
    return response.status(502).json({ error: "upstream" });
  }
}
