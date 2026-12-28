// src/components/section_head/Section17.tsx

import EmailAddress from "../EmailAddress";
import { useState } from "react";
import { motion } from "framer-motion";

// Déclaration TypeScript pour Google Analytics
declare const gtag: (command: string, action: string, parameters?: Record<string, unknown>) => void;

interface FormData {
  name: string;
  email: string;
}

import { useSiteLanguage } from "../../hooks/useSiteLanguage";

export default function Section17() {
  const { locale } = useSiteLanguage();
  const english = locale === "en";
  const arabic = locale === "ar";
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: ''
  });
  const [nameRequired, setNameRequired] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error' | 'unavailable'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name === 'name' && value.trim()) setNameRequired(false);
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      setNameRequired(true);
      setSubmitStatus('idle');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, kind: 'quick', website: new FormData(e.currentTarget as HTMLFormElement).get('website') }),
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
          'event_category': 'contact_quick',
          'event_label': 'parlons_affaires',
          'value': 1
        });
      }
      
      setSubmitStatus('success');
      setFormData({ name: '', email: '' });
    } catch (error) {
      console.error('Erreur lors de l\'envoi:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative isolate w-full py-7 sm:py-8 lg:py-12 xl:py-20 flex items-center justify-center overflow-hidden">
      <div aria-hidden="true" className="ceniv-stage-grid pointer-events-none absolute inset-0 -z-10" />
      {/* Content */}
      <div className="relative z-20 w-full container mx-auto px-4">
        <div className="row">
          <div className="col-12">
            <div className="content-wrapper relative flex justify-center items-center rounded-[1000px] border border-[#586102] overflow-hidden py-[100px] px-4 md:px-0 bg-transparent lg:min-h-[500px]">
              {/* Image de fond */}
              <div className="image-wrapper absolute inset-0 w-full h-full">
                <img loading="lazy" decoding="async"
                  src="/assets/image/parlonsaffaire.jpg"
                  alt=""
                  className="w-full h-full object-cover absolute top-0 left-0"
                  style={{ zIndex: 0 }}
                />
                {/* Overlay sur l'image */}
                <div
                  className="absolute inset-0 w-full h-full"
                  style={{
                    background: "#0018227a",
                    opacity: 0.9,
                    zIndex: 1
                  }}
                ></div>
              </div>
              {/* Contenu */}
              <div className="content-wrap relative z-10 w-1/2 md:w-1/2 px-4 ">
                <div className="title-wrapper mb-8">
                  <motion.h2
                    className="mbr-section-title font-serif text-white text-3xl md:text-5xl font-bold mb-6 text-center"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                  >
                    {arabic ? "لنتعاون" : english ? "Work with us" : "Parlons Affaires"}
                  </motion.h2>
                  <div className="text-wrapper">
                    <motion.p
                      className="mbr-text font-serif text-white text-lg md:text-2xl text-center mb-0"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.7, delay: 0.1 }}
                    >
                      {arabic ? "تواصل معنا وسنرد عليك." : english ? "Get in touch and we’ll get back to you." : "Envoyez-nous un message, nous vous contacterons dans les plus brefs délais."}
                    </motion.p>
                  </div>
                </div>
                {/* Formulaire */}
                <form
                  onSubmit={handleSubmit}
                  className="form-wrapper w-full mt-6"
                  autoComplete="off"
                >
                  <input type="text" name="website" hidden tabIndex={-1} autoComplete="off" />
                  <div className="dragArea row flex flex-col gap-4">
                    <div className="form-group mb-3 w-full">
                      <label htmlFor="section17-name" className="sr-only">
                        {arabic ? "الاسم الكامل" : english ? "Full name" : "Nom complet"}
                      </label>
                      <input
                        type="text"
                        id="section17-name"
                        name="name"
                        maxLength={120}
                        aria-invalid={nameRequired}
                        aria-describedby={nameRequired ? "section17-name-error" : undefined}
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder={arabic ? "الاسم" : english ? "Name" : "Nom"}
                        className="form-control w-full px-4 py-3 rounded-lg border border-white bg-transparent text-white text-lg placeholder:text-white/70 focus:border-[#D4A373] transition"
                        autoComplete="name"
                        required
                        aria-label={arabic ? "الاسم الكامل" : english ? "Full name" : "Nom complet"}
                      />
                      {nameRequired && (
                        <p id="section17-name-error" role="alert" className="mt-2 text-sm text-red-200">
                          {arabic ? "أدخل اسمك." : english ? "Enter your name." : "Saisissez votre nom."}
                        </p>
                      )}
                    </div>
                    <div className="form-group mb-3 w-full">
                      <label htmlFor="section17-email" className="sr-only">
                        {arabic ? "البريد الإلكتروني" : english ? "Email address" : "Adresse email"}
                      </label>
                      <input
                        type="email"
                        id="section17-email"
                        name="email"
                        dir="ltr"
                        maxLength={254}
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder={arabic ? "البريد الإلكتروني" : "Email"}
                        className="form-control w-full px-4 py-3 rounded-lg border border-white bg-transparent text-white text-lg placeholder:text-white/70 focus:border-[#D4A373] transition"
                        autoComplete="email"
                        required
                        aria-label={arabic ? "البريد الإلكتروني" : english ? "Email address" : "Adresse email"}
                      />
                    </div>
                    
                    {/* Messages de statut */}
                    {submitStatus === 'success' && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        role="status"
                        className="bg-green-500/20 border border-green-400/30 rounded-lg p-4 text-green-200 text-center"
                      >
                        {arabic ? "✅ تم إرسال الرسالة. سنتواصل معك قريبًا." : english ? "✅ Message sent. We’ll be in touch soon." : "✅ Message envoyé avec succès ! Nous vous contacterons bientôt."}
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
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        role="alert"
                        className="bg-red-500/20 border border-red-400/30 rounded-lg p-4 text-red-200 text-center"
                      >
                        {arabic ? "❌ تعذّر إرسال الرسالة. يُرجى المحاولة مجددًا." : english ? "❌ Your message could not be sent. Please try again." : "❌ Erreur lors de l'envoi. Veuillez réessayer."}
                      </motion.div>
                    )}
                    
                    <div className="mbr-section-btn w-full mt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`btn btn-primary w-full px-8 py-4 rounded-full font-semibold shadow-lg transition ${
                          isSubmitting 
                            ? 'bg-gray-600 text-gray-300 cursor-not-allowed' 
                            : 'bg-[#D4A373] text-[#1D2200] hover:bg-[#ba4b0bce]'
                        }`}
                      >
                        {isSubmitting ? (arabic ? 'جارٍ الإرسال…' : english ? 'Sending…' : 'Envoi en cours…') : (arabic ? 'إرسال' : english ? 'Send' : 'Envoyer')}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Responsive styles */}
      <style>{`
        /* Tablette uniquement */
        @media (min-width: 768px) and (max-width: 1023px) {
          .content-wrapper { border-radius: 32px !important; padding: 24px !important; }
          .content-wrap { width: 100% !important; }
        }
        
        /* Mobile spécifique */
        @media (max-width: 767px) {
          .content-wrapper { border-radius: 24px !important; padding: 16px !important; }
          .content-wrap { width: 100% !important; }
        }
      `}</style>
    </section>
  );
}