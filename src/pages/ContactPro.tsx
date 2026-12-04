import { useState } from "react";
import { useSiteLanguage } from '../hooks/useSiteLanguage';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaEnvelope, FaMapMarkerAlt, FaLinkedin, FaPause, FaPlay } from 'react-icons/fa';

const arabicContacts = [
  { department: "الإدارة العامة", name: "فريق CENIV", description: "الشراكات والتعاون" },
  { department: "CENIV TV", name: "الإنتاج السمعي البصري", description: "الفيديو والأفلام الوثائقية" },
  { department: "Ceniv Albeta Design", name: "استوديو إبداعي", description: "الهوية البصرية والتصميم الجرافيكي" },
  { department: "Ceniv News", name: "فريق التحرير", description: "التغطية الإعلامية والعلاقات الصحفية" },
];

const englishContacts = [
  { department: "Management", name: "CENIV team", description: "Partnerships and collaboration" },
  { department: "CENIV TV", name: "Video production", description: "Video projects and documentaries" },
  { department: "Ceniv Albeta Design", name: "Creative studio", description: "Brand identity and graphic design" },
  { department: "Ceniv News", name: "Newsroom", description: "Media coverage and press relations" }
];

const contacts = [
  {
    department: "Direction Générale",
    name: "Équipe CENIV",
    description: "Partenariats et collaborations"
  },
  {
    department: "CENIV TV",
    name: "Production Audiovisuelle",
    description: "Vidéos et documentaires"
  },
  {
    department: "Ceniv Albeta Design",
    name: "Studio Créatif",
    description: "Identité visuelle et design graphique"
  },
  {
    department: "Ceniv News",
    name: "Rédaction",
    description: "Couverture médiatique et relations presse"
  }
];

const contactActions = [
  { fr: "Proposer un partenariat", en: "Propose a partnership", ar: "اقتراح شراكة", base: "#082630", accent: "#46bdb1" },
  { fr: "Parler d’un projet vidéo", en: "Discuss a video project", ar: "مناقشة مشروع فيديو", base: "#2a161e", accent: "#d34768" },
  { fr: "Demander un devis design", en: "Request a design quote", ar: "طلب عرض سعر للتصميم", base: "#102433", accent: "#379ccc" },
  { fr: "Contacter la rédaction", en: "Contact the newsroom", ar: "التواصل مع فريق التحرير", base: "#271e11", accent: "#c48a27" },
];

const sceneSheet = "/assets/image/contact-pro-scenes.svg";

function ContactScenes({ frames, arabic, base, banner = false, landscape = false }: { frames: readonly number[]; arabic: boolean; base: string; banner?: boolean; landscape?: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit]">
      <div className={`absolute inset-y-0 ${landscape ? "right-0 w-[53%] lg:w-[48%]" : banner ? "end-0 w-full" : "end-0 w-[78%] md:w-[68%]"}`}>
        {frames.map((frame, index) => {
          const crop = landscape ? `196 ${index * 320} 568 320` : `${(frame % 4) * 384 + 1} ${Math.round(Math.floor(frame / 4) * 1024 / 3) + 1} 382 339`;
          return (
            <svg key={frame} viewBox={crop}
              preserveAspectRatio="xMidYMid slice"
              focusable="false" className="contact-scene-rotation absolute inset-0 h-full w-full"
              style={{ animationDuration: `${frames.length * 7}s`, animationDelay: `${index === 0 ? 0 : (index - frames.length) * 7}s` }}
              data-first-frame={index === 0}
              data-frames={frames.length}>
              <image href={landscape ? "/assets/image/contact-pro-panoramas.svg" : sceneSheet} width={landscape ? 960 : 1536} height={landscape ? 1280 : 1024} />
            </svg>
          );
        })}
      </div>
      <div className={`absolute inset-y-0 z-[3] ${landscape ? "right-0 w-[53%] lg:w-[48%]" : "inset-x-0"}`} style={{
        backgroundImage: landscape ? `linear-gradient(to right, ${base} 0%, ${base}ed 16%, ${base}70 43%, ${base}12 76%), linear-gradient(to top, ${base}8c, transparent 60%)` : banner ? `linear-gradient(to top, ${base}, transparent 50%)` : `linear-gradient(to ${arabic ? "left" : "right"}, ${base} 0%, ${base}fa 29%, ${base}da 51%, ${base}50 76%, ${base}20 100%), linear-gradient(to top, ${base}aa, transparent 45%)`,
      }} />
    </div>
  );
}

export default function ContactPro() {
  const { locale, localizedPath } = useSiteLanguage();
  const english = locale === 'en';
  const arabic = locale === "ar";
  const [paused, setPaused] = useState(false);
  return (
    <>
      <Helmet>
        <title>{arabic ? "التواصل المهني - CENIV" : english ? "Business contact - CENIV" : "Contact Professionnel - CENIV"}</title>
        <meta name="description" content={arabic ? "تواصل مع CENIV بشأن الشراكات والمشاريع" : english ? "CENIV business contacts for partnerships and projects" : "Contacts professionnels CENIV - Partenariats, collaborations et projets"} />
      </Helmet>

      <div className="min-h-screen ceniv-page-grid bg-gradient-to-br from-[#001822] via-[#002a3a] to-[#001822] text-white">
        {/* Header */}
        <header className="relative pt-12 pb-8 sm:pt-14 sm:pb-10 lg:py-20">
          <div className="container mx-auto px-4">
            <Link 
              to={localizedPath("/")}
              state={{ restoreHomeScroll: true }}
              className="inline-flex items-center gap-2 text-[#D4A373] hover:text-white transition-colors mb-8"
            >
              <FaArrowLeft aria-hidden="true" className={arabic ? "rotate-180" : undefined} />
              {arabic ? "العودة إلى الرئيسية" : english ? "Back to home" : "Retour à l'accueil"}
            </Link>
            
            <motion.h1
              className="text-4xl md:text-6xl font-serif font-bold text-center mb-6"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              {arabic ? "التواصل المهني" : english ? "Business contact" : "Contact Professionnel"}
            </motion.h1>
            
            <motion.p
              className="text-xl text-center max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              {arabic ? "تعاون معنا في مشاريع إبداعية وإعلامية" : english ? "Work with us on creative and media projects" : "Collaborons ensemble sur vos projets créatifs et médiatiques"}
            </motion.p>
          </div>
        </header>

        {/* Contacts Grid */}
        <main className="container mx-auto px-4 pb-8 sm:pb-10 lg:pb-20" data-scenes-paused={paused}>
          <style>{`
            .contact-scene-rotation { opacity: 0; animation: contact-scene-pair linear infinite; }
            .contact-scene-rotation[data-first-frame="true"] { opacity: 1; }
            .contact-scene-rotation[data-frames="4"] { animation-name: contact-scene-quartet; }
            [data-scenes-paused="true"] .contact-scene-rotation { animation-play-state: paused; }
            @keyframes contact-scene-pair {
              0% { opacity: 0; z-index: 2; }
              4% { opacity: 1; z-index: 2; }
              50% { opacity: 1; z-index: 1; }
              54% { opacity: 1; z-index: 1; animation-timing-function: step-end; }
              54.01%, 100% { opacity: 0; z-index: 0; }
            }
            @keyframes contact-scene-quartet {
              0% { opacity: 0; z-index: 2; }
              2% { opacity: 1; z-index: 2; }
              25% { opacity: 1; z-index: 1; }
              27% { opacity: 1; z-index: 1; animation-timing-function: step-end; }
              27.01%, 100% { opacity: 0; z-index: 0; }
            }
            @media (prefers-reduced-motion: reduce) { .contact-scene-rotation { animation: none; } }
          `}</style>
          <div className="max-w-6xl mx-auto">
            <div className="mb-3 flex justify-end motion-reduce:hidden">
              <button type="button" onClick={() => setPaused(value => !value)}
                aria-label={paused
                  ? arabic ? "استئناف حركة الصور" : english ? "Resume background images" : "Reprendre le défilement des images"
                  : arabic ? "إيقاف حركة الصور مؤقتًا" : english ? "Pause background images" : "Mettre les images en pause"}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/25 text-white hover:border-transparent hover:bg-[#ba4b0bce] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                {paused ? <FaPlay aria-hidden="true" /> : <FaPause aria-hidden="true" />}
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-10">
              {(arabic ? arabicContacts : english ? englishContacts : contacts).map((contact, idx) => {
                const action = contactActions[idx];
                return (
                <motion.div
                  key={contact.department}
                  className="relative isolate flex min-h-56 min-w-0 flex-col items-start overflow-hidden rounded-2xl border p-5 sm:p-8"
                  style={{ borderColor: `${action.accent}80`, backgroundColor: action.base, backgroundImage: `radial-gradient(ellipse at top right, ${action.accent}45, transparent 75%)` }}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.1 * idx }}
                >
                  <ContactScenes frames={[idx * 2, idx * 2 + 1]} arabic={arabic} base={action.base} />
                  <h3 className="mb-2 max-w-[75%] font-serif text-2xl font-bold text-white">{contact.department}</h3>
                  <h4 className="text-xl font-semibold text-white mb-4 max-w-[75%]">{contact.name}</h4>
                  <p className="text-white/90 mb-6 max-w-[75%]">{contact.description}</p>
                  
                  <a href={`mailto:contact@cenivxpert.com?subject=${encodeURIComponent(contact.department)}`}
                    className="mt-auto inline-flex min-h-11 max-w-full items-center gap-2 rounded-full border border-white/35 bg-[#001822]/45 px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-transparent hover:bg-[#ba4b0bce] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                    <FaEnvelope aria-hidden="true" className="shrink-0" />
                    {action[locale]}
                  </a>
                </motion.div>
                );
              })}
            </div>

            {/* Informations générales */}
            <motion.div
              className="relative isolate overflow-hidden rounded-2xl border border-[#D4A373]/45 bg-[#001822] p-5 sm:p-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
            >
              <div className="relative isolate -mx-5 -mt-5 mb-5 h-44 overflow-hidden sm:-mx-8 sm:-mt-8 sm:h-56 md:hidden">
                <ContactScenes frames={[8, 9, 10, 11]} arabic={arabic} base="#001822" banner />
              </div>
              <div className="absolute inset-0 -z-10 hidden md:block">
                <ContactScenes frames={[8, 9, 10, 11]} arabic={arabic} base="#001822" landscape />
              </div>
              <div className="md:ml-0 md:mr-auto md:w-[64%]">
              <h3 className="text-2xl font-bold text-[#f3c495] mb-6">{arabic ? "معلومات عامة" : english ? "General information" : "Informations générales"}</h3>
              
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
                <div>
                  <h4 className="text-xl font-semibold text-white mb-4 flex items-center gap-3">
                    <FaMapMarkerAlt className="text-[#D4A373]" />
                    {arabic ? "الموقع" : english ? "Location" : "Adresse"}
                  </h4>
                  <p className="text-gray-300 leading-relaxed">
                    {arabic ? "مراكش، المغرب" : english ? "Marrakech, Morocco" : "Marrakech, Maroc"}
                  </p>
                </div>
                
                <div>
                  <h4 className="text-xl font-semibold text-white mb-4 flex items-center gap-3">
                    <FaLinkedin className="text-[#D4A373]" />
                    {arabic ? "الشبكات المهنية" : english ? "Professional networks" : "Réseaux professionnels"}
                  </h4>
                  <div className="space-y-2">
                    <a 
                      href="https://www.linkedin.com/company/ceniv-design-digital-communication" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="block text-white hover:text-[#D4A373] transition-colors"
                    >
                      LinkedIn - Design & Communication
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 pt-8 border-t border-[#586102]">
                <h4 className="text-xl font-semibold text-white mb-4">{arabic ? "ساعات العمل" : english ? "Opening hours" : "Horaires d'ouverture"}</h4>
                <p className="text-gray-300">
                  {arabic ? "الاثنين إلى الجمعة: 9 صباحًا–6 مساءً" : english ? "Monday–Friday: 9 am–6 pm" : "Lundi - Vendredi : 9h00 - 18h00"}<br />
                  {arabic ? "السبت: 10 صباحًا–4 مساءً" : english ? "Saturday: 10 am–4 pm" : "Samedi : 10h00 - 16h00"}<br />
                  {arabic ? "الأحد: مغلق" : english ? "Sunday: Closed" : "Dimanche : Fermé"}
                </p>
              </div>
              </div>
            </motion.div>
          </div>
        </main>
      </div>
    </>
  );
}