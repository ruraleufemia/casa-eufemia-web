import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import GoogleRatingBar from "@/components/GoogleRatingBar";
import PlansCards from "@/components/PlansCards";
import WinterSection from "@/components/WinterSection";
import HouseFacts from "@/components/HouseFacts";
import EufemiaStory from "@/components/EufemiaStory";
import GalleryPreview from "@/components/GalleryPreview";
import FaqSection from "@/components/FaqSection";
import ReviewsSection from "@/components/ReviewsSection";
import OffersSignup from "@/components/OffersSignup";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { usePageSeo } from "@/hooks/usePageSeo";

/**
 * Portada corta y sin repeticiones (26/12/2026): qué es → datos → fotos → invierno
 * → historia → reseñas → dudas → reservar. Un único botón «Reservar» (el del menú).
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
          <GalleryPreview />
          <PlansCards />
          <WinterSection />
          <EufemiaStory />
          <ReviewsSection />
          <FaqSection />
          {/* <OffersSignup /> se activa cuando la lista de Brevo esté conectada */}
          <ContactForm />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
