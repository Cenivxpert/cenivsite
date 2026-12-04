import { useSiteLanguage } from '../hooks/useSiteLanguage';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';
import LanguagePicker from '../components/LanguagePicker';

export default function MentionsLegales() {
  const { locale, localizedPath } = useSiteLanguage();
  const english = locale === 'en';
  const arabic = locale === "ar";
  const sections = [
    { id: "publisher", label: arabic ? "ناشر الموقع" : english ? "Website publisher" : "Éditeur du site" },
    { id: "publication", label: arabic ? "مدير النشر" : english ? "Publication director" : "Directeur de publication" },
    { id: "hosting", label: arabic ? "الاستضافة" : english ? "Hosting" : "Hébergement" },
    { id: "intellectual-property", label: arabic ? "الملكية الفكرية" : english ? "Intellectual property" : "Propriété intellectuelle" },
    { id: "personal-data", label: arabic ? "البيانات الشخصية" : english ? "Personal data" : "Données personnelles" },
    { id: "cookies", label: arabic ? "ملفات تعريف الارتباط" : "Cookies" },
    { id: "legal-contact", label: arabic ? "التواصل" : "Contact" },
  ];
  return (
    <>
      <Helmet>
        <title>{arabic ? "الإشعارات القانونية - CENIV" : english ? "Legal notice - CENIV" : "Mentions légales - CENIV"}</title>
        <meta name="description" content={arabic ? "الإشعارات القانونية لـ CENIV" : english ? "CENIV legal notice" : "Mentions légales de CENIV - Informations juridiques et légales"} />
      </Helmet>

      <div className="min-h-screen ceniv-page-grid bg-gradient-to-br from-[#001822] via-[#002a3a] to-[#001822] text-white">
        {/* Header */}
        <header className="relative isolate overflow-hidden pt-12 pb-8 sm:pt-14 sm:pb-10 lg:pt-14 lg:pb-12">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_23%_0%,#37c7ba26,transparent_58%),radial-gradient(ellipse_at_78%_0%,#ff937c20,transparent_55%)]" />
          <div className="mx-auto max-w-4xl px-4">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <Link 
              to={localizedPath("/")}
              state={{ restoreHomeScroll: true }}
              className="inline-flex min-h-11 items-center gap-2 rounded text-[#D4A373] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <FaArrowLeft aria-hidden="true" className="rtl:rotate-180" />
              {arabic ? "العودة إلى الرئيسية" : english ? "Back to home" : "Retour à l'accueil"}
            </Link>
            <LanguagePicker />
            </div>

            <motion.h1
              className="font-serif text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              {arabic ? "الإشعارات القانونية" : english ? "Legal notice" : "Mentions Légales"}
            </motion.h1>
          </div>
        </header>

        {/* Content */}
        <main lang={locale} className="mx-auto max-w-4xl px-4 pb-8 sm:pb-10 lg:pb-20">
          <div>
            <motion.div
              className="bg-gradient-to-br from-[#001822] via-[#002a3a] to-[#001822] border border-[#586102] rounded-2xl p-4 sm:p-7 lg:p-9"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <div>
                <h2 className="text-2xl font-bold text-[#D4A373] mb-6">{arabic ? "المعلومات القانونية" : english ? "Legal information" : "Informations légales"}</h2>
                <nav aria-label={arabic ? "محتويات الصفحة" : english ? "On this page" : "Sur cette page"} className="mb-6">
                  <ul className="flex flex-wrap gap-2">
                    {sections.map(({ id, label }) => (
                      <li key={id}>
                        <a href={`#${id}`} className="inline-flex min-h-11 items-center rounded-full border border-white/25 bg-[#001822] px-3 py-2 text-sm text-white hover:bg-[#ba4b0bce] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">{label}</a>
                      </li>
                    ))}
                  </ul>
                </nav>

                <section id={sections[0].id} aria-labelledby={`${sections[0].id}-title`} tabIndex={-1} className="scroll-mt-6 border-t border-white/15 py-5 sm:py-6">
                  <h3 id={`${sections[0].id}-title`} className="mb-2 font-serif text-xl font-bold text-white">{sections[0].label}</h3>
                  <p className="max-w-[68ch] leading-relaxed text-white/90">
                  <strong>CENIV</strong><br />
                  {arabic ? "منصة إعلامية وإبداعية" : english ? "Media and creative organisation" : "Entité média et créative"}<br />
                  {arabic ? "المقر: مراكش، المغرب" : english ? "Registered office: Marrakech, Morocco" : "Siège social : Marrakech, Maroc"}<br />
                  {arabic ? "الهاتف:" : english ? "Phone:" : "Téléphone :"} <a dir="ltr" href="tel:+212601058129">+212 601 058 129</a><br />
                  {arabic ? "البريد الإلكتروني:" : english ? "Email:" : "Email :"} <bdi dir="ltr"><a href="mailto:contact@cenivxpert.com" className="break-words rounded underline underline-offset-4 focus-visible:outline focus-visible:outline-2">contact@cenivxpert.com</a></bdi>
                </p>
                </section>

                <section id={sections[1].id} aria-labelledby={`${sections[1].id}-title`} tabIndex={-1} className="scroll-mt-6 border-t border-white/15 py-5 sm:py-6">
                  <h3 id={`${sections[1].id}-title`} className="mb-2 font-serif text-xl font-bold text-white">{sections[1].label}</h3>
                  <p className="max-w-[68ch] leading-relaxed text-white/90">
                  Christian Serge Azane
                </p>
                </section>

                <section id={sections[2].id} aria-labelledby={`${sections[2].id}-title`} tabIndex={-1} className="scroll-mt-6 border-t border-white/15 py-5 sm:py-6">
                  <h3 id={`${sections[2].id}-title`} className="mb-2 font-serif text-xl font-bold text-white">{sections[2].label}</h3>
                  <p className="max-w-[68ch] leading-relaxed text-white/90">
                  {arabic ? "الاستضافة لدى Vercel Inc." : english ? "Hosted by Vercel Inc." : "Site hébergé par Vercel Inc."}<br />
                  340 S Lemon Ave #4133<br />
                  Walnut, CA 91789<br />
                  {arabic ? "الولايات المتحدة" : english ? "United States" : "États-Unis"}
                </p>
                </section>

                <section id={sections[3].id} aria-labelledby={`${sections[3].id}-title`} tabIndex={-1} className="scroll-mt-6 border-t border-white/15 py-5 sm:py-6">
                  <h3 id={`${sections[3].id}-title`} className="mb-2 font-serif text-xl font-bold text-white">{sections[3].label}</h3>
                  <p className="max-w-[68ch] leading-relaxed text-white/90">
                  {arabic ? "يخضع هذا الموقع لقوانين حقوق المؤلف والملكية الفكرية الفرنسية والدولية. جميع حقوق النسخ محفوظة، بما فيها الوثائق القابلة للتنزيل والرسومات والصور." : english ? "This website is subject to French and international copyright and intellectual property law. All reproduction rights are reserved, including for downloadable documents, illustrations and photographs." : "L'ensemble de ce site relève de la législation française et internationale sur le droit d'auteur et la propriété intellectuelle. Tous les droits de reproduction sont réservés, y compris pour les documents téléchargeables et les représentations iconographiques et photographiques."}
                </p>
                </section>

                <section id={sections[4].id} aria-labelledby={`${sections[4].id}-title`} tabIndex={-1} className="scroll-mt-6 border-t border-white/15 py-5 sm:py-6">
                  <h3 id={`${sections[4].id}-title`} className="mb-2 font-serif text-xl font-bold text-white">{sections[4].label}</h3>
                  <p className="max-w-[68ch] leading-relaxed text-white/90">
                  {arabic ? "تحترم CENIV سرية المعلومات التي يقدّمها المستخدمون. تُستخدم البيانات المجمّعة للخدمات المقدّمة فقط ولا تُشارك مع أطراف ثالثة." : english ? "CENIV respects the confidentiality of information users provide. Collected data is used only for the services offered and is never shared with third parties." : "CENIV s'engage à respecter la confidentialité des informations fournies par les utilisateurs. Les données collectées sont utilisées uniquement dans le cadre des services proposés et ne sont jamais transmises à des tiers."}
                </p>
                </section>

                <section id={sections[5].id} aria-labelledby={`${sections[5].id}-title`} tabIndex={-1} className="scroll-mt-6 border-t border-white/15 py-5 sm:py-6">
                  <h3 id={`${sections[5].id}-title`} className="mb-2 font-serif text-xl font-bold text-white">{sections[5].label}</h3>
                  <p className="max-w-[68ch] leading-relaxed text-white/90">
                  {arabic ? "يستخدم الموقع ملفات تعريف الارتباط لتحسين تجربة المستخدم وتحليل الزيارات. يمكن تعطيلها في إعدادات المتصفح." : english ? "This site uses cookies to improve the user experience and analyse traffic. You can disable cookies in your browser settings." : "Ce site utilise des cookies pour améliorer l'expérience utilisateur et analyser le trafic. Vous pouvez désactiver les cookies dans les paramètres de votre navigateur."}
                </p>
                </section>

                <section id={sections[6].id} aria-labelledby={`${sections[6].id}-title`} tabIndex={-1} className="scroll-mt-6 border-t border-white/15 py-5 sm:py-6">
                  <h3 id={`${sections[6].id}-title`} className="mb-2 font-serif text-xl font-bold text-white">{sections[6].label}</h3>
                  <p className="max-w-[68ch] leading-relaxed text-white/90">
                  {arabic ? "للاستفسارات حول هذه الإشعارات القانونية، تواصل مع:" : english ? "For questions about this legal notice, contact:" : "Pour toute question concernant ces mentions légales, vous pouvez nous contacter à :"}<br />
                  <strong><bdi dir="ltr"><a href="mailto:contact@cenivxpert.com" className="break-words rounded underline underline-offset-4 focus-visible:outline focus-visible:outline-2">contact@cenivxpert.com</a></bdi></strong>
                </p>
                </section>
              </div>
            </motion.div>
          </div>
        </main>
      </div>
    </>
  );
}