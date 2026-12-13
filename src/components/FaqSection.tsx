import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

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
            answer: "The house can accommodate up to 8 people. It has three bedrooms and two bathrooms. The price is the same for 6 as for 8, because the whole house is rented: with 6 you have more room, and it is set up for 8.",
          },
          {
            question: "Does the rural house have a private pool?",
            answer: "Yes. Casa Rural Eufemia has a private outdoor pool for the exclusive use of guests staying at the property. The swimming season runs from 1 May to 15 October.",
          },
          {
            question: "Are there any steps?",
            answer: "The house is all on one floor. The front door has one step, but the back door is level with the ground and the indoor shower has no kerb. It works well with a walking frame; it is not suitable for wheelchairs because the doorways are narrow.",
          },
          {
            question: "Is there a garden, barbecue and wood oven?",
            answer: "Yes. Casa Rural Eufemia's outdoor area includes a garden, dining area, outdoor furniture, and a barbecue and wood oven under a covered porch. The oven is always on request, with an extra charge.",
          },
          {
            question: "Are the wood-fired oven and charcoal included?",
            answer: "No. The wood-fired oven is available on request, with an extra charge: let us know when you book, because we get it ready with the clay pots and everything you need. If you like, we can also leave charcoal ready for the barbecue, with an extra charge. Bed linen, towels and pellets for the stove are included.",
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
            answer: "You can check availability and prices on the pricing page, via WhatsApp or by sending a booking request through the website contact form.",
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
            answer: "La vivienda se alquila siempre íntegra (nunca por habitaciones) y tiene capacidad para hasta 8 personas repartidas en 3 dormitorios amplios y 2 baños. Es perfecta para reuniones de amigos, encuentros familiares o dos familias con niños que buscan intimidad y espacio. Si venís con bebés, disponemos de cuna gratuita avisando antes de vuestra llegada.",
          },
          {
            question: "¿La casa rural tiene piscina privada?",
            answer: "Sí, la piscina es de uso 100 % exclusivo para vosotros, sin compartirla con nadie más. Está dentro de nuestra parcela privada y cerrada de 290 m², lo que permite que los adultos disfrutéis del baño o de la sobremesa con total tranquilidad mientras los niños juegan cerca. La temporada de baño va del 1 de mayo al 15 de octubre.",
          },
          {
            question: "¿La casa tiene escalones?",
            answer: "Toda la vivienda y el acceso al patio están en una sola planta. La puerta principal tiene un escalón, pero por la de atrás se entra a ras de suelo. Esto la hace comodísima y muy segura para moverse con carritos de bebé y niños pequeños, y para personas mayores: es apta para andador, aunque no para silla de ruedas, porque las puertas son estrechas.",
          },
          {
            question: "¿Hay jardín, barbacoa y horno de leña?",
            answer: "Sí, en nuestra parcela de 290 m² tenéis un patio manchego con zonas ajardinadas, mesas de piedra a la sombra y un porche cubierto equipado con barbacoa y horno tradicional de leña (el horno, siempre bajo petición y con suplemento). Es el espacio favorito de nuestros huéspedes para preparar asados, paellas o comidas en grupo protegidos del sol o del relente.",
          },
          {
            question: "¿Están incluidos el horno de leña y el carbón?",
            answer: "No. El horno de leña se usa bajo petición y con suplemento: avisadnos al reservar, porque lo preparamos con las vasijas de barro y todo lo necesario. Si queréis, también os dejamos el carbón para la barbacoa, con suplemento. Lo que sí está incluido: sábanas, toallas y los pellets de la estufa.",
          },
          {
            question: "¿Casa Rural Eufemia admite mascotas?",
            answer: "¡Por supuesto! Vuestro perro es uno más de la familia o del grupo. Las mascotas son bienvenidas bajo petición, con un suplemento de 20 € por mascota y estancia (máximo 2). Además, al tener el patio completamente cerrado, estará seguro al aire libre.",
          },
          {
            question: "¿Qué se puede visitar cerca de Arenales de San Gregorio?",
            answer: "A menos de 20 minutos en coche tenéis planes ideales para todas las edades: los famosos molinos de viento de Campo de Criptana y las bodegas y cuevas subterráneas de Tomelloso. Y algo más lejos, las cascadas y rutas de naturaleza de las Lagunas de Ruidera. Como anfitriona, os ayudo a organizar vuestra ruta según los días que vengáis.",
          },
          {
            question: "¿Hay tiendas en el pueblo?",
            answer: "Sí. Arenales de San Gregorio tiene una tienda de las de siempre, donde encontrarás un poco de todo (alimentación, droguería…), y un estanco. Los dos abren de lunes a sábado, solo por la mañana. Si llegas a mi casa rural un viernes por la tarde, por ejemplo desde Madrid, solo encontrarás abierto el bar del pueblo, que sirve lo que se toma allí y no vende tabaco. Por eso te recomiendo hacer la compra de camino, o aprovechar el sábado por la mañana para pasar por la tienda o el estanco. El resto del fin de semana no hay nada más abierto en el pueblo. ¿Se te ha olvidado algo? Escríbeme y, si puedo, te echo una mano.",
          },
          {
            question: "¿Cómo puedo consultar disponibilidad y precios?",
            answer: "Puedes ver las fechas libres y el precio final directamente en el calendario de esta web o escribirme por WhatsApp desde el formulario de contacto. Al reservar directo con Silvia, te ahorras las comisiones de los portales, tienes horarios flexibles de entrada y salida (según disponibilidad, ideal si llegáis desde distintas ciudades) y, desde 5 noches, tienes una experiencia manchega de regalo a elegir.",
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

        <Accordion
          type="multiple"
          // Abiertas de entrada: la leña (lo que más se pregunta) y las mascotas.
          defaultValue={["faq-5", "faq-6"]}
          className="rounded-2xl border border-border bg-card px-5 shadow-sm sm:px-8"
        >
          {questions.map(({ question, answer }, index) => (
            <AccordionItem key={question} value={`faq-${index}`} className="last:border-b-0">
              <AccordionTrigger className="gap-6 py-6 text-left font-display text-lg font-medium leading-snug text-foreground hover:no-underline sm:text-xl">
                {question}
              </AccordionTrigger>
              <AccordionContent className="max-w-3xl pb-6 text-base font-light leading-relaxed text-muted-foreground">
                {answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FaqSection;
