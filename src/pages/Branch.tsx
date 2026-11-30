import { activities } from "../data/activities";
import { useSiteLanguage } from "../hooks/useSiteLanguage";
// src/pages/Branch.tsx
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Helmet } from 'react-helmet-async';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Data structure for branches and their content
const branches = [
  {
    name: "CENIV TV",
    platforms: [
      {
        name: "YouTube",
        playlists: [
          {
            title: "Motivation (Shorts)",
            objective: "Inspirer et motiver l’audience avec de courtes vidéos percutantes.",
          },
          {
            title: "Podcasts (Audio & Vidéos)",
            objective:
              "Partager des échanges approfondis sur des sujets variés liés à l’entrepreneuriat, la créativité et la société.",
          },
          {
            title: "News in 1 Min – Afrique de l’Ouest & Centrale (Shorts)",
            objective:
              "Informer rapidement sur l’actualité régionale en un format express.",
          },
          {
            title: "Vibes (Vidéos)",
            objective:
              "Créer un espace positif et divertissant, pour partager l’ambiance et l’énergie de CENIV et de ses projets.",
          },
          {
            title: "CENIV Tips (Shorts)",
            objective:
              "Offrir de la valeur avec des astuces et des conseils pratiques.",
          },
        ],
      },
    ],
    live: true,
    audience: "Diaspora, étudiants et professionnels",
    features: [
      "YouTube Short, vidéo format YouTube",
    ],
    links: [
      {
        name: "YouTube",
        url: "https://www.youtube.com/@CENIV-Diaspora",
        icon: "▶️",
      },
    ],
  },
  {
    name: "Ceniv Albeta Design",
    platforms: [
      {
        name: "Facebook",
        playlists: [
          {
            title: "Ceniv Albeta Design : Λγσ$",
            objective: "Présentation de nos créations, tutoriels courts (Réels), processus de création, culture & inspiration, interaction avec le public.",
          },
        ],
      },
    ],
    services: [
      "Graphisme",
      "Branding",
      "Web design",
      "Gestion de pages réseaux sociaux",
    ],
    audience:
      "Tout profil ou toute personne désirant créer sa marque, lancer son business.",
    links: [
      {
        name: "Facebook",
        url: "https://www.facebook.com/CenivAlbetaDesign/",
        icon: "📘",
      },
    ],
  },
  {
    name: "Ceniv News",
    platforms: [
      {
        name: "Facebook",
        playlists: [
          {
            title: "Actualités Afrique de l’Ouest & Afrique centrale",
            objective:
              "Actus locales, internationales, communautaires. Photos, extraits vidéos, résumés clairs, liens pour approfondir.",
          },
        ],
      },
    ],
    audience: "Tout profil confondu et concerné.",
    links: [
      {
        name: "Facebook",
        url: "https://www.facebook.com/cenivnews",
        icon: "📘",
      },
    ],
  },
  {
    name: "CENIV Corporate",
    platforms: [
      {
        name: "LinkedIn",
        playlists: [
          {
            title: "CENIV | Design, Digital & Communication",
            objective:
              "Présentation de l’entreprise, promotion des produits & services, partage de contenus & actualités, organisation et développement des relations professionnelles.",
          },
        ],
      },
      {
        name: "Instagram",
        playlists: [
          {
            title: "CENIV Official",
            objective:
              "Contenu visuel, behind-the-scenes, culture d'entreprise, showcase des projets et inspiration créative pour la communauté CENIV.",
          },
        ],
      },
    ],
    audience: "Professionnels, clients, partenaires, communauté créative",
    links: [
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/company/ceniv-design-digital-communication",
        icon: "💼",
      },
      {
        name: "Instagram",
        url: "https://www.instagram.com/ceniv_official/",
        icon: "📸",
      },
    ],
  },
];

// Styles supprimés - remplacés par Tailwind CSS

export default function Branch() {
  const { locale } = useSiteLanguage();
  const english = locale === "en";
  const reduceMotion = useReducedMotion();
  const blog = activities.find((activity) => activity.name === "Ceniv Blog");
  const [hoveredCard, setHoveredCard] = React.useState<number | null>(null);
  const [selectedBranch, setSelectedBranch] = React.useState<number | null>(null);

  return (
    <>
      <Helmet>
        <title>{english ? "Activities" : "Activités"} | CENIV</title>
        <meta name="description" content="Découvrez les différentes branches et pages de CENIV, chacune dédiée à un aspect unique de notre écosystème média et créatif." />
        <meta name="keywords" content="CENIV, branches, pages, médias, design, communication, diaspora" />
      </Helmet>
      <Navbar />  

      {/* Hero Section */}
      <div className="min-h-screen bg-gradient-to-br from-[#001822] via-[#002a3a] to-[#001822] text-white">
        <div className="container mx-auto px-4 pt-24 pb-10 sm:pb-12 lg:pb-16">
          {/* Header avec animation */}
          <div className="text-center mb-10 lg:mb-16 animate-fade-in-up">
            <h1 className="text-5xl md:text-7xl font-bold py-2 lg:py-4 mb-4 lg:mb-6 bg-gradient-to-r from-[#D4A373] via-white to-[#D4A373] bg-clip-text text-transparent">
              {english ? "Our Activities" : "Nos activités"}
            </h1>
            <p className="text-base sm:text-lg lg:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              {english ? "Explore the six activities of CENIV." : "Découvrez les six activités de CENIV."}
            </p>
          </div>

          {blog && (
            <motion.article
              aria-labelledby="ceniv-blog-title"
              initial={reduceMotion ? false : { y: 20 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="relative isolate mx-auto mb-6 grid max-w-7xl overflow-hidden rounded-[2rem] border border-violet-200/20 bg-[#13142e] shadow-2xl shadow-black/30 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
            >
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_0%,rgba(124,79,224,0.45),transparent_65%)]" />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgba(216,199,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(216,199,255,0.07)_1px,transparent_1px)] bg-[size:48px_48px]" />
              <div className="flex min-w-0 flex-col items-start justify-center px-5 py-7 sm:p-10 lg:p-14">
                <h2 id="ceniv-blog-title" className="text-2xl font-bold text-white md:text-4xl">{blog.name}</h2>
                <p className="mt-3 text-base leading-relaxed text-violet-100 sm:text-lg">
                  {english
                    ? "Resources for the African diaspora on studying, working and starting a business."
                    : "Des ressources pour la diaspora africaine sur les études, l’emploi et la création d’activité."}
                </p>
                <span className="mt-5 inline-flex rounded-full border border-violet-200/25 bg-violet-200/10 px-3 py-1.5 text-sm text-violet-50">
                  {english ? "In development" : "En préparation"}
                </span>
              </div>
              <figure className="relative mx-4 mb-4 min-w-0 overflow-hidden rounded-2xl border border-violet-200/25 bg-[#201b42] sm:mx-6 sm:mb-6 md:ml-0 md:mt-6">
                <img
                  src={blog.image}
                  alt=""
                  className="aspect-[4/3] w-full object-cover object-top md:aspect-[16/10]"
                />
                <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#201b42] to-transparent" />
              </figure>
            </motion.article>
          )}

          <ul className="mx-auto mb-10 lg:mb-16 grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {activities.filter((activity) => activity !== blog).map(activity => (
              <li className="rounded-3xl border border-white/10 bg-white/5 p-4 sm:p-6" key={activity.name}>
                <h2 className="text-xl font-bold text-[#D4A373]">{activity.name}</h2>
                <p className="my-3 text-gray-300">{english ? activity.en : activity.fr}</p>
                {activity.url ? (
                  <a className="inline-block py-2 text-[#D4A373] underline" href={activity.url}>{english ? "Explore" : "Découvrir"} {activity.name}</a>
                ) : (
                  <span className="text-gray-300">{english ? "In development" : "En préparation"}</span>
                )}
              </li>
            ))}
          </ul>

          {/* Grid des branches */}
          <div lang="fr" className="grid md:grid-cols-2 gap-8 max-w-7xl mx-auto">
            {branches.map((branch, idx) => (
              <div
                key={branch.name}
                className={`group relative bg-white/5 backdrop-blur-lg rounded-3xl p-8 border border-white/10 
                  hover:bg-white/10 hover:border-[#D4A373]/50 transition-all duration-500 cursor-pointer
                  hover:scale-105 hover:shadow-2xl hover:shadow-[#D4A373]/20
                  animate-fade-in-up`}
                style={{ animationDelay: `${idx * 0.2}s` }}
                onMouseEnter={() => setHoveredCard(idx)}
                onMouseLeave={() => setHoveredCard(null)}
                onClick={() => setSelectedBranch(selectedBranch === idx ? null : idx)}
              >
                {/* Header de la carte */}
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl md:text-3xl font-bold text-[#D4A373] group-hover:text-white transition-colors duration-300">
                    {branch.name}
                  </h2>
                  <div className={`w-6 h-6 rounded-full bg-[#D4A373] transform transition-all duration-300
                    ${hoveredCard === idx ? 'scale-125 bg-white' : ''}`} />
                </div>

                {/* Liens sociaux avec animations */}
                {branch.links && (
                  <div className="flex flex-wrap gap-3 mb-6">
                    {branch.links.map((link, linkIdx) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`group/link flex items-center gap-2 px-4 py-2 bg-[#D4A373]/20 
                          hover:bg-[#D4A373] rounded-full text-white hover:text-[#001822] 
                          transition-all duration-300 transform hover:scale-110
                          animate-slide-in-right`}
                        style={{ animationDelay: `${(idx * 0.2) + (linkIdx * 0.1)}s` }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <span className="text-lg group-hover/link:animate-bounce">
                          {link.icon}
                        </span>
                        <span className="font-medium">{link.name}</span>
                      </a>
                    ))}
                  </div>
                )}

                {/* Contenu expandable */}
                <div className={`overflow-hidden transition-all duration-500 ${
                  selectedBranch === idx ? 'max-h-[2000px] opacity-100' : 'max-h-32 opacity-75'
                }`}>
                  {branch.platforms.map((platform, platformIdx) => (
                    <div key={platform.name} className="mb-6">
                      <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-[#D4A373]" />
                        {platform.name}
                      </h3>
                      <div className="space-y-3">
                        {platform.playlists.map((playlist, playlistIdx) => (
                          <div
                            key={playlist.title}
                            className={`bg-[#D4A373]/10 border-l-4 border-[#D4A373] rounded-r-xl p-4
                              hover:bg-[#D4A373]/20 transition-all duration-300 transform hover:translate-x-2
                              animate-fade-in-left`}
                            style={{ 
                              animationDelay: `${(idx * 0.2) + (platformIdx * 0.1) + (playlistIdx * 0.05)}s` 
                            }}
                          >
                            <h4 className="font-bold text-white mb-2 flex items-center gap-2">
                              <span className="text-[#D4A373]">▶</span>
                              {playlist.title}
                            </h4>
                            <p className="text-gray-300 text-sm leading-relaxed">
                              🎯 {playlist.objective}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}

                  {/* Informations supplémentaires */}
                  <div className="space-y-4 mt-6">
                    {branch.live && (
                      <div className="flex items-center gap-2 text-red-400 font-semibold">
                        <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                        Live disponible
                      </div>
                    )}

                    {branch.services && (
                      <div className="bg-blue-500/10 rounded-xl p-4">
                        <h4 className="font-bold text-blue-300 mb-2">Services :</h4>
                        <div className="flex flex-wrap gap-2">
                          {branch.services.map((service) => (
                            <span
                              key={service}
                              className="px-3 py-1 bg-blue-500/20 text-blue-200 rounded-full text-sm
                                hover:bg-blue-500/30 transition-colors duration-200"
                            >
                              {service}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {branch.features && (
                      <div className="bg-green-500/10 rounded-xl p-4">
                        <h4 className="font-bold text-green-300 mb-2">Fonctionnalités :</h4>
                        <ul className="space-y-1">
                          {branch.features.map((feature) => (
                            <li key={feature} className="text-green-200 text-sm flex items-center gap-2">
                              <span className="text-green-400">✓</span>
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {branch.audience && (
                      <div className="bg-purple-500/10 rounded-xl p-4">
                        <h4 className="font-bold text-purple-300 mb-2">Public cible :</h4>
                        <p className="text-purple-200 text-sm italic">{branch.audience}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Indicateur d'expansion */}
                <div className="flex justify-center mt-4">
                  <div className={`w-8 h-8 rounded-full bg-[#D4A373]/20 flex items-center justify-center
                    cursor-pointer hover:bg-[#D4A373]/40 transition-all duration-300
                    ${selectedBranch === idx ? 'rotate-180' : ''}`}>
                    <span className="text-[#D4A373] font-bold">↓</span>
                  </div>
                </div>
              </div>
            ))}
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
        
        @keyframes fade-in-left {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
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
        
        .animate-fade-in-left {
          animation: fade-in-left 0.6s ease-out forwards;
          opacity: 0;
        }
        
        .animate-slide-in-right {
          animation: slide-in-right 0.5s ease-out forwards;
          opacity: 0;
        }
      `}</style>

      <Footer />
    </>
  );
}