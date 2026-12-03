// src/pages/Home.tsx

import { useSiteLanguage } from '../hooks/useSiteLanguage';
import { Helmet } from 'react-helmet-async';

export default function Home() {
  const { locale } = useSiteLanguage();
  return (
    <>
      <Helmet>
        <title>{locale === 'ar' ? 'CENIV - الرئيسية' : locale === 'en' ? 'CENIV - Home' : 'CENIV - Accueil'}</title>
        <meta name="description" content={locale === 'ar' ? 'اكتشف CENIV، منصة إعلامية وإبداعية للجاليات الأفريقية.' : locale === 'en' ? 'Discover CENIV, a media and creative platform for the African diaspora.' : 'Découvrez CENIV, une plateforme média et créative pour la diaspora africaine.'} />
        <meta name="keywords" content="CENIV, diaspora, média, design, communication" />
      </Helmet>

      
    </>
  );
}