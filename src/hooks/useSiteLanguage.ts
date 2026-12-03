import { useLocation } from 'react-router-dom';

type Locale = 'fr' | 'en' | 'ar';
const isLocale = (value: string | null): value is Locale => value === 'fr' || value === 'en' || value === 'ar';

export function useSiteLanguage() {
  const location = useLocation();
  const parameters = new URLSearchParams(location.search);
  const requested = parameters.get('lang');
  let saved: string | null = null;
  try { saved = window.localStorage.getItem('ceniv-language'); } catch { /* Storage can be unavailable. */ }
  const browserLanguage = window.navigator.language.toLowerCase().split('-')[0];
  const browserLocale = isLocale(browserLanguage) ? browserLanguage : 'fr';
  const locale = isLocale(requested) ? requested : isLocale(saved) ? saved : browserLocale;

  function changeLanguage(next: Locale) {
    try { window.localStorage.setItem('ceniv-language', next); } catch { /* The URL also carries the choice. */ }
  }

  function languageUrl(next: Locale) {
    const search = new URLSearchParams(location.search);
    search.set('lang', next);
    return location.pathname + '?' + search.toString() + location.hash;
  }

  function localizedPath(path: string) {
    const target = new URL(path, window.location.origin);
    target.searchParams.set('lang', locale);
    return target.pathname + target.search + target.hash;
  }

  return { locale, changeLanguage, languageUrl, localizedPath };
}
