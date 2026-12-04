import { useSiteLanguage } from '../hooks/useSiteLanguage';
import { Link } from 'react-router-dom';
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
  const { locale, localizedPath } = useSiteLanguage();
  const english = locale === "en";
  const arabic = locale === "ar";
  return (
    <>
      <Helmet>
        <title>{arabic ? "عن CENIV" : english ? "About CENIV" : "À propos de CENIV"}</title>
        <meta name="description" content={arabic ? "تعرّف على CENIV ورسالتها ونشأتها." : english ? "Learn about CENIV, its mission and its origins." : "Découvrez la mission et les origines de CENIV."} />
        <meta name="keywords" content="CENIV, diaspora, média, design, communication" />
      </Helmet>
      <Navbar />
      <main lang={locale} className="ceniv-page-grid bg-gradient-to-br from-[#001822] via-[#002a3a] to-[#001822] pt-16 text-white">
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
        <section aria-labelledby="about-title" className="relative overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_0%,#1b9d9633,transparent_60%),radial-gradient(ellipse_at_95%_70%,#f2746430,transparent_55%)]" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-7 px-5 py-9 sm:px-8 sm:py-12 lg:grid-cols-2 lg:gap-14 lg:py-20">
            <div>
              <h1 id="about-title" className="font-serif text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">{arabic ? "من نحن؟" : english ? "Who we are" : "Qui sommes-nous\u00A0?"}</h1>
              <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-white/90 sm:text-lg">
                {arabic ? "تسهّل CENIV الوصول إلى المعلومات والفرص للجاليات الأفريقية أينما كانت. ونسلّط الضوء على المواهب والمبادرات الأفريقية عبر وسائلنا الإعلامية ومنشوراتنا وخدماتنا الإبداعية وأدواتنا الرقمية." : english ? "CENIV helps the African diaspora find information and opportunities, wherever they live. We highlight African talent and initiatives through our media, publications, creative services and digital tools." : "CENIV facilite l’accès à l’information et aux opportunités pour la diaspora africaine, où qu’elle vive. Nos médias, publications, services créatifs et outils numériques donnent de la visibilité aux talents et aux initiatives africaines."}
              </p>
            </div>
            <figure className="overflow-hidden rounded-2xl border border-white/15 bg-[#082630] shadow-xl">
              <img src="/press/photos-video-hd/Studio-Ceniv-1.jpg" alt="" className="aspect-[3/2] w-full object-cover" />
              <figcaption className="px-4 py-3 text-sm text-[#f3c495]">{arabic ? "استوديو CENIV · صورة من الأرشيف" : english ? "CENIV studio · Archive photo" : "Studio CENIV · Photo d’archive"}</figcaption>
            </figure>
          </div>
        </section>
        <section aria-labelledby="our-story" className="mx-auto grid max-w-6xl gap-7 px-5 pb-10 pt-5 sm:px-8 sm:pb-14 lg:grid-cols-[1fr_2fr] lg:gap-14 lg:pb-20">
          <div>
            <h2 id="our-story" className="font-serif text-3xl font-bold sm:text-4xl">{arabic ? "قصتنا" : english ? "Our story" : "Notre histoire"}</h2>
            <p className="mt-3 font-semibold text-[#f3c495]">Marrakech · <time dateTime="2025-03-10">{arabic ? "10 مارس 2025" : english ? "10 March 2025" : "10 mars 2025"}</time></p>
          </div>
          <div>
            <ol className="space-y-6 border-l border-[#9de7d0]/30 pl-5 sm:pl-7">
              <li className="relative before:absolute before:-left-[calc(1.25rem+5px)] before:top-2 before:h-2 before:w-2 before:rounded-full before:bg-[#9de7d0] sm:before:-left-[calc(1.75rem+5px)]">
                <h3 className="font-serif text-xl font-bold">{arabic ? "نقطة الانطلاق" : english ? "The starting point" : "Le constat"}</h3>
                <p className="mt-2 max-w-[68ch] leading-relaxed text-white/90">{arabic ? "انطلقت CENIV في مراكش في 10 مارس 2025 لتيسير وصول الجاليات الأفريقية إلى المعلومات العملية. فقد يصعب العثور على معلومات عن المنح الدراسية والتدريب والعمل وتأسيس المشاريع، سواء في بلدان الإقامة أو بلدان المنشأ." : english ? "CENIV was launched in Marrakech on 10 March 2025 to make practical information easier to find for African diaspora communities. Information about scholarships, internships, jobs and starting a business can be hard to find, both abroad and in people’s home countries." : "CENIV a vu le jour à Marrakech le 10 mars 2025, avec la volonté de mieux informer les diasporas africaines. Le point de départ était un constat : les informations sur les bourses, les stages, l’emploi et la création d’activité sont souvent dispersées, à l’étranger comme dans les pays d’origine."}</p>
              </li>
              <li className="relative before:absolute before:-left-[calc(1.25rem+5px)] before:top-2 before:h-2 before:w-2 before:rounded-full before:bg-[#9de7d0] sm:before:-left-[calc(1.75rem+5px)]">
                <h3 className="font-serif text-xl font-bold">{arabic ? "نشأة CENIV" : english ? "The beginnings of CENIV" : "La naissance de CENIV"}</h3>
                <p className="mt-2 max-w-[68ch] leading-relaxed text-white/90">{arabic ? "من هذه الحاجة تشكّلت رسالة CENIV: تسهيل الوصول إلى المعلومات والفرص وإبراز المواهب والمبادرات الأفريقية عبر الإعلام والنشر والخدمات الإبداعية والأدوات الرقمية." : english ? "That need shaped CENIV’s mission: make useful information and opportunities easier to find, and give African talent and initiatives more visibility. CENIV pursues this through its media, publications, creative services and digital tools." : "De ce constat est née la mission de CENIV : faciliter l’accès à l’information et aux opportunités, et donner plus de visibilité aux talents et aux initiatives africaines. CENIV développe ses médias, ses publications, ses services créatifs et ses outils numériques dans ce but."}</p>
              </li>
              <li className="relative before:absolute before:-left-[calc(1.25rem+5px)] before:top-2 before:h-2 before:w-2 before:rounded-full before:bg-[#9de7d0] sm:before:-left-[calc(1.75rem+5px)]">
                <h3 className="font-serif text-xl font-bold">{arabic ? "الخطوات المقبلة" : english ? "What comes next" : "La suite du projet"}</h3>
                <p className="mt-2 max-w-[68ch] leading-relaxed text-white/90">{arabic ? "تبدأ CENIV من مراكش مع جاليات غرب ووسط أفريقيا في المغرب. وتطمح إلى التوسع في المغرب ثم ترسيخ وجود في كوت ديفوار، والتوسع إلى فرنسا وبلدان أخرى إذا أثبتت التجربة جدواها. وعلى المدى الطويل، تسعى إلى أن تصبح مرجعًا رقميًا في أفريقيا وتخدم الجاليات الأفريقية حول العالم." : english ? "CENIV is starting in Marrakech with West and Central African diaspora communities in Morocco. The plan is to reach more communities across Morocco, establish a presence in Côte d’Ivoire and, if the approach proves effective, expand to France and other countries. The long-term ambition is to become a leading digital organisation in Africa and serve the African diaspora worldwide." : "CENIV commence à Marrakech auprès des diasporas d’Afrique de l’Ouest et d’Afrique centrale vivant au Maroc. Le projet prévoit de s’élargir au reste du Maroc, de s’implanter en Côte d’Ivoire puis, si l’approche répond aux besoins des communautés, de se développer en France et dans d’autres pays. À long terme, CENIV ambitionne de devenir un acteur de référence du numérique en Afrique et de servir la diaspora africaine dans le monde."}</p>
              </li>
            </ol>
            <Link to={localizedPath("/branch")} className="mt-7 inline-flex min-h-11 max-w-full items-center gap-2.5 rounded-full bg-[#D4A373] px-4 py-2 font-semibold text-[#1D2200] hover:bg-[#ba4b0bce] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              <span aria-hidden="true" className="inline-grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#9DE7B1] leading-none text-[#16452A]">↗</span>
              {arabic ? "اكتشف أنشطتنا" : english ? "Explore our activities" : "Découvrir les activités"}
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}