// src/components/Header.tsx

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Navbar from "./Navbar";
import useEmblaCarousel from "embla-carousel-react";
import { activities } from "../data/activities";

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

const universeNames = [
  "Ceniv Blog", "Ceniv News", "Ceniv Édition", "CENIV TV", "Ceniv Albeta Design", "Ceniv Pulse",
];

const universeSlides = universeNames.flatMap((name) => activities.filter((activity) => activity.name === name));

export default function Header() {
  const { locale, localizedPath } = useSiteLanguage();
  const english = locale === "en";
  const reducedMotion = useReducedMotion();
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [playing, setPlaying] = useState<boolean | null>(null);
  const [resumeAt, setResumeAt] = useState(0);
  const autoPlay = playing ?? !reducedMotion;

  useEffect(() => {
    if (!emblaApi || !autoPlay) return;
    const timer = window.setTimeout(() => emblaApi.scrollNext(), Math.max(5000, resumeAt - Date.now()));
    return () => window.clearTimeout(timer);
  }, [emblaApi, autoPlay, currentIndex, resumeAt]);

  const delayAutoplay = () => setResumeAt(Date.now() + 15000);
  const changeSlide = (direction: "previous" | "next") => {
    delayAutoplay();
    if (direction === "previous") emblaApi?.scrollPrev(Boolean(reducedMotion));
    else emblaApi?.scrollNext(Boolean(reducedMotion));
  };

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

        <section aria-labelledby="universe-heading" className="mx-auto mb-8 w-full max-w-2xl px-4 sm:mb-12 xl:mb-16">
          <h2 id="universe-heading" className="mb-3 text-center text-lg font-semibold text-white">
            {english ? "Our worlds" : "Nos univers"}
          </h2>
          <div ref={emblaRef} onPointerDownCapture={delayAutoplay} className="overflow-hidden rounded-2xl">
            <div className="flex touch-pan-y">
              {universeSlides.map((slide, index) => (
                <div key={slide.name} aria-hidden={index !== currentIndex} className="flex min-w-0 flex-[0_0_100%] items-center gap-3 rounded-2xl border border-white/25 bg-[#102831] p-3 sm:gap-5 sm:p-5">
                  <img src={slide.image} alt="" draggable={false} className="h-24 w-20 shrink-0 rounded-xl object-cover object-top sm:h-28 sm:w-40" />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-white sm:text-lg">{slide.name}</h3>
                    <p className="mt-1 text-sm text-white/90 sm:text-base">{english ? slide.en : slide.fr}</p>
                    {slide.url ? (
                      <a tabIndex={index === currentIndex ? 0 : -1} onFocus={delayAutoplay} href={slide.url} className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-3 text-sm font-semibold text-[#102831] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                        {english ? "Visit site" : "Visiter le site"} <span aria-hidden="true">↗</span>
                      </a>
                    ) : (
                      <span className="mt-2 inline-block rounded-full bg-[#FF8000] px-3 py-1 text-sm font-semibold text-[#24140A]">
                        {english ? "In development" : "En préparation"}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-3 flex items-center justify-center gap-3 text-sm text-white">
            <button type="button" aria-label={english ? "Previous activity" : "Activité précédente"} onClick={() => changeSlide("previous")} className="h-11 w-11 rounded-full border border-white/40 bg-[#102831] hover:bg-[#204350]">←</button>
            <span className="tabular-nums">{currentIndex + 1} / {universeSlides.length}</span>
            <button type="button" aria-label={english ? "Next activity" : "Activité suivante"} onClick={() => changeSlide("next")} className="h-11 w-11 rounded-full border border-white/40 bg-[#102831] hover:bg-[#204350]">→</button>
            <button type="button" onClick={() => setPlaying(!autoPlay)} className="min-h-11 rounded-full border border-white/40 bg-[#102831] px-3 hover:bg-[#204350]">
              {autoPlay ? "Pause" : english ? "Play" : "Reprendre"}
            </button>
          </div>
        </section>

        {/* Texte à droite */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-serif text-white text-sm font-semibold sm:text-base">{slide.title}</h4>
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
          className="font-serif text-white text-base sm:text-xl xl:text-4xl font-medium mb-7 xl:mb-12 text-center max-w-2xl px-4 xl:px-2"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          {english
            ? "CENIV shares news and opportunities with the African diaspora worldwide."
            : "CENIV partage l’actualité et les opportunités avec la diaspora africaine dans le monde."}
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