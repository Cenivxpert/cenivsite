// src/components/section_head/Section12.tsx

import { motion } from "framer-motion";
import SocialLinksLarge from "../SocialLinksLarge";

import { useSiteLanguage } from "../../hooks/useSiteLanguage";

export default function Section12() {
  const { locale } = useSiteLanguage();
  const english = locale === "en";

  return (
    <section className="relative w-full lg:min-h-screen flex items-center justify-center overflow-hidden py-10 sm:py-14 lg:py-20">

      <div className="relative z-20 w-full container mx-auto px-4">
        {/* GRID - desktop: 2 cols, mobile 1 col */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* G A U C H E : Titre + Tabs + Texte */}
          <div className="flex flex-col h-full justify-start">
            {/* Ligne horizontal : titre + onglets */}
            <div className="flex flex-col items-center gap-3 lg:flex-row lg:items-start lg:gap-8">
              <motion.h2
                className="mbr-section-title font-serif text-white text-2xl md:text-3xl font-bold mb-0 mt-8 text-center lg:min-w-[260px] lg:text-left whitespace-pre-line"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
              >
                {english ? "Follow CENIV" : "Retrouvez CENIV sur les réseaux"}
              </motion.h2>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
              >
                <SocialLinksLarge />
              </motion.div>
            </div>
            {/* Texte d'intro, sous le titre/tabs */}
            <div className="mt-5 lg:mt-24">
              <motion.p
                className="item-text font-serif text-white text-base sm:text-lg lg:text-xl mb-0 text-center lg:text-left"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                style={{ maxWidth: "620px" }}
              >
                {english ? "Follow CENIV on YouTube, LinkedIn and Facebook." : "Rejoignez notre univers digital et découvrez nos contenus exclusifs sur toutes nos plateformes. De YouTube à LinkedIn, en passant par Facebook, nous vous offrons une expérience unique adaptée à chaque réseau social."}
              </motion.p>
            </div>
          </div>
          {/* D R O I T E : IMAGE */}
          <div className="image-wrapper w-full flex items-start justify-center lg:justify-end">
            <motion.img
              src="https://r.mobirisesite.com/1844272/assets/images/photo-1470090606874-79e96ff4d3e3.jpeg"
              alt=""
              className="h-[min(75vw,450px)] w-full max-w-[560px] object-cover lg:h-[580px] rounded-2xl shadow-lg"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}