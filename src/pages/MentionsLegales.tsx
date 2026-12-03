import { useSiteLanguage } from '../hooks/useSiteLanguage';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';

export default function MentionsLegales() {
  const { locale, localizedPath } = useSiteLanguage();
  const english = locale === 'en';
  const arabic = locale === "ar";
  return (
    <>
      <Helmet>
        <title>{arabic ? "الإشعارات القانونية - CENIV" : english ? "Legal notice - CENIV" : "Mentions légales - CENIV"}</title>
        <meta name="description" content={arabic ? "الإشعارات القانونية لـ CENIV" : english ? "CENIV legal notice" : "Mentions légales de CENIV - Informations juridiques et légales"} />
      </Helmet>

      <div className="min-h-screen ceniv-page-grid bg-gradient-to-br from-[#001822] via-[#002a3a] to-[#001822] text-white">
        {/* Header */}
        <header className="relative pt-12 pb-8 sm:pt-14 sm:pb-10 lg:py-20">
          <div className="container mx-auto px-4">
            <Link 
              to={localizedPath("/")}
              state={{ restoreHomeScroll: true }}
              className="inline-flex items-center gap-2 text-[#D4A373] hover:text-white transition-colors mb-8"
            >
              <FaArrowLeft />
              {arabic ? "العودة إلى الرئيسية" : english ? "Back to home" : "Retour à l'accueil"}
            </Link>
            
            <motion.h1
              className="text-4xl md:text-6xl font-serif font-bold text-center"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              {arabic ? "الإشعارات القانونية" : english ? "Legal notice" : "Mentions Légales"}
            </motion.h1>
          </div>
        </header>

        {/* Content */}
        <main className="container mx-auto px-4 pb-8 sm:pb-10 lg:pb-20">
          <div className="max-w-4xl mx-auto">
            <motion.div
              className="bg-gradient-to-br from-[#001822] via-[#002a3a] to-[#001822] border border-[#586102] rounded-xl p-4 sm:p-8 md:p-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <div className="prose prose-invert max-w-none">
                <h2 className="text-2xl font-bold text-[#D4A373] mb-6">{arabic ? "المعلومات القانونية" : english ? "Legal information" : "Informations légales"}</h2>
                
                <h3 className="text-xl font-semibold text-white mb-4">{arabic ? "ناشر الموقع" : english ? "Website publisher" : "Éditeur du site"}</h3>
                <p className="mb-6 leading-relaxed">
                  <strong>CENIV</strong><br />
                  {arabic ? "منصة إعلامية وإبداعية" : english ? "Media and creative organisation" : "Entité média et créative"}<br />
                  {arabic ? "المقر: مراكش، المغرب" : english ? "Registered office: Marrakech, Morocco" : "Siège social : Marrakech, Maroc"}<br />
                  {arabic ? "الهاتف:" : english ? "Phone:" : "Téléphone :"} <a href="tel:+212601058129">+212 601 058 129</a><br />
                  Email : contact@ceniv.com
                </p>

                <h3 className="text-xl font-semibold text-white mb-4">{arabic ? "مدير النشر" : english ? "Publication director" : "Directeur de publication"}</h3>
                <p className="mb-6 leading-relaxed">
                  Christian Serge Azane
                </p>

                <h3 className="text-xl font-semibold text-white mb-4">{arabic ? "الاستضافة" : english ? "Hosting" : "Hébergement"}</h3>
                <p className="mb-6 leading-relaxed">
                  {arabic ? "الاستضافة لدى Vercel Inc." : english ? "Hosted by Vercel Inc." : "Site hébergé par Vercel Inc."}<br />
                  340 S Lemon Ave #4133<br />
                  Walnut, CA 91789<br />
                  {arabic ? "الولايات المتحدة" : english ? "United States" : "États-Unis"}
                </p>

                <h3 className="text-xl font-semibold text-white mb-4">{arabic ? "الملكية الفكرية" : english ? "Intellectual property" : "Propriété intellectuelle"}</h3>
                <p className="mb-6 leading-relaxed">
                  {arabic ? "يخضع هذا الموقع لقوانين حقوق المؤلف والملكية الفكرية الفرنسية والدولية. جميع حقوق النسخ محفوظة، بما فيها الوثائق القابلة للتنزيل والرسومات والصور." : english ? "This website is subject to French and international copyright and intellectual property law. All reproduction rights are reserved, including for downloadable documents, illustrations and photographs." : "L'ensemble de ce site relève de la législation française et internationale sur le droit d'auteur et la propriété intellectuelle. Tous les droits de reproduction sont réservés, y compris pour les documents téléchargeables et les représentations iconographiques et photographiques."}
                </p>

                <h3 className="text-xl font-semibold text-white mb-4">{arabic ? "البيانات الشخصية" : english ? "Personal data" : "Données personnelles"}</h3>
                <p className="mb-6 leading-relaxed">
                  {arabic ? "تحترم CENIV سرية المعلومات التي يقدّمها المستخدمون. تُستخدم البيانات المجمّعة للخدمات المقدّمة فقط ولا تُشارك مع أطراف ثالثة." : english ? "CENIV respects the confidentiality of information users provide. Collected data is used only for the services offered and is never shared with third parties." : "CENIV s'engage à respecter la confidentialité des informations fournies par les utilisateurs. Les données collectées sont utilisées uniquement dans le cadre des services proposés et ne sont jamais transmises à des tiers."}
                </p>

                <h3 className="text-xl font-semibold text-white mb-4">{arabic ? "ملفات تعريف الارتباط" : "Cookies"}</h3>
                <p className="mb-6 leading-relaxed">
                  {arabic ? "يستخدم الموقع ملفات تعريف الارتباط لتحسين تجربة المستخدم وتحليل الزيارات. يمكن تعطيلها في إعدادات المتصفح." : english ? "This site uses cookies to improve the user experience and analyse traffic. You can disable cookies in your browser settings." : "Ce site utilise des cookies pour améliorer l'expérience utilisateur et analyser le trafic. Vous pouvez désactiver les cookies dans les paramètres de votre navigateur."}
                </p>

                <h3 className="text-xl font-semibold text-white mb-4">{arabic ? "التواصل" : "Contact"}</h3>
                <p className="mb-0 leading-relaxed">
                  {arabic ? "للاستفسارات حول هذه الإشعارات القانونية، تواصل مع:" : english ? "For questions about this legal notice, contact:" : "Pour toute question concernant ces mentions légales, vous pouvez nous contacter à :"}<br />
                  <strong>contact@ceniv.com</strong>
                </p>
              </div>
            </motion.div>
          </div>
        </main>
      </div>
    </>
  );
}