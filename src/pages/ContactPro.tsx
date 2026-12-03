import { useSiteLanguage } from '../hooks/useSiteLanguage';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaEnvelope, FaMapMarkerAlt, FaLinkedin } from 'react-icons/fa';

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

export default function ContactPro() {
  const { locale, localizedPath } = useSiteLanguage();
  const english = locale === 'en';
  const arabic = locale === "ar";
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
              <FaArrowLeft />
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
        <main className="container mx-auto px-4 pb-8 sm:pb-10 lg:pb-20">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              {(arabic ? arabicContacts : english ? englishContacts : contacts).map((contact, idx) => (
                <motion.div
                  key={idx}
                  className="bg-gradient-to-br from-[#001822] via-[#002a3a] to-[#001822] border border-[#586102] rounded-xl p-4 sm:p-8 hover:border-[#D4A373] transition-colors duration-300"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.1 * idx }}
                >
                  <h3 className="text-2xl font-bold text-[#D4A373] mb-2">{contact.department}</h3>
                  <h4 className="text-xl font-semibold text-white mb-4">{contact.name}</h4>
                  <p className="text-gray-300 mb-6">{contact.description}</p>
                  
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <FaEnvelope className="text-[#D4A373]" />
                      <a href={`mailto:cenivxpert.mk96@outlook.com?subject=${encodeURIComponent(contact.department)}`} className="text-white hover:text-[#D4A373] transition-colors">
                        {arabic ? "راسل CENIV" : english ? "Email CENIV" : "Écrire à CENIV"}
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Informations générales */}
            <motion.div
              className="bg-gradient-to-br from-[#001822] via-[#002a3a] to-[#001822] border border-[#586102] rounded-xl p-4 sm:p-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
            >
              <h3 className="text-2xl font-bold text-[#D4A373] mb-6">{arabic ? "معلومات عامة" : english ? "General information" : "Informations générales"}</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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
            </motion.div>
          </div>
        </main>
      </div>
    </>
  );
}