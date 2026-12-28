import { useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useSiteLanguage } from "../hooks/useSiteLanguage";

const names = { fr: "Français", en: "English", ar: "العربية" } as const;
const labels = { fr: "Changer de langue", en: "Change language", ar: "تغيير اللغة" };
const locales = ["fr", "en", "ar"] as const;

const flags = {
  fr: "bg-[linear-gradient(90deg,#163e92_33.33%,#fafafa_33.33%,#fafafa_66.66%,#c7283b_66.66%)]",
  en: "bg-[linear-gradient(90deg,transparent_42%,#c8102e_42%,#c8102e_58%,transparent_58%),linear-gradient(0deg,#fff_42%,#c8102e_42%,#c8102e_58%,#fff_58%)]",
  ar: "bg-[#bd182c]",
};

export default function LanguagePicker() {
  const { locale, languageUrl, changeLanguage } = useSiteLanguage();
  const [expanded, setExpanded] = useState(false);
  const [selectedSide, setSelectedSide] = useState<"left" | "right" | null>(null);
  const activeButton = useRef<HTMLButtonElement>(null);
  const optionsId = useId();
  const alternatives = locales.filter(language => language !== locale);
  const bubble = "absolute left-1/2 top-1/2 grid h-11 w-11 place-items-center rounded-full border text-xs font-bold transition-[transform,background-color,box-shadow] duration-300 ease-out motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

  return (
    <div dir="ltr" className="relative isolate h-14 w-[8.75rem] shrink-0"
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false);
      }}
      onKeyDown={event => {
        if (event.key !== "Escape" || !expanded) return;
        event.stopPropagation();
        setExpanded(false);
        activeButton.current?.focus();
      }}
    >
      <style>{`
        @keyframes ceniv-language-center-left {
          from { translate: -2.9rem -.35rem; filter: grayscale(1); }
          to { translate: 0 0; filter: grayscale(0); }
        }
        @keyframes ceniv-language-center-right {
          from { translate: 2.9rem -.35rem; filter: grayscale(1); }
          to { translate: 0 0; filter: grayscale(0); }
        }
        @media (prefers-reduced-motion: no-preference) {
          [data-language-arrival="left"] { animation: ceniv-language-center-left 300ms ease-out; }
          [data-language-arrival="right"] { animation: ceniv-language-center-right 300ms ease-out; }
        }
      `}</style>
      <button ref={activeButton} type="button" aria-expanded={expanded} aria-controls={optionsId}
        aria-label={`${locale.toUpperCase()} · ${labels[locale]} · ${names[locale]}`}
        data-language-arrival={!expanded ? selectedSide : undefined}
        onAnimationEnd={() => setSelectedSide(null)}
        onClick={() => { setSelectedSide(null); setExpanded(value => !value); }}
        className={`${bubble} z-20 -translate-x-1/2 -translate-y-1/2 border-white/50 shadow-[0_0_14px_#ffffff50] ${flags[locale]}`}>
        {locale === "ar" && <span aria-hidden="true" className="absolute top-0.5 text-[10px] leading-none text-[#a7f3a3]">☆</span>}
        <span className="rounded-full bg-[#07151deb] px-1.5 py-0.5 text-white">{locale.toUpperCase()}</span>
      </button>
      <div id={optionsId} aria-hidden={!expanded}>
        {alternatives.map((language, side) => (
          <Link key={language} to={languageUrl(language)} lang={language} aria-label={`${language.toUpperCase()} · ${names[language]}`} tabIndex={expanded ? 0 : -1}
            onClick={() => {
              changeLanguage(language);
              setSelectedSide(side === 0 ? "left" : "right");
              setExpanded(false);
              activeButton.current?.focus();
            }}
            className={`${bubble} border-white/30 bg-[#39414a] text-white ${expanded
              ? side === 0 ? "-translate-x-[calc(50%+2.9rem)] -translate-y-[calc(50%+0.35rem)]" : "translate-x-[calc(-50%+2.9rem)] -translate-y-[calc(50%+0.35rem)]"
              : side === 0 ? "pointer-events-none -translate-x-[calc(50%+0.3rem)] -translate-y-[calc(50%+0.1rem)]" : "pointer-events-none translate-x-[calc(-50%+0.3rem)] -translate-y-[calc(50%+0.1rem)]"
            }`}>
            <span className={expanded ? undefined : "invisible"}>{language.toUpperCase()}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
