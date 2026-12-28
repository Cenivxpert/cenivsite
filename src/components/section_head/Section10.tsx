// src/components/section_head/Section10.tsx

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import MobileCardStack from "./MobileCardStack";

const cards = [
  {
    title: "Transparence Totale",
    text: "Notre politique éditoriale garantit une information honnête et captivante. Pas de blabla inutile ici.",
    img: "https://r.mobirisesite.com/1844272/assets/images/photo-1708651950011-41558c65a135.jpeg",
    link: "/politique-editoriale",
    btn: "Notre Ligne"
  },
  {
    title: "Partenariats Stratégiques",
    text: "Collaborons pour créer des campagnes publicitaires qui marquent les esprits et génèrent de l'impact.",
    img: "https://r.mobirisesite.com/1844272/assets/images/photo-1717769165971-c81dfab13a1c.jpeg",
    link: "/contact",
    btn: "Nous contacter"
  }
];

import { useSiteLanguage } from "../../hooks/useSiteLanguage";

export default function Section10() {
  const { locale, localizedPath } = useSiteLanguage();
  const english = locale === "en";
  const arabic = locale === "ar";
  const translations: Record<string, string> = {
  "Transparence Totale": "Editorial transparency",
  "Notre politique éditoriale garantit une information honnête et captivante. Pas de blabla inutile ici.": "Our editorial policy sets out how we cover and present the news.",
  "Notre Ligne": "Editorial policy",
  "Partenariats Stratégiques": "Partnerships",
  "Collaborons pour créer des campagnes publicitaires qui marquent les esprits et génèrent de l'impact.": "Work with us on campaigns that reach your audience.",
  "Nous contacter": "Contact us"
};
  const arabicCopy: Record<string, string> = {
    "Transparence Totale": "الشفافية التحريرية",
    "Notre politique éditoriale garantit une information honnête et captivante. Pas de blabla inutile ici.": "توضح سياستنا التحريرية طريقة تغطيتنا للأخبار وعرضها.",
    "Notre Ligne": "سياستنا التحريرية",
    "Partenariats Stratégiques": "الشراكات",
    "Collaborons pour créer des campagnes publicitaires qui marquent les esprits et génèrent de l'impact.": "لنتعاون على حملات تصل إلى جمهوركم.",
    "Nous contacter": "تواصل معنا",
  };
  const translate = (value: string) => arabic ? arabicCopy[value] ?? value : english ? translations[value] ?? value : value;

  return (
    <section className="relative isolate w-full flex items-center justify-center md:overflow-hidden">
      <div aria-hidden="true" className="ceniv-stage-grid pointer-events-none absolute inset-0 -z-10" />

      {/* Content */}
      <div className="relative z-20 w-full container mx-auto px-4 py-7 sm:py-8 lg:py-20">
        <MobileCardStack count={cards.length} className="row items-wrapper mobile-card-stack mobile-depth-stack flex flex-col md:flex-row gap-8 mx-[-32px] justify-center">
          {(active, stacked, previous) => cards.map((card, idx) => (
            <motion.div
              key={card.link}
              data-current={idx === active}
              data-previous={idx === previous}
              aria-hidden={stacked && idx !== active ? true : undefined}
              className="item features-image mobile-card w-full md:w-1/2 px-8 md:px-4 mb-8 md:mb-0 flex"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 * idx }}
            >
              <div
                className="item-wrapper mobile-depth-card w-full flex flex-col justify-between h-full transition-all duration-300 border border-[#586102] bg-gradient-to-br from-[#001822] via-[#002a3a] to-[#001822] rounded-xl overflow-hidden shadow-lg hover:scale-[1.02] hover:shadow-2xl"
                tabIndex={stacked && idx !== active ? -1 : 0}
              >
                <div className="item-content px-6 py-6 md:py-8 mb-0">
                  <h4 className="item-title font-serif text-white text-2xl md:text-3xl font-bold mb-2">
                    {translate(card.title)}
                  </h4>
                  <p className="item-text font-serif text-white text-lg md:text-xl mb-0">
                    {translate(card.text)}
                  </p>
                </div>
                <div className="item-img relative">
                  <div className="image-wrap">
                    <img loading="lazy" decoding="async"
                      src={card.img}
                      alt={translate(card.title)}
                      className="w-full object-cover"
                      style={{
                        height: "320px",
                        borderRadius: "0px",
                        maxHeight: "320px"
                      }}
                    />
                  </div>
                  <div className="mbr-section-btn absolute left-0 bottom-0 w-full px-6 py-6">
                    <Link
                      className="btn btn-primary bg-[#D4A373] text-[#1D2200] px-8 py-4 rounded-full font-semibold shadow-lg hover:bg-[#ba4b0bce] transition w-full"
                      to={localizedPath(card.link)}
                      tabIndex={stacked && idx !== active ? -1 : undefined}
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
        /* Tablette uniquement */
        @media (min-width: 768px) and (max-width: 992px) {
          .image-wrap img { height: 280px !important; max-height: 280px !important; }
          .item-wrapper { margin-bottom: 24px !important; }
        }
        
        /* Mobile spécifique */
        @media (max-width: 767px) {
          .image-wrap img { height: 220px !important; max-height: 220px !important; }
          .item-wrapper { margin-bottom: 28px !important; }
        }
        
        .items-wrapper { margin-left: -32px; margin-right: -32px; }
        .item { padding-left: 32px; padding-right: 32px; }
      `}</style>
    </section>
  );
}