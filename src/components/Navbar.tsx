import LanguagePicker from "./LanguagePicker";
// src/components/Navbar.tsx

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useSiteLanguage } from '../hooks/useSiteLanguage';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const mobileMenu = useRef<HTMLDivElement>(null);

  function closeMobileMenu() {
    setIsOpen(false);
    menuButton.current?.focus({ preventScroll: true });
  }

  const { locale, localizedPath } = useSiteLanguage();
  const english = locale === 'en';
  const arabic = locale === "ar";
  const proLabel = arabic ? "التواصل المهني" : "Contact Pro";
  const proClass = "flex min-h-11 items-center justify-center whitespace-nowrap rounded-full border border-white bg-white px-4 py-2 text-center font-semibold text-[#008000] transition-colors hover:bg-[#ba4b0bce] hover:text-white focus-visible:bg-[#ba4b0bce] focus-visible:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";
  const mediaLinks = [
    { path: "/press", label: arabic ? "الملف الصحفي" : english ? "Press kit" : "Dossier de presse" },
    { path: "/photos-gallery", label: arabic ? "معرض الصور" : english ? "Photo gallery" : "Galerie photo" },
  ];
  const mediaLabel = arabic ? "الصحافة والإعلام" : english ? "Press & media" : "Presse et médias";


  return (
    <nav onKeyDown={(event) => {
      if (event.key !== "Escape") return;
      const details = (event.target as HTMLElement).closest<HTMLDetailsElement>("details[open]");
      if (details) {
        details.open = false;
        details.querySelector("summary")?.focus();
      }
      if (isOpen) closeMobileMenu();
    }} className="shadow-lg absolute top-0 left-0 w-full z-50 h-16 flex items-center backdrop-blur-md bg-black/10">
      <div className="container mx-auto flex justify-between items-center px-4 relative h-16">
        {/* Logo + Brand avec Motion */}
        <motion.div
          className="flex items-center"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link to={localizedPath('/')} className="relative hover:scale-105 transition-all">
            <img
              src="/assets/ico/ceniv_logo_rev_white2.png"
              alt="CENIV"
              className="h-16 w-16 rounded-full object-contain"
            />
          </Link>
        </motion.div>
        {/* Menu items desktop */}
        <ul className="hidden lg:flex gap-1 xl:gap-6 items-center">
          <motion.li
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Link to={localizedPath('/')} className="text-white px-3 lg:px-4 py-2 rounded hover:bg-[#ba4b0bce] hover:underline decoration-black decoration-2 underline-offset-[6px] hover:scale-105 transition-all">
              {arabic ? "الرئيسية" : english ? 'Home' : 'Accueil'}
            </Link>
          </motion.li>
          <motion.li
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Link to={localizedPath('/about')} className="text-white px-3 lg:px-4 py-2 rounded hover:bg-[#ba4b0bce] hover:underline decoration-black decoration-2 underline-offset-[6px] hover:scale-105 transition-all">
              {arabic ? "من نحن" : english ? 'About' : 'À Propos'}
            </Link>
          </motion.li>
          <motion.li
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Link to={localizedPath('/branch')} className="text-white px-3 lg:px-4 py-2 rounded hover:bg-[#ba4b0bce] hover:underline decoration-black decoration-2 underline-offset-[6px] hover:scale-105 transition-all">
              {arabic ? "الأنشطة" : english ? 'Activities' : 'Activités'}
            </Link>
          </motion.li>
          <motion.li
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <details className="group relative">
              <summary className="flex cursor-pointer list-none items-center gap-2 whitespace-nowrap rounded px-3 py-2 text-white hover:bg-[#ba4b0bce] hover:underline decoration-black decoration-2 underline-offset-[6px] focus-visible:bg-[#ba4b0bce] focus-visible:underline focus-visible:outline [&::-webkit-details-marker]:hidden">
                {mediaLabel} <span aria-hidden="true" className="group-open:rotate-180">⌄</span>
              </summary>
              <ul className="absolute end-0 top-full mt-2 min-w-48 rounded-xl border border-white/20 bg-[#082630] p-2 shadow-xl">
                {mediaLinks.map(({ path, label }) => (
                  <li key={path}>
                    <Link to={localizedPath(path)} onClick={(event) => {
                      const details = event.currentTarget.closest("details");
                      if (details) details.open = false;
                    }} className="block rounded-lg px-3 py-2 text-white hover:bg-[#ba4b0bce] hover:underline decoration-black decoration-2 underline-offset-[6px] focus-visible:bg-[#ba4b0bce] focus-visible:underline focus-visible:outline">{label}</Link>
                  </li>
                ))}
              </ul>
            </details>
          </motion.li>
        </ul>
        {/* Bouton principal desktop */}
        <motion.div
          className="hidden lg:flex items-center gap-2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Link to={localizedPath('/contact')} className="btn btn-primary bg-[#e48a1f] text-gray-900 px-5 py-2 rounded-full hover:bg-[#ba4b0bce] hover:scale-105 transition-all">
            {arabic ? "اتصل بنا" : english ? 'Contact' : 'Nous Joindre'}
          </Link>
          <Link to={localizedPath('/contact-pro')} className={proClass}>
            {proLabel}
          </Link>
          <LanguagePicker />
        </motion.div>
        {/* Bouton Hamburger mobile */}
        <div className="lg:hidden flex items-center gap-3">
          <LanguagePicker />
          <button
            className="w-10 h-10 flex flex-col items-center justify-center rounded-full bg-[#1a202c] text-white space-y-1 hover:scale-105 transition-all"
            ref={menuButton}
            onClick={() => {
              if (isOpen) closeMobileMenu();
              else {
                setIsOpen(true);
                requestAnimationFrame(() => mobileMenu.current?.querySelector("button")?.focus({ preventScroll: true }));
              }
            }}
            aria-controls={isOpen ? "ceniv-mobile-navigation" : undefined}
            aria-label={isOpen ? (arabic ? "إغلاق القائمة" : english ? "Close menu" : "Fermer le menu") : (arabic ? "فتح القائمة" : english ? "Open menu" : "Ouvrir le menu")}
            aria-expanded={isOpen}
          >
            <span className="block w-6 h-0.5 bg-white"></span>
            <span className="block w-6 h-0.5 bg-white"></span>
            <span className="block w-6 h-0.5 bg-white"></span>
          </button>
        </div>
      </div>

      {/* Menu mobile drawer */}
      {isOpen && (
        <motion.div
          ref={mobileMenu}
          id="ceniv-mobile-navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="absolute top-full end-0 w-64 max-w-full h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain bg-[#101c26] shadow-lg flex flex-col py-6 px-8 lg:hidden z-50"
        >
          <button
            className="self-end mb-8 text-white text-2xl"
            onClick={closeMobileMenu}
            aria-label={arabic ? "إغلاق القائمة" : english ? "Close menu" : "Fermer le menu"}
          >
            &times;
          </button>
          <Link 
            to={localizedPath('/')} 
            className="text-white px-3 lg:px-4 py-2 rounded hover:bg-[#ba4b0bce] hover:underline decoration-black decoration-2 underline-offset-[6px] hover:scale-105 transition-all" 
            onClick={() => setIsOpen(false)}
          >
            {arabic ? "الرئيسية" : english ? 'Home' : 'Accueil'}
          </Link>
          <Link 
            to={localizedPath('/about')} 
            className="text-white px-3 lg:px-4 py-2 rounded hover:bg-[#ba4b0bce] hover:underline decoration-black decoration-2 underline-offset-[6px] hover:scale-105 transition-all" 
            onClick={() => setIsOpen(false)}
          >
            {arabic ? "من نحن" : english ? 'About' : 'À Propos'}
          </Link>
          <Link 
            to={localizedPath('/branch')} 
            className="text-white px-3 lg:px-4 py-2 rounded hover:bg-[#ba4b0bce] hover:underline decoration-black decoration-2 underline-offset-[6px] hover:scale-105 transition-all" 
            onClick={() => setIsOpen(false)}
          >
            {arabic ? "الأنشطة" : english ? 'Activities' : 'Activités'}
          </Link>
          <div className="my-2 border-y border-white/15 py-2">
            <p className="px-3 py-1 text-sm font-semibold text-[#f3c495]">{mediaLabel}</p>
            {mediaLinks.map(({ path, label }) => (
              <Link key={path} to={localizedPath(path)} onClick={() => setIsOpen(false)} className="flex min-h-11 items-center rounded px-3 text-white hover:bg-[#ba4b0bce] hover:underline decoration-black decoration-2 underline-offset-[6px] focus-visible:bg-[#ba4b0bce] focus-visible:underline focus-visible:outline">{label}</Link>
            ))}
          </div>
          <Link 
            to={localizedPath('/contact')} 
            className="mt-6 btn btn-primary bg-[#e48a1f] text-gray-900 px-5 py-2 rounded-full hover:bg-[#ba4b0bce] hover:scale-105 transition-all" 
            onClick={() => setIsOpen(false)}
          >
            {arabic ? "اتصل بنا" : english ? 'Contact' : 'Nous Joindre'}
          </Link>
          <Link
            to={localizedPath('/contact-pro')}
            className={`mt-2 ${proClass}`}
            onClick={() => setIsOpen(false)}
          >
            {proLabel}
          </Link>
        </motion.div>
      )}
    </nav>
  );
}