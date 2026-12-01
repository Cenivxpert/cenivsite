// src/components/section_head/Section14.tsx
import type { ReactElement } from "react";
import { motion } from "framer-motion";
import MobileCardStack from "./MobileCardStack";
import { FaArrowRight, FaCheckCircle } from "react-icons/fa";


interface Card {
  mainIcon: ReactElement;
  mainIconColor: string;
  desc: string;
  title: string;
  text: string;
  icon: ReactElement;
  iconColor: string;
  link: string;
}

const cards: Card[] = [
  {
    mainIcon: <FaCheckCircle />,
    mainIconColor: "#FFFFFF",
    desc: "Actualités",
    title: "Ceniv News",
    text: "Suivez les publications de Ceniv News.",
    icon: <FaArrowRight />,
    iconColor: "#FFFFFF",
    link: "https://www.facebook.com/cenivnews"
  },
  {
    mainIcon: <FaCheckCircle />,
    mainIconColor: "#FFFFFF",
    desc: "Kit",
    title: "Dossier de Presse",
    text: "Les documents et visuels de CENIV pour la presse.",
    icon: <FaArrowRight />,
    iconColor: "#FFFFFF",
    link: "/press"
  },
  {
    mainIcon: <FaCheckCircle />,
    mainIconColor: "#FFFFFF",
    desc: "À propos",
    title: "Notre histoire",
    text: "Les débuts de CENIV et la direction que prend le projet.",
    icon: <FaArrowRight />,
    iconColor: "#FFFFFF",
    link: "/about"
  }
];

import { useSiteLanguage } from "../../hooks/useSiteLanguage";

export default function Section14() {
  const { locale, localizedPath } = useSiteLanguage();
  const english = locale === "en";
  const translations: Record<string, string> = {
  "Actualités": "News",
  "Suivez les publications de Ceniv News.": "Follow Ceniv News.",
  "Dossier de Presse": "Press kit",
  "Les documents et visuels de CENIV pour la presse.": "CENIV documents and images for the press.",
  "À propos": "About",
  "Notre histoire": "Our story",
  "Les débuts de CENIV et la direction que prend le projet.": "How CENIV began and where it is headed."
};
  const translate = (value: string) => english ? translations[value] ?? value : value;

  return (
    <section className="relative w-full py-10 md:py-12 xl:py-20 flex items-center justify-center md:overflow-hidden">
      {/* Content */}
      <div className="relative z-20 w-full container mx-auto px-4">
        {/* Title & Description */}
        <MobileCardStack count={cards.length} className="row items-wrapper mobile-card-stack mobile-depth-stack flex flex-col md:flex-row gap-2 md:gap-4 mx-[-32px] justify-center" heading={
        <div className="row">
          <div className="col-12">
            <div className="title-wrapper mb-8 md:mb-6 flex flex-col items-center">
              
              <motion.h2
                className="mbr-section-title font-serif text-white text-4xl md:text-5xl font-bold mb-6 text-center"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
              >
                {english ? "News and resources" : "Actualités et ressources"}
              </motion.h2>
              <div className="text-wrapper w-full">
                <motion.p
                  className="mbr-text font-serif text-white text-lg md:text-2xl text-center w-full md:w-1/2 mx-auto mb-0"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                >
                  {english ? "Find our news, press kit and the story behind CENIV." : "Accédez à notre univers médiatique."}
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
              className="item features-without-image mobile-card w-full md:w-1/3 px-8 md:px-4 mb-8 md:mb-0 flex"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 * idx }}
            >
              <div
                className="item-wrapper mobile-depth-card w-full border-2 border-transparent transition-all duration-300 flex flex-col rounded-3xl hover:border-[#D4A373] hover:bg-[#D4A373] focus:border-[#D4A373] focus:bg-[#D4A373]"
                style={{ minHeight: '500px' }}
                tabIndex={stacked && idx !== active ? -1 : 0}
              >
                <div className="item-wrap border border-[#586102] bg-gradient-to-br from-[#001822] via-[#002a3a] to-[#001822] flex flex-col overflow-hidden h-full rounded-3xl">
                  {/* Main Icon */}
                  <div className="icon-wrapper-main flex items-center justify-center bg-[#586102] h-[280px] rounded-t-3xl">
                    <a tabIndex={stacked && idx !== active ? -1 : undefined} href={card.link.startsWith("/") ? localizedPath(card.link) : card.link} aria-label={translate(card.title)} className="flex items-center justify-center">
                      <span style={{ fontSize: 132, color: card.mainIconColor }}>
                        {card.mainIcon}
                      </span>
                    </a>
                  </div>
                  {/* Texts */}
                  <div className="text-wrap px-6 py-6 flex-grow flex flex-col justify-between">
                    <div>
                      <p className="item-desc font-serif text-white text-lg mb-2">{translate(card.desc)}</p>
                      <h4 className="item-title font-serif text-white text-2xl font-bold mb-2">
                        {translate(card.title)}
                      </h4>
                      <p className="item-text font-serif text-white text-base md:text-lg mb-4">{translate(card.text)}</p>
                    </div>
                    {/* Secondary Icon */}
                    <div className="icon-wrapper flex justify-end mt-auto">
                      <a tabIndex={stacked && idx !== active ? -1 : undefined} href={card.link.startsWith("/") ? localizedPath(card.link) : card.link} aria-label={translate(card.title)}>
                        <span style={{ fontSize: 24, color: card.iconColor }}>
                          {card.icon}
                        </span>
                      </a>
                    </div>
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
        .item.features-without-image { flex: 0 0 auto; }
        
        /* Desktop */
        @media (min-width: 1200px) {
          .item.features-without-image { width: calc(33.333% - 12px) !important; max-width: 400px !important; }
          .items-wrapper { justify-content: center !important; gap: 1.5rem !important; }
        }
        
        /* Tablette */
        @media (min-width: 768px) and (max-width: 1199px) {
          .item.features-without-image { width: calc(33.333% - -8px) !important; max-width: 360px !important; }
          .items-wrapper { justify-content: center !important; gap: 0.1rem !important; }
          .item-wrapper { min-height: 380px !important; }
          .item-wrapper .icon-wrapper-main { height: 160px !important; }
          .text-wrap { padding: 0.875rem !important; }
        }
        
        /* Tablette uniquement */
        @media (min-width: 768px) and (max-width: 992px) {
          .item-wrapper .mbr-iconfont { font-size: 75px !important; }
          .item { margin-bottom: 24px !important; }
          .title-wrapper { margin-bottom: 40px !important; }
        }
        
        /* Mobile spécifique */
        @media (max-width: 767px) {
          .item-wrapper { min-height: 350px !important; }
          .item-wrapper .icon-wrapper-main { height: 160px !important; }
          .item-wrapper .mbr-iconfont { font-size: 60px !important; }
          .item { margin-bottom: 28px !important; }
          .title-wrapper { margin-bottom: 48px !important; }
        }
      `}</style>
    </section>
  );
}