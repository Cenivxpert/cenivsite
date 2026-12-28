// src/components/Header.tsx

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import useEmblaCarousel from "embla-carousel-react";
import { activities } from "../data/activities";
import activitySeo from "../data/activity-seo.json";

import Section2 from "./section_head/Section2";
import Section3 from "./section_head/Section3";
import Section7 from "./section_head/Section7";
import Section10 from "./section_head/Section10";
import Section11 from "./section_head/Section11";
import Section12 from "./section_head/Section12";
import ClientProjects from "./section_head/ClientProjects";
import Section13 from "./section_head/Section13";
import Section15 from "./section_head/Section15";
import Section17 from "./section_head/Section17";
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

const arabicUniverses: Record<string, { description: string; action: string }> = {
  "Ceniv Blog": { description: "موارد للدراسة والعمل وريادة الأعمال.", action: "" },
  "Ceniv News": { description: "أخبار الجاليات الأفريقية وبلدانها الأصلية.", action: "اقرأ الأخبار" },
  "Ceniv Édition": { description: "أدلّة رقمية للسفر واكتشاف وجهات جديدة.", action: "تصفّح الأدلة" },
  "CENIV TV": { description: "فيديوهات وقصص عن الجاليات الأفريقية.", action: "شاهد الفيديوهات" },
  "Ceniv Albeta Design": { description: "تصميم بصري وهوية إبداعية.", action: "شاهد الأعمال" },
  "Ceniv Pulse": { description: "مساعد لإدارة شبكات التواصل وتحليل الأداء.", action: "افتح Pulse" },
};

const MotionLink = motion.create(Link);

export default function Header() {
  const { locale, localizedPath } = useSiteLanguage();
  const english = locale === "en";
  const arabic = locale === "ar";
  const reducedMotion = useReducedMotion();
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", loop: true, direction: arabic ? "rtl" : "ltr" });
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

  const backgroundRef = useRef<HTMLDivElement>(null);

  // Keep the parallax effect without re-rendering every homepage section on scroll.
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
    <header className="relative min-h-screen w-full overflow-clip md:overflow-hidden">
      {/* Overlay */}
      <div className="absolute inset-0 bg-[#001822] opacity-80 z-5"></div>
      
      {/* Navbar en haut */}
      <div className="w-full z-20 relative">
        <Navbar />
      </div>

{/* Background image + overlay olive + PARALLAX dynamique */}
      <div
        ref={backgroundRef}
        className="
          absolute inset-0 w-full h-full
          bg-mobile-ceniv bg-contain
          tablet:bg-tablet-ceniv tablet:bg-contain
          laptop:bg-desktop-ceniv laptop:bg-contain
          bg-center bg-no-repeat
        "
        style={{
          backgroundPosition: "center 0px"
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#001822] via-[#002a3a] to-[#001822] opacity-40"></div>
      </div>

      {/* Contenu du header */}
      <div className="relative z-10 flex flex-col items-center justify-center lg:min-h-screen pt-6 lg:pt-8 pb-4">
        {/* Logo */}
        <motion.img
          src="/assets/image/ceniv-chameleon-header-360.webp"
          alt="Logo CENIV"
          className="mx-auto mb-7 mt-16 lg:mb-16 lg:mt-32 w-28 h-28 object-cover"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7 }}
        />
        {/* Titre */}
        <motion.h1
          className="text-white font-serif font-bold text-[clamp(1.5rem,5vw,2.5rem)] xl:text-5xl mb-6 lg:mb-10 xl:mb-20 px-4 text-center"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {arabic ? "مرحبًا بكم في CENIV" : english ? "Welcome to CENIV" : "Bienvenue chez CENIV"}
        </motion.h1>

        <section
          aria-labelledby="universe-heading"
          onFocus={() => setFocusWithin(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setFocusWithin(false);
          }}
          onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
          onPointerLeave={() => setHovered(false)} className="mx-auto mb-5 w-full max-w-2xl px-4 lg:mb-12 xl:mb-16">
          <h2 id="universe-heading" className="mb-3 text-center text-lg font-semibold text-white">
            {arabic ? "مجالاتنا" : english ? "Our worlds" : "Nos univers"}
          </h2>
          <div ref={emblaRef} dir={arabic ? "rtl" : "ltr"} onPointerDownCapture={delayAutoplay} className="overflow-hidden rounded-2xl">
            <div className="flex touch-pan-y">
              {universeSlides.map((slide, index) => (
                <div key={slide.name} aria-hidden={index !== currentIndex} className="min-w-0 flex-[0_0_91%] pr-2 sm:flex-[0_0_100%] sm:pr-0">
                  <article className="relative isolate flex h-full min-h-44 items-end overflow-hidden rounded-2xl border px-4 pb-3 pt-14 sm:min-h-48 sm:px-6 sm:pb-4" style={{ backgroundColor: slide.background, borderColor: `${slide.accent}90` }}>
                    <img src={slide.image} srcSet={slide.name === "Ceniv Blog" ? "/assets/image/ceniv-actu-blog-800.webp 800w, /assets/image/ceniv-actu-blog-1200.webp 1200w, /assets/image/ceniv-actu-blog.webp 1900w" : undefined} sizes={slide.name === "Ceniv Blog" ? "(max-width: 639px) 90vw, 640px" : undefined} alt="" draggable={false} loading={index === 0 ? "eager" : "lazy"} decoding="async" className="absolute inset-0 -z-20 h-full w-full object-cover object-top" />
                    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-[#001822]/5 via-[#001822]/85 to-[#001822]" />
                    <div className="min-w-0 text-white">
                      <div aria-hidden="true" className="mb-2 h-0.5 w-9 rounded-full" style={{ backgroundColor: slide.accent }} />
                      <h3 className="text-lg font-bold italic leading-tight sm:text-xl">{slide.name}</h3>
                      <p className="mt-1 text-sm leading-snug text-white sm:text-base">{arabic ? arabicUniverses[slide.name]?.description ?? slide.fr : english ? slide.en : slide.fr}</p>
                      {slide.url ? (
                        <a tabIndex={index === currentIndex ? 0 : -1} href={slide.url} className="mt-1 inline-flex min-h-11 max-w-full items-center gap-2 rounded-full bg-white px-3 text-sm font-semibold text-[#15172e] hover:bg-[#ba4b0bce] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                          <span aria-hidden="true" className="inline-grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#9DE7B1] text-base leading-none text-[#16452A]">↗</span>
                          {arabic ? arabicUniverses[slide.name]?.action ?? slide.actionFr : english ? slide.actionEn : slide.actionFr}
                        </a>
                      ) : (
                        <span className="mt-2 inline-block text-xs font-semibold text-[#ffc17d]">
                          {arabic ? "قيد الإعداد" : english ? "In development" : "En préparation"}
                        </span>
                      )}
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
          <fieldset className="mt-2 flex justify-center">
            <legend className="sr-only">{arabic ? "اختر نشاطًا" : english ? "Select an activity" : "Choisir une activité"}</legend>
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
          className="font-serif text-white text-base sm:text-xl xl:text-4xl font-medium mb-5 lg:mb-7 xl:mb-12 text-center max-w-2xl px-4 xl:px-2"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          {activitySeo.home[locale]}
        </motion.p>
        <MotionLink
          to={localizedPath("/branch")}
          className="inline-block bg-[#D4A373] text-[#1D2200] px-6 py-3 rounded-full font-semibold shadow-lg hover:bg-[#ba4b0bce] transition mb-8 lg:mb-16"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          {arabic ? "اكتشف أنشطتنا" : english ? "Explore our activities" : "Découvrir les activités"}
        </MotionLink>
      </div>

      <Section2 />
      <Section3 />
      <Section12 />
      <ClientProjects />
      <Section7 />
      <Section10 />
      <Section11 />
      <Section13 />
      <Section15 />
      <Section17 />
    </header>
  );
}