import { useEffect, useState } from "react";
import { ExternalLink, Quote, Star } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Card, CardContent } from "@/components/ui/card";

const GOOGLE_MAPS_REVIEW_URL =
  "https://www.google.com/maps/search/?api=1&query=Casa+Rural+Eufemia,+Calle+Juan+Jos%C3%A9+Jim%C3%A9nez+4,+13619+Arenales+de+San+Gregorio,+Ciudad+Real,+Espa%C3%B1a&query_place_id=ChIJbSYSx-1VaA0RKuoR6Iyw8fI";

/**
 * Reseñas reales de Google que los propios huéspedes escribieron, copiadas
 * tal cual (Silvia las envió el 6/12/2026). Se muestran mientras no esté
 * puesta la clave GOOGLE_MAPS_API_KEY; con la clave, mandan las de Google.
 * No se retoca ni una palabra: son de quien las escribió.
 */
const RESENAS_DE_HUESPEDES: { author: string; text: string }[] = [
  {
    author: "Carlos G.",
    text: "Estuvimos un fin de semana y nos gustó muchísimo la experiencia, la casa tiene de todo, camas muy cómodas, un salón muy acogedor con una decoración exquisita, cocina muy bien equipada y el patio con su piscina y barbacoa para disfrutarla, todo hecho con una decoración cuidada, además de estar en un pueblo muy tranquilo donde el silencio y la tranquilidad es muy agradable y muy cerca de sitios muy bonitos y turísticos como Campo de Criptana, lagunas de Ruidera, ah y Silvia la casera muy atenta y agradable, volveremos.",
  },
  {
    author: "Salvador B.",
    text: "Magnífico fin de semana en casa Eufemia. Silvia se ha portado genial con nosotros, siempre atenta a cualquier cosa que necesitásemos y hasta el último día siempre disponible. La casa es muy bonita y el patio trasero una maravilla, sobre todo la piscina. Fuimos para la Titán de la mancha y no descartamos volver, ya sea para carreras o de salida de fin de semana.",
  },
  {
    author: "Diego M.",
    text: "Pasamos un fin de semana en casa Eufemia y fue genial. Una casa muy recomendable y completa. Agradecer a Silvia por cada detalle y gesto que tuvo con nosotros. Pudimos disfrutar mucho del jardín, con barbacoa e incluso pudimos hacer una paella (la casa está completamente equipada). Muy cerca de los molinos de Campo de Criptana donde el ambiente y el atardecer es muy bonito! Ojalá repetir pronto!",
  },
  {
    author: "Inma R.",
    text: "Estuve hace unos meses con mi chico y me encantó. La casa es espectacular, se está muy tranquilo y los dueños son increíbles. Sin duda lo recomiendo 100%.",
  },
];

type GoogleReview = {
  author: string;
  authorUri?: string | null;
  authorPhotoUri?: string | null;
  rating: number;
  text: string;
  relativeTime?: string;
  googleMapsUri: string;
};

type ReviewsResponse = {
  configured?: boolean;
  googleMapsUri?: string;
  rating?: number | null;
  userRatingCount?: number | null;
  reviews?: GoogleReview[];
};

const RatingStars = ({ rating, label }: { rating: number; label: string }) => (
  <div className="flex items-center gap-1" role="img" aria-label={label}>
    {Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`h-4 w-4 ${index < Math.round(rating) ? "fill-primary text-primary" : "text-border"}`}
        aria-hidden="true"
      />
    ))}
  </div>
);

const ReviewsSection = () => {
  const { t, i18n } = useTranslation();
  const copy = i18n.language?.startsWith("en")
    ? {
        eyebrow: "Google Maps reviews",
        ratingAria: (rating: number) => `Rating of ${rating} out of 5`,
        ratingCount: (count: number) => `${count} Google reviews`,
        fallbackTitle: "Read the reviews on Google",
        fallbackText: "You can read guests' reviews on Casa Rural Eufemia's Google Maps listing.",
        googleAttribution: "Reviews and ratings from Google Maps.",
        ordering: "Google Maps selects up to five reviews by relevance. Only reviews with text are shown here.",
        reviewLink: "Read this review on Google Maps",
        viewAll: "View all reviews",
        spanishNote: "Reviews written in Spanish by our guests on Google Maps.",
      }
    : {
        eyebrow: "Reseñas de Google Maps",
        ratingAria: (rating: number) => `Valoración de ${rating} sobre 5`,
        ratingCount: (count: number) => `${count} reseñas en Google`,
        fallbackTitle: "Consulta las opiniones en Google",
        fallbackText: "Puedes leer las reseñas de los huéspedes en la ficha de Casa Rural Eufemia en Google Maps.",
        googleAttribution: "Reseñas y valoraciones de Google Maps.",
        ordering: "Google Maps selecciona hasta cinco reseñas por relevancia. Aquí se muestran las que tienen texto.",
        reviewLink: "Leer esta reseña en Google Maps",
        viewAll: "Ver todas las reseñas",
        spanishNote: "",
      };
  const [reviewsData, setReviewsData] = useState<ReviewsResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const reviewsSubtitle = t("reviews.subtitle").replace("Casa Eufemia", "Casa Rural Eufemia");

  useEffect(() => {
    const controller = new AbortController();

    const loadReviews = async () => {
      try {
        const response = await fetch("/api/google-reviews", { signal: controller.signal });
        if (!response.ok) throw new Error("Unable to load Google reviews");
        const data = (await response.json()) as ReviewsResponse;
        setReviewsData(data);
      } catch (error) {
        if ((error as Error).name !== "AbortError") setReviewsData(null);
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    };

    void loadReviews();
    return () => controller.abort();
  }, []);

  const reviews = reviewsData?.reviews ?? [];
  const googleMapsUrl = reviewsData?.googleMapsUri || GOOGLE_MAPS_REVIEW_URL;
  const hasLiveReviews = Boolean(reviewsData?.configured && reviews.length > 0);
  const hasRating = typeof reviewsData?.rating === "number";

  return (
    <section id="opiniones" className="bg-muted/30 px-4 py-20 sm:py-24" aria-labelledby="reviews-title">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-primary">
            {copy.eyebrow}
          </p>
          <h2 id="reviews-title" className="mb-4 font-display text-3xl font-light tracking-tight sm:text-4xl">
            {t("reviews.title")}
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            {reviewsSubtitle}
          </p>
          {hasRating && (
            <div className="mt-5 flex items-center justify-center gap-3">
              <RatingStars
                rating={reviewsData.rating ?? 0}
                label={copy.ratingAria(reviewsData.rating ?? 0)}
              />
              <span className="font-medium text-foreground">{reviewsData.rating?.toFixed(1)}</span>
              {typeof reviewsData.userRatingCount === "number" && (
                <span className="text-sm text-muted-foreground">
                  {copy.ratingCount(reviewsData.userRatingCount)}
                </span>
              )}
            </div>
          )}
        </div>

        {isLoading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" aria-live="polite">
            {Array.from({ length: 3 }, (_, index) => (
              <Card key={index} className="min-h-56 animate-pulse">
                <CardContent className="p-7">
                  <div className="mb-5 h-4 w-24 rounded bg-muted" />
                  <div className="space-y-3">
                    <div className="h-3 rounded bg-muted" />
                    <div className="h-3 rounded bg-muted" />
                    <div className="h-3 w-3/4 rounded bg-muted" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : hasLiveReviews ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reviews.slice(0, 3).map((review, index) => (
              <Card key={`${review.author}-${index}`} className="flex h-full border-border bg-card shadow-sm">
                <CardContent className="flex h-full flex-col p-7">
                  <Quote className="mb-5 h-7 w-7 text-primary/70" aria-hidden="true" />
                  <RatingStars
                    rating={review.rating}
                    label={copy.ratingAria(review.rating)}
                  />
                  <blockquote className="mt-5 flex-1 text-sm font-light leading-relaxed text-muted-foreground">
                    “{review.text}”
                  </blockquote>
                  <div className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                    {review.authorPhotoUri && (
                      <img src={review.authorPhotoUri} alt="" className="h-9 w-9 rounded-full object-cover" loading="lazy" referrerPolicy="no-referrer" />
                    )}
                    <div>
                      {review.authorUri ? (
                        <a href={review.authorUri} target="_blank" rel="noopener noreferrer" className="font-medium text-foreground underline-offset-2 hover:underline">{review.author}</a>
                      ) : (
                        <p className="font-medium text-foreground">{review.author}</p>
                      )}
                      {review.relativeTime && (
                        <p className="mt-1 text-xs text-muted-foreground">{review.relativeTime}</p>
                      )}
                    </div>
                  </div>
                  <a href={review.googleMapsUri} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1 text-xs text-primary underline-offset-2 hover:underline">
                    {copy.reviewLink} <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {RESENAS_DE_HUESPEDES.map((review) => (
              <Card key={review.author} className="flex h-full border-border bg-card shadow-sm">
                <CardContent className="flex h-full flex-col p-7">
                  <Quote className="mb-5 h-7 w-7 text-primary/70" aria-hidden="true" />
                  <RatingStars rating={5} label={copy.ratingAria(5)} />
                  <blockquote className="mt-5 flex-1 text-sm font-light leading-relaxed text-muted-foreground">
                    “{review.text}”
                  </blockquote>
                  <p className="mt-6 border-t border-border pt-4 font-medium text-foreground">{review.author}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
        {!hasLiveReviews && !isLoading && copy.spanishNote && (
          <p className="mt-4 text-center text-xs text-muted-foreground">{copy.spanishNote}</p>
        )}

        <div className="mt-9 text-center">
          {hasLiveReviews && <p className="mb-2 text-xs text-muted-foreground">{copy.ordering}</p>}
          {hasLiveReviews && <p className="mb-4 text-sm text-muted-foreground">{copy.googleAttribution}</p>}
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-primary px-5 py-3 font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <ExternalLink className="h-4 w-4" />
              {copy.viewAll}
            </a>
            <a
              href={GOOGLE_MAPS_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <Star className="h-4 w-4 fill-current" />
              {t("reviews.ctaLink")}
            </a>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">{t("reviews.ctaText")}</p>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
