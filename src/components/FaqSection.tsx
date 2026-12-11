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
            answer: "Yes. Casa Rural Eufemia's outdoor area includes a garden, dining area, outdoor furniture, and a barbecue and wood oven under a covered porch. The oven is on request: bring your own firewood or I can have it ready for an extra charge.",
          },
          {
            question: "Is firewood for the oven included?",
            answer: "It is not included. The wood-fired oven is available on request: you can bring your own firewood or, if you prefer, I can leave it ready for an extra charge. Just let me know when you book. The barbecue uses charcoal.",
          },
          {
            question: "Is Casa Rural Eufemia pet friendly?",
            answer: "Yes, by prior arrangement. If you book directly with me, one pet is free.",
          },
          {
            question: "What can I visit near Arenales de San Gregorio?",
            answer: "During your stay you can plan visits to Tomelloso, the Campo de Criptana windmills, Argamasilla de Alba and the Lagunas de Ruidera, combining nature, gastronomy and La Mancha culture.",
          },
          {
            question: "How can I check availability and prices?",
            answer: "You can check availability and prices on the pricing page, via WhatsApp or by sending a booking request through the website contact form.",
          },
          {
            question: "Can I cancel my booking?",
            answer: "Yes. If you book directly with me, cancellation is free up to 14 days before your arrival.",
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
            answer: "Casa Rural Eufemia está en Arenales de San Gregorio, Ciudad Real, en el corazón de La Mancha. Campo de Criptana está a menos de diez minutos en coche y Tomelloso a un cuarto de hora, así que es una buena base para conocer la Ruta del Quijote y las Lagunas de Ruidera.",
          },
          {
            question: "¿Para cuántas personas es la casa rural?",
            answer: "La casa tiene capacidad para hasta 8 personas. Tiene tres dormitorios y dos baños. El precio es el mismo para 6 que para 8, porque se alquila la casa entera: con 6 estáis más cómodos, y está preparada para 8.",
          },
          {
            question: "¿Tiene piscina privada?",
            answer: "Sí. Casa Rural Eufemia cuenta con una piscina exterior privada de uso exclusivo para quienes se alojan en la vivienda. La temporada de baño va del 1 de mayo al 15 de octubre.",
          },
          {
            question: "¿La casa tiene escalones?",
            answer: "Está todo en una planta. La puerta principal tiene un escalón, pero por la de atrás se entra a ras de suelo, y la ducha de dentro no tiene bordillo. Va bien con andador; no es apta para silla de ruedas porque las puertas son estrechas.",
          },
          {
            question: "¿Hay jardín, barbacoa y horno de leña?",
            answer: "Sí. El exterior de Casa Rural Eufemia incluye jardín, merendero, mobiliario para disfrutar al aire libre, barbacoa y nuestro horno tradicional bajo porche. El horno es bajo petición: la leña podéis traerla vosotros o dejárosla yo preparada, con suplemento.",
          },
          {
            question: "¿Está incluida la leña para el horno?",
            answer: "No va incluida. El horno de leña es bajo petición: podéis traer vuestra propia leña o, si lo preferís, os la dejo preparada con un suplemento. Avisadme al reservar. La barbacoa es de carbón.",
          },
          {
            question: "¿Casa Rural Eufemia admite mascotas?",
            answer: "Sí, bajo petición. Si reservas directamente conmigo, una mascota es gratis.",
          },
          {
            question: "¿Qué se puede visitar cerca de Arenales de San Gregorio?",
            answer: "Durante la estancia puedes planificar visitas a Tomelloso, los molinos de Campo de Criptana, Argamasilla de Alba y las Lagunas de Ruidera, combinando naturaleza, gastronomía y cultura manchega.",
          },
          {
            question: "¿Cómo puedo consultar disponibilidad y precios?",
            answer: "Puedes consultar disponibilidad y precio desde la página de precios, por WhatsApp o enviando una solicitud de reserva desde el formulario de contacto de la web.",
          },
          {
            question: "¿Puedo cancelar la reserva?",
            answer: "Sí. Si reservas directamente conmigo, la cancelación es gratuita hasta 14 días antes de la llegada.",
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
          type="single"
          collapsible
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
