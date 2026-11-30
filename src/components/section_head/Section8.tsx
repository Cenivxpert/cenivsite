// src/components/section_head/Section8.tsx

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";


import { activities } from "../../data/activities";

const priority = ["Ceniv Blog", "Ceniv News", "Ceniv Édition"];
const slides = [
  ...priority.flatMap(name => activities.filter(activity => activity.name === name)),
  ...activities.filter(activity => !priority.includes(activity.name)),
];
import { useSiteLanguage } from "../../hooks/useSiteLanguage";

export default function Section8() {
  const { locale } = useSiteLanguage();
  const english = locale === "en";
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    loop: true,
    align: "center"
  });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const pauseAfterInteraction = useRef<() => void>(() => {});

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    emblaApi.on("select", onSelect);
    onSelect(); // Définir l'index initial

    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi || prefersReducedMotion) return;

    let timer: number | undefined;
    let dragging = false;

    function schedule(delay: number) {
      window.clearTimeout(timer);
      if (dragging || document.hidden) return;

      timer = window.setTimeout(() => {
        emblaApi?.scrollNext();
        schedule(5000);
      }, delay);
    }

    function onPointerDown() {
      dragging = true;
      window.clearTimeout(timer);
    }

    function onPointerUp() {
      dragging = false;
      schedule(15000);
    }

    function onVisibilityChange() {
      if (document.hidden) dragging = false;
      schedule(15000);
    }

    pauseAfterInteraction.current = () => schedule(15000);
    emblaApi.on("pointerDown", onPointerDown);
    emblaApi.on("pointerUp", onPointerUp);
    document.addEventListener("visibilitychange", onVisibilityChange);
    schedule(5000);

    return () => {
      window.clearTimeout(timer);
      pauseAfterInteraction.current = () => {};
      emblaApi.off("pointerDown", onPointerDown);
      emblaApi.off("pointerUp", onPointerUp);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [emblaApi, prefersReducedMotion]);

  const scrollPrev = () => {
    pauseAfterInteraction.current();
    if (emblaApi) {
      emblaApi.scrollPrev();
    }
  };

  const scrollNext = () => {
    pauseAfterInteraction.current();
    if (emblaApi) {
      emblaApi.scrollNext();
    }
  };

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">

      {/* Content */}
      <div className="relative z-20 w-full  mx-auto px-2 py-20">
        <div className="content-wrapper">
          {/* Title & Description */}
          <div className="title-wrapper mb-16 flex flex-col items-center">
            <motion.h2
              className="font-serif text-white text-5xl md:text-6xl font-bold mb-6 text-center"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              {english ? "Our Activities" : "Nos Univers"}
            </motion.h2>
            <div className="text-wrapper w-full">
              <motion.p
                className="font-serif text-white text-base sm:text-lg lg:text-2xl text-center w-full md:w-1/2 mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
              >
                {english ? "Explore the six activities of CENIV." : "Découvrez les six activités de CENIV."}
              </motion.p>
            </div>
          </div>
          {/* Carousel */}
          <div className="slider-wrapper">
            <div className="embla embla-section8 relative">
              <div className="embla__viewport embla__viewport-section8" ref={emblaRef}>
                <div className="embla__container embla__container-section8">
                  {slides.map((slide, idx) => (
                    <div
                      key={slide.name}
                      aria-hidden={idx !== selectedIndex}
                      className="embla__slide slider-image item flex justify-center items-center min-w-full"
                    >
                      <div className="slide-content w-full flex flex-col md:flex-row items-center justify-center">
                        <div className="item-wrapper flex flex-col md:flex-row items-center w-full">
                          <div className="item-content flex flex-col items-center md:items-start text-left md:ml-4 lg:ml-2 xl:ml-0">  {/* Sortir de la boîte */}
                            <h4 
                              className="item-title font-section8 text-white text-2xl md:text-3xl font-medium mb-2 text-center md:text-left"
                              style={{ lineHeight: '1.8' }}
                            >{slide.name}</h4>
                            <p className="mb-3 px-3 text-center md:text-left">{english ? slide.en : slide.fr}</p>
                            {slide.url ? (
                              <a className="mb-4 px-3 text-[#D4A373] underline" href={slide.url} onClick={() => pauseAfterInteraction.current()} tabIndex={idx === selectedIndex ? 0 : -1}>{english ? "Explore" : "Découvrir"} {slide.name}</a>
                            ) : (
                              <span className="mb-4 px-3 text-white/75">{english ? "In development" : "En préparation"}</span>
                            )}
                          </div>
                          <div className="item-img -mb-4 w-full md:w-3/5 relative">
                            <div className="item-wrap p-1 md:p-3 border-2 border-[#D4A373] rounded-3xl shadow-lg">
                              <div className="activity-thumbnail overflow-hidden rounded-xl">
                              <img
                                src={slide.image}
                                loading="lazy"
                                alt=""
                                className={`block w-full ${slide.image.startsWith("/assets/activities/") ? "activity-page-capture h-auto" : "h-full object-cover"}`}
                              />
                              </div>
                            </div>
                            {/* Shadow gradient overlay */}
                            <div
                              className="absolute -bottom-2 left-0 w-full h-3/5 rounded-xl pointer-events-none"
                              style={{
                                background:
                                  "linear-gradient(0deg, #001822 35%, transparent 98%)",
                              }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-4 flex justify-center gap-4 xl:contents">
                <button
                  className="embla__button embla__button--prev xl:absolute xl:-left-28 xl:top-1/2 xl:-translate-y-1/2 w-12 h-12 bg-[#1D2200] text-white rounded-full flex justify-center items-center shadow-lg hover:scale-105 transition"
                  onClick={scrollPrev}
                  aria-label={english ? "Previous" : "Précédent"}
                >
                  <span className="mobi-mbri mobi-mbri-left mbr-iconfont text-2xl">
                    &#8592;
                  </span>
                </button>
                <button
                  className="embla__button embla__button--next xl:absolute xl:-right-28 xl:top-1/2 xl:-translate-y-1/2 w-12 h-12 bg-[#1D2200] text-white rounded-full flex justify-center items-center shadow-lg hover:scale-105 transition"
                  onClick={scrollNext}
                  aria-label={english ? "Next" : "Suivant"}
                >
                  <span className="mobi-mbri mobi-mbri-right mbr-iconfont text-2xl">
                    &#8594;
                  </span>
                </button>
              </div>
            </div>
          </div>
          {/* Exemple : Indicateurs de slides */}
          <div className="flex justify-center mt-4 space-x-2">
            {slides.map((slide, index) => (
              <button
                key={slide.name}
                aria-label={slide.name}
                aria-pressed={selectedIndex === index}
                className={`w-8 h-8 rounded-full border-[10px] border-[#001822] transition-colors ${
                  selectedIndex === index 
                    ? "bg-[#D4A373]" 
                    : "bg-white/30"
                }`}
                onClick={() => {
                  pauseAfterInteraction.current();
                  emblaApi?.scrollTo(index);
                }}
              />
            ))}
          </div>
        </div>
      </div>
      {/* Responsive styles spécifiques à Section8 */}
      <style>{`
        /* Desktop par défaut */
        .embla-section8 { padding-left: 0%; padding-right: 6%; }
        .embla-section8 .embla__viewport { overflow: hidden; width: 100%; }
        .embla-section8 .embla__container { display: flex; }
        .embla-section8 .embla__slide { min-width: 100%; max-width: 100%; }
        .embla-section8 .item-content { width: 50%; }
        .embla-section8 .item-img { width: 45%; }
        .embla-section8 .activity-thumbnail { height: 360px; }

        /* Tablette uniquement (768px à 992px) */
        @media (min-width: 768px) and (max-width: 992px) { 
          .embla-section8 { padding-left: 19%; padding-right: 0%; }
          .embla-section8 .item-content { 
            width: 40%; 
            margin-left: 0%;
            margin-right: -8%;
            min-width: 25%;
            flex-shrink: 2;
          }
          .embla-section8 .item-img { width: 60%; }
        }

        /* Mobile (moins de 768px) */
        @media (max-width: 767px) { 
          .embla-section8 { padding-left: 0; padding-right: 0; }
          .embla-section8 .item-content { width: 100%; }
          .embla-section8 .item-img { width: 100%; }
          .embla-section8 .activity-thumbnail > img.activity-page-capture {
            width: 100%;
            height: auto !important;
            max-height: none !important;
          }
          .embla-section8 .activity-thumbnail { height: 300px; }
        }
      `}</style>
    </section>
  );
}