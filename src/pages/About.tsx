import { useSiteLanguage } from '../hooks/useSiteLanguage';
import { Helmet } from 'react-helmet-async';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "CENIV",
  "url": "https://cenivxpert.com",
  "logo": "https://cenivxpert.com/assets/ico/ceniv_logo_rev_white2.png",
  "sameAs": [
    "https://www.youtube.com/@CENIV-Diaspora",
    "https://www.facebook.com/cenivnews",
    "https://www.linkedin.com/company/ceniv-design-digital-communication",
    "https://www.instagram.com/ceniv_official"
  ],
  "founder": {"@type": "Person", "name": "Christian Serge Azane"},
  "foundingDate": "2025-03-10",
  "description": "CENIV est une entité média et créative dédiée à la communication digitale et visuelle."
}

export default function About() {
  const { locale } = useSiteLanguage();
  const english = locale === "en";
  return () => clearInterval(interval);
  }, []); // Le tableau vide signifie que cet effet ne s'exécute qu'une fois au montage

  return (
    <>
      <Helmet>
        <title>{english ? "About CENIV" : "À propos de CENIV"}</title>
        <meta name="description" content={english ? "Learn about CENIV, its mission and its origins." : "Découvrez la mission et les origines de CENIV."} />
        <meta name="keywords" content="CENIV, diaspora, média, design, communication" />
      </Helmet>
      <Navbar />
      <main lang={locale} className="min-h-screen bg-gradient-to-br from-[#001822] via-[#002a3a] to-[#001822] text-gray-100 pt-20">
        <div className="w-full px-4 py-8">
          <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
          <h1 className="text-4xl md:text-5xl font-bold mb-8 text-white text-center">{english ? "Who we are" : "Qui sommes-nous ?"}</h1>
          <div className="w-full space-y-8">
            <p className="text-base sm:text-lg lg:text-xl text-white leading-relaxed text-center">
              {english
                ? "CENIV helps the African diaspora find information and opportunities, wherever they live. We highlight African talent and initiatives through our media, publications, creative services and digital tools."
                : "CENIV facilite l’accès à l’information et aux opportunités pour la diaspora africaine, où qu’elle vive. Nos médias, publications, services créatifs et outils numériques donnent de la visibilité aux talents et aux initiatives africaines."}
            </p>
            <section aria-labelledby="our-story" className="mx-auto w-full max-w-4xl rounded-xl bg-[#001822] px-5 py-8 shadow-lg sm:px-10 sm:py-10">
              <h2 id="our-story" className="mb-6 text-2xl font-bold text-white sm:text-3xl">
                {english ? "Our story" : "Notre histoire"}
              </h2>
              <div className="space-y-5 text-base leading-relaxed text-gray-100 sm:text-lg">
                <p>
                  {english
                    ? "Christian Serge Azane launched CENIV in Marrakech on 10 March 2025. As an international student in Morocco, he struggled to find clear information about internships, jobs and starting a business. Scholarships and opportunities in students’ home countries were also hard to discover."
                    : "Christian Serge Azane a lancé CENIV à Marrakech le 10 mars 2025. Étudiant étranger au Maroc, il peinait à trouver des informations claires sur les stages, l’emploi et la création d’activité. Les bourses et les opportunités dans les pays d’origine étaient elles aussi difficiles à repérer."}
                </p>
                <p>
                  {english
                    ? "That experience shaped CENIV’s mission: make useful information and opportunities easier to find, and give African talent and initiatives more visibility. CENIV pursues this through its media, publications, creative services and digital tools."
                    : "De cette expérience est née la mission de CENIV : faciliter l’accès à l’information et aux opportunités, et donner plus de visibilité aux talents et aux initiatives africaines. CENIV développe ses médias, ses publications, ses services créatifs et ses outils numériques dans ce but."}
                </p>
                <p>
                  {english
                    ? "CENIV is starting in Marrakech with West and Central African diaspora communities in Morocco. The plan is to reach more communities across Morocco, establish a presence in Côte d’Ivoire and, if the approach proves effective, expand to France and other countries. The long-term ambition is to become a leading digital organisation in Africa and serve the African diaspora worldwide."
                    : "CENIV commence à Marrakech auprès des diasporas d’Afrique de l’Ouest et d’Afrique centrale vivant au Maroc. Le projet prévoit de s’élargir au reste du Maroc, de s’implanter en Côte d’Ivoire puis, si l’approche répond aux besoins des communautés, de se développer en France et dans d’autres pays. À long terme, CENIV ambitionne de devenir un acteur de référence du numérique en Afrique et de servir la diaspora africaine dans le monde."}
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}