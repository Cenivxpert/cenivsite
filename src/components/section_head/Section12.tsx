// src/components/section_head/Section12.tsx

import type { CSSProperties } from "react";
import { motion } from "framer-motion";

import { useSiteLanguage } from "../../hooks/useSiteLanguage";

const officialChannels = [
  { name: "Ceniv News", url: "https://x.com/SethLolar", icon: null },
  { name: "CENIV | Design, Digital & Communication", url: "https://www.linkedin.com/company/ceniv-design-digital-communication", icon: "/assets/ico/icone_réseaux/ico/linkedin_logo.ico" },
  { name: "CENIV TV", url: "https://www.youtube.com/@CENIV-Diaspora", icon: "/assets/ico/icone_réseaux/ico/youtube_logo.ico" },
  { name: "Ceniv News", url: "https://www.facebook.com/cenivnews", icon: "/assets/ico/icone_réseaux/ico/facebook_logo.ico" },
  { name: "Ceniv Albeta Design", url: "https://www.facebook.com/CenivAlbetaDesign/", icon: "/assets/ico/icone_réseaux/ico/facebook_logo.ico" },
  { name: "CENIV Official", url: "https://www.instagram.com/ceniv_official/", icon: "/assets/ico/icone_réseaux/ico/instagram_logo_icon_186894.ico" },
  { name: "Ceniv Édition", url: "https://ceniv-editions.cenivxpert.com/", icon: "/assets/ico/ceniv-edition-white.webp" },
  { name: "Ceniv Pulse", url: "https://ceniv-pulse.cenivxpert.com/", icon: "/assets/ico/ceniv-pulse-chameleon.webp" },
];

const channelColors: Record<string, string> = {
  "CENIV | Design, Digital & Communication": "#70B9FF",
  "CENIV Official": "#FF8EBD",
  "Ceniv News": "#c48a27",
  "Ceniv Édition": "#609176",
  "CENIV TV": "#d34768",
  "Ceniv Albeta Design": "#379ccc",
  "Ceniv Pulse": "#6366e9",
};

export default function Section12() {
  const { locale } = useSiteLanguage();
  const english = locale === "en";

  return (
    <section
      className="relative isolate w-full overflow-hidden bg-[#001822] py-10 sm:py-12 lg:py-16"
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        const bounds = event.currentTarget.getBoundingClientRect();
        const offset = (event.clientX - bounds.left) / bounds.width - 0.5;
        event.currentTarget.style.setProperty("--ceniv-stage-pointer", `${offset * 20}%`);
      }}
      onPointerLeave={(event) => event.currentTarget.style.removeProperty("--ceniv-stage-pointer")}
    >
      <div aria-hidden="true" className="ceniv-stage-grid pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden="true" className="ceniv-stage-light pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden="true" className="ceniv-stage-light ceniv-stage-light-extra pointer-events-none absolute inset-0 -z-10" />

      <div className="relative z-20 w-full container mx-auto px-4">
        {/* GRID - desktop: 2 cols, mobile 1 col */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* G A U C H E : Titre + Tabs + Texte */}
          <div className="flex min-w-0 flex-col justify-start">
            {/* Ligne horizontal : titre + onglets */}

              <motion.h2
                className="mbr-section-title font-serif text-white text-2xl md:text-3xl font-bold mb-0 text-center lg:min-w-[260px] lg:text-left whitespace-pre-line"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
              >
                {english ? "Follow CENIV" : "Retrouvez CENIV sur les réseaux"}
              </motion.h2>
            {/* Texte d'intro, sous le titre/tabs */}
            <div className="mt-5">
              <motion.p
                className="item-text font-serif text-white text-base sm:text-lg lg:text-xl mb-0 text-center lg:text-left"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                style={{ maxWidth: "620px" }}
              >
                {english ? "Find CENIV’s official sites and social channels." : "Accédez aux sites et aux réseaux officiels de CENIV."}
              </motion.p>
            </div>
            <nav aria-label={english ? "Official CENIV platforms" : "Plateformes officielles de CENIV"} className="ceniv-platforms mt-6 overflow-x-auto border-y border-white/15 bg-[#082630]">
              <div className="ceniv-platform-track flex w-max">
                {[false, true].map((duplicate) => (
                  <ul key={String(duplicate)} aria-hidden={duplicate || undefined} className={`w-max shrink-0 items-center gap-4 px-2 py-2 ${duplicate ? "ceniv-platform-copy hidden" : "flex"}`}>
                    {officialChannels.map(({ name, url, icon }) => (
                      <li key={url}>
                        <a href={url} aria-label={url === "https://x.com/SethLolar" ? "Ceniv News · X" : undefined} style={{ "--channel-color": channelColors[name] ?? "#fff" } as CSSProperties} tabIndex={duplicate ? -1 : undefined} className="group inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-lg px-3 text-sm font-medium text-white/75 hover:text-[var(--channel-color)] focus-visible:text-[var(--channel-color)] active:text-[var(--channel-color)] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2">
                          {icon && <img src={icon} alt="" width={22} height={22} className={`h-[22px] object-contain grayscale group-hover:grayscale-0 group-focus-visible:grayscale-0 group-active:grayscale-0 ${name === "Ceniv Pulse" ? "w-7" : "w-8"}`} />}
                          {url === "https://x.com/SethLolar" && (
                            <span className="grid h-7 w-7 place-items-center rounded-md bg-white/40 group-hover:bg-white group-focus-visible:bg-white">
                              <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="black">
                                <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.47l8.6-9.835L0 1.154h7.594l5.243 6.932zM17.61 20.644h2.039L6.488 3.24H4.3z" />
                              </svg>
                            </span>
                          )}
                          {name}
                        </a>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </nav>
          </div>
          {/* D R O I T E : IMAGE */}
          <div className="image-wrapper w-full flex items-start justify-center lg:justify-end">
            <motion.img
              src="https://r.mobirisesite.com/1844272/assets/images/photo-1470090606874-79e96ff4d3e3.jpeg"
              alt=""
              className="aspect-[4/3] w-full max-w-[560px] object-cover rounded-2xl shadow-lg"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            />
          </div>
        </div>
      </div>
      <style>{`
        .ceniv-stage-grid {
          background-image: repeating-linear-gradient(52deg, transparent 0 82px, #87ceca18 83px, transparent 84px), repeating-linear-gradient(-52deg, transparent 0 82px, #87ceca18 83px, transparent 84px);
          mask-image: radial-gradient(ellipse at 45% 35%, black, transparent 78%);
        }
        .ceniv-stage-light::before,
        .ceniv-stage-light::after {
          content: "";
          position: absolute;
          top: -15%;
          width: clamp(300px, 62vw, 950px);
          height: 148%;
          transform-origin: 50% 0;
          mask-image: linear-gradient(black 16%, transparent 99%);
        }
        .ceniv-stage-light::before {
          left: 9%;
          background: conic-gradient(from 146deg at 50% 0%, transparent, #e8a45c70 27deg, #f2bc7860 39deg, transparent 68deg);
          transform: rotate(12deg);
        }
        .ceniv-stage-light::after {
          right: 0;
          background: conic-gradient(from 144deg at 50% 0%, transparent, #29c8be60 28deg, #24aaa650 41deg, transparent 72deg);
          transform: rotate(-17deg);
        }
        @media (min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
          .ceniv-stage-light {
            transform: translateX(var(--ceniv-stage-pointer, 0%));
            transition: transform 420ms ease-out;
          }
          .ceniv-stage-light::before { animation: ceniv-amber-sweep 7s ease-in-out infinite alternate; }
          .ceniv-stage-light::after { animation: ceniv-teal-sweep 9s ease-in-out -3s infinite alternate; }
        }
        .ceniv-stage-light-extra::before {
          left: -12%;
          background: conic-gradient(from 145deg at 50% 0%, transparent, #9d83e44a 28deg, #ae91f24a 41deg, transparent 71deg);
          transform: rotate(-12deg);
        }
        .ceniv-stage-light-extra::after {
          right: -14%;
          background: conic-gradient(from 145deg at 50% 0%, transparent, #ed81764a 27deg, #f59a8340 42deg, transparent 72deg);
          transform: rotate(16deg);
        }
        @media (min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
          .ceniv-stage-light-extra::before { animation: ceniv-teal-sweep 11s ease-in-out -5s infinite alternate-reverse; }
          .ceniv-stage-light-extra::after { animation: ceniv-amber-sweep 13s ease-in-out -8s infinite alternate-reverse; }
        }
        @media (max-width: 1023px), (hover: none), (pointer: coarse) {
          .ceniv-stage-light::before { display: none; }
          .ceniv-stage-light::after,
          .ceniv-stage-light-extra::after {
            top: 0;
            width: 50%;
            height: 100%;
            transform: none;
            mask-image: none;
          }
          .ceniv-stage-light::after {
            left: 0;
            right: auto;
            background: radial-gradient(ellipse at left 35%, #29c8be60, transparent 96%);
          }
          .ceniv-stage-light-extra::after {
            right: 0;
            background: radial-gradient(ellipse at right 35%, #ed817655, transparent 96%);
          }
        }
        @keyframes ceniv-amber-sweep {
          from { transform: rotate(28deg); }
          to { transform: rotate(-29deg); }
        }
        @keyframes ceniv-teal-sweep {
          from { transform: rotate(-32deg); }
          to { transform: rotate(23deg); }
        }

        .ceniv-platforms { scrollbar-width: none; }
        .ceniv-platforms::-webkit-scrollbar { display: none; }

        @keyframes ceniv-platform-scroll {
          to { transform: translateX(-50%); }
        }

        @media (prefers-reduced-motion: no-preference) {
          .ceniv-platforms:not(:has(a:focus-visible)) { overflow-x: clip; }
          .ceniv-platform-copy { display: flex; }
          .ceniv-platform-track { animation: ceniv-platform-scroll 68s linear infinite; }
          .ceniv-platforms:active .ceniv-platform-track { animation-play-state: paused; }
          .ceniv-platforms:has(a:focus-visible) .ceniv-platform-track { animation: none; }
          .ceniv-platforms:has(a:focus-visible) .ceniv-platform-copy { display: none; }
        }

        @media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
          .ceniv-platform-track { animation-duration: 38s; }
          .ceniv-platforms:hover .ceniv-platform-track { animation-play-state: paused; }
        }
      `}</style>
    </section>
  );
}