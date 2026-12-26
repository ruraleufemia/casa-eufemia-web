import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { altFor, galleryImages } from "@/data/galleryImages";
import { useLocalePath } from "@/hooks/useLocalePath";

// Fotos que no salen en ningún otro bloque de la portada, para no repetir.
const PORTADA = ["patio-arbol-mesa-piedra", "patio-rosales", "dormitorio-matrimonio", "dormitorio-dos-camas", "cocina-equipada", "bano-ducha-ras-de-suelo"];

const GalleryPreview = () => {
  const { t, i18n } = useTranslation();
  const ruta = useLocalePath();
  const images = PORTADA.map((nombre) => galleryImages.find((i) => i.src.includes(`/${nombre}.`))!);

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-light tracking-tight text-foreground mb-6">
            {t('gallery.title')}
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto font-light">
            {t('gallery.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 mb-10">
          {images.map((image, index) => (
            <div
              key={image.src}
              className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 animate-fade-in cursor-pointer"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={image.src}
                  srcSet={image.srcSmall ? `${image.srcSmall} 800w, ${image.src} ${image.width}w` : undefined}
                  alt={altFor(image, i18n.language)}
                  loading="lazy"
                  decoding="async"
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="p-6">
                  <h3 className="text-primary-foreground text-lg font-display font-light tracking-wide">
                    {altFor(image, i18n.language)}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link to={ruta("/gallery")}>
            <Button
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground group font-light"
            >
              {t('gallery.viewMore')}
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} strokeWidth={1.5} />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default GalleryPreview;
