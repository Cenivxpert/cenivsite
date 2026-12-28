// src/pages/Home.tsx

import { useSiteLanguage } from '../hooks/useSiteLanguage';
import { Helmet } from 'react-helmet-async';
import seoPages from '../seo-pages.json';

export default function Home() {
  const { locale } = useSiteLanguage();
  return (
    <>
      <Helmet>
        <title>{seoPages["/"][locale].title}</title>
        <meta name="description" content={seoPages["/"][locale].description} />
      </Helmet>

      
    </>
  );
}