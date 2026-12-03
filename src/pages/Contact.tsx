import { Link } from "react-router-dom";
import EmailAddress from "../components/EmailAddress";
import { useSiteLanguage } from '../hooks/useSiteLanguage';
import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { AnimatePresence } from "framer-motion";

// Déclaration TypeScript pour Google Analytics
declare const gtag: (command: string, action: string, parameters?: Record<string, unknown>) => void;

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface ValidationErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const englishCopy: Record<string, string> = {
  "Contactez-Nous": "Contact us",
  "Écrivez-nous": "Send a message",
  "Nom complet *": "Full name *",
  "Email *": "Email *",
  "Sujet *": "Subject *",
  "Message *": "Message *",
  "Votre nom": "Your name",
  "votre@email.com": "you@example.com",
  "Choisir un sujet": "Select a subject",
  "Design & Branding": "Design & branding",
  "Développement Web": "Web development",
  "Communication Digitale": "Digital communications",
  "Audiovisuel & Média": "Video, audio & media",
  "Partenariat": "Partnership",
  "Autre": "Other",
  "Décrivez votre projet en détail...": "Tell us about your project…",
  "Envoi en cours...": "Sending…",
  "Envoyer le message": "Send message",
  "✅ Message envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.": "✅ Message sent. We’ll get back to you as soon as possible.",
  "❌ Une erreur s'est produite. Veuillez réessayer ou nous contacter directement.": "❌ Your message could not be sent. Try again or contact us directly.",
  "Message envoyé !": "Message sent!",
  "Merci de nous avoir contactés. Notre équipe vous répondra sous 24h.": "Thanks for getting in touch. Our team will reply within 24 hours.",
  "Nos Coordonnées": "Contact details",
  "Téléphone": "Phone",
  "Localisation": "Location",
  "Site web": "Website",
  "Suivez-nous": "Follow us",
  "Disponibilités": "Hours",
  "Lundi - Vendredi": "Monday–Friday",
  "Samedi": "Saturday",
  "Dimanche": "Sunday",
  "Fermé": "Closed",
  "💡 Réponse sous 24 h en semaine": "💡 Reply within 24 hours on weekdays",
  "9h00 - 18h00": "09:00–18:00",
  "10h00 - 16h00": "10:00–16:00",
  "Le nom est requis": "Enter your name.",
  "Le nom doit contenir au moins 2 caractères": "Enter at least 2 characters.",
  "L'email est requis": "Enter your email address.",
  "Format d'email invalide": "Enter a valid email address.",
  "Le sujet est requis": "Select a subject.",
  "Le message est requis": "Enter a message.",
  "Le message doit contenir au moins 10 caractères": "Enter at least 10 characters."
};
  const arabicCopy: Record<string, string> = {
    "Contactez-Nous": "اتصل بنا",
    "Écrivez-nous": "راسلنا",
    "Nom complet *": "الاسم الكامل *",
    "Email *": "البريد الإلكتروني *",
    "Sujet *": "الموضوع *",
    "Message *": "الرسالة *",
    "Votre nom": "اسمك",
    "votre@email.com": "you@example.com",
    "Choisir un sujet": "اختر موضوعًا",
    "Design & Branding": "التصميم والهوية البصرية",
    "Développement Web": "تطوير الويب",
    "Communication Digitale": "التواصل الرقمي",
    "Audiovisuel & Média": "السمعي البصري والإعلام",
    "Partenariat": "الشراكة",
    "Autre": "أخرى",
    "Décrivez votre projet en détail...": "أخبرنا عن مشروعك…",
    "Envoi en cours...": "جارٍ الإرسال…",
    "Envoyer le message": "إرسال الرسالة",
    "✅ Message envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.": "✅ تم إرسال الرسالة. سنرد عليك في أقرب وقت.",
    "❌ Une erreur s'est produite. Veuillez réessayer ou nous contacter directement.": "❌ تعذّر إرسال الرسالة. أعد المحاولة أو تواصل معنا مباشرة.",
    "Message envoyé !": "تم إرسال الرسالة!",
    "Merci de nous avoir contactés. Notre équipe vous répondra sous 24h.": "شكرًا لتواصلك معنا. سيرد فريقنا خلال 24 ساعة.",
    "Nos Coordonnées": "بيانات التواصل",
    "Téléphone": "الهاتف",
    "Localisation": "الموقع",
    "Site web": "الموقع الإلكتروني",
    "Suivez-nous": "تابعنا",
    "Disponibilités": "ساعات العمل",
    "Lundi - Vendredi": "الاثنين–الجمعة",
    "Samedi": "السبت",
    "Dimanche": "الأحد",
    "Fermé": "مغلق",
    "💡 Réponse sous 24 h en semaine": "💡 نرد خلال 24 ساعة في أيام العمل",
    "9h00 - 18h00": "09:00–18:00",
    "10h00 - 16h00": "10:00–16:00",
    "Le nom est requis": "أدخل اسمك.",
    "Le nom doit contenir au moins 2 caractères": "أدخل حرفين على الأقل.",
    "L'email est requis": "أدخل بريدك الإلكتروني.",
    "Format d'email invalide": "أدخل بريدًا إلكترونيًا صالحًا.",
    "Le sujet est requis": "اختر موضوعًا.",
    "Le message est requis": "أدخل رسالة.",
    "Le message doit contenir au moins 10 caractères": "أدخل عشرة أحرف على الأقل.",
  };

export default function Contact() {
  const { locale, localizedPath } = useSiteLanguage();
  const english = locale === "en";
  const arabic = locale === "ar";
  const translate = (text: string) => arabic ? arabicCopy[text] ?? text : english ? englishCopy[text] ?? text : text;
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error' | 'unavailable'>('idle');
  const [errors, setErrors] = useState<ValidationErrors>({});

  const validateForm = (): ValidationErrors => {
    const newErrors: ValidationErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Le nom est requis';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Le nom doit contenir au moins 2 caractères';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'L\'email est requis';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Format d\'email invalide';
    }
    
    if (!formData.subject.trim()) {
      newErrors.subject = 'Le sujet est requis';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Le message est requis';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Le message doit contenir au moins 10 caractères';
    }
    
    return newErrors;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Effacer l'erreur du champ modifié
    if (errors[name as keyof ValidationErrors]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation du formulaire
    const formErrors = validateForm();
    setErrors(formErrors);
    
    if (Object.keys(formErrors).length > 0) {
      setSubmitStatus('error');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, kind: 'full', website: new FormData(e.currentTarget as HTMLFormElement).get('website') }),
      });
      if (response.status === 503) {
        setSubmitStatus('unavailable');
        return;
      }
      if (!response.ok || !(await response.json()).ok) {
        setSubmitStatus('error');
        return;
      }

      // Tracking Google Analytics (optionnel)
      if (typeof gtag !== 'undefined') {
        gtag('event', 'form_submit', {
          'event_category': 'contact',
          'event_label': formData.subject,
          'value': 1
        });
      }
      
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      console.error('Erreur lors de l\'envoi:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = {
    email: "contact@cenivxpert.com",
    phone: "+212 601 058 129",
    address: arabic ? "مراكش، المغرب" : english ? "Marrakech, Morocco" : "Marrakech, Maroc",
    website: "https://cenivxpert.com",
    socials: [
      { name: "CENIV | Design, Digital & Communication", background: "#102433", accent: "#379ccc", url: "https://www.linkedin.com/company/ceniv-design-digital-communication", icon: "💼" },
      { name: "Ceniv Official", background: "#27192d", accent: "#cf629d", url: "https://www.instagram.com/ceniv_official/", icon: "📸" },
      { name: "Ceniv Albeta Design", background: "#102433", accent: "#379ccc", url: "https://www.facebook.com/CenivAlbetaDesign/", icon: "🎨" },
      { name: "CENIV TV", background: "#2a161e", accent: "#d34768", url: "https://www.youtube.com/@CENIV-Diaspora", icon: "▶️" },
    ]
  };


  return (
    <>
      <Helmet>
        <title>{arabic ? 'اتصل بنا - CENIV' : 'Contact - CENIV'}</title>
        <meta name="description" content={arabic ? "تواصل مع CENIV لمشاريع التصميم والتواصل الرقمي والإعلام." : english ? "Contact CENIV for design, digital communications and media projects." : "Contactez CENIV pour vos projets de design, de communication digitale et de création de contenu."} />
        <meta name="keywords" content="CENIV, contact, devis, design, communication digitale, Marrakech" />
      </Helmet>
      <Navbar />

      <div className="min-h-screen ceniv-page-grid bg-gradient-to-br from-[#001822] via-[#002a3a] to-[#001822] text-white">
        <div className="container mx-auto px-4 pt-20 pb-8 sm:pt-24 sm:pb-10 lg:pt-24 lg:pb-20">
          
          <header className="relative isolate mx-auto mb-8 max-w-7xl overflow-hidden rounded-3xl border border-white/15 bg-[#001822] px-5 pb-7 pt-36 sm:px-8 md:py-10 lg:mb-12 lg:px-12 lg:py-12">
            <img src="/assets/image/contact-hero.svg" alt="" width="1440" height="655"
              className="pointer-events-none absolute inset-x-0 top-0 -z-20 h-48 w-full object-cover object-[75%_38%] md:inset-x-auto md:end-0 md:h-full md:w-[66%]" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,#00182210_0%,#00182250_24%,#001822_61%)] md:bg-none"
              />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden md:block" style={{
              backgroundImage: `linear-gradient(to ${arabic ? "left" : "right"}, #001822 14%, #001822f5 32%, #001822b8 51%, #00182212 79%), linear-gradient(to top, #00182260, transparent 55%)`,
            }} />
            <h1 className="font-serif text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">{arabic ? "اتصل بنا" : "Contact"}</h1>
            <p className="mt-3 max-w-[55ch] leading-relaxed text-white/90 sm:text-lg md:max-w-[55%]">
              {arabic ? "حدّثنا عن مشروعك في التصميم أو التواصل الرقمي أو إنتاج المحتوى." : english ? "Tell us about your design, digital communications or media project." : "Parlons de votre projet de design, de communication digitale ou de création de contenu."}
            </p>
            <div className="mt-5 flex flex-col items-start gap-3">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a href={`mailto:${contactInfo.email}`} className="inline-flex min-h-11 items-center gap-2.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#15172e] hover:bg-[#ba4b0bce] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                <span aria-hidden="true" className="inline-grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#9DE7B1] leading-none text-[#16452A]">↗</span>
                {arabic ? "إرسال بريد إلكتروني" : english ? "Send an email" : "Envoyer un e-mail"}
              </a>
              <span className="min-w-0 text-sm text-[#f3c495]"><EmailAddress address={contactInfo.email} /></span>
              </div>
              <Link to={localizedPath("/contact-pro")} className="inline-flex min-h-11 items-center rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#15172e] transition-colors hover:bg-[#ba4b0bce] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                {arabic ? "التواصل المهني" : english ? "Business contact" : "Contact pro"}
              </Link>
            </div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 xl:gap-12 max-w-7xl mx-auto">
            {/* Formulaire de contact */}
            <motion.div
              className="bg-white/5 backdrop-blur-lg rounded-3xl p-4 sm:p-8 border border-white/10"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-bold text-[#D4A373] mb-8">{translate("Écrivez-nous")}</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                  <input type="text" name="website" hidden tabIndex={-1} autoComplete="off" />
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-white font-semibold mb-2">
                      {translate("Nom complet *")}
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:border-[#D4A373] focus:outline-none focus:ring-2 focus:ring-[#D4A373]/50 transition-all"
                      placeholder={translate("Votre nom")}
                    />
                      {errors.name && <p id="name-error" className="mt-2 text-sm text-red-200">{translate(errors.name)}</p>}
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-white font-semibold mb-2">
                      {translate("Email *")}
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      dir="ltr"
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:border-[#D4A373] focus:outline-none focus:ring-2 focus:ring-[#D4A373]/50 transition-all"
                      placeholder={translate("votre@email.com")}
                    />
                      {errors.email && <p id="email-error" className="mt-2 text-sm text-red-200">{translate(errors.email)}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-white font-semibold mb-2">
                    {translate("Sujet *")}
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? "subject-error" : undefined}
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:border-[#D4A373] focus:outline-none focus:ring-2 focus:ring-[#D4A373]/50 transition-all"
                  >
                    <option value="" className="bg-[#001822]">{translate("Choisir un sujet")}</option>
                    <option value="design" className="bg-[#001822]">{translate("Design & Branding")}</option>
                    <option value="web" className="bg-[#001822]">{translate("Développement Web")}</option>
                    <option value="communication" className="bg-[#001822]">{translate("Communication Digitale")}</option>
                    <option value="audiovisuel" className="bg-[#001822]">{translate("Audiovisuel & Média")}</option>
                    <option value="partenariat" className="bg-[#001822]">{translate("Partenariat")}</option>
                    <option value="autre" className="bg-[#001822]">{translate("Autre")}</option>
                  </select>
                    {errors.subject && <p id="subject-error" className="mt-2 text-sm text-red-200">{translate(errors.subject)}</p>}
                </div>

                <div>
                  <label htmlFor="message" className="block text-white font-semibold mb-2">
                    {translate("Message *")}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:border-[#D4A373] focus:outline-none focus:ring-2 focus:ring-[#D4A373]/50 transition-all resize-none"
                    placeholder={translate("Décrivez votre projet en détail...")}
                  />
                    {errors.message && <p id="message-error" className="mt-2 text-sm text-red-200">{translate(errors.message)}</p>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#e48a1f] text-[#001822] font-bold py-4 px-6 rounded-xl hover:bg-[#ba4b0bce] hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-[#001822]"></div>
                      {translate("Envoi en cours...")}
                    </>
                  ) : (
                    <>
                      <span>{translate("Envoyer le message")}</span>
                      <span>🚀</span>
                    </>
                  )}
                </button>

                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-green-500/20 border border-green-500/50 rounded-xl p-4 text-green-300"
                  >
                    {translate("✅ Message envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.")}
                  </motion.div>
                )}

                {submitStatus === 'unavailable' && (
                  <p role="status" className="text-sm text-white">
                    {arabic ? "النموذج غير متاح مؤقتًا. راسلنا على " : english ? "The form is temporarily unavailable. Email us at " : "Le formulaire est temporairement indisponible. Écris-nous à "}
                    <a className="underline" href="mailto:contact@cenivxpert.com"><EmailAddress address="contact@cenivxpert.com" /></a>.
                  </p>
                )}
                {submitStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    role="alert"
                    className="bg-red-500/20 border border-red-500/50 rounded-xl p-4 text-red-300"
                  >
                    {translate("❌ Une erreur s'est produite. Veuillez réessayer ou nous contacter directement.")}
                  </motion.div>
                )}

                {/* popup */}
                <AnimatePresence>
                  {submitStatus === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.5 }}
                      className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50"
                    >
                      <motion.div
                        initial={{ y: 50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 50, opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="bg-[#001f2b] border border-[#D4A373]/40 rounded-3xl p-8 shadow-2xl text-center max-w-sm mx-auto"
                      >
                        <div className="text-6xl mb-4 animate-bounce">✅</div>
                        <h3 className="text-2xl font-bold text-[#D4A373] mb-2">{translate("Message envoyé !")}</h3>
                        <p className="text-gray-300 mb-6">
                          {translate("Merci de nous avoir contactés. Notre équipe vous répondra sous 24h.")}
                        </p>
                        <button
                          onClick={() => setSubmitStatus('idle')}
                          className="mt-4 px-6 py-3 rounded-xl bg-[#D4A373] text-[#001822] font-semibold hover:bg-[#ba4b0bce] hover:text-white transition-colors"
                        >
                          Fermer
                        </button>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
                {/* fin popup */}

              </form>
            </motion.div>

            {/* Informations de contact */}
            <motion.div
              className="min-w-0 space-y-8"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {/* Coordonnées */}
              <div className="bg-white/5 backdrop-blur-lg rounded-3xl p-4 sm:p-8 border border-white/10">
                <h3 className="text-2xl font-bold text-[#D4A373] mb-6">{translate("Nos Coordonnées")}</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-1 p-3 sm:p-4 lg:gap-x-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
                    <div className="text-2xl lg:row-span-2">✉️</div>
                    <p className="text-[#D4A373] font-semibold">{arabic ? "البريد الإلكتروني" : "Email"}</p>
                    <a href={`mailto:${contactInfo.email}`} className="col-span-2 min-w-0 lg:col-span-1 text-[clamp(0.8125rem,3.8vw,1rem)] text-white [overflow-wrap:anywhere] hover:text-[#D4A373] transition-colors">
                      <EmailAddress address={contactInfo.email} />
                    </a>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
                    <div className="text-2xl">📱</div>
                    <div className="min-w-0">
                      <p className="text-[#D4A373] font-semibold">{translate("Téléphone")}</p>
                      <a href={`tel:${contactInfo.phone}`} className="text-white [overflow-wrap:anywhere] hover:text-[#D4A373] transition-colors">
                        {contactInfo.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
                    <div className="text-2xl">📍</div>
                    <div className="min-w-0">
                      <p className="text-[#D4A373] font-semibold">{translate("Localisation")}</p>
                      <p className="text-white">{contactInfo.address}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
                    <div className="text-2xl">🌐</div>
                    <div className="min-w-0">
                      <p className="text-[#D4A373] font-semibold">{translate("Site web")}</p>
                      <a href={contactInfo.website} target="_blank" rel="noopener noreferrer" 
                         className="text-white [overflow-wrap:anywhere] hover:text-[#D4A373] transition-colors">
                        {new URL(contactInfo.website).hostname}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Réseaux sociaux */}
              <div className="bg-white/5 backdrop-blur-lg rounded-3xl p-4 sm:p-8 border border-white/10">
                <h3 className="text-2xl font-bold text-[#D4A373] mb-6">{translate("Suivez-nous")}</h3>
                <div className="grid grid-cols-1 gap-3">
                  {contactInfo.socials.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 rounded-xl border p-4 transition-colors hover:bg-[#ba4b0bce] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      style={{ borderColor: `${social.accent}80`, backgroundImage: `radial-gradient(ellipse at top right, ${social.accent}45, transparent 75%), linear-gradient(${social.background}b3, ${social.background}b3)` }}
                    >
                      <span aria-hidden="true" className="shrink-0 text-xl">{social.icon}</span>
                      <span className="min-w-0 font-semibold">{social.name}</span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Horaires */}
              <div className="bg-white/5 backdrop-blur-lg rounded-3xl p-4 sm:p-8 border border-white/10">
                <h3 className="text-2xl font-bold text-[#D4A373] mb-6">{translate("Disponibilités")}</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">{translate("Lundi - Vendredi")}</span>
                    <span className="text-white font-semibold">{translate("9h00 - 18h00")}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">{translate("Samedi")}</span>
                    <span className="text-white font-semibold">{translate("10h00 - 16h00")}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">{translate("Dimanche")}</span>
                    <span className="text-red-300">{translate("Fermé")}</span>
                  </div>
                  <div className="mt-4 p-3 bg-[#D4A373]/10 rounded-xl">
                    <p className="text-sm text-[#D4A373]">
                      {translate("💡 Réponse sous 24 h en semaine")}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

      </div>

      <Footer />
    </>
  );
}