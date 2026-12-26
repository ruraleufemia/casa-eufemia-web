import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import GoogleRatingBar from "@/components/GoogleRatingBar";
import WinterSection from "@/components/WinterSection";
import HouseFacts from "@/components/HouseFacts";
import QuickGuide from "@/components/QuickGuide";
import EufemiaStory from "@/components/EufemiaStory";
import DirectBooking from "@/components/DirectBooking";
import LaManchaSection from "@/components/LaManchaSection";
import LocalSeoSection from "@/components/LocalSeoSection";
import GalleryPreview from "@/components/GalleryPreview";
import VideoSection from "@/components/VideoSection";
import AmenitiesSection from "@/components/AmenitiesSection";
import FaqSection from "@/components/FaqSection";
import ReviewsSection from "@/components/ReviewsSection";
import OffersSignup from "@/components/OffersSignup";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { usePageSeo } from "@/hooks/usePageSeo";

/**
 * Orden de la portada, pensado como una conversación con quien entra:
 *   la nota de Google (puedes confiar) → la piscina (esto es lo que hay)
 *   → los datos (cabemos todos) → la historia de Eufemia → la reserva directa (por qué conmigo)
 *   → quién soy → La Mancha de mi mano → las fotos → lo que tiene la casa → el vídeo
 *   → qué ver cerca → dudas → reseñas → escríbeme.
 */
const Index = () => {
  const seo = usePageSeo("home");
  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        url="/"
        keywords={seo.keywords}
      />
      <div className="min-h-screen">
        <Navbar />
        <main>
          <GoogleRatingBar />
          <Hero />
          <HouseFacts />
          <WinterSection />
          <QuickGuide />
          <EufemiaStory />
          <DirectBooking />
          <GalleryPreview />
          <AmenitiesSection />
          <VideoSection />
          <LaManchaSection />
          <LocalSeoSection />
          <FaqSection />
          <ReviewsSection />
          {/* <OffersSignup /> se activa cuando la lista de Brevo esté conectada */}
          <ContactForm />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
