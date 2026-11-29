import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";


// Type pour les slides
interface CarouselSlide {
  img: string;
  title: string;
  text: string;
  link: string;
}

// Slides statiques (TV et Design)
const frenchSlides: CarouselSlide[] = [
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

export default function HomeHero({ french, heading, description }: { french: boolean; heading: string; description: string }) {
  const reduceMotion = useReducedMotion();
  const slides = [
    ...frenchSlides.map((slide, index) => ({
      ...slide,
      title: index === 0 ? "CENIV TV" : "Ceniv Albeta Design",
      text: french ? slide.text : index === 0 ? "Discover our videos on YouTube." : "Explore our visual design activities.",
      link: index === 1 && !french ? "/en/activities" : slide.link,
    })),
    {
      img: "/press/photos-video-hd/Ceniv-&-Centrafric-Community.jpg",
      title: "Ceniv News",
      text: french ? "Suivez Ceniv News sur Facebook." : "Follow Ceniv News on Facebook.",
      link: "https://www.facebook.com/cenivnews",
    },
  ];

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { 
      loop: true,
      skipSnaps: false,
      dragFree: false
    }
  );

  // États avec valeurs par défaut sécurisées
  const [currentIndex, setCurrentIndex] = useState(0);
  const [bgPos, setBgPos] = useState(0);


  // --- EFFET PARALLAX DYNAMIQUE AVEC CLEANUP SÉCURISÉ ---
  useEffect(() => {
    if (reduceMotion) return;
    let frame = 0;

    const handleScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setBgPos(window.scrollY * 0.4));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [reduceMotion]);

  // --- EMBLA CAROUSEL AVEC CLEANUP ROBUSTE ---
  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => setCurrentIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => { emblaApi.off("select", onSelect); };
  }, [emblaApi]);

  return (
    <section className="w-full min-h-screen relative overflow-hidden">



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
          backgroundPosition: `center ${reduceMotion ? 0 : bgPos}px`
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#001822] via-[#002a3a] to-[#001822] opacity-40"></div>
      </div>

      {/* Contenu du header */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen pt-8 pb-4">
        {/* Logo */}
        <motion.img
          src="https://r.mobirisesite.com/1844272/assets/images/photo-1543349689-727c21d183a6-h_mfpua919.jpg"
          alt=""
          className="mx-auto mb-16 mt-32 w-28 h-28 object-cover"
          initial={reduceMotion ? false : { scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7 }}
        />
        {/* Titre */}
        <motion.h1
          className="text-white font-serif font-bold text-2xl md:text-5xl mb-8 text-center px-4"
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {heading}
        </motion.h1>

        {/* Carousel */}
        <div className="w-full flex flex-col items-center mb-16 px-4">
          <div className="relative w-full max-w-xl mx-auto">
            <div ref={emblaRef} className="overflow-hidden rounded-2xl">
              <div className="flex">
                {slides.map((slide, idx) => (
                  <div
                    key={`slide-${slide.title}-${idx}`}
                    className="min-w-full flex items-center px-5 py-4 bg-[#23270094] rounded-2xl border-2 border-[#586102] hover:border-[#e1760a] transition-colors duration-300 cursor-pointer"
                    style={{ boxSizing: "border-box" }}
                  >
                    {/* Image à gauche */}
                    <img
                      src={slide.img}
                      alt=""
                      className="w-[30%] max-w-[160px] h-[112px] rounded-2xl object-cover mr-4"
                    />
                    {/* Texte à droite */}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-serif text-white text-base font-semibold">{slide.title}</h4>

                      </div>
                      <p className="font-serif text-white text-base">{slide.text}</p>

                    </div>
                    {/* Flèche avec transition douce - toujours présente pour éviter les rerenders */}
                    <div className={`flex flex-col justify-end items-end h-full ml-3 transition-opacity duration-300 ${idx === currentIndex ? 'opacity-100' : 'opacity-0'}`}>
                      <button
                        onClick={() => {
                          try {
                            window.location.assign(slide.link);
                          } catch (error) {
                            console.warn('Navigation error:', error);
                          }
                        }}
                        className="bg-transparent p-0 m-0 focus-visible:outline focus-visible:outline-white"
                        aria-label={`${french ? "Voir plus sur" : "Explore"} ${slide.title}`}
                        disabled={idx !== currentIndex}
                      >
                        <img
                          src="/assets/ico/fleche-courbe.png"
                          alt=""
                          className="w-8 h-8"
                          draggable={false}
                        />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-4 flex justify-center gap-2">
              {slides.map((slide, index) => (
                <button key={slide.title} type="button" className="rounded-full p-2 focus-visible:outline focus-visible:outline-white"
                  aria-label={slide.title} aria-pressed={index === currentIndex} onClick={() => emblaApi?.scrollTo(index, Boolean(reduceMotion))}>
                  <span className={index === currentIndex ? "block h-3 w-3 rounded-full bg-[#efd0a8]" : "block h-3 w-3 rounded-full bg-white/50"} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Texte d'accroche et bouton après le carousel */}
        <motion.p
          className="font-serif text-white text-lg md:text-2xl font-medium mb-12 text-center max-w-2xl px-2"
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          {description}
        </motion.p>
        <motion.a
          href={french ? "/branch" : "/en/activities"}
          className="inline-block bg-[#1834ebb5] text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:bg-[#ba4b0bce] transition mb-16"
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          {french ? "Découvrir les activités" : "Explore our activities"}
        </motion.a>
      </div>
    </section>
  );
}
