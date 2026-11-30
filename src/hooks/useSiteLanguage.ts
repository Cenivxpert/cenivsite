import { useLocation } from 'react-router-dom';

export function useSiteLanguage() {
  const location = useLocation();
  const parameters = new URLSearchParams(location.search);
  const requested = parameters.get('lang');
  let saved: string | null = null;
  try { saved = window.localStorage.getItem('ceniv-language'); } catch { /* Storage can be unavailable. */ }
  const browserLocale = window.navigator.language.toLowerCase().startsWith('en') ? 'en' : 'fr';
  const locale = requested === 'en' || requested === 'fr'
    ? requested
    : saved === 'en' || saved === 'fr' ? saved : browserLocale;

  function changeLanguage(next: 'fr' | 'en') {
    try { window.localStorage.setItem('ceniv-language', next); } catch { /* The URL also carries the choice. */ }
  }

  function languageUrl(next: 'fr' | 'en') {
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
