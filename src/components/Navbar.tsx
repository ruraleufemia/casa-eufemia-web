import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Home, ImageIcon, Compass, Euro, Utensils, MapPin } from "lucide-react";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./LanguageSwitcher";
import { langOf, localizedPath } from "@/lib/locales";

const Navbar = () => {
  const { t } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (isMobileMenuOpen) {
      const originalOverflow = root.style.overflow;
      root.style.overflow = "hidden";
      return () => {
        root.style.overflow = originalOverflow;
      };
    }
  }, [isMobileMenuOpen]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMobileMenuOpen]);

  // Los enlaces apuntan al idioma de la página en la que estamos. Sin esto,
  // pinchar en "Gallery" desde la web inglesa te devolvía al español.
  const lang = langOf(location.pathname);
  const ruta = (path: string) => localizedPath(path, lang);

  const navLinks = [
    { name: t('nav.home'), path: ruta("/"), icon: Home },
    { name: t('nav.house'), path: ruta("/gallery"), icon: ImageIcon },
    { name: t('nav.todo'), path: `${ruta("/planes-a-medida")}#que-hacer`, icon: Compass },
    { name: t('nav.eat'), path: `${ruta("/planes-a-medida")}#donde-comer`, icon: Utensils },
    { name: t('nav.meet'), path: ruta("/casa-rural-centro-de-espana"), icon: MapPin },
    { name: t('nav.pricing'), path: ruta("/pricing"), icon: Euro },
  ];

  const isActive = (path: string) => `${location.pathname}${location.hash}` === path;

  // Desde que la portada lleva la foto al lado del texto, todas las páginas
  // tienen fondo claro: la barra va siempre en sólido, nunca en blanco sobre foto.
  const isWhiteBackgroundPage = true;
  const shouldShowSolidBackground = isMobileMenuOpen || isScrolled || isWhiteBackgroundPage;

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          // Azul de la casa, igual que la barra de abajo (lo pidió Silvia).
          "bg-primary shadow-md"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex items-center justify-between h-20 md:h-24">
            <Link
              to={ruta("/")}
              className={`whitespace-nowrap text-base sm:text-2xl md:text-3xl font-display font-light tracking-wide transition-all duration-300 ${
                "text-primary-foreground"
              } hover:opacity-80`}
            >
              Casa Rural Eufemia
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden xl:flex items-center gap-5 2xl:gap-7">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`flex whitespace-nowrap items-center gap-2 text-sm font-light tracking-wider 2xl:tracking-widest uppercase transition-all duration-300 relative group ${
                      isActive(link.path) ? "text-white" : "text-white/80 hover:text-white"
                    }`}
                  >
                    <Icon size={18} strokeWidth={1.5} className="hidden 2xl:block" />
                    <span>{link.name}</span>
                    <span
                      className={`absolute -bottom-1 left-0 h-[1px] transition-all duration-300 ${
                        "bg-secondary"
                      } ${
                        isActive(link.path) ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </Link>
                );
              })}
              {/* Lleva a la parte de "Reservar" de la página de precios. */}
              <Link
                to={`${ruta("/pricing")}#reservar`}
                className="rounded-md bg-secondary px-5 py-2.5 text-sm font-medium uppercase tracking-widest text-secondary-foreground transition-colors hover:bg-secondary/90"
              >
                {lang === "en" ? "Book" : "Reservar"}
              </Link>
              <LanguageSwitcher isTransparent />
            </div>

            {/* Mobile: Language Switcher + Menu Button */}
            <div className="flex xl:hidden items-center gap-2">
              <Link
                to={`${ruta("/pricing")}#reservar`}
                className="rounded-md bg-secondary px-3 py-2 text-xs font-medium uppercase tracking-wider text-secondary-foreground"
              >
                {lang === "en" ? "Book" : "Reservar"}
              </Link>
              <LanguageSwitcher isTransparent />
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`transition-all duration-300 p-2 ${
                  "text-white"
                } hover:opacity-80`}
                aria-label="Toggle menu"
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-menu"
                aria-haspopup="menu"
              >
                {isMobileMenuOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation - Full Screen Overlay */}
      {isMobileMenuOpen && (
        <div 
          id="mobile-menu" 
          className="fixed inset-0 xl:hidden bg-card dark:bg-background z-[60] animate-fade-in"
        >
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(false)}
            className="absolute right-4 top-6 p-3 text-foreground"
            aria-label={lang === "en" ? "Close menu" : "Cerrar menú"}
          >
            <X size={28} strokeWidth={1.5} />
          </button>
          <div className="flex flex-col items-center justify-center h-full gap-7 px-6">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex flex-col items-center gap-3 text-lg font-light tracking-widest uppercase transition-all duration-300 ${
                    isActive(link.path)
                      ? "text-primary scale-110"
                      : "text-foreground hover:text-primary hover:scale-105"
                  }`}
                >
                  <Icon size={30} strokeWidth={1.5} />
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
