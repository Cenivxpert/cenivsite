// src/pages/PressKit.tsx

import EmailAddress from "../components/EmailAddress";
import { useState } from 'react';
import { useSiteLanguage } from '../hooks/useSiteLanguage';
import { Helmet } from 'react-helmet-async';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Data structure pour organiser les ressources
const pressResources = [
  {
    category: "Documents officiels",
    icon: "📋",
    items: [
      {
        title: "Dossier de presse CENIV",
        description: "Présentation actuelle de CENIV et de ses six activités",
        url: "/press/ceniv-press-fr.pdf",
        type: "PDF",
        action: "download",
        icon: "📄"
      },
      {
        title: "Communiqué de lancement (archive)",
        description: "Document historique relatif au lancement de CENIV",
        url: "/press/CENIV_PressKit.pdf",
        type: "PDF",
        action: "download",
        icon: "📄"
      },
      {
        title: "Texte standard (Boilerplate)",
        description: "Description standard de CENIV pour vos articles",
        url: "/press/boilerplate.txt",
        type: "TXT",
        action: "view",
        icon: "📝"
      },
      {
        title: "Biographies du lancement (archives)",
        description: "Profils historiques du dossier de lancement",
        url: "/press/founders_bios.pdf",
        type: "PDF",
        action: "download",
        icon: "👥"
      }
    ]
  },
  {
    category: "Assets visuels",
    icon: "🎨",
    items: [
      {
        title: "Logo CENIV (Noir)",
        description: "Version haute résolution pour fond clair",
        url: "/press/Ceniv Black.png",
        type: "PNG",
        action: "view",
        icon: "⚫"
      },
      {
        title: "Logo CENIV (Blanc)",
        description: "Version haute résolution pour fond sombre",
        url: "/press/Ceniv White.png",
        type: "PNG",
        action: "view",
        icon: "⚪"
      },
      {
        title: "Logo vectoriel (Blanc)",
        description: "Format vectoriel pour impression",
        url: "/press/Ceniv-removebg white.svg",
        type: "SVG",
        action: "view",
        icon: "◻️"
      },
      {
        title: "Logo vectoriel (Noir)",
        description: "Format vectoriel pour impression",
        url: "/press/Ceniv-removebg black.svg",
        type: "SVG",
        action: "view",
        icon: "◼️"
      },
      {
        title: "Image de promotion",
        description: "Visuel officiel pour communication",
        url: "/assets/image/press-kit-image.png",
        type: "PNG",
        action: "view",
        icon: "🖼️"
      }
    ]
  },
  {
    category: "Galerie média",
    icon: "📸",
    items: [
      {
        title: "Photos & Vidéos HD",
        description: "Collection complète : équipe, behind-the-scenes, événements",
        url: "/photos-gallery",
        type: "Gallery",
        action: "navigate",
        icon: "🎬"
      }
    ]
  }
];

const englishResourcePaths: Record<string, string> = {
  "/press/boilerplate.txt": "/press/boilerplate-en.txt",
  "/press/ceniv-press-fr.pdf": "/press/ceniv-press-en.pdf"
};

const contactInfo = {
  email: "cenivxpert.mk96@outlook.com",
  phone: "+212 601 058 129",
  address: "Marrakech, Maroc",
  website: "https://cenivxpert.com/",
  socials: [
    { name: "Twitter", url: "https://twitter.com/ceniv", icon: "🐦" },
    { name: "LinkedIn", url: "https://www.linkedin.com/company/ceniv-design-digital-communication", icon: "💼" },
    { name: "YouTube", url: "https://www.youtube.com/@CENIV-Diaspora", icon: "▶️" },
    { name: "Facebook News", url: "https://www.facebook.com/cenivnews", icon: "📘" },
    { name: "Facebook Design", url: "https://www.facebook.com/CenivAlbetaDesign/", icon: "🎨" },
    { name: "Instagram", url: "https://www.instagram.com/ceniv_official/", icon: "📸" }
  ]
};

const englishCopy: Record<string, string> = {
  "Dossier de presse CENIV": "CENIV press kit",
  "Présentation actuelle de CENIV et de ses six activités": "An overview of CENIV and its six activities",
  "Documents officiels": "Official documents",
  "Assets visuels": "Visual assets",
  "Galerie média": "Media gallery",
  "Communiqué de lancement (archive)": "Launch press release (archive)",
  "Document historique relatif au lancement de CENIV": "Historical document from the launch of CENIV",
  "Texte standard (Boilerplate)": "Company boilerplate",
  "Description standard de CENIV pour vos articles": "Standard CENIV description for articles",
  "Biographies du lancement (archives)": "Launch biographies (archive)",
  "Profils historiques du dossier de lancement": "Profiles from the original press kit",
  "Logo CENIV (Noir)": "CENIV logo (black)",
  "Version haute résolution pour fond clair": "High-resolution version for light backgrounds",
  "Logo CENIV (Blanc)": "CENIV logo (white)",
  "Version haute résolution pour fond sombre": "High-resolution version for dark backgrounds",
  "Logo vectoriel (Blanc)": "Vector logo (white)",
  "Logo vectoriel (Noir)": "Vector logo (black)",
  "Format vectoriel pour impression": "Vector file for print",
  "Image de promotion": "Promotional image",
  "Visuel officiel pour communication": "Official image for communications",
  "Photos & Vidéos HD": "HD photos and videos",
  "Collection complète : équipe, behind-the-scenes, événements": "Team, behind-the-scenes and event media",
  "Espace Presse": "Press room",
  "Dossier de Presse": "Press kit",
  "Ressources disponibles": "Available resources",
  "Contact Presse": "Press enquiries",
  "Téléphone": "Phone",
  "Adresse": "Address",
  "Site web": "Website",
  "Suivez-nous": "Follow us"
};

export default function PressKit() {
  const { locale } = useSiteLanguage();
  const english = locale === "en";
  const translate = (value: string) => english ? englishCopy[value] ?? value : value;
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);

  return (
    <>
      <Helmet>
        <title>{english ? "Press kit | CENIV" : "Dossier de presse | CENIV"}</title>
        <meta name="description" content={english ? "Find the CENIV press kit, logos and media resources." : "Retrouvez le dossier de presse, les logos et les ressources médias de CENIV."} />
        <meta name="keywords" content="CENIV, dossier de presse, communiqué, logos, bios fondateurs, média, design, communication" />
      </Helmet>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-br from-[#001822] via-[#002a3a] to-[#001822] text-white">
        <div className="container mx-auto px-4 pt-24 pb-10 sm:pb-14 lg:pb-20">
          
          {/* Header Hero Section */}
          <div className="text-center mb-10 lg:mb-16 animate-fade-in-up">
            <div className="inline-flex items-center gap-3 mb-6 px-6 py-3 bg-white/5 backdrop-blur-lg rounded-full border border-white/10">
              <span className="text-2xl">📰</span>
              <span className="text-[#D4A373] font-semibold">{translate("Espace Presse")}</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold py-2 lg:py-4 mb-4 lg:mb-6 bg-gradient-to-r from-[#D4A373] via-white to-[#D4A373] bg-clip-text text-transparent">
              {translate("Dossier de Presse")}
            </h1>
            <p className="text-base sm:text-lg lg:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              {english ? "Find press materials for CENIV, a media and creative platform for the African diaspora." : "Retrouvez les ressources presse de CENIV, une plateforme média et créative pour la diaspora africaine."} 
            </p>
            <p className="mt-2 text-sm sm:text-base lg:text-xl text-[#D4A373]">
              {english ? "Founded on 10 March 2025 in Marrakech" : "Fondé le 10 mars 2025 à Marrakech"}
            </p>
          </div>

          {/* Resources Grid */}
          <div className="max-w-7xl mx-auto mb-10 lg:mb-16">
            <h2 className="text-3xl font-bold text-center mb-6 lg:mb-12 text-[#D4A373]">
              {translate("Ressources disponibles")}
            </h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
              {pressResources.map((category, categoryIdx) => (
                <div
                  key={category.category}
                  className={`group bg-white/5 backdrop-blur-lg rounded-3xl p-4 sm:p-8 border border-white/10
                    hover:bg-white/10 hover:border-[#D4A373]/50 transition-all duration-500
                    hover:scale-105 hover:shadow-2xl hover:shadow-[#D4A373]/20
                    animate-fade-in-up cursor-pointer`}
                  style={{ animationDelay: `${categoryIdx * 0.2}s` }}
                  onClick={() => setSelectedCategory(selectedCategory === categoryIdx ? null : categoryIdx)}
                >
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className="shrink-0 text-3xl sm:text-4xl">{category.icon}</div>
                    <h3 className="min-w-0 text-xl sm:text-2xl font-bold text-[#D4A373] group-hover:text-white transition-colors duration-300">
                      {translate(category.category)}
                    </h3>
                  </div>

                  {/* Items List */}
                  <div className={`space-y-4 overflow-hidden transition-all duration-500 ${
                    selectedCategory === categoryIdx ? 'max-h-[1000px] opacity-100' : 'max-h-60 opacity-75'
                  }`}>
                    {category.items.map((item, itemIdx) => (
                      <div
                        key={item.title}
                        className={`group/item bg-[#D4A373]/10 border border-[#D4A373]/30 rounded-xl p-3 sm:p-4
                          hover:bg-[#D4A373]/20 hover:border-[#D4A373] transition-all duration-300 
                          transform hover:translate-x-2 hover:scale-102
                          animate-slide-in-right`}
                        style={{ animationDelay: `${categoryIdx * 0.2 + itemIdx * 0.1}s` }}
                      >
                        <a
                          href={english ? englishResourcePaths[item.url] ?? item.url : item.url}
                          {...(item.action === 'download' ? { download: true } : {})}
                          target={item.action === 'navigate' ? '_self' : '_blank'}
                          rel="noopener noreferrer"
                          className="block"
                        >
                          <div className="flex items-start gap-2 sm:gap-4">
                            <div className="text-2xl flex-shrink-0 group-hover/item:animate-bounce">
                              {item.icon}
                            </div>
                            <div className="min-w-0 flex-grow">
                              <div className="flex flex-wrap items-center gap-2 mb-2 xl:flex-nowrap xl:gap-3">
                                <h4 className="font-bold text-white group-hover/item:text-[#D4A373] transition-colors">
                                  {translate(item.title)}
                                  {english && ["/press/CENIV_PressKit.pdf", "/press/founders_bios.pdf"].includes(item.url) && " (French)"}
                                </h4>
                                <span className="px-2 py-1 bg-[#D4A373]/20 text-[#D4A373] text-xs rounded-full font-medium">
                                  {item.type}
                                </span>
                              </div>
                              <p className="text-gray-300 text-sm leading-relaxed">
                                {translate(item.description)}
                              </p>
                            </div>
                            <div className="hidden xl:block text-[#D4A373] opacity-0 group-hover/item:opacity-100 transition-opacity duration-300">
                              {item.action === 'download' ? '⬇️' : '→'}
                            </div>
                          </div>
                        </a>
                      </div>
                    ))}
                  </div>

                  {/* Expand Indicator */}
                  <div className="flex justify-center mt-6">
                    <div className={`w-8 h-8 rounded-full bg-[#D4A373]/20 flex items-center justify-center
                      cursor-pointer hover:bg-[#D4A373]/40 transition-all duration-300
                      ${selectedCategory === categoryIdx ? 'rotate-180' : ''}`}>
                      <span className="text-[#D4A373] font-bold">↓</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Section */}
          <div className="max-w-4xl mx-auto">
            <div className="bg-white/5 backdrop-blur-lg rounded-3xl p-4 sm:p-8 border border-white/10 animate-fade-in-up">
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-3 mb-4 px-6 py-3 bg-[#D4A373]/10 rounded-full">
                  <span className="text-2xl">📞</span>
                  <span className="text-[#D4A373] font-semibold text-xl">{translate("Contact Presse")}</span>
                </div>
                <p className="text-gray-300">
                  {english ? "Press information and interview requests." : "Informations presse et demandes d’interview."}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-start">
                {/* Contact Info */}
                <div className="w-full min-w-0 space-y-3 lg:space-y-6">
                  <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-1 p-3 sm:p-4 lg:gap-x-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors duration-300">
                    <div className="text-2xl lg:row-span-2">✉️</div>
                    <p className="text-[#D4A373] font-semibold">Email</p>
                    <a href={`mailto:${contactInfo.email}`} className="col-span-2 min-w-0 lg:col-span-1 text-[clamp(0.8125rem,3.8vw,1rem)] text-white hover:text-[#D4A373] transition-colors">
                      <EmailAddress address={contactInfo.email} />
                    </a>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors duration-300">
                    <div className="text-2xl">📱</div>
                    <div>
                      <p className="text-[#D4A373] font-semibold">{translate("Téléphone")}</p>
                      <a href={`tel:${contactInfo.phone}`} className="text-white hover:text-[#D4A373] transition-colors">
                        {contactInfo.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors duration-300">
                    <div className="text-2xl">📍</div>
                    <div>
                      <p className="text-[#D4A373] font-semibold">{translate("Adresse")}</p>
                      <p className="text-white">{english ? "Marrakech, Morocco" : contactInfo.address}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors duration-300">
                    <div className="text-2xl">🌐</div>
                    <div>
                      <p className="text-[#D4A373] font-semibold">{translate("Site web")}</p>
                      <a href={contactInfo.website} target="_blank" rel="noopener noreferrer" 
                         className="text-white hover:text-[#D4A373] transition-colors">
                        {new URL(contactInfo.website).hostname}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Social Networks */}
                <div className="w-full min-w-0">
                  <h4 className="text-xl font-bold text-[#D4A373] mb-3 lg:mb-6 text-center">
                    {translate("Suivez-nous")}
                  </h4>
                  <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 lg:gap-4">
                    {contactInfo.socials.map((social) => (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`group flex min-h-11 min-w-0 items-center gap-3 p-4 bg-[#D4A373]/10 rounded-xl 
                          hover:bg-[#D4A373] hover:text-[#001822] transition-all duration-300 
                          lg:hover:scale-105`}
                      >
                        <span className="shrink-0 text-xl group-hover:animate-bounce">{social.icon}</span>
                        <span className="min-w-0 font-medium">{social.name}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CSS personnalisé pour les animations */}
      <style>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slide-in-right {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
          opacity: 0;
        }
        
        .animate-slide-in-right {
          animation: slide-in-right 0.6s ease-out forwards;
          opacity: 0;
        }
        
        .hover\\:scale-102:hover {
          transform: scale(1.02);
        }
      `}</style>

      <Footer />
    </>
  );
}