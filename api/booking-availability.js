const MAX_CACHE_AGE_SECONDS = 900;
const PRODUCTION_ENDPOINT = "https://www.casaeufemia.com/api/booking-availability";

const toIsoDate = (value) => {
  const match = /^(\d{4})(\d{2})(\d{2})/.exec(value.trim());
  if (!match) return null;

  return `${match[1]}-${match[2]}-${match[3]}`;
};

const addDays = (iso, days) => {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
};

/** Días de una DURATION de iCal (P18D, P2W, P1DT12H…); null si no se entiende. */
const durationDays = (value) => {
  const m = /^P(?:(\d+)W)?(?:(\d+)D)?(?:T(?:(\d+)H)?)?/.exec(value.trim());
  if (!m) return null;
  const days = Number(m[1] || 0) * 7 + Number(m[2] || 0) + (Number(m[3] || 0) > 0 ? 1 : 0);
  return days > 0 ? days : null;
};

/**
 * Lee los periodos ocupados de un iCal. Cuenta todo lo que bloquea fechas:
 * reservas y también bloqueos manuales (uso personal, «Not available»…),
 * tengan o no DTEND (algunos usan DURATION o solo DTSTART).
 */
export const parseBookingRanges = (calendar, stats) => {
  const lines = calendar.replace(/\r?\n[ \t]/g, "").split(/\r?\n/);
  const ranges = [];
  let event = null;

  const saveEvent = () => {
    if (!event) return;
    if (stats) stats.events += 1;
    if (event.status === "CANCELLED") {
      if (stats) stats.cancelled += 1;
      return;
    }
    if (event.transp === "TRANSPARENT" && stats) stats.transparent += 1;
    if (!event.start) {
      if (stats) stats.noStart += 1;
      return;
    }
    let end = event.end;
    if (!end && event.duration) end = addDays(event.start, event.duration);
    if (!end || end <= event.start) end = addDays(event.start, 1);
    ranges.push({ start: event.start, end });
  };

  for (const line of lines) {
    if (line === "BEGIN:VEVENT") {
      event = {};
      continue;
    }

    if (line === "END:VEVENT") {
      saveEvent();
      event = null;
      continue;
    }

    if (!event) continue;

    const separator = line.indexOf(":");
    if (separator === -1) continue;

    const property = line.slice(0, separator).split(";", 1)[0].toUpperCase();
    const value = line.slice(separator + 1);

    if (property === "DTSTART") event.start = toIsoDate(value);
    if (property === "DTEND") event.end = toIsoDate(value);
    if (property === "DURATION") event.duration = durationDays(value);
    if (property === "STATUS") event.status = value.trim().toUpperCase();
    if (property === "TRANSP") event.transp = value.trim().toUpperCase();
  }

  return mergeRanges(ranges);
};

/** Ordena los periodos ocupados y junta los que se solapan o se tocan. */
export const mergeRanges = (ranges) =>
  [...ranges]
    .sort((a, b) => a.start.localeCompare(b.start))
    .reduce((merged, range) => {
      const previous = merged[merged.length - 1];

      if (previous && range.start <= previous.end) {
        previous.end = range.end > previous.end ? range.end : previous.end;
      } else {
        merged.push({ ...range });
      }

      return merged;
    }, []);

/**
 * Lee las direcciones de calendario configuradas.
 *
 * Vale cualquier fuente que exporte iCal: un channel manager como Holidu,
 * que ya trae junta la ocupación de todas las plataformas, o varias
 * direcciones sueltas (Airbnb, Booking) separadas por comas.
 *
 * CALENDAR_ICAL_URLS es el nombre nuevo; BOOKING_ICAL_URL se mantiene para
 * no romper la configuración que ya estuviera puesta.
 */
const calendarUrls = () =>
  (process.env.CALENDAR_ICAL_URLS || process.env.BOOKING_ICAL_URL || "")
    .split(",")
    .map((url) => url.trim())
    .filter(Boolean);

const fetchCalendar = async (url, stats) => {
  const calendarResponse = await fetch(url, { headers: { Accept: "text/calendar" }, cache: "no-store" });

  if (!calendarResponse.ok) {
    throw new Error(`iCal request failed: ${calendarResponse.status}`);
  }

  return parseBookingRanges(await calendarResponse.text(), stats);
};

/**
 * Proxy privado de los calendarios. Las direcciones viven en las variables
 * de entorno de Vercel y nunca llegan al navegador: llevan un token y quien
 * la tenga puede ver la ocupación de la casa.
 */
export default async function handler(request, response) {
  if (request.method && request.method !== "GET") {
    response.setHeader("Allow", "GET");
    return response.status(405).json({ error: "Method not allowed" });
  }

  const urls = calendarUrls();

  if (urls.length === 0) {
    // En las vistas previas no están las direcciones del calendario (solo las
    // tiene la web publicada). Para que Silvia vea el calendario real al
    // probar, la vista previa pide las fechas ocupadas a la web publicada.
    // Solo viajan fechas ocupadas, nunca las direcciones privadas.
    if (process.env.VERCEL_ENV === "preview") {
      try {
        const live = await fetch(PRODUCTION_ENDPOINT, { headers: { Accept: "application/json" } });
        if (live.ok) {
          const body = await live.json();
          response.setHeader("Cache-Control", "no-store");
          return response.status(200).json({ ...body, fromProduction: true });
        }
      } catch {
        // si falla, se sigue como si no hubiera calendario
      }
    }
    return response.status(200).json({ configured: false, ranges: [] });
  }

  try {
    // Diagnóstico sin datos privados: solo el dominio de cada calendario y
    // cuántos eventos trae (para saber, por ejemplo, si es el de Holidu).
    const sources = urls.map((url) => {
      let host = "desconocido";
      try {
        host = new URL(url).hostname;
      } catch {
        // dirección mal escrita
      }
      return { host, events: 0, cancelled: 0, transparent: 0, noStart: 0 };
    });
    const resultados = await Promise.all(urls.map((url, i) => fetchCalendar(url, sources[i])));
    const ranges = mergeRanges(resultados.flat());

    response.setHeader(
      "Cache-Control",
      `public, s-maxage=${MAX_CACHE_AGE_SECONDS}, stale-while-revalidate=600`,
    );

    return response.status(200).json({
      configured: true,
      calendars: urls.length,
      sources,
      ranges,
      updatedAt: new Date().toISOString(),
    });
  } catch {
    // Si falla una sola fuente se cae todo a propósito: enseñar media
    // ocupación es peor que no enseñar nada, porque genera dobles reservas.
    return response.status(502).json({
      configured: false,
      ranges: [],
      error: "Availability is temporarily unavailable",
    });
  }
}
