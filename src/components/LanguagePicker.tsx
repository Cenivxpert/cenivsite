import { Link } from "react-router-dom";
import { useSiteLanguage } from "../hooks/useSiteLanguage";

const names = { fr: "Français", en: "English", ar: "العربية" } as const;
const labels = { fr: "Langue", en: "Language", ar: "اللغة" };
const locales = ["fr", "en", "ar"] as const;

export default function LanguagePicker() {
  const { locale, languageUrl, changeLanguage } = useSiteLanguage();
  const [left, right] = locales.filter(language => language !== locale);

  return (
    <nav aria-label={labels[locale]} dir="ltr" className="inline-flex shrink-0 items-center gap-0.5 pt-1">
      {[left, locale, right].map(language => (
        <Link
          key={language}
          to={languageUrl(language)}
          lang={language}
          aria-label={names[language]}
          aria-current={language === locale ? "true" : undefined}
          onClick={() => changeLanguage(language)}
          className={`relative grid h-10 w-10 shrink-0 place-items-center rounded-full text-[10px] font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:h-11 sm:w-11 sm:text-xs ${language === locale
            ? "bg-[#f3c495] text-[#001822] shadow-[0_0_15px_#f3c49566]"
            : "-translate-y-1.5 border border-white/25 bg-[#082630] text-white hover:border-[#f3c495] hover:text-[#f3c495]"
          }`}
        >
          {language.toUpperCase()}
        </Link>
      ))}
    </nav>
  );
}
