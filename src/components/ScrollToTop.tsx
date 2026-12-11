import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // Si la dirección lleva ancla (/pricing#disponibilidad), se va directa
    // a ella. La página puede tardar un poco en pintarse (se carga aparte y el
    // calendario pide las fechas), así que se reintenta unos instantes y se
    // vuelve a colocar cuando ya está todo, para que no se quede a medias.
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      let tries = 0;
      let found = false;
      const timer = window.setInterval(() => {
        tries += 1;
        const target = document.getElementById(id);
        if (target) {
          found = true;
          target.scrollIntoView({ behavior: "auto", block: "start" });
        }
        // Unas 2,5 s en total: basta para que cargue la página y el calendario.
        if (tries >= 25 || (found && tries >= 12)) window.clearInterval(timer);
      }, 100);
      return () => window.clearInterval(timer);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
