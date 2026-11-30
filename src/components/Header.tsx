// src/components/Header.tsx

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Navbar from "./Navbar";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

import Section2 from "./section_head/Section2";
import Section3 from "./section_head/Section3";
import Section4 from "./section_head/Section4";
import Section5 from "./section_head/Section5";
import Section6 from "./section_head/Section6";
import Section7 from "./section_head/Section7";
import Section8 from "./section_head/Section8";
import Section9 from "./section_head/Section9";
import Section10 from "./section_head/Section10";
import Section11 from "./section_head/Section11";
import Section12 from "./section_head/Section12";
import Section13 from "./section_head/Section13";
import Section14 from "./section_head/Section14";
import Section15 from "./section_head/Section15";
import Section17 from "./section_head/Section17";
import Section18 from "./section_head/Section18";
import { useSiteLanguage } from "../hooks/useSiteLanguage";

// Type pour les slides
interface CarouselSlide {
  img: string;
  title: string;
  text: string;
  link: string;
}

// Slides statiques (TV et Design)
const staticSlides: CarouselSlide[] = [
  {
    img: "/press/photos-video-hd/Studio-Ceniv-1.jpg",
    title: "TV",
    text: "Vidéos qui captivent, histoires qui résonnent.",
    link: "https://www.youtube.com/@CENIV-Diaspora"
  },
  {
    img: "/press/photos-video-hd/Ceniv-design.jpeg",
    title: "Design",
    text: "Esthétique audacieuse pour vos projets.",
    link: "/branch"
  }
];

export default function Header() {
  const { locale, localizedPath } = useSiteLanguage();
  const english = locale === "en";
  const slides: CarouselSlide[] = [
    { ...staticSlides[0], text: english ? "Videos about current affairs, personal journeys and entertainment." : staticSlides[0].text },
    { ...staticSlides[1], title: "Ceniv Albeta Design", text: english ? "Visual design for your projects." : staticSlides[1].text, link: localizedPath("/branch") },
    {
      img: "/press/photos-video-hd/Ceniv-&-Centrafric-Community.jpg",
      title: "Ceniv News",
      text: english ? "Follow Ceniv News on Facebook." : "Suivez Ceniv News sur Facebook.",
      link: "https://www.facebook.com/cenivnews"
    }
  ];
  
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { 
      loop: true,
      skipSnaps: false,
      dragFree: false
    },
    [Autoplay({ 
      delay: 4000, 
      stopOnInteraction: false,
      stopOnMouseEnter: true,
      playOnInit: true
    })]
  );
  
  // États avec valeurs par défaut sécurisées
  const [currentIndex, setCurrentIndex] = useState(0);
  const [bgPos, setBgPos] = useState(0);
  const headerRef = useRef<HTMLElement>(null);

  // --- EFFET PARALLAX DYNAMIQUE AVEC CLEANUP SÉCURISÉ ---
  useEffect(() => {
    let ticking = false;
    
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setBgPos(window.scrollY * 0.4);
          ticking = false;
        });
        ticking = true;
      }
    };
    
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // --- EMBLA CAROUSEL AVEC CLEANUP ROBUSTE ---
  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      try {
        setCurrentIndex(emblaApi.selectedScrollSnap());
      } catch (error) {
        console.warn('Embla selection error:', error);
      }
    };

    emblaApi.on("select", onSelect);
    onSelect(); // Initial call
    
    // Cleanup robuste
    return () => {
      try {
        emblaApi.off("select", onSelect);
      } catch (error) {
        console.warn('Embla cleanup error:', error);
      }
    };
  }, [emblaApi]);

  return (
    <header ref={headerRef} className="w-full min-h-screen relative overflow-hidden ">
      {/* Overlay */}
      <div className="absolute inset-0 bg-[#001822] opacity-80 z-5"></div>
      
      {/* Navbar en haut */}
      <div className="w-full z-20 relative">
        <Navbar />
      </div>

{/* Background image + overlay olive + PARALLAX dynamique */}
      <div
        className="
          absolute inset-0 w-full h-full
          bg-mobile-ceniv bg-contain
          tablet:bg-tablet-ceniv tablet:bg-contain
          laptop:bg-desktop-ceniv laptop:bg-contain
          bg-center bg-no-repeat
        "
        style={{
          backgroundPosition: `center ${bgPos}px`
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#001822] via-[#002a3a] to-[#001822] opacity-40"></div>
      </div>

      {/* Contenu du header */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen pt-8 pb-4">
        {/* Logo */}
        <motion.img
          src="https://r.mobirisesite.com/1844272/assets/images/photo-1543349689-727c21d183a6-h_mfpua919.jpg"
          alt="Logo CENIV"
          className="mx-auto mb-16 mt-32 w-28 h-28 object-cover"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7 }}
        />
        {/* Titre */}
        <motion.h1
          className="text-white font-serif font-bold text-[clamp(1.5rem,5vw,2.5rem)] xl:text-5xl mb-10 xl:mb-20 px-4 text-center"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {english ? "Welcome to CENIV" : "Bienvenue chez CENIV"}
        </motion.h1>

        {/* Carousel */}
        <div className="w-full flex flex-col items-center mb-16 px-4">
          <div className="relative w-full max-w-xl mx-auto">
            <div ref={emblaRef} className="overflow-hidden rounded-2xl">
              <div className="flex">
                {slides.map((slide, idx) => (
                  <div
                    key={`slide-${slide.title}-${idx}`}
                    className="min-w-full flex items-center px-3 sm:px-5 py-4 bg-[#23270094] rounded-2xl border-2 border-[#586102] hover:border-[#e1760a] transition-colors duration-300 cursor-pointer"
                    style={{ boxSizing: "border-box" }}
                  >
                    {/* Image à gauche */}
                    <img
                      src={slide.img}
                      alt={slide.title}
                      className="w-16 h-16 sm:w-28 sm:h-20 xl:w-[160px] xl:h-[112px] shrink-0 rounded-2xl object-cover mr-3 xl:mr-4"
                    />
                    {/* Texte à droite */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-serif text-white text-base font-semibold">{slide.title}</h4>
                      </div>
                      <p className="font-serif text-white text-sm sm:text-base">{slide.text}</p>
                    </div>
                    {/* Flèche avec transition douce - toujours présente pour éviter les rerenders */}
                    <div className={`flex flex-col justify-end items-end h-full ml-2 xl:ml-6 transition-opacity duration-300 ${idx === currentIndex ? 'opacity-100' : 'opacity-0'}`}>
                      <button
                        onClick={() => {
                          try {
                            window.location.assign(slide.link);
                          } catch (error) {
                            console.warn('Navigation error:', error);
                          }
                        }}
                        className="bg-transparent p-0 m-0 focus:outline-none"
                        aria-label={`${english ? "Explore" : "Voir plus sur"} ${slide.title}`}
                        disabled={idx !== currentIndex}
                      >
                        <img
                          src="/assets/ico/fleche-courbe.png"
                          alt="Flèche"
                          className="w-6 h-6 xl:w-8 xl:h-8"
                          draggable={false}
                        />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Texte d'accroche et bouton après le carousel */}
        <motion.p
          className="font-serif text-white text-base sm:text-xl xl:text-4xl font-medium mb-12 text-center max-w-2xl px-4 xl:px-2"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          {english
            ? "CENIV connects the African diaspora with information and opportunities, wherever you live."
            : "CENIV rapproche la diaspora africaine de l’information et des opportunités, où qu’elle vive."}
        </motion.p>
        <motion.a
          href={localizedPath("/branch")}
          className="inline-block bg-[#1834ebb5] text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:bg-[#ba4b0bce] transition mb-16"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          {english ? "Explore our activities" : "Découvrir les activités"}
        </motion.a>
      </div>

      <Section2 />
      <Section3 />
      <Section4 />
      <Section5 />
      <Section6 />
      <Section7 />
      <Section8 />
      <Section9 />
      <Section10 />
      <Section11 />
      <Section12 />
      <Section13 />
      <Section14 />
      <Section15 />
      <Section17 />
      <Section18 />
    </header>
  );
}