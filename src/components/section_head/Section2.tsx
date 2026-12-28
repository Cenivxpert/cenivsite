// src/components/section_head/Section2.tsx

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";

import { useSiteLanguage } from "../../hooks/useSiteLanguage";

export default function Section2() {
  const { locale, localizedPath } = useSiteLanguage();
  const english = locale === "en";
  const arabic = locale === "ar";
  const backgroundRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  useEffect(() => {
    const layer = backgroundRef.current;
    if (!layer || reducedMotion) return;
    let frame = 0;
    const handleScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        layer.style.backgroundPosition = `center ${window.scrollY * 0.4}px`;
        frame = 0;
      });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frame) window.cancelAnimationFrame(frame);
      layer.style.backgroundPosition = "center 0px";
    };
  }, [reducedMotion]);

  return (
    <section
      className="relative w-full min-h-[clamp(18rem,42svh,28rem)] lg:min-h-[clamp(23rem,55svh,35rem)] xl:min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image + Overlay + Parallax */}
      <div
        ref={backgroundRef}
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage:
            "url('https://r.mobirisesite.com/1844272/assets/images/g2d0682af82af162c67166596daa8-h_mfpw9mng.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center 0px",
          zIndex: 0,
        }}
      />
      <div className="absolute inset-0 bg-black opacity-60 z-10"></div>

      {/* Contenu principal */}
      <div className="relative z-20 w-full flex flex-col items-center justify-center px-4 py-8 lg:py-0 text-center">
        <motion.h1
          className="font-serif text-white text-[clamp(1.875rem,7vw,4rem)] xl:text-8xl font-bold mb-2 leading-none"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          {arabic ? "ما يدفعنا للعمل" : english ? "What drives us" : "Notre ADN"}
        </motion.h1>

        <motion.p
          className="font-serif text-white text-base sm:text-xl xl:text-2xl mb-8 max-w-3xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          {arabic ? "رسالتنا ورؤيتنا وقيمنا." : english ? "Our mission, vision and values." : "Notre mission, notre vision et nos valeurs."}
        </motion.p>

        <motion.p
          className="font-serif text-white text-base sm:text-xl xl:text-4xl font-normal leading-relaxed xl:leading-loose max-w-3xl mb-0 mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {arabic ? "نسهّل وصول الجاليات الأفريقية إلى المعلومات والفرص." : english ? "We make information and opportunities easier to find for the African diaspora." : "Nous facilitons l’accès à l’information et aux opportunités pour la diaspora africaine."}
        </motion.p>

        <div className="mbr-section-btn text-center mt-7 mb-8 lg:mt-12 lg:mb-16">
          <Link
            className="btn btn-primary bg-[#D4A373] text-[#1D2200] px-8 py-4 rounded-full font-semibold shadow-lg hover:bg-[#ba4b0bce] transition"
            to={localizedPath('/about')}
          >
            {arabic ? "قصتنا" : english ? "Our story" : "Notre Histoire"}
          </Link>
        </div>
      </div>
    </section>
  );
}