// src/components/section_head/Section3.tsx

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";

import { useSiteLanguage } from "../../hooks/useSiteLanguage";

export default function Section3() {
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
        layer.style.backgroundPosition = `center ${window.scrollY * 0.3}px`;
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
      className="relative w-full xl:min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image + Overlay + Parallax */}
      <div
        ref={backgroundRef}
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage:
            "url('https://r.mobirisesite.com/1844272/assets/images/g42c20c3ccd6a0cdcb11767e967e8-h_mg04tzia.jpg')",
          backgroundSize: "contain",
          backgroundPosition: "center 0px",
          zIndex: 0,
        }}
      />
      <div className="absolute inset-0 bg-[#060606] opacity-70 z-10"></div>

      {/* Content */}
      <div className="relative z-20 w-full flex flex-col md:flex-row items-center justify-center container mx-auto py-6 sm:py-8 lg:py-20 px-4">
        {/* Text Card */}
        <div className="w-full md:w-1/2 flex flex-col items-start justify-center px-0 py-4 sm:px-4 lg:px-8 lg:py-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="w-full"
          >
            <h2 className="font-serif text-white text-4xl md:text-5xl font-bold mb-6">
              {arabic ? "مستعدون للإبداع؟" : english ? "Ready to create?" : "Prêt à Créer?"}
            </h2>
            <div className="text-wrapper">
              <p className="font-serif text-white text-base sm:text-lg lg:text-2xl mb-6">
                {arabic ? "هل لديك مشروع أو ترغب في التعاون؟ لنتحدث." : english ? "Have a project or want to collaborate? Let’s talk." : "Un projet ou une envie de collaborer ? Parlons-en."}
              </p>
            </div>
            <div className="mbr-section-btn mt-2">
              <Link
                className="btn btn-primary bg-[#D4A373] text-[#1D2200] px-8 py-4 rounded-full font-semibold shadow-lg hover:bg-[#ba4b0bce] transition"
                to={localizedPath('/contact')}
              >
                {arabic ? "تواصل معنا" : english ? "Contact us" : "Contactez-nous"}
              </Link>
            </div>
          </motion.div>
        </div>
        {/* Image Card */}
        <div className="w-full md:w-1/2 flex items-center justify-center px-0 py-4 sm:px-4 lg:px-8 lg:py-8">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="image-wrapper w-full flex items-center justify-center"
          >
            <img loading="lazy" decoding="async"
              src="https://r.mobirisesite.com/1844272/assets/images/photo-1561382781-76dd6a2ce0b6.jpeg"
              alt="Création"
              className="rounded-xl object-cover w-full h-[clamp(15rem,70vw,22.5rem)] md:h-[360px] xl:h-[480px] shadow-lg"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}