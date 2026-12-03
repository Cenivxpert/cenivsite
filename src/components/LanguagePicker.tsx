import { useRef } from "react";
import { Link } from "react-router-dom";
import { useSiteLanguage } from "../hooks/useSiteLanguage";

const languages = { fr: "Français", en: "English", ar: "العربية" } as const;
const labels = { fr: "Changer de langue", en: "Change language", ar: "تغيير اللغة" };

export default function LanguagePicker({ opensUp = false }: { opensUp?: boolean }) {
  const { locale, languageUrl, changeLanguage } = useSiteLanguage();
  const disclosure = useRef<HTMLDetailsElement>(null);
  const summary = useRef<HTMLElement>(null);

  return (
    <details ref={disclosure} className="relative z-30 w-fit" onKeyDown={(event) => {
      if (event.key !== "Escape" || !disclosure.current?.open) return;
      event.preventDefault();
      event.stopPropagation();
      disclosure.current.open = false;
      summary.current?.focus();
    }}>
      <summary ref={summary} aria-label={`${labels[locale]} · ${languages[locale]}`} className="flex min-h-11 cursor-pointer list-none items-center gap-1.5 rounded-full border border-white/30 px-3 text-xs font-bold text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 [&::-webkit-details-marker]:hidden">
        {locale.toUpperCase()}
        <span aria-hidden="true" className="text-white/75">⌄</span>
      </summary>
      <ul className={`absolute end-0 min-w-32 rounded-xl border border-white/20 bg-[#082630] p-1 shadow-xl ${opensUp ? "bottom-full mb-2" : "top-full mt-2"}`}>
        {(Object.keys(languages) as Array<keyof typeof languages>).map(language => (
          <li key={language}>
            <Link to={languageUrl(language)} lang={language} dir={language === "ar" ? "rtl" : "ltr"} aria-current={locale === language ? "true" : undefined}
              onClick={() => {
                changeLanguage(language);
                if (disclosure.current) disclosure.current.open = false;
                summary.current?.focus();
              }}
              className="flex min-h-11 items-center rounded-lg px-3 text-sm text-white hover:bg-white/15 focus-visible:outline focus-visible:outline-2 aria-current:bg-white aria-current:text-[#001822]">
              {languages[language]}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
