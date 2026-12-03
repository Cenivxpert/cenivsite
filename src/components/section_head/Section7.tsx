// src/components/section_head/Section7.tsx

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import useEmblaCarousel from "embla-carousel-react";

import { useSiteLanguage } from "../../hooks/useSiteLanguage";

const slides = [
  {
    img: "https://r.mobirisesite.com/1844272/assets/images/photo-1571107983363-e9591aa18639.jpeg",
    title: "Mission",
    arTitle: "الرسالة",
    enTitle: "Mission",
    text: "Rendre l’information et les opportunités plus accessibles à la diaspora africaine.",
    arText: "نسهّل وصول الجاليات الأفريقية إلى المعلومات والفرص.",
    enText: "Make information and opportunities easier to find for the African diaspora.",
  },
  {
    img: "https://r.mobirisesite.com/1844272/assets/images/photo-1694098255907-a9e4a6ce96e2.jpeg",
    title: "Vision",
    arTitle: "الرؤية",
    enTitle: "Vision",
    text: "Devenir un acteur de référence du numérique en Afrique.",
    arText: "نسعى لأن نصبح مرجعًا في القطاع الرقمي الأفريقي.",
    enText: "Become a leading name in Africa’s digital sector.",
  },
  {
    img: "https://r.mobirisesite.com/1844272/assets/images/photo-1707914688546-5e9499a95d92.jpeg",
    title: "Valeurs",
    arTitle: "القيم",
    enTitle: "Values",
    text: "Intégrité, audace et collaboration guident notre travail.",
    arText: "النزاهة والجرأة والتعاون تقود عملنا.",
    enText: "Integrity, boldness and collaboration guide our work.",
  },
  {
    img: "https://r.mobirisesite.com/1844272/assets/images/photo-1518106483637-3370c2448997.jpeg",
    title: "Histoire",
    arTitle: "القصة",
    enTitle: "History",
    text: "CENIV est né de l’expérience d’un étudiant à l’étranger. Découvrez son histoire sur la page À propos.",
    arText: "بدأت CENIV من تجربة طالب في الخارج. اكتشفوا قصتها في صفحة من نحن.",
    enText: "CENIV grew out of a student’s experience abroad. Learn its story on the About page.",
  },
  {
    img: "https://r.mobirisesite.com/1844272/assets/images/photo-1724339289597-6d562f096dad.jpeg",
    title: "Activités",
    arTitle: "الأنشطة",
    enTitle: "Activities",
    text: "Découvrez Ceniv Blog, Ceniv News, Ceniv Édition, CENIV TV, Ceniv Albeta Design et Ceniv Pulse.",
    arText: "تعرّفوا على مدونة Ceniv وأخبارها وأدلتها وفيديوهاتها وتصاميمها وأداة Ceniv Pulse.",
    enText: "Explore Ceniv Blog, Ceniv News, Ceniv Édition, CENIV TV, Ceniv Albeta Design and Ceniv Pulse.",
  }
];

export default function Section7() {
  const { locale, localizedPath } = useSiteLanguage();
  const english = locale === "en";
  const arabic = locale === "ar";
  const [emblaRef, emblaApi] = useEmblaCarousel({ direction: arabic ? "rtl" : "ltr", 
    loop: true,
    align: "center"
  });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const autoScrollRef = useRef<number | null>(null);

  // Initialize Embla and set up selection callback
  useEffect(() => {
    if (!emblaApi) return;
    
    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };
    
    emblaApi.on('select', onSelect);
    onSelect(); // Set initial selected index
    
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi]);

  // Auto-scroll functionality
  useEffect(() => {
    if (!emblaApi) {
      if (autoScrollRef.current) {
        clearInterval(autoScrollRef.current);
        autoScrollRef.current = null;
      }
      return;
    }

    autoScrollRef.current = setInterval(() => {
      emblaApi.scrollNext();
    }, 4000);

    return () => {
      if (autoScrollRef.current) {
        clearInterval(autoScrollRef.current);
        autoScrollRef.current = null;
      }
    };
  }, [emblaApi]);

  const scrollPrev = () => {
    if (emblaApi) {
      emblaApi.scrollPrev();
      // Pause auto-scroll temporarily when user interacts
      if (autoScrollRef.current) {
        clearInterval(autoScrollRef.current);
        autoScrollRef.current = null;
        // Restart auto-scroll after 6 seconds
        setTimeout(() => {
          if (emblaApi) {
            autoScrollRef.current = setInterval(() => {
              emblaApi.scrollNext();
            }, 10000);
          }
        }, 12000);
      }
    }
  };
  
  const scrollNext = () => {
    if (emblaApi) {
      emblaApi.scrollNext();
      // Pause auto-scroll temporarily when user interacts
      if (autoScrollRef.current) {
        clearInterval(autoScrollRef.current);
        autoScrollRef.current = null;
        // Restart auto-scroll after 6 seconds
        setTimeout(() => {
          if (emblaApi) {
            autoScrollRef.current = setInterval(() => {
              emblaApi.scrollNext();
            }, 10000);
          }
        }, 12000);
      }
    }
  };

  return (
    <section className="relative isolate w-full flex items-center justify-center overflow-hidden">
      <div aria-hidden="true" className="ceniv-stage-grid pointer-events-none absolute inset-0" />

      {/* Content */}
      <div className="relative z-20 w-full container mx-auto px-4 sm:px-8 xl:px-12 pt-5 sm:pt-8 lg:pt-12 pb-7 sm:pb-8 lg:pb-20">
        <div className="content-wrapper flex flex-col items-center">
          {/* Title & Description */}
          <div className="title-wrapper mb-5 sm:mb-7 lg:mb-12 flex flex-col items-center">
            <motion.h2
              className={`text-center font-serif font-bold leading-tight text-white mb-4 md:mb-8 ${arabic ? "text-2xl sm:text-4xl" : english ? "text-[clamp(0.875rem,4.3vw,3.75rem)]" : "text-[clamp(1rem,5.7vw,3.75rem)]"}`}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              {arabic ? "CENIV أكثر من مجرد منصة إعلامية" : english ? "CENIV is more than a media platform" : "CENIV, plus qu’un média"}
            </motion.h2>
            <div className="text-wrapper w-full flex justify-center">
              <motion.p
                className="font-serif text-white text-base sm:text-lg lg:text-xl text-center w-full max-w-2xl xl:w-1/2 mb-0"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
              >
                {arabic ? "إعلامنا ومنشوراتنا وخدماتنا الإبداعية وأدواتنا الرقمية تخدم الجاليات الأفريقية حول العالم." : english
                  ? "Our media, publications, creative services and digital tools serve the African diaspora worldwide."
                  : "Nos médias, publications, services créatifs et outils numériques s’adressent à la diaspora africaine partout dans le monde."}
              </motion.p>
            </div>
          </div>
          {/* Slider */}
          <div className="slider-wrapper w-full max-w-6xl mx-auto">
            <div className="embla relative" ref={emblaRef} dir={arabic ? "rtl" : "ltr"}>
              <div className="embla__container flex">
                {slides.map((slide, idx) => (
                  <div
                    key={idx}
                    className="embla__slide flex-[0_0_100%] min-w-0 px-0"
                  >
                    <div className="slide-content flex flex-col items-center">
                      <div className="item-img mb-5 lg:mb-8 w-full max-w-4xl">
                        <img
                          src={slide.img}
                          alt=""
                          className="rounded-2xl object-cover w-full transition-all duration-300 border border-transparent hover:border-[#D4A373] hover:shadow-md hover:scale-[1.005] cursor-pointer"
                          style={{ height: "480px" }}
                        />
                      </div>
                      <div className="item-content flex flex-col items-center text-center max-w-2xl">
                        <h4 className="font-serif text-white text-3xl md:text-4xl font-bold mb-4">
                          {arabic ? slide.arTitle : english ? slide.enTitle : slide.title}
                        </h4>
                        <p 
                          className="font-serif text-white text-base md:text-lg leading-relaxed"
                          style={{ 
                            paddingLeft: "16px", 
                            paddingRight: "16px",
                            marginLeft: "8px",
                            marginRight: "8px"
                          }}
                        >{arabic ? slide.arText : english ? slide.enText : slide.text}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-4 hidden justify-center gap-4 lg:flex xl:contents">
                <button
                  className="xl:absolute xl:-left-48 xl:-bottom-32 w-14 h-14 bg-[#1D2200] text-white rounded-full flex items-center justify-center text-3xl shadow-lg transition-all hover:scale-110 hover:bg-[#2a3300] z-10"
                  onClick={scrollPrev}
                  aria-label={arabic ? "السابق" : english ? "Previous" : "Précédent"}
                >
                  ‹
                </button>
                <button
                  className="xl:absolute xl:-right-48 xl:-bottom-32 w-14 h-14 bg-[#1D2200] text-white rounded-full flex items-center justify-center text-3xl shadow-lg transition-all hover:scale-110 hover:bg-[#2a3300] z-10"
                  onClick={scrollNext}
                  aria-label={arabic ? "التالي" : english ? "Next" : "Suivant"}
                >
                  ›
                </button>
              </div>
            </div>
            
            {/* Dots indicator */}
            <div className="flex justify-center gap-2 mt-3 lg:mt-6">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  className={`w-3 h-3 rounded-full transition-all ${
                    selectedIndex === idx 
                      ? 'bg-[#D4A373] scale-125' 
                      : 'bg-white/30 hover:bg-white/50'
                  }`}
                  onClick={() => emblaApi?.scrollTo(idx)}
                  aria-label={`${arabic ? "انتقل إلى الشريحة" : english ? "Go to slide" : "Aller à la diapositive"} ${idx + 1}`}
                />
              ))}
            </div>
          </div>
          {/* Button */}
          <div className="mbr-section-btn text-center mt-5 lg:mt-10">
            <Link
              className="btn btn-primary bg-[#D4A373] text-[#1D2200] px-8 py-4 rounded-full font-semibold shadow-lg hover:bg-[#ba4b0bce] transition mt-2 lg:mt-24 inline-block"
              to={localizedPath("/branch")}
            >
              {arabic ? "اكتشف أنشطتنا" : english ? "Explore our activities" : "Découvrir les activités"}
            </Link>
          </div>
        </div>
      </div>
      {/* Responsive image height */}
      <style>{`
        /* Desktop intermédiaire */
        @media (max-width: 1200px) and (min-width: 993px) {
          .embla__slide img { height: 400px !important; max-height: 400px !important; }
          .embla__slide { min-width: 750px !important; max-width: 750px !important; }
        }
        
        /* Tablette uniquement */
        @media (min-width: 768px) and (max-width: 992px) {
          .embla__slide img { height: 350px !important; max-height: 350px !important; }
          .embla__slide { min-width: 650px !important; max-width: 650px !important; }
        }
        
        /* Mobile spécifique */
        @media (max-width: 767px) {
          .embla__slide img { height: 250px !important; max-height: 250px !important; }
          .embla__slide { min-width: 100vw !important; max-width: 100vw !important; }
        }
      `}</style>
    </section>
  );
}