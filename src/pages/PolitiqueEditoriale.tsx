import { useSiteLanguage } from '../hooks/useSiteLanguage';
import EmailAddress from "../components/EmailAddress";
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaEdit, FaUsers, FaBalanceScale, FaShieldAlt } from 'react-icons/fa';

export default function PolitiqueEditoriale() {
  const { locale, localizedPath } = useSiteLanguage();
  const english = locale === 'en';
  return (
    <>
      <Helmet>
        <title>{english ? "Editorial policy - CENIV" : "Politique Éditoriale - CENIV"}</title>
        <meta name="description" content={english ? "CENIV editorial principles, values and quality standards" : "Politique éditoriale de CENIV - Nos principes, valeurs et standards de qualité"} />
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
              {english ? "Back to home" : "Retour à l'accueil"}
            </Link>
            
            <motion.h1
              className="text-4xl md:text-6xl font-serif font-bold text-center mb-6"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              {english ? "Editorial policy" : "Politique Éditoriale"}
            </motion.h1>
            
            <motion.p
              className="text-xl text-center max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              {english ? "Our principles for reliable reporting" : "Nos principes et engagements pour une information de qualité"}
            </motion.p>
          </div>
        </header>

        {/* Content */}
        <main className="container mx-auto px-4 pb-8 sm:pb-10 lg:pb-20">
          <div className="max-w-4xl mx-auto space-y-12">

            {/* Mission */}
            <motion.section
              className="bg-gradient-to-br from-[#001822] via-[#002a3a] to-[#001822] border border-[#586102] rounded-xl p-4 sm:p-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="flex items-center gap-2 sm:gap-4 mb-6">
                <FaEdit className="text-3xl text-[#D4A373]" />
                <h2 className="text-3xl font-bold text-white">{english ? "Our mission" : "Notre Mission"}</h2>
              </div>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  {english ? "CENIV publishes original, high-quality content across its platforms. We promote innovation, creativity and excellence in our media projects." : "CENIV s'engage à fournir un contenu de qualité, authentique et créatif à travers ses différentes plateformes. Notre mission est de promouvoir l'innovation, la créativité et l'excellence dans tous nos projets médiatiques."}
                </p>
                <p>
                  {english ? "We believe images and stories can inform, inspire and bring communities together." : "Nous croyons en la puissance de la communication visuelle et narrative pour inspirer, informer et rassembler les communautés autour de valeurs partagées."}
                </p>
              </div>
            </motion.section>

            {/* Principes éditoriaux */}
            <motion.section
              className="bg-gradient-to-br from-[#001822] via-[#002a3a] to-[#001822] border border-[#586102] rounded-xl p-4 sm:p-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <div className="flex items-center gap-2 sm:gap-4 mb-6">
                <FaBalanceScale className="text-3xl text-[#D4A373]" />
                <h2 className="text-3xl font-bold text-white">{english ? "Editorial principles" : "Principes éditoriaux"}</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-[#D4A373]">{english ? "Authenticity" : "Authenticité"}</h3>
                  <p className="text-gray-300">
                    {english ? "Our content reflects our values and creative vision." : "Tous nos contenus reflètent notre engagement sincère envers nos valeurs et notre vision créative."}
                  </p>
                </div>
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-[#D4A373]">{english ? "Quality" : "Qualité"}</h3>
                  <p className="text-gray-300">
                    {english ? "We uphold high production standards in video and design." : "Nous maintenons les plus hauts standards de production dans tous nos projets audiovisuels et graphiques."}
                  </p>
                </div>
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-[#D4A373]">{english ? "Innovation" : "Innovation"}</h3>
                  <p className="text-gray-300">
                    {english ? "We explore new creative and technical approaches." : "Nous explorons constamment de nouvelles approches créatives et technologiques."}
                  </p>
                </div>
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-[#D4A373]">{english ? "Respect" : "Respect"}</h3>
                  <p className="text-gray-300">
                    {english ? "We respect diversity, inclusion and the rights of everyone we feature." : "Nous respectons la diversité, l'inclusion et les droits de toutes les personnes représentées."}
                  </p>
                </div>
              </div>
            </motion.section>

            {/* Standards de contenu */}
            <motion.section
              className="bg-gradient-to-br from-[#001822] via-[#002a3a] to-[#001822] border border-[#586102] rounded-xl p-4 sm:p-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <div className="flex items-center gap-2 sm:gap-4 mb-6">
                <FaShieldAlt className="text-3xl text-[#D4A373]" />
                <h2 className="text-3xl font-bold text-white">{english ? "Content standards" : "Standards de Contenu"}</h2>
              </div>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-[#D4A373] mb-3">{english ? "How we create content" : "Processus de Création"}</h3>
                  <ul className="space-y-2 text-gray-300">
                    <li>{english ? "• Research and document each topic" : "• Recherche approfondie et documentation des sujets traités"}</li>
                    <li>{english ? "• Check sources and verify information" : "• Vérification des sources et validation des informations"}</li>
                    <li>{english ? "• Review and edit with our team" : "• Révision et édition par notre équipe qualifiée"}</li>
                    <li>{english ? "• Check and approve before publication" : "• Test et validation avant publication"}</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-[#D4A373] mb-3">{english ? "Publishing criteria" : "Critères de Publication"}</h3>
                  <ul className="space-y-2 text-gray-300">
                    <li>{english ? "• Relevance and value for readers" : "• Pertinence et valeur ajoutée pour notre audience"}</li>
                    <li>{english ? "• Alignment with our values and editorial policy" : "• Conformité avec nos valeurs et notre ligne éditoriale"}</li>
                    <li>{english ? "• Technical and visual quality" : "• Qualité technique et esthétique irréprochable"}</li>
                    <li>{english ? "• Respect for copyright and intellectual property" : "• Respect des droits d'auteur et de la propriété intellectuelle"}</li>
                  </ul>
                </div>
              </div>
            </motion.section>

            {/* Équipe et gouvernance */}
            <motion.section
              className="bg-gradient-to-br from-[#001822] via-[#002a3a] to-[#001822] border border-[#586102] rounded-xl p-4 sm:p-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <div className="flex items-center gap-2 sm:gap-4 mb-6">
                <FaUsers className="text-3xl text-[#D4A373]" />
                <h2 className="text-3xl font-bold text-white">{english ? "Team and governance" : "Équipe et gouvernance"}</h2>
              </div>
              <div className="space-y-6 text-gray-300">
                <div>
                  <h3 className="text-xl font-semibold text-[#D4A373] mb-3">{english ? "Editorial responsibilities" : "Responsabilités éditoriales"}</h3>
                  <p>
                    {english ? "Our editorial team brings experience in design, video and communications. Each member helps maintain consistent editorial quality." : "Notre équipe éditoriale est composée de professionnels expérimentés dans les domaines du design, de l'audiovisuel et de la communication. Chaque membre contribue à maintenir la cohérence et la qualité de notre ligne éditoriale."}
                  </p>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-[#D4A373] mb-3">{english ? "Review process" : "Processus de Révision"}</h3>
                  <p>
                    {english ? "All content goes through several stages of review. We may edit, correct or remove content that falls short of our standards." : "Tous les contenus passent par un processus de révision rigoureux impliquant multiple niveaux de validation. Nous nous réservons le droit de modifier, corriger ou retirer tout contenu qui ne respecterait pas nos standards."}
                  </p>
                </div>
              </div>
            </motion.section>

            {/* Contact éditorial */}
            <motion.section
              className="bg-gradient-to-br from-[#001822] via-[#002a3a] to-[#001822] border border-[#586102] rounded-xl p-4 sm:p-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              <h2 className="text-2xl font-bold text-[#D4A373] mb-4">{english ? "Editorial contact" : "Contact Éditorial"}</h2>
              <div className="text-gray-300 space-y-2">
                <p>
                  {english ? "Contact us with editorial questions or to report content:" : "Pour toute question concernant notre politique éditoriale ou pour signaler un contenu :"}
                </p>
                <p>
                  <strong>Email :</strong> <a href="mailto:editorial@ceniv.com" className="text-[#D4A373] hover:text-white transition-colors"><EmailAddress address="editorial@ceniv.com" /></a>
                </p>
                <p className="text-sm text-gray-400 mt-6">
                  {english ? "This editorial policy may change." : "Cette politique éditoriale peut évoluer."}
                </p>
              </div>
            </motion.section>

          </div>
        </main>
      </div>
    </>
  );
}