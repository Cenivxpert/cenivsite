import { useSiteLanguage } from '../hooks/useSiteLanguage';
import { Helmet } from 'react-helmet-async';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useState, useEffect } from "react";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "CENIV",
  "url": "https://cenivxpert.com",
  "logo": "https://cenivxpert.com/assets/ico/ceniv_logo_rev_white2.png",
  "sameAs": [
    "https://www.youtube.com/@CENIV-Diaspora",
    "https://www.facebook.com/cenivnews",
    "https://www.linkedin.com/company/ceniv-design-digital-communication",
    "https://www.instagram.com/ceniv_official"
  ],
  "founder": {"@type": "Person", "name": "Christian Serge Azane"},
  "foundingDate": "2025-03-10",
  "description": "CENIV est une entité média et créative dédiée à la communication digitale et visuelle."
}

const tabs = [
  {
    label: "Product Designer",
    name: "Christian Serge Azane",
    role: "Product Identity Designer",
    img: "/press/photos-video-hd/about-us/product_designer2.jpg",
    text: "Chris crée des systèmes visuels audacieux et mémorables — des logos aux modèles sociaux — qui aident les marques personnelles à se démarquer avec style et cohérence sur toutes les plateformes. Création et maintenance sites web. Assure une qualité constante."
  },
  {
    label: "Brand Strategist",
    name: "Prince Nalimo",
    role: "Brand Strategist",
    img: "/press/photos-video-hd/about-us/brand_strategist2.jpg",
    text: "Prince Nalimo a participé au lancement de CENIV et a contribué à ses premiers travaux de stratégie de marque."
  },
  {
    label: "Reporter terrain",
    name: "Diakité Mamadou",
    role: "Reporter terrain",
    img: "/press/photos-video-hd/about-us/reporter_terrain2.jpg",
    text: "Diakité réalise des interviews, micros-trottoirs et vidéos de motivation. Assure la présence de CENIV sur le terrain et le lien direct avec le public. Propose des sujets pertinents en accord avec la vision de CENIV et diffuse les contenus sur les canaux adaptés."
  }
];

const profilesEnglish = [
  { label: "Product designer", role: "Product identity designer", text: "Christian develops visual identities, social media templates and websites." },
  { label: "Brand strategy", role: "Brand strategy at launch", text: "Prince Nalimo took part in launching CENIV and contributed to its early brand strategy." },
  { label: "Field reporter", role: "Field reporter", text: "Diakité conducts interviews, street interviews and produces motivational videos." }
];

export default function About() {
  const { locale } = useSiteLanguage();
  const english = locale === "en";
  const [activeTab, setActiveTab] = useState(0);

  // Défilement automatique toutes les 15 secondes
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTab(current => (current + 1) % tabs.length);
    }, 15000); // 15 secondes

    return () => clearInterval(interval);
  }, []); // Le tableau vide signifie que cet effet ne s'exécute qu'une fois au montage

  return (
    <>
      <Helmet>
        <title>{english ? "About CENIV" : "À propos de CENIV"}</title>
        <meta name="description" content={english ? "Learn about CENIV, its mission and its origins." : "Découvrez la mission et les origines de CENIV."} />
        <meta name="keywords" content="CENIV, diaspora, média, design, communication" />
      </Helmet>
      <Navbar />
      <main lang={locale} className="min-h-screen bg-gradient-to-br from-[#001822] via-[#002a3a] to-[#001822] text-gray-100 pt-20">
        <div className="w-full px-4 py-8">
          <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
          <h1 className="text-4xl md:text-5xl font-bold mb-8 text-white text-center">{english ? "Who we are" : "Qui sommes-nous ?"}</h1>
          <div className="w-full space-y-8">
            <p className="text-base sm:text-lg lg:text-xl text-white leading-relaxed text-center">
              {english
                ? "CENIV helps the African diaspora find information and opportunities, wherever they live. We highlight African talent and initiatives through our media, publications, creative services and digital tools."
                : "CENIV facilite l’accès à l’information et aux opportunités pour la diaspora africaine, où qu’elle vive. Nos médias, publications, services créatifs et outils numériques donnent de la visibilité aux talents et aux initiatives africaines."}
            </p>
            {/* Section Tabs Mobirise style */}
            <section className="w-full bg-[#001822] rounded-xl py-10 px-8 md:px-16 lg:px-24 xl:px-32 shadow-lg mt-8 mx-auto">
              <div className="flex flex-col lg:flex-row gap-8 xl:gap-16 items-start justify-between">
                {/* Colonne gauche : Tabs + texte */}
                <div className="w-full lg:w-3/5 flex flex-col">
                  <div className="flex flex-wrap gap-4 mb-8">
                    {tabs.map((tab, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveTab(idx)}
                        className={`px-6 py-2 rounded-lg font-serif text-lg transition outline-none
                          ${activeTab === idx
                            ? "bg-white text-black font-semibold"
                            : "bg-[#232323] text-white"}`}
                        style={{ border: "none" }}
                        aria-selected={activeTab === idx}
                        role="tab"
                      >
                        {english ? profilesEnglish[idx].label : tab.label}
                      </button>
                    ))}
                  </div>
                  <div className="mt-2">
                    <p 
                      className="font-serif text-white text-2xl md:text-3xl lg:text-4xl leading-relaxed mb-0"
                    >{english ? profilesEnglish[activeTab].text : tabs[activeTab].text}</p>
                  </div>
                </div>
                {/* Colonne droite : image + nom + rôle */}
                <div className="w-full lg:w-2/5 flex flex-col items-start justify-center">
                  <div className="image-wrap mb-4">
                    <img
                      src={tabs[activeTab].img}
                      alt={tabs[activeTab].name}
                      className="rounded-2xl object-cover aspect-square w-[220px] max-w-full lg:w-[300px] shadow"
                    />
                  </div>
                  <h4 className="font-serif text-white text-3xl md:text-4xl font-bold mb-2 text-left leading-relaxed">
                    {tabs[activeTab].name}
                  </h4>
                  <p className="item-role text-white text-base sm:text-lg lg:text-xl font-medium text-left leading-relaxed">
                    {english ? profilesEnglish[activeTab].role : tabs[activeTab].role}
                  </p>
                </div>
              </div>
            </section>
            <div className="mt-12 text-center">
              <p className="text-white text-sm opacity-70 leading-relaxed">
                {english
                  ? "Christian Serge Azane launched CENIV in Marrakech on 10 March 2025. His experience studying abroad showed him how hard it could be to find information about internships, jobs and starting a business."
                  : "Christian Serge Azane a lancé CENIV à Marrakech le 10 mars 2025. Son expérience d’étudiant à l’étranger lui a montré combien il pouvait être difficile de trouver des informations sur les stages, l’emploi et la création d’activité."}
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}