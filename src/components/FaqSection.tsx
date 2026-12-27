import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";

const FaqSection = () => {
  const { i18n } = useTranslation();
  const isEnglish = i18n.language?.startsWith("en");
  const copy = isEnglish
    ? {
        eyebrow: "Before booking",
        title: "Frequently asked questions about Casa Rural Eufemia",
        subtitle: "Practical information for planning a rural getaway in Arenales de San Gregorio, Ciudad Real.",
        questions: [
          {
            question: "Where is Casa Rural Eufemia?",
            answer: "Casa Rural Eufemia is in Arenales de San Gregorio, Ciudad Real, in the heart of La Mancha. Campo de Criptana is under ten minutes away by car and Tomelloso about a quarter of an hour, so it is a good base for the Don Quixote Route and the Lagunas de Ruidera.",
          },
          {
            question: "How many people can stay at the rural house?",
            answer: "The house can accommodate up to 8 people. It has three bedrooms and two bathrooms: a double bed and a sofa bed in the first; two 105 cm beds and a 90 cm extra bed in the second; a double bed in the third; plus an extra bed in the dining room. The price is the same for 6 as for 8, because the whole house is rented: with 6 you have more room, and it is set up for 8.",
          },
          {
            question: "Does the rural house have a private pool?",
            answer: "Yes. Casa Rural Eufemia has a private outdoor saltwater pool for the exclusive use of guests staying at the property. The swimming season runs from 1 May to 15 October.",
          },
          {
            question: "Are there any steps?",
            answer: "The house is all on one floor. The front door has one step, but the back door is level with the ground and the indoor shower has no kerb. It works well with a walking frame and suits guests with reduced mobility. Important for wheelchair users: you can get into the house, but several interior doorways are too narrow to move from room to room in a wheelchair.",
          },
          {
            question: "Is there a garden, barbecue and wood oven?",
            answer: "Yes. Casa Rural Eufemia's outdoor area includes a garden, dining area, outdoor furniture, and a barbecue and wood oven under a covered porch. The oven is always on request, with an extra charge.",
          },
          {
            question: "Are the wood-fired oven and charcoal included?",
            answer: "No. The wood-fired oven can be used on request, with an extra charge that includes the firewood and the clay pots: let us know when you book. Charcoal for the barbecue is also available, with an extra charge. Bed linen, towels and pellets for the stove are included.",
          },
          {
            question: "Is Casa Rural Eufemia pet friendly?",
            answer: "Yes, on request (maximum 2), with a 20 € supplement per pet per stay.",
          },
          {
            question: "What can I visit near Arenales de San Gregorio?",
            answer: "During your stay you can plan visits to Tomelloso, the Campo de Criptana windmills, Argamasilla de Alba and the Lagunas de Ruidera, combining nature, gastronomy and La Mancha culture.",
          },
          {
            question: "Are there shops in the village?",
            answer: "Yes. Arenales de San Gregorio has an old-style village shop that sells a bit of everything (groceries, household goods…) and a tobacconist. Both open Monday to Saturday, mornings only. If you arrive at my rural house on a Friday evening, say from Madrid, the only place open will be the village bar, which serves what you have there and does not sell tobacco. So I recommend doing your shopping on the way, or popping into the shop or the tobacconist on Saturday morning. Nothing else is open in the village for the rest of the weekend. Forgotten something? Message me and, if I can, I'll help you out.",
          },
          {
            question: "How can I check availability and prices?",
            answer: "You can check availability and prices on the pricing page, via WhatsApp or by sending a booking request through the website online booking.",
          },
        ],
      }
    : {
        eyebrow: "Antes de reservar",
        title: "Preguntas frecuentes sobre Casa Rural Eufemia",
        subtitle: "Información práctica para organizar una escapada rural en Arenales de San Gregorio, Ciudad Real.",
        questions: [
          {
            question: "¿Dónde está Casa Rural Eufemia?",
            answer: "Estamos en Arenales de San Gregorio (Ciudad Real), un pueblo muy tranquilo en el corazón de La Mancha. Nuestra ubicación junto a la Autovía de los Viñedos (CM-42) nos convierte en un punto de encuentro estratégico: a poco más de 2 horas de Madrid y a unas 2 horas y media o 3 horas desde Valencia, Alicante, Murcia o Jaén. Además, tenéis aparcamiento gratuito justo en la puerta para quienes venís en varios coches.",
          },
          {
            question: "¿Para cuántas personas es la casa rural?",
            answer: "La vivienda se alquila siempre íntegra (nunca por habitaciones) y tiene capacidad para hasta 8 personas repartidas en 3 dormitorios y 2 baños. En el primero hay cama de matrimonio y sofá cama; en el segundo, dos camas de 1,05 m y una supletoria de 90 cm; en el tercero, cama de matrimonio; y hay otra supletoria en el comedor. Es perfecta para reuniones de amigos, encuentros familiares o dos familias con niños que buscan intimidad y espacio. Si venís con bebés, disponemos de cuna gratuita avisando antes de vuestra llegada.",
          },
          {
            question: "¿La casa rural tiene piscina privada?",
            answer: "Sí, la piscina es de agua salina y de uso 100 % exclusivo para vosotros, sin compartirla con nadie más. Está dentro de nuestra parcela privada y cerrada de 290 m², lo que permite que los adultos disfrutéis del baño o de la sobremesa con total tranquilidad mientras los niños juegan cerca. La temporada de baño va del 1 de mayo al 15 de octubre.",
          },
          {
            question: "¿La casa tiene escalones?",
            answer: "Toda la vivienda y el acceso al patio están en una sola planta. La puerta principal tiene un escalón, pero por la de atrás se entra a ras de suelo. Esto la hace comodísima y muy segura para moverse con carritos de bebé y niños pequeños, y para personas mayores: con andador se puede mover bien por la casa y es adecuada para personas con movilidad reducida. Importante si venís en silla de ruedas: se puede entrar, pero varias puertas interiores no tienen anchura suficiente para pasar con la silla de una habitación a otra.",
          },
          {
            question: "¿Hay jardín, barbacoa y horno de leña?",
            answer: "Sí, en nuestra parcela de 290 m² tenéis un patio manchego con zonas ajardinadas, mesas de piedra a la sombra y un porche cubierto equipado con barbacoa y horno tradicional de leña (el horno, siempre bajo petición y con suplemento). Es el espacio favorito de nuestros huéspedes para preparar asados, paellas o comidas en grupo protegidos del sol o del relente.",
          },
          {
            question: "¿Están incluidos el horno de leña y el carbón?",
            answer: "No. El horno de leña se puede usar bajo petición y con suplemento, que incluye la leña y las cazuelas de barro: avisadnos al reservar. También tenéis carbón para la barbacoa, con suplemento. Lo que sí está incluido: sábanas, toallas y los pellets de la estufa.",
          },
          {
            question: "¿Casa Rural Eufemia admite mascotas?",
            answer: "¡Por supuesto! Vuestro perro es uno más de la familia o del grupo. Las mascotas son bienvenidas bajo petición, con un suplemento de 20 € por mascota y estancia (máximo 2). Además, al tener el patio completamente cerrado, estará seguro al aire libre.",
          },
          {
            question: "¿Qué se puede visitar cerca de Arenales de San Gregorio?",
            answer: "A menos de 20 minutos en coche tenéis planes ideales para todas las edades: los famosos molinos de viento de Campo de Criptana y las bodegas y cuevas subterráneas de Tomelloso. Y algo más lejos, las cascadas y rutas de naturaleza de las Lagunas de Ruidera. Como anfitriona, os cuento qué merece la pena según los días que vengáis.",
          },
          {
            question: "¿Hay tiendas en el pueblo?",
            answer: "Sí. Arenales de San Gregorio tiene una tienda de las de siempre, donde encontrarás un poco de todo (alimentación, droguería…), y un estanco. Los dos abren de lunes a sábado, solo por la mañana. Si llegas a mi casa rural un viernes por la tarde, por ejemplo desde Madrid, solo encontrarás abierto el bar del pueblo, que sirve lo que se toma allí y no vende tabaco. Por eso te recomiendo hacer la compra de camino, o aprovechar el sábado por la mañana para pasar por la tienda o el estanco. El resto del fin de semana no hay nada más abierto en el pueblo. ¿Se te ha olvidado algo? Escríbeme y, si puedo, te echo una mano.",
          },
          {
            question: "¿Cómo puedo consultar disponibilidad y precios?",
            answer: "Puedes reservar online eligiendo tus fechas, o escribirme por WhatsApp con las fechas y cuántos sois y te confirmo si está libre y el precio. Al reservar directo con Silvia, tienes horarios flexibles de entrada y salida (según disponibilidad, ideal si llegáis desde distintas ciudades) y te paso mi guía manchega con mis contactos de confianza.",
          },
        ],
      };

  const questions = copy.questions;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: i18n.language?.startsWith("en") ? "en" : "es",
    mainEntity: questions.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  };

  return (
    <section
      id="preguntas-frecuentes"
      className="bg-background px-4 py-20 sm:py-24"
      aria-labelledby="faq-title"
    >
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <div className="mx-auto max-w-4xl">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-primary">
            {copy.eyebrow}
          </p>
          <h2
            id="faq-title"
            className="mb-5 font-display text-3xl font-light tracking-tight text-foreground sm:text-4xl"
          >
            {copy.title}
          </h2>
          <p className="text-base font-light leading-relaxed text-muted-foreground sm:text-lg">
            {copy.subtitle}
          </p>
        </div>

        {/* Plegadas para acortar la página; con <details> la respuesta sigue en el HTML. */}
        <div className="divide-y divide-border rounded-2xl border border-border bg-card px-5 shadow-sm sm:px-8">
          {questions.map(({ question, answer }) => (
            <details key={question} className="py-4">
              <summary className="cursor-pointer font-display text-base font-medium leading-snug text-foreground sm:text-lg">{question}</summary>
              <p className="mt-3 max-w-3xl text-base font-light leading-relaxed text-muted-foreground">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
