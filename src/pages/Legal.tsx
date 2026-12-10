import { useTranslation } from "react-i18next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

/**
 * Aviso legal, privacidad y cookies en una sola página.
 * El formulario no guarda datos: abre WhatsApp con el mensaje.
 * Si se añade algo que use cookies (Google Analytics, píxel de Meta...),
 * hay que poner aviso de cookies y cambiar el apartado 4.
 */
const TITULAR = {
  nombre: "Silvia Linares",
  nif: "06245462L",
  domicilio: "Calle Los Zagales, 34, 13700 Tomelloso (Ciudad Real)",
  email: "ruraleufemia@gmail.com",
  telefono: "638 014 458",
  registro: "13012120287",
};

const ES = {
  seoTitle: "Aviso legal y privacidad",
  seoDescription: "Aviso legal, política de privacidad y de cookies de Casa Rural Eufemia, en Arenales de San Gregorio (Ciudad Real).",
  h1: "Aviso legal y privacidad",
  sections: [
    {
      title: "1. Quién está detrás de esta web",
      body: [
        `Esta web, casaeufemia.com, es de ${TITULAR.nombre}, con NIF ${TITULAR.nif} y domicilio en ${TITULAR.domicilio}.`,
        `Contacto: ${TITULAR.email} y ${TITULAR.telefono}.`,
        `Casa Rural Eufemia está inscrita en el Registro de Empresas y Establecimientos Turísticos de Castilla-La Mancha con el número ${TITULAR.registro}.`,
      ],
    },
    {
      title: "2. Uso de la web",
      body: [
        "Los textos y las fotos de esta web son de Casa Rural Eufemia o se usan con permiso de sus autores. No se pueden copiar sin autorización.",
        "Los precios y la disponibilidad que se muestran son orientativos hasta que la reserva se confirma.",
      ],
    },
    {
      title: "3. Tus datos",
      body: [
        `Responsable: ${TITULAR.nombre}, con los datos de contacto de arriba.`,
        "Qué datos: los que tú nos mandas al escribirnos por WhatsApp, por correo, por teléfono o con el formulario (nombre, teléfono, correo, fechas y lo que nos cuentes). El formulario de contacto no guarda nada en la web: abre WhatsApp con tu mensaje, y eres tú quien lo envía.",
        "Lista de ofertas: si te apuntas con tu email, lo guardamos para mandarte ofertas y fechas libres de Casa Rural Eufemia, unas pocas veces al año. La base legal es tu consentimiento, que das al marcar la casilla. Los emails se guardan en Brevo (Sendinblue SAS, Francia), que los trata por nuestra cuenta dentro de la Unión Europea. Puedes darte de baja cuando quieras con el enlace que va en cada correo o escribiéndonos, y entonces dejamos de usarlo.",
        "Para qué: para contestarte, gestionar tu reserva y cumplir lo que obliga la ley a los alojamientos turísticos, como el registro de viajeros.",
        "Base legal: tu petición de información o de reserva, y las obligaciones legales del alojamiento.",
        "Cuánto tiempo: lo necesario para atenderte y el plazo que marque la ley.",
        "A quién se ceden: a nadie, salvo cuando lo exija la ley (por ejemplo, el registro de viajeros) y a los servicios que usas para escribirnos o reservar, como WhatsApp o la plataforma de reservas, cada uno con su propia política de privacidad.",
        `Tus derechos: puedes pedir ver, corregir o borrar tus datos, oponerte o limitar su uso, escribiendo a ${TITULAR.email}. Si crees que no se han tratado bien, puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).`,
      ],
    },
    {
      title: "4. Cookies",
      body: [
        "Esta web no usa cookies propias de publicidad ni de seguimiento.",
        "Para contar las visitas se usa Vercel Web Analytics, que no instala cookies ni identifica a las personas.",
        "Las letras de la web se cargan desde Google Fonts. El vídeo de YouTube solo se carga si pulsas para verlo, y se usa su versión sin cookies hasta que lo reproduces.",
      ],
    },
  ],
};

const EN = {
  seoTitle: "Legal notice and privacy",
  seoDescription: "Legal notice, privacy and cookie policy of Casa Rural Eufemia, in Arenales de San Gregorio (Ciudad Real, Spain).",
  h1: "Legal notice and privacy",
  sections: [
    {
      title: "1. Who runs this website",
      body: [
        `This website, casaeufemia.com, belongs to ${TITULAR.nombre}, Spanish tax ID ${TITULAR.nif}, of ${TITULAR.domicilio}, Spain.`,
        `Contact: ${TITULAR.email} and +34 ${TITULAR.telefono}.`,
        `Casa Rural Eufemia is listed in the Castilla-La Mancha tourism register under number ${TITULAR.registro}.`,
      ],
    },
    {
      title: "2. Use of the website",
      body: [
        "The texts and photos on this website belong to Casa Rural Eufemia or are used with their authors' permission. They may not be copied without permission.",
        "Prices and availability shown are for guidance until the booking is confirmed.",
      ],
    },
    {
      title: "3. Your data",
      body: [
        `Data controller: ${TITULAR.nombre}, with the contact details above.`,
        "What data: whatever you send us by WhatsApp, email, phone or the form (name, phone, email, dates and anything you tell us). The contact form stores nothing on the website: it opens WhatsApp with your message, and you are the one who sends it.",
        "Offers list: if you sign up with your email, we keep it to send you offers and free dates from Casa Rural Eufemia a few times a year. The legal basis is your consent, given by ticking the box. Emails are stored with Brevo (Sendinblue SAS, France), which processes them on our behalf within the European Union. You can unsubscribe at any time with the link in every email or by writing to us, and we will stop using it.",
        "Why: to answer you, manage your booking and meet the legal duties of tourist accommodation, such as guest registration.",
        "Legal basis: your request for information or a booking, and the accommodation's legal obligations.",
        "How long: as long as needed to help you and for the period required by law.",
        "Who we share it with: nobody, except where the law requires it (such as guest registration) and the services you use to contact us or book, such as WhatsApp or the booking platform, each with its own privacy policy.",
        `Your rights: you can ask to see, correct or delete your data, or object to or restrict its use, by writing to ${TITULAR.email}. You may also complain to the Spanish Data Protection Agency (aepd.es).`,
      ],
    },
    {
      title: "4. Cookies",
      body: [
        "This website uses no advertising or tracking cookies of its own.",
        "Visits are counted with Vercel Web Analytics, which sets no cookies and does not identify people.",
        "The fonts load from Google Fonts. The YouTube video only loads if you click to watch it, using its no-cookie version until you play it.",
      ],
    },
  ],
};

const Legal = () => {
  const { i18n } = useTranslation();
  const copy = i18n.language?.startsWith("en") ? EN : ES;

  return (
    <>
      <SEO title={copy.seoTitle} description={copy.seoDescription} url="/aviso-legal" />
      <div className="min-h-screen">
        <Navbar />
        <main className="mx-auto max-w-3xl px-4 pb-14 pt-28 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-light tracking-tight text-foreground sm:text-4xl">{copy.h1}</h1>
          {copy.sections.map((section) => (
            <section key={section.title} className="mt-8">
              <h2 className="font-display text-xl font-medium text-foreground">{section.title}</h2>
              {section.body.map((p) => (
                <p key={p} className="mt-2 font-light leading-relaxed text-muted-foreground">{p}</p>
              ))}
            </section>
          ))}
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Legal;
