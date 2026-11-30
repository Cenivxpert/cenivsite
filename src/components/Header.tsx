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

const universeActions = [
  ["Ceniv Blog", "", "", "#13142e", "#7c4fe0"],
  ["Ceniv News", "Lire les actualités", "Read the news", "#271e11", "#c48a27"],
  ["Ceniv Édition", "Explorer les guides", "Browse the guides", "#142821", "#609176"],
  ["CENIV TV", "Voir les vidéos", "Watch the videos", "#2a161e", "#d34768"],
  ["Ceniv Albeta Design", "Voir les créations", "View the designs", "#102433", "#379ccc"],
  ["Ceniv Pulse", "Ouvrir Pulse", "Open Pulse", "#1a1936", "#6366e9"],
];

const universeSlides = universeActions.flatMap(([name, actionFr, actionEn, background, accent]) =>
  activities.filter((activity) => activity.name === name).map((activity) => ({ ...activity, actionFr, actionEn, background, accent })),
);

const officialChannels = [
  { name: "X / Twitter", url: "https://twitter.com/ceniv", icon: "/assets/ico/icone_réseaux/ico/twitter_logo.ico" },
  { name: "LinkedIn", url: "https://www.linkedin.com/company/ceniv-design-digital-communication", icon: "/assets/ico/icone_réseaux/ico/linkedin_logo.ico" },
  { name: "YouTube", url: "https://www.youtube.com/@CENIV-Diaspora", icon: "/assets/ico/icone_réseaux/ico/youtube_logo.ico" },
  { name: "Facebook · News", url: "https://www.facebook.com/cenivnews", icon: "/assets/ico/icone_réseaux/ico/facebook_logo.ico" },
  { name: "Facebook · Albeta Design", url: "https://www.facebook.com/CenivAlbetaDesign/", icon: "/assets/ico/icone_réseaux/ico/facebook_logo.ico" },
  { name: "Instagram", url: "https://www.instagram.com/ceniv_official/", icon: "/assets/ico/icone_réseaux/ico/instagram_logo_icon_186894.ico" },
];

export default function Header() {
  const { locale, localizedPath } = useSiteLanguage();
  const english = locale === "en";
  const reducedMotion = useReducedMotion();
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [resumeAt, setResumeAt] = useState(0);
  const [focusWithin, setFocusWithin] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (!emblaApi || reducedMotion || focusWithin || hovered) return;
    const timer = window.setTimeout(() => emblaApi.scrollNext(), Math.max(10000, resumeAt - Date.now()));
    return () => window.clearTimeout(timer);
  }, [emblaApi, reducedMotion, focusWithin, hovered, currentIndex, resumeAt]);

  const delayAutoplay = () => setResumeAt(Date.now() + 15000);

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

        <section
          aria-labelledby="universe-heading"
          onFocus={() => setFocusWithin(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setFocusWithin(false);
          }}
          onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
          onPointerLeave={() => setHovered(false)} className="mx-auto mb-8 w-full max-w-2xl px-4 sm:mb-12 xl:mb-16">
          <h2 id="universe-heading" className="mb-3 text-center text-lg font-semibold text-white">
            {english ? "Our worlds" : "Nos univers"}
          </h2>
          <div ref={emblaRef} onPointerDownCapture={delayAutoplay} className="overflow-hidden rounded-2xl">
            <div className="flex touch-pan-y">
              {universeSlides.map((slide, index) => (
                <div key={slide.name} aria-hidden={index !== currentIndex} className="flex min-w-0 flex-[0_0_100%] items-center gap-3 rounded-2xl border p-3 sm:gap-5 sm:p-5" style={{ backgroundColor: slide.background, borderColor: `${slide.accent}80`, backgroundImage: `radial-gradient(ellipse at top right, ${slide.accent}55, transparent 72%)` }}>
                  <img src={slide.image} alt="" draggable={false} className="h-24 w-20 shrink-0 rounded-xl object-cover object-top sm:h-28 sm:w-40" />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-white sm:text-lg">{slide.name}</h3>
                    <p className="mt-1 text-sm text-white/90 sm:text-base">{english ? slide.en : slide.fr}</p>
                    {slide.url ? (
                      <a tabIndex={index === currentIndex ? 0 : -1} href={slide.url} className="mt-2 inline-flex min-h-11 items-center max-w-full gap-2.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#15172e] shadow-md hover:bg-white/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                        <span aria-hidden="true" className="inline-grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#9DE7B1] text-base leading-none text-[#16452A]">↗</span>
                        {english ? slide.actionEn : slide.actionFr}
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
          <fieldset className="mt-2 flex justify-center">
            <legend className="sr-only">{english ? "Select an activity" : "Choisir une activité"}</legend>
            {universeSlides.map((slide, index) => (
              <label key={slide.name} className="grid h-11 w-10 cursor-pointer place-items-center">
                <input
                  type="radio"
                  name="home-activity"
                  aria-label={slide.name}
                  checked={index === currentIndex}
                  onClick={delayAutoplay}
                  onChange={() => {
                    delayAutoplay();
                    emblaApi?.scrollTo(index, Boolean(reducedMotion));
                  }}
                  className="peer sr-only"
                />
                <span aria-hidden="true" className={`h-3 w-3 rounded-full border peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-white ${slide.url ? "border-white bg-[#102831] peer-checked:border-[#9DE7B1] peer-checked:bg-[#9DE7B1]" : "border-[#FF8000] bg-[#FF8000]/25 peer-checked:bg-[#FF8000]"}`} />
              </label>
            ))}
          </fieldset>
        </section>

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

      <nav aria-label={english ? "Official CENIV platforms" : "Plateformes officielles de CENIV"} className="relative border-y border-white/15 bg-[#082630]">
        <div className="mx-auto flex max-w-6xl items-center overflow-x-auto px-4 py-2 sm:px-6">
          <motion.ul
            className="mx-auto flex w-max shrink-0 items-center gap-3 sm:gap-5"
            initial={reducedMotion ? false : { opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: reducedMotion ? 0 : 0.45 }}
          >
            {officialChannels.map(({ name, url, icon }) => (
              <li key={url} className="shrink-0">
                <a href={url} className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full px-3 text-sm font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white">
                  <img src={icon} alt="" width={20} height={20} loading="lazy" className="h-5 w-5 object-contain" />
                  {name}
                </a>
              </li>
            ))}
          </motion.ul>
        </div>
      </nav>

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