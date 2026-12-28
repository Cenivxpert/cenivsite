// src/components/section_head/Section13.tsx

import type { CSSProperties } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import MobileCardStack from "./MobileCardStack";

const cards = [
  {
    title: "Mentions Légales",
    img: "https://r.mobirisesite.com/1844272/assets/images/photo-1546542755-81ef2fa60800.jpeg",
    link: "/mentions-legales",
    btn: "Lire Ici",
  },
  {
    title: "Contact Pro",
    img: "https://r.mobirisesite.com/1844272/assets/images/photo-1604092039917-7c153e632619.jpeg",
    link: "/contact-pro",
    btn: "Lire Ici",
  },
  {
    title: "Politique Éditoriale",
    img: "https://r.mobirisesite.com/1844272/assets/images/photo-1694095748042-a659a51a1d52.jpeg",
    link: "/politique-editoriale",
    btn: "Lire Ici",
  },
];

import { useSiteLanguage } from "../../hooks/useSiteLanguage";

export default function Section13() {
  const { locale, localizedPath } = useSiteLanguage();
  const english = locale === "en";
  const arabic = locale === "ar";
  const translations: Record<string, string> = {
  "Mentions Légales": "Legal notice",
  "Lire Ici": "Read more",
  "Contact Pro": "Business enquiries",
  "Politique Éditoriale": "Editorial policy"
};
  const arabicCopy: Record<string, string> = {
    "Mentions Légales": "الإشعارات القانونية",
    "Lire Ici": "اقرأ المزيد",
    "Contact Pro": "التواصل المهني",
    "Politique Éditoriale": "السياسة التحريرية",
  };
  const translate = (value: string) => arabic ? arabicCopy[value] ?? value : english ? translations[value] ?? value : value;

  return (
    <section className="relative isolate w-full lg:min-h-screen flex items-center justify-center md:overflow-hidden py-7 sm:py-8 lg:py-20">
      <div aria-hidden="true" className="ceniv-stage-grid pointer-events-none absolute inset-0 -z-10" />

      {/* Content */}
      <div className="relative z-20 w-full container mx-auto px-4">
        {/* Title & Description */}
        <MobileCardStack count={cards.length} className="row items-wrapper mobile-card-stack mobile-depth-stack legal-card-stack flex flex-col md:flex-row gap-8 mx-[-32px] justify-center" heading={
        <div className="row">
          <div className="col-12">
            <div className="title-wrapper mb-16 md:mb-12 flex flex-col items-center">
              <motion.h2
                className="mbr-section-title font-serif text-white text-4xl md:text-5xl font-bold mb-6 text-center"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
              >
                {arabic ? "القانون والتواصل" : english ? "Legal and contact" : "Légalité & Contact"}
              </motion.h2>
              <div className="text-wrapper w-full">
                <motion.p
                  className="mbr-text font-serif text-white text-lg md:text-2xl text-center w-full md:w-1/2 mx-auto mb-0"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.1 }}
                >
                  {arabic ? "اطّلع على بيانات التواصل وسياساتنا." : english ? "Find our contact details and policies." : "Les détails qui comptent."}
                </motion.p>
              </div>
            </div>
          </div>
        </div>
        }>
          {(active, stacked, previous) => cards.map((card, idx) => (
            <motion.div
              key={idx}
              data-current={idx === active}
              data-previous={idx === previous}
              aria-hidden={stacked && idx !== active ? true : undefined}
              className="item features-image mobile-card w-full md:w-1/3 px-8 md:px-4 mb-8 md:mb-0 flex"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 * idx }}
            >
              <div className="item-wrapper mobile-depth-card w-full h-full transition-all duration-300 flex flex-col justify-between">
                <div className="item-wrap flex flex-col h-full justify-between">
                  <div className="item-img relative">
                    <div className="image-wrap mb-8 md:mb-8">
                      <img loading="lazy" decoding="async"
                        src={card.img}
                        alt={translate(card.title)}
                        className="w-full object-cover rounded-xl"
                        style={{
                          height: "300px",
                          maxHeight: "300px"
                        }}
                      />
                    </div>
                    <div className="item-content">
                      <h3 className="item-title font-serif text-white text-xl md:text-2xl font-bold mb-4 text-center">
                        <span className="sr-only">{translate(card.title)}</span>
                        <span aria-hidden="true">
                          {arabic ? translate(card.title) : translate(card.title).split(" ").map((word, wordIndex, words) => (
                            <span key={wordIndex}>
                              {wordIndex > 0 && " "}
                              <span className="inline-block">
                                {Array.from(word, (letter, letterIndex) => (
                                  <span key={letterIndex} className="legal-title-letter" style={{
                                    "--letter-index": words.slice(0, wordIndex).join("").length + letterIndex,
                                  } as CSSProperties}>{letter}</span>
                                ))}
                              </span>
                            </span>
                          ))}
                        </span>
                      </h3>
                    </div>
                  </div>
                  <div className="mbr-section-btn flex justify-center mt-2 mb-4">
                    <Link
                      className="btn btn-primary bg-[#e48a1f] text-gray-900 px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-[#ba4b0bce] transition"
                      aria-label={`${translate(card.btn)} — ${translate(card.title)}`}
                      tabIndex={stacked && idx !== active ? -1 : undefined} to={localizedPath(card.link)}
                    >
                      {translate(card.btn)}
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </MobileCardStack>
      </div>
      {/* Responsive styles */}
      <style>{`
        .items-wrapper { margin-left: -32px; margin-right: -32px; }
        .item { padding-left: 32px; padding-right: 32px; }
        
        /* Tablette uniquement */
        @media (min-width: 768px) and (max-width: 992px) {
          .image-wrap img { height: 280px !important; max-height: 280px !important; }
          .item { margin-bottom: 0 !important; }
          .title-wrapper { margin-bottom: 24px !important; }
        }
        
        /* Mobile spécifique */
        @media (max-width: 767px) {
          .legal-card-stack .image-wrap img {
            height: clamp(120px, 27svh, 220px) !important;
            max-height: 220px !important;
          }
          .item { margin-bottom: 28px !important; }
          .title-wrapper { margin-bottom: 48px !important; }
        }
      `}</style>
    </section>
  );
}