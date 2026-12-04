import LanguagePicker from "../components/LanguagePicker";
import { motion, useReducedMotion } from "framer-motion";
import { useSiteLanguage } from "../hooks/useSiteLanguage";
import { Link } from "react-router-dom";

export default function NotFound() {
  const { locale, localizedPath } = useSiteLanguage();
  const reduceMotion = useReducedMotion();
  const english = locale === 'en';
  const arabic = locale === "ar";
  return (
    <main lang={locale} className="flex min-h-[100svh] flex-col items-center justify-center px-4 py-6 ceniv-page-grid bg-gradient-to-br from-[#001822] via-[#002a3a] to-[#001822] text-gray-100">
      <div className="mb-3"><LanguagePicker /></div>
      <motion.div
        aria-hidden="true"
        className="relative mb-4 h-48 w-48 scale-75 sm:scale-100"
        initial={reduceMotion ? false : { y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 80, delay: 0.3 }}
      >
        {/* Tête */}
        <div className="absolute top-6 left-1/2 -translate-x-1/2 w-24 h-24 bg-[#1834ebb5] rounded-full border-4 border-[#ba4b0bce]" />
        {/* Yeux */}
        <div className="absolute top-14 left-[42%] w-4 h-4 bg-white rounded-full motion-safe:animate-bounce" />
        <div className="absolute top-14 left-[58%] w-4 h-4 bg-white rounded-full motion-safe:animate-bounce" />
        {/* Corps */}
        <div className="absolute top-28 left-1/2 -translate-x-1/2 w-10 h-20 bg-[#e1760a] rounded-lg" />
        {/* Bras */}
        <motion.div
          className="absolute top-32 left-1/2 -translate-x-[140%] w-10 h-4 bg-[#586102] rounded-lg origin-right"
          animate={reduceMotion ? undefined : { rotate: [0, 20, -20, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        />
        <motion.div
          className="absolute top-32 left-1/2 translate-x-[40%] w-10 h-4 bg-[#586102] rounded-lg origin-left"
          animate={reduceMotion ? undefined : { rotate: [0, -20, 20, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        />
      </motion.div>

      {/* Texte principal */}
      <motion.h1
        className="mb-4 text-center font-serif text-3xl font-bold sm:text-4xl"
        initial={reduceMotion ? false : { opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <span dir="ltr" className="mb-2 block text-5xl font-extrabold text-[#f3c495] sm:text-7xl">404</span>
        {arabic ? "الصفحة غير موجودة" : english ? "Page not found" : "Page introuvable"}
      </motion.h1>

      <motion.p
        className="text-base sm:text-lg lg:text-2xl text-center mb-8 max-w-lg"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        {arabic ? "هذه الصفحة غير موجودة أو تم نقلها." : english
          ? "This page doesn’t exist or has been moved."
          : "Cette page n’existe pas ou a été déplacée."}
      </motion.p>

      {/* Bouton retour */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <Link
          to={localizedPath("/")}
          state={{ restoreHomeScroll: true }}
          className="inline-flex min-h-11 items-center rounded-full bg-[#e48a1f] px-6 py-3 font-semibold text-gray-900 shadow-lg transition-colors hover:bg-[#ba4b0bce] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          {arabic ? "العودة إلى الرئيسية" : english ? "Back to home" : "Retour à l’accueil"}
        </Link>
      </motion.div>
    </main>
  );
}
