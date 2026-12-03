import { activities } from "../data/activities";
import { useSiteLanguage } from "../hooks/useSiteLanguage";
// src/pages/Branch.tsx
import React from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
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
            objective: { fr: "Inspirer et motiver l’audience avec de courtes vidéos percutantes.", en: "Short videos to inspire and motivate viewers." },
          },
          {
            title: { fr: "Podcasts (Audio & Vidéos)", en: "Podcasts (Audio & Video)" },
            objective:
              { fr: "Partager des échanges approfondis sur des sujets variés liés à l’entrepreneuriat, la créativité et la société.", en: "In-depth conversations about entrepreneurship, creativity and society." },
          },
          {
            title: { fr: "News in 1 Min – Afrique de l’Ouest & Centrale (Shorts)", en: "West & Central African News in 1 Minute (Shorts)" },
            objective:
              { fr: "Informer rapidement sur l’actualité régionale en un format express.", en: "Quick updates on regional news." },
          },
          {
            title: { fr: "Vibes (Vidéos)", en: "Vibes (Videos)" },
            objective:
              { fr: "Créer un espace positif et divertissant, pour partager l’ambiance et l’énergie de CENIV et de ses projets.", en: "Upbeat videos that share the spirit of CENIV and its projects." },
          },
          {
            title: "CENIV Tips (Shorts)",
            objective:
              { fr: "Offrir de la valeur avec des astuces et des conseils pratiques.", en: "Practical tips and advice." },
          },
        ],
      },
    ],
    live: true,
    audience: { fr: "Diaspora, étudiants et professionnels", en: "Diaspora communities, students and professionals" },
    features: [
      { fr: "YouTube Short, vidéo format YouTube", en: "YouTube Shorts and full-length videos" },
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
            objective: { fr: "Présentation de nos créations, tutoriels courts (Réels), processus de création, culture & inspiration, interaction avec le public.", en: "Our work, short tutorials, a look at our creative process, cultural inspiration and conversations with our audience." },
          },
        ],
      },
    ],
    services: [
      { fr: "Graphisme", en: "Graphic design" },
      "Branding",
      "Web design",
      { fr: "Gestion de pages réseaux sociaux", en: "Social media page management" },
    ],
    audience:
      { fr: "Tout profil ou toute personne désirant créer sa marque, lancer son business.", en: "Anyone looking to create a brand or start a business." },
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
            title: { fr: "Actualités Afrique de l’Ouest & Afrique centrale", en: "West and Central African news" },
            objective:
              { fr: "Actus locales, internationales, communautaires. Photos, extraits vidéos, résumés clairs, liens pour approfondir.", en: "Local, international and community news with photos, video clips, clear summaries and links to learn more." },
          },
        ],
      },
    ],
    audience: { fr: "Tout profil confondu et concerné.", en: "Anyone interested in news from the region and its diaspora." },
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
              { fr: "Présentation de l’entreprise, promotion des produits & services, partage de contenus & actualités, organisation et développement des relations professionnelles.", en: "Company updates, products and services, and opportunities to connect with CENIV professionally." },
          },
        ],
      },
      {
        name: "Instagram",
        playlists: [
          {
            title: "CENIV Official",
            objective:
              { fr: "Contenu visuel, behind-the-scenes, culture d'entreprise, showcase des projets et inspiration créative pour la communauté CENIV.", en: "Visual stories, behind-the-scenes content, company culture, selected projects and creative inspiration." },
          },
        ],
      },
    ],
    audience: { fr: "Professionnels, clients, partenaires, communauté créative", en: "Professionals, clients, partners and the creative community" },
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

const arabicDetails: Record<string, string> = {
  "Podcasts (Audio & Video)": "بودكاست صوتي ومرئي",
  "In-depth conversations about entrepreneurship, creativity and society.": "حوارات معمّقة عن ريادة الأعمال والإبداع والمجتمع.",
  "West & Central African News in 1 Minute (Shorts)": "أخبار غرب ووسط أفريقيا في دقيقة",
  "Quick updates on regional news.": "موجز سريع لأخبار المنطقة.",
  "Vibes (Videos)": "فيديوهات من أجواء CENIV",
  "Upbeat videos that share the spirit of CENIV and its projects.": "فيديوهات تعكس أجواء CENIV ومشاريعها.",
  "Practical tips and advice.": "نصائح وإرشادات عملية.",
  "Diaspora communities, students and professionals": "الجاليات الأفريقية والطلاب والمهنيون",
  "YouTube Shorts and full-length videos": "مقاطع يوتيوب قصيرة وفيديوهات كاملة",
  "Our work, short tutorials, a look at our creative process, cultural inspiration and conversations with our audience.": "أعمالنا ودروس قصيرة ولمحات عن عملية التصميم وإلهام ثقافي وحوار مع الجمهور.",
  "Graphic design": "تصميم جرافيكي",
  "Branding": "بناء الهوية",
  "Web design": "تصميم المواقع",
  "Social media page management": "إدارة صفحات التواصل الاجتماعي",
  "Anyone looking to create a brand or start a business.": "كل من يرغب في إنشاء علامة تجارية أو إطلاق مشروع.",
  "West and Central African news": "أخبار غرب ووسط أفريقيا",
  "Local, international and community news with photos, video clips, clear summaries and links to learn more.": "أخبار محلية ودولية ومجتمعية مع صور ومقاطع فيديو وملخصات وروابط للمزيد.",
  "Anyone interested in news from the region and its diaspora.": "المهتمون بأخبار المنطقة وجالياتها.",
  "Company updates, products and services, and opportunities to connect with CENIV professionally.": "أخبار CENIV ومنتجاتها وخدماتها وفرص التواصل المهني معها.",
  "Visual stories, behind-the-scenes content, company culture, selected projects and creative inspiration.": "قصص بصرية وكواليس وثقافة الفريق ومشاريع مختارة وإلهام إبداعي.",
  "Professionals, clients, partners and the creative community": "المهنيون والعملاء والشركاء والمجتمع الإبداعي",
  "CENIV Tips (Shorts)": "نصائح CENIV في مقاطع قصيرة",
  "Read the news": "اقرأ الأخبار",
  "Browse the guides": "تصفّح الأدلة",
  "Watch the videos": "شاهد الفيديوهات",
  "View the designs": "شاهد الأعمال",
  "Open Pulse": "افتح Pulse"
};

const arabicDescriptions: Record<string, string> = {
  "Ceniv News": "أخبار الجاليات الأفريقية وبلدانها الأصلية.",
  "Ceniv Édition": "أدلّة رقمية للسفر واكتشاف الوجهات.",
  "CENIV TV": "فيديوهات وقصص عن الجاليات الأفريقية.",
  "Ceniv Albeta Design": "تصميم بصري وهوية إبداعية.",
  "Ceniv Pulse": "مساعد لإدارة شبكات التواصل وتحليل الأداء.",
};

const activityThemes = [
  { name: "Ceniv Blog", actionFr: "", actionEn: "", background: "#13142e", accent: "#7c4fe0", frame: "#201b42" },
  { name: "Ceniv News", actionFr: "Lire les actualités", actionEn: "Read the news", background: "#271e11", accent: "#c48a27", frame: "#352616" },
  { name: "Ceniv Édition", actionFr: "Explorer les guides", actionEn: "Browse the guides", background: "#142821", accent: "#609176", frame: "#1b352a" },
  { name: "CENIV TV", actionFr: "Voir les vidéos", actionEn: "Watch the videos", background: "#2a161e", accent: "#d34768", frame: "#351824" },
  { name: "Ceniv Albeta Design", actionFr: "Voir les créations", actionEn: "View the designs", background: "#102433", accent: "#379ccc", frame: "#163245" },
  { name: "Ceniv Pulse", actionFr: "Ouvrir Pulse", actionEn: "Open Pulse", background: "#1a1936", accent: "#6366e9", frame: "#24224a" },
];

const sectionId = (prefix: string, name: string) =>
  `${prefix}-${name.toLowerCase().replaceAll(" ", "-")}`;

function ScrollActivityCard({ titleId, background, children }: React.PropsWithChildren<{ titleId: string; background: string }>) {
  const anchor = React.useRef<HTMLDivElement>(null);
  const inView = useInView(anchor, { amount: 0.4 });
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: anchor, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.42, 0.58, 1], [0.85, 1, 1, 0.85]);
  const y = useTransform(scrollYProgress, [0, 0.42, 0.58, 1], [36, 0, 0, -36]);

  return (
    <div ref={anchor} id={`${titleId}-card`} className="min-w-0 scroll-mt-5">
      <motion.article
        aria-labelledby={titleId}
        data-in-view={inView ? "true" : undefined}
        className="group/activity relative isolate grid overflow-hidden rounded-[2rem] border border-white/20 shadow-2xl shadow-black/30 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
        style={reduceMotion ? { backgroundColor: background } : { backgroundColor: background, scale, y }}
      >
        {children}
      </motion.article>
    </div>
  );
}

export default function Branch() {
  const { locale } = useSiteLanguage();
  const english = locale === "en";
  const arabic = locale === "ar";
  const translate = (value: string | { fr: string; en: string }) =>
    typeof value === "string"
      ? arabic ? arabicDetails[value] ?? value : value
      : arabic ? arabicDetails[value.en] ?? value.fr : english ? value.en : value.fr;

  return (
    <>
      <Helmet>
        <title>{arabic ? "الأنشطة" : english ? "Activities" : "Activités"} | CENIV</title>
        <meta name="description" content={arabic ? "تعرّف على أنشطة CENIV الإعلامية والإبداعية." : english ? "Explore CENIV’s media and creative activities." : "Découvrez les activités médias et créatives de CENIV."} />
        <meta name="keywords" content="CENIV, branches, pages, médias, design, communication, diaspora" />
      </Helmet>
      <Navbar />  

      {/* Hero Section */}
      <div className="min-h-screen ceniv-page-grid bg-gradient-to-br from-[#001822] via-[#002a3a] to-[#001822] text-white">
        <div className="container mx-auto px-4 pt-20 pb-8 sm:pt-24 sm:pb-10 lg:pt-24 lg:pb-16">
          {/* Header avec animation */}
          <div className="text-center mb-10 lg:mb-16 animate-fade-in-up">
            <h1 className="text-5xl md:text-7xl font-bold py-2 lg:py-4 mb-4 lg:mb-6 bg-gradient-to-r from-[#D4A373] via-white to-[#D4A373] bg-clip-text text-transparent">
              {arabic ? "أنشطتنا" : english ? "Our Activities" : "Nos activités"}
            </h1>
            <p className="text-base sm:text-lg lg:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              {arabic ? "تعرّف على أنشطة CENIV الستة." : english ? "Explore the six activities of CENIV." : "Découvrez les six activités de CENIV."}
            </p>
          </div>

          <nav aria-label={arabic ? "انتقل إلى نشاط" : english ? "Jump to an activity" : "Accès direct aux activités"} className="mx-auto mb-7 flex max-w-4xl flex-wrap justify-center gap-2 sm:mb-9">
            {activityThemes.map(({ name, accent }) => (
              <a key={name} href={`#${sectionId("activity", name)}-card`} className="inline-flex min-h-11 items-center gap-2 rounded-full border bg-[#001822] px-3 text-sm font-semibold text-white hover:bg-[#ba4b0bce] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" style={{ borderColor: accent }}>
                <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: accent }} />
                {name}
              </a>
            ))}
          </nav>

          <div className="mx-auto mb-10 grid max-w-7xl gap-6 lg:mb-16">
            {activityThemes.map(({ name, actionFr, actionEn, background, accent, frame }) => {
              const activity = activities.find((entry) => entry.name === name);
              if (!activity) return null;

              const titleId = sectionId("activity", name);
              const detailsId = branches.some((branch) => branch.name === name)
                ? sectionId("formats", name)
                : undefined;
              return (
                <ScrollActivityCard key={name} titleId={titleId} background={background}>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-10"
                    style={{ backgroundImage: `radial-gradient(ellipse at 80% 0%, ${accent}73, transparent 65%)` }}
                  />
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgba(216,199,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(216,199,255,0.07)_1px,transparent_1px)] bg-[size:48px_48px]" />
                  <div className="flex min-w-0 flex-col items-start justify-center px-5 py-5 sm:p-8 lg:p-14">
                    <span aria-hidden="true" className="mb-2 h-0.5 w-9 rounded-full" style={{ backgroundColor: accent }} />
                    <h2 id={titleId} className="font-serif text-2xl font-bold italic text-white md:text-4xl">{activity.name}</h2>
                    <p className="mt-2 text-base leading-relaxed text-white/90 sm:text-lg">
                      {activity.name === "Ceniv Blog"
                        ? arabic ? "موارد للجاليات الأفريقية حول الدراسة والعمل وريادة الأعمال." : english
                          ? "Resources for the African diaspora on studying, working and starting a business."
                          : "Des ressources pour la diaspora africaine sur les études, l’emploi et la création d’activité."
                        : arabic ? arabicDescriptions[name] ?? activity.fr : english ? activity.en : activity.fr}
                    </p>
                    {activity.url ? (
                      <a className="mt-5 inline-flex min-h-11 max-w-full items-center gap-2.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#15172e] shadow-md hover:bg-[#ba4b0bce] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" href={activity.url}>
                        <span aria-hidden="true" className="inline-grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#9DE7B1]/[0.35] text-base leading-none text-[#16452A] transition-colors duration-200 group-data-[in-view=true]/activity:bg-[#9DE7B1] group-hover/activity:bg-[#9DE7B1] group-focus-within/activity:bg-[#9DE7B1] group-active/activity:bg-[#9DE7B1] motion-reduce:transition-none">↗</span>
                        {arabic ? arabicDetails[actionEn] ?? actionFr : english ? actionEn : actionFr}
                      </a>
                    ) : (
                      <span className="mt-5 inline-flex rounded-full border border-[#FF8000]/25 bg-[#FF8000]/10 px-3 py-1.5 text-sm text-white transition-colors duration-200 group-data-[in-view=true]/activity:border-[#FF8000] group-data-[in-view=true]/activity:bg-[#FF8000] group-data-[in-view=true]/activity:text-[#24140A] group-hover/activity:border-[#FF8000] group-hover/activity:bg-[#FF8000] group-hover/activity:text-[#24140A] group-active/activity:border-[#FF8000] group-active/activity:bg-[#FF8000] group-active/activity:text-[#24140A] motion-reduce:transition-none">
                        {arabic ? "قيد الإعداد" : english ? "In development" : "En préparation"}
                      </span>
                    )}
                    {detailsId && (
                      <a href={`#${detailsId}`} onClick={() => {
                        const details = document.getElementById(detailsId);
                        if (details instanceof HTMLDetailsElement) details.open = true;
                      }} className="mt-2 inline-flex min-h-11 items-center rounded text-sm text-white/90 underline decoration-white/40 underline-offset-4 hover:text-[#f3c495] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                        {arabic ? "الصيغ والقنوات" : english ? "Formats and channels" : "Formats et canaux"}
                      </a>
                    )}
                  </div>
                  <figure className="relative mx-4 mb-4 min-w-0 overflow-hidden rounded-2xl border border-white/25 sm:mx-6 sm:mb-6 md:ml-0 md:mt-6" style={{ backgroundColor: frame }}>
                    <img src={activity.image} alt="" className="aspect-video w-full object-cover object-top md:aspect-[16/10]" loading={name === "Ceniv Blog" ? "eager" : "lazy"} />
                    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3" style={{ backgroundImage: `linear-gradient(to top, ${frame}, transparent)` }} />
                  </figure>
                </ScrollActivityCard>
              );
            })}
          </div>

          <section aria-labelledby="activity-details" className="mx-auto max-w-7xl">
            <h2 id="activity-details" className="mb-5 text-2xl font-bold text-[#D4A373] md:text-3xl">
              {arabic ? "الصيغ والقنوات" : english ? "Formats and channels" : "Formats et canaux"}
            </h2>
            <div className="grid gap-3">
              {branches.map((branch) => {
                const { background, accent } = activityThemes.find((theme) => theme.name === branch.name)
                  ?? { background: "#102831", accent: "#D4A373" };

                return (
                  <details
                    key={branch.name}
                    id={sectionId("formats", branch.name)}
                    className="group relative scroll-mt-5 isolate overflow-hidden rounded-2xl border px-4 sm:px-6"
                    style={{
                      backgroundColor: background,
                      borderColor: `${accent}80`,
                      backgroundImage: `radial-gradient(ellipse at top right, ${accent}66, transparent 70%), linear-gradient(${accent}18 1px, transparent 1px), linear-gradient(90deg, ${accent}18 1px, transparent 1px)`,
                      backgroundSize: "100% 100%, 48px 48px, 48px 48px",
                    }}
                  >
                    <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-semibold text-white hover:text-[#D4A373] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#D4A373] [&::-webkit-details-marker]:hidden">
                      {branch.name}
                      <span aria-hidden="true" className="shrink-0 text-[#D4A373] motion-safe:transition-transform group-open:rotate-180">↓</span>
                    </summary>
                    <div className="pb-5">
                      {branch.links && (
                        <div className="mb-5 flex flex-wrap gap-2">
                          {branch.links.map((link) => (
                            <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white/10 px-4 text-sm hover:bg-[#ba4b0bce] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
                              <span aria-hidden="true">{link.icon}</span>
                              {link.name}
                            </a>
                          ))}
                        </div>
                      )}
                      <div lang={locale}>
                    {branch.platforms.map((platform) => (
                      <div key={platform.name} className="mb-6">
                        <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-[#D4A373]" />
                          {platform.name}
                        </h3>
                        <div className="space-y-3">
                          {platform.playlists.map((playlist) => (
                            <div
                              key={translate(playlist.title)}
                              className="rounded-r-xl border-l-4 border-[#D4A373] bg-[#D4A373]/10 p-4"
                            >
                              <h4 className="font-bold text-white mb-2 flex items-center gap-2">
                                <span className="text-[#D4A373]">▶</span>
                                {translate(playlist.title)}
                              </h4>
                              <p className="text-gray-300 text-sm leading-relaxed">
                                🎯 {translate(playlist.objective)}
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
                          {arabic ? "البث المباشر متاح" : english ? "Live streaming available" : "Live disponible"}
                        </div>
                      )}

                      {branch.services && (
                        <div className="bg-blue-500/10 rounded-xl p-4">
                          <h4 className="font-bold text-blue-300 mb-2">{arabic ? "الخدمات" : "Services"}</h4>
                          <div className="flex flex-wrap gap-2">
                            {branch.services.map((service) => (
                              <span
                                key={translate(service)}
                                className="px-3 py-1 bg-blue-500/20 text-blue-200 rounded-full text-sm
                                  hover:bg-blue-500/30 transition-colors duration-200"
                              >
                                {translate(service)}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {branch.features && (
                        <div className="bg-green-500/10 rounded-xl p-4">
                          <h4 className="font-bold text-green-300 mb-2">{arabic ? "الصيغ" : english ? "Formats" : "Fonctionnalités"}</h4>
                          <ul className="space-y-1">
                            {branch.features.map((feature) => (
                              <li key={translate(feature)} className="text-green-200 text-sm flex items-center gap-2">
                                <span className="text-green-400">✓</span>
                                {translate(feature)}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {branch.audience && (
                        <div className="bg-purple-500/10 rounded-xl p-4">
                          <h4 className="font-bold text-purple-300 mb-2">{arabic ? "الجمهور" : english ? "Audience" : "Public cible"}</h4>
                          <p className="text-purple-200 text-sm italic">{translate(branch.audience)}</p>
                        </div>
                      )}
                    </div>
                      </div>
                    </div>
                  </details>
                );
              })}
            </div>
          </section>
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
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
          opacity: 0;
        }
        
      `}</style>

      <Footer />
    </>
  );
}